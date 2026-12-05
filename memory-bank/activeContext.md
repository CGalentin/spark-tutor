# Active Context — Spark Tutor

## Current Status
**Phase 2 complete on local `dev` (5 Dec 2026), except production deploy / `main` merge.** PR 3-30 done for docs + quality gates (`ea67e79`). README and CLAUDE.md describe Phase 2 (8 characters, Science, K–3, voice, MCP quiz/spelling). Live site is still Sprint 3 until you ask to deploy / merge. Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged. Voice left OFF after the 3-29 e2e run.

Do not force-push. Do not push / merge to `main` / `vercel --prod` unless the user asks in that message.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (5 Dec 2026) — PR 3-30

- [x] PR 3-30 · Sprint 4 Deploy + Phase 2 README (`dev`)
  - `npx tsc --noEmit` — zero errors
  - `npx eslint src/ --ext .ts,.tsx` — zero warnings
  - `npm run build` — zero errors
  - `ELEVENLABS_API_KEY` already on Vercel Production + Development (PR 3-25); Preview still needs a branch flag
  - `README.md` — Spark Squad (8), voice, Science, K–3, MCP quiz/spelling, corpus 6570, Phase 2 talking points
  - `CLAUDE.md` — ElevenLabs + voice path, Web Speech privacy note, MCP rate limits, 8 characters
  - Commit: `chore: phase 2 complete — voice, science, grades 2-3, new characters, new mcp tools live` (`ea67e79`)
  - Deploy / live smoke / `dev` → `main` left open until explicitly asked

## Up Next
- When asked: `vercel --prod`, live smoke (8 cards, reading quiz, Science, voice), then merge `dev` → `main`
- Phase 3 is planning-only in the roadmap (siblings, teacher dashboard, streaks, freemium) — do not start unless the prompt says so
- Do not force-push
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message
- Do not redo the 6-message Math star test

---

## Active Branch
Local `dev` tip includes `ea67e79` (PR 3-30). Sprint 3 remains on `main` at merge `16948c2`. Confirm `git merge-base --is-ancestor b668464 HEAD`, `git merge-base --is-ancestor f9c2c8f HEAD`, `git merge-base --is-ancestor 12c15f1 HEAD`, `git merge-base --is-ancestor 6c2b6bf HEAD`, `git merge-base --is-ancestor 46d4a27 HEAD`, `git merge-base --is-ancestor 1a4b67d HEAD`, `git merge-base --is-ancestor 9f8ea7d HEAD`, `git merge-base --is-ancestor f4f2215 HEAD`, `git merge-base --is-ancestor 674c311 HEAD`, `git merge-base --is-ancestor ea67e79 HEAD`, and `git merge-base --is-ancestor 16948c2 origin/main`. Do not force-push.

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
