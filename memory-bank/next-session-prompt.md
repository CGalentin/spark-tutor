# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 26 Nov 2026. PR 3-20 is done. Feature commit `b668464` (`GradeSubjectBadge` on child chat). Docs follow on the same branch then merge to local `dev`.

**Sprint 3 status — one left**
- Done: 3-13 → 3-20 (sources, science map, ingest, science APIs, Science button, grade promotion, grade/subject badge)
- Left: **3-21** sprint test + deploy
- This next chat is **PR 3-21 only**. Do not start Sprint 4.

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor b668464 HEAD`
- Local `dev` is ahead of `origin/dev` — do not push unless asked
- Corpus **6570** (math 264, reading 3543, science 2763)
- `origin/main` still has Sprint 2 merge `cba97ab`. Live site unchanged for this curriculum work
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false
- 26 Sep Blip session still open — do not end it
- Science button: emerald 🔬; verified at 375px
- Grade promotion: same-grade Shapes approve does not change `currentGrade`; cross-grade does
- Grade/subject badge: read-only under mascot (e.g. "Math · Kindergarten"); commit `b668464`

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 3 intro, PR 3-20 complete note, then **PR 3-21 only** (also skim Sprint 4 intro so you know what comes next, but do not implement it)

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `cba97ab` and should still contain `0b3db03` and `c0576bd`. Local `dev` must contain `b668464` (`git merge-base --is-ancestor b668464 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. Local `dev` is ahead of `origin/dev` — that is expected. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-21 only** from `ROADMAP-v2-phase2.md`. Work on local `dev` (no new feature branch). Do not start Sprint 4. Deploy and merge to `main` only if this prompt (or I) explicitly say to — follow the PR 3-21 checklist once git is confirmed.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-20.

PR 3-21 · Sprint 3 Test + Deploy

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-21:

- Science session: select Science → verify path created at K → chat 6 messages → verify evaluate fires → check Firestore for science mastery entry
- Grade 2 retrieval: temporarily set `currentGrade: '2'` in Firestore for test parent → start session → verify Claude uses 4-sentence, two-step responses → reset to K after
- Grade promotion: set up a test where approved topic is grade 2 → call approve → verify `currentGrade` updated in Firestore
- Safety check: approve a same-grade topic → verify `currentGrade` unchanged
- CRITICAL: Verify in Firestore that Counting to 20, Shapes suggestion (`parentApproved: false`), and old open sessions are untouched
- Run: `npx tsc --noEmit` — zero errors
- Run: `npm run build` — zero errors
- Deploy: `vercel --prod` (only when this prompt / I say to deploy)
- Merge `dev` → `main` (only when this prompt / I say to merge)
- Commit: `chore: sprint 3 complete — grades 2-3 and science live`

After the work, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-21 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for Sprint 4 / PR 3-22, then make a separate docs commit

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

PR 3-19 note: Grade promotion on approve. Commit `08e3489`. Same-grade Shapes approve does not promote. Live Math path untouched.

PR 3-20 note: Grade/subject badge. Commit `b668464`. Read-only under mascot.

After 3-21, Sprint 3 is complete. Sprint 4 starts at PR 3-22. Do not do Sprint 4 in this chat unless the prompt is for 3-22.

Live site: https://spark-tutor-app.vercel.app
