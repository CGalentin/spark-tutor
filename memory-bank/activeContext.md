# Active Context — Spark Tutor

## Current Status
**Phase 2 Sprint 4 in progress (5 Dec 2026).** PR 3-28 done: TTS playback after mascot replies via `/api/tts` + `useTTSPlayback`. Feature commit `f4f2215` merged to local `dev`. Next: **PR 3-29** (voice mode end-to-end test). Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged.

Do not force-push. Do not push / merge to `main` / `vercel --prod` unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (5 Dec 2026) — PR 3-28

- [x] PR 3-28 · TTS Playback After Mascot Response (`feature/tts-playback` → local `dev`)
  - Created `src/hooks/useTTSPlayback.ts` — `playTTS` / `stopTTS` / `isPlaying`
  - Pre-process: strip markdown, emoji, `[STAR EARNED]`, cap 500 chars
  - Fetches `/api/tts` with Firebase auth; plays audio blob; silent on error
  - Stops prior audio before a new play; stops when child sends a new message
  - `chat/page.tsx` calls `playTTS` after stream `done` when `voiceEnabled`
  - `MascotAvatar` pulsing border while speaking; tap stops TTS
  - Commit: `feat(child-ui): add tts playback after mascot responses via elevenlabs` (`f4f2215`)
  - Merged feature branch to local `dev` (fast-forward)
  - No voice e2e test in this PR

## Up Next
- Phase 2 Sprint 4 continues at **PR 3-29** (voice mode end-to-end test)
- Branch for next chat: `feature/voice-e2e-test` off local `dev`
- Do not start Sprint 4 deploy (PR 3-30) yet
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message.
- Do not redo the 6-message Math star test. Do not force-push.

---

## Active Branch
Local `dev` tip includes `f4f2215` (PR 3-28). Sprint 3 remains on `main` at merge `16948c2`. Confirm `git merge-base --is-ancestor b668464 HEAD`, `git merge-base --is-ancestor f9c2c8f HEAD`, `git merge-base --is-ancestor 12c15f1 HEAD`, `git merge-base --is-ancestor 6c2b6bf HEAD`, `git merge-base --is-ancestor 46d4a27 HEAD`, `git merge-base --is-ancestor 1a4b67d HEAD`, `git merge-base --is-ancestor 9f8ea7d HEAD`, `git merge-base --is-ancestor f4f2215 HEAD`, and `git merge-base --is-ancestor 16948c2 origin/main`. Do not force-push.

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
- All 8 characters have non-empty `elevenlabsVoiceId` values. Parent voice opt-in UI is done (PR 3-24). TTS route is done (PR 3-25). Speech input hook is done (PR 3-26). Mic button is done (PR 3-27). TTS playback is done (PR 3-28). Next is voice e2e (PR 3-29).
- `voiceEnabled` defaults to false and stays false if the settings doc is missing or unreadable. TTS returns 403 when not enabled server-side.
- `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development (Preview add needs a branch flag in current CLI).
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
