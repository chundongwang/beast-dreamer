"use client";

import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";

import type { InterpretationResult, Tone } from "@/types/dream";

type DreamState = {
  mbtiType?: string;
  zodiac?: string;
  dreamText: string;
  tone: Tone;
  lastResult?: InterpretationResult;
};

const initialState: DreamState = {
  mbtiType: undefined,
  zodiac: undefined,
  dreamText: "",
  tone: "bestie",
  lastResult: undefined,
};

export const dreamStateAtom = atom<DreamState>(initialState);

export const setMbtiAtom = atom(null, (get, set, mbtiType?: string) => {
  set(dreamStateAtom, { ...get(dreamStateAtom), mbtiType });
});

export const setZodiacAtom = atom(null, (get, set, zodiac?: string) => {
  set(dreamStateAtom, { ...get(dreamStateAtom), zodiac });
});

export const setDreamTextAtom = atom(null, (get, set, dreamText: string) => {
  set(dreamStateAtom, { ...get(dreamStateAtom), dreamText });
});

export const setToneAtom = atom(null, (get, set, tone: Tone) => {
  set(dreamStateAtom, { ...get(dreamStateAtom), tone });
});

export const setLastResultAtom = atom(
  null,
  (get, set, lastResult?: InterpretationResult) => {
    set(dreamStateAtom, { ...get(dreamStateAtom), lastResult });
  },
);

export const resetDreamAtom = atom(null, (_get, set) => {
  set(dreamStateAtom, initialState);
});

export function useDreamStore() {
  const [state] = useAtom(dreamStateAtom);
  const setMbti = useSetAtom(setMbtiAtom);
  const setZodiac = useSetAtom(setZodiacAtom);
  const setDreamText = useSetAtom(setDreamTextAtom);
  const setTone = useSetAtom(setToneAtom);
  const setLastResult = useSetAtom(setLastResultAtom);
  const resetDream = useSetAtom(resetDreamAtom);

  return {
    ...state,
    setMbti,
    setZodiac,
    setDreamText,
    setTone,
    setLastResult,
    resetDream,
  };
}

export function useDreamState() {
  return useAtomValue(dreamStateAtom);
}
