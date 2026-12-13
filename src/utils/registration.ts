import type { Schedule } from '@/data/mock-jobs';

export type Role = 'student' | 'employer';

export const MIN_STUDENT_AGE = 14;
export const MAX_STUDENT_AGE = 19;
/** Students under this age need a linked parent or guardian. */
export const GUARDIAN_REQUIRED_UNDER = 18;

export const grades = ['9th', '10th', '11th', '12th', 'Other'] as const;
export const guardianRelations = ['Parent', 'Guardian', 'Other'] as const;
export const studentInterests = [
  'Retail',
  'Cafés & Food',
  'Tutoring',
  'Pet & Home',
  'Camps & Events',
  'Remote',
] as const;
export const availabilityOptions: Schedule[] = ['After school', 'Weekends', 'Summer', 'Flexible'];

export const businessTypes = [
  'Retail',
  'Café / Restaurant',
  'Tutoring / Education',
  'Pet & Home care',
  'Camps & Events',
  'Online / Remote',
  'Family / Household',
  'Other',
] as const;
export const teamSizes = ['Just me', '2–10', '11–50', '50+'] as const;

export type StudentDraft = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  birthMonth: string;
  birthDay: string;
  birthYear: string;
  school: string;
  grade: (typeof grades)[number] | null;
  city: string;
  guardianName: string;
  guardianEmail: string;
  guardianRelation: (typeof guardianRelations)[number] | null;
  interests: (typeof studentInterests)[number][];
  availability: Schedule[];
  acceptedTerms: boolean;
};

export type EmployerDraft = {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  businessName: string;
  businessType: (typeof businessTypes)[number] | null;
  city: string;
  website: string;
  teamSize: (typeof teamSizes)[number] | null;
  agreeLaborLaws: boolean;
  agreeSafety: boolean;
  agreeVerification: boolean;
};

export type StudentProfile = {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  school: string;
  grade: string;
  city: string;
  guardian: { name: string; email: string; relation: string } | null;
  interests: string[];
  availability: Schedule[];
};

export type EmployerProfile = {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  city: string;
  website: string;
  teamSize: string;
};

export type FieldErrors = Partial<Record<string, string>>;

export const emptyStudentDraft: StudentDraft = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  birthMonth: '',
  birthDay: '',
  birthYear: '',
  school: '',
  grade: null,
  city: '',
  guardianName: '',
  guardianEmail: '',
  guardianRelation: null,
  interests: [],
  availability: [],
  acceptedTerms: false,
};

export const emptyEmployerDraft: EmployerDraft = {
  fullName: '',
  email: '',
  password: '',
  phone: '',
  businessName: '',
  businessType: null,
  city: '',
  website: '',
  teamSize: null,
  agreeLaborLaws: false,
  agreeSafety: false,
  agreeVerification: false,
};

// ---------- Steps ----------

export type StudentStepId = 'account' | 'about' | 'guardian' | 'interests';
export type EmployerStepId = 'account' | 'business' | 'agreements';

const studentStepTitles: Record<StudentStepId, string> = {
  account: 'Create your account',
  about: 'About you',
  guardian: 'Parent or guardian',
  interests: 'What interests you?',
};

const employerStepTitles: Record<EmployerStepId, string> = {
  account: 'Your details',
  business: 'Your business',
  agreements: 'Safety & verification',
};

/** The guardian step only appears for students under 18 (or before age is known). */
export function getStudentSteps(draft: StudentDraft) {
  const age = getAge(draft);
  const ids: StudentStepId[] =
    age !== null && age >= GUARDIAN_REQUIRED_UNDER
      ? ['account', 'about', 'interests']
      : ['account', 'about', 'guardian', 'interests'];
  return ids.map((id) => ({ id, title: studentStepTitles[id] }));
}

export function getEmployerSteps() {
  return (['account', 'business', 'agreements'] as const).map((id) => ({
    id,
    title: employerStepTitles[id],
  }));
}

// ---------- Validation ----------

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim()) ? undefined : 'Enter a valid email address.';
}

function validatePassword(value: string) {
  if (value.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Include at least one letter and one number.';
  return undefined;
}

function required(value: string, message: string) {
  return value.trim() ? undefined : message;
}

/** Age in whole years from the draft's birth date, or null if the date is incomplete or invalid. */
export function getAge(draft: Pick<StudentDraft, 'birthMonth' | 'birthDay' | 'birthYear'>, today = new Date()) {
  const month = Number(draft.birthMonth);
  const day = Number(draft.birthDay);
  const year = Number(draft.birthYear);
  if (!month || !day || draft.birthYear.length !== 4) return null;

  const birth = new Date(year, month - 1, day);
  // Reject impossible dates like Feb 30 (Date rolls them over).
  if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day) {
    return null;
  }
  if (birth > today) return null;

  let age = today.getFullYear() - year;
  const hadBirthday =
    today.getMonth() > month - 1 || (today.getMonth() === month - 1 && today.getDate() >= day);
  if (!hadBirthday) age -= 1;
  return age;
}

function clean(errors: FieldErrors) {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as FieldErrors;
}

export function validateStudentStep(step: StudentStepId, draft: StudentDraft): FieldErrors {
  switch (step) {
    case 'account':
      return clean({
        firstName: required(draft.firstName, 'Enter your first name.'),
        lastName: required(draft.lastName, 'Enter your last name.'),
        email: validateEmail(draft.email),
        password: validatePassword(draft.password),
      });
    case 'about': {
      const age = getAge(draft);
      let birthDate: string | undefined;
      if (age === null) birthDate = 'Enter a valid date of birth.';
      else if (age < MIN_STUDENT_AGE)
        birthDate = `You need to be at least ${MIN_STUDENT_AGE} to join TeenWork.`;
      else if (age > MAX_STUDENT_AGE)
        birthDate = `Student accounts are for ages ${MIN_STUDENT_AGE}–${MAX_STUDENT_AGE}. Hiring? Go back and choose Employer.`;
      return clean({
        birthDate,
        school: required(draft.school, 'Enter your school.'),
        grade: draft.grade ? undefined : 'Choose your grade.',
        city: required(draft.city, 'Enter your city or town.'),
      });
    }
    case 'guardian': {
      let guardianEmail = validateEmail(draft.guardianEmail);
      if (!guardianEmail && draft.guardianEmail.trim().toLowerCase() === draft.email.trim().toLowerCase()) {
        guardianEmail = "Use your guardian's own email, not yours.";
      }
      return clean({
        guardianName: required(draft.guardianName, "Enter your guardian's name."),
        guardianEmail,
        guardianRelation: draft.guardianRelation ? undefined : 'Choose how they are related to you.',
      });
    }
    case 'interests':
      return clean({
        interests: draft.interests.length > 0 ? undefined : 'Pick at least one kind of job.',
        acceptedTerms: draft.acceptedTerms ? undefined : 'Please accept the terms to continue.',
      });
  }
}

export function validateEmployerStep(step: EmployerStepId, draft: EmployerDraft): FieldErrors {
  switch (step) {
    case 'account':
      return clean({
        fullName: required(draft.fullName, 'Enter your full name.'),
        email: validateEmail(draft.email),
        password: validatePassword(draft.password),
        phone:
          draft.phone.replace(/\D/g, '').length >= 7 ? undefined : 'Enter a phone number.',
      });
    case 'business':
      return clean({
        businessName: required(draft.businessName, 'Enter your business or family name.'),
        businessType: draft.businessType ? undefined : 'Choose a business type.',
        city: required(draft.city, 'Enter where the work takes place.'),
        website:
          draft.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]+$/.test(draft.website.trim())
            ? 'Enter a valid website, or leave it blank.'
            : undefined,
        teamSize: draft.teamSize ? undefined : 'Choose your team size.',
      });
    case 'agreements':
      return clean({
        agreeLaborLaws: draft.agreeLaborLaws ? undefined : 'Required to hire students.',
        agreeSafety: draft.agreeSafety ? undefined : 'Required to hire students.',
        agreeVerification: draft.agreeVerification ? undefined : 'Required to hire students.',
      });
  }
}

// ---------- Profiles ----------

export function toStudentProfile(draft: StudentDraft): StudentProfile {
  const age = getAge(draft) ?? 0;
  return {
    firstName: draft.firstName.trim(),
    lastName: draft.lastName.trim(),
    email: draft.email.trim(),
    age,
    school: draft.school.trim(),
    grade: draft.grade ?? '',
    city: draft.city.trim(),
    guardian:
      age < GUARDIAN_REQUIRED_UNDER
        ? {
            name: draft.guardianName.trim(),
            email: draft.guardianEmail.trim(),
            relation: draft.guardianRelation ?? 'Guardian',
          }
        : null,
    interests: draft.interests,
    availability: draft.availability,
  };
}

export function toEmployerProfile(draft: EmployerDraft): EmployerProfile {
  return {
    fullName: draft.fullName.trim(),
    email: draft.email.trim(),
    phone: draft.phone.trim(),
    businessName: draft.businessName.trim(),
    businessType: draft.businessType ?? 'Other',
    city: draft.city.trim(),
    website: draft.website.trim(),
    teamSize: draft.teamSize ?? '',
  };
}
