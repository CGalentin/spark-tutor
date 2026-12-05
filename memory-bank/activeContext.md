# Active Context — Spark Tutor

## Current Status
**Phase 2 deployed (5 Dec 2026).** PR 3-30 deploy + local `dev` → `main` merge done. Live at https://spark-tutor-app.vercel.app. User is running smoke tests. Local merge commit `6ca98f8`. Docs chore `ea67e79`. Push to `origin` still waiting unless asked. Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged. Voice left OFF after the 3-29 e2e run.

Do not force-push. Do not push unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. Phase 2 is on production via Vercel CLI deploy.

---

## Completed This Session (5 Dec 2026) — PR 3-30 cutover

- [x] `vercel --prod` — aliased https://spark-tutor-app.vercel.app
- [x] Local merge `dev` → `main` (`6ca98f8`)
- [ ] User smoke test (in progress by user)
- [ ] Push to `origin` when asked

## Up Next
- User smoke: 8 cards, reading quiz, Science, voice path
- When asked: push `main` / `dev` to `origin`
- Phase 3 is planning-only — do not start unless the prompt says so
- The Shapes card stays. Do not click unless asked
- Do not redo the 6-message Math star test

---

## Active Branch
Local `main` tip includes merge `6ca98f8` (ahead of `origin/main` until pushed). Confirm `git merge-base --is-ancestor ea67e79 HEAD`, `git merge-base --is-ancestor 6ca98f8 HEAD`, and prior Sprint 4 commits. Do not force-push.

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
- Science + voice stack are on the live Vercel deploy from this cutover.
- After PR 3-21 promote/safety tests, the test parent's **science** path may be at grade 2 / Weather patterns (by design of those checks). Math path must stay as documented.
- Full voice stack (PRs 3-22–3-28) e2e-verified in PR 3-29. Defaults false; TTS returns 403 when not enabled server-side.
- `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development (Preview add needs a branch flag in current CLI).
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
