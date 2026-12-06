# Next session prompt — paste this into a new Cursor chat

Stop. Do not start this prompt's work in the same chat that wrote it.

## Where the last session stopped

Date: 6 Dec 2026. **v3 Sprint 1 started.** PRs **4-01, 4-02, 4-03** implemented and pushed on branch `feat/child-pin-hash`. Next PR is **4-04 only** (child session isolation).

Also bundled in that push: post–Sprint 4 TTS fix (voice hydrate on child layout + unlock audio + tap-to-hear). **Not yet `vercel --prod`** for the TTS fix unless a later message deployed it.

**v3 status**
- Done: PR 4-01 (types), 4-02 (Firestore helpers + rules), 4-03 (bcrypt PIN util + tests)
- This next chat: **PR 4-04 only** from `ROADMAP-v3.md`
- Do not jump to 4-05+ until the user says the prior PR looks good

**Session rules the user set (keep them):**
- Read required files before code
- After each PR: stop and list every file changed
- Do **not** commit unless the user asks (they may commit manually)
- Do not start the next PR until they say something like "looks good, next PR"
- Ask before guessing architecture
- TypeScript strict, no `any`, max 200 lines/component, try/catch on async

Git / corpus facts:
- Confirm branch work from latest `feat/child-pin-hash` (or merge to `dev` first if the user asks)
- Confirm: `git merge-base --is-ancestor af77659 HEAD` (dashboard nav fix on main/dev)
- Corpus **6570** (math 264, reading 3543, science 2763)
- Math path unchanged: Counting to 20, suggestion Shapes, `parentApproved` false, history 100 / 40 / 30 / 92
- 26 Sep Blip session still open — do not end it
- Do not print API keys / commit `.env.local`

`AGENTS.md`, `spark_tutor_build_bible_2.docx`, and `ROADMAP-v4.md` stay dirty/untracked on purpose unless the user says otherwise.

---

Copy everything below the line.

---

I'm building Spark Tutor v3. Read these files before you touch anything. Do not edit, commit, or create a branch until they are read:

- Every file in `memory-bank/`, including `README.md`, `next-session-prompt.md`, `activeContext.md`, `progress.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, and `projectbrief.md`
- Follow the close-out process in `memory-bank/README.md` after each PR (update memory bank + roadmap when wrapping up)
- `.cursorrules` in the parent `TutorApp` folder (`C:\Users\GauntletAI\Desktop\GauntletAI\TutorApp\.cursorrules`)
- `CLAUDE.md`
- `Troubleshooting.md` — post–Sprint 4 fixes (dashboard nav shipped; TTS fix committed, may still need deploy)
- `ROADMAP-v2-phase2.md` (Phase 2 complete — do not check off v3 work there)
- `ROADMAP-v3.md` — Sprint 1, then **PR 4-04 only**

If those files disagree with this message, follow this message.

Confirm git before editing. Shell is PowerShell. Use `;` between commands. Do not use `&&`. `git commit -m "message"` is fine when I ask you to commit.

Do not force-push. Do not merge to `main` / push / `vercel --prod` unless I explicitly say so in that same message.

This session is **PR 4-04 only** from `ROADMAP-v3.md`.

Branch: `feat/child-session-isolation` (create from the latest v3 work — prefer `feat/child-pin-hash` or `dev` after that branch is merged; ask if unclear).

### Already done — do not redo
- PR 4-01: `src/types/child.ts` — `ChildProfile`, `ChildSessionContext`; exported from `src/types/index.ts`
- PR 4-02: `src/lib/firebase/childProfiles.ts` (ApiResult helpers); `firestore.rules` children path
- PR 4-03: `src/lib/pin.ts` (`hashPin`, `verifyPin`, `isValidPinFormat`); `src/lib/__tests__/pin.test.ts`; `bcryptjs`; `npm run test:pin`

### PR 4-04 · Child session isolation in learning path
**Branch:** `feat/child-session-isolation`

Follow the checklist in `ROADMAP-v3.md` exactly:

- [ ] Update all learning path Firestore paths to include `childId`:
  - OLD: `users/{parentUID}/learningPath/{subject}`
  - NEW: `users/{parentUID}/children/{childId}/learningPath/{subject}`
- [ ] Update all service functions in `src/lib/firebase/learningPath.ts` to accept `childId`
- [ ] Update session path to include `childId`:
  - OLD: `users/{parentUID}/sessions/{sessionId}`
  - NEW: `users/{parentUID}/children/{childId}/sessions/{sessionId}`
- [ ] Update `src/lib/firebase/sessions.ts` accordingly (if missing, find where sessions are read/written — today much of this is in `firestore.ts` + API routes — **ask before inventing a new file layout**)
- [ ] Run: `npx tsc --noEmit` — zero errors
- [ ] Manual test note: confirm existing single-child data still loads correctly — **ask me before migrating or deleting live Math path data**

### Critical architecture questions — ASK before coding if unclear
1. **Backward compatibility:** Live production data is still at `users/{parentUID}/learningPath/{subject}` and `users/{parentUID}/sessions/{sessionId}` (Math path: Counting to 20 / Shapes — do not reset). How should 4-04 handle old paths — dual-read fallback, one-time migration, or hard cutover with a default childId? **Do not guess — ask me.**
2. Roadmap mentions `src/lib/firebase/sessions.ts` — that file may not exist; sessions live in `firestore.ts` + `/api/session/*`. Confirm approach before creating new modules.
3. Every API route that reads/writes learning path or sessions will need `childId` eventually — scope 4-04 to helpers only vs also updating callers. Prefer roadmap scope; ask if callers break `tsc`.

### Session workflow (keep)
- I am newer to coding. Before you edit a file, tell me in plain language what you will change and why. After edits, list each file, what changed, and why.
- After completing the PR, stop and show a summary of every file created or changed.
- Do not commit unless I ask.
- Do not start PR 4-05 until I say the prior PR looks good / next PR.
- Do not end the 26 Sep Blip session. Do not reset the Math path. Do not change TOPIC_MAP topic names unless a typo blocks grade lookup (ask first).

### Decisions already made (do not undo)
- Stella's voice prompt stays; sample phrases are examples.
- Do not run a six-message lesson to force a star.
- Name question still uses character emoji ("What will you name your 🐻?").
- Tutoring GradeBand vs RAG GradeBand — do not mix.
- PIN hashing is server-only (`src/lib/pin.ts`); never log raw PINs.

### Post–Sprint 4 context
- Dashboard nav after lesson: shipped (`af77659`) — See Progress + Dashboard on child pages.
- TTS: child layout hydrates `voiceEnabled`; unlock on send; tap-to-hear if autoplay blocked — committed with v3 work; deploy with `vercel --prod` only if I ask.

Live site: https://spark-tutor-app.vercel.app
