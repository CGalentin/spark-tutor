# Progress — Spark Tutor

## Overall Status
**Phase 2 complete on local `dev` (docs + quality gates).** PR 3-30 done (`ea67e79`). Deploy / live smoke / `dev` → `main` still open until asked. Voice stack PRs 3-22–3-29 remain on `dev`. Sprint 3 remains live. Corpus **6570**. Production https://spark-tutor-app.vercel.app. Merge on `main` is `16948c2`. Next: deploy + merge when asked, or Phase 3 planning only.

## v2 Sprint 1 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 2-01 | Grade Band Constants | `feature/grade-band-constants` | ✅ Done |
| 2-02 | Update System Prompt Composer | `feature/grade-band-prompt-layer` | ✅ Done |
| 2-03 | Topic Curriculum Map | `feature/topic-curriculum-map` | ✅ Done |
| 2-04 | Learning Path Firestore Types | `feature/learning-path-types` | ✅ Done |
| 2-05 | Learning Path Firestore Helpers | `feature/learning-path-firestore` | ✅ Done |
| 2-06 | Session Start Reads Learning Path | `feature/session-reads-learning-path` | ✅ Done |
| 2-07 | Sprint 1 Integration Test | `dev` | ✅ Done |

## v2 Sprint 2 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 2-08 | Gemini Flash Client | `feature/gemini-flash-client` | ✅ Done (merged to local `dev`) |
| 2-09 | Evaluator System Prompt | `feature/evaluator-prompt` | ✅ Done (merged to local `dev`) |
| 2-10 | Topic Boundary Detection | `feature/topic-boundary-detection` | ✅ Done (merged to local `dev`) |
| 2-11 | Evaluator API Route | `feature/evaluator-api` | ✅ Done (merged to local `dev`) |
| 2-12 | Wire Evaluator Into Chat Flow | `feature/evaluator-in-chat` | ✅ Done (merged to local `dev`) |
| 2-13 | Next Topic Suggester | `feature/next-topic-suggester` | ✅ Done (merged to local `dev`) |
## v2 Sprint 3 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 2-15 | Learning Path Injects Into Teacher Prompt | `feature/learning-path-prompt-injection` | ✅ Done (merged to local `dev`, pushed) |
| 2-16 | Parent Topic Approval API | `feature/parent-topic-approval` | ✅ Done (merged to local `dev`) |
| 2-17 | Difficulty Adaptation | `feature/difficulty-adaptation` | ✅ Done (merged to local `dev`) |
| 2-18 | Session Start Full Learning Path Integration | `feature/session-full-integration` | ✅ Done (merged to local `dev`) |
| 2-19 | Sprint 3 Integration Test | `dev` | ✅ Done (pushed to `origin/dev`) |

## v2 Sprint 4 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 2-20 | Mastery Indicator Component | `feature/mastery-indicator` | ✅ Done (merged and pushed to `origin/dev`) |
| 2-21 | Live Session Panel | `feature/live-session-panel` | ✅ Done (merged and pushed to `origin/dev`) |
| 2-22 | Topic Suggestion Card | `feature/topic-suggestion-card` | ✅ Done (merged and pushed to `origin/dev`) |
| 2-23 | Learning Path History | `feature/learning-path-history` | ✅ Done (merged and pushed to `origin/dev`) |
| 2-24 | Session Summary v2 | `feature/session-summary-v2` | ✅ On `main` |
| 2-25 | Rate Limiting Update | `feature/rate-limiting-v2` | ✅ On `main`. Live 429 box stays open |
| 2-26 | Final v2 End-to-End Test | `dev` | ✅ On `main`. Shapes card left in place |
| 2-27 | v2 Production Deploy | `main` | ✅ Live at https://spark-tutor-app.vercel.app |
| 2-28 | Update README and CLAUDE.md | `docs/v2-readme-update` | ✅ Commit `6df4460`. On local `dev`. Not pushed |

## Phase 2 Sprint 1 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 3-01 | Design the Two New Characters | `feature/new-characters-design` | ✅ Commit `a7cc3e3`. Bram and Stella |
| 3-02 | SVG Avatar — Bram | `feature/avatar-boyish-new` | ✅ Commit `84b81b1` |
| 3-03 | SVG Avatar — Stella | `feature/avatar-girlish-new` | ✅ Commit `63800fa` |
| 3-04 | Shared animations | `feature/new-character-animations` | ✅ No new CSS. Phone-size watch still open |
| 3-05 | Character select screen with 8 cards | `feature/character-select-8-cards` | ✅ Already 2×4. No grid code change |
| 3-06 | Sprint 1 test + deploy | `dev` | ✅ Live. Chat star bounce still open |

## Phase 2 Sprint 2 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 3-07 | Reading Quiz MCP Route | `feature/mcp-reading-quiz` | ✅ Commit `0c2980c`. Choice numbers stay on the server |
| 3-08 | Quiz Answer Verification | `feature/mcp-quiz-verify` | ✅ Commit `1a0b3d7`. Correct choice stays on the server |
| 3-09 | Spelling Practice MCP Route | `feature/mcp-spelling` | ✅ Commit `c10a43c`. Spellings stay on the server |
| 3-10 | Wire MCP Tools Into Chat | `feature/mcp-reading-chat-trigger` | ✅ Commit `baa775b`. Child does not see raw JSON |
| 3-11 | Activity Buttons in Child UI | `feature/mcp-activity-buttons` | ✅ Commit `8ec1c33`. Same send path as typed chat |
| 3-12 | Sprint 2 Test + Deploy | `dev` | ✅ Live. Merge `cba97ab` on `main` |

## Phase 2 Sprint 3 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 3-13 | Download + Organize New Source Documents | `feature/curriculum-sources-grades-2-3` | ✅ 39 local PDFs. README + gitignore on `dev`. Not ingested |
| 3-14 | Update Science Topic Map | `feature/science-topic-map` | ✅ Commit `0c263dd`. Real K–3 science topics on `dev` |
| 3-15 | Ingest Grades 2-3 Math + Reading Chunks | `feature/ingest-grades-2-3` | ✅ Commit `411f213`. Corpus 3807. On local `dev`. Push `origin/dev` when asked |
| 3-16 | Ingest Science Chunks | `feature/ingest-science` | ✅ Commit `e0f8279`. Corpus 6570 (science 2763). Merge to local `dev` |
| 3-17 | Science Subject — Types + Session Flow | `feature/science-subject-type` | ✅ Commit `a0aeea8`. Layer 3 + APIs accept science. Merge to local `dev` |
| 3-18 | Science Subject Button in Child UI | `feature/science-subject-button` | ✅ Commit `bd70df6`. Math/Reading/Science picker. Merge to local `dev` |
| 3-19 | Grade Promotion on Approve | `feature/grade-promotion` | ✅ Commit `08e3489`. Same-grade safe; cross-grade promotes |
| 3-20 | Grade + Subject Badge in Child UI | `feature/grade-subject-badge` | ✅ Commit `b668464`. Read-only "Math · Kindergarten" under avatar |
| 3-21 | Sprint 3 Test + Deploy | `dev` | ✅ Live. Merge `16948c2` on `main` |

## Phase 2 Sprint 4 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 3-22 | ElevenLabs Account + Voice Assignment | `feature/elevenlabs-setup` | ✅ Commit `f9c2c8f`. Merged to local `dev` |
| 3-23 | Voice Settings Firestore + Types | `feature/voice-settings-firestore` | ✅ Commit `12c15f1`. Merged to local `dev` |
| 3-24 | Parent Voice Opt-In UI | `feature/parent-voice-settings` | ✅ Commit `6c2b6bf`. Merged to local `dev` |
| 3-25 | ElevenLabs TTS API Route | `feature/elevenlabs-tts-route` | ✅ Commit `46d4a27`. Merged to local `dev` |
| 3-26 | Web Speech API Input Hook | `feature/web-speech-input` | ✅ Commit `1a4b67d`. Merged to local `dev` |
| 3-27 | Microphone Button in Child UI | `feature/microphone-button` | ✅ Commit `9f8ea7d`. Merged to local `dev` |
| 3-28 | TTS Playback After Mascot Response | `feature/tts-playback` | ✅ Commit `f4f2215`. Merged to local `dev` |
| 3-29 | Voice Mode End-to-End Test | `feature/voice-e2e-test` | ✅ Commit `674c311` (allow-empty). Merged to local `dev` |
| 3-30 | Sprint 4 Deploy + Phase 2 README | `dev` | ✅ Commit `ea67e79`. Docs + tsc/eslint/build. Deploy / smoke / `main` merge still open until asked |

---

## v2 Sprint 1 — What Works / What's Left

**Works now**
- Grade-band configs + prompt strings (K–3)
- Chat API accepts optional `grade` and injects Layer 4 (defaults to K)
- Topic curriculum map (`getTopics`)
- LearningPath / TopicMastery / EvaluationResult TypeScript types
- Learning path Admin helpers + client `subscribeToLearningPath`
- Session start reads or creates a learning path and returns `currentTopic`, `currentGrade`, `suggestedNextTopic`, plus a `learningPath` summary
- Chat page stores topic + grade in `useSessionStore` and sends both on every `/api/chat` request
- Sprint 1 live check: session start returns Counting to 10 / K; Firestore `learningPath/math` created; K vs grade 2 Claude language differs
- Gemini Flash `evaluateMastery` returns typed JSON
- Evaluator prompt builder with mastery rubric (71–89 close, 90–100 mastered) and curriculum next-topic hint
- Unreadable evaluator JSON falls back to score 0 / not mastered
- Topic boundary detector (`detectTopicBoundary`) + `topicMessageCount` in the session store
- `POST /api/evaluate` scores a topic, saves `evaluations[]` + mastery history
- Chat fires evaluate at topic boundaries (fire-and-forget; child UI unchanged)
- Next-topic suggester uses TOPIC_MAP + mastery history; rolls to the next grade when the current grade is done
- Sprint 2 live check: 6 Math messages on Counting to 10 → evaluate after message 6 → session `evaluations[]` + learningPath masteryHistory; score 65 / not mastered so no next-topic suggestion; chat completed before evaluate started
- Teacher prompt Layer 5 injects current topic + mastered topics; Claude stays on that topic
- Difficulty follows the last two scores on the current topic: both under 50 → easier, both over 85 → harder, otherwise normal
- Parent can approve a next topic (`POST /api/learning-path/approve`) or clear the suggestion (`POST /api/learning-path/reject`). No dashboard button yet (PR 2-22)

- Session start teaches `currentTopic` while a suggestion is waiting, saves topic/grade/difficulty on the session doc, and returns a learning-path summary

- Sprint 3 live check: Counting to 10 scored 100 and suggested Counting to 20; approve switched the path; a new session taught Counting to 20; two scores under 50 produced a fingers-and-one-hand reply
- `MasteryIndicator` draws a parent-facing score ring from `topic` and `score` props
- The parent dashboard shows `LiveSessionPanel` above session history. It follows the newest session with no end time and passes the latest evaluation score into the ring
- A topic suggestion card sits above the live session for math and for reading. It appears only while a next topic is waiting for the parent. Approve and reject go through the existing API routes
- Below session history, a learning-path timeline groups Math and Reading. The current topic shows its latest score as In progress. More than five scores fold behind "Show full history"
- A finished session card shows the latest mastery score from that session's `evaluations`. No evaluation stays a plain "No mastery score yet" line. The summary prompt is given those same scores, and the saved JSON keys are unchanged
- `/api/evaluate` is limited to 60 per parent per hour, and approve and reject are limited to 20. Chat stays 30 and summary stays 10. A missing token is 401 and does not count. Redis errors fail open
- PR 2-26 live check: six Kindergarten Math messages on Counting to 20 scored 92 and suggested Shapes. The live ring, the session card, and the timeline all showed that score. The suggestion card is still waiting. Approve and reject were not clicked
- The character select screen lists all eight Spark Squad characters in two columns. Bram and Stella use their SVG drawings. A 375px-wide screen does not scroll sideways
- Bram and Stella can start a Kindergarten Math visit on Counting to 20. Bram says "Good tracking, cub!" Stella can say "keep floating along." Their drawings float while waiting and tilt while a reply is on the way
- `POST /api/mcp/reading-quiz` returns a short passage and 3 questions. Each question has 3 choices and a hint. The correct choice numbers are saved at `quiz_sessions/{sessionId}/activeQuiz/current` and are not in the reply
- `POST /api/mcp/reading-quiz/verify` returns praise for a right choice and the stored hint for a wrong choice. The note is deleted after all 3 questions are gotten right
- `POST /api/mcp/spelling` returns clues, letter counts, and hints. The spellings are saved at `quiz_sessions/{sessionId}/activeSpelling/current` and are not in the reply
- `POST /api/mcp/spelling/verify` returns praise for a right spelling and a hint for a wrong one. The spelling is not in the reply. The note stays so a wrong try can be tried again
- Chat starts a reading quiz when the subject is reading and the child says quiz, test me, or comprehension. It starts spelling practice when the child says spell or spelling, in any subject. Math "give me a problem" still works. The reply is character voice, not raw JSON
- Activity buttons above the chat input send those phrases the same way a typed message is sent. Math: Practice Problem + Spelling. Reading: Reading Quiz + Spelling. They hide while the mascot is responding
- Sprint 2 local test: button + phrase triggers, wrong/right verify for quiz and spelling, no answer/spelling leaks, `tsc` and build clean
- PR 3-13: local `rag-sources/` grade folders hold 39 new CC-licensed PDFs (EngageNY Math, CKLA Reading, CKSci Science). Listed in `rag-sources/README.md`. Not ingested
- PR 3-14: `TOPIC_MAP` science entries are real K–3 topic names (six per grade). Math and Reading unchanged
- PR 3-15: Grades 2–3 Math + Reading ingested. Total **3807** chunks (math 264 incl. G2 25 / G3 37; reading 3543 incl. G2 1485 / G3 1724). Dedup re-runs saved 0
- PR 3-16: Science K–3 ingested. Total **6570** (science 2763: K 593, 1 627, 2 906, 3 637). `Subject` includes science for RAG. Dedup re-runs saved 0
- PR 3-17: Science session flow — start/chat/RAG/evaluate/approve/reject accept science; Layer 3 Science branch; new path starts at K / Living and non-living things
- PR 3-18: Child subject picker shows Math, Reading, and Science (emerald 🔬). Verified at 375px
- PR 3-19: Approve promotes `currentGrade` when the approved topic is in a different TOPIC_MAP grade; same-grade (Shapes on K) does not promote. Response includes `gradeChanged` / `newGrade`
- PR 3-20: Child chat header shows a read-only grade/subject badge (`GradeSubjectBadge`) from the session store — e.g. "Math · Kindergarten"
- PR 3-21 local: Science K path + 6 chats + evaluate score 95 + mastery entry; grade-2 Math voice longer then reset to K; Science Ecosystems promote → grade 2; same-grade Weather patterns → grade unchanged; Math path + old opens untouched; `tsc` + build clean
- PR 3-22: all 8 characters have ElevenLabs Voice IDs in `characters.ts`; empty `ELEVENLABS_API_KEY=` in `.env.example`; real key stays in `.env.local`
- PR 3-23: `VoiceSettings` type; `getVoiceSettings` / `updateVoiceSettings` at `users/{parentUID}/settings/voice`; `voiceEnabled` on `useChildStore` (default false; dashboard loads it)
- PR 3-24: `VoiceSettingsCard` on parent dashboard (COPPA disclosure modal); `POST /api/settings/voice` (auth, 20/hr, Admin SDK write); Shadcn Switch + Dialog
- PR 3-25: `POST /api/tts` streams ElevenLabs `audio/mpeg`; auth + `voiceEnabled` gate + 60/hr; voice ID from character constants; key on Vercel Production + Development
- PR 3-26: `useSpeechInput` wraps Web Speech API (en-US, 8s silence, child-safe errors)
- PR 3-27: `MicrophoneButton` in child chat — only when voice enabled + speech supported; transcript auto-submits
- PR 3-28: `useTTSPlayback` + chat wiring — speaks mascot replies when voice on; tap avatar to stop
- PR 3-29: Voice e2e passed — COPPA opt-in, mic + TTS path, voice-off/unsupported fallbacks, TTS 401/403, no key leak. Voice left OFF. Math path untouched
- PR 3-30: README + CLAUDE Phase 2 docs; `tsc` / eslint / build clean; commit `ea67e79` on local `dev`. Deploy, live smoke, and `dev` → `main` wait for an explicit ask

**Not built yet**
- Parent decision on the waiting Shapes suggestion. Do not click it unless asked
- Watch celebrate in chat when Bram or Stella earns a star, at phone size. Idle and thinking were already watched. That PR 3-04 box stays open. Do not run six messages just to force a star
- The name question still uses the character emoji. Leave it
- Phase 2 production cutover: `vercel --prod` + live smoke + merge `dev` → `main` when asked
- Phase 3 (planning only): sibling profiles, teacher dashboard, streaks, freemium
- Merge leftover docs notes (`AGENTS.md`, bible docx) only when the user asks

**Live in production**
- Sprint 3 at https://spark-tutor-app.vercel.app: K–3 Math/Reading/Science, Science button, grade promotion, grade/subject badge, reading quiz + spelling, learning path, evaluator
- Voice stack + Phase 2 README are on local `dev` until deploy
- RAG corpus in Firestore: **6570** (math 264, reading 3543, science 2763)

---

## v1 Week-by-Week Summary
| Week | Theme | Status |
|---|---|---|
| Week 1 | Foundation & Chat UI | ✅ Complete |
| Week 2 | RAG Layer | ✅ Complete (10/10 PRs done) |
| Week 3 | Parent Layer & Agentic Summary | ✅ Complete (11/11 PRs done) |
| Week 4 | MCP Tool & Polish | ✅ Complete (15/15 PRs done) |

---

## Week 1 — PR Checklist (All Done)

| PR | Title | Branch | Status |
|---|---|---|---|
| 1-01 | Project Scaffold | `feature/project-scaffold` | ✅ Done |
| 1-02 | Folder Structure | `feature/folder-structure` | ✅ Done |
| 1-03 | Install Dependencies | `feature/dependencies` | ✅ Done |
| 1-04 | Environment Variables | `feature/env-setup` | ✅ Done |
| 1-05 | Firebase Client Setup | `feature/firebase-client` | ✅ Done |
| 1-06 | Shared Types | `feature/shared-types` | ✅ Done |
| 1-07 | Character Constants | `feature/character-constants` | ✅ Done |
| 1-08 | Zustand Stores | `feature/zustand-stores` | ✅ Done |
| 1-09 | Auth Layout & Login Page | `feature/auth-pages` | ✅ Done |
| 1-10 | Auth Provider & Route Protection | `feature/auth-provider` | ✅ Done |
| 1-11 | Character Selection Screen | `feature/character-selection` | ✅ Done |
| 1-12 | Claude API Route | `feature/claude-api` | ✅ Done |
| 1-13 | Chat UI — Message Bubbles | `feature/chat-bubbles` | ✅ Done |
| 1-14 | Chat UI — Input & Session | `feature/chat-input` | ✅ Done |
| 1-15 | Week 1 Integration Test & Deploy | `dev` | ✅ Done |

---

## Week 2 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 2-01 | Collect Source Documents | `feature/rag-source-docs` | ✅ Done |
| 2-02 | Firebase Vector Search Setup | `feature/vector-search-setup` | ✅ Done |
| 2-03 | Document Chunking Utility | `feature/doc-chunking` | ✅ Done |
| 2-04 | Gemini Embedding Setup | `feature/gemini-embeddings` | ✅ Done |
| 2-05 | Document Ingestion Script | `feature/ingestion-script` | ✅ Done |
| 2-06 | Ingest Reading Sources | `feature/ingest-reading` | ✅ Done |
| 2-07 | RAG Retrieval API Route | `feature/rag-retrieval` | ✅ Done |
| 2-08 | Wire RAG Into Chat | `feature/rag-in-chat` | ✅ Done |
| 2-09 | RAG Quality Check | `feature/rag-quality` | ✅ Done |
| 2-10 | Week 2 Integration Test & Deploy | `dev` | ✅ Done |

---

## Week 3 — PR Checklist

| PR | Title | Branch | Status |
|---|---|---|---|
| 3-01 | Firebase Admin Setup | `feature/firebase-admin` | ✅ Done |
| 3-02 | Session Tracking — Start | `feature/session-start` | ✅ Done |
| 3-03 | Session Tracking — Messages | `feature/session-messages` | ✅ Done |
| 3-04 | Stars Logic | `feature/stars-logic` | ✅ Done |
| 3-05 | Progress Bar | `feature/progress-bar` | ✅ Done |
| 3-06 | Session End Flow | `feature/session-end` | ✅ Done |
| 3-07 | Agentic Summary — Claude Call | `feature/agentic-summary` | ✅ Done |
| 3-08 | Save Summary to Firestore | `feature/save-summary` | ✅ Done |
| 3-09 | Parent Dashboard Layout | `feature/parent-dashboard` | ✅ Done |
| 3-10 | Session Summary Card | `feature/summary-card` | ✅ Done |
| 3-11 | Week 3 Integration Test & Deploy | `dev` | ✅ Done |

---

## What Works Right Now

### Week 1 (complete)
- Next.js 16.2.9, TypeScript strict mode, Tailwind v4, App Router
- Full `/src` folder structure established
- Firebase Auth (Email/Password) + Firestore live (`spark-tutor-96f9c`)
- All 6 Spark Squad characters (Blip🤖 Finn🦊 Zorro🐲 Luna🐰 Pip🧚 Nova🦉)
- Zustand stores: `useChildStore`, `useSessionStore`, `useAuthStore`
- Auth flow: signup → login → dashboard (placeholder) → character select → name → subject
- Claude chat route (`/api/chat`): SSE streaming, `[STAR EARNED]` detection, model `claude-haiku-4-5-20251001`
- Full chat UI: MascotAvatar, ChatBubble (child/mascot), ChatMessageList (auto-scroll, typing indicator), ChatInput, SubjectSelector
- Vercel deployment: https://spark-tutor-app.vercel.app — zero build errors, all routes working

### Week 4 (in progress — Jun 21, 12/15 done)
- **MCP math tool** — `/api/mcp/math-problem` generates grade-appropriate problems; answer never returned to client
- **MCP routing in chat** — `detectsProblemRequest()` triggers MCP before RAG when child asks for a practice problem
- **SVG avatars** — 6 geometric SVG components (`BlipAvatar`, `FinnAvatar`, `ZorroAvatar`, `LunaAvatar`, `PipAvatar`, `NovaAvatar`)
- **Avatar animations** — CSS keyframes: idle float, thinking tilt, celebration bounce (in `globals.css`)
- **AnimatedAvatar** — wrapper component applying correct animation class; celebration auto-reverts to idle
- **CharacterCard + MascotAvatar** — emoji placeholders replaced with SVG avatars; thinking/celebrating wired to chat state
- **Mobile polish (child)** — `h-dvh`, safe-area insets, touch targets verified, font sizes 16px+
- **Mobile polish (parent)** — `min-h-dvh`, nav spacing, `SessionSummaryCard` header wraps on narrow screens
- **Error & loading UI** — `ErrorMessage.tsx` (child + parent variants); `loading.tsx` + `error.tsx` for both chat and dashboard routes
- **Rate limiting** — `src/lib/upstash/ratelimit.ts`; `chatRatelimit` (30/hr) on `/api/chat`, `summaryRatelimit` (10/hr) on `/api/summary`; fail-open when env vars absent
- **Code quality** — `.prettierrc` created; Prettier run over all 80 src files; all ESLint errors + warnings resolved; 3 `console.error` calls removed; unused imports removed
- **Husky pre-commit hook** — `husky@9` + `lint-staged@16` installed; `.husky/pre-commit` runs `tsc --noEmit && prettier --check && eslint`; `lint-staged` config in package.json; hook verified firing on commit
- **Integration test fixes** — Upstash fail-open extended to bad credentials (try/catch); `WellDoneScreen` "Play Again!" button added; Firestore security rules fixed (client reads now allowed); `firestore.rules` committed to repo

### Week 3 (complete — Jun 17)
- **verifyAuthToken helper** — shared token verification across all protected API routes
- **Session lifecycle** — `/api/session/start` (creates Firestore doc) → `/api/session/star` (increments stars) → `/api/session/end` (closes session, triggers summary)
- **Message count tracking** — `/api/chat` increments `messageCount` in Firestore per AI response
- **Stars logic** — `useStars.ts` hook + `StarBurst.tsx` animation + Firestore sync
- **Progress bar** — `SessionProgressBar.tsx` fills over 10 messages, shows star badge
- **WellDoneScreen** — full-screen celebration after session ends
- **Agentic summary** — `buildSummaryPrompt.ts` + `/api/summary` sends session transcript to Claude, parses JSON, saves to Firestore
- **Parent dashboard** — nav bar layout, `DashboardHeader`, Shadcn `Card` layout
- **Session summary card** — `useSessionHistory.ts` (onSnapshot), `SessionSummaryCard.tsx` (Shadcn Card + Badge)
- **13 routes** building clean on Vercel production

### Week 2 (complete — Jun 17)
- **RAG source documents** — 17 PDFs in `rag-sources/` (9 math, 8 reading), CC-licensed, gitignored
- **CurriculumChunk types** — `src/types/rag.ts` (`CurriculumChunk`, `RankedChunk`, `GradeBand`)
- **vectorSearch.ts** — `saveChunk()`, `chunkExists()`, `queryByEmbedding()` (in-memory cosine similarity), `countChunks()`
- **chunkDocument.ts** — PDF → text extraction → 200–400 word chunks with 50-word overlap + full metadata
- **Gemini embedding** — `src/lib/gemini/client.ts` + `embed.ts` using `gemini-embedding-001` (3072-dim vectors)
- **Firestore corpus** — 202 math chunks + 334 reading chunks = **536 total chunks** in `curriculum_chunks` collection
- **Ingestion script** — `scripts/rag/ingestDocuments.ts` — full pipeline with deduplication (never re-embeds)
- **RAG retrieval route** — `src/app/api/rag/route.ts` — POST `{ query, subject }` → embed → cosine search → top-3 text
- **RAG wired into chat** — `/api/chat` now calls Gemini embed + Firestore query before building Claude system prompt
- **Quality verified** — `scripts/rag/testRetrieval.ts` — 10/10 sample K-1 questions return relevant chunks (score 0.66–0.75)
- **Model note**: `text-embedding-004` retired; `gemini-embedding-001` is the current stable model (3072 dims)

## Week 4 — PR Checklist (In Progress)

| PR | Title | Branch | Status |
|---|---|---|---|
| 4-01 | MCP Math Problem Generator | `feature/mcp-math-tool` | ✅ Done |
| 4-02 | Wire MCP Into Chat Router | `feature/mcp-routing` | ✅ Done |
| 4-03 | Character SVG Avatars | `feature/character-avatars` | ✅ Done |
| 4-04 | Character Animations | `feature/character-animations` | ✅ Done |
| 4-05 | Update Character Select + MascotAvatar | `feature/character-select-avatars` | ✅ Done |
| 4-06 | Mobile Polish — Child UI | `feature/mobile-polish-child` | ✅ Done |
| 4-07 | Mobile Polish — Parent UI | `feature/mobile-polish-parent` | ✅ Done |
| 4-08 | Privacy Policy Page | `feature/privacy-policy` | ✅ Done |
| 4-09 | Error States & Loading UI | `feature/error-and-loading` | ✅ Done |
| 4-10 | Rate Limiting | `feature/rate-limiting` | ✅ Done |
| 4-11 | Prettier & Lint Cleanup | `feature/code-quality` | ✅ Done |
| 4-12 | Husky Pre-commit Hook | `feature/husky` | ⏳ Pending |
| 4-13 | Final End-to-End Test | `dev` | ⏳ Pending |
| 4-14 | Vercel Production Deploy | `main` | ⏳ Pending |
| 4-15 | Portfolio README | `feature/readme` | ⏳ Pending |

---

## What Does Not Work Yet
- Nothing blocking — all tooling in place; PRs 4-13 through 4-15 are final testing + deploy + docs

## Completion Checklist (Final MVP Gate)
- [ ] All 4 weeks complete
- [ ] Live on Vercel with zero build errors
- [ ] README with live URL ready for portfolio
- [ ] Privacy policy page live
- [ ] No TypeScript errors
- [ ] No console.logs in production
- [ ] Mobile tested at 375px
- [ ] Parent dashboard shows real agentic summaries
- [ ] MCP math tool working in chat
- [ ] RAG retrieval grounded in OER curriculum
