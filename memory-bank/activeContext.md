# Active Context — Spark Tutor

## Current Status
**v3 Sprint 1 in progress (6 Dec 2026).** PRs 4-01–4-03 done on branch `feat/child-pin-hash` (types, childProfiles Firestore helpers, PIN hashing). Next: **PR 4-04** (child session isolation). Phase 2 remains live. TTS hydrate/unlock fix is in the same branch commit — deploy with `vercel --prod` when asked.

Do not force-push. Do not push / merge / deploy unless the user asks in that message.

## Completed This Session (6 Dec 2026)
- [x] PR 4-01 Child profile types (`ChildProfile`, `ChildSessionContext`)
- [x] PR 4-02 `childProfiles.ts` + firestore.rules children path
- [x] PR 4-03 `pin.ts` + `npm run test:pin` (6/6)
- [x] Bundled post–Sprint 4 TTS fix (hydrate + unlock + tap-to-hear)
- [x] Commit + push `feat/child-pin-hash`; next-session prompt refreshed

## Up Next
- PR 4-04 · Child session isolation — **ask about backward compatibility** for live `learningPath` / `sessions` paths before coding
- Do not reset Math path (Counting to 20 / Shapes)
- User workflow: stop after each PR; no commit unless asked; no next PR until they say so

## Active Branch
`feat/child-pin-hash` (pushed). Create `feat/child-session-isolation` from it (or from `dev` after merge) for 4-04.

## Known Issues / Decisions
- Math path: Counting to 20, Shapes suggestion, `parentApproved` false — do not reset
- Stella voice / emoji name / chat celebrate rules unchanged
- Science learning-path timeline UI still Math+Reading only
- `AGENTS.md` / bible docx / `ROADMAP-v4.md` left uncommitted on purpose
