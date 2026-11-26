# Active Context — Spark Tutor

## Current Status
**Phase 2 Sprint 3 local checks done (26 Nov 2026).** PR 3-21 tests passed on local `dev`: Science path + evaluate, grade-2 voice, cross-grade promote, same-grade safety, Math path untouched, `tsc` + build clean. **Deploy (`vercel --prod`) and merge `dev` → `main` are still open** — only when the user says so. Corpus **6570**. Next feature work after deploy/merge: **Sprint 4 / PR 3-22** (ElevenLabs voice IDs). Shapes card still waiting — do not click unless asked. Stella voice / emoji name / chat celebrate rules unchanged.

Do not force-push.

v2 Sprint 3 Agentic Learning Path: PRs 2-01 through 2-19 are on `main`.

v1 MVP (Weeks 1–4) is complete. v2 phase 1 is now the production site at https://spark-tutor-app.vercel.app.

---

## Completed This Session (26 Nov 2026) — PR 3-21

- [x] PR 3-21 · Sprint 3 Test (local) (`dev`)
  - Science: UI select → path K / Living and non-living things → 6 chats 200 → evaluate 200 score 95 → science masteryHistory length 1
  - Grade 2: temp Math `currentGrade: '2'` → longer multi-sentence reply → reset to K
  - Promote: Science approve Ecosystems → `gradeChanged: true`, `newGrade: '2'`
  - Safety: Science approve Weather patterns → `gradeChanged: false`, grade stayed 2
  - CRITICAL: Math still Counting to 20 / Shapes / `parentApproved` false / history 100,40,30,92; old opens including 26 Sep Blip untouched
  - `npx tsc --noEmit` and `npm run build` exited 0
  - Deploy and merge left open on purpose

## Up Next
- Finish PR 3-21 only when asked: `vercel --prod`, then merge `dev` → `main`
- After that: Phase 2 Sprint 4 starts at **PR 3-22** (ElevenLabs account + voice assignment)
- The Shapes card stays. Do not click "Yes, start this next" or "Keep practicing current topic" unless the user asks in that message.
- Do not redo the 6-message Math star test. Do not force-push.

---

## Active Branch
Local `dev` includes PR 3-20 (`b668464`) and Sprint 3 curriculum work. Confirm with `git merge-base --is-ancestor b668464 HEAD`. `origin/main` still at Sprint 2 merge `cba97ab` until Sprint 3 is deployed and merged. Do not force-push.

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
- Science subject picker + RAG + session flow are on local `dev`. Live production is still Sprint 2 until Sprint 3 deploy.
- After PR 3-21 promote/safety tests, the test parent's **science** path may be at grade 2 / Weather patterns (by design of those checks). Math path must stay as documented.
- PowerShell on Windows 10 — quote paths with `(child)` in git commands. Use `;` between commands, not `&&`.
- Git rule: always merge feature branch to `dev` BEFORE creating next feature branch. Do not force-push.
- Browser checks here use playwright-core from a temp folder. Do not print tokens or `.env` values. Do not commit temp scripts.
