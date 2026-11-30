# Active Context — Spark Tutor

## Current Status
**Phase 2 Sprint 4 in progress (30 Nov 2026).** PR 3-25 done: ElevenLabs TTS API route (`POST /api/tts`) with server-side key, voice opt-in gate, and streamed `audio/mpeg`. Feature commit `46d4a27` merged to local `dev`. Next: **PR 3-26** (Web Speech API input hook). Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged.

Do not force-push. Do not push / merge to `main` / `vercel --prod` unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (30 Nov 2026) — PR 3-25

- [x] PR 3-25 · ElevenLabs TTS API Route (`feature/elevenlabs-tts-route` → local `dev`)
  - Created `POST /api/tts` — Firebase auth before body; Admin SDK checks `users/{uid}/settings/voice.voiceEnabled === true`
  - Rate limit 60/hr (`ttsRatelimit` / `rl:tts`); fail-open when Upstash missing
  - Body `{ text, characterId }`; voice ID from `getCharacterById` constants — never from client
  - Sanitize: strip HTML + markdown symbols, cap 500 chars; stream ElevenLabs `/v1/text-to-speech/{id}/stream` as `audio/mpeg`
  - `ELEVENLABS_API_KEY` stays server-side; added to Vercel Production + Development
  - Local test: 401 unauthenticated; 200 audio blob (~40KB); key not in response headers; voice settings restored after temp enable
  - Commit: `feat(api): add elevenlabs tts route — key server-side, audio streamed to client` (`46d4a27`)
  - Merged feature branch to local `dev` (fast-forward)
  - No mic button, no Web Speech hook, no playback UI in this PR

## Up Next
- Phase 2 Sprint 4 continues at **PR 3-26** (Web Speech API input hook)
- Branch for next chat: `feature/web-speech-input` off local `dev`
- Do not start the microphone button or TTS playback UI yet (later Sprint 4)
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message.
- Do not redo the 6-message Math star test. Do not force-push.

---

## Active Branch
Local `dev` tip includes `46d4a27` (PR 3-25). Sprint 3 remains on `main` at merge `16948c2`. Confirm `git merge-base --is-ancestor b668464 HEAD`, `git merge-base --is-ancestor f9c2c8f HEAD`, `git merge-base --is-ancestor 12c15f1 HEAD`, `git merge-base --is-ancestor 6c2b6bf HEAD`, `git merge-base --is-ancestor 46d4a27 HEAD`, and `git merge-base --is-ancestor 16948c2 origin/main`. Do not force-push.

## Known Issues / Decisions
- `MasteryIndicator` takes `topic` and `score` only. `useLiveSession` listens and passes the score in. Do not subscribe inside the ring.
- A session with no `endedAt` counts as live. Do not close older open sessions unless asked. The Sep 26 Blip session stays open.
- Evaluator uses `gemini-3.5-flash` (`gemini-2.0-flash` shut down 1 Jun 2026). Prompt lives in `buildEvaluatorPrompt.ts`.
- `MASTERED_SCORE` is 90 — `mastered` is true only when the evaluator score is 90 or higher.
- Chat fires `/api/evaluate` at topic boundaries (every 6 child messages or "I'm done" / "next topic" / "something else"). Failures are silent — child UI unchanged.
- Approve promotes `currentGrade` only when `getTopicGrade` finds a different grade for the approved topic. Same-grade / unknown topics leave grade alone. Reject only clears `suggestedNextTopic`.
- Do not click "Yes, start this next" unless the user asks. Math: Counting to 20, suggestion Shapes, `parentApproved` false.
- Stella's voice prompt stays. "keep floating along" was enough. Do not rewrite it so every reply uses a catchphrase.
- Do not run six child messages to force a star. Chat celebrate stays open until a shorter visit earns one, or until asked.
- The name question still says "What will you name your" plus the character emoji. Leave it.
- Science subject picker + RAG + session flow + grade promotion + grade/subject badge are live at https://spark-tutor-app.vercel.app.
- After PR 3-21 promote/safety tests, the test parent's **science** path may be at grade 2 / Weather patterns (by design of those checks). Math path must stay as documented.
- All 8 characters have non-empty `elevenlabsVoiceId` values. Parent voice opt-in UI is done (PR 3-24). TTS route is done (PR 3-25). Mic / playback UI are later Sprint 4.
- `voiceEnabled` defaults to false and stays false if the settings doc is missing or unreadable. TTS returns 403 when not enabled server-side.
- `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development (Preview add needs a branch flag in current CLI).
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
