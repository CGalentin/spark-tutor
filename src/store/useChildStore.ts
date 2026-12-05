// Zustand store for child-facing state — character selection, chosen name, and voice flag.
// This is separate from session state so character data persists across subject switches.
// voiceEnabled is loaded from Firestore on the parent dashboard; default false (COPPA opt-in).

'use client';

import { create } from 'zustand';

interface ChildStore {
  /** The id of the selected Spark Squad character (e.g. 'blip', 'nova'). */
  selectedCharacterId: string | null;
  /** The fictional name the child gave their mascot — never a real child name. */
  characterName: string;
  /**
   * Whether the parent has enabled voice mode.
   * Defaults to false — voice stays off until the parent opts in.
   */
  voiceEnabled: boolean;
  /** Sets the selected character id. */
  setSelectedCharacterId: (id: string) => void;
  /** Sets the name the child chose for their mascot. */
  setCharacterName: (name: string) => void;
  /** Updates the voice-enabled flag from Firestore (or a later parent settings UI). */
  setVoiceEnabled: (enabled: boolean) => void;
  /** Resets character selection back to initial state. Does not change voiceEnabled. */
  resetCharacter: () => void;
}

export const useChildStore = create<ChildStore>((set) => ({
  selectedCharacterId: null,
  characterName: '',
  voiceEnabled: false,

  setSelectedCharacterId: (id) => set({ selectedCharacterId: id }),

  setCharacterName: (name) => set({ characterName: name }),

  setVoiceEnabled: (enabled) => set({ voiceEnabled: enabled }),

  resetCharacter: () => set({ selectedCharacterId: null, characterName: '' }),
}));
