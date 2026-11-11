# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 11 Nov 2026 (end of day). PR 3-18 is done. Local `dev` tip is docs commit `82c17ed` (includes feature `bd70df6`). Child picker shows Math, Reading, and Science.

**Sprint 3 status — almost done**
- Done: 3-13 → 3-18 (sources, science topic map, ingest math/reading/science, science APIs, Science button)
- Left: **3-19** grade promotion → **3-20** grade/subject badge → **3-21** sprint test + deploy
- This next chat is **PR 3-19 only**. Do not start 3-20 or 3-21.

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor bd70df6 HEAD`
- Local `dev` is **ahead of `origin/dev` by 6 commits** (3-16 through 3-18 + docs). Do not push unless asked
- Corpus **6570** (math 264, reading 3543, science 2763)
- `origin/main` still has Sprint 2 merge `cba97ab`. Live site unchanged for this curriculum work
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false
- 26 Sep Blip session still open — do not end it
- Science button: emerald 🔬; verified at 375px
- Reading-quiz chat trigger is still reading-only (science sessions get Spelling activity button only)

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 3 intro, PR 3-18 complete note, then **PR 3-19 only** (also skim 3-20 / 3-21 so you know what comes next, but do not implement them)

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `cba97ab` and should still contain `0b3db03` and `c0576bd`. Local `dev` must contain `bd70df6` (`git merge-base --is-ancestor bd70df6 HEAD`). Tip should be around `82c17ed` (docs after 3-18). `dev` and `main` are not the same hash because `main` has merge commits. Local `dev` is ahead of `origin/dev` — that is expected. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-19 only** from `ROADMAP-v2-phase2.md`. Branch: `feature/grade-promotion` from local `dev`. Do not start PR 3-20 or PR 3-21. Do not deploy.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-18.

PR 3-19 · Grade Promotion on Approve

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-19:

- Create `/src/lib/mcp/getTopicGrade.ts`:
  - `getTopicGrade(subject, topic)` → tutoring `GradeBand | null` (`'K' | '1' | '2' | '3'` from `@/constants/gradeBands`)
  - Search `TOPIC_MAP[subject]` across all grades to find which grade owns that topic string
  - Return `null` if the topic is not found (safe fallback — do not change grade)
- Update `/src/app/api/learning-path/approve/route.ts`:
  - After deciding the approved topic, call `getTopicGrade(subject, approvedTopic)`
  - If the returned grade differs from `path.currentGrade`, include `currentGrade` in the same `updateLearningPath` write
  - Log: `console.info('Grade promoted:', { from, to, subject, topic })` when it actually promotes
  - Extend `ApproveTopicResponse` in `/src/types/api.ts` with `gradeChanged: boolean` and optional `newGrade?: GradeBand`
- CRITICAL safety checks before you finish:
  - Approving a same-grade topic must NOT change `currentGrade`
  - The live Math suggestion is Shapes (grade K, same as Counting to 20) — that approve must not promote
  - Prefer a code-level / temporary test path. Do not permanently click the live Shapes card unless you can restore the path afterward to: Counting to 20, suggestion Shapes, `parentApproved` false, topicsCompleted only Counting to 10, history 100 / 40 / 30 / 92
- Commit: `feat(api): auto-promote grade on approve when topic crosses grade boundary`

After the feature commit, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-19 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for PR 3-20 (grade/subject badge), then make a separate docs commit
- Merge the feature branch to local `dev` (do not push unless asked)

Do not end the 26 Sep Blip session. Do not end older unended sessions. Do not reset the Math path permanently. Do not change Science / Math / Reading topic names in `TOPIC_MAP` except if a typo blocks grade lookup (ask first).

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

PR 3-18 note: Science subject button live. Commit `bd70df6`. Docs tip `82c17ed`. Verified at 375px. Math path untouched.

After 3-19, remaining Sprint 3 work is PR 3-20 (badge) then PR 3-21 (test + deploy). Do not do those in this chat.

Live site: https://spark-tutor-app.vercel.app
