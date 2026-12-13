import { createIdSetStore } from '@/utils/create-id-set-store';

const appliedJobs = createIdSetStore();

export const markJobApplied = appliedJobs.add;

/** IDs of jobs the user has applied to (in memory only). */
export function useAppliedJobs() {
  return appliedJobs.useIds();
}
