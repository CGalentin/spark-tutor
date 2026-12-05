// DashboardNavButton — shared exit to the parent dashboard from non-dashboard pages.
// Used in the child layout and anywhere else that needs a grown-up path home.

'use client';

import { useRouter } from 'next/navigation';

interface DashboardNavButtonProps {
  /** Visual weight — child pages use a larger touch target. */
  variant?: 'child' | 'parent';
}

/** Navigates to /dashboard. Not meant to render on the dashboard itself. */
export function DashboardNavButton({ variant = 'child' }: DashboardNavButtonProps) {
  const router = useRouter();

  if (variant === 'parent') {
    return (
      <button
        type="button"
        onClick={() => router.push('/dashboard')}
        className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-800"
      >
        Dashboard
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => router.push('/dashboard')}
      className="min-h-[44px] rounded-2xl bg-white/90 px-4 py-2 text-base font-bold text-slate-600 shadow-sm ring-1 ring-slate-200 transition-all hover:bg-white hover:text-slate-800 active:scale-95"
    >
      Dashboard
    </button>
  );
}
