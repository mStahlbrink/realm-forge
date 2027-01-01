import { useState, useEffect, useCallback } from 'react';
import type { StageId } from '../types/rotmg';

export interface ClassProgressState {
  activeStage: StageId;
  exalts: Record<'DEX' | 'SPD' | 'WIS' | 'VIT' | 'DEF' | 'ATT' | 'MANA' | 'LIFE', number>;
}

interface ProgressStore {
  byClass: Record<string, ClassProgressState>;
}

const STORAGE_KEY = 'realm-forge-rotmg-progress-v1';

const DEFAULT_EXALTS: ClassProgressState['exalts'] = {
  DEX: 0,
  SPD: 0,
  WIS: 0,
  VIT: 0,
  DEF: 0,
  ATT: 0,
  MANA: 0,
  LIFE: 0,
};

function createEmptyClassState(): ClassProgressState {
  return {
    activeStage: 'starter',
    exalts: { ...DEFAULT_EXALTS },
  };
}

function loadStore(): ProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { byClass: {} };
    const parsed = JSON.parse(raw) as { byClass?: Record<string, Partial<ClassProgressState>> };
    const cleanedByClass: Record<string, ClassProgressState> = {};
    if (parsed.byClass && typeof parsed.byClass === 'object') {
      for (const [classId, entry] of Object.entries(parsed.byClass)) {
        if (!entry || typeof entry !== 'object') continue;
        cleanedByClass[classId] = {
          activeStage: entry.activeStage ?? 'starter',
          exalts: { ...DEFAULT_EXALTS, ...(entry.exalts ?? {}) },
        };
      }
    }
    return { byClass: cleanedByClass };
  } catch {
    return { byClass: {} };
  }
}

export function useProgressStore() {
  const [store, setStore] = useState<ProgressStore>(loadStore);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  const getClassState = useCallback(
    (classId: string): ClassProgressState => {
      return store.byClass[classId] ?? createEmptyClassState();
    },
    [store.byClass],
  );

  const setActiveStage = useCallback((classId: string, stage: StageId) => {
    setStore((prev) => {
      const current = prev.byClass[classId] ?? createEmptyClassState();
      return {
        ...prev,
        byClass: {
          ...prev.byClass,
          [classId]: { ...current, activeStage: stage },
        },
      };
    });
  }, []);

  const cycleExalt = useCallback(
    (classId: string, stat: keyof ClassProgressState['exalts']) => {
      setStore((prev) => {
        const current = prev.byClass[classId] ?? createEmptyClassState();
        const curVal = current.exalts[stat] ?? 0;
        const nextVal = (curVal + 1) % 6; // 0..5
        return {
          ...prev,
          byClass: {
            ...prev.byClass,
            [classId]: {
              ...current,
              exalts: { ...current.exalts, [stat]: nextVal },
            },
          },
        };
      });
    },
    [],
  );

  return {
    store,
    getClassState,
    setActiveStage,
    cycleExalt,
  };
}
