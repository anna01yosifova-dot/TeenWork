import type { SymbolViewProps } from 'expo-symbols';

type Icon = SymbolViewProps['name'];

export type PortfolioProfile = {
  name: string;
  headline: string;
  school: string;
  location: string;
  bio: string;
  /** 0–1; how complete the portfolio is. */
  completeness: number;
  nextStep: string;
};

export type PortfolioStat = {
  id: string;
  label: string;
  value: string;
  icon: Icon;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
  color: string;
  icon: Icon;
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  /** Completed through TeenWork, so hours and rating are verified. */
  verified: boolean;
  testimonial?: { quote: string; author: string };
};

export type SkillLevel = 1 | 2 | 3;

export type Skill = {
  id: string;
  name: string;
  level: SkillLevel;
  endorsements: number;
  group: 'Hard skills' | 'Soft skills';
};

export type Badge = {
  id: string;
  title: string;
  description: string;
  icon: Icon;
  color: string;
  /** Earned date, or null if still locked. */
  earnedOn: string | null;
  /** 0–1 progress toward a locked badge. */
  progress?: number;
};

export const portfolioProfile: PortfolioProfile = {
  name: 'Alex Rivera',
  headline: 'High school junior · Aspiring graphic designer',
  school: 'Lincoln High School, Class of 2028',
  location: 'Springfield',
  bio: 'I love making posters, helping younger kids with math, and anything involving dogs. Looking for weekend and after-school work where I can learn new skills.',
  completeness: 0.7,
  nextStep: 'Add a reference to reach 80%',
};

export const portfolioStats: PortfolioStat[] = [
  {
    id: 'jobs',
    label: 'Jobs done',
    value: '6',
    icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
  },
  {
    id: 'hours',
    label: 'Hours',
    value: '84',
    icon: { ios: 'clock.fill', android: 'schedule', web: 'schedule' },
  },
  {
    id: 'rating',
    label: 'Rating',
    value: '4.9',
    icon: { ios: 'star.fill', android: 'star', web: 'star' },
  },
  {
    id: 'badges',
    label: 'Badges',
    value: '4',
    icon: { ios: 'rosette', android: 'workspace_premium', web: 'workspace_premium' },
  },
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'School Fair Poster Series',
    description: 'Designed 5 posters and social graphics for the spring fair. Attendance was up 30% on last year.',
    tags: ['Design', 'Canva', 'Marketing'],
    date: 'Apr 2026',
    color: '#DB2777',
    icon: { ios: 'paintpalette.fill', android: 'palette', web: 'palette' },
  },
  {
    id: 'p2',
    title: 'Neighborhood Dog-Walking Site',
    description: 'Built a simple booking page for my dog-walking clients with a schedule and price list.',
    tags: ['Web', 'Small business'],
    date: 'Jan 2026',
    color: '#16A34A',
    icon: { ios: 'globe', android: 'language', web: 'language' },
  },
  {
    id: 'p3',
    title: 'Math Study Guide',
    description: 'Wrote a 20-page Grade 7 study guide used by my tutoring students and two teachers.',
    tags: ['Writing', 'Tutoring'],
    date: 'Oct 2025',
    color: '#2563EB',
    icon: { ios: 'book.fill', android: 'menu_book', web: 'menu_book' },
  },
  {
    id: 'p4',
    title: 'Food Drive Organizer',
    description: 'Coordinated 12 volunteers and collected 400+ items for the local food bank.',
    tags: ['Leadership', 'Volunteering'],
    date: 'Dec 2025',
    color: '#CA8A04',
    icon: { ios: 'heart.fill', android: 'volunteer_activism', web: 'volunteer_activism' },
  },
];

export const experience: Experience[] = [
  {
    id: 'e1',
    role: 'Dog Walker',
    organization: 'Happy Paws Co.',
    period: 'Sep 2025 – Present',
    description: 'Walk 3–4 dogs every weekday after school. Trusted with house keys and feeding schedules.',
    verified: true,
    testimonial: {
      quote: 'Alex is always on time and our clients ask for them by name.',
      author: 'Jordan Lee, Owner',
    },
  },
  {
    id: 'e2',
    role: 'Math Tutor',
    organization: 'BrightPath Learning',
    period: 'Jun 2025 – Present',
    description: 'Tutor four middle-school students weekly in pre-algebra and fractions.',
    verified: true,
  },
  {
    id: 'e3',
    role: 'Event Setup Volunteer',
    organization: 'City Weekend Market',
    period: 'Summer 2025',
    description: 'Set up booths and signage for 10 weekend markets and helped vendors unload.',
    verified: false,
  },
];

export const skills: Skill[] = [
  { id: 's1', name: 'Graphic design', level: 3, endorsements: 5, group: 'Hard skills' },
  { id: 's2', name: 'Canva', level: 3, endorsements: 3, group: 'Hard skills' },
  { id: 's3', name: 'Math tutoring', level: 2, endorsements: 4, group: 'Hard skills' },
  { id: 's4', name: 'Basic HTML & CSS', level: 1, endorsements: 1, group: 'Hard skills' },
  { id: 's5', name: 'Spanish (conversational)', level: 2, endorsements: 2, group: 'Hard skills' },
  { id: 's6', name: 'Reliability', level: 3, endorsements: 6, group: 'Soft skills' },
  { id: 's7', name: 'Communication', level: 2, endorsements: 4, group: 'Soft skills' },
  { id: 's8', name: 'Teamwork', level: 2, endorsements: 3, group: 'Soft skills' },
  { id: 's9', name: 'Time management', level: 2, endorsements: 2, group: 'Soft skills' },
];

export const badges: Badge[] = [
  {
    id: 'b1',
    title: 'First Gig',
    description: 'Completed your first job',
    icon: { ios: 'flag.fill', android: 'flag', web: 'flag' },
    color: '#2563EB',
    earnedOn: 'Jun 2025',
  },
  {
    id: 'b2',
    title: 'Five-Star Helper',
    description: '5 five-star reviews',
    icon: { ios: 'star.fill', android: 'star', web: 'star' },
    color: '#CA8A04',
    earnedOn: 'Nov 2025',
  },
  {
    id: 'b3',
    title: 'Always On Time',
    description: '20 shifts with no late check-ins',
    icon: { ios: 'clock.fill', android: 'alarm_on', web: 'alarm_on' },
    color: '#16A34A',
    earnedOn: 'Jan 2026',
  },
  {
    id: 'b4',
    title: 'First Aid Basics',
    description: 'Finished the safety course',
    icon: { ios: 'cross.case.fill', android: 'medical_services', web: 'medical_services' },
    color: '#E11D48',
    earnedOn: 'Feb 2026',
  },
  {
    id: 'b5',
    title: '100 Hours',
    description: 'Work 100 verified hours',
    icon: { ios: 'hourglass', android: 'hourglass_top', web: 'hourglass_top' },
    color: '#7C3AED',
    earnedOn: null,
    progress: 0.84,
  },
  {
    id: 'b6',
    title: 'Community Star',
    description: 'Get 3 references',
    icon: { ios: 'person.3.fill', android: 'groups', web: 'groups' },
    color: '#0891B2',
    earnedOn: null,
    progress: 0.33,
  },
];
