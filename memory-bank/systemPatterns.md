# System Patterns — Spark Tutor

## Architecture Overview
```
Browser (Child or Parent)
        │
        ▼
  Next.js App Router (Vercel)
        │
   ┌────┴─────────────────┐
   │  Client Components   │  ← React UI, Zustand state, Firebase listeners
   │  Server Components   │  ← Data fetching, layout
   └────┬─────────────────┘
        │
   ┌────▼──────────────────────────────────────┐
   │           API Routes (/app/api)            │
   │  /api/chat      → Claude (streaming)       │
   │  /api/evaluate  → Gemini Flash (mastery)   │
   │  /api/summary   → Claude (agentic)         │
   │  /api/rag       → Gemini embed + Firebase  │
   │  /api/mcp/math-problem → Claude MCP tool   │
   │  /api/mcp/reading-quiz → Claude quiz     │
   │       answers stored in Firestore        │
   │  /api/mcp/spelling → Claude word list    │
   │       spellings stored in Firestore      │
   │  /api/session/start|end → Firestore        │
   │  /api/learning-path/approve|reject       │
   │       → parent confirms next topic       │
   │  /api/settings/voice → voice opt-in      │
   │       (Admin write)                      │
   │  /api/tts → ElevenLabs audio/mpeg stream │
   │       (key server-side; voiceEnabled gate)│
   └────┬──────────────────────────────────────┘
        │
   ┌────▼──────────────────────────────────────┐
   │  External Services                         │
   │  Claude (Anthropic) — chat + summary       │
   │  Gemini (Google)    — embeddings + Flash evaluator (parent-only)      │
   │  ElevenLabs         — TTS via /api/tts + useTTSPlayback in child chat │
   │  Web Speech API     — browser mic via useSpeechInput + MicrophoneButton │
   │  Firebase Auth      — parent auth          │
   │  Firestore          — sessions + summaries │
   │  Firestore (curriculum_chunks) — RAG store  │
   └───────────────────────────────────────────┘
```

## Key Architectural Patterns

### 1. Composable System Prompt (7 Layers)
Every Claude chat call builds the system prompt from independent layers (learning path, RAG, and MCP are optional):
```
Layer 1: BASE_TUTOR_RULES    — never changes; enforces safety + Socratic method
Layer 2: CHARACTER_VOICE     — loaded from constants/characters.ts by selected character id
Layer 3: SUBJECT_CONTEXT     — which subject (math / reading / science) this session covers
Layer 4: GRADE_BAND          — GRADE_BAND_PROMPT[K|1|2|3]; defaults to K if omitted
Layer 5: LEARNING_PATH       — current topic + mastered topics + difficulty hint (omitted if no path)
Layer 6: RAG_CONTEXT         — top 3 curriculum chunks via in-memory cosine similarity on Firestore
                               (omitted if RAG retrieval fails — graceful fallback)
Layer 7: MCP_CONTEXT         — practice problem + hint when the child asks for a math problem
```
This lets us swap or update any layer without touching the others.
Implemented in: `src/lib/claude/buildSystemPrompt.ts`

`/api/chat` fetches `getLearningPath(parentUID, subject)` on every request and maps it to `LearningPathContext`. `getDifficultyHint` (`src/lib/claude/adaptDifficulty.ts`) reads the last two scores on `currentTopic`: both under 50 → `easier`, both over 85 → `harder`, otherwise `normal`. Fewer than two scores on that topic stays `normal`. Easier and harder append a teaching line to Layer 5. Normal adds no extra line — Layer 4 is already the standard grade-band prompt. A missing path or Firestore error skips Layer 5 so chat still works.

### 2. RAG Pipeline
```
Offline (ingestion scripts — run once, not in the app):
  scripts/rag/chunkDocument.ts   → PDF → overlapping 200-400 word chunks + metadata
  scripts/rag/ingestDocuments.ts → chunk → embedText() → saveChunk() to Firestore
                                   (dedup via chunkExists(); safe to re-run)

Online (per child message in /api/chat):
  child message → embedText() → queryByEmbedding(subject, top 3) → inject into Layer 6
```
Corpus (after PR 3-16): 264 math + 3543 reading + 2763 science = **6570** total in `curriculum_chunks` (was 3807 before Science). Science K–3 ingested; K and 1 share `rag-sources/science/k-1/` with `gradeBand` `K` or `1`. API session flow accepts science (PR 3-17); child subject picker includes Science (PR 3-18).
Cosine similarity is computed in-memory (all subject-filtered chunks fetched, ranked, top-3 returned).
Why not Firebase Vector Search extension? Started under 1 000 chunks; still workable at ~6.5k — upgrade later if query latency grows.

### 3. Dual-LLM Pattern
- **Claude** → all conversation generation (chat + session summaries)
- **Gemini embeddings** (`gemini-embedding-001`) → RAG only (never generates user-facing text)
- **Gemini Flash** (`gemini-3.5-flash`) → parent-only mastery evaluator (`evaluateMastery`)
This separation is intentional: Claude has stronger safety controls and character voice consistency; Gemini is cost-efficient for embeddings and silent scoring. Flash results are never shown to the child.

Evaluator prompt (`src/lib/gemini/buildEvaluatorPrompt.ts`) is a dedicated composer, like Claude's `buildSystemPrompt`. It injects the mastery rubric (0–40 / 41–70 / 71–89 / 90–100), the TOPIC_MAP sequence for `suggestedNext`, and a JSON-only contract. `mastered` is always derived from `MASTERED_SCORE` (90) in code, even if Gemini's JSON disagrees. Unreadable JSON returns a fallback (score 0, mastered false) so a bad model reply never auto-advances.

When `mastered` is true, `/api/evaluate` overwrites Gemini's `suggestedNext` with `suggestNextTopic()` (`src/lib/gemini/suggestNextTopic.ts`). That helper does not call Gemini: it walks TOPIC_MAP in order, skips topics already in `completedTopics` or with a mastery score >= 90, and if the current grade is fully mastered, returns the first topic of the next grade (K→1→2→3). Grade 3 with nothing left stays on the last listed topic so the return type can stay a plain string.

### 4. MCP Tool Pattern
The math problem generator is a Next.js API route that Claude can "call" during a session:
- Input: `{ grade, topic, difficulty }`
- Output to Claude: `{ problem, hint }` — the `answer` field is NEVER sent to client
- Claude receives the problem and hint, then guides the child Socratically toward the answer

The reading quiz generator is a separate route, `POST /api/mcp/reading-quiz`:
- Input: `{ sessionId, grade, topic }` with tutoring grade `'K' | '1' | '2' | '3'`
- The signed-in parent is checked first, then a limit of 30 per hour (`rl:reading-quiz`), then the body
- Output to the browser: `{ passage, questions }` where each question is `{ question, options, hint }`
- Correct choice numbers are saved at `quiz_sessions/{sessionId}/activeQuiz/current`
- That path needs the file name `current` because Firestore alternates folder, file, folder, file
- The note holds `answers` (0, 1, or 2), `hints`, `solvedQuestionIndexes`, `expiresAt` (2 hours), and `parentUID`
- `POST /api/mcp/reading-quiz/verify` checks one choice. Right returns praise. Wrong returns the stored hint
- The correct choice number is never in that reply. A wrong choice can be tried again
- The note is deleted after questions 0, 1, and 2 have all been gotten right
- Verify is limited to 60 per hour (`rl:reading-quiz-verify`), separate from quiz creation
- The spelling list is a separate route, `POST /api/mcp/spelling`:
  - Input: `{ sessionId, grade, topic, count }` with tutoring grade `'K' | '1' | '2' | '3'`
  - `count` is 3, 4, or 5. The signed-in parent is checked first, then a limit of 30 per hour (`rl:spelling`), then the body
  - Output to the browser: `{ words }` where each word is `{ clue, letterCount, hint }`
  - The spellings are saved at `quiz_sessions/{sessionId}/activeSpelling/current`
  - That note also holds `hints`, `expiresAt` (2 hours), and `parentUID`. A new list replaces it
  - A clue or hint that contains the spelling is rejected and not sent
  - `POST /api/mcp/spelling/verify` compares one attempt after trimming and ignoring capital letters
  - Right returns praise. Wrong returns a hint. The spelling is never in that reply
  - The note stays so a wrong try can be tried again. It does not change the reading-quiz note
  - Verify is limited to 60 per hour (`rl:spelling-verify`), separate from list creation and from the quiz buckets
- Chat calls those routes when the child's message asks for one:
  - Reading quiz only when the subject is reading. Phrases include quiz, test me, and comprehension
  - Spelling in any subject. Phrases include spell and spelling
  - Math "give me a problem" still uses the direct generator, not an HTTP route
  - Science is a child subject (PR 3-18); reading-quiz trigger is still reading-only until a later tweak
  - The prompt gets the passage and choices, or the clues and letter counts. The reply is character voice, not raw JSON
- Child chat header shows a read-only grade/subject badge (`GradeSubjectBadge`) under the mascot: e.g. "Math · Kindergarten". It reads `subject` + `currentGrade` from `useSessionStore` and is not a picker.
- Child UI activity buttons (`ActivityButtons` above `ChatInput`) send those same phrases through the existing chat send path:
  - Math: "Practice Problem 🔢" → `practice problem`
  - Reading: "Reading Quiz 📖" → `give me a quiz`
  - Math, reading, and science: "Spelling Practice ✏️" → `practice spelling`
  - All three hide while the mascot is responding (`isChatLoading`)
- Client security rules deny all reads and writes on `quiz_sessions`

Topic boundary detection (`src/lib/mcp/topicBoundary.ts`) is a separate client-safe helper in the same folder:
- `detectTopicBoundary(messageCount, messages)` is true every `TOPIC_BLOCK_SIZE` (6) child messages, or when the last child message includes "I'm done" / "next topic" / "something else"
- Count `0` is not a boundary (even though 0 % 6 === 0)
- `useSessionStore.topicMessageCount` tracks the current block; chat resets it after firing `/api/evaluate`

### 5. Firestore Data Structure
```
users/{parentUID}/
  sessions/{sessionID}/
    subject: 'math' | 'reading' | 'science'  ← science typed for RAG; UI button is PR 3-18
    characterType: string
    characterName: string        ← fictional name chosen by child
    startedAt: Timestamp
    endedAt: Timestamp
    messageCount: number
    starsEarned: number
    summary/
      topicsCovered: string[]
      areasForPractice: string[]
      encouragementNote: string
      generatedAt: Timestamp

  learningPath/{subject}/        ← helpers in src/lib/firebase/learningPath.ts (Admin) + subscribeToLearningPath (client)
    currentGrade: GradeBand      ← tutoring 'K'|'1'|'2'|'3' (not RAG 'K-1')
    currentTopic: string
    topicsCompleted: string[]
    masteryHistory: TopicMastery[]
    suggestedNextTopic: string | null
    parentApproved: boolean
    parentApprovedAt: Timestamp | null
    lastEvaluatedAt: Timestamp | null

  settings/voice                 ← client read: getVoiceSettings in firestore.ts; writes via POST /api/settings/voice (Admin)
    voiceEnabled: boolean        ← default false; parent must opt in via VoiceSettingsCard
    voiceConsentAt: Timestamp | null
    speechRate: number           ← 0.8–1.2, default 1.0

quiz_sessions/{sessionId}/activeQuiz/current   ← Admin SDK only; client rules deny this tree
  answers: number[]            ← 0, 1, or 2 for each of the 3 questions
  hints: string[]              ← one hint per question, returned only on a wrong check
  solvedQuestionIndexes: number[]  ← questions already gotten right
  expiresAt: Timestamp         ← 2 hours after the quiz was created
  parentUID: string            ← signed-in parent who requested the quiz

quiz_sessions/{sessionId}/activeSpelling/current   ← Admin SDK only; same deny rule
  words: string[]              ← the spellings, never sent to the browser
  hints: string[]              ← one hint per word, returned only on a wrong check
  expiresAt: Timestamp         ← 2 hours after the list was created
  parentUID: string            ← signed-in parent who requested the list
```
All child session and learning-path data lives under the parent UID — no child accounts exist.
The quiz answer note and the spelling note are the exception: they are server-only, outside the parent folder, and the browser cannot read them.

**Two different `GradeBand` types (do not mix them):**
- Tutoring: `src/constants/gradeBands.ts` — `'K' | '1' | '2' | '3'`
- RAG chunks: `src/types/rag.ts` — `'K' | '1' | '2' | '3' | 'K-1'` (curriculum metadata)

`@/types` currently re-exports the RAG `GradeBand`. Import the tutoring one from `@/constants`.

### 6. API Response Shape
Every API route returns this consistent shape:
```typescript
type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```

### 7. Client vs Server Components Rule
- Default to Server Components
- Only add `'use client'` when needed: `useState`, `useEffect`, event handlers, Zustand, Firebase listeners
- Keep client components as small (leaf node) as possible

### 8. Firestore Access Pattern
- Components NEVER write to Firestore directly
- Client-side reads go through service functions in `/src/lib/firebase/` (using client SDK)
- Server-side reads/writes go through `adminDb` in `/src/lib/firebase/admin.ts` (Admin SDK, API routes only)
- Learning path CRUD for API routes: `src/lib/firebase/learningPath.ts` (Admin SDK — do not import from Client Components)
- Learning path live dashboard: `subscribeToLearningPath()` in `firestore.ts` (client SDK `onSnapshot`)
- Voice settings: client reads via `getVoiceSettings` in `firestore.ts`; parent toggles go through `POST /api/settings/voice` (Admin SDK write). Parent dashboard loads `voiceEnabled` into `useChildStore` on mount (fail closed → false). `VoiceSettingsCard` shows the COPPA disclosure before enabling
- TTS: `POST /api/tts` verifies Firebase auth, then Admin-reads `users/{uid}/settings/voice` and refuses unless `voiceEnabled === true`. Rate limit 60/hr (`rl:tts`). Body is `{ text, characterId }`; `elevenlabsVoiceId` comes from `getCharacterById` — never from the client. Text is sanitized (HTML/markdown stripped, max 500 chars) then streamed from ElevenLabs as `audio/mpeg`. `ELEVENLABS_API_KEY` never leaves the server. Client playback: `useTTSPlayback` (PR 3-28) pre-cleans text, fetches the route with auth, plays the blob; chat calls it after stream `done` when `voiceEnabled`; `MascotAvatar` pulses while speaking and tap stops audio. Failures stay silent.
- Speech input: `useSpeechInput` (`src/hooks/useSpeechInput.ts`) wraps `window.SpeechRecognition || window.webkitSpeechRecognition`. Language `en-US`. Auto-stops after 8s of silence. Final results fire `onTranscript`. Errors are logged with the browser code but the hook only exposes child-safe plain English. Audio stays in the browser speech provider — Spark Tutor does not store voice data. `MicrophoneButton` (PR 3-27) mounts in `ChatInput` only when `voiceEnabled` and `isSupported`; tap starts listening; transcript sets the input and auto-submits via the same `onSend` path as typing.
- Real-time data (parent dashboard) uses `subscribeToSessions()` → `onSnapshot` with cleanup in `useEffect`

### 9. Error Handling Pattern
- Every async function wrapped in `try/catch`
- Child-facing: mascot says warm message, retry button shown
- Parent-facing: plain English with retry action
- API routes always return a response — never leave a request hanging

### 10. Session Lifecycle
```
Child picks subject → handleSubjectSelect → POST /api/session/start
  → getLearningPath(parentUID, subject)
    if missing: createLearningPath with first TOPIC_MAP topic at grade K
  → if parentApproved is false and suggestedNextTopic is set, teach currentTopic
  → difficultyHint from the last two scores on that topic
  → creates Firestore doc users/{uid}/sessions/{id}
    with currentTopic, currentGrade, difficultyHint
  → returns sessionId, currentTopic, currentGrade, suggestedNextTopic, learningPath summary
  → stored in useSessionStore

Each chat message:
  → POST /api/chat (sessionId, grade = currentGrade, currentTopic)
  → getLearningPath → Layer 5 LEARNING_PATH
    sent currentTopic wins over the stored path topic
    sent grade is Layer 4 (omitted grade still defaults to K)
  → Claude responds (stays on the session topic; difficulty from the last two scores on that topic)
  → FieldValue.increment(1) on messageCount in Firestore
  → at topic boundary: fire-and-forget POST /api/evaluate
    → evaluateMastery → session.evaluations[] + learningPath masteryHistory
    → if mastered: suggestNextTopic() (TOPIC_MAP + mastery history; next grade if current grade is done)
      → learningPath.suggestedNextTopic + parentApproved false

Parent confirms (dashboard card, no child UI):
  → POST /api/learning-path/approve { subject, approvedTopic }
    → currentTopic = approvedTopic, parentApproved true, parentApprovedAt now
    → suggestedNextTopic null
    → previous topic appended to topicsCompleted (skipped if already listed, or if it is the same topic)
    → getTopicGrade(subject, approvedTopic): if that grade differs from currentGrade, update currentGrade in the same write (same-grade / unknown topic → leave grade alone)
  → POST /api/learning-path/reject { subject }
    → suggestedNextTopic null only; currentTopic stays

Each star earned:
  → useStars.awardStar() → local store + POST /api/session/star
  → FieldValue.increment(1) on starsEarned in Firestore

Child taps "All Done!":
  → handleEndSession → POST /api/session/end
  → writes endedAt, final starsEarned, messageCount
  → fire-and-forget: POST /api/summary (with messages array)
    → Claude analyzes transcript plus session.evaluations → JSON summary
    → mastered yes/no, the score, and a suggested focus stay inside the existing three JSON keys
    → saves to session.summary (nested field, not subcollection)
  → shows WellDoneScreen

Parent opens dashboard:
  → useLearningPath → subscribeToLearningPath for math and for reading
  → TopicSuggestionCard shows above the live session only when suggestedNextTopic is set and parentApproved is false
  → "Yes, start this next" → POST /api/learning-path/approve
  → "Keep practicing current topic" → POST /api/learning-path/reject
  → the card hides immediately; the listener hides it again when the suggestion is cleared
  → useLiveSession → subscribeToSessions → newest session with no endedAt
  → LiveSessionPanel shows topic, grade, stars, messages, and MasteryIndicator
  → useSessionHistory → subscribeToSessions → onSnapshot
  → live list of sessions (updates when summary arrives)
  → each SessionSummaryCard shows the latest evaluations[] score
    → badge bands match the ring; "Topic mastered" at score >= 90
    → "Suggested next: [topic]" when that evaluation has a suggestion
    → no evaluation shows "No mastery score yet" (not a fake 0)
  → LearningPathHistory below that list, one section per subject
  → newest mastery scores first; the latest score on currentTopic is marked In progress
  → more than five scores stay folded until "Show full history"
  → VoiceSettingsCard below the learning-path card
  → Switch off by default; turning on opens the COPPA Dialog before POST /api/settings/voice
  → Turning off posts immediately and clears voiceConsentAt
```

### 11. Parent Topic Approval
The evaluator never changes `currentTopic`. It only writes `suggestedNextTopic` and sets `parentApproved` to false. The parent decides:

- **Approve** (`POST /api/learning-path/approve`): body `{ subject, approvedTopic }`. Sets `currentTopic` to that topic, `parentApproved` true, `parentApprovedAt` to now, `suggestedNextTopic` null, and appends the topic being left onto `topicsCompleted[]`. `getTopicGrade` (`src/lib/mcp/getTopicGrade.ts`) looks up the topic in TOPIC_MAP; if its grade differs from `currentGrade`, the same write also sets `currentGrade`. Same-grade topics (e.g. Shapes while on K) and unknown topics leave the grade alone. Response includes `gradeChanged` and optional `newGrade`.
- **Reject** (`POST /api/learning-path/reject`): body `{ subject }`. Sets `suggestedNextTopic` to null. Does not change `currentTopic`, `currentGrade`, `parentApproved`, or `topicsCompleted`.

Both routes verify the Firebase ID token and use the Admin learning-path helpers. Responses use `ApiResult`: `{ approved: true, newTopic, gradeChanged, newGrade? }` or `{ rejected: true }`. A missing learning path returns 404.

The parent dashboard calls these from `TopicSuggestionCard` through `useLearningPath`. The hook uses the client listener `subscribeToLearningPath`. It does not import `learningPath.ts`. The evaluator's short reason is not stored on the learning path. The card finds it on the newest session evaluation whose topic is the current topic and whose `suggestedNext` is the suggestion. If that note is missing, the card says the evaluator did not leave one.

### 12. Parent Mastery Ring
`MasteryIndicator` (`src/components/parent/MasteryIndicator.tsx`) is presentational. Callers pass `topic` and `score`. The component does not read Firestore.

`LiveSessionPanel` uses `useLiveSession`, which listens through `subscribeToSessions` and keeps the newest session that has no `endedAt`. Session start omits `endedAt`, so a missing end time means the session is still open. `mastery` is the last entry in that session's `evaluations[]`, or 0 before the first score. The panel passes that score into the ring.

Bands: red 0–49 "Building", yellow 50–89 "Almost there", green 90–100 "Mastered!". Green uses `MASTERED_SCORE` (90). Yellow starts at 50, which is wider than the evaluator's close band (71–89). The arc eases over 700ms because `stroke-dashoffset` is a CSS value. The label is a Shadcn `Badge`. The `aria-label` includes the topic and the score.

## Route Structure
```
/                          → redirect to /character-select or /login
/(auth)/login              → parent login
/(auth)/signup             → parent signup
/(child)/character-select  → pick + name a Spark Squad character
/(child)/chat              → main tutoring session
/(parent)/dashboard        → parent session history
/privacy                   → privacy policy (COPPA)
```
