// Types for multi-child profiles under one parent UID (v3).
// Firestore path (PR 4-02): users/{parentUID}/children/{childId}
// COPPA: displayName is a parent-chosen label — never the child's real name.
// pinHash is a bcrypt digest only — never store or expose a raw PIN.

import type { Timestamp } from 'firebase/firestore';
import type { GradeBand } from '@/constants/gradeBands';

/**
 * One learner profile owned by a parent account.
 * Stored at users/{parentUID}/children/{childId}.
 */
export interface ChildProfile {
  /** Auto-generated UUID for this child document. */
  childId: string;
  /** Parent-chosen label — not a real child name (COPPA). */
  displayName: string;
  /** bcrypt hash of the 4-digit PIN — never the raw PIN. */
  pinHash: string;
  /** Spark Squad character id (e.g. 'blip', 'stella'). */
  avatarId: string;
  /** Fictional name the child gave the mascot. */
  avatarName: string;
  /** Tutoring grade band — 'K' | '1' | '2' | '3' (not RAG 'K-1'). */
  currentGrade: GradeBand;
  createdAt: Timestamp;
  lastActiveAt: Timestamp;
}

/**
 * Slim active-child slice for Zustand while a learner is signed in via PIN.
 * Omits pinHash so the hash never lives in client session state.
 */
export interface ChildSessionContext {
  childId: string;
  displayName: string;
  avatarId: string;
  avatarName: string;
  currentGrade: GradeBand;
}
