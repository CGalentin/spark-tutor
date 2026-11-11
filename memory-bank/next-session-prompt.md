# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 11 Nov 2026. PR 3-18 is done on `feature/science-subject-button` (commit `bd70df6`), merged to local `dev`. Child picker shows Math, Reading, and Science.

- Local `dev` includes `bd70df6`. Confirm with `git merge-base --is-ancestor bd70df6 HEAD`
- Corpus **6570** unchanged
- Science button is emerald with 🔬; verified at 375px (scrollWidth 375)
- `SUBJECTS` is `['math', 'reading', 'science']`
- `origin/main` still has Sprint 2 merge `cba97ab`. Live site unchanged for this curriculum work
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false
- 26 Sep Blip session still open — do not end it
- Reading-quiz chat trigger is still reading-only (science gets Spelling activity button only)

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 3 intro, PR 3-18 complete note, then **PR 3-19 only**

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `cba97ab` and should still contain `0b3db03` and `c0576bd`. Local `dev` must contain `bd70df6` (`git merge-base --is-ancestor bd70df6 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-19 only** from `ROADMAP-v2-phase2.md`. Branch: `feature/grade-promotion` from local `dev`. Do not start PR 3-20. Do not deploy.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-18.

PR 3-19 · Grade Promotion on Approve

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-19:

- Create `/src/lib/mcp/getTopicGrade.ts` with `getTopicGrade(subject, topic)` → `GradeBand | null`
- Update `/api/learning-path/approve` so when the approved topic belongs to a different grade, `currentGrade` updates in the same Firestore write
- Add `gradeChanged` / `newGrade` to the approve response type
- CRITICAL: approving a same-grade topic must NOT change `currentGrade`. The live Shapes card (same grade K as Counting to 20) must not promote. Test that carefully before finishing
- Commit: `feat(api): auto-promote grade on approve when topic crosses grade boundary`

After the feature commit, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-19 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for PR 3-20, then make a separate docs commit

Do not click "Yes, start this next" or "Keep practicing current topic" on the live Shapes card unless you are carefully testing same-grade approve and can restore the path afterward — prefer a temporary test path or a dry code-level check that Shapes stays grade K. Do not end the 26 Sep Blip session. Do not end older unended sessions. Do not reset the Math path permanently.

Before writing a component, read the Next.js docs in `node_modules/next/dist/docs/` only if you are unsure about a file convention. This app is Next.js 16.

The pre-commit hook runs `tsc`, Prettier, and ESLint. Let it run. If it fails, fix the problem and make a new commit. Do not amend.

Decisions already made. Do not undo them:

- Stella's voice prompt stays. Sample phrases are examples. "keep floating along" was enough.
- Do not run a six-message lesson to force a star. The chat celebrate check stays open.
- The name question still uses the character emoji, as in "What will you name your 🐻?". Leave that sentence.

Character facts already in the code:

- Bram: id `bram`, type `bear`, card `bg-amber-500` / `text-amber-800`, emoji 🐻, SVG in `BramAvatar.tsx`, `viewBox="0 0 120 120"`
- Stella: id `stella`, type `starfish`, card `bg-rose-400` / `text-rose-600`, emoji ⭐, SVG in `StellaAvatar.tsx`, same 120 viewBox
- The live avatars use 120, not the roadmap's 150. Keep it that way.
- `elevenlabsVoiceId` is `''` on all 8 characters

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

PR 3-18 note: Science subject button live in child UI. Commit `bd70df6`. Verified at 375px. Math path untouched.

Live site: https://spark-tutor-app.vercel.app
