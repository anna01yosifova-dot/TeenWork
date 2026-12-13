import { createIdSetStore } from '@/utils/create-id-set-store';

const savedJobs = createIdSetStore();

export const toggleSavedJob = savedJobs.toggle;

/** IDs of jobs the user has bookmarked (in memory only). */
export function useSavedJobs() {
  return savedJobs.useIds();
}
