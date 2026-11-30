// useSpeechInput — wraps the browser Web Speech API for child voice input.
// Audio is processed by the browser's speech provider. Spark Tutor does not store voice data.
// Not wired into the chat UI yet — PR 3-27 adds the microphone button.

'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/** Milliseconds of no speech before we stop listening (prevents infinite listening). */
const SILENCE_TIMEOUT_MS = 8000;

/** Minimal SpeechRecognition surface used by this hook (vendor APIs vary). */
interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: { transcript: string };
}

interface SpeechRecognitionEventLike extends Event {
  readonly results: {
    readonly length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  readonly error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

interface SpeechWindow extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

export interface UseSpeechInputOptions {
  /** Called with the final transcript text when recognition finishes a phrase. */
  onTranscript?: (transcript: string) => void;
}

export interface UseSpeechInputReturn {
  /** True while the browser is actively listening. */
  isListening: boolean;
  /** Latest interim or final transcript text. */
  transcript: string;
  /** Start listening for speech (no-op when unsupported or already listening). */
  startListening: () => void;
  /** Stop listening and clear the silence timer. */
  stopListening: () => void;
  /** False when the browser has no SpeechRecognition API — hide the mic button. */
  isSupported: boolean;
  /** Child-safe error message, or null. Never includes browser error codes. */
  error: string | null;
}

/**
 * Returns the browser SpeechRecognition constructor, or null when unsupported.
 */
function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;

  const speechWindow = window as SpeechWindow;
  return speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition ?? null;
}

/**
 * Builds a child-safe error message from a browser speech error code.
 * Logs the raw code for developers; never returns that code for the UI.
 */
function toChildSafeError(browserErrorCode: string): string {
  console.error('[useSpeechInput] speech recognition error:', browserErrorCode);

  if (browserErrorCode === 'not-allowed' || browserErrorCode === 'service-not-allowed') {
    return 'Microphone access is blocked. You can still type your answer.';
  }

  if (browserErrorCode === 'no-speech') {
    return 'I did not hear anything. Try tapping the mic again.';
  }

  return 'Something went wrong with listening. You can still type your answer.';
}

/**
 * Wraps the Web Speech API so the child chat can later accept spoken answers.
 */
export function useSpeechInput(options: UseSpeechInputOptions = {}): UseSpeechInputReturn {
  const { onTranscript } = options;

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  // useSyncExternalStore avoids hydration mismatch and the set-state-in-effect lint
  const isSupported = useSyncExternalStore(
    () => () => {},
    () => getSpeechRecognitionConstructor() !== null,
    () => false,
  );

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onTranscriptRef = useRef(onTranscript);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  const clearSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }, []);

  const stopListening = useCallback(() => {
    clearSilenceTimer();

    const recognition = recognitionRef.current;
    if (recognition !== null) {
      try {
        recognition.stop();
      } catch {
        // stop() can throw if recognition already ended — safe to ignore
      }
    }

    setIsListening(false);
  }, [clearSilenceTimer]);

  const resetSilenceTimer = useCallback(() => {
    clearSilenceTimer();

    silenceTimerRef.current = setTimeout(() => {
      stopListening();
    }, SILENCE_TIMEOUT_MS);
  }, [clearSilenceTimer, stopListening]);

  const startListening = useCallback(() => {
    const SpeechRecognitionCtor = getSpeechRecognitionConstructor();
    if (SpeechRecognitionCtor === null) {
      return;
    }

    if (isListening) return;

    setError(null);
    setTranscript('');

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      // Speech heard — push the silence deadline out another 8 seconds
      resetSilenceTimer();

      let combined = '';
      let finalText = '';

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const piece = result[0]?.transcript ?? '';
        combined += piece;
        if (result.isFinal) {
          finalText += piece;
        }
      }

      setTranscript(combined.trim());

      if (finalText.trim() !== '') {
        onTranscriptRef.current?.(finalText.trim());
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      // "aborted" / "no-speech" after a normal stop are common — still map safely
      setError(toChildSafeError(event.error));
      clearSilenceTimer();
      setIsListening(false);
    };

    recognition.onend = () => {
      clearSilenceTimer();
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setIsListening(true);
      resetSilenceTimer();
    } catch (startError) {
      console.error('[useSpeechInput] failed to start recognition:', startError);
      setError('Something went wrong with listening. You can still type your answer.');
      setIsListening(false);
      clearSilenceTimer();
    }
  }, [clearSilenceTimer, isListening, resetSilenceTimer]);

  useEffect(() => {
    return () => {
      clearSilenceTimer();
      const recognition = recognitionRef.current;
      if (recognition !== null) {
        try {
          recognition.abort();
        } catch {
          // abort can throw if already stopped
        }
      }
    };
  }, [clearSilenceTimer]);

  return {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported,
    error,
  };
}
