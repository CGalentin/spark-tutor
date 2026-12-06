// MascotAvatar — shown at the top of the chat screen.
// Renders the child's chosen mascot with animated SVG and a name badge.
// Animation state (idle / thinking / celebrating) is driven by props.
// When TTS is playing, a pulsing border shows and a tap stops the audio.
// When autoplay was blocked, a tap starts the pending clip instead.

'use client';

import { cn } from '@/lib/utils';
import type { CharacterConfig } from '@/types';
import { AnimatedAvatar, type AvatarAnimationState } from './AnimatedAvatar';

interface MascotAvatarProps {
  character: CharacterConfig;
  /** The custom name the child gave their mascot (from useChildStore). */
  mascotName: string;
  /** Current animation state — wired to isChatLoading and star events from chat page. */
  animationState?: AvatarAnimationState;
  /** True while ElevenLabs TTS audio is playing for this mascot. */
  isSpeaking?: boolean;
  /** True when a reply is ready but the browser blocked autoplay. */
  needsGestureToPlay?: boolean;
  /** Called when the child taps the avatar to stop TTS playback. */
  onStopSpeaking?: () => void;
  /** Called when the child taps to start a blocked pending clip. */
  onPlayPending?: () => void;
}

/** Displays the selected mascot with animated SVG and the child's chosen name. */
export function MascotAvatar({
  character,
  mascotName,
  animationState = 'idle',
  isSpeaking = false,
  needsGestureToPlay = false,
  onStopSpeaking,
  onPlayPending,
}: MascotAvatarProps) {
  const displayName = mascotName.trim().length > 0 ? mascotName : character.name;
  const isInteractive = isSpeaking || needsGestureToPlay;

  function handleAvatarActivate() {
    if (needsGestureToPlay && onPlayPending !== undefined) {
      onPlayPending();
      return;
    }
    if (isSpeaking && onStopSpeaking !== undefined) {
      onStopSpeaking();
    }
  }

  let ariaLabel = `${displayName} the ${character.type}`;
  if (needsGestureToPlay) {
    ariaLabel = `Tap to hear ${displayName}`;
  } else if (isSpeaking) {
    ariaLabel = `Stop ${displayName} speaking`;
  }

  return (
    <div className="flex flex-col items-center gap-2 py-4">
      {/* Animated SVG avatar — tap while speaking to stop, or tap to hear if blocked */}
      <button
        type="button"
        onClick={handleAvatarActivate}
        disabled={!isInteractive}
        className={cn(
          'flex items-center justify-center rounded-full p-2 transition-shadow',
          character.colors.primary,
          (isSpeaking || needsGestureToPlay) &&
            'animate-pulse cursor-pointer ring-4 ring-violet-300',
          !isInteractive && 'cursor-default',
        )}
        aria-label={ariaLabel}
      >
        <AnimatedAvatar characterId={character.id} animationState={animationState} size={96} />
      </button>

      {/* Mascot name badge */}
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-xl font-extrabold text-slate-800">{displayName}</span>
        <span className={cn('text-sm font-semibold', character.colors.accent)}>
          your Spark Squad buddy ✨
        </span>
        {needsGestureToPlay && (
          <span className="mt-1 text-base font-bold text-violet-600">Tap me to hear! 🔊</span>
        )}
      </div>
    </div>
  );
}
