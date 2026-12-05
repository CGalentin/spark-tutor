// Parent dashboard — topic suggestion, live session, session history, learning path, voice.
// Auth protection is handled by the parent layout.
// Uses onSnapshot via useSessionHistory so the summary appears as soon as Claude generates it.
// Also loads voice settings into useChildStore so later child UI can hide the mic until opted in.

'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useSessionHistory } from '@/hooks/useSessionHistory';
import { getVoiceSettings } from '@/lib/firebase/firestore';
import { useChildStore } from '@/store/useChildStore';
import { DashboardHeader } from '@/components/parent/DashboardHeader';
import { LearningPathHistory } from '@/components/parent/LearningPathHistory';
import { LiveSessionPanel } from '@/components/parent/LiveSessionPanel';
import { SessionSummaryCard } from '@/components/parent/SessionSummaryCard';
import { TopicSuggestionCard } from '@/components/parent/TopicSuggestionCard';
import { VoiceSettingsCard } from '@/components/parent/VoiceSettingsCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

/** Parent dashboard — live session history with agentic AI summaries. */
export default function DashboardPage() {
  const { parentEmail, parentUID } = useAuth();
  const { sessions, isLoading, error } = useSessionHistory();
  const setVoiceEnabled = useChildStore((s) => s.setVoiceEnabled);

  // Load voice prefs once the parent is known. Missing doc → stay false (off by default).
  useEffect(() => {
    if (parentUID === null) {
      setVoiceEnabled(false);
      return;
    }

    let cancelled = false;

    void getVoiceSettings(parentUID)
      .then((settings) => {
        if (cancelled) return;
        setVoiceEnabled(settings?.voiceEnabled === true);
      })
      .catch(() => {
        // Fail closed: keep voice off if Firestore cannot be read.
        if (!cancelled) {
          setVoiceEnabled(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [parentUID, setVoiceEnabled]);

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome banner with start-session CTA */}
      <DashboardHeader parentEmail={parentEmail} />

      {/* Approve or keep the current topic before the live session card */}
      <TopicSuggestionCard subject="math" sessions={sessions} sessionsLoading={isLoading} />
      <TopicSuggestionCard subject="reading" sessions={sessions} sessionsLoading={isLoading} />

      {/* Open session and live mastery ring */}
      <LiveSessionPanel />

      {/* Session history */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
          <CardDescription>
            Each session your child completes appears here with an AI-generated summary.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {isLoading && (
            <p className="py-8 text-center text-sm text-slate-400">Loading sessions…</p>
          )}

          {error !== null && <p className="py-8 text-center text-sm text-red-500">{error}</p>}

          {!isLoading && error === null && sessions.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-400">
              No sessions yet — start a tutoring session to see summaries here!
            </p>
          )}

          {!isLoading && sessions.length > 0 && (
            <div className="flex flex-col gap-4">
              {sessions.map((session) => (
                <SessionSummaryCard key={session.id} session={session} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mastered topics and the topic still in progress */}
      <LearningPathHistory />

      {/* Voice opt-in — COPPA disclosure before enabling */}
      <VoiceSettingsCard />
    </div>
  );
}
