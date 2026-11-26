# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 26 Nov 2026. **Sprint 3 is complete and live.** PR 3-21 done. Production https://spark-tutor-app.vercel.app. Merge tip on `main` is `39c7e16` (feature merge was `16948c2`).

**Sprint 4 status — starting**
- Done through Sprint 3: 3-13 → 3-21
- This next chat is **PR 3-22 only** (ElevenLabs account + voice IDs)
- Do not start PR 3-23

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor b668464 HEAD`
- Confirm: `git merge-base --is-ancestor 16948c2 origin/main` (Sprint 3 feature merge)
- Local `dev` tip should be around `f3f3b22` (deploy notes). `main` tip `39c7e16` — different hashes are OK because `main` has merge commits
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Science path on the test parent may still be grade 2 / Weather patterns from the 3-21 promote/safety checks (Math must stay as above)

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

---

## Your manual tasks before (or at the start of) the chat — PR 3-22

Do these yourself. Free tier at https://elevenlabs.io is fine. Keep Voice IDs and the API key out of git, chat logs, and commits.

1. Create an ElevenLabs account (or sign in).
2. Open the Voice Library. Pick **one voice per character** (8 total). Preview each before you decide.
3. For each voice, copy the **Voice ID** into a private note on your computer (Notepad is fine). Do not put this note in the repo.
4. Suggested personality fit (you can pick different voices if you prefer):
   - **Blip** (robot, energetic) — bright / upbeat
   - **Finn** (fox, clever) — warm / slightly playful
   - **Zorro** (dragon, brave) — enthusiastic / encouraging
   - **Luna** (bunny, gentle) — soft / calm
   - **Pip** (fairy, bubbly) — light / excitable
   - **Nova** (owl, wise) — measured / warm
   - **Bram** (bear cub, sturdy explorer) — curious / sturdy / calm-strong
   - **Stella** (starfish, tide-pool) — bright / cheerful / gentle
5. In ElevenLabs, create or copy an **API key**.
6. Locally (not in Cursor chat if you can avoid pasting secrets): add this line to `.env.local` with your real key:
   - `ELEVENLABS_API_KEY=your_key_here`
7. Bring your private note of the 8 Voice IDs into the new chat (or paste them when the agent asks). The agent will put them into `characters.ts`. Never commit `.env.local`.

When those are ready, paste everything below the line into a new Cursor chat.

---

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

`origin/main` should contain merge `16948c2` (Sprint 3) and should still contain `cba97ab`, `0b3db03`, and `c0576bd`. Local `dev` must contain `b668464` (`git merge-base --is-ancestor b668464 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-22 only** from `ROADMAP-v2-phase2.md`. Branch: `feature/elevenlabs-setup` off local `dev`. Do not start PR 3-23. Do not start TTS playback or the Web Speech mic yet — that is later Sprint 4 work.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-21.

PR 3-22 · ElevenLabs Account + Voice Assignment

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

**Manual setup is mine.** Wait for me if I have not finished the ElevenLabs account / 8 Voice IDs / API key yet. Do not invent Voice IDs. Do not print my API key. Do not commit `.env.local`.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-22:

- Confirm `elevenlabsVoiceId: string` already exists on `CharacterConfig` in `src/types/character.ts` (it does — do not duplicate the field)
- After I give you the 8 Voice IDs, fill `elevenlabsVoiceId` for all 8 characters in `src/constants/characters.ts` (currently `''` on each). Match by character id: `blip`, `finn`, `zorro`, `luna`, `pip`, `nova`, `bram`, `stella`
- Add empty `ELEVENLABS_API_KEY=` to `.env.example` if missing. I add the real key to `.env.local` myself
- Remind me (do not do it for me unless I ask) to add `ELEVENLABS_API_KEY` in Vercel later — that can wait until a voice API route exists
- Run: `npx tsc --noEmit` — zero errors
- Commit: `feat(constants): add elevenlabs voice ids to all spark squad character configs`
- Merge the feature branch to local `dev` before stopping (do not create the next feature branch yet)

After the work, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-22 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture / env docs changed, update `systemPatterns.md` and `techContext.md` in the docs commit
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
- `elevenlabsVoiceId` is currently `''` on all 8 characters — this PR fills them in

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

PR 3-21 note: Sprint 3 live 26 Nov 2026. Science evaluate score 95. Promote / safety checked. Math path untouched. Production https://spark-tutor-app.vercel.app. Main tip `39c7e16`.

After 3-22, next is PR 3-23 (voice settings Firestore). Do not do 3-23 in this chat unless the prompt is for 3-23.

Live site: https://spark-tutor-app.vercel.app
