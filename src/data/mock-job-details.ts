export type JobDetail = {
  description: string;
  responsibilities: string[];
  requirements: string[];
  /** Skills you'll build; shown as tags. */
  skills: string[];
  hoursPerWeek: string;
  shifts: string;
  /** Some jobs need a work permit for workers under 16 in many areas. */
  workPermitRequired: boolean;
  employer: {
    about: string;
    rating: number;
    reviewCount: number;
    teensHired: number;
    verified: boolean;
  };
};

/** Extra detail for each job in mock-jobs.ts, keyed by job ID. */
export const jobDetails: Record<string, JobDetail> = {
  'job-1': {
    description:
      'Learn to make espresso drinks and help keep our busy downtown café running smoothly. No experience needed — we train you on everything.',
    responsibilities: [
      'Take orders and handle payments at the counter',
      'Prepare coffee, tea and simple food items',
      'Keep the counter, tables and dishes clean',
    ],
    requirements: ['Age 16 or older', 'Friendly and comfortable talking to customers', 'Food handler card (we help you get one)'],
    skills: ['Customer service', 'Cash handling', 'Teamwork'],
    hoursPerWeek: '8–12 hrs/week',
    shifts: 'Weekdays 3:30–6:30pm, Sat or Sun mornings',
    workPermitRequired: true,
    employer: {
      about: 'A neighborhood café known for its pastries and its friendly team, many of whom started here as students.',
      rating: 4.7,
      reviewCount: 38,
      teensHired: 14,
      verified: true,
    },
  },
  'job-2': {
    description:
      'Help middle-school students build confidence in math through one-on-one and small-group sessions at the Northside Library.',
    responsibilities: [
      'Lead 45-minute sessions on fractions, ratios and pre-algebra',
      'Track student progress with simple session notes',
      'Use our worksheets and games to keep sessions fun',
    ],
    requirements: ['Age 15 or older', 'B+ or better in your most recent math class', 'Patience and clear explanations'],
    skills: ['Teaching', 'Communication', 'Leadership'],
    hoursPerWeek: '4–6 hrs/week',
    shifts: 'Mon–Thu, 4:00–6:00pm',
    workPermitRequired: false,
    employer: {
      about: 'A nonprofit tutoring program pairing high schoolers with younger students across Springfield.',
      rating: 4.9,
      reviewCount: 52,
      teensHired: 40,
      verified: true,
    },
  },
  'job-3': {
    description:
      'Walk friendly neighborhood dogs on set routes around Maple Park. Choose the days that fit your schedule.',
    responsibilities: [
      'Walk 2–4 dogs per route for 30–45 minutes',
      'Refill water and leave a quick update for owners in the app',
      'Follow each dog’s care notes',
    ],
    requirements: ['Age 14 or older', 'Comfortable with medium and large dogs', 'Reliable and on time'],
    skills: ['Responsibility', 'Time management', 'Animal care'],
    hoursPerWeek: '3–10 hrs/week',
    shifts: 'Flexible — weekday afternoons and weekend routes',
    workPermitRequired: false,
    employer: {
      about: 'A local pet-care business serving 60+ families. Every walker gets a paid training walk first.',
      rating: 4.8,
      reviewCount: 27,
      teensHired: 9,
      verified: true,
    },
  },
  'job-4': {
    description:
      'Spend your summer outdoors helping run activities for campers aged 7–11 at Lakeside Summer Camp.',
    responsibilities: [
      'Assist senior counselors with games, crafts and swimming',
      'Help campers during meals and transitions',
      'Keep cabins and activity areas tidy',
    ],
    requirements: ['Age 15 or older', 'Basic swimming ability', 'First aid course (provided before camp starts)'],
    skills: ['Leadership', 'Working with kids', 'Teamwork'],
    hoursPerWeek: '30 hrs/week',
    shifts: 'Mon–Fri, 9:00am–3:00pm, late June to mid-August',
    workPermitRequired: true,
    employer: {
      about: 'A day camp on the lake running for over 25 years, with a junior counselor program for teens.',
      rating: 4.6,
      reviewCount: 44,
      teensHired: 22,
      verified: true,
    },
  },
  'job-5': {
    description:
      'Help unpack new books, restock shelves and set up displays at a cozy independent bookshop in Old Town.',
    responsibilities: [
      'Unbox deliveries and check them against the order list',
      'Shelve books and keep sections neat',
      'Help customers find what they are looking for',
    ],
    requirements: ['Age 16 or older', 'Able to lift boxes up to 10 kg', 'Attention to detail'],
    skills: ['Organization', 'Customer service', 'Inventory'],
    hoursPerWeek: '6–8 hrs/week',
    shifts: 'Saturdays 10:00am–4:00pm',
    workPermitRequired: true,
    employer: {
      about: 'An independent bookshop that hosts author readings and a teen book club.',
      rating: 4.8,
      reviewCount: 19,
      teensHired: 6,
      verified: true,
    },
  },
  'job-6': {
    description:
      'Help a small design studio plan and create posts for its clients’ social media accounts. Fully remote.',
    responsibilities: [
      'Draft captions and simple graphics in Canva',
      'Schedule posts using our planning calendar',
      'Join a 20-minute video check-in each week',
    ],
    requirements: ['Age 16 or older', 'Some design or social media experience', 'Laptop and reliable internet'],
    skills: ['Graphic design', 'Marketing', 'Writing'],
    hoursPerWeek: '5 hrs/week',
    shifts: 'Flexible — work whenever suits you',
    workPermitRequired: false,
    employer: {
      about: 'A three-person branding studio that mentors a student intern every semester.',
      rating: 4.9,
      reviewCount: 11,
      teensHired: 5,
      verified: true,
    },
  },
  'job-7': {
    description:
      'Join the crew that sets up the City Weekend Market before it opens — tents, tables, signs and all.',
    responsibilities: [
      'Set up and take down vendor tents and tables',
      'Place signage and direct early vendors',
      'Help keep walkways clear and tidy',
    ],
    requirements: ['Age 14 or older', 'Comfortable with physical work outdoors', 'Early riser'],
    skills: ['Teamwork', 'Event planning', 'Reliability'],
    hoursPerWeek: '5–10 hrs/week',
    shifts: 'Saturdays and Sundays, 6:30–9:00am and 3:00–5:00pm',
    workPermitRequired: false,
    employer: {
      about: 'A weekly farmers’ and makers’ market with over 80 local vendors.',
      rating: 4.5,
      reviewCount: 31,
      teensHired: 18,
      verified: true,
    },
  },
  'job-8': {
    description:
      'Water, repot and care for plants at a family-run garden center, and help customers carry purchases to their cars.',
    responsibilities: [
      'Water and check plants for pests',
      'Repot seedlings and label prices',
      'Help customers load their purchases',
    ],
    requirements: ['Age 14 or older', 'Happy working outside', 'No experience needed'],
    skills: ['Plant care', 'Customer service', 'Responsibility'],
    hoursPerWeek: '6–15 hrs/week',
    shifts: 'Weekdays 4:00–6:00pm; full days in summer',
    workPermitRequired: true,
    employer: {
      about: 'A family-owned nursery growing native plants since 1998.',
      rating: 4.7,
      reviewCount: 24,
      teensHired: 11,
      verified: true,
    },
  },
  'job-9': {
    description:
      'Read stories with early readers over video calls and help them practice sounding out new words.',
    responsibilities: [
      'Host 30-minute reading sessions with kids aged 5–8',
      'Use our story library and reading games',
      'Write a short note after each session',
    ],
    requirements: ['Age 15 or older', 'Clear reading voice and patience', 'Quiet space and a device with a camera'],
    skills: ['Communication', 'Teaching', 'Patience'],
    hoursPerWeek: '2–4 hrs/week',
    shifts: 'Weekdays 4:00–7:00pm, Saturday mornings',
    workPermitRequired: false,
    employer: {
      about: 'An online literacy program with trained, background-checked staff supervising every session.',
      rating: 4.8,
      reviewCount: 36,
      teensHired: 30,
      verified: true,
    },
  },
  'job-10': {
    description:
      'Look after two kids (ages 4 and 7) on weekend evenings while their parents are out.',
    responsibilities: [
      'Play games, make a simple dinner and help with bedtime',
      'Follow the family’s house rules and routines',
      'Text a quick update if anything comes up',
    ],
    requirements: ['Age 15 or older', 'Babysitting or first aid course preferred', 'References from a teacher or family'],
    skills: ['Childcare', 'Responsibility', 'Problem solving'],
    hoursPerWeek: '4–8 hrs/week',
    shifts: 'Fri or Sat evenings, 6:00–10:00pm',
    workPermitRequired: false,
    employer: {
      about: 'A local family who has used TeenWork for babysitters since 2025.',
      rating: 5.0,
      reviewCount: 4,
      teensHired: 2,
      verified: true,
    },
  },
};
