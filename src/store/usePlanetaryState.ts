import { useCallback, useEffect, useState } from 'react';
import type { PlanetId } from '@/data/planets';

export interface PlanetaryState {
  readingLocked: boolean;
  sealedAt: number | null;
  completedAt: Record<string, number>;
  scores: Record<string, number>;
  clockOffset: number;
  readingProgress: number;
  finalBonus: boolean;
}

const KEY = 'astrostudy-planetary-v2';

const INITIAL: PlanetaryState = {
  readingLocked: false,
  sealedAt: null,
  completedAt: {},
  scores: {},
  clockOffset: 0,
  readingProgress: 0,
  finalBonus: false,
};

function load(): PlanetaryState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...INITIAL };
    return { ...INITIAL, ...(JSON.parse(raw) as PlanetaryState) };
  } catch {
    return { ...INITIAL };
  }
}

export function usePlanetaryState() {
  const [state, setState] = useState<PlanetaryState>(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* sandboxed: React state still holds the progress */
    }
  }, [state]);

  const sealReading = useCallback((progress: number) => {
    setState((s) => ({ ...s, readingLocked: true, sealedAt: Date.now(), readingProgress: progress }));
  }, []);

  const completeActivity = useCallback((id: PlanetId, score: number) => {
    setState((s) => ({
      ...s,
      scores: { ...s.scores, [id]: score },
      completedAt: { ...s.completedAt, [id]: Date.now() },
    }));
  }, []);

  const advanceClock = useCallback((ms: number) => {
    setState((s) => ({ ...s, clockOffset: s.clockOffset - ms }));
  }, []);

  const finishMission = useCallback(() => {
    setState((s) => ({ ...s, readingLocked: false, finalBonus: true }));
  }, []);

  const resetMission = useCallback(() => {
    setState({ ...INITIAL });
  }, []);

  return { state, sealReading, completeActivity, advanceClock, finishMission, resetMission };
}

/* ---------------- Flashcards ---------------- */
export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface FlashcardsState {
  cards: Flashcard[];
}

const FC_KEY = 'astrostudy-flashcards-v1';

function loadCards(): FlashcardsState {
  try {
    const raw = window.localStorage.getItem(FC_KEY);
    if (!raw) return { cards: [] };
    return { cards: (JSON.parse(raw) as FlashcardsState).cards ?? [] };
  } catch {
    return { cards: [] };
  }
}

export function useFlashcards() {
  const [state, setState] = useState<FlashcardsState>(loadCards);

  useEffect(() => {
    try {
      window.localStorage.setItem(FC_KEY, JSON.stringify(state));
    } catch {
      /* sandboxed */
    }
  }, [state]);

  const addCard = useCallback((front: string, back: string) => {
    setState((s) => ({
      cards: [...s.cards, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, front, back }],
    }));
  }, []);

  const removeCard = useCallback((id: string) => {
    setState((s) => ({ cards: s.cards.filter((c) => c.id !== id) }));
  }, []);

  return { cards: state.cards, addCard, removeCard };
}
