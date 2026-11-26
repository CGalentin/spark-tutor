# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 26 Nov 2026. **PR 3-23 done.** Voice settings Firestore type + helpers. Feature commit `12c15f1` is on local `dev`. Sprint 3 remains live at https://spark-tutor-app.vercel.app (main merge `16948c2`).

**Sprint 4 status**
- Done: PR 3-22, PR 3-23
- This next chat is **PR 3-24 only** (Parent Voice Opt-In UI)
- Do not start PR 3-25, TTS route, Web Speech mic, or playback

Git / corpus facts:
- Confirm: `git merge-base --is-ancestor b668464 HEAD`
- Confirm: `git merge-base --is-ancestor f9c2c8f HEAD` (PR 3-22 on local `dev`)
- Confirm: `git merge-base --is-ancestor 12c15f1 HEAD` (PR 3-23 on local `dev`)
- Confirm: `git merge-base --is-ancestor 16948c2 origin/main` (Sprint 3 feature merge)
- Local `dev` tip should include `12c15f1`. `main` tip `39c7e16` — different hashes are OK because `main` has merge commits
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Science path on the test parent may still be grade 2 / Weather patterns from the 3-21 promote/safety checks (Math must stay as above)
- Voice IDs are set; voice settings helpers exist at `users/{parentUID}/settings/voice`. `ELEVENLABS_API_KEY` is in local `.env.local` and empty in `.env.example`. Do not print the key. Vercel env can wait until a TTS route exists.

`AGENTS.md` and `spark_tutor_build_bible_2.docx` stay dirty on purpose unless I say otherwise in that chat.

---

Copy everything below the line.

---

I'm building Spark Tutor v2 Phase 2. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after the PR (update memory bank + roadmap, then refresh this prompt)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `ROADMAP-v2_1.md` (Phase 1; already shipped — do not check off Phase 2 work there)
- `ROADMAP-v2-phase2.md` — Sprint 4 intro, then **PR 3-24 only** (also skim PR 3-25 so you know what comes next, but do not implement it)

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine.

`origin/main` should contain merge `16948c2` (Sprint 3) and should still contain `cba97ab`, `0b3db03`, and `c0576bd`. Local `dev` must contain `b668464`, `f9c2c8f`, and `12c15f1` (`git merge-base --is-ancestor b668464 HEAD`; `git merge-base --is-ancestor f9c2c8f HEAD`; `git merge-base --is-ancestor 12c15f1 HEAD`). `dev` and `main` are not the same hash because `main` has merge commits. If those commits are missing, stop and tell me. Do not force-push. Do not merge to `main` unless I explicitly say to merge in that same message. Do not push unless I explicitly say to push in that same message. Do not run `vercel --prod` unless I explicitly say to deploy in that same message.

This session is **PR 3-24 only** from `ROADMAP-v2-phase2.md`. Branch: `feature/parent-voice-settings` off local `dev`. Do not start PR 3-25. Do not start TTS playback, the ElevenLabs TTS route, or the Web Speech mic yet — that is later Sprint 4 work.

v1 Week 2 PRs 2-01 through 2-10, and v1 Week 3 PRs 3-01 through 3-06, are already done. Phase 2 work uses the numbers in `ROADMAP-v2-phase2.md`. Do not mix them up. Do not redo PRs 2-28 or Phase 2 PRs 3-01 through 3-23.

PR 3-24 · Parent Voice Opt-In UI

I am newer to coding. Before you edit a file, tell me in plain language what you are about to change and why. After the edits, list each file, what changed, and why.

Follow the checklist in `ROADMAP-v2-phase2.md` for PR 3-24:

- Create `/src/components/parent/VoiceSettingsCard.tsx`:
  - Shadcn `Card` with a `Switch` labeled "Voice mode"
  - Off by default — switch starts unchecked
  - When toggled ON: open a Shadcn `Dialog` before saving:
    - Title: "About voice mode"
    - Body: "Voice input uses your browser's built-in speech recognition (provided by your browser, e.g. Google Chrome or Apple Safari). Audio is processed by your browser's provider and is not recorded or stored by Spark Tutor. No voice data reaches our servers."
    - Buttons: "Enable voice mode" (saves + timestamps consent) and "Cancel" (reverts toggle)
  - When toggled OFF: disables immediately, no modal needed, clears `voiceConsentAt`
  - Current state shown clearly: "Voice is off" / "Voice is on — tap the mic to speak"
- Create `/src/app/api/settings/voice/route.ts` — POST endpoint:
  - Auth: verify Firebase token BEFORE reading body
  - Rate limit: 20 per user per hour
  - Accepts: `{ voiceEnabled: boolean, consentTimestamp?: string }`
  - When enabling: requires `consentTimestamp` to be present (proof modal was shown)
  - Saves to `users/{parentUID}/settings/voice`
- Add `VoiceSettingsCard` to parent dashboard below `LearningPathHistory`
- Commit: `feat(parent-ui): add voice opt-in card with coppa disclosure modal`
- Merge the feature branch to local `dev` before stopping (do not create the next feature branch yet)

Reuse the existing `getVoiceSettings` / `updateVoiceSettings` helpers from PR 3-23 where they fit. Prefer Admin SDK writes from the API route if that matches other settings/learning-path routes — follow patterns already in the codebase. Do not invent an ElevenLabs TTS route in this PR. Do not build the mic button or playback yet. Do not print or commit API keys. Do not commit `.env.local`.

After the work, follow `memory-bank/README.md` before you stop:

- Update `activeContext.md` and `progress.md`
- Check off PR 3-24 in `ROADMAP-v2-phase2.md` (not `ROADMAP-v2_1.md`)
- If architecture / env docs changed, update `systemPatterns.md` and `techContext.md` in the docs commit
- If product wording is stale, update `productContext.md` / `projectbrief.md`
- Refresh `next-session-prompt.md` for PR 3-25, then make a separate docs commit

Do not end the 26 Sep Blip session. Do not end older unended sessions. Do not reset the Math path permanently. Do not change Science / Math / Reading topic names in `TOPIC_MAP` except if a typo blocks grade lookup (ask first).

Before writing a component, read the Next.js docs in `node_modules/next/dist/docs/` only if you are unsure about a file convention. This app is Next.js 16.

The pre-commit hook runs `tsc`, Prettier, and ESLint. Let it run. If it fails, fix the problem and make a new commit. Do not amend.

Decisions already made. Do not undo them:

- Stella's voice prompt stays. Sample phrases are examples. "keep floating along" was enough.
- Do not run a six-message lesson to force a star. The chat celebrate check stays open.
- The name question still uses the character emoji, as in "What will you name your 🐻?". Leave that sentence.

Character / voice facts already in the code (PR 3-22 / 3-23):

- Bram: id `bram`, type `bear`, card `bg-amber-500` / `text-amber-800`, emoji 🐻, SVG in `BramAvatar.tsx`, `viewBox="0 0 120 120"`, voice Oxley
- Stella: id `stella`, type `starfish`, card `bg-rose-400` / `text-rose-600`, emoji ⭐, SVG in `StellaAvatar.tsx`, same 120 viewBox, voice Minnie
- The live avatars use 120, not the roadmap's 150. Keep it that way.
- All 8 `elevenlabsVoiceId` values are filled. Do not blank them.
- Empty `ELEVENLABS_API_KEY=` is in `.env.example`. Real key is local-only until a TTS route needs Vercel.
- `VoiceSettings` lives in `src/types/session.ts`. Helpers: `getVoiceSettings` / `updateVoiceSettings` in `firestore.ts`. Path: `users/{parentUID}/settings/voice`. `useChildStore.voiceEnabled` defaults to false and loads on dashboard.

Leave the Shapes suggestion in place. Math stays on Counting to 20. `suggestedNextTopic` is Shapes. `parentApproved` is false. `topicsCompleted` is still only Counting to 10. History in saved order: Counting to 10 score 100 at `2026-09-26T17:55:51.558Z`, Counting to 20 score 40 and score 30 both at `2026-09-26T17:56:08.773Z`, then Counting to 20 score 92 at `2026-10-10T23:03:46.508Z`. The last two scores are 30 and 92, so the next Math chat uses the normal hint. Do not reset the path.

One PR 2-25 checkbox is still open: "Verify all new endpoints return 429 with plain-English message on limit hit." Do not redo 2-25 to close that box.

Three PR 2-26 boxes stay open on purpose. The Phase 1 "Zero ESLint warnings" box stays open. The PR 3-04 phone celebrate box stays open.

PR 3-22 note: Voice IDs assigned 26 Nov 2026. Blip=Veda Sky, Finn=Belle B, Zorro=Valf, Luna=Lila, Pip=Sparkles, Nova=Vexa, Bram=Oxley, Stella=Minnie. Commit `f9c2c8f` on local `dev`.

PR 3-23 note: Voice settings helpers + types. Commit `12c15f1` on local `dev`.

After 3-24, next is PR 3-25 (ElevenLabs TTS API route). Do not do 3-25 in this chat unless the prompt is for 3-25.

Live site: https://spark-tutor-app.vercel.app
