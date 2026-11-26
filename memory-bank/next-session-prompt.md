# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 26 Nov 2026. PR 3-21 **local checks passed** on `dev`. Chore + docs commits follow. **Deploy and merge are still open.**

**Sprint 3 status**
- Done locally: 3-13 → 3-21 tests (`tsc`, build, Science, grade-2 voice, promote, safety, Math untouched)
- Still open on 3-21: `vercel --prod` and merge `dev` → `main` (only when you say so)
- After that: **Sprint 4 / PR 3-22** (ElevenLabs account + voice assignment)

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor b668464 HEAD`
- Local `dev` is ahead of `origin/dev` — do not push unless asked
- Corpus **6570** (math 264, reading 3543, science 2763)
- `origin/main` still has Sprint 2 merge `cba97ab` until Sprint 3 is merged
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Science path on the test parent may be grade 2 / Weather patterns after the 3-21 promote/safety checks (Math must stay as above)

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 4 intro, then **PR 3-22 only** (also skim PR 3-23 so you know what comes next, but do not implement it)

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `cba97ab` and should still contain `0b3db03` and `c0576bd`. Local `dev` must contain `b668464` (`git merge-base --is-ancestor b668464 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. Local `dev` is ahead of `origin/dev` — that is expected. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

If Sprint 3 is not yet on production (`vercel --prod` + merge `dev` → `main` still open on PR 3-21), and I ask you to deploy/merge in that message, finish those PR 3-21 boxes first, then stop unless I also asked for 3-22. Otherwise this session is **PR 3-22 only** from `ROADMAP-v2-phase2.md`. Work on a feature branch off local `dev`. Do not start PR 3-23.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-21.

PR 3-22 · ElevenLabs Account + Voice Assignment

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-22:

- Create an ElevenLabs account (free tier is fine) if not already done
- Pick one voice per Spark Squad character that fits personality — all 8
- Copy each Voice ID into a private note (do NOT commit secrets)
- Confirm `elevenlabsVoiceId` exists on `CharacterConfig` (may already be present as `''`)
- Fill voice IDs for all 8 characters in `src/constants/characters.ts`
- Add `ELEVENLABS_API_KEY=` to `.env.local` (your key) and empty `ELEVENLABS_API_KEY=` to `.env.example`
- Run: `npx tsc --noEmit` — zero errors
- Commit: `feat(constants): add elevenlabs voice ids to all spark squad character configs`

After the work, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-22 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for PR 3-23, then make a separate docs commit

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
- Before PR 3-22, `elevenlabsVoiceId` is `''` on all 8 characters — fill them in this PR

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

PR 3-21 note: Local Sprint 3 checks passed 26 Nov 2026. Science evaluate score 95. Promote Ecosystems → grade 2; same-grade Weather patterns left grade unchanged. Math path untouched. Deploy + merge left open until explicitly requested.

After 3-22, next is PR 3-23 (voice settings Firestore). Do not do 3-23 in this chat unless the prompt is for 3-23.

Live site: https://spark-tutor-app.vercel.app
