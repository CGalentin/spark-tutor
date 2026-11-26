# Active Context — Spark Tutor

## Current Status
**Phase 2 Sprint 4 started (26 Nov 2026).** PR 3-22 done: all 8 Spark Squad characters have ElevenLabs Voice IDs in `characters.ts`; empty `ELEVENLABS_API_KEY=` is in `.env.example`. Feature commit `f9c2c8f` merged to local `dev`. Next: **PR 3-23** (voice settings Firestore + types). Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged.

Do not force-push. Do not push / merge to `main` / `vercel --prod` unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (26 Nov 2026) — PR 3-22

- [x] PR 3-22 · ElevenLabs Account + Voice Assignment (`feature/elevenlabs-setup` → local `dev`)
  - Confirmed `elevenlabsVoiceId` already on `CharacterConfig` — did not duplicate
  - Filled Voice IDs for all 8 characters in `src/constants/characters.ts`
    - Blip → Veda Sky; Zorro → Valf; Bram → Oxley
    - Finn → Belle B; Luna → Lila; Pip → Sparkles; Nova → Vexa; Stella → Minnie
  - Added empty `ELEVENLABS_API_KEY=` to `.env.example`
  - Real key stays in `.env.local` (user-managed; not committed)
  - `npx tsc --noEmit` exited 0
  - Commit: `feat(constants): add elevenlabs voice ids to all spark squad character configs` (`f9c2c8f`)
  - Merged feature branch to local `dev` (fast-forward)
  - Reminder: add `ELEVENLABS_API_KEY` in Vercel later, when a voice API route exists

## Up Next
- Phase 2 Sprint 4 continues at **PR 3-23** (Voice Settings Firestore + Types)
- Branch for next chat: `feature/voice-settings-firestore` off local `dev`
- Do not start TTS playback or Web Speech mic yet
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message.
- Do not redo the 6-message Math star test. Do not force-push.

---

## Active Branch
Local `dev` tip includes `f9c2c8f` (PR 3-22). Sprint 3 remains on `main` at merge `16948c2`. Confirm `git merge-base --is-ancestor b668464 HEAD` and `git merge-base --is-ancestor 16948c2 origin/main`. Do not force-push.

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
- All 8 characters now have non-empty `elevenlabsVoiceId` values. TTS route / playback is later Sprint 4 work.
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
