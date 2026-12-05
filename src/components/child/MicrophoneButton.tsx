// Microphone button for child chat — appears only when the parent has opted into voice mode.
// Uses useSpeechInput (Web Speech API). Audio stays in the browser; Spark Tutor does not store it.

'use client';

import { useCallback, useState } from 'react';
import { cn } from '@/lib/utils';
import { getCharacterById } from '@/constants/characters';
import { useSpeechInput } from '@/hooks/useSpeechInput';
import { useChildStore } from '@/store/useChildStore';

interface MicrophoneButtonProps {
  /** Called with the final spoken text so ChatInput can fill and auto-submit. */
  onTranscript: (text: string) => void;
  /** When true, tapping the mic does nothing (mascot is responding). */
  disabled?: boolean;
}

/** Simple mic glyph so we do not depend on an icon library in child UI. */
function MicIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}

/** Circular mic control with idle / listening / processing states. */
export function MicrophoneButton({ onTranscript, disabled = false }: MicrophoneButtonProps) {
  const voiceEnabled = useChildStore((s) => s.voiceEnabled);
  const selectedCharacterId = useChildStore((s) => s.selectedCharacterId);
  const [isProcessing, setIsProcessing] = useState(false);

  const character =
    selectedCharacterId !== null ? getCharacterById(selectedCharacterId) : undefined;
  const accentBg = character?.colors.primary ?? 'bg-violet-500';

  const handleTranscript = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (trimmed.length === 0) return;

      // Brief processing state while we hand the words to the chat input
      setIsProcessing(true);
      onTranscript(trimmed);
      setIsProcessing(false);
    },
    [onTranscript],
  );

  const { isListening, startListening, isSupported } = useSpeechInput({
    onTranscript: handleTranscript,
  });

  // Voice off or unsupported browser → render nothing (no child-facing error)
  if (!voiceEnabled || !isSupported) {
    return null;
  }

  const showListening = isListening && !isProcessing;
  const showProcessing = isProcessing;

  function handleTap() {
    if (disabled || isListening || isProcessing) return;
    startListening();
  }

  return (
    <div className="relative shrink-0">
      {/* Label floats above the button so the input row height stays stable */}
      {showListening && (
        <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-red-600">
          Listening...
        </span>
      )}

      <button
        type="button"
        onClick={handleTap}
        disabled={disabled || isListening || isProcessing}
        aria-label="Speak your answer"
        aria-pressed={isListening}
        className={cn(
          'relative flex h-14 w-14 min-h-[56px] min-w-[56px] items-center justify-center',
          'rounded-full text-white transition-all',
          'hover:brightness-105 active:scale-95',
          'disabled:cursor-not-allowed disabled:opacity-50',
          accentBg,
          showListening && 'ring-4 ring-red-500',
        )}
      >
        {/* Pulsing red ring while the browser is listening */}
        {showListening && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-4 border-red-500 opacity-75 animate-ping"
          />
        )}

        {showProcessing ? (
          <span
            aria-hidden="true"
            className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"
          />
        ) : (
          <MicIcon className="relative h-7 w-7" />
        )}
      </button>
    </div>
  );
}
