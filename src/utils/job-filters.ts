import type { EmployerCategoryId, Job, Schedule } from '@/data/mock-jobs';

export type SortOption = 'newest' | 'pay' | 'distance';

/** 'any' = no limit, 'remote' = remote jobs only, number = max distance in km. */
export type DistanceOption = 'any' | 'remote' | number;

export type JobFilters = {
  category: EmployerCategoryId;
  schedules: Schedule[];
  minPay: number | null;
  distance: DistanceOption;
  /** Only show jobs whose minimum age is at or below this. */
  age: number | null;
};

export const defaultFilters: JobFilters = {
  category: 'all',
  schedules: [],
  minPay: null,
  distance: 'any',
  age: null,
};

export const scheduleOptions: Schedule[] = ['After school', 'Weekends', 'Summer', 'Flexible'];
export const payOptions = [13, 14, 15, 16] as const;
export const distanceOptions: DistanceOption[] = [1, 3, 5, 'remote'];
export const ageOptions = [14, 15, 16] as const;

export const sortOptions: { id: SortOption; label: string }[] = [
  { id: 'newest', label: 'Newest' },
  { id: 'pay', label: 'Top pay' },
  { id: 'distance', label: 'Nearest' },
];

export function distanceLabel(option: DistanceOption) {
  if (option === 'any') return 'Any distance';
  if (option === 'remote') return 'Remote only';
  return `Within ${option} km`;
}

export function matchesSearch(job: Job, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [job.title, job.employer, job.location].some((field) => field.toLowerCase().includes(q));
}

export function matchesFilters(job: Job, filters: JobFilters) {
  if (filters.category !== 'all' && job.category !== filters.category) return false;
  if (filters.schedules.length > 0 && !filters.schedules.some((s) => job.schedule.includes(s))) {
    return false;
  }
  if (filters.minPay !== null && job.payPerHour < filters.minPay) return false;
  if (filters.age !== null && job.minAge > filters.age) return false;
  if (filters.distance === 'remote' && job.distanceKm !== null) return false;
  if (
    typeof filters.distance === 'number' &&
    (job.distanceKm === null || job.distanceKm > filters.distance)
  ) {
    return false;
  }
  return true;
}

function compareJobs(a: Job, b: Job, sort: SortOption) {
  switch (sort) {
    case 'pay':
      return b.payPerHour - a.payPerHour || a.postedDaysAgo - b.postedDaysAgo;
    case 'distance':
      // Remote jobs have no distance, so they go last.
      return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);
    case 'newest':
    default:
      return a.postedDaysAgo - b.postedDaysAgo;
  }
}

export function filterJobs(jobs: Job[], query: string, filters: JobFilters, sort?: SortOption) {
  const result = jobs.filter((job) => matchesFilters(job, filters) && matchesSearch(job, query));
  return sort ? result.sort((a, b) => compareJobs(a, b, sort)) : result;
}

/** Number of filters set in the filter sheet (the category is shown separately as chips). */
export function countSheetFilters(filters: JobFilters) {
  return (
    filters.schedules.length +
    (filters.minPay !== null ? 1 : 0) +
    (filters.distance !== 'any' ? 1 : 0) +
    (filters.age !== null ? 1 : 0)
  );
}
