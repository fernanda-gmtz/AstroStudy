import { useCallback, useEffect, useState } from 'react';

export type AccessoryId = 'scarf' | 'sunglasses' | 'goldensuit' | 'antenna';

export interface AstroState {
  berries: number;
  streak: number;
  lastActiveDate: string | null;
  completedFocus: number;
  badge: string | null;
  ownedAccessories: AccessoryId[];
  equipped: AccessoryId[];
  profile: string | null;
}

export const ACCESSORIES: Record<AccessoryId, { name: string; cost: number }> = {
  scarf: { name: 'Bufanda Galáctica', cost: 15 },
  sunglasses: { name: 'Lentes Cósmicos', cost: 25 },
  goldensuit: { name: 'Traje Estelar Dorado', cost: 40 },
  antenna: { name: 'Antena Nebulosa', cost: 30 },
};

const KEY = 'astrostudy-state-v1';

const INITIAL: AstroState = {
  berries: 0,
  streak: 0,
  lastActiveDate: null,
  completedFocus: 0,
  badge: null,
  ownedAccessories: [],
  equipped: [],
  profile: null,
};

function load(): AstroState {
  const fallback = { ...INITIAL };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AstroState>;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function nextStreak(state: AstroState): number {
  const t = today();
  if (state.lastActiveDate === t) return Math.max(state.streak, 1);
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const base = state.lastActiveDate === y ? state.streak : 0;
  return base + 1;
}

export function useAstroState() {
  const [state, setState] = useState<AstroState>(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* sandboxed: state still lives in React */
    }
  }, [state]);

  const addBerries = useCallback((amount: number) => {
    setState((s) => ({ ...s, berries: s.berries + amount, streak: nextStreak(s), lastActiveDate: today() }));
  }, []);

  const completeFocus = useCallback(() => {
    setState((s) => ({ ...s, berries: s.berries + 10, completedFocus: s.completedFocus + 1, streak: nextStreak(s), lastActiveDate: today() }));
  }, []);

  const setBadge = useCallback((badge: string) => {
    setState((s) => ({ ...s, badge }));
  }, []);

  const completeTest = useCallback((profileTitle: string) => {
    setState((s) => ({
      ...s,
      badge: profileTitle,
      profile: profileTitle,
      berries: s.profile ? s.berries : s.berries + 5,
      streak: nextStreak(s),
      lastActiveDate: today(),
    }));
  }, []);

  const buyAccessory = useCallback((id: AccessoryId): boolean => {
    let ok = false;
    setState((s) => {
      const item = ACCESSORIES[id];
      if (!item || s.ownedAccessories.includes(id) || s.berries < item.cost) return s;
      ok = true;
      return { ...s, berries: s.berries - item.cost, ownedAccessories: [...s.ownedAccessories, id], equipped: [...s.equipped, id] };
    });
    return ok;
  }, []);

  const toggleEquip = useCallback((id: AccessoryId) => {
    setState((s) => ({
      ...s,
      equipped: s.equipped.includes(id) ? s.equipped.filter((e) => e !== id) : [...s.equipped, id],
    }));
  }, []);

  return { state, addBerries, completeFocus, setBadge, completeTest, buyAccessory, toggleEquip };
}
