// Shared layout for child-facing routes (/character-select, /chat).
// Adds a Dashboard exit on every child page — the dashboard itself is under (parent).

'use client';

import { DashboardNavButton } from '@/components/shared/DashboardNavButton';

interface ChildLayoutProps {
  children: React.ReactNode;
}

/** Child shell: dashboard shortcut in the top bar + full-height content area. */
export default function ChildLayout({ children }: ChildLayoutProps) {
  return (
    <div className="flex h-dvh flex-col">
      <nav className="flex shrink-0 items-center justify-end border-b border-slate-100 bg-white/90 px-3 py-2 backdrop-blur-sm">
        <DashboardNavButton variant="child" />
      </nav>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
