// Looks up which tutoring grade owns a topic string in TOPIC_MAP.
// Used when a parent approves a next topic so the learning path can
// promote currentGrade only when the approved topic belongs to a different grade.

import type { GradeBand } from '@/constants/gradeBands';
import { TOPIC_MAP, type TopicSubject } from '@/constants/topicMap';

/** Tutoring grades in curriculum order — same keys as TOPIC_MAP grade rows. */
const GRADES: GradeBand[] = ['K', '1', '2', '3'];

/**
 * Returns the grade that lists this topic for the subject, or null if not found.
 * A null result means "do not change currentGrade" (safe fallback).
 */
export function getTopicGrade(subject: TopicSubject, topic: string): GradeBand | null {
  const byGrade = TOPIC_MAP[subject];

  for (const grade of GRADES) {
    if (byGrade[grade].includes(topic)) {
      return grade;
    }
  }

  return null;
}
