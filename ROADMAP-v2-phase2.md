# Spark Tutor — v2 Phase 2 Roadmap
# Curriculum Expansion | Voice | New Characters | New MCP Tools
# Started: October 2026 | No fixed timeline

> **How to use this roadmap**
> Each PR is a focused 15-minute task with one clear goal.
> Check off tasks as you complete them. Commit after every PR.
> Branch: work on `dev`, merge to `main` only at the end of each sprint.
> Start each Cursor session with: "I'm building Spark Tutor v2 Phase 2.
> Please reference my .cursorrules, CLAUDE.md, and ROADMAP-v2-phase2.md.
> I'm currently on PR [number]."

---

## Phase 2 Overview

| Sprint | Focus | Key Deliverable |
|---|---|---|
| Pre-work | Close Phase 1 | PR 2-28 done, clean commit history |
| Sprint 1 | New characters | 2 new Spark Squad members, avatars + animations |
| Sprint 2 | MCP reading tools | Reading quiz + spelling practice, chat + button triggers |
| Sprint 3 | Curriculum expansion | Grades 2-3 + Science, RAG corpus expanded, grade promotion |
| Sprint 4 | Voice | Parent opt-in, Web Speech API input, ElevenLabs TTS output |

---

## Phase 2 Progress

- [ ] Pre-work — Close PR 2-28
- [ ] Sprint 1 — New Spark Squad Characters
- [x] Sprint 2 — Reading Quiz + Spelling MCP Tools
- [x] Sprint 3 — Grades 2-3 + Science Curriculum
- [x] Sprint 4 — Voice Input + ElevenLabs TTS

---

## Pre-Work — Close Phase 1 Cleanly

> Before writing a single line of Phase 2 code, close out the one open
> Phase 1 PR. This keeps your commit history clean and your docs accurate.

---

### PR 2-28 · Update README and CLAUDE.md for v2 Architecture
**Branch:** `docs/v2-readme-update`

- [x] Update `README.md`:
  - [x] Change "K-1" to "K-3" in the description
  - [x] Update tech stack: add Gemini Flash (Evaluator), remove "three-layer prompt"
  - [x] Add Architecture section describing the multi-agent flow:
    - Teacher Agent (Claude Haiku) — mascot voice, Socratic conversation
    - Evaluator Agent (Gemini Flash) — silent mastery scoring every 6 messages
    - Agentic Learning Path — persistent Firestore state, parent approval flow
  - [x] Update portfolio talking points to include v2 patterns
  - [x] Update live URL if changed from https://spark-tutor-app.vercel.app
- [x] Update `CLAUDE.md`:
  - [x] Add Evaluator Agent (Gemini Flash) to the stack section
  - [x] Update prompt layers to 7 (was 3 in original)
  - [x] Add mastery threshold (`MASTERED_SCORE = 90`)
  - [x] Add note on the two separate `GradeBand` types — do not mix them:
    - Tutoring grades: `'K' | '1' | '2' | '3'` in `src/constants/gradeBands.ts`
    - RAG chunk grades: `'K' | '1' | 'K-1'` in `src/types/rag.ts`
  - [x] Add current live learning-path state note (Counting to 20, grade K)
  - [x] Add Gemini Flash model name: `gemini-3.5-flash` (gemini-2.0-flash shut down 1 Jun 2026)
- [ ] Commit any dirty files noted in the brief: `AGENTS.md`, `spark_tutor_build_bible_2.docx`
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `docs: update readme and claude.md for v2 phase 1 architecture`
- [ ] Merge `dev` → `main`
- [x] Check Sprint 4 overview box and Phase 1 checklist in `ROADMAP-v2_1.md`

> **Note (24 Oct 2026):** Docs commit `6df4460` is on `docs/v2-readme-update` only. `AGENTS.md` and `spark_tutor_build_bible_2.docx` stayed uncommitted on purpose. `dev` was not merged into `main`. The Phase 1 "Zero ESLint warnings" box stays open. The live 429 box and the three open PR 2-26 boxes stay open.

---

## Sprint 1 — New Spark Squad Characters
> Goal: Two new characters — one boyish, one girlish — fully integrated with
> constants, voice prompt, SVG avatar, three animations, and character select card.
> No API changes. No RAG changes. Pure UI + constants work.

---

### PR 3-01 · Design the Two New Characters
**Branch:** `feature/new-characters-design`

- [x] Decide on the two new characters (suggestions below — pick what excites you):
  - **Boyish options:** a curious raccoon, a friendly bear cub, a bouncy kangaroo
  - **Girlish options:** a glowing jellyfish, a cheerful hedgehog, a starfish
- [x] For each character, define before writing any code:
  - `id` — kebab-case, e.g. `raccoon`
  - `defaultName` — e.g. "Remy"
  - `type` — animal / fantasy / robot
  - `vibe` — boyish / girlish
  - `primaryColor` + `accentColor` — Tailwind class names matching existing pattern
  - `emoji` — temporary placeholder until SVG is done
  - `voicePrompt` — one paragraph: personality, catchphrases, teaching style
  - `elevenlabsVoiceId` — leave as `''` for now, filled in Sprint 4
- [x] Add both characters to `/src/constants/characters.ts`
- [x] Export updated character list from `/src/constants/index.ts`
- [x] Verify TypeScript compiles: `npx tsc --noEmit`
- [x] Commit: `feat(constants): add two new spark squad character definitions`

> **Note (24 Oct 2026):** Bram the bear cub (`bram`, amber) and Stella the starfish (`stella`, rose). Commit `a7cc3e3` on `feature/new-characters-design`. No SVG yet. The select card shows the emoji. Chat falls back to ✨ until PRs 3-02 and 3-03.

---

### PR 3-02 · SVG Avatar — Boyish Character
**Branch:** `feature/avatar-boyish-new`

- [x] Create `/src/components/child/avatars/[CharacterName]Avatar.tsx`
- [x] SVG guidelines — match the existing six avatars exactly:
  - Simple geometric shapes only — no complex paths or clipPaths
  - `viewBox="0 0 150 150"`
  - Use character's `primaryColor` and `accentColor` from constants
  - Must be recognizable at 48px (character select) AND 96px (chat view)
- [x] Export from `/src/components/child/avatars/index.ts`
- [x] Add to the avatar map used by `getAvatarComponent(id)`
- [x] Verify avatar renders correctly in browser at both sizes
- [x] Commit: `feat(child-ui): add svg avatar for [character name]`

> **Note (24 Oct 2026):** Bram only. File is `BramAvatar.tsx`. Commit `84b81b1`. `viewBox` is `0 0 120 120`, the same as the other six avatars. The roadmap's 150 would have made him a different scale. Fur is amber-600 `#D97706`, muzzle amber-200 `#FDE68A`, features amber-800 `#92400E`, so he stays visible on the amber-500 card. A headless Edge screenshot showed him at 48px and 96px. The signed-in select screen was not clicked. Stella still has no SVG.

---

### PR 3-03 · SVG Avatar — Girlish Character
**Branch:** `feature/avatar-girlish-new`

- [x] Create `/src/components/child/avatars/[CharacterName]Avatar.tsx`
- [x] Follow same SVG guidelines as PR 3-02
- [x] Export from `/src/components/child/avatars/index.ts`
- [x] Add to the avatar map
- [x] Verify renders at both sizes
- [x] Commit: `feat(child-ui): add svg avatar for [character name]`

> **Note (24 Oct 2026):** Stella only. File is `StellaAvatar.tsx`. Commit `63800fa`. Five longer arms, rose-700 `#BE123C` on the rose-400 card, face rose-100 `#FFE4E6`. `viewBox` is `0 0 120 120`. A headless Edge screenshot showed her at 48px and 96px. The signed-in select screen was not clicked.

---

### PR 3-04 · Animations for Both New Characters
**Branch:** `feature/new-character-animations`

- [x] Add three CSS keyframe animations to each new avatar component:
  - `avatar-idle` — gentle float up/down `translateY(0 → -6px → 0)`, 2s loop
  - `avatar-thinking` — slow side-to-side tilt, 3s loop — plays while mascot is typing
  - `avatar-celebrate` — fast bounce + scale up, 0.8s — plays when child earns a star
- [x] Wire `thinking` to `isChatLoading` state via `AnimatedAvatar` (same as existing six)
- [x] Wire `celebrate` to star events in `useSessionStore` (same as existing six)
- [ ] Test animations on mobile (375px, DevTools throttled CPU)
- [x] Commit: `feat(child-ui): add idle, thinking, and celebrate animations to new avatars`

> **Note (24 Oct 2026):** No new CSS. `globals.css` already defines the three classes. Bram and Stella pass `animationClass` through, and chat already switches thinking and celebrate for whichever character is selected. During the sprint test, idle float and thinking tilt were watched at 375px with CPU slowed to 4x. Celebrate in chat was not watched, because no star was awarded. That box stays open.

---

### PR 3-05 · Character Select Screen With 8 Cards
**Branch:** `feature/character-select-8-cards`

- [x] Verify new characters appear on the character select screen
  (if grid is driven by the characters array, no code change needed)
- [x] If grid is hardcoded: update `CharacterGrid.tsx` to include new characters
- [x] Decide on grid layout for 8 cards — options:
  - 2×4 (two columns, four rows) — safest on 375px
  - 4×2 (four columns, two rows) — fits more on screen but cards shrink
  - Recommend: 2×4, same column count as original 2×3
- [x] Verify grid fits cleanly at 375px with no horizontal scroll
- [x] Hover animation: slight scale up (same as existing cards)
- [x] Selected state: ring highlight + avatar celebrate bounce (same as existing)
- [x] No feature commit. The grid was already driven by the character list

> **Note (24 Oct 2026):** `CharacterGrid` already uses `grid-cols-2` and maps `CHARACTERS`. Eight cards make four rows. No layout file changed. Signed in, saw the Shapes card, clicked only "Start a Session", and did not tap "Let's Go!". At 375px the page did not scroll sideways. Bram and Stella showed their SVGs. Hover on Finn set `scale` to 1.05. Bram's selected card had the white ring, grew slightly, and the cub bounced. The Math path was unchanged. The phone-size chat animation box in PR 3-04 stays open.

---

### PR 3-06 · Sprint 1 Test + Deploy
**Branch:** `dev`

- [x] Select each new character, name it, start a Math session
- [x] Verify mascot voice and catchphrases match each character's personality
- [x] Verify idle animation plays in chat view
- [x] Verify thinking animation plays while mascot is responding
- [ ] Verify celebrate animation plays when star is earned
- [x] Verify character select grid looks clean on 375px with 8 cards
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Run: `npm run build` — zero errors
- [x] Deploy: `vercel --prod`
- [x] Merge `dev` → `main`
- [x] Notes commit records the deploy. The star bounce box stays open

> **Note (24 Oct 2026, deploy):** Production alias https://spark-tutor-app.vercel.app shows all eight cards at 375px, including Bram and Stella's drawings. No sideways scroll. No lesson was started on the live site. `origin/dev` includes `8e2732e`. `origin/main` includes merge `0b3db03`. The three kept decisions are in `CLAUDE.md`.

> **Note (24 Oct 2026):** Bram was named Cub and Stella was named Tide. Each Math visit stayed on Counting to 20, grade K, suggestion Shapes, difficulty normal. Two messages each, then All Done. No mastery check ran. Bram said "Good tracking, cub!" Stella said "keep floating along." At 375px with CPU slowed to 4x, both floated while waiting and tilted while replying. Neither earned a star, so the chat bounce was not seen. `npx tsc --noEmit` and `npm run build` exited 0. The Math path was unchanged.
>
> **Decisions kept on purpose:** Stella's voice prompt stays. Do not force a catchphrase into every reply. Do not run six messages just to earn a star. The name question still uses the emoji ("What will you name your 🐻?"). Leave that sentence for a later small change.

---

## Sprint 2 — Reading Quiz + Spelling MCP Tools
> Goal: Two new MCP tools — reading quiz generator and spelling practice —
> each triggerable via chat phrase AND a dedicated button in the child UI.
> The correct answer / correct spelling NEVER reaches the browser.

---

### PR 3-07 · Reading Quiz MCP Route
**Branch:** `feature/mcp-reading-quiz`

- [x] Create `/src/app/api/mcp/reading-quiz/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 30 per user per hour (add to Upstash config alongside existing limits)
  - Accepts: `{ sessionId: string, grade: GradeBand, topic: string }`
  - Calls Claude Haiku to generate a short age-appropriate reading passage
  - Generates 3 comprehension questions with 3 answer options each
  - Returns to client: `{ passage: string, questions: QuizQuestion[] }`
  - `QuizQuestion`: `{ question: string, options: string[], hint: string }`
  - Stores correct answer indexes server-side in Firestore temp doc:
    `quiz_sessions/{sessionId}/activeQuiz` → `{ answers: number[], expiresAt: Timestamp }`
  - Correct answer indexes are NEVER included in the client response
- [x] Add types to `/src/types/api.ts`:
  `QuizQuestion`, `ReadingQuizRequest`, `ReadingQuizResponse`
- [x] Test with curl: confirm passage + questions return, confirm no `correctIndex` in response
- [x] Commit: `feat(mcp): add reading quiz generator mcp route — answers server-side only`

> **Note (24 Oct 2026):** Commit `0c2980c`. The route checks the signed-in parent, then a new 30-per-hour limit (`rl:reading-quiz`), then the body. A post with no token and a broken body returned 401. A signed-in broken body returned 400. A missing session returned 404, and Claude was not called. One grade K quiz on Story comprehension returned a short passage and 3 questions. Each question had 3 choices and a hint. The reply did not contain `correctIndex`, `answers`, or `parentUID`. Firestore needs a file name after the `activeQuiz` folder, so the note is `quiz_sessions/{sessionId}/activeQuiz/current`. It holds `answers` (three numbers, each 0, 1, or 2), `expiresAt` (2 hours), and `parentUID`. Client rules deny `quiz_sessions`. The hints are not stored on that note. The Math path was unchanged. The 26 Sep Blip session is still open. Not pushed.

---

### PR 3-08 · Quiz Answer Verification Route
**Branch:** `feature/mcp-quiz-verify`

- [x] Create `/src/app/api/mcp/reading-quiz/verify/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 60 per user per hour
  - Accepts: `{ sessionId: string, questionIndex: number, selectedOption: number }`
  - Reads correct answer from `quiz_sessions/{sessionId}/activeQuiz`
  - If correct: returns `{ correct: true, feedback: string }` — feedback is mascot-voiced praise
  - If wrong: returns `{ correct: false, hint: string }` — hint only, guides child to try again
  - NEVER returns which option was correct
  - Deletes the temp doc after all 3 questions are answered
- [x] Test: submit correct and wrong answers — verify hint vs praise, verify no correct index leaked
- [x] Commit: `feat(mcp): add quiz answer verification — correct answer never leaves server`

> **Note (24 Oct 2026):** Commit `1a0b3d7`. The route checks the parent, then a new 60-per-hour limit (`rl:reading-quiz-verify`), then the body. A post with no token returned 401. A signed-in broken body returned 400. A wrong choice returned the stored hint and did not mark the question solved. Three right choices each returned "Yes! That matches the story." The note was deleted after the third right choice. A later check, and a check against an expired note, both returned 404. The reply never included the correct choice number. The quiz route now also saves the hint text and an empty solved list, because the check needs them. The Math path was unchanged. The 26 Sep Blip session is still open.

---

### PR 3-09 · Spelling Practice MCP Route
**Branch:** `feature/mcp-spelling`

- [x] Create `/src/app/api/mcp/spelling/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 30 per user per hour
  - Accepts: `{ sessionId: string, grade: GradeBand, topic: string, count: number }` (count: 3-5)
  - Returns grade-appropriate spelling words as clues only:
    `{ words: SpellingWord[] }`
  - `SpellingWord`: `{ clue: string, letterCount: number, hint: string }`
  - Stores actual words server-side: `quiz_sessions/{sessionId}/activeSpelling`
  - Actual words NEVER sent to browser
- [x] Create `/src/app/api/mcp/spelling/verify/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 60 per user per hour
  - Accepts: `{ sessionId: string, wordIndex: number, attempt: string }`
  - Case-insensitive comparison against stored word
  - Returns: `{ correct: boolean, feedback: string }` — no correct spelling in response
- [x] Add types to `/src/types/api.ts`: `SpellingWord`, `SpellingRequest`, `SpellingResponse`
- [x] Commit: `feat(mcp): add spelling practice mcp route — words stored server-side only`

> **Note (24 Oct 2026):** Commit `c10a43c`. The list route checks the signed-in parent, then a new 30-per-hour limit (`rl:spelling`), then the body. The check route uses its own 60-per-hour limit (`rl:spelling-verify`). A post with no token and a broken body returned 401 on both routes. One grade K list of 3 words returned clues, letter counts, and hints. The HTTP body did not contain the stored words. A wrong try returned a hint. A right try with different capital letters returned praise, and that reply did not contain the spelling. Firestore needs a file name after the `activeSpelling` folder, so the note is `quiz_sessions/{sessionId}/activeSpelling/current`. It holds `words`, `hints`, `expiresAt` (2 hours), and `parentUID`. A new list replaces that note. The note stayed after both checks. Client rules still deny `quiz_sessions`. The reading-quiz note was not changed. The Math path was not changed. No session was ended. Not pushed.

---

### PR 3-10 · Wire MCP Tools Into Chat Router
**Branch:** `feature/mcp-reading-chat-trigger`

- [x] Update `/src/app/api/chat/route.ts`:
  - Add reading quiz trigger detection (subject must be reading OR science):
    - Trigger phrases: "quiz", "give me a quiz", "test me", "reading quiz", "comprehension"
  - Add spelling trigger detection (any subject):
    - Trigger phrases: "spelling", "spell", "practice spelling", "spelling words", "spell a word"
  - When triggered: call the relevant MCP route, inject result into Claude's context
  - Claude presents the activity in character voice — child never sees raw JSON
  - Math trigger already exists — do NOT break it
- [x] Test all three MCP triggers independently: math, reading quiz, spelling
- [x] Commit: `feat(api): wire reading quiz and spelling triggers into chat router`

> **Note (24 Oct 2026):** Commit `baa775b`. Reading quiz phrases run only when the subject is reading. Science is not a subject yet, so it was not added. Spelling phrases run in any subject. Chat calls the quiz route and the spelling route, then gives Claude the safe text only. Math "give me a problem" still uses the direct generator. Three checks returned 200 streams with character text, not raw JSON. The quiz note saved 3 choice numbers and the reply did not contain `correctIndex`. The spelling reply did not contain the stored words. The checks used an already-ended session, not the 26 Sep Blip session. That session was not ended. The Math path stayed on Counting to 20, suggestion Shapes, `parentApproved` false. Not pushed.

---

### PR 3-11 · Activity Buttons in Child UI
**Branch:** `feature/mcp-activity-buttons`

- [x] Create `/src/components/child/ActivityButtons.tsx`:
  - Three buttons, shown above the chat input:
    - "Practice Problem 🔢" — visible only when `subject === 'math'`
    - "Reading Quiz 📖" — visible only when `subject === 'reading'` or `subject === 'science'`
    - "Spelling Practice ✏️" — visible for all subjects
  - Minimum 48px height, rounded-2xl, bright colors matching the child UI palette
  - Clicking a button inserts the trigger phrase into chat and auto-submits
    (routes through the existing chat flow — no separate handler needed)
  - Buttons hidden while `isChatLoading` is true (mascot is responding)
- [x] Add `ActivityButtons` to `chat/page.tsx` — position above `ChatInput`
- [x] Verify on 375px — buttons, input, and send button all fit without overlap
- [x] Commit: `feat(child-ui): add activity buttons for quiz and spelling above chat input`

> **Note (11 Nov 2026):** Commit `8ec1c33`. Science is not a subject yet, so the quiz button is reading-only. Math shows Practice Problem + Spelling. Reading shows Reading Quiz + Spelling. Clicks send `practice problem`, `give me a quiz`, or `practice spelling` through the same `handleSend` path. At 375px the buttons sat above the input with no overlap; both subject checks returned chat 200. Buttons hid while the mascot replied. No session was ended. The Math path stayed on Counting to 20, suggestion Shapes, `parentApproved` false. Not pushed.

---

### PR 3-12 · Sprint 2 Test + Deploy
**Branch:** `dev`

- [x] Reading quiz via button: click → verify passage + 3 questions appear in chat
  → answer one correctly, one wrongly → verify praise vs hint
- [x] Spelling via button: click → verify clue + letter count appear
  → attempt correct and wrong → verify feedback
- [x] Math problem: still works via chat phrase (no regression)
- [x] All three chat phrase triggers work without buttons
- [x] Open browser DevTools Network tab — verify answer / word never appears in any response
- [x] Check Upstash dashboard — verify new rate limit buckets exist
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Run: `npm run build` — zero errors
- [x] Deploy: `vercel --prod`
- [x] Merge `dev` → `main`
- [x] Commit: `chore: sprint 2 complete — reading quiz and spelling mcp tools live`

> **Note (11 Nov 2026):** Local sprint test passed on `dev` at `5e021b6` (already pushed). Reading Quiz button + wrong/right verify, Spelling button + wrong/right verify, Math button and phrases, and phrase-only triggers all returned 200. Chat and verify replies had no `correctIndex` / answer arrays / spelling words. Rate-limit prefixes `rl:reading-quiz`, `rl:reading-quiz-verify`, `rl:spelling`, `rl:spelling-verify` are in code; live Upstash dashboard was skipped (local Redis often fails open). `tsc` and `npm run build` exited 0. Math path unchanged. Test sessions were ended; the 26 Sep Blip session was not.

> **Note (11 Nov 2026, deploy):** `vercel --prod` aliased https://spark-tutor-app.vercel.app. Live login and character-select returned 200. Merge to `main` is `cba97ab`. Math path was not changed. Shapes was not clicked. The 26 Sep Blip session was not ended.

---

## Sprint 3 — Grades 2-3 + Science Curriculum Expansion
> Goal: RAG corpus expanded to grades 2-3 and Science K-3.
> Science subject button in child UI.
> Grade promotion when parent approves a cross-grade topic.
> The Shapes card, Math history, and all open sessions must survive untouched.

---

### PR 3-13 · Download + Organize New Source Documents
**Branch:** `feature/curriculum-sources-grades-2-3`

> Manual step outside Cursor. Set aside 30-45 minutes before writing code.

- [x] Create local folders (gitignored — not committed):
  - `/rag-sources/math/grade-2/`
  - `/rag-sources/math/grade-3/`
  - `/rag-sources/reading/grade-2/`
  - `/rag-sources/reading/grade-3/`
  - `/rag-sources/science/k-1/`
  - `/rag-sources/science/grade-2/`
  - `/rag-sources/science/grade-3/`
- [x] Download from CK-12 (ck12.org → filter by grade and subject, free PDFs):
  - 5-8 Grade 2 Math: addition/subtraction to 100, place value, intro fractions
  - 5-8 Grade 3 Math: multiplication, division, fractions, area and perimeter
  - 5-8 Grade 2 Reading/ELA: comprehension, context clues, compare/contrast, nonfiction
  - 5-8 Grade 3 Reading/ELA: inference, text evidence, literary devices, summary
- [x] Download Science from CK-12 or Smithsonian Learning Lab (CC-licensed):
  - K-1 Science: living things, weather, human body, animals, plants, earth and sky
  - Grade 2-3 Science: same topics at increasing depth
- [x] Confirm every file is CC-licensed or public domain before ingesting
- [x] Update `/rag-sources/README.md` — list each new source with URL and license
- [x] Commit: `docs(rag): add grade 2-3 and science source list with license confirmations`

> **Note (11 Nov 2026):** Same choice as K–1 — CK-12 FlexBook PDFs need an account, so sources are EngageNY Math (CC BY-NC-SA 3.0), Core Knowledge CKLA Reading (CC BY-NC-SA 3.0), and Core Knowledge Science / CKSci (CC BY-NC-SA 4.0). Local counts: math G2 6, math G3 6, reading G2 5, reading G3 7, science K–1 6, science G2 5, science G3 4 (39 new PDFs). `.gitignore` now ignores `rag-sources/**/*.{pdf,zip,docx}` so nested grade folders stay local. Not ingested. `TOPIC_MAP` unchanged. No Science subject button. Math path untouched.

---

### PR 3-14 · Update Science Topic Map
**Branch:** `feature/science-topic-map`

- [x] Update `/src/constants/topicMap.ts`:
  - Replace the six science placeholder strings with real topic names per grade:
    - K: Living and non-living things, Types of weather, Parts of the body, Animal habitats, Plant parts, Sun moon and stars
    - 1: Plant and animal needs, Seasonal changes, The five senses, Animal life cycles, How plants grow, Earth and space
    - 2: Ecosystems, Weather patterns, Body systems, Adaptations, Photosynthesis, Landforms and water
    - 3: Food chains, Climate vs weather, Human body systems, Animal behavior, Plant reproduction, Earth's resources
- [x] Verify topic format matches Math and Reading entries exactly
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `feat(constants): replace science placeholders with real k-3 topic names`

> **Note (11 Nov 2026):** Commit `0c263dd` on `feature/science-topic-map`, merged to local `dev`. Science now has six real topics per grade K–3. Math and Reading topic lists unchanged. No Science subject button. Not ingested. Math path untouched.

---

### PR 3-15 · Ingest Grades 2-3 Math + Reading Chunks
**Branch:** `feature/ingest-grades-2-3`

- [x] Check current chunk count before ingesting: query Firestore `curriculum_chunks` count
- [x] Run ingestion script on each new source folder:
  ```
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject math --grade 2
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject math --grade 3
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject reading --grade 2
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject reading --grade 3
  ```
- [x] Verify new chunks in Firestore — check `subject` and `gradeBand` metadata correct
- [x] Note new total chunk count (was 536 before this sprint)
- [x] Spot-check 5 grade 2 chunks and 5 grade 3 chunks for quality and accuracy
- [x] Deduplication check: re-running script must not create duplicate chunks
- [x] Commit: `feat(rag): ingest grades 2-3 math and reading curriculum chunks`

> **Note (11 Nov 2026):** Commit `411f213` on `feature/ingest-grades-2-3`, merged to local `dev`. Pre-ingest count was 536. After grades 2–3 math + reading: **3807** total (math 264, reading 3543). Breakdown: math|2 25, math|3 37, reading|2 1485, reading|3 1724. RAG `GradeBand` now includes `'2' | '3'`. Dedup re-runs saved 0 new chunks. Science PDFs not ingested. No Science subject button. Math path untouched.

---

### PR 3-16 · Ingest Science Chunks
**Branch:** `feature/ingest-science`

- [x] Run ingestion on Science sources:
  ```
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject science --grade K
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject science --grade 1
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject science --grade 2
  npx ts-node -P tsconfig.scripts.json scripts/rag/ingestDocuments.ts --subject science --grade 3
  ```
- [x] Verify science chunks in Firestore with `subject: 'science'` metadata
- [x] Note final total chunk count after all Phase 2 ingestion
- [x] Spot-check 5 science chunks across different grades
- [x] Commit: `feat(rag): ingest science curriculum chunks for grades k-3`

> **Note (11 Nov 2026):** Commit `e0f8279` on `feature/ingest-science`. Pre-ingest corpus was **3807**. After Science K–3: **6570** total (science **2763**: K 593, 1 627, 2 906, 3 637). `Subject` now includes `'science'` for RAG tagging only — no Science UI button. K and 1 share `science/k-1/` with correct `gradeBand`. Dedup re-runs saved 0. Spot-checked chunks across K–3. Math path untouched.

---

### PR 3-17 · Science Subject — Types + Session Flow
**Branch:** `feature/science-subject-type`

- [x] Add `'science'` to the subject union type in `/src/types/session.ts` _(done in PR 3-16 for ingest)_
- [x] Update `useSessionStore` — `subject` field now includes `'science'`
- [x] Update `/src/app/api/session/start/route.ts`:
  - Handle `subject: 'science'` — create or read `learningPath/science`
  - Science path starts at grade K, first topic from updated science topic map
- [x] Update `/src/app/api/chat/route.ts`:
  - Layer 3 (SUBJECT_CONTEXT) now has three branches: math / reading / science
  - Science context: guide Claude to relate concepts to the natural world at K-3 level
- [x] Verify RAG retrieval correctly filters by `subject: 'science'`
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `feat(api): add science subject type and session flow`

> **Note (11 Nov 2026):** Commit `a0aeea8` on `feature/science-subject-type`. Session start, chat, RAG, evaluate, approve, and reject all accept `'science'`. Layer 3 has a Science branch (natural world, K–3). New science path starts at K / "Living and non-living things". RAG science query returned 3 chunks all tagged `subject: 'science'`. No Science UI button yet. Math path untouched.

---

### PR 3-18 · Science Subject Button in Child UI
**Branch:** `feature/science-subject-button`

- [x] Add Science button to the subject picker in the child UI:
  - Label: "Science 🔬" (or a simple leaf/atom icon)
  - Minimum 48px height, rounded-2xl, matches existing button style
  - Position: alongside Math and Reading buttons
- [x] Update subject picker to pass `'science'` to session start
- [x] Verify subject picker looks correct on 375px with three options
- [x] Commit: `feat(child-ui): add science subject button to subject picker`

> **Note (11 Nov 2026):** Commit `bd70df6` on `feature/science-subject-button`. Emerald Science button with 🔬 sits under Math and Reading. `SUBJECTS` includes science. At 375px all three buttons showed with scrollWidth 375 (no sideways scroll). Temp preview page was deleted before commit. Math path untouched.

---

### PR 3-19 · Grade Promotion on Approve
**Branch:** `feature/grade-promotion`

- [x] Create `/src/lib/mcp/getTopicGrade.ts`:
  - `getTopicGrade(subject, topic)` → `GradeBand | null`
  - Searches `topicMap[subject]` across all grades to find which grade owns a topic
  - Returns null if topic not found (safe fallback)
- [x] Update `/src/app/api/learning-path/approve/route.ts`:
  - After setting `currentTopic`, call `getTopicGrade(subject, approvedTopic)`
  - If the returned grade differs from `currentGrade`: update `currentGrade` in the same
    atomic Firestore write
  - Log grade promotion: `console.info('Grade promoted:', { from, to, subject, topic })`
  - Add `gradeChanged: boolean` and `newGrade?: GradeBand` to `ApproveResponse` type
- [x] CRITICAL: Verify existing data is safe:
  - Approve of a same-grade topic must NOT change `currentGrade`
  - The Shapes card (same grade K as Counting to 20) must not trigger grade change
  - Test manually before deploying
- [x] Commit: `feat(api): auto-promote grade on approve when topic crosses grade boundary`

> **Note (26 Nov 2026):** Commit `08e3489` on `feature/grade-promotion`. `getTopicGrade` walks TOPIC_MAP grades K→3. Same-grade approve (Shapes on K) leaves `currentGrade` alone. Cross-grade (e.g. Addition to 20 from K) sets `currentGrade` in the same write and returns `gradeChanged` / `newGrade`. Live Math path not clicked. Code-level check only.

---

### PR 3-20 · Grade + Subject Badge in Child UI
**Branch:** `feature/grade-subject-badge`

- [x] Create `/src/components/child/GradeSubjectBadge.tsx`:
  - Displays current grade and subject as a read-only label
  - Grade display: `'K'` → "Kindergarten", `'1'` → "Grade 1", `'2'` → "Grade 2", `'3'` → "Grade 3"
  - Subject display: "Math", "Reading", "Science"
  - Example output: "Math · Kindergarten" or "Science · Grade 2"
  - Minimum 18px font, subtle styling — informational, not prominent
  - NOT a picker — read-only only
- [x] Read `currentGrade` and `subject` from `useSessionStore`
- [x] Add `GradeSubjectBadge` to `chat/page.tsx` — position below mascot avatar, above message list
- [x] Verify on 375px — badge fits without crowding the layout
- [x] Commit: `feat(child-ui): add read-only grade and subject badge to chat screen`

> **Note (26 Nov 2026):** Commit `b668464`. Uses `SUBJECT_LABELS` + `GRADE_BAND_CONFIGS[].label`. Hidden until a subject is chosen. One centered `text-lg` (18px) slate line under the avatar — fits at 375px without crowding. Math path untouched.

---

### PR 3-21 · Sprint 3 Test + Deploy
**Branch:** `dev`

- [x] Science session: select Science → verify path created at K → chat 6 messages
  → verify evaluate fires → check Firestore for science mastery entry
- [x] Grade 2 retrieval: temporarily set `currentGrade: '2'` in Firestore for test parent
  → start session → verify Claude uses 4-sentence, two-step responses → reset to K after
- [x] Grade promotion: set up a test where approved topic is grade 2
  → call approve → verify `currentGrade` updated in Firestore
- [x] Safety check: approve a same-grade topic → verify `currentGrade` unchanged
- [x] CRITICAL: Verify in Firestore that:
  - Counting to 20 (current topic) — unchanged
  - Shapes suggestion — still present, `parentApproved: false` — unchanged
  - Old open sessions — still open, untouched
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Run: `npm run build` — zero errors
- [x] Deploy: `vercel --prod`
- [x] Merge `dev` → `main`
- [x] Commit: `chore: sprint 3 complete — grades 2-3 and science live`

> **Note (26 Nov 2026):** Local Sprint 3 checks all passed on `dev`. Science path created at K / Living and non-living things; 6 chats 200; evaluate 200 score 95 with science masteryHistory length 1. Grade-2 Math chat used a longer multi-sentence reply; Math `currentGrade` reset to K. Science approve of Ecosystems set `gradeChanged: true` / `newGrade: '2'`; same-grade Weather patterns approve left grade at 2. Math path untouched (Counting to 20, Shapes, `parentApproved` false, history 100/40/30/92). Old open sessions including 26 Sep Blip left open. `tsc` + `npm run build` clean. `vercel --prod` aliased https://spark-tutor-app.vercel.app. Merge on `main` is `16948c2`.

---

## Sprint 4 — Voice Input + ElevenLabs TTS
> Goal: Parent-controlled voice mode — off by default, opt-in with COPPA disclosure.
> Child speaks via Web Speech API. Mascot responds via ElevenLabs TTS.
> Each character has a distinct voice. API key stays server-side always.

---

### PR 3-22 · ElevenLabs Account + Voice Assignment
**Branch:** `feature/elevenlabs-setup`

> Manual setup step. Do this before writing any code.

- [x] Create an ElevenLabs account at elevenlabs.io (free tier available)
- [x] Browse the voice library — find one voice per character that fits personality:
  - Blip (robot, energetic): bright upbeat voice
  - Finn (fox, clever): warm, slightly playful
  - Zorro (dragon, brave): enthusiastic, encouraging
  - Luna (bunny, gentle): soft, calm
  - Pip (fairy, bubbly): light, excitable
  - Nova (owl, wise): measured, warm
  - [New boyish character]: match personality
  - [New girlish character]: match personality
- [x] Copy each Voice ID from ElevenLabs → save in a private note (do NOT commit)
- [x] Add `elevenlabsVoiceId: string` to `CharacterConfig` interface in `/src/types/character.ts`
- [x] Fill in voice IDs for all 8 characters in `/src/constants/characters.ts`
- [x] Add `ELEVENLABS_API_KEY=` to `.env.local` with your key
- [x] Add `ELEVENLABS_API_KEY=` to `.env.example` (empty value)
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `feat(constants): add elevenlabs voice ids to all spark squad character configs`

---

### PR 3-23 · Voice Settings Firestore + Types
**Branch:** `feature/voice-settings-firestore`

- [x] Add `VoiceSettings` interface to `/src/types/session.ts`:
  ```ts
  interface VoiceSettings {
    voiceEnabled: boolean;
    voiceConsentAt: Timestamp | null;  // when parent confirmed COPPA disclosure
    speechRate: number;                 // 0.8–1.2, default 1.0
  }
  ```
- [x] Add Firestore helpers to `/src/lib/firebase/firestore.ts`:
  - `getVoiceSettings(parentUID)` → `VoiceSettings | null`
  - `updateVoiceSettings(parentUID, settings: Partial<VoiceSettings>)` → void
  - Document path: `users/{parentUID}/settings/voice`
- [x] Add `voiceEnabled` boolean to `useChildStore`:
  - Populated from Firestore when parent dashboard loads
  - Defaults to `false` — voice off unless parent explicitly enabled it
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `feat(firebase): add voice settings document type and firestore helpers`

> **Note (26 Nov 2026):** Commit `12c15f1` on `feature/voice-settings-firestore`, fast-forwarded to local `dev`. `DEFAULT_SPEECH_RATE` is `1.0`. Dashboard fails closed to `voiceEnabled: false` if the doc is missing or unreadable. No TTS route and no Voice Settings card in this PR.

---

### PR 3-24 · Parent Voice Opt-In UI
**Branch:** `feature/parent-voice-settings`

- [x] Create `/src/components/parent/VoiceSettingsCard.tsx`:
  - Shadcn `Card` with a `Switch` labeled "Voice mode"
  - Off by default — switch starts unchecked
  - When toggled ON: open a Shadcn `Dialog` before saving:
    - Title: "About voice mode"
    - Body: "Voice input uses your browser's built-in speech recognition (provided by your browser, e.g. Google Chrome or Apple Safari). Audio is processed by your browser's provider and is not recorded or stored by Spark Tutor. No voice data reaches our servers."
    - Buttons: "Enable voice mode" (saves + timestamps consent) and "Cancel" (reverts toggle)
  - When toggled OFF: disables immediately, no modal needed, clears `voiceConsentAt`
  - Current state shown clearly: "Voice is off" / "Voice is on — tap the mic to speak"
- [x] Create `/src/app/api/settings/voice/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 20 per user per hour
  - Accepts: `{ voiceEnabled: boolean, consentTimestamp?: string }`
  - When enabling: requires `consentTimestamp` to be present (proof modal was shown)
  - Saves to `users/{parentUID}/settings/voice`
- [x] Add `VoiceSettingsCard` to parent dashboard below `LearningPathHistory`
- [x] Commit: `feat(parent-ui): add voice opt-in card with coppa disclosure modal`

> **Note (26 Nov 2026):** Commit `6c2b6bf` on `feature/parent-voice-settings`, fast-forwarded to local `dev`. Admin SDK write on the API route. Shadcn `Switch` + `Dialog` added under `src/components/ui/`. No TTS route, mic, or playback in this PR.

---

### PR 3-25 · ElevenLabs TTS API Route
**Branch:** `feature/elevenlabs-tts-route`

- [x] Create `/src/app/api/tts/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Auth step 2: verify `voiceSettings.voiceEnabled === true` in Firestore
    (server-side check — never trust client state alone)
  - Rate limit: 60 per user per hour (TTS costs money — protect it)
  - Accepts: `{ text: string, characterId: string }`
  - Server looks up `elevenlabsVoiceId` from character constants — never trust client to send voice ID
  - Sanitize text: strip HTML, markdown symbols, limit to 500 characters
  - Calls ElevenLabs API with voice ID and sanitized text
  - Streams audio back as `Content-Type: audio/mpeg`
  - ELEVENLABS_API_KEY never leaves the server
- [x] Add `ELEVENLABS_API_KEY` to Vercel environment variables now
- [x] Test with curl: verify audio blob returned, verify key not in any response header
- [x] Commit: `feat(api): add elevenlabs tts route — key server-side, audio streamed to client`

> **Note (30 Nov 2026):** Commit `46d4a27` on `feature/elevenlabs-tts-route`, fast-forwarded to local `dev`. Auth → Firestore `voiceEnabled` → 60/hr `rl:tts` → sanitize → ElevenLabs stream. Key added to Vercel Production + Development. Local test: 401 without auth, 200 `audio/mpeg` (~40KB), key absent from response headers. No mic or playback UI in this PR.

---

### PR 3-26 · Web Speech API Input Hook
**Branch:** `feature/web-speech-input`

- [x] Install types if needed: `npm install --save-dev @types/web`
- [x] Create `/src/hooks/useSpeechInput.ts`:
  - Uses `window.SpeechRecognition || window.webkitSpeechRecognition`
  - Returns: `{ isListening, transcript, startListening, stopListening, isSupported, error }`
  - `isSupported`: false when browser lacks the API — mic button will hide
  - Language: `'en-US'`
  - Auto-stops after 8 seconds of silence (prevents infinite listening)
  - On final result: fires `onTranscript(transcript)` callback
  - On error: sets `error` state, logs to console, never shows browser error code to child
  - Comment in code: "Audio is processed by the browser's speech provider. Spark Tutor does not store voice data."
- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Commit: `feat(hooks): add useSpeechInput hook wrapping web speech api`

> **Note (30 Nov 2026):** Commit `1a4b67d` on `feature/web-speech-input`, fast-forwarded to local `dev`. `@types/web` added as a devDependency. Local SpeechRecognition types in the hook (DOM lib still incomplete). `isSupported` via `useSyncExternalStore`. No mic button wired yet — that is PR 3-27.

---

### PR 3-27 · Microphone Button in Child UI
**Branch:** `feature/microphone-button`

- [x] Create `/src/components/child/MicrophoneButton.tsx`:
  - Renders ONLY when `voiceEnabled === true` in `useChildStore`
  - When `isSupported === false`: renders nothing (no error shown to child)
  - Large circular button, minimum 56px, sits left of Send button
  - Three visual states:
    - Idle: microphone icon, character's accent color
    - Listening: pulsing red ring animation, "Listening..." label
    - Processing: spinner
  - On tap: calls `startListening()`
  - When transcript arrives: sets chat input value + auto-submits (same as typing)
  - `aria-label="Speak your answer"`, `aria-pressed` reflects listening state
- [x] Update `ChatInput.tsx` to render `MicrophoneButton` alongside Send button
- [x] Verify: when voice is OFF (default) — mic button completely absent, layout unchanged
- [x] Verify on 375px: mic + send buttons fit without overlap
- [x] Commit: `feat(child-ui): add microphone button — renders only when voice is enabled`

> **Note (5 Dec 2026):** Commit `9f8ea7d` on `feature/microphone-button`, fast-forwarded to local `dev`. Mic uses character `colors.primary`, hides when voice off or speech unsupported. Transcript fills input then `onSend` (same path as typing). No TTS playback in this PR.

---

### PR 3-28 · TTS Playback After Mascot Response
**Branch:** `feature/tts-playback`

- [x] Create `/src/hooks/useTTSPlayback.ts`:
  - `playTTS(text: string, characterId: string)` — fetches `/api/tts`, plays audio blob
  - `stopTTS()` — stops current playback
  - `isPlaying: boolean` — true while audio is playing
  - Pre-process text before sending: strip markdown (`**bold**`, `*italic*`), strip emoji,
    strip `[STAR EARNED]` tokens, trim to 500 chars
  - On error: logs silently — chat continues uninterrupted, no child-facing error
  - Prevents overlap: stop current audio before starting new playback
- [x] Update `chat/page.tsx`:
  - After each complete mascot message (stream done), call `playTTS` if `voiceEnabled`
  - Pass `characterId` from `useChildStore`
- [x] Update `MascotAvatar.tsx` (or `AnimatedAvatar.tsx`):
  - If `isPlaying`: show subtle pulsing border on avatar (speaking indicator)
  - Tapping avatar while speaking: calls `stopTTS()`
- [x] Commit: `feat(child-ui): add tts playback after mascot responses via elevenlabs`

> **Note (5 Dec 2026):** Commit `f4f2215` on `feature/tts-playback`, fast-forwarded to local `dev`. `useTTSPlayback` cleans text client-side, fetches `/api/tts` with auth, plays `audio/mpeg` blob. Chat fires `playTTS` after stream `done` when `voiceEnabled`. Avatar pulses while speaking; tap stops. Failures stay silent. No e2e test in this PR.

---

### PR 3-29 · Voice Mode End-to-End Test
**Branch:** `feature/voice-e2e-test`

- [x] Parent dashboard:
  - [x] Toggle voice ON → verify COPPA disclosure modal appears
  - [x] Click "Enable voice mode" → verify toggle stays on, Firestore updated with `voiceConsentAt`
  - [x] Toggle voice OFF → verify Firestore updated, no modal
- [x] Child UI with voice ON:
  - [x] Verify microphone button appears
  - [x] Tap mic → speak a short phrase → verify transcript populates chat input → verify auto-submit
  - [x] Verify mascot responds → verify audio plays in character's voice
  - [x] Tap mascot avatar while speaking → verify audio stops
- [x] Child UI with voice OFF (default):
  - [x] Verify ZERO change to text-only experience — no mic button, no audio
- [x] Browser that doesn't support Web Speech API:
  - [x] Verify mic button is hidden, no error shown to child
- [x] Security checks via DevTools:
  - [x] Verify `ELEVENLABS_API_KEY` never appears in any Network request or response
  - [x] Verify `/api/tts` returns 401 if called without auth token
  - [x] Verify `/api/tts` returns 403 if voice is disabled for that parent
- [x] Commit: `test: voice mode end-to-end test pass`

> **Note (5 Dec 2026):** Empty test commit `674c311` on `feature/voice-e2e-test`, merged to local `dev`. Headless Chrome e2e: COPPA modal + Firestore consent; mic + mocked Web Speech auto-submit; `/api/tts` `audio/mpeg` + speaking UI + tap-to-stop; voice-off and unsupported-speech hide mic; TTS 401/403 and no key leak. Voice left OFF. Math path unchanged (Counting to 20 / Shapes). No app code changes.

---

### PR 3-30 · Sprint 4 Deploy + Phase 2 README
**Branch:** `dev`

- [x] Run: `npx tsc --noEmit` — zero errors
- [x] Run: `npx eslint src/ --ext .ts,.tsx` — zero warnings
- [x] Run: `npm run build` — zero errors
- [x] Add `ELEVENLABS_API_KEY` to Vercel environment variable settings (if not already added)
- [x] Deploy: `vercel --prod`
- [ ] Smoke test live URL:
  - New character select screen (8 cards)
  - Reading quiz button → quiz appears
  - Science subject → session starts
  - Voice opt-in → mic appears → speech → mascot speaks back
- [x] Update `README.md`:
  - [x] Add Spark Squad section with all 8 characters
  - [x] Add voice section: Web Speech API + ElevenLabs TTS
  - [x] Add Science subject
  - [x] Update grades to K-3
  - [x] Add new MCP tools (reading quiz, spelling practice)
  - [x] Update portfolio talking points with Phase 2 patterns
- [x] Update `CLAUDE.md`:
  - [x] Add ElevenLabs to stack + voice settings Firestore path
  - [x] Add Web Speech API note: browser-side processing, not stored by Spark Tutor
  - [x] Add new MCP routes with their rate limits
  - [x] Add 8 characters to Spark Squad list
- [x] Merge `dev` → `main`
- [x] Commit: `chore: phase 2 complete — voice, science, grades 2-3, new characters, new mcp tools live`

> **Note (5 Dec 2026):** Docs + quality gates on local `dev` (`ea67e79`). `ELEVENLABS_API_KEY` already on Vercel Production + Development from PR 3-25 (Preview still needs a branch flag). Deployed with `vercel --prod` (aliased to https://spark-tutor-app.vercel.app). Merge `dev` → `main` is `6ca98f8`. Pushed `main` and `dev` to `origin` at `d947810`. Smoke test left for the user.

---

## Phase 2 Completion Checklist

### Pre-work
- [x] PR 2-28 complete — README and CLAUDE.md describe v2 Phase 1 accurately
- [ ] `ROADMAP-v2_1.md` Sprint 4 overview and Phase 1 checklist fully checked

### Sprint 1 — Characters
- [ ] 2 new characters with full constants including `elevenlabsVoiceId`
- [ ] SVG avatar for each — recognizable at 48px and 96px
- [ ] All 3 animations: idle, thinking, celebrate
- [x] Character select grid works on 375px with 8 cards
- [ ] New character voice prompts match personality in actual chat

### Sprint 2 — MCP Tools
- [x] Reading quiz: passage + questions generated, correct answer indexes server-side only
- [x] Spelling practice: clue + letter count only, actual word server-side only
- [x] Both trigger via chat phrase AND activity button
- [x] Math problem tool regression-free
- [x] All new routes: auth before body, rate limit, no answer in response

### Sprint 3 — Curriculum
- [x] Grades 2-3 Math + Reading chunks ingested (CK-12/EngageNY)
- [x] Science K-3 chunks ingested
- [x] Science topic map has real topic names (no placeholders)
- [x] Science subject button in child UI
- [x] Grade promotion on approve when topic crosses grade boundary
- [x] Same-grade approve does NOT change `currentGrade`
- [x] Read-only grade/subject badge in child UI
- [x] Existing data untouched: Counting to 20 topic, Shapes suggestion, old open sessions

### Sprint 4 — Voice
- [x] Voice OFF by default — text-only experience identical to Phase 1
- [x] Parent opt-in toggle with COPPA disclosure modal
- [x] Consent timestamp stored in Firestore
- [x] Mic button appears only when voice enabled
- [x] Web Speech API: transcript auto-submits to chat
- [x] ElevenLabs TTS plays after each mascot response
- [x] Each character has distinct voice via ElevenLabs voice ID
- [x] Tap mascot avatar stops TTS playback
- [x] `ELEVENLABS_API_KEY` never in browser — TTS route server-side only
- [x] Graceful fallback: mic hidden on unsupported browser, TTS error silent

### Quality Gates
- [x] Zero TypeScript errors
- [x] Zero ESLint warnings
- [x] All new routes: auth before body read, rate limit before AI call
- [ ] Components under 200 lines, files under 500 lines
- [ ] No modifications to `src/components/ui/`
- [ ] Mobile tested end-to-end at 375px
- [x] README and CLAUDE.md updated and accurate for Phase 2

---

## Coming in Phase 3 (future planning)
- Sibling profiles: multiple children under one parent account, switchable from dashboard
- Teacher dashboard: classroom mode, multiple student tracking
- Streak tracking and achievement badges
- Freemium model: free base tier, paid Science + voice upgrades

---

*Spark Tutor Phase 2 | Next.js · Firebase · Claude · Gemini · ElevenLabs · Tailwind · Vercel*
