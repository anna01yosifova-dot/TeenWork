import { useSyncExternalStore } from 'react';

import type { EmployerProfile, StudentProfile } from '@/utils/registration';

export type Session =
  | { role: null }
  | { role: 'student'; profile: StudentProfile }
  | { role: 'employer'; profile: EmployerProfile };

/**
 * In-memory session. Resets when the app restarts, so onboarding shows on every
 * launch; swap for secure storage and a real auth backend later.
 */
let session: Session = { role: null };
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return session;
}

function setSession(next: Session) {
  session = next;
  listeners.forEach((listener) => listener());
}

export function completeStudentOnboarding(profile: StudentProfile) {
  setSession({ role: 'student', profile });
}

export function completeEmployerOnboarding(profile: EmployerProfile) {
  setSession({ role: 'employer', profile });
}

export function signOut() {
  setSession({ role: null });
}

export function useSession() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
