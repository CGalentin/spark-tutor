// useTTSPlayback — fetches /api/tts and plays the mascot reply as audio.
// Pre-cleans text before sending. Failures stay silent so chat is never blocked.
// Unlocks audio on a user gesture (send/mic) so browsers allow play after streaming.
// If autoplay is still blocked, keeps the clip ready for a tap on the avatar.

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { auth } from '@/lib/firebase/config';

/** Matches the server-side TTS character cap. */
const MAX_TTS_CHARS = 500;

/** Tiny silent WAV — used once under a user gesture to unlock HTMLAudioElement playback. */
const SILENT_WAV =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAECcAACJWAAACABAAZGF0YQAAAAA=';

export interface UseTTSPlaybackReturn {
  /** Fetch TTS audio for the given text + character and play it. */
  playTTS: (text: string, characterId: string) => Promise<void>;
  /** Stop current playback and release the audio URL. */
  stopTTS: () => void;
  /** Call from a click/tap (Send / mic) so later TTS is allowed to autoplay. */
  unlockAudio: () => void;
  /** True while mascot audio is actively playing. */
  isPlaying: boolean;
  /** True when a clip is ready but the browser blocked autoplay — tap avatar to hear. */
  needsGestureToPlay: boolean;
  /** Start a clip that was blocked by autoplay. Safe to call from an avatar tap. */
  playPending: () => Promise<void>;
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
  const [needsGestureToPlay, setNeedsGestureToPlay] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  /** Bumped on stop / new play so a late fetch cannot start stale audio. */
  const requestIdRef = useRef(0);
  const unlockedRef = useRef(false);

  const getOrCreateAudio = useCallback((): HTMLAudioElement => {
    if (audioRef.current === null) {
      audioRef.current = new Audio();
    }
    return audioRef.current;
  }, []);

  const revokeObjectUrl = useCallback(() => {
    if (objectUrlRef.current !== null) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const cleanupAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio !== null) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }

    revokeObjectUrl();
    setIsPlaying(false);
    setNeedsGestureToPlay(false);
  }, [revokeObjectUrl]);

  const stopTTS = useCallback(() => {
    requestIdRef.current += 1;
    cleanupAudio();
  }, [cleanupAudio]);

  /**
   * Primes the shared Audio element during a real user tap/click.
   * Browsers often block later play() after a long SSE wait without this.
   */
  const unlockAudio = useCallback(() => {
    if (unlockedRef.current) return;

    try {
      const audio = getOrCreateAudio();
      audio.src = SILENT_WAV;
      void audio.play().then(
        () => {
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
          unlockedRef.current = true;
        },
        () => {
          // Still mark unlocked attempts — playPending remains the fallback
          unlockedRef.current = true;
        },
      );
    } catch {
      unlockedRef.current = true;
    }
  }, [getOrCreateAudio]);

  const attachAndPlay = useCallback(
    async (objectUrl: string, requestId: number): Promise<void> => {
      const audio = getOrCreateAudio();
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

      audio.src = objectUrl;

      try {
        setIsPlaying(true);
        setNeedsGestureToPlay(false);
        await audio.play();
      } catch (err) {
        // Autoplay blocked — keep the clip; avatar tap will call playPending
        console.error('[useTTSPlayback] play blocked, waiting for tap:', err);
        setIsPlaying(false);
        setNeedsGestureToPlay(true);
      }
    },
    [cleanupAudio, getOrCreateAudio],
  );

  const playPending = useCallback(async () => {
    const audio = audioRef.current;
    const objectUrl = objectUrlRef.current;
    if (audio === null || objectUrl === null) {
      setNeedsGestureToPlay(false);
      return;
    }

    try {
      setIsPlaying(true);
      setNeedsGestureToPlay(false);
      await audio.play();
      unlockedRef.current = true;
    } catch (err) {
      console.error('[useTTSPlayback] playPending failed:', err);
      setIsPlaying(false);
      setNeedsGestureToPlay(true);
    }
  }, []);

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

        revokeObjectUrl();
        const objectUrl = URL.createObjectURL(blob);
        objectUrlRef.current = objectUrl;

        await attachAndPlay(objectUrl, requestId);
      } catch (err) {
        // Chat must continue — never surface TTS failures to the child
        console.error('[useTTSPlayback] silent failure:', err);
        if (requestId === requestIdRef.current) {
          cleanupAudio();
        }
      }
    },
    [attachAndPlay, cleanupAudio, revokeObjectUrl],
  );

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      cleanupAudio();
    };
  }, [cleanupAudio]);

  return {
    playTTS,
    stopTTS,
    unlockAudio,
    isPlaying,
    needsGestureToPlay,
    playPending,
  };
}
