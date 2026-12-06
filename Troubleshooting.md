# Troubleshooting — Edits After Sprint 4 Complete

Sprint 4 (Phase 2 voice) finished with PR **3-30** (docs + quality gates + deploy).  
Live app: https://spark-tutor-app.vercel.app  

This file tracks **post–Sprint 4** fixes and UX follow-ups only. It is not the full product history.

---

## Baseline when Sprint 4 closed

| Item | Detail |
|---|---|
| Docs commit | `ea67e79` — Phase 2 README + CLAUDE.md |
| Merge to main | `6ca98f8` — Phase 2 voice, science, grades 2–3, characters, MCP tools |
| Deploy notes tip | `d947810` / later `488698c` on `origin/main` + `origin/dev` |
| Production | `vercel --prod` → https://spark-tutor-app.vercel.app |
| Voice | Opt-in on parent dashboard; Web Speech mic + ElevenLabs TTS; left OFF after 3-29 e2e |
| Math path (do not reset) | Counting to 20, suggested Shapes, `parentApproved` false |

---

## Change log (newest last)

### 1. Dashboard navigation after a lesson (5 Dec 2026)

**Problem**  
After **All Done!**, the “Great job today!” screen only offered **Play Again!** → character select. Child routes had no parent nav, so there was no path to the dashboard / progress view.

**What we changed**
- `WellDoneScreen.tsx` — primary **See Progress** → `/dashboard`; secondary **Play Again!** → `/character-select`
- `src/app/(child)/layout.tsx` — new child layout with top-right **Dashboard** on character select + chat
- `DashboardNavButton.tsx` — shared button (child + parent variants)
- Parent layout — hide Dashboard link when already on `/dashboard`
- `privacy/page.tsx` — Dashboard link next to Sign In
- Chat / character-select / WellDone height adjusted for child layout (`h-full` / `min-h-full`)

**Commit / ship**
- Commit: `af77659` — `fix(child-ui): add dashboard nav on every page and route after-session to progress`
- Deployed: `vercel --prod`
- Merged + pushed: `dev` → `main` at `af77659`

**How to verify**
1. End a session → **See Progress** lands on dashboard  
2. Character select / chat show top **Dashboard**  
3. Dashboard itself does not show a redundant Dashboard nav button  

---

### 2. Mascot TTS not audible (5 Dec 2026) — local; commit/deploy when ready

**Problem**  
User could not hear the avatar speak after mascot replies, even when expecting voice mode.

**Root causes identified**
1. `voiceEnabled` was only loaded on the **parent dashboard**. Refreshing or entering child chat without that hydrate left the client flag `false`, so `playTTS` never ran.
2. Browsers often **block autoplay** after a long SSE wait; `audio.play()` failures were swallowed silently.

**What we changed (working tree — not committed yet as of this note)**
- `(child)/layout.tsx` — load `getVoiceSettings` into `useChildStore` (same as dashboard)
- `useTTSPlayback.ts` — `unlockAudio()` on send; reuse audio element; if play blocked, keep clip + `needsGestureToPlay`
- `MascotAvatar.tsx` — **Tap me to hear!** when autoplay blocked; tap plays pending clip (or stop while speaking)
- `chat/page.tsx` — call `unlockAudio()` after `stopTTS()` on send; read `voiceEnabled` via `getState()` at TTS time

**Status**  
Included in the 6 Dec 2026 `feat/child-pin-hash` commit with v3 PRs 4-01–4-03. **Still needs `vercel --prod`** to be live.

**How to verify (after deploy)**
1. Dashboard → enable Voice mode (COPPA modal)  
2. Start session → send a message  
3. Hear reply automatically, **or** see **Tap me to hear!** on the avatar and tap it  
4. Confirm mic only shows when voice is on  

---

## Known open items (not post–Sprint 4 bugs)

These were left open on purpose during Phase 2 and are not regressions from the edits above:

- PR 3-04 — watch celebrate animation at phone size when Bram/Stella earn a star  
- PR 2-25 — live 429 plain-English check still open  
- Three PR 2-26 boxes intentionally open; Shapes suggestion still waiting (do not approve unless asked)  
- Phase 1 “Zero ESLint warnings” box stays open  
- Name question still uses character emoji (“What will you name your 🐻?”)  
- Learning path history UI still groups Math + Reading (Science path exists in data/session flow; timeline card not expanded to Science yet)  
- `AGENTS.md` + `spark_tutor_build_bible_2.docx` kept dirty on purpose  

---

## Quick ops reminders

- Shell: PowerShell — use `;` between commands, not `&&`  
- Do not force-push; push / merge / `vercel --prod` only when explicitly asked  
- Do not print or commit API keys / `.env.local`  
- Do not reset the live Math learning path  

---

*Last updated: 5 Dec 2026*
