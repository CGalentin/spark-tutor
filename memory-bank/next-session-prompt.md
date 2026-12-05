# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 5 Dec 2026. **Phase 2 deployed.** PR 3-30 docs `ea67e79`. `vercel --prod` aliased to https://spark-tutor-app.vercel.app. Local `dev` → `main` merge `6ca98f8`. User ran / is running smoke tests. **Push to `origin` was not done** unless a later message asked for it.

**Phase 2 status**
- Done: PRs 3-01 through 3-30 (smoke box may still be open; push only when asked)
- Do not start Phase 3 unless this prompt says so

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor 6ca98f8 HEAD` (on local `main` or after merge)
- Confirm: `git merge-base --is-ancestor ea67e79 HEAD`
- Confirm: `git merge-base --is-ancestor 674c311 HEAD`
- Local `main` may be ahead of `origin/main` until pushed
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Voice left OFF after 3-29 unless the user changed it during smoke. Do not print the key.

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

---

Copy everything below the line.

---

I'm building Spark Tutor. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, and `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the work
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped)
- `ROADMAP-v2-phase2.md` — Phase 2 deployed; open items are smoke (if unfinished) and push when asked

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

Local `main` should contain merge `6ca98f8` and `ea67e79`. Do not force-push. Do not merge / push / `vercel --prod` unless I explicitly say so in that same message.

**Phase 2 is live.** This chat is for smoke follow-up, push when I ask, or clarifying questions — not Phase 3 build work.

If I ask to push:
- Push `main` and/or `dev` to `origin` as I specify
- Then refresh the memory bank so `origin/main` facts match

If I finish smoke and say it passed:
- Check off the PR 3-30 smoke boxes in `ROADMAP-v2-phase2.md`
- Update `activeContext.md` / `progress.md` / this prompt

Do not rebuild voice features. Do not print or commit API keys. Do not commit `.env.local`.

Do not end the 26 Sep Blip session. Do not reset the Math path. Leave the Shapes suggestion. Do not click approve/reject unless I ask.

Decisions already made. Do not undo them:
- Stella's voice prompt stays. "keep floating along" was enough.
- Do not run a six-message lesson to force a star.
- The name question still uses the character emoji.

Phase 3 ideas in the roadmap are planning only. Do not start them unless I paste a Phase 3 prompt.

Live site: https://spark-tutor-app.vercel.app
