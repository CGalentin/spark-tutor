// Firestore helper functions for reading and writing session data.
// All Firestore access goes through these helpers — never write to Firestore directly from components.

import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  getDocs,
  type DocumentData,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './config';
import { isGradeBand } from '@/constants/gradeBands';
import {
  DEFAULT_SPEECH_RATE,
  type DifficultyHint,
  type EvaluationResult,
  type LearningPath,
  type Session,
  type Subject,
  type VoiceSettings,
} from '@/types';

/** Reads evaluator scores saved on a session. Skips any entry that is not a real score. */
function readEvaluations(value: unknown): EvaluationResult[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const evaluations: EvaluationResult[] = [];

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      continue;
    }

    const record = entry as Record<string, unknown>;
    const topic = record['topic'];
    const score = record['score'];

    if (typeof topic !== 'string' || topic.length === 0) {
      continue;
    }

    if (typeof score !== 'number' || !Number.isFinite(score)) {
      continue;
    }

    const confidence = record['confidence'];
    const safeConfidence =
      confidence === 'low' || confidence === 'medium' || confidence === 'high' ? confidence : 'low';

    const suggestedNext = record['suggestedNext'];

    evaluations.push({
      topic,
      score,
      mastered: record['mastered'] === true,
      confidence: safeConfidence,
      suggestedNext: typeof suggestedNext === 'string' ? suggestedNext : null,
      reasoning: typeof record['reasoning'] === 'string' ? record['reasoning'] : '',
    });
  }

  return evaluations;
}

/** Keeps only a real difficulty hint. Older sessions omit the field. */
function readDifficultyHint(value: unknown): DifficultyHint | undefined {
  if (value === 'easier' || value === 'normal' || value === 'harder') {
    return value;
  }

  return undefined;
}

/** Fetches a single session document for a given parent and session ID. */
export async function getSession(
  parentUID: string,
  sessionId: string,
): Promise<DocumentData | null> {
  try {
    const sessionRef = doc(db, 'users', parentUID, 'sessions', sessionId);
    const sessionSnap = await getDoc(sessionRef);

    if (!sessionSnap.exists()) {
      return null;
    }

    return { id: sessionSnap.id, ...sessionSnap.data() };
  } catch (error) {
    throw error;
  }
}

/** Fetches all sessions for a parent, ordered by start time descending (most recent first). */
export async function getSessions(parentUID: string): Promise<DocumentData[]> {
  try {
    const sessionsRef = collection(db, 'users', parentUID, 'sessions');
    const sessionsQuery = query(sessionsRef, orderBy('startedAt', 'desc'));
    const querySnap = await getDocs(sessionsQuery);

    return querySnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
  } catch (error) {
    throw error;
  }
}

/**
 * Subscribes to a parent's session list using onSnapshot — calls the callback
 * whenever a session is added or updated (e.g., summary becomes available).
 * Returns the unsubscribe function — call it in useEffect cleanup.
 */
export function subscribeToSessions(
  parentUID: string,
  onData: (sessions: Session[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const sessionsRef = collection(db, 'users', parentUID, 'sessions');
  const sessionsQuery = query(sessionsRef, orderBy('startedAt', 'desc'));

  return onSnapshot(
    sessionsQuery,
    (snap) => {
      const sessions = snap.docs.map((docSnap) => {
        const data = docSnap.data() as DocumentData;
        return {
          id: docSnap.id,
          parentUID: data['parentUID'] as string,
          characterType: (data['characterType'] as string | undefined) ?? '',
          characterName: (data['characterName'] as string | undefined) ?? '',
          subject: data['subject'] as Session['subject'],
          startedAt:
            (data['startedAt'] as { toDate: () => Date } | undefined)?.toDate() ?? new Date(),
          endedAt: (data['endedAt'] as { toDate: () => Date } | undefined)?.toDate(),
          messageCount: (data['messageCount'] as number | undefined) ?? 0,
          starsEarned: (data['starsEarned'] as number | undefined) ?? 0,
          currentTopic: typeof data['currentTopic'] === 'string' ? data['currentTopic'] : undefined,
          currentGrade: isGradeBand(data['currentGrade']) ? data['currentGrade'] : undefined,
          difficultyHint: readDifficultyHint(data['difficultyHint']),
          evaluations: readEvaluations(data['evaluations']),
          summary: data['summary']
            ? {
                topicsCovered: (data['summary']['topicsCovered'] as string[]) ?? [],
                areasForPractice: (data['summary']['areasForPractice'] as string[]) ?? [],
                encouragementNote: (data['summary']['encouragementNote'] as string) ?? '',
                generatedAt:
                  (
                    data['summary']['generatedAt'] as { toDate: () => Date } | undefined
                  )?.toDate() ?? new Date(),
              }
            : undefined,
        } satisfies Session;
      });

      onData(sessions);
    },
    (error) => onError(error),
  );
}

/**
 * Subscribes to one subject's learning path for the parent dashboard.
 * Uses the client SDK (onSnapshot) so the UI updates when the evaluator writes a new score.
 * Returns the unsubscribe function — call it in useEffect cleanup.
 */
export function subscribeToLearningPath(
  parentUID: string,
  subject: Subject,
  onData: (path: LearningPath | null) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const pathRef = doc(db, 'users', parentUID, 'learningPath', subject);

  return onSnapshot(
    pathRef,
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }

      onData(snap.data() as LearningPath);
    },
    (error) => onError(error),
  );
}

/** Keeps speechRate inside the allowed 0.8–1.2 range; falls back to the default. */
function readSpeechRate(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_SPEECH_RATE;
  }

  if (value < 0.8 || value > 1.2) {
    return DEFAULT_SPEECH_RATE;
  }

  return value;
}

/** Reads consent time from Firestore. Missing or invalid values become null. */
function readVoiceConsentAt(value: unknown): Timestamp | null {
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate: unknown }).toDate === 'function'
  ) {
    return value as Timestamp;
  }

  return null;
}

/**
 * Fetches the parent's voice settings document.
 * Path: users/{parentUID}/settings/voice
 * Returns null when the document does not exist yet (voice stays off).
 */
export async function getVoiceSettings(parentUID: string): Promise<VoiceSettings | null> {
  try {
    const settingsRef = doc(db, 'users', parentUID, 'settings', 'voice');
    const settingsSnap = await getDoc(settingsRef);

    if (!settingsSnap.exists()) {
      return null;
    }

    const data = settingsSnap.data() as DocumentData;

    return {
      voiceEnabled: data['voiceEnabled'] === true,
      voiceConsentAt: readVoiceConsentAt(data['voiceConsentAt']),
      speechRate: readSpeechRate(data['speechRate']),
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Creates or merges fields on the parent's voice settings document.
 * Path: users/{parentUID}/settings/voice
 * Partial updates leave other fields unchanged (setDoc merge).
 */
export async function updateVoiceSettings(
  parentUID: string,
  settings: Partial<VoiceSettings>,
): Promise<void> {
  try {
    const settingsRef = doc(db, 'users', parentUID, 'settings', 'voice');
    await setDoc(settingsRef, settings, { merge: true });
  } catch (error) {
    throw error;
  }
}
