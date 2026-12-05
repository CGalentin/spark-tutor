# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 5 Dec 2026. **PR 3-29 done.** Voice mode end-to-end test passed (empty commit `674c311` on local `dev`). No app code changes. Sprint 3 remains live at https://spark-tutor-app.vercel.app (main merge `16948c2`).

**Sprint 4 status**
- Done: PR 3-22, PR 3-23, PR 3-24, PR 3-25, PR 3-26, PR 3-27, PR 3-28, PR 3-29
- This next chat is **PR 3-30 only** (Sprint 4 deploy + Phase 2 README)
- Do not start Phase 3

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor b668464 HEAD`
- Confirm: `git merge-base --is-ancestor f9c2c8f HEAD` (PR 3-22 on local `dev`)
- Confirm: `git merge-base --is-ancestor 12c15f1 HEAD` (PR 3-23 on local `dev`)
- Confirm: `git merge-base --is-ancestor 6c2b6bf HEAD` (PR 3-24 on local `dev`)
- Confirm: `git merge-base --is-ancestor 46d4a27 HEAD` (PR 3-25 on local `dev`)
- Confirm: `git merge-base --is-ancestor 1a4b67d HEAD` (PR 3-26 on local `dev`)
- Confirm: `git merge-base --is-ancestor 9f8ea7d HEAD` (PR 3-27 on local `dev`)
- Confirm: `git merge-base --is-ancestor f4f2215 HEAD` (PR 3-28 on local `dev`)
- Confirm: `git merge-base --is-ancestor 674c311 HEAD` (PR 3-29 on local `dev`)
- Confirm: `git merge-base --is-ancestor 16948c2 origin/main` (Sprint 3 feature merge)
- Local `dev` tip should include `674c311`. `main` tip differs because `main` has merge commits — that is OK
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Science path on the test parent may still be grade 2 / Weather patterns from the 3-21 promote/safety checks (Math must stay as above)
- Full voice stack e2e-verified. Voice left OFF after 3-29. `ELEVENLABS_API_KEY` is in `.env.local`, empty in `.env.example`, and on Vercel Production + Development. Do not print the key.

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

---

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, and `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 4 intro, then **PR 3-30 only**

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `16948c2` (Sprint 3) and should still contain `cba97ab`, `0b3db03`, and `c0576bd`. Local `dev` must contain `b668464`, `f9c2c8f`, `12c15f1`, `6c2b6bf`, `46d4a27`, `1a4b67d`, `9f8ea7d`, `f4f2215`, and `674c311` (`git merge-base --is-ancestor b668464 HEAD`; `git merge-base --is-ancestor f9c2c8f HEAD`; `git merge-base --is-ancestor 12c15f1 HEAD`; `git merge-base --is-ancestor 6c2b6bf HEAD`; `git merge-base --is-ancestor 46d4a27 HEAD`; `git merge-base --is-ancestor 1a4b67d HEAD`; `git merge-base --is-ancestor 9f8ea7d HEAD`; `git merge-base --is-ancestor f4f2215 HEAD`; `git merge-base --is-ancestor 674c311 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-30 only** from `ROADMAP-v2-phase2.md`. Branch: work on local `dev` (roadmap lists `dev`). Do not start Phase 3.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-29.

PR 3-30 · Sprint 4 Deploy + Phase 2 README

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-30:

- Run: `npx tsc --noEmit` — zero errors
- Run: `npx eslint src/ --ext .ts,.tsx` — zero warnings
- Run: `npm run build` — zero errors
- Add `ELEVENLABS_API_KEY` to Vercel environment variable settings (if not already added) — Production + Development already done in PR 3-25; Preview may still need a branch flag
- Deploy: `vercel --prod` — **only if I explicitly say to deploy in that same message**
- Smoke test live URL (after deploy, when asked):
  - New character select screen (8 cards)
  - Reading quiz button → quiz appears
  - Science subject → session starts
  - Voice opt-in → mic appears → speech → mascot speaks back
- Update `README.md`:
  - Add Spark Squad section with all 8 characters
  - Add voice section: Web Speech API + ElevenLabs TTS
  - Add Science subject
  - Update grades to K-3
  - Add new MCP tools (reading quiz, spelling practice)
  - Update portfolio talking points with Phase 2 patterns
- Update `CLAUDE.md`:
  - Add ElevenLabs to stack + voice settings Firestore path
  - Add Web Speech API note: browser-side processing, not stored by Spark Tutor
  - Add new MCP routes with their rate limits
  - Add 8 characters to Spark Squad list
- Merge `dev` → `main` — **only if I explicitly say to merge in that same message**
- Commit: `chore: phase 2 complete — voice, science, grades 2-3, new characters, new mcp tools live`

Do not rebuild voice features. Do not print or commit API keys. Do not commit `.env.local`.

After the work, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-30 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture / env docs changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for whatever comes after Phase 2 (or note Phase 2 complete), then make a separate docs commit

Do not end the 26 Sep Blip session. Do not end older unended sessions. Do not reset the Math path permanently. Do not change Science / Math / Reading topic names in `TOPIC_MAP` except if a typo blocks grade lookup (ask first).

Before writing a component, read the Next.js docs in `node_modules/next/dist/docs/` only if you are unsure about a file convention. This app is Next.js 16.

The pre-commit hook runs `tsc`, Prettier, and ESLint. Let it run. If it fails, fix the problem and make a new commit. Do not amend.

Decisions already made. Do not undo them:

- Stella's voice prompt stays. Sample phrases are examples. "keep floating along" was enough.
- Do not run a six-message lesson to force a star. The chat celebrate check stays open.
- The name question still uses the character emoji, as in "What will you name your 🐻?". Leave that sentence.

Character / voice facts already in the code (PR 3-22 through 3-29):

- Bram: id `bram`, type `bear`, card `bg-amber-500` / `text-amber-800`, emoji 🐻, SVG in `BramAvatar.tsx`, `viewBox="0 0 120 120"`, voice Oxley
- Stella: id `stella`, type `starfish`, card `bg-rose-400` / `text-rose-600`, emoji ⭐, SVG in `StellaAvatar.tsx`, same 120 viewBox, voice Minnie
- The live avatars use 120, not the roadmap's 150. Keep it that way.
- All 8 `elevenlabsVoiceId` values are filled. Do not blank them.
- Empty `ELEVENLABS_API_KEY=` is in `.env.example`. Real key is in `.env.local` and on Vercel Production + Development.
- `VoiceSettings` lives in `src/types/session.ts`. Helpers: `getVoiceSettings` / `updateVoiceSettings` in `firestore.ts`. Path: `users/{parentUID}/settings/voice`. `useChildStore.voiceEnabled` defaults to false and loads on dashboard.
- Parent opt-in UI: `VoiceSettingsCard` + `POST /api/settings/voice` (commit `6c2b6bf`).
- TTS route: `POST /api/tts` (commit `46d4a27`) — auth, `voiceEnabled` gate, 60/hr, voice ID from constants, streams `audio/mpeg`.
- Speech input hook: `useSpeechInput` (commit `1a4b67d`) — en-US, 8s silence, `onTranscript`, child-safe errors.
- Mic button: `MicrophoneButton` in `ChatInput` (commit `9f8ea7d`) — only when voice on + supported; transcript auto-submits.
- TTS playback: `useTTSPlayback` + chat/`MascotAvatar` (commit `f4f2215`) — speaks after stream done when voice on; tap avatar to stop.
- Voice e2e: commit `674c311` on local `dev`. Voice left OFF after the test.

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

PR 3-22 note: Voice IDs assigned 26 Nov 2026. Blip=Veda Sky, Finn=Belle B, Zorro=Valf, Luna=Lila, Pip=Sparkles, Nova=Vexa, Bram=Oxley, Stella=Minnie. Commit `f9c2c8f` on local `dev`.

PR 3-23 note: Voice settings helpers + types. Commit `12c15f1` on local `dev`.

PR 3-24 note: Parent voice opt-in UI + COPPA modal. Commit `6c2b6bf` on local `dev`.

PR 3-25 note: TTS route + Vercel key (Production + Development). Commit `46d4a27` on local `dev`.

PR 3-26 note: `useSpeechInput` Web Speech hook. Commit `1a4b67d` on local `dev`.

PR 3-27 note: Microphone button in child chat. Commit `9f8ea7d` on local `dev`.

PR 3-28 note: TTS playback after mascot responses. Commit `f4f2215` on local `dev`.

PR 3-29 note: Voice mode e2e test pass. Commit `674c311` on local `dev`.

After 3-30, Phase 2 is complete. Do not start Phase 3 in that chat unless the prompt says so.

Live site: https://spark-tutor-app.vercel.app
