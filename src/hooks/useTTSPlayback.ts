// useTTSPlayback — fetches /api/tts and plays the mascot reply as audio.
// Pre-cleans text before sending. Failures stay silent so chat is never blocked.
// Overlap is prevented by stopping any current audio before a new play starts.

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { auth } from '@/lib/firebase/config';

/** Matches the server-side TTS character cap. */
const MAX_TTS_CHARS = 500;

export interface UseTTSPlaybackReturn {
  /** Fetch TTS audio for the given text + character and play it. */
  playTTS: (text: string, characterId: string) => Promise<void>;
  /** Stop current playback and release the audio URL. */
  stopTTS: () => void;
  /** True while mascot audio is actively playing. */
  isPlaying: boolean;
}

/**
 * Strips markup, emoji, and star tokens so ElevenLabs only speaks plain words.
 */
export function preprocessTtsText(raw: string): string {
  let text = raw.replace(/\[STAR EARNED\]/gi, ' ');

  // Markdown emphasis — keep the words, drop the markers
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  text = text.replace(/\*([^*]+)\*/g, '$1');
  text = text.replace(/_([^_]+)_/g, '$1');
  text = text.replace(/`([^`]+)`/g, '$1');

  // Emoji and related variation selectors (do not speak these aloud)
  text = text.replace(/\p{Extended_Pictographic}/gu, '');
  text = text.replace(/\uFE0F/g, '');

  text = text.replace(/\s+/g, ' ').trim();
  return text.slice(0, MAX_TTS_CHARS);
}

/**
 * Plays mascot replies through POST /api/tts when voice mode is on.
 */
export function useTTSPlayback(): UseTTSPlaybackReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  /** Bumped on stop / new play so a late fetch cannot start stale audio. */
  const requestIdRef = useRef(0);

  const cleanupAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio !== null) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    }

    if (objectUrlRef.current !== null) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    setIsPlaying(false);
  }, []);

  const stopTTS = useCallback(() => {
    requestIdRef.current += 1;
    cleanupAudio();
  }, [cleanupAudio]);

  const playTTS = useCallback(
    async (text: string, characterId: string) => {
      // Stop any in-flight or playing audio before starting a new clip
      cleanupAudio();
      const requestId = ++requestIdRef.current;

      const cleaned = preprocessTtsText(text);
      if (cleaned.length === 0) {
        return;
      }

      try {
        const token = await auth.currentUser?.getIdToken();
        if (token === undefined || token === '') {
          console.error('[useTTSPlayback] missing auth token');
          return;
        }

        // Aborted while waiting for the ID token
        if (requestId !== requestIdRef.current) {
          return;
        }

        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ text: cleaned, characterId }),
        });

        if (requestId !== requestIdRef.current) {
          return;
        }

        if (!response.ok) {
          console.error('[useTTSPlayback] TTS request failed:', response.status);
          return;
        }

        const blob = await response.blob();
        if (requestId !== requestIdRef.current) {
          return;
        }

        const objectUrl = URL.createObjectURL(blob);
        objectUrlRef.current = objectUrl;

        const audio = new Audio(objectUrl);
        audioRef.current = audio;

        audio.onended = () => {
          if (requestId === requestIdRef.current) {
            cleanupAudio();
          }
        };

        audio.onerror = () => {
          console.error('[useTTSPlayback] audio element error');
          if (requestId === requestIdRef.current) {
            cleanupAudio();
          }
        };

        setIsPlaying(true);
        await audio.play();
      } catch (err) {
        // Chat must continue — never surface TTS failures to the child
        console.error('[useTTSPlayback] silent failure:', err);
        if (requestId === requestIdRef.current) {
          cleanupAudio();
        }
      }
    },
    [cleanupAudio],
  );

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      cleanupAudio();
    };
  }, [cleanupAudio]);

  return { playTTS, stopTTS, isPlaying };
}
