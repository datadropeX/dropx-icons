'use client';

import { useSyncExternalStore } from 'react';
import { playSound, unlockSound } from 'dropx-icons';

export type Theme = 'light' | 'dark';
type Prefs = { theme: Theme; sound: boolean };

let prefs: Prefs = { theme: 'light', sound: false };
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function load() {
  if (typeof window === 'undefined') return;
  const t = document.documentElement.dataset.theme;
  prefs = {
    theme: t === 'dark' ? 'dark' : 'light',
    sound: localStorage.getItem('dx-sound') === 'on',
  };
}
let loaded = false;

function subscribe(f: () => void) {
  if (!loaded) {
    loaded = true;
    load();
  }
  subs.add(f);
  return () => subs.delete(f);
}

const SERVER: Prefs = { theme: 'light', sound: false };
export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, () => prefs, () => SERVER);
}

export function setTheme(theme: Theme) {
  prefs = { ...prefs, theme };
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('dx-theme', theme);
  emit();
}

/** Called from a click, so the browser lets sound start right away. */
export function setSound(on: boolean) {
  prefs = { ...prefs, sound: on };
  localStorage.setItem('dx-sound', on ? 'on' : 'off');
  emit();
  if (on) unlockSound().then((ok) => ok && playSound({ kind: 'pop' }));
}

/** Plays the icon's own sound (by its motion) when the sound switch is on. */
export function hoverSound(motion?: string, name?: string) {
  if (prefs.sound) playSound({ kind: motion, seed: name });
}
