"use client";

export const INTRO_STATE_EVENT = "mani:intro-state";
export const PRELOADER_DONE_EVENT = "mani:preloader-done";

let introCompleted = false;
const listeners = new Set<() => void>();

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

export function notifyPreloaderDone(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(PRELOADER_DONE_EVENT));
  }
}
