// Types for tutoring sessions, messages, and session summaries.
// All session data is stored under the parent UID in Firestore (COPPA compliance).

import type { Timestamp } from 'firebase/firestore';
import type { GradeBand } from '@/constants/gradeBands';
import type { DifficultyHint, EvaluationResult } from './learningPath';

/**
 * Subjects Spark Tutor can tag on sessions and RAG chunks.
 * Science is in the type for RAG ingest; the child subject button comes in a later PR.
 */
export type Subject = 'math' | 'reading' | 'science';

/**
 * Parent voice preferences for Web Speech input and ElevenLabs TTS.
 * Lives at: users/{parentUID}/settings/voice
 * Off by default — parent must opt in (COPPA disclosure comes in a later PR).
 */
export interface VoiceSettings {
  voiceEnabled: boolean;
  /** When the parent confirmed the COPPA disclosure. Null while voice is off. */
  voiceConsentAt: Timestamp | null;
  /** Playback speed for mascot speech. Allowed range 0.8–1.2; default 1.0. */
  speechRate: number;
}

/** Default speech rate when the voice settings document omits or has an invalid value. */
export const DEFAULT_SPEECH_RATE = 1.0;

/** Who sent a message — the child or the mascot. */
export type MessageRole = 'child' | 'mascot';

/** A single message in a tutoring conversation. */
export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

/** The AI-generated summary saved after a session ends. */
export interface SessionSummary {
  topicsCovered: string[];
  areasForPractice: string[];
  encouragementNote: string;
  generatedAt: Date;
}

/** A full tutoring session document as stored in Firestore.
 *  Lives at: users/{parentUID}/sessions/{sessionId} */
export interface Session {
  id: string;
  parentUID: string;
  /** The character type selected (e.g. 'robot', 'fox') — never the child's real name. */
  characterType: string;
  /** The fictional name the child gave their mascot — never a real child name. */
  characterName: string;
  subject: Subject;
  startedAt: Date;
  /** Only present after the session has ended. */
  endedAt?: Date;
  messageCount: number;
  starsEarned: number;
  /** Topic this session started on. Absent on sessions created before PR 2-18. */
  currentTopic?: string;
  /** Tutoring grade (K–3). Absent on older session documents. */
  currentGrade?: GradeBand;
  /** Difficulty snapshot from session start. Absent on older session documents. */
  difficultyHint?: DifficultyHint;
  /** Evaluator scores for this session, oldest first. Empty until the first topic block is scored. */
  evaluations?: EvaluationResult[];
  /** Only present after the agentic summary has been generated. */
  summary?: SessionSummary;
}
