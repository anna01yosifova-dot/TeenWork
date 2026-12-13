import { useSyncExternalStore } from 'react';

/**
 * A tiny in-memory store of string IDs shared across screens.
 * Resets when the app restarts; swap for persistent storage or a backend later.
 */
export function createIdSetStore() {
  let ids: ReadonlySet<string> = new Set();
  const listeners = new Set<() => void>();

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const getSnapshot = () => ids;

  const set = (next: ReadonlySet<string>) => {
    ids = next;
    listeners.forEach((listener) => listener());
  };

  return {
    add(id: string) {
      if (!ids.has(id)) set(new Set(ids).add(id));
    },
    toggle(id: string) {
      const next = new Set(ids);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      set(next);
    },
    useIds() {
      return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    },
  };
}
