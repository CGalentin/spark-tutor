// Types for API routes — request/response shapes and the shared ApiResult wrapper.
// Every API route handler and service function should use ApiResult<T> as its return type.

import type { GradeBand } from '@/constants/gradeBands';
import type { Message, Subject } from './session';
import type { DifficultyHint, EvaluationResult } from './learningPath';

/** Standard API response wrapper used by all /app/api routes.
 *  Discriminated union makes it easy to check success before accessing data. */
export type ApiResult<T> = { success: true; data: T } | { success: false; error: string };

/** Request body sent to POST /api/chat. */
export interface ChatRequest {
  /** The child's latest message text. */
  message: string;
  sessionId: string;
  characterId: string;
  subject: Subject;
  /** Tutoring grade band for this session. Optional — the chat route defaults to 'K' if omitted. */
  grade?: GradeBand;
  /** Topic this session is teaching. When set, the teacher stays on this topic. */
  currentTopic?: string;
  /** Full conversation history so Claude has context. */
  messages: Message[];
}

/** Successful response from POST /api/chat. */
export interface ChatResponse {
  /** The mascot's reply text (streamed separately, this is the final value). */
  reply: string;
  /** True if Claude's response signals the child reached a correct answer. */
  starEarned: boolean;
}

/** Request body sent to POST /api/rag. */
export interface RagRequest {
  /** The child's question or message — embedded with Gemini to find relevant chunks. */
  query: string;
  /** Subject filter — only chunks with a matching subject are returned. */
  subject: Subject;
}

/** Successful response from POST /api/rag. */
export interface RagResponse {
  /** Top-3 curriculum chunks relevant to the query, as plain text strings. */
  chunks: string[];
}

/** Request body sent to POST /api/session/start. */
export interface SessionStartRequest {
  /** The character type (e.g. 'robot', 'fox') the child selected. */
  characterType: string;
  /** The fictional name the child gave their mascot. */
  characterName: string;
  /** The subject the child chose for this session. */
  subject: Subject;
}

/**
 * Snapshot of the learning path at session start.
 * The child teaches from currentTopic. suggestedNextTopic stays a proposal until the parent approves.
 */
export interface LearningPathSummary {
  subject: Subject;
  currentTopic: string;
  currentGrade: GradeBand;
  suggestedNextTopic: string | null;
  parentApproved: boolean;
  difficultyHint: DifficultyHint;
  topicsCompleted: string[];
}

/** Successful response from POST /api/session/start. */
export interface SessionStartResponse {
  /** The Firestore document ID of the newly created session. */
  sessionId: string;
  /** Topic the child should work on this session (from their learning path). */
  currentTopic: string;
  /** Tutoring grade band for this session (K–3, not RAG chunk metadata). */
  currentGrade: GradeBand;
  /** AI-suggested next topic, if the evaluator has proposed one. Null until then. */
  suggestedNextTopic: string | null;
  /** Full snapshot used to start this session. */
  learningPath: LearningPathSummary;
}

/** Request body sent to POST /api/session/end. */
export interface SessionEndRequest {
  sessionId: string;
  parentUID: string;
  starsEarned: number;
  messageCount: number;
  /** Full conversation history — forwarded to /api/summary for the agentic summary. */
  messages?: Message[];
}

/** Successful response from POST /api/session/end. */
export interface SessionEndResponse {
  sessionId: string;
}

/** Grade levels supported by the MCP math problem generator. */
export type MathGrade = 'K' | '1';

/** Difficulty levels for generated math problems. */
export type MathDifficulty = 'easy' | 'medium';

/** Request body sent to POST /api/mcp/math-problem. */
export interface MathProblemRequest {
  /** Kindergarten ('K') or Grade 1 ('1'). */
  grade: MathGrade;
  /** The math topic — e.g. "counting", "addition", "shapes". */
  topic: string;
  difficulty: MathDifficulty;
}

/** Successful response from POST /api/mcp/math-problem.
 *  The answer is intentionally omitted — it is never returned to the client. */
export interface MathProblemResponse {
  /** The math problem text shown to the child (via Claude). */
  problem: string;
  /** A hint Claude can use to guide the child toward the answer. */
  hint: string;
}

/** One reading-quiz question sent to the browser. The correct choice is not included. */
export interface QuizQuestion {
  /** The comprehension question, in words a child can read with help. */
  question: string;
  /** Exactly three answer choices. Order matches the stored correct index. */
  options: string[];
  /** A nudge that does not say which choice is correct. */
  hint: string;
}

/** Request body sent to POST /api/mcp/reading-quiz. */
export interface ReadingQuizRequest {
  /** Session this quiz belongs to. The route checks it is owned by the signed-in parent. */
  sessionId: string;
  /** Tutoring grade (K–3 from @/constants). Not the RAG chunk grade. */
  grade: GradeBand;
  /** Reading topic the passage should be about. */
  topic: string;
}

/** Successful response from POST /api/mcp/reading-quiz.
 *  Correct option numbers stay in Firestore and are not part of this type. */
export interface ReadingQuizResponse {
  /** Short age-appropriate passage the questions are about. */
  passage: string;
  /** Three comprehension questions. Each has three choices and a hint. */
  questions: QuizQuestion[];
}

/** Request body sent to POST /api/mcp/reading-quiz/verify. */
export interface ReadingQuizVerifyRequest {
  /** Session whose server-only quiz note should be checked. */
  sessionId: string;
  /** Which question the child is answering. 0, 1, or 2. */
  questionIndex: number;
  /** Which choice the child picked. 0, 1, or 2. */
  selectedOption: number;
}

/** Right answer. Praise only — the correct choice number is not included. */
export interface ReadingQuizCorrectResponse {
  correct: true;
  /** Warm praise a mascot can say. It does not name the choice number. */
  feedback: string;
}

/** Wrong answer. A hint only — the correct choice number is not included. */
export interface ReadingQuizWrongResponse {
  correct: false;
  /** Nudge toward another try. It does not say which choice is right. */
  hint: string;
}

/** Successful response from POST /api/mcp/reading-quiz/verify. */
export type ReadingQuizVerifyResponse = ReadingQuizCorrectResponse | ReadingQuizWrongResponse;

/** One spelling word sent to the browser. The spelled word is not included. */
export interface SpellingWord {
  /** A description of the word that does not contain the spelling. */
  clue: string;
  /** How many letters are in the word. This number is not the spelling. */
  letterCount: number;
  /** A nudge that does not contain the spelling. */
  hint: string;
}

/** Request body sent to POST /api/mcp/spelling. */
export interface SpellingRequest {
  /** Session this list belongs to. The route checks it is owned by the signed-in parent. */
  sessionId: string;
  /** Tutoring grade (K–3 from @/constants). Not the RAG chunk grade. */
  grade: GradeBand;
  /** Topic the words should be about. */
  topic: string;
  /** How many words to write. Must be 3, 4, or 5. */
  count: number;
}

/** Successful response from POST /api/mcp/spelling.
 *  The spelled words stay in Firestore and are not part of this type. */
export interface SpellingResponse {
  /** Clues, letter counts, and hints. The spellings themselves are omitted. */
  words: SpellingWord[];
}

/** Request body sent to POST /api/mcp/spelling/verify. */
export interface SpellingVerifyRequest {
  /** Session whose server-only spelling note should be checked. */
  sessionId: string;
  /** Which word the child is trying. Starts at 0. */
  wordIndex: number;
  /** The child's spelling, before trim and capital-letter folding. */
  attempt: string;
}

/** Successful response from POST /api/mcp/spelling/verify.
 *  Praise or a hint only. The spelled word is not included. */
export interface SpellingVerifyResponse {
  correct: boolean;
  /** Warm praise when right, or a hint when wrong. It does not contain the spelling. */
  feedback: string;
}

/** Request body sent to POST /api/summary. */
export interface SummaryRequest {
  sessionId: string;
  parentUID: string;
  messages: Message[];
}

/** Successful response from POST /api/summary. */
export interface SummaryResponse {
  topicsCovered: string[];
  areasForPractice: string[];
  encouragementNote: string;
}

/** Request body sent to POST /api/evaluate. Parent-only — never shown in child chat. */
export interface EvaluateRequest {
  sessionId: string;
  /** Conversation block for this topic (child + mascot messages). */
  messages: Message[];
  /** Topic being scored (from the learning path). */
  topic: string;
  /** Tutoring grade band (K–3 from @/constants — not RAG chunk grades). */
  grade: GradeBand;
  subject: Subject;
}

/** Successful response from POST /api/evaluate. */
export interface EvaluateResponse {
  evaluated: true;
  result: EvaluationResult;
}

/** Request body sent to POST /api/learning-path/approve. Parent dashboard only. */
export interface ApproveTopicRequest {
  subject: Subject;
  /** Topic the parent is moving the child onto. */
  approvedTopic: string;
}

/** Successful response from POST /api/learning-path/approve. */
export interface ApproveTopicResponse {
  approved: true;
  /** The topic that is now current on the learning path. */
  newTopic: string;
  /** True when the approved topic belongs to a different grade than currentGrade. */
  gradeChanged: boolean;
  /** The new tutoring grade when gradeChanged is true. */
  newGrade?: GradeBand;
}

/** Request body sent to POST /api/learning-path/reject. Parent dashboard only. */
export interface RejectTopicRequest {
  /** Subject whose suggestion the parent is declining. */
  subject: Subject;
}

/** Successful response from POST /api/learning-path/reject. */
export interface RejectTopicResponse {
  rejected: true;
}

/** Request body sent to POST /api/settings/voice. Parent dashboard only. */
export interface VoiceSettingsRequest {
  /** True when the parent is turning voice mode on. */
  voiceEnabled: boolean;
  /**
   * ISO timestamp from when the COPPA disclosure modal was confirmed.
   * Required when voiceEnabled is true — proves the modal was shown.
   */
  consentTimestamp?: string;
}

/** Successful response from POST /api/settings/voice. */
export interface VoiceSettingsResponse {
  voiceEnabled: boolean;
}

/** Request body sent to POST /api/tts. Character voice ID is looked up server-side. */
export interface TtsRequest {
  /** Mascot reply text to speak — sanitized and capped at 500 characters on the server. */
  text: string;
  /** Spark Squad character id — used to look up elevenlabsVoiceId from constants. */
  characterId: string;
}
