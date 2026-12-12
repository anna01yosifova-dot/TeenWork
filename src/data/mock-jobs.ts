import type { SymbolViewProps } from 'expo-symbols';

export type EmployerCategoryId =
  | 'all'
  | 'retail'
  | 'food'
  | 'tutoring'
  | 'care'
  | 'events'
  | 'remote';

export type EmployerCategory = {
  id: EmployerCategoryId;
  label: string;
  icon: SymbolViewProps['name'];
};

export type Schedule = 'After school' | 'Weekends' | 'Summer' | 'Flexible';

export type Job = {
  id: string;
  title: string;
  employer: string;
  category: Exclude<EmployerCategoryId, 'all'>;
  payPerHour: number;
  location: string;
  distanceKm: number | null; // null for remote jobs
  schedule: Schedule[];
  minAge: number;
  postedDaysAgo: number;
  /** Background color for the employer's initials avatar. */
  brandColor: string;
};

export const currentUser = {
  firstName: 'Alex',
};

export const employerCategories: EmployerCategory[] = [
  { id: 'all', label: 'All', icon: { ios: 'square.grid.2x2', android: 'apps', web: 'apps' } },
  { id: 'retail', label: 'Retail', icon: { ios: 'bag', android: 'shopping_bag', web: 'shopping_bag' } },
  {
    id: 'food',
    label: 'Cafés & Food',
    icon: { ios: 'cup.and.saucer', android: 'local_cafe', web: 'local_cafe' },
  },
  { id: 'tutoring', label: 'Tutoring', icon: { ios: 'book', android: 'menu_book', web: 'menu_book' } },
  { id: 'care', label: 'Pet & Home', icon: { ios: 'pawprint', android: 'pets', web: 'pets' } },
  {
    id: 'events',
    label: 'Camps & Events',
    icon: { ios: 'sun.max', android: 'wb_sunny', web: 'wb_sunny' },
  },
  { id: 'remote', label: 'Remote', icon: { ios: 'laptopcomputer', android: 'laptop', web: 'laptop' } },
];

export const jobs: Job[] = [
  {
    id: 'job-1',
    title: 'Barista Trainee',
    employer: 'Bean There Café',
    category: 'food',
    payPerHour: 14,
    location: 'Downtown',
    distanceKm: 1.2,
    schedule: ['After school', 'Weekends'],
    minAge: 16,
    postedDaysAgo: 0,
    brandColor: '#C2410C',
  },
  {
    id: 'job-2',
    title: 'Math Tutor (Grades 5–8)',
    employer: 'BrightPath Learning',
    category: 'tutoring',
    payPerHour: 18,
    location: 'Northside Library',
    distanceKm: 2.8,
    schedule: ['After school'],
    minAge: 15,
    postedDaysAgo: 1,
    brandColor: '#2563EB',
  },
  {
    id: 'job-3',
    title: 'Dog Walker',
    employer: 'Happy Paws Co.',
    category: 'care',
    payPerHour: 15,
    location: 'Maple Park',
    distanceKm: 0.6,
    schedule: ['Flexible'],
    minAge: 14,
    postedDaysAgo: 2,
    brandColor: '#16A34A',
  },
  {
    id: 'job-4',
    title: 'Junior Camp Counselor',
    employer: 'Lakeside Summer Camp',
    category: 'events',
    payPerHour: 13,
    location: 'Lakeside',
    distanceKm: 9.4,
    schedule: ['Summer'],
    minAge: 15,
    postedDaysAgo: 3,
    brandColor: '#0891B2',
  },
  {
    id: 'job-5',
    title: 'Stock Associate',
    employer: 'Corner Bookshop',
    category: 'retail',
    payPerHour: 13.5,
    location: 'Old Town',
    distanceKm: 1.9,
    schedule: ['Weekends'],
    minAge: 16,
    postedDaysAgo: 4,
    brandColor: '#7C3AED',
  },
  {
    id: 'job-6',
    title: 'Social Media Assistant',
    employer: 'Pixel & Pine Studio',
    category: 'remote',
    payPerHour: 16,
    location: 'Remote',
    distanceKm: null,
    schedule: ['Flexible'],
    minAge: 16,
    postedDaysAgo: 1,
    brandColor: '#DB2777',
  },
  {
    id: 'job-7',
    title: 'Event Setup Crew',
    employer: 'City Weekend Market',
    category: 'events',
    payPerHour: 15,
    location: 'Riverside Plaza',
    distanceKm: 3.5,
    schedule: ['Weekends'],
    minAge: 14,
    postedDaysAgo: 6,
    brandColor: '#CA8A04',
  },
  {
    id: 'job-8',
    title: 'Plant Care Helper',
    employer: 'Green Thumb Nursery',
    category: 'retail',
    payPerHour: 14,
    location: 'Westfield',
    distanceKm: 4.1,
    schedule: ['After school', 'Summer'],
    minAge: 14,
    postedDaysAgo: 0,
    brandColor: '#15803D',
  },
  {
    id: 'job-9',
    title: 'Online Reading Buddy',
    employer: 'StoryTime Online',
    category: 'remote',
    payPerHour: 15,
    location: 'Remote',
    distanceKm: null,
    schedule: ['After school', 'Weekends'],
    minAge: 15,
    postedDaysAgo: 2,
    brandColor: '#4F46E5',
  },
  {
    id: 'job-10',
    title: 'Babysitter',
    employer: 'The Nguyen Family',
    category: 'care',
    payPerHour: 17,
    location: 'Elm Street',
    distanceKm: 0.9,
    schedule: ['Weekends', 'Flexible'],
    minAge: 15,
    postedDaysAgo: 5,
    brandColor: '#E11D48',
  },
];
