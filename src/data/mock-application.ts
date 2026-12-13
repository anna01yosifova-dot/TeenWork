import type { Job } from '@/data/mock-jobs';

export type ScreeningQuestion = {
  id: string;
  text: string;
  /** yes-no shows Yes/No buttons; choice shows the given options. */
  type: 'yes-no' | 'choice';
  options?: string[];
};

export const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type Weekday = (typeof weekdays)[number];

export const timeSlots = ['Mornings', 'Afternoons', 'Evenings'] as const;
export type TimeSlot = (typeof timeSlots)[number];

export const startOptions = ['As soon as possible', 'Next week', 'In 2 weeks', 'Summer break'] as const;
export type StartOption = (typeof startOptions)[number];

export const hoursOptions = ['Up to 5', '5–10', '10–15', '15+'] as const;
export type HoursOption = (typeof hoursOptions)[number];

const commonQuestions: ScreeningQuestion[] = [
  {
    id: 'transport',
    text: 'How will you get to work?',
    type: 'choice',
    options: ['Walk or bike', 'Public transit', 'Family drives me', 'Not needed (remote)'],
  },
];

/** Screening questions employers ask, by job category. */
export const questionsByCategory: Record<Job['category'], ScreeningQuestion[]> = {
  food: [
    { id: 'customers', text: 'Are you comfortable serving customers at a busy counter?', type: 'yes-no' },
    { id: 'foodCard', text: 'Do you already have a food handler card?', type: 'yes-no' },
    ...commonQuestions,
  ],
  tutoring: [
    {
      id: 'grade',
      text: 'What was your grade in your most recent math class?',
      type: 'choice',
      options: ['A', 'B+', 'B', 'Below B'],
    },
    { id: 'kids', text: 'Have you helped younger students before?', type: 'yes-no' },
    ...commonQuestions,
  ],
  care: [
    { id: 'animalsKids', text: 'Are you comfortable with pets and/or young children?', type: 'yes-no' },
    { id: 'firstAid', text: 'Have you completed a first aid or babysitting course?', type: 'yes-no' },
    ...commonQuestions,
  ],
  events: [
    { id: 'outdoors', text: 'Are you OK working outdoors and lifting light equipment?', type: 'yes-no' },
    { id: 'swim', text: 'Can you swim? (needed for some camp activities)', type: 'yes-no' },
    ...commonQuestions,
  ],
  retail: [
    { id: 'lift', text: 'Can you lift boxes up to 10 kg?', type: 'yes-no' },
    { id: 'customersRetail', text: 'Are you comfortable helping customers find things?', type: 'yes-no' },
    ...commonQuestions,
  ],
  remote: [
    { id: 'device', text: 'Do you have a laptop or tablet and reliable internet?', type: 'yes-no' },
    { id: 'quietSpace', text: 'Do you have a quiet place to work from?', type: 'yes-no' },
  ],
};

/** Tap-to-insert starters for the cover message. */
export const messageStarters = [
  "I'm interested in this job because ",
  'One thing I’m good at is ',
  'In my free time I ',
  "I'm available to start ",
];

export const MESSAGE_MIN_LENGTH = 40;
export const MESSAGE_MAX_LENGTH = 500;
