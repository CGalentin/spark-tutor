// Shared layout for child-facing routes (/character-select, /chat).
// Adds a Dashboard exit on every child page — the dashboard itself is under (parent).
// Also loads voice opt-in from Firestore so chat TTS works after refresh / deep link.

'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getVoiceSettings } from '@/lib/firebase/firestore';
import { useChildStore } from '@/store/useChildStore';
import { DashboardNavButton } from '@/components/shared/DashboardNavButton';

interface ChildLayoutProps {
  children: React.ReactNode;
}

/** Child shell: dashboard shortcut, voice flag hydrate, full-height content. */
export default function ChildLayout({ children }: ChildLayoutProps) {
  const { parentUID } = useAuth();
  const setVoiceEnabled = useChildStore((s) => s.setVoiceEnabled);

  // Same source of truth as the dashboard — do not rely on in-memory flag alone.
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
        if (!cancelled) {
          setVoiceEnabled(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [parentUID, setVoiceEnabled]);

  return (
    <div className="flex h-dvh flex-col">
      <nav className="flex shrink-0 items-center justify-end border-b border-slate-100 bg-white/90 px-3 py-2 backdrop-blur-sm">
        <DashboardNavButton variant="child" />
      </nav>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
