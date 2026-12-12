export type VerificationStatus = 'verified' | 'pending' | 'not-started';

export type ProfileVisibility = 'everyone' | 'verified' | 'connections';

export type NotificationSettingId = 'jobMatches' | 'applications' | 'messages' | 'weeklyDigest';

export const account = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  phone: '+1 (555) 014-2290',
  birthday: 'Mar 14, 2010',
  age: 16,
  school: 'Lincoln High School',
  memberSince: 'Jun 2025',
  guardian: {
    name: 'Maria Rivera',
    relation: 'Parent',
    status: 'verified' as VerificationStatus,
  },
  idVerification: 'verified' as VerificationStatus,
  workPermit: 'pending' as VerificationStatus,
};

export const jobPreferences = {
  availability: 'After school, Weekends',
  jobTypes: 'Tutoring, Pet & Home, Design',
  maxDistance: 'Within 5 km',
  minPay: '$14/hr',
};

export const notificationSettings: {
  id: NotificationSettingId;
  label: string;
  description: string;
  defaultValue: boolean;
}[] = [
  {
    id: 'jobMatches',
    label: 'New job matches',
    description: 'When a job fits your preferences',
    defaultValue: true,
  },
  {
    id: 'applications',
    label: 'Application updates',
    description: 'Interviews, offers and status changes',
    defaultValue: true,
  },
  {
    id: 'messages',
    label: 'Messages',
    description: 'From employers and connections',
    defaultValue: true,
  },
  {
    id: 'weeklyDigest',
    label: 'Weekly email digest',
    description: 'A summary of new jobs every Sunday',
    defaultValue: false,
  },
];

export const visibilityOptions: { id: ProfileVisibility; label: string }[] = [
  { id: 'everyone', label: 'Everyone' },
  { id: 'verified', label: 'Verified' },
  { id: 'connections', label: 'Connections' },
];

export const visibilityDescriptions: Record<ProfileVisibility, string> = {
  everyone: 'Anyone on TeenWork can see your profile and portfolio.',
  verified: 'Only verified employers and teachers can see your full profile.',
  connections: 'Only people you have connected with can see your full profile.',
};
