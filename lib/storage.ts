import type { Situation, Tone } from "./excuses";

export type SavedExcuse = {
  id: string;
  text: string;
  situation: Situation;
  tone: Tone;
  customLabel?: string;
  createdAt: number;
};

const HISTORY_KEY = "manbou:history:v1";
const FAVORITES_KEY = "manbou:favorites:v1";
const HISTORY_LIMIT = 30;

const isBrowser = (): boolean => typeof window !== "undefined";

const read = <T,>(key: string, fallback: T): T => {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown): void => {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota or disabled */
  }
};

export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getHistory(): SavedExcuse[] {
  return read<SavedExcuse[]>(HISTORY_KEY, []);
}

export function addHistory(items: SavedExcuse[]): SavedExcuse[] {
  const current = getHistory();
  const next = [...items, ...current].slice(0, HISTORY_LIMIT);
  write(HISTORY_KEY, next);
  return next;
}

export function removeHistory(id: string): SavedExcuse[] {
  const next = getHistory().filter((it) => it.id !== id);
  write(HISTORY_KEY, next);
  return next;
}

export function clearHistory(): void {
  write(HISTORY_KEY, []);
}

export function getFavorites(): SavedExcuse[] {
  return read<SavedExcuse[]>(FAVORITES_KEY, []);
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((f) => f.id === id);
}

export function toggleFavorite(item: SavedExcuse): SavedExcuse[] {
  const favs = getFavorites();
  const exists = favs.some((f) => f.id === item.id);
  const next = exists
    ? favs.filter((f) => f.id !== item.id)
    : [item, ...favs];
  write(FAVORITES_KEY, next);
  return next;
}

export function removeFavorite(id: string): SavedExcuse[] {
  const next = getFavorites().filter((it) => it.id !== id);
  write(FAVORITES_KEY, next);
  return next;
}
