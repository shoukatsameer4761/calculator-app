import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeMode } from '@/theme/theme';

const STORE_KEY = 'calyndo.app-state.v1';

export type HistoryEntry = { id: string; expression: string; result: string; createdAt: number };
export type CompanionId = 'sparrow' | 'owl' | 'chick';
export type AppSettings = { theme: ThemeMode; haptics: boolean; precision: number; companion: CompanionId };
type StoredState = { history: HistoryEntry[]; settings: AppSettings };
type AppStoreValue = StoredState & {
  ready: boolean;
  addHistory: (expression: string, result: string) => void;
  clearHistory: () => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
};

const defaults: StoredState = { history: [], settings: { theme: 'light', haptics: true, precision: 8, companion: 'sparrow' } };
const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: React.PropsWithChildren) {
  const [state, setState] = useState<StoredState>(defaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORE_KEY).then((saved) => {
      if (!active || !saved) return;
      try {
        const parsed = JSON.parse(saved) as Partial<StoredState>;
        setState({
          history: Array.isArray(parsed.history) ? parsed.history.slice(0, 100) : [],
          settings: { ...defaults.settings, ...(parsed.settings ?? {}) },
        });
      } catch {
        // Ignore invalid local state and use defaults.
      }
    }).catch(() => {
      // Storage may be unavailable; the app remains usable for this session.
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [ready, state]);

  const addHistory = useCallback((expression: string, result: string) => {
    setState((current) => ({
      ...current,
      history: [{ id: `${Date.now()}-${Math.random()}`, expression, result, createdAt: Date.now() }, ...current.history].slice(0, 100),
    }));
  }, []);
  const clearHistory = useCallback(() => setState((current) => ({ ...current, history: [] })), []);
  const updateSettings = useCallback((settings: Partial<AppSettings>) => {
    setState((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
  }, []);

  const value = useMemo(() => ({ ...state, ready, addHistory, clearHistory, updateSettings }), [state, ready, addHistory, clearHistory, updateSettings]);
  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) throw new Error('useAppStore must be used inside AppStoreProvider');
  return context;
}
