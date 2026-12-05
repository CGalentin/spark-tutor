// MascotAvatar — shown at the top of the chat screen.
// Renders the child's chosen mascot with animated SVG and a name badge.
// Animation state (idle / thinking / celebrating) is driven by props.
// When TTS is playing, a pulsing border shows and a tap stops the audio.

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
  /** Called when the child taps the avatar to stop TTS playback. */
  onStopSpeaking?: () => void;
}

/** Displays the selected mascot with animated SVG and the child's chosen name. */
export function MascotAvatar({
  character,
  mascotName,
  animationState = 'idle',
  isSpeaking = false,
  onStopSpeaking,
}: MascotAvatarProps) {
  const displayName = mascotName.trim().length > 0 ? mascotName : character.name;

  function handleAvatarActivate() {
    if (isSpeaking && onStopSpeaking !== undefined) {
      onStopSpeaking();
    }
  }

  return (
    <div className="flex flex-col items-center gap-2 py-4">
      {/* Animated SVG avatar — tap while speaking to stop TTS */}
      <button
        type="button"
        onClick={handleAvatarActivate}
        disabled={!isSpeaking}
        className={cn(
          'flex items-center justify-center rounded-full p-2 transition-shadow',
          character.colors.primary,
          isSpeaking && 'animate-pulse cursor-pointer ring-4 ring-violet-300',
          !isSpeaking && 'cursor-default',
        )}
        aria-label={
          isSpeaking ? `Stop ${displayName} speaking` : `${displayName} the ${character.type}`
        }
      >
        <AnimatedAvatar characterId={character.id} animationState={animationState} size={96} />
      </button>

      {/* Mascot name badge */}
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-xl font-extrabold text-slate-800">{displayName}</span>
        <span className={cn('text-sm font-semibold', character.colors.accent)}>
          your Spark Squad buddy ✨
        </span>
      </div>
    </div>
  );
}
