# Active Context — Spark Tutor

## Current Status
**Phase 2 Sprint 4 in progress (5 Dec 2026).** PR 3-29 done: voice mode end-to-end test passed (empty commit `674c311` on local `dev`). No app code changes. Next: **PR 3-30** (Sprint 4 deploy + Phase 2 README). Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged. Voice left OFF after the e2e run.

Do not force-push. Do not push / merge to `main` / `vercel --prod` unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (5 Dec 2026) — PR 3-29

- [x] PR 3-29 · Voice Mode End-to-End Test (`feature/voice-e2e-test` → local `dev`)
  - Parent dashboard: COPPA modal on enable; Firestore `voiceConsentAt` set; OFF clears consent, no modal
  - Child voice ON: mic visible; mocked Web Speech transcript auto-submits; `/api/tts` returns `audio/mpeg`; speaking UI + tap avatar stops
  - Child voice OFF: no mic, no TTS; text chat unchanged
  - Unsupported Web Speech: mic hidden, no child-facing error
  - Security: no `ELEVENLABS_API_KEY` in network bodies; TTS 401 without auth; TTS 403 when voice disabled
  - Math path unchanged; open-session count restored; voice left OFF
  - Commit: `test: voice mode end-to-end test pass` (`674c311`, allow-empty)
  - Merged feature branch to local `dev` (fast-forward)

## Up Next
- Phase 2 Sprint 4 finishes at **PR 3-30** (deploy + Phase 2 README)
- Branch for next chat: work on local `dev` (roadmap says `dev` for 3-30)
- Do not start Phase 3. Do not force-push.
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message.
- Do not redo the 6-message Math star test.

---

## Active Branch
Local `dev` tip includes `674c311` (PR 3-29). Sprint 3 remains on `main` at merge `16948c2`. Confirm `git merge-base --is-ancestor b668464 HEAD`, `git merge-base --is-ancestor f9c2c8f HEAD`, `git merge-base --is-ancestor 12c15f1 HEAD`, `git merge-base --is-ancestor 6c2b6bf HEAD`, `git merge-base --is-ancestor 46d4a27 HEAD`, `git merge-base --is-ancestor 1a4b67d HEAD`, `git merge-base --is-ancestor 9f8ea7d HEAD`, `git merge-base --is-ancestor f4f2215 HEAD`, `git merge-base --is-ancestor 674c311 HEAD`, and `git merge-base --is-ancestor 16948c2 origin/main`. Do not force-push.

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
- Full voice stack (PRs 3-22–3-28) e2e-verified in PR 3-29. `voiceEnabled` loads into `useChildStore` on the parent dashboard; the Start-a-Session path keeps that in-memory flag for child chat. Defaults false; TTS returns 403 when not enabled server-side.
- `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development (Preview add needs a branch flag in current CLI).
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
