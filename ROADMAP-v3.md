# Spark Tutor — v3 Roadmap
# Multi-Child Profiles + Challenge/Activity Mode (Journey Gamification)
# Started: December 2026 | No fixed timeline

> **How to use this roadmap**
> Each PR is a focused 15-minute task with one clear goal.
> Check off tasks as you complete them. Commit after every PR.
> Branch: work on `dev`, merge to `main` only at the end of each sprint.
> Start each Cursor session with: "I'm building Spark Tutor v3.
> Please reference my .cursorrules, CLAUDE.md, and ROADMAP-v3.md.
> I'm currently on PR [number]."

---

## v3 Overview

| Sprint | Focus | Key Deliverable |
|---|---|---|
| Sprint 1 | Multi-child data model | Child profiles in Firestore, PIN auth, profile switcher |
| Sprint 2 | Who's Learning Today UI | Netflix-style profile select, child session isolation |
| Sprint 3 | Lesson mode chooser | Study Mode vs Challenge Mode picker at session start |
| Sprint 4 | Journey engine | 5-stop location system, stop transitions, subject themes |
| Sprint 5 | Journey UI + animations | Scene backgrounds, avatar movement, celebration screen |
| Sprint 6 | Journey + MCP wiring | Problems at each stop, correct → advance, hint → retry |
| Sprint 7 | Polish + deploy | Error states, accessibility, e2e, production deploy |

---

## v3 Progress

- [ ] Sprint 1 — Multi-Child Data Model (PRs 4-01–4-03 done locally; 4-04 next)
- [ ] Sprint 2 — Who's Learning Today UI
- [ ] Sprint 3 — Lesson Mode Chooser
- [ ] Sprint 4 — Journey Engine (Logic)
- [ ] Sprint 5 — Journey UI + Animations
- [ ] Sprint 6 — Journey + MCP Wiring
- [ ] Sprint 7 — Polish + Deploy

---

## Sprint 1 — Multi-Child Data Model

> Lay the foundation: Firestore schema for child profiles, PIN storage,
> and session isolation under one parent UID. No UI yet — data first.

---

### PR 4-01 · Child profile types
**Branch:** `feat/child-profiles-types`

- [x] Add `ChildProfile` interface to `src/types/child.ts`:
  ```ts
  interface ChildProfile {
    childId: string;           // auto-generated UUID
    displayName: string;       // chosen by parent — not real name (COPPA)
    pinHash: string;           // bcrypt hash of 4-digit PIN
    avatarId: string;          // which Spark Squad character
    avatarName: string;        // name child gave the character
    currentGrade: GradeBand;   // 'K' | '1' | '2' | '3'
    createdAt: Timestamp;
    lastActiveAt: Timestamp;
  }
  ```
- [x] Add `ChildSessionContext` to `src/types/child.ts` (active child in Zustand):
  ```ts
  interface ChildSessionContext {
    childId: string;
    displayName: string;
    avatarId: string;
    avatarName: string;
    currentGrade: GradeBand;
  }
  ```
- [x] Export both from `src/types/index.ts`
- [x] Run `npx tsc --noEmit` — no errors

> **Note (6 Dec 2026):** Tutoring `GradeBand` from `@/constants/gradeBands`. `ChildSessionContext` omits `pinHash`.

---

### PR 4-02 · Firestore schema for child profiles
**Branch:** `feat/child-profiles-firestore`

- [x] Firestore path: `users/{parentUID}/children/{childId}`
- [x] Add service functions in `src/lib/firebase/childProfiles.ts`:
  - [x] `createChildProfile(parentUID, profile)` — write new child doc
  - [x] `getChildProfiles(parentUID)` — fetch all children for a parent
  - [x] `getChildProfile(parentUID, childId)` — fetch single child
  - [x] `updateChildProfile(parentUID, childId, updates)` — partial update
  - [x] `deleteChildProfile(parentUID, childId)` — remove child (and confirm in UI before calling)
- [x] All functions typed with `ChildProfile`, wrapped in try/catch, return `ApiResult<T>`
- [x] Update `firestore.rules`:
  - [x] `users/{parentUID}/children/{childId}` — read/write only by authenticated `parentUID`
  - [x] No child can read another child's document

> **Note (6 Dec 2026):** Client SDK helpers (parent-dashboard style). Caller supplies `childId` UUID on create.

---

### PR 4-03 · PIN hashing utility
**Branch:** `feat/child-pin-hash`

- [x] Install `bcryptjs` and `@types/bcryptjs`
- [x] Create `src/lib/pin.ts`:
  - [x] `hashPin(pin: string): Promise<string>` — bcrypt hash, 10 rounds
  - [x] `verifyPin(pin: string, hash: string): Promise<boolean>` — constant-time compare
- [x] PIN is ALWAYS hashed before writing to Firestore — never store raw PIN
- [x] PIN is NEVER logged, never sent in a response body, never exposed in client state
- [x] Add unit test file `src/lib/__tests__/pin.test.ts` — test hash + verify round-trip

> **Note (6 Dec 2026):** Also `isValidPinFormat` (exactly 4 digits). Tests use Node `node:test` via `npm run test:pin`. Server-only import.

---

### PR 4-04 · Child session isolation in learning path
**Branch:** `feat/child-session-isolation`

- [ ] Update all learning path Firestore paths to include `childId`:
  - OLD: `users/{parentUID}/learningPath/{subject}`
  - NEW: `users/{parentUID}/children/{childId}/learningPath/{subject}`
- [ ] Update all service functions in `src/lib/firebase/learningPath.ts` to accept `childId`
- [ ] Update session path to include `childId`:
  - OLD: `users/{parentUID}/sessions/{sessionId}`
  - NEW: `users/{parentUID}/children/{childId}/sessions/{sessionId}`
- [ ] Update `src/lib/firebase/sessions.ts` accordingly
- [ ] Run `npx tsc --noEmit` — no errors
- [ ] Manual test: confirm existing single-child data still loads correctly

---

### PR 4-05 · Zustand child store update
**Branch:** `feat/child-store-update`

- [ ] Update `useChildStore` in `src/store/childStore.ts`:
  - [ ] Add `activeChild: ChildSessionContext | null`
  - [ ] Add `setActiveChild(child: ChildSessionContext): void`
  - [ ] Add `clearActiveChild(): void`
  - [ ] Remove any fields that belong on `ChildProfile` (now in Firestore)
- [ ] Update `useSessionStore` to reference `activeChild.childId` for all Firestore writes
- [ ] Confirm `useAuthStore` unchanged — parent UID is still the auth anchor
- [ ] Run `npx tsc --noEmit` — no errors

---

## Sprint 2 — Who's Learning Today UI

> Build the profile switcher the parent and child see on login.
> Netflix-style cards, PIN entry, add/edit/delete child profiles.

---

### PR 4-06 · Profile switcher page (read-only)
**Branch:** `feat/profile-switcher-page`

- [ ] Create `src/app/(parent)/profiles/page.tsx` — "Who's learning today?"
- [ ] Fetch all child profiles for `parentUID` from Firestore on load
- [ ] Show profile cards (2-column grid on mobile, 3-column on tablet):
  - [ ] Child's avatar SVG (from existing Spark Squad characters)
  - [ ] Child's display name (large, bold)
  - [ ] "Lock" icon if PIN is set
- [ ] "Add a learner" card (+ icon) → opens add-child modal
- [ ] "Manage" button (small, parent-only) → edit/delete mode
- [ ] Loading skeleton while fetching profiles
- [ ] Empty state if no children yet — prompt to add first child

---

### PR 4-07 · PIN entry modal
**Branch:** `feat/pin-entry-modal`

- [ ] Create `src/components/child/PinEntryModal.tsx`
- [ ] 4-digit PIN pad (large buttons, 48px min touch target — child-friendly)
- [ ] Show child's avatar and display name at top of modal
- [ ] On submit: call `verifyPin(entered, profile.pinHash)` — server-side via API route `/api/auth/verify-pin`
- [ ] On success: set `activeChild` in Zustand → redirect to character select (if no avatar chosen) or subject picker
- [ ] On failure: shake animation, "Try again" — after 3 failures, show "Ask a grown-up for help"
- [ ] Never log the entered PIN, never send it in plain text in a response

---

### PR 4-08 · PIN verify API route
**Branch:** `feat/pin-verify-api`

- [ ] Create `src/app/api/auth/verify-pin/route.ts`
- [ ] Accepts: `{ parentUID, childId, pin }` — parent must be authenticated (verify Firebase token)
- [ ] Server fetches `pinHash` from Firestore — PIN hash NEVER sent to client
- [ ] Returns: `{ success: true }` or `{ success: false, error: 'invalid-pin' }`
- [ ] Rate limit: max 5 attempts per childId per minute (Upstash Redis)
- [ ] Never return the hash or any child data beyond success/failure

---

### PR 4-09 · Add / edit child profile modal
**Branch:** `feat/add-edit-child-modal`

- [ ] Create `src/components/parent/ChildProfileModal.tsx` (used for both add + edit)
- [ ] Fields:
  - [ ] Display name (parent-chosen label — not child's real name, placeholder: "e.g. Buddy, Star, Player 1")
  - [ ] Starting grade (K / 1 / 2 / 3 selector)
  - [ ] PIN (4-digit, set by parent) — confirm PIN field
  - [ ] Avatar preview (optional pre-select, or child picks during first session)
- [ ] On save: hash PIN server-side via `/api/auth/set-pin` route, write `ChildProfile` to Firestore
- [ ] On edit: pre-populate fields, allow PIN change (requires current PIN entry first)
- [ ] Delete button (edit mode only) — confirm dialog before `deleteChildProfile`

---

### PR 4-10 · Set PIN API route
**Branch:** `feat/set-pin-api`

- [ ] Create `src/app/api/auth/set-pin/route.ts`
- [ ] Accepts: `{ parentUID, childId, pin }` — parent must be authenticated
- [ ] Hashes PIN server-side with `hashPin()` — raw PIN never stored
- [ ] Writes `pinHash` to child's Firestore doc
- [ ] Returns: `{ success: true }` or `{ success: false, error: string }`
- [ ] Rate limit on this route too (Upstash Redis)

---

### PR 4-11 · Login page — role chooser
**Branch:** `feat/login-role-chooser`

- [ ] Update `src/app/(auth)/login/page.tsx`
- [ ] Add role selector BEFORE the login form:
  - [ ] **Parent / Tutor** — "Manage your learners and view progress"
  - [ ] **Student** — "Start learning!" (goes directly to profile switcher after parent auth)
- [ ] "Parent / Tutor" → standard email/password Firebase Auth login → parent dashboard
- [ ] "Student" → email/password login for parent account → "Who's learning today?" profile switcher
- [ ] Store role choice in session (not Firestore — ephemeral UI state only)
- [ ] Both routes require the same Firebase Auth — parent account owns everything

---

## Sprint 3 — Lesson Mode Chooser

> When a child starts a session, they choose Study Mode or Challenge Mode.
> This determines which UI they enter. Existing chat = Study Mode.

---

### PR 4-12 · Lesson mode types
**Branch:** `feat/lesson-mode-types`

- [ ] Add to `src/types/session.ts`:
  ```ts
  type LessonMode = 'study' | 'challenge';
  ```
- [ ] Add `lessonMode: LessonMode` to `SessionStore` in Zustand
- [ ] Add `setLessonMode(mode: LessonMode): void` action
- [ ] Update session Firestore doc to include `lessonMode` field

---

### PR 4-13 · Lesson mode picker screen
**Branch:** `feat/lesson-mode-picker`

- [ ] Create `src/app/(child)/lesson-mode/page.tsx`
- [ ] Shown AFTER subject selection, BEFORE the lesson starts
- [ ] Two large cards (full-width on mobile):
  - [ ] **Study Mode** — avatar icon, "Chat and explore with [MascotName]!", subtitle "Ask questions, practice problems"
  - [ ] **Challenge Mode** — journey icon, "Go on an adventure!", subtitle "5 stops, 5 problems, one big celebration"
- [ ] Tapping a card sets `lessonMode` in Zustand and routes to the correct screen:
  - [ ] Study Mode → existing `/chat` route (unchanged)
  - [ ] Challenge Mode → new `/challenge` route (Sprint 4+)
- [ ] Back button → returns to subject selection

---

### PR 4-14 · Route guard for challenge mode
**Branch:** `feat/challenge-route-guard`

- [ ] Create `src/app/(child)/challenge/page.tsx` — placeholder ("Coming soon! Check back after the next update.")
- [ ] Route guard: if `lessonMode !== 'challenge'` in Zustand, redirect to `/lesson-mode`
- [ ] If `activeChild` is null, redirect to `/profiles`
- [ ] This placeholder will be replaced in Sprint 4

---

## Sprint 4 — Journey Engine (Logic Layer)

> Build the stateful engine that tracks stops, problems, and advancement.
> No visual UI yet — logic and API first.

---

### PR 4-15 · Journey types and constants
**Branch:** `feat/journey-types`

- [ ] Create `src/types/journey.ts`:
  ```ts
  type JourneyTheme = 'train' | 'library' | 'nature';

  interface JourneyStop {
    stopNumber: 1 | 2 | 3 | 4 | 5;
    locationName: string;      // "Sunflower Farm", "Coral Reef", etc.
    backgroundKey: string;     // maps to SVG/CSS background component
    isCompleted: boolean;
    attempts: number;
  }

  interface JourneySession {
    journeyId: string;
    childId: string;
    subject: Subject;
    theme: JourneyTheme;
    currentStop: number;       // 1–5
    stops: JourneyStop[];
    isComplete: boolean;
    starsEarned: number;
    startedAt: Timestamp;
    completedAt: Timestamp | null;
  }
  ```
- [ ] Create `src/constants/journeyThemes.ts`:
  - [ ] Math → `'train'` — stops: Station Plaza, Mountain Pass, River Bridge, City Center, Grand Terminal
  - [ ] Reading → `'library'` — stops: Cozy Corner, Story Garden, Word Woods, Rhyme River, the Grand Library
  - [ ] Science → `'nature'` — stops: Meadow, Tide Pools, Forest, Cave, Mountain Summit

---

### PR 4-16 · Journey Firestore service
**Branch:** `feat/journey-firestore`

- [ ] Create `src/lib/firebase/journey.ts`:
  - [ ] `createJourneySession(parentUID, childId, subject): Promise<JourneySession>`
  - [ ] `advanceJourneyStop(parentUID, childId, journeyId): Promise<void>`
  - [ ] `completeJourney(parentUID, childId, journeyId, starsEarned): Promise<void>`
  - [ ] `getActiveJourney(parentUID, childId): Promise<JourneySession | null>`
- [ ] Firestore path: `users/{parentUID}/children/{childId}/journeys/{journeyId}`
- [ ] On advance: increment `currentStop`, mark previous stop `isCompleted: true`
- [ ] On complete: set `isComplete: true`, `completedAt`, write `starsEarned`

---

### PR 4-17 · Journey API route
**Branch:** `feat/journey-api`

- [ ] Create `src/app/api/journey/route.ts`
- [ ] POST `/api/journey/start` — creates a `JourneySession` for the authenticated child
- [ ] POST `/api/journey/advance` — marks current stop complete, advances to next
- [ ] POST `/api/journey/complete` — finalizes journey, writes stars to Firestore
- [ ] GET `/api/journey/active` — returns active journey for child (or null)
- [ ] All routes: verify Firebase Auth token, verify `childId` belongs to `parentUID`
- [ ] Rate limit on start (Upstash Redis — prevent session spam)

---

### PR 4-18 · Journey Zustand store
**Branch:** `feat/journey-store`

- [ ] Create `src/store/journeyStore.ts`:
  ```ts
  interface JourneyStore {
    journey: JourneySession | null;
    isTransitioning: boolean;
    setJourney(j: JourneySession): void;
    advanceStop(): void;
    setTransitioning(val: boolean): void;
    clearJourney(): void;
  }
  ```
- [ ] `advanceStop()` increments `currentStop` optimistically in client state; API call persists it
- [ ] `isTransitioning` controls the fade animation between stops (Sprint 5)

---

## Sprint 5 — Journey UI + Animations

> Build the visual layer: location backgrounds, avatar in-scene,
> transitions between stops, celebration at the end.

---

### PR 4-19 · Journey location backgrounds (SVG/CSS)
**Branch:** `feat/journey-backgrounds`

- [ ] Create `src/components/child/journey/backgrounds/` folder
- [ ] One background component per theme (3 themes × 5 stops = 15 scenes):
  - [ ] `TrainBackground.tsx` — props: `stopNumber` (1–5), renders matching train scene
  - [ ] `LibraryBackground.tsx` — props: `stopNumber`, renders matching library/book scene
  - [ ] `NatureBackground.tsx` — props: `stopNumber`, renders matching nature scene
- [ ] Use Tailwind + inline SVG — no external image files
- [ ] Each scene: colorful, full-bleed background, simple but recognizable (kid-friendly)
- [ ] Keep each background component under 150 lines — split into sub-components if needed
- [ ] Child UI non-negotiables: bright colors, no text the child must read to understand the scene

---

### PR 4-20 · Journey screen layout
**Branch:** `feat/journey-screen`

- [ ] Create `src/app/(child)/challenge/page.tsx` (replaces placeholder from PR 4-14)
- [ ] Layout (mobile-first, single column):
  - [ ] Top: stop progress bar (5 dots, filled = completed)
  - [ ] Middle: full-bleed location background (dynamic per `currentStop`)
  - [ ] Avatar overlay: mascot SVG positioned in-scene (bottom-left or center)
  - [ ] Speech bubble above avatar: mascot's current question
  - [ ] Bottom: answer input (typed) + mic button (if voice on)
  - [ ] Stars earned so far (top-right corner)
- [ ] Responsive: works at 375px width (phone) and 768px (tablet)
- [ ] No Shadcn components — custom kid-friendly UI only

---

### PR 4-21 · Stop transition animation
**Branch:** `feat/stop-transition`

- [ ] Create `src/components/child/journey/StopTransition.tsx`
- [ ] On correct answer → `isTransitioning = true`:
  - [ ] Current scene fades out (CSS `opacity` transition, 400ms)
  - [ ] Brief "✨ Amazing! ✨" celebration overlay (1 second)
  - [ ] New scene fades in (400ms)
  - [ ] `isTransitioning = false` — input re-enabled
- [ ] Avatar "walks" to new position during transition: CSS `transform: translateX()` from right edge to scene position
- [ ] Wrong answer: avatar shakes (CSS `@keyframes shake`), speech bubble updates with hint
- [ ] All animations: `prefers-reduced-motion` media query — if set, skip transitions, jump directly

---

### PR 4-22 · Journey celebration screen
**Branch:** `feat/journey-celebration`

- [ ] Create `src/components/child/journey/JourneyCelebration.tsx`
- [ ] Shown when `currentStop` reaches 5 and final answer is correct
- [ ] Full-screen celebration: confetti burst (CSS keyframe particles), stars raining down
- [ ] Avatar doing celebrate animation (existing celebrate SVG state)
- [ ] Large text: "[MascotName] made it to [Final Location]! You did it!"
- [ ] Stars earned shown prominently
- [ ] Two buttons:
  - [ ] **Go Again!** → new journey same subject (creates new `JourneySession`)
  - [ ] **See Progress** → parent dashboard
- [ ] Auto-writes `completeJourney()` to Firestore when this screen mounts

---

## Sprint 6 — Journey + MCP Wiring

> Connect the journey stops to real problems. Each stop calls an MCP tool,
> the child answers, Claude evaluates, correct = advance, wrong = hint + retry.

---

### PR 4-23 · Journey chat API route
**Branch:** `feat/journey-chat-api`

- [ ] Create `src/app/api/journey/chat/route.ts`
- [ ] On session start (stop 1): call MCP tool for the subject → get `problem`, `hint`, `answer`
  - [ ] Math: `/api/mcp/math-problem` — `{ grade, topic, difficulty }`
  - [ ] Reading: `/api/mcp/reading-quiz` — `{ grade, topic }`
  - [ ] Science: generate a science question via Claude with RAG context (no MCP tool yet)
- [ ] Store `answer` / `correctIndex` in temp Firestore doc (same pattern as existing MCP vault)
- [ ] Send `problem` to Claude (Teacher Agent) → Claude presents it in mascot voice
- [ ] Stream response back to client (SSE)
- [ ] On child reply: Claude evaluates using the vaulted answer → returns `{ correct: boolean, feedback: string }`
- [ ] `correct: true` → trigger stop advance on client; `correct: false` → return hint

---

### PR 4-24 · Journey hint + retry flow
**Branch:** `feat/journey-hint-retry`

- [ ] Max 3 attempts per stop (tracked in `JourneyStop.attempts`)
- [ ] Attempt 1 wrong → mascot gives Hint 1 (from MCP tool's `hint` field)
- [ ] Attempt 2 wrong → mascot gives Hint 2 (Claude generates a simpler rephrasing)
- [ ] Attempt 3 wrong → mascot says "Great try! Let's keep going!" and advances anyway (child never gets stuck)
- [ ] Stars: correct on attempt 1 = 3 stars, attempt 2 = 2 stars, attempt 3 or given pass = 1 star
- [ ] Total stars for journey written to Firestore on `completeJourney()`

---

### PR 4-25 · Journey pre-fetch (reduce lag between stops)
**Branch:** `feat/journey-prefetch`

- [ ] On stop N correct answer (while transition animation plays), pre-fetch stop N+1 problem in background
- [ ] Store pre-fetched problem in `journeyStore` as `nextProblem`
- [ ] On stop N+1 render: use `nextProblem` immediately (no wait) → mascot speaks right away
- [ ] If pre-fetch failed: fall back to fetch on mount (existing behavior)
- [ ] Never pre-fetch the answer to the client — only `problem` and `hint` fields

---

## Sprint 7 — Polish + Deploy

> Fix edge cases, test on mobile, deploy to production.

---

### PR 4-26 · In-Person Mode toggle (parent dashboard)
**Branch:** `feat/in-person-mode`

- [ ] Add `inPersonMode: boolean` to child profile (default: `false`)
- [ ] Parent dashboard: toggle per child — "In-Person Learning Mode"
- [ ] When `inPersonMode: true`:
  - [ ] `BASE_TUTOR_RULES` layer adds: "You may ask the child to show their work, hold up fingers, or perform physical actions. A grown-up will confirm what the child does."
  - [ ] A **"Grown-up Confirm"** button appears in chat below the mascot's message when it asks for a physical action
  - [ ] Parent/teacher taps Confirm → mascot responds as if child answered correctly
- [ ] When `inPersonMode: false` (default): `BASE_TUTOR_RULES` blocks physical demonstration requests

---

### PR 4-27 · Error states + loading skeletons
**Branch:** `feat/journey-error-states`

- [ ] Journey screen: loading skeleton while problem fetches (mascot "thinking" animation)
- [ ] Network error on problem fetch: "Hmm, let me think... [Retry]" button, friendly child message
- [ ] Network error on advance: optimistic UI reverts, shows retry
- [ ] PIN entry: clear error messages (3 failures → "Ask a grown-up for help")
- [ ] Profile switcher: empty state, error state (Firestore read failure)

---

### PR 4-28 · Mobile + accessibility pass
**Branch:** `feat/v3-mobile-pass`

- [ ] Test all new screens at 375px width — no horizontal scroll
- [ ] All journey backgrounds render correctly at phone size
- [ ] Stop progress bar visible and not truncated
- [ ] PIN pad: 48px minimum touch targets on all digit buttons
- [ ] Transitions respect `prefers-reduced-motion`
- [ ] All new interactive elements have focus states (keyboard nav)
- [ ] Run `npx tsc --noEmit` — zero errors

---

### PR 4-29 · End-to-end journey test
**Branch:** `feat/v3-e2e`

Manual test checklist — run before merging to main:
- [ ] Add a second child profile (different name, different PIN)
- [ ] Switch between children on "Who's learning today?" screen
- [ ] Wrong PIN → 3 failures → "Ask a grown-up" message
- [ ] Correct PIN → routes to character select (or subject picker if avatar already set)
- [ ] Start a Math challenge → 5 stops appear → Train theme
- [ ] Answer correctly on attempt 1 → 3 stars, transition animation, next stop
- [ ] Answer wrong twice → hints appear → 3rd wrong → auto-advance
- [ ] Complete all 5 stops → celebration screen → stars written to Firestore
- [ ] "Go Again" → new journey session created
- [ ] "See Progress" → parent dashboard shows both children's data separately
- [ ] In-Person Mode on → "Grown-up Confirm" button appears on physical question
- [ ] In-Person Mode off → mascot never asks for physical demonstration

---

### PR 4-30 · README + CLAUDE.md update + production deploy
**Branch:** `docs/v3-readme`

- [ ] Update `README.md`:
  - [ ] Add multi-child profiles section
  - [ ] Add Challenge/Activity Mode section with journey themes
  - [ ] Update live URL
- [ ] Update `CLAUDE.md`:
  - [ ] Add `ChildProfile` and `JourneySession` types
  - [ ] Add new Firestore paths: `children/{childId}/`, `children/{childId}/journeys/`
  - [ ] Add `useJourneyStore` to store list
  - [ ] Note: `inPersonMode` toggle in child profile
- [ ] Update `.cursorrules` if any new patterns emerged
- [ ] Run `npx tsc --noEmit` — zero errors
- [ ] `vercel --prod` deploy
- [ ] Smoke test production: profile switcher, PIN entry, one full journey

---

## v3 Architecture Notes

### New Firestore paths
```
users/{parentUID}/children/{childId}                    — ChildProfile doc
users/{parentUID}/children/{childId}/learningPath/{subject}
users/{parentUID}/children/{childId}/sessions/{sessionId}
users/{parentUID}/children/{childId}/journeys/{journeyId}
```

### New Zustand stores
- `useJourneyStore` — journey session state, current stop, transition flag

### New API routes
```
POST /api/auth/verify-pin     — PIN check (server-side hash compare)
POST /api/auth/set-pin        — PIN set/update (parent only)
POST /api/journey/start       — create JourneySession
POST /api/journey/advance     — advance to next stop
POST /api/journey/complete    — finalize journey, write stars
GET  /api/journey/active      — get active journey for child
POST /api/journey/chat        — MCP problem + Claude evaluation at each stop
```

### COPPA notes
- PIN is set by parent — child cannot change it
- Display name is parent-chosen label — not child's real name
- All child data under parent UID — no independent child accounts
- `inPersonMode` is a parent setting — child cannot toggle it

