// Child-facing chat input — large text field and send button for the tutoring session.
// K-1 design: 18px+ text, 48px min touch targets, clear disabled state while mascot is responding.
// Optional MicrophoneButton (left of Send) appears only when parent voice mode is on.

'use client';

import { useCallback, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';
import { MicrophoneButton } from '@/components/child/MicrophoneButton';

interface ChatInputProps {
  /** Called when the child submits a message. Receives the trimmed text. */
  onSend: (text: string) => void;
  /** When true, input and send button are disabled (mascot is responding). */
  disabled: boolean;
}

/** Large text input with optional mic + Send button for the child chat screen. */
export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');

  const canSend = value.trim().length > 0 && !disabled;

  function handleSend() {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    // Allow sending with Enter key (not Shift+Enter) for tablet convenience
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  /** Spoken words fill the input then submit on the same path as typing. */
  const handleVoiceTranscript = useCallback(
    (transcript: string) => {
      const trimmed = transcript.trim();
      if (trimmed.length === 0 || disabled) return;

      setValue(trimmed);
      onSend(trimmed);
      setValue('');
    },
    [disabled, onSend],
  );

  return (
    <div className="flex items-center gap-3 border-t border-slate-200 bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="Say something..."
        className={cn(
          'min-h-[48px] min-w-0 flex-1 rounded-2xl border-2 border-slate-200 bg-slate-50',
          'px-4 py-3 text-lg text-slate-800 placeholder:text-slate-400',
          'focus:border-violet-400 focus:outline-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
        )}
        aria-label="Type your message"
      />

      {/* Renders null when voice is off or Web Speech is unsupported */}
      <MicrophoneButton onTranscript={handleVoiceTranscript} disabled={disabled} />

      <button
        type="button"
        onClick={handleSend}
        disabled={!canSend}
        className={cn(
          'flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-2xl',
          'bg-violet-500 text-2xl text-white transition-all',
          'hover:bg-violet-400 active:scale-95',
          'disabled:cursor-not-allowed disabled:opacity-40',
        )}
        aria-label="Send message"
      >
        🚀
      </button>
    </div>
  );
}
