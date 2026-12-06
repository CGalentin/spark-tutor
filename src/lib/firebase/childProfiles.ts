// Firestore helpers for multi-child profiles under one parent UID (v3).
// Path: users/{parentUID}/children/{childId}
// COPPA: displayName is a parent-chosen label — never a real child name.
// pinHash may be stored on the doc but must only be set after server-side hashing (later PRs).

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  type DocumentData,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import { isGradeBand } from '@/constants/gradeBands';
import type { ApiResult, ChildProfile } from '@/types';

/** Collection: users/{parentUID}/children */
function childrenCollection(parentUID: string) {
  return collection(db, 'users', parentUID, 'children');
}

/** Document: users/{parentUID}/children/{childId} */
function childDoc(parentUID: string, childId: string) {
  return doc(db, 'users', parentUID, 'children', childId);
}

/** Plain-English error text for failed Firestore calls. */
function toErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return 'Something went wrong with child profiles. Please try again.';
}

/**
 * Maps a Firestore document into ChildProfile.
 * Returns null when required fields are missing or the wrong shape.
 */
function readChildProfile(childId: string, data: DocumentData): ChildProfile | null {
  const displayName = data['displayName'];
  const pinHash = data['pinHash'];
  const avatarId = data['avatarId'];
  const avatarName = data['avatarName'];
  const currentGrade = data['currentGrade'];
  const createdAt = data['createdAt'];
  const lastActiveAt = data['lastActiveAt'];

  if (typeof displayName !== 'string' || displayName.trim().length === 0) {
    return null;
  }
  if (typeof pinHash !== 'string' || pinHash.length === 0) {
    return null;
  }
  if (typeof avatarId !== 'string' || avatarId.trim().length === 0) {
    return null;
  }
  if (typeof avatarName !== 'string') {
    return null;
  }
  if (!isGradeBand(currentGrade)) {
    return null;
  }
  if (createdAt === null || createdAt === undefined) {
    return null;
  }
  if (lastActiveAt === null || lastActiveAt === undefined) {
    return null;
  }

  return {
    childId,
    displayName: displayName.trim(),
    pinHash,
    avatarId: avatarId.trim(),
    avatarName,
    currentGrade,
    createdAt: createdAt as Timestamp,
    lastActiveAt: lastActiveAt as Timestamp,
  };
}

/**
 * Writes a new child profile document.
 * Uses profile.childId as the document id (caller supplies the UUID).
 */
export async function createChildProfile(
  parentUID: string,
  profile: ChildProfile,
): Promise<ApiResult<ChildProfile>> {
  try {
    if (parentUID.trim().length === 0) {
      return { success: false, error: 'Parent id is required.' };
    }
    if (profile.childId.trim().length === 0) {
      return { success: false, error: 'Child id is required.' };
    }

    await setDoc(childDoc(parentUID, profile.childId), {
      displayName: profile.displayName,
      pinHash: profile.pinHash,
      avatarId: profile.avatarId,
      avatarName: profile.avatarName,
      currentGrade: profile.currentGrade,
      createdAt: profile.createdAt,
      lastActiveAt: profile.lastActiveAt,
    });

    return { success: true, data: profile };
  } catch (error) {
    return { success: false, error: toErrorMessage(error) };
  }
}

/** Fetches every child profile for a parent. Skips malformed documents. */
export async function getChildProfiles(parentUID: string): Promise<ApiResult<ChildProfile[]>> {
  try {
    if (parentUID.trim().length === 0) {
      return { success: false, error: 'Parent id is required.' };
    }

    const snapshot = await getDocs(childrenCollection(parentUID));
    const profiles: ChildProfile[] = [];

    for (const childSnap of snapshot.docs) {
      const parsed = readChildProfile(childSnap.id, childSnap.data());
      if (parsed !== null) {
        profiles.push(parsed);
      }
    }

    return { success: true, data: profiles };
  } catch (error) {
    return { success: false, error: toErrorMessage(error) };
  }
}

/** Fetches one child profile. Fails when the document is missing or invalid. */
export async function getChildProfile(
  parentUID: string,
  childId: string,
): Promise<ApiResult<ChildProfile>> {
  try {
    if (parentUID.trim().length === 0 || childId.trim().length === 0) {
      return { success: false, error: 'Parent id and child id are required.' };
    }

    const childSnap = await getDoc(childDoc(parentUID, childId));
    if (!childSnap.exists()) {
      return { success: false, error: 'That learner profile was not found.' };
    }

    const parsed = readChildProfile(childSnap.id, childSnap.data());
    if (parsed === null) {
      return { success: false, error: 'That learner profile is incomplete or invalid.' };
    }

    return { success: true, data: parsed };
  } catch (error) {
    return { success: false, error: toErrorMessage(error) };
  }
}

/**
 * Merges a partial update onto an existing child profile.
 * childId cannot be changed through this helper.
 */
export async function updateChildProfile(
  parentUID: string,
  childId: string,
  updates: Partial<Omit<ChildProfile, 'childId'>>,
): Promise<ApiResult<ChildProfile>> {
  try {
    if (parentUID.trim().length === 0 || childId.trim().length === 0) {
      return { success: false, error: 'Parent id and child id are required.' };
    }

    const existing = await getChildProfile(parentUID, childId);
    if (!existing.success) {
      return existing;
    }

    const nextProfile: ChildProfile = {
      ...existing.data,
      ...updates,
      childId: existing.data.childId,
    };

    await setDoc(
      childDoc(parentUID, childId),
      {
        displayName: nextProfile.displayName,
        pinHash: nextProfile.pinHash,
        avatarId: nextProfile.avatarId,
        avatarName: nextProfile.avatarName,
        currentGrade: nextProfile.currentGrade,
        createdAt: nextProfile.createdAt,
        lastActiveAt: nextProfile.lastActiveAt,
      },
      { merge: true },
    );

    return { success: true, data: nextProfile };
  } catch (error) {
    return { success: false, error: toErrorMessage(error) };
  }
}

/**
 * Deletes a child profile document.
 * Callers must confirm in the UI before invoking this.
 */
export async function deleteChildProfile(
  parentUID: string,
  childId: string,
): Promise<ApiResult<{ deleted: true }>> {
  try {
    if (parentUID.trim().length === 0 || childId.trim().length === 0) {
      return { success: false, error: 'Parent id and child id are required.' };
    }

    await deleteDoc(childDoc(parentUID, childId));
    return { success: true, data: { deleted: true } };
  } catch (error) {
    return { success: false, error: toErrorMessage(error) };
  }
}
