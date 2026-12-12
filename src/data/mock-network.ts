import type { SymbolViewProps } from 'expo-symbols';

export type Relationship = 'employer' | 'mentor' | 'teacher' | 'peer';

export type Person = {
  id: string;
  name: string;
  role: string;
  organization: string;
  relationship: Relationship;
  mutualConnections: number;
  /** Employer and teacher accounts verified by TeenWork. */
  verified: boolean;
  avatarColor: string;
};

export type ConnectionRequest = {
  id: string;
  person: Person;
  message?: string;
  sentAgo: string;
};

export type Suggestion = {
  id: string;
  person: Person;
  reason: string;
};

export type NetworkOpportunity = {
  id: string;
  /** Refers to a job in mock-jobs.ts. */
  jobId: string;
  /** Refers to a person in `connections`. */
  referrerId: string;
  note: string;
  postedAgo: string;
};

export const relationshipFilters: {
  id: Relationship | 'all';
  label: string;
  icon: SymbolViewProps['name'];
}[] = [
  { id: 'all', label: 'All', icon: { ios: 'person.3', android: 'groups', web: 'groups' } },
  {
    id: 'employer',
    label: 'Employers',
    icon: { ios: 'building.2', android: 'store', web: 'store' },
  },
  { id: 'mentor', label: 'Mentors', icon: { ios: 'lightbulb', android: 'lightbulb', web: 'lightbulb' } },
  {
    id: 'teacher',
    label: 'Teachers',
    icon: { ios: 'graduationcap', android: 'school', web: 'school' },
  },
  { id: 'peer', label: 'Peers', icon: { ios: 'person.2', android: 'group', web: 'group' } },
];

export const relationshipLabels: Record<Relationship, string> = {
  employer: 'Employer',
  mentor: 'Mentor',
  teacher: 'Teacher',
  peer: 'Peer',
};

export const connections: Person[] = [
  {
    id: 'c1',
    name: 'Jordan Lee',
    role: 'Owner',
    organization: 'Happy Paws Co.',
    relationship: 'employer',
    mutualConnections: 4,
    verified: true,
    avatarColor: '#16A34A',
  },
  {
    id: 'c2',
    name: 'Priya Shah',
    role: 'Program Lead',
    organization: 'BrightPath Learning',
    relationship: 'employer',
    mutualConnections: 6,
    verified: true,
    avatarColor: '#2563EB',
  },
  {
    id: 'c3',
    name: 'Ms. Carter',
    role: 'Art Teacher',
    organization: 'Lincoln High School',
    relationship: 'teacher',
    mutualConnections: 12,
    verified: true,
    avatarColor: '#DB2777',
  },
  {
    id: 'c4',
    name: 'Marcus Bell',
    role: 'Market Coordinator',
    organization: 'City Weekend Market',
    relationship: 'employer',
    mutualConnections: 2,
    verified: true,
    avatarColor: '#CA8A04',
  },
  {
    id: 'c5',
    name: 'Dana Okafor',
    role: 'Graphic Designer',
    organization: 'Pixel & Pine Studio',
    relationship: 'mentor',
    mutualConnections: 1,
    verified: true,
    avatarColor: '#7C3AED',
  },
  {
    id: 'c6',
    name: 'Sam Torres',
    role: 'Student',
    organization: 'Lincoln High School',
    relationship: 'peer',
    mutualConnections: 18,
    verified: false,
    avatarColor: '#0891B2',
  },
  {
    id: 'c7',
    name: 'Mia Chen',
    role: 'Junior Counselor',
    organization: 'Lakeside Summer Camp',
    relationship: 'peer',
    mutualConnections: 9,
    verified: false,
    avatarColor: '#E11D48',
  },
  {
    id: 'c8',
    name: 'Mr. Alvarez',
    role: 'Career Counselor',
    organization: 'Lincoln High School',
    relationship: 'mentor',
    mutualConnections: 21,
    verified: true,
    avatarColor: '#15803D',
  },
];

export const connectionRequests: ConnectionRequest[] = [
  {
    id: 'r1',
    person: {
      id: 'p-r1',
      name: 'Elena Novak',
      role: 'Store Manager',
      organization: 'Corner Bookshop',
      relationship: 'employer',
      mutualConnections: 3,
      verified: true,
      avatarColor: '#7C3AED',
    },
    message: 'Saw your poster work at the school fair. We could use help with weekend displays!',
    sentAgo: '2h ago',
  },
  {
    id: 'r2',
    person: {
      id: 'p-r2',
      name: 'Leo Park',
      role: 'Student',
      organization: 'Lincoln High School',
      relationship: 'peer',
      mutualConnections: 11,
      verified: false,
      avatarColor: '#0891B2',
    },
    sentAgo: '1d ago',
  },
];

export const suggestions: Suggestion[] = [
  {
    id: 's1',
    person: {
      id: 'p-s1',
      name: 'Grace Kim',
      role: 'Owner',
      organization: 'Bean There Café',
      relationship: 'employer',
      mutualConnections: 5,
      verified: true,
      avatarColor: '#C2410C',
    },
    reason: 'Hiring near you',
  },
  {
    id: 's2',
    person: {
      id: 'p-s2',
      name: 'Omar Haddad',
      role: 'Head Gardener',
      organization: 'Green Thumb Nursery',
      relationship: 'employer',
      mutualConnections: 2,
      verified: true,
      avatarColor: '#15803D',
    },
    reason: 'Knows Jordan Lee',
  },
  {
    id: 's3',
    person: {
      id: 'p-s3',
      name: 'Ava Brooks',
      role: 'Student',
      organization: 'Lincoln High School',
      relationship: 'peer',
      mutualConnections: 14,
      verified: false,
      avatarColor: '#DB2777',
    },
    reason: '14 mutual connections',
  },
  {
    id: 's4',
    person: {
      id: 'p-s4',
      name: 'Noah Fischer',
      role: 'Coding Club Mentor',
      organization: 'Springfield Library',
      relationship: 'mentor',
      mutualConnections: 3,
      verified: true,
      avatarColor: '#4F46E5',
    },
    reason: 'Matches your skills',
  },
];

export const networkOpportunities: NetworkOpportunity[] = [
  {
    id: 'o1',
    jobId: 'job-3',
    referrerId: 'c1',
    note: "We're adding weekend routes. I'd happily refer you, Alex!",
    postedAgo: '3h ago',
  },
  {
    id: 'o2',
    jobId: 'job-6',
    referrerId: 'c5',
    note: 'Our studio needs help with posts. Your design work would be a great fit.',
    postedAgo: '1d ago',
  },
  {
    id: 'o3',
    jobId: 'job-7',
    referrerId: 'c4',
    note: 'Need a few more hands for the holiday market setup.',
    postedAgo: '2d ago',
  },
];
