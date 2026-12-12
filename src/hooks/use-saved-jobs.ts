import { useSyncExternalStore } from 'react';

/**
 * In-memory saved-jobs store shared across screens. Resets when the app restarts;
 * swap for persistent storage or a backend later.
 */
let savedIds: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return savedIds;
}

export function toggleSavedJob(id: string) {
  const next = new Set(savedIds);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  savedIds = next;
  listeners.forEach((listener) => listener());
}

export function useSavedJobs() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
