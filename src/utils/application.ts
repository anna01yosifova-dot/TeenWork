import {
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  questionsByCategory,
  type HoursOption,
  type StartOption,
  type TimeSlot,
  type Weekday,
} from '@/data/mock-application';
import type { Job } from '@/data/mock-jobs';
import { experience, projects } from '@/data/mock-portfolio';

export type ApplicationDraft = {
  name: string;
  email: string;
  phone: string;
  days: Weekday[];
  timeSlots: TimeSlot[];
  start: StartOption | null;
  hours: HoursOption | null;
  answers: Record<string, string>;
  message: string;
  projectIds: string[];
  experienceIds: string[];
  confirmed: boolean;
};

export const applicationSteps = [
  { id: 'about', title: 'About you' },
  { id: 'availability', title: 'Availability' },
  { id: 'questions', title: 'Questions' },
  { id: 'message', title: 'Message & portfolio' },
  { id: 'review', title: 'Review' },
] as const;

export type ApplicationStepId = (typeof applicationSteps)[number]['id'];

export type StepErrors = Partial<Record<string, string>>;

/** The applicant's contact details used to pre-fill the form. */
export type ContactInfo = { name: string; email: string; phone: string };

/** Starts from the user's profile, with verified experience and two projects attached. */
export function createDraft(contact: ContactInfo): ApplicationDraft {
  return {
    name: contact.name,
    email: contact.email,
    phone: contact.phone,
    days: [],
    timeSlots: [],
    start: null,
    hours: null,
    answers: {},
    message: '',
    projectIds: projects.slice(0, 2).map((p) => p.id),
    experienceIds: experience.filter((e) => e.verified).map((e) => e.id),
    confirmed: false,
  };
}

export function getQuestions(job: Job) {
  return questionsByCategory[job.category];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Field errors for one step; an empty object means the step is complete. */
export function validateStep(step: ApplicationStepId, draft: ApplicationDraft, job: Job): StepErrors {
  const errors: StepErrors = {};

  switch (step) {
    case 'about':
      if (!draft.name.trim()) errors.name = 'Enter your full name.';
      if (!EMAIL_PATTERN.test(draft.email.trim())) errors.email = 'Enter a valid email address.';
      if (draft.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number.';
      break;
    case 'availability':
      if (draft.days.length === 0) errors.days = 'Pick at least one day.';
      if (draft.timeSlots.length === 0) errors.timeSlots = 'Pick at least one time of day.';
      if (!draft.start) errors.start = 'Choose when you can start.';
      if (!draft.hours) errors.hours = 'Choose how many hours you want.';
      break;
    case 'questions':
      for (const question of getQuestions(job)) {
        if (!draft.answers[question.id]) errors[question.id] = 'Please answer this question.';
      }
      break;
    case 'message': {
      const length = draft.message.trim().length;
      if (length < MESSAGE_MIN_LENGTH) {
        errors.message = `Write at least ${MESSAGE_MIN_LENGTH} characters (${length} so far).`;
      } else if (length > MESSAGE_MAX_LENGTH) {
        errors.message = `Keep it under ${MESSAGE_MAX_LENGTH} characters.`;
      }
      break;
    }
    case 'review':
      if (!draft.confirmed) errors.confirmed = 'Please confirm your information is accurate.';
      break;
  }

  return errors;
}

/** Whether the draft differs from a fresh one, used to confirm before discarding. */
export function isDraftDirty(draft: ApplicationDraft, contact: ContactInfo) {
  return JSON.stringify(draft) !== JSON.stringify(createDraft(contact));
}
