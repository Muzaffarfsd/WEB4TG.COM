'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { soundEngine } from './sound-engine';

export type StudioTheme = 'day' | 'paper' | 'night';

export type CursorIntent = 'default' | 'sticker' | 'demo' | 'case' | 'orbit' | 'cta';

export interface GhostStickerRecord {
  id: number;
  kind: 'cursor' | 'tg' | 'sneaker' | 'fashion' | 'beauty' | 'tech' | 'badge';
  label?: string;
  xNorm: number; // 0..1
  yNorm: number; // 0..1
  rot: number;
}

interface StudioContextValue {
  theme: StudioTheme;
  cycleTheme: () => void;
  setTheme: (t: StudioTheme) => void;
  soundOn: boolean;
  toggleSound: () => void;
  cursorIntent: CursorIntent;
  cursorLabel: string;
  setCursor: (intent: CursorIntent, label?: string) => void;
  spawnedStickers: GhostStickerRecord[];
  registerGhostSticker: (s: Omit<GhostStickerRecord, 'id'>) => void;
  scrollVelocityRef: React.MutableRefObject<number>;
  scrollProgressRef: React.MutableRefObject<number>;
  heroSpawnTriggerRef: React.MutableRefObject<((clientX?: number, clientY?: number) => void) | null>;
}

const StudioContext = createContext<StudioContextValue | null>(null);

const THEME_ORDER: StudioTheme[] = ['day', 'paper', 'night'];

export const THEME_META: Record<StudioTheme, { code: string; label: string }> = {
  day: { code: 'С', label: 'Светлый день' },
  paper: { code: 'Т', label: 'Тёплая бумага' },
  night: { code: 'Н', label: 'Ночной кобальт' },
};

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<StudioTheme>('day');
  const [soundOn, setSoundOn] = useState(false);
  const [cursorIntent, setCursorIntent] = useState<CursorIntent>('default');
  const [cursorLabel, setCursorLabel] = useState('');
  const [spawnedStickers, setSpawnedStickers] = useState<GhostStickerRecord[]>([
    { id: 1, kind: 'sneaker', xNorm: 0.16, yNorm: 0.24, rot: -14 },
    { id: 2, kind: 'tg', xNorm: 0.82, yNorm: 0.32, rot: 12 },
    { id: 3, kind: 'fashion', xNorm: 0.44, yNorm: 0.72, rot: -8 },
    { id: 4, kind: 'beauty', xNorm: 0.72, yNorm: 0.78, rot: 16 },
    { id: 5, kind: 'badge', label: '0% МП', xNorm: 0.26, yNorm: 0.64, rot: 6 },
  ]);

  const scrollVelocityRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const heroSpawnTriggerRef = useRef<((clientX?: number, clientY?: number) => void) | null>(null);
  const nextIdRef = useRef(10);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('web4tg_theme') as StudioTheme | null;
      if (saved && THEME_ORDER.includes(saved)) {
        setThemeState(saved);
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', 'day');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'day');
    }
  }, []);

  const setTheme = useCallback((t: StudioTheme) => {
    setThemeState(t);
    document.documentElement.setAttribute('data-theme', t);
    try {
      window.localStorage.setItem('web4tg_theme', t);
    } catch {}
    soundEngine.playTick(true);
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = (THEME_ORDER.indexOf(prev) + 1) % THEME_ORDER.length;
      const next = THEME_ORDER[idx];
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem('web4tg_theme', next);
      } catch {}
      soundEngine.playTick(true);
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    const active = soundEngine.toggle();
    setSoundOn(active);
  }, []);

  const setCursor = useCallback((intent: CursorIntent, label = '') => {
    setCursorIntent(intent);
    setCursorLabel(label);
  }, []);

  const registerGhostSticker = useCallback((s: Omit<GhostStickerRecord, 'id'>) => {
    const id = nextIdRef.current++;
    setSpawnedStickers((prev) => [...prev.slice(-11), { ...s, id }]);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        theme,
        cycleTheme,
        setTheme,
        soundOn,
        toggleSound,
        cursorIntent,
        cursorLabel,
        setCursor,
        spawnedStickers,
        registerGhostSticker,
        scrollVelocityRef,
        scrollProgressRef,
        heroSpawnTriggerRef,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
