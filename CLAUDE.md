@AGENTS.md
"Key Files to Read"
- ROADMAP-v2.md — 28 PRs across 4 sprints for the AI Intelligence Layer
- ROADMAP-v2-phase2.md — Phase 2 (characters, MCP tools, Science, voice)
- spark_tutor_build_bible_v2.docx — v2 architecture decisions and data model

## Stack
- Teacher Agent: Claude Haiku (`claude-haiku-4-5-20251001`) — mascot voice and Socratic chat
- Evaluator Agent: Gemini Flash (`gemini-3.5-flash`) — silent mastery scoring. `gemini-2.0-flash` shut down 1 Jun 2026
- Embeddings: Gemini `gemini-embedding-001` — RAG only, never child-facing text
- TTS: ElevenLabs via `POST /api/tts` — server-side key only; streams `audio/mpeg` when parent voice opt-in is on
- Speech input: Web Speech API in the browser (`useSpeechInput`) — processed by the browser provider; Spark Tutor does not record or store voice data
- Voice settings Firestore path: `users/{parentUID}/settings/voice` (`voiceEnabled`, `voiceConsentAt`, `speechRate`)

## Spark Squad (8 characters)
| id | emoji | type | ElevenLabs voice |
|---|---|---|---|
| blip | 🤖 | robot | Veda Sky |
| finn | 🦊 | fox | Belle B |
| zorro | 🐲 | dragon | Valf |
| luna | 🐰 | bunny | Lila |
| pip | 🧚 | fairy | Sparkles |
| nova | 🦉 | owl | Vexa |
| bram | 🐻 | bear | Oxley |
| stella | ⭐ | starfish | Minnie |

Live SVG avatars use `viewBox="0 0 120 120"` (not 150). All eight `elevenlabsVoiceId` values are filled in `characters.ts`.

## Prompt layers
The Teacher system prompt has 7 layers. The original project notes described 3.
1. `BASE_TUTOR_RULES`
2. `CHARACTER_VOICE`
3. `SUBJECT_CONTEXT` — math / reading / science
4. `GRADE_BAND`
5. `LEARNING_PATH`
6. `RAG_CONTEXT`
7. `MCP_CONTEXT`

## Mastery
`MASTERED_SCORE` is 90. A topic is mastered only when the evaluator score is 90 or higher.

## Two GradeBand types — do not mix them
- Tutoring grades: `'K' | '1' | '2' | '3'` in `src/constants/gradeBands.ts`
- RAG chunk grades: `'K' | '1' | '2' | '3' | 'K-1'` in `src/types/rag.ts`

## MCP routes + rate limits
| Route | Limit | Notes |
|---|---|---|
| `POST /api/mcp/math-problem` | (via chat) | Answer never returned to client |
| `POST /api/mcp/reading-quiz` | 30/hr (`rl:reading-quiz`) | Choice indexes stored server-side only |
| `POST /api/mcp/reading-quiz/verify` | 60/hr (`rl:reading-quiz-verify`) | Praise or hint; never returns the choice number |
| `POST /api/mcp/spelling` | 30/hr (`rl:spelling`) | Spellings stored server-side only |
| `POST /api/mcp/spelling/verify` | 60/hr (`rl:spelling-verify`) | Praise or hint; never returns the spelling |
| `POST /api/settings/voice` | 20/hr (`rl:voice-settings`) | Parent opt-in; consent required to enable |
| `POST /api/tts` | 60/hr (`rl:tts`) | Auth + `voiceEnabled` gate; voice ID from constants |

## Current Math path — do not reset
Live Math path for the test parent. Leave it as it is.
- `currentTopic`: Counting to 20
- `currentGrade`: K
- `suggestedNextTopic`: Shapes
- `parentApproved`: false
- `topicsCompleted`: Counting to 10 only
- History in saved order:
  - Counting to 10, score 100, at `2026-09-26T17:55:51.558Z`
  - Counting to 20, score 40, at `2026-09-26T17:56:08.773Z`
  - Counting to 20, score 30, at `2026-09-26T17:56:08.773Z`
  - Counting to 20, score 92, at `2026-10-10T23:03:46.508Z`
- The last two scores are 30 and 92, so the next Math chat uses the normal hint.
- Do not click "Yes, start this next" or "Keep practicing current topic".

## Phase 2 character decisions — keep these
- Stella's voice prompt stays as written. The sample phrases are examples. A reply that says "keep floating along" is enough. Do not rewrite the prompt so every reply must use a catchphrase.
- Do not run a six-message lesson to force a star. The chat celebrate check stays open until a star happens in a visit with fewer than six child messages, or until asked.
- The name question still uses the character emoji, as in "What will you name your 🐻?". Leave that sentence. A later small change can use the character's name. Do not change it during the reading-quiz work.
