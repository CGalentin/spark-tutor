// Read-only grade + subject label for the child chat screen.
// Shows what the child is learning right now — not a picker.

'use client';

import { GRADE_BAND_CONFIGS } from '@/constants/gradeBands';
import { SUBJECT_LABELS } from '@/constants/subjects';
import { useSessionStore } from '@/store/useSessionStore';

/**
 * Soft label under the mascot: "Math · Kindergarten".
 * Hidden until a subject is chosen for the session.
 */
export function GradeSubjectBadge() {
  const subject = useSessionStore((s) => s.subject);
  const currentGrade = useSessionStore((s) => s.currentGrade);

  if (subject === null) return null;

  const subjectLabel = SUBJECT_LABELS[subject];
  const gradeLabel = GRADE_BAND_CONFIGS[currentGrade].label;
  const label = `${subjectLabel} · ${gradeLabel}`;

  return (
    <p className="px-4 pb-2 text-center text-lg text-slate-500" aria-label={`Learning ${label}`}>
      {label}
    </p>
  );
}
