# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 5 Dec 2026. **PR 3-30 done** (docs + quality gates). Commit `ea67e79` on local `dev`. Phase 2 app work is complete. Deploy, live smoke, and `dev` → `main` were **not** run — left open until you ask in that message. Sprint 3 remains live at https://spark-tutor-app.vercel.app (main merge `16948c2`).

**Phase 2 status**
- Done: PRs 3-01 through 3-30 (3-30 deploy/smoke/merge boxes still open until asked)
- Do not start Phase 3 unless this prompt says so

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor ea67e79 HEAD`
- Confirm: `git merge-base --is-ancestor 674c311 HEAD` (PR 3-29)
- Confirm: `git merge-base --is-ancestor f4f2215 HEAD` (PR 3-28)
- Confirm: `git merge-base --is-ancestor 16948c2 origin/main` (Sprint 3 feature merge)
- Local `dev` tip should include `ea67e79`. `main` tip differs because `main` has merge commits — that is OK
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Science path on the test parent may still be grade 2 / Weather patterns from the 3-21 promote/safety checks (Math must stay as above)
- Voice left OFF after 3-29. `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development. Do not print the key.

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

---

Copy everything below the line.

---

I'm building Spark Tutor. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, and `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the work (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Phase 2 is complete on local `dev`; open boxes are deploy / smoke / `main` merge only

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `16948c2` (Sprint 3) and should still contain `cba97ab`, `0b3db03`, and `c0576bd`. Local `dev` must contain `ea67e79`, `674c311`, `f4f2215`, `9f8ea7d`, `1a4b67d`, `46d4a27`, `6c2b6bf`, `12c15f1`, `f9c2c8f`, and `b668464`. `dev` and `main` are not the same hash because `main` has merge commits. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

**Phase 2 is complete on local `dev`.** This chat is only for cutover when I ask, or for clarifying questions — not for Phase 3 build work.

If I ask to deploy / merge / smoke-test Phase 2:

- Deploy: `vercel --prod` — **only if I explicitly say to deploy in that same message**
- Smoke test live URL (after deploy, when asked):
  - New character select screen (8 cards)
  - Reading quiz button → quiz appears
  - Science subject → session starts
  - Voice opt-in → mic appears → speech → mascot speaks back
- Merge `dev` → `main` — **only if I explicitly say to merge in that same message**
- Then check off the remaining PR 3-30 boxes in `ROADMAP-v2-phase2.md` and refresh the memory bank

Do not rebuild voice features. Do not print or commit API keys. Do not commit `.env.local`.

Do not end the 26 Sep Blip session. Do not end older unended sessions. Do not reset the Math path permanently. Do not change Science / Math / Reading topic names in `TOPIC_MAP` except if a typo blocks grade lookup (ask first).

Before writing a component, read the Next.js docs in `node_modules/next/dist/docs/` only if you are unsure about a file convention. This app is Next.js 16.

The pre-commit hook runs `tsc`, Prettier, and ESLint. Let it run. If it fails, fix the problem and make a new commit. Do not amend.

Decisions already made. Do not undo them:

- Stella's voice prompt stays. Sample phrases are examples. "keep floating along" was enough.
- Do not run a six-message lesson to force a star. The chat celebrate check stays open.
- The name question still uses the character emoji, as in "What will you name your 🐻?". Leave that sentence.

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

Phase 3 ideas in the roadmap (siblings, teacher dashboard, streaks, freemium) are planning only. Do not start them unless I paste a Phase 3 prompt.

Live site: https://spark-tutor-app.vercel.app
