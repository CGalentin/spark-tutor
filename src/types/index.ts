// Central re-export for all shared TypeScript types.
// Import from '@/types' anywhere in the app instead of reaching into individual files.

export type { CharacterConfig, CharacterVoice } from './character';

export type { ChildProfile, ChildSessionContext } from './child';

export type {
  Subject,
  MessageRole,
  Message,
  SessionSummary,
  Session,
  VoiceSettings,
} from './session';
export { DEFAULT_SPEECH_RATE } from './session';

export type {
  ApiResult,
  ChatRequest,
  ChatResponse,
  RagRequest,
  RagResponse,
  MathGrade,
  MathDifficulty,
  MathProblemRequest,
  MathProblemResponse,
  QuizQuestion,
  ReadingQuizRequest,
  ReadingQuizResponse,
  ReadingQuizVerifyRequest,
  ReadingQuizCorrectResponse,
  ReadingQuizWrongResponse,
  ReadingQuizVerifyResponse,
  SpellingWord,
  SpellingRequest,
  SpellingResponse,
  SpellingVerifyRequest,
  SpellingVerifyResponse,
  SessionStartRequest,
  SessionStartResponse,
  LearningPathSummary,
  SessionEndRequest,
  SessionEndResponse,
  SummaryRequest,
  SummaryResponse,
  EvaluateRequest,
  EvaluateResponse,
  ApproveTopicRequest,
  ApproveTopicResponse,
  RejectTopicRequest,
  RejectTopicResponse,
  VoiceSettingsRequest,
  VoiceSettingsResponse,
  TtsRequest,
} from './api';

export type { CurriculumChunk, RankedChunk, GradeBand } from './rag';

export { MASTERED_SCORE } from './learningPath';
export type {
  TopicMastery,
  LearningPath,
  EvaluationResult,
  EvaluationConfidence,
  DifficultyHint,
  LearningPathContext,
} from './learningPath';
