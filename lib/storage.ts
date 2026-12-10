/**
 * Storage abstraction layer.
 *
 * The demo version persists data in browser localStorage. All reads/writes go
 * through this module so the app can later migrate to Supabase/PostgreSQL by
 * swapping the implementation without touching UI code.
 */

const PREFIX = "calmpulse:";

function key(name: string): string {
  return `${PREFIX}${name}`;
}

export function readJSON<T>(name: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key(name));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(name: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key(name), JSON.stringify(value));
}

export function removeKey(name: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(key(name));
}

export const STORAGE_KEYS = {
  patients: "patients",
  alerts: "alerts",
  settings: "settings",
} as const;
