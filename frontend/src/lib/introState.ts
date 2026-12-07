"use client";

export const INTRO_STATE_EVENT = "mani:intro-state";
export const PRELOADER_DONE_EVENT = "mani:preloader-done";
const INTRO_SEEN_KEY = "mani_intro_seen";

let introCompleted = false;
let hasNavigatedAwayFromHome = false;
const listeners = new Set<() => void>();
const skipListeners = new Set<() => void>();

export function getIntroCompleted(): boolean {
  return introCompleted;
}

export function subscribeIntroState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setIntroCompleted(completed: boolean): void {
  if (introCompleted === completed) return;
  introCompleted = completed;
  listeners.forEach((listener) => listener());
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(INTRO_STATE_EVENT, { detail: { completed } })
    );
  }
}

export function markNavigatedAwayFromHome(): void {
  hasNavigatedAwayFromHome = true;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
  skipListeners.forEach((listener) => listener());
}

export function shouldSkipVideoIntro(): boolean {
  if (hasNavigatedAwayFromHome) return true;
  if (typeof window !== "undefined") {
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      return false;
    }
  }
  return false;
}

export function subscribeSkipIntro(listener: () => void): () => void {
  skipListeners.add(listener);
  return () => {
    skipListeners.delete(listener);
  };
}

export function notifyPreloaderDone(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(PRELOADER_DONE_EVENT));
  }
}
