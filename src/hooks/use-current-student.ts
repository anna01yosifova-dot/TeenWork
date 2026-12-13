import { account, type VerificationStatus } from '@/data/mock-account';
import { useSession, type Session } from '@/hooks/use-session';

export type CurrentStudent = {
  name: string;
  firstName: string;
  email: string;
  phone: string;
  age: number;
  school: string;
  memberSince: string;
  /** null when the student is 18+ and doesn't need a guardian. */
  guardian: { name: string; relation: string; status: VerificationStatus } | null;
  idVerification: VerificationStatus;
  workPermit: VerificationStatus;
};

const mockStudent: CurrentStudent = {
  name: account.name,
  firstName: account.name.split(' ')[0],
  email: account.email,
  phone: account.phone,
  age: account.age,
  school: account.school,
  memberSince: account.memberSince,
  guardian: account.guardian,
  idVerification: account.idVerification,
  workPermit: account.workPermit,
};

function thisMonth() {
  return new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/** The registered student, or the mock student when browsing without onboarding. */
export function getCurrentStudent(session: Session): CurrentStudent {
  if (session.role !== 'student') return mockStudent;

  const { profile } = session;
  return {
    name: `${profile.firstName} ${profile.lastName}`,
    firstName: profile.firstName,
    email: profile.email,
    phone: '',
    age: profile.age,
    school: profile.school,
    memberSince: thisMonth(),
    // A new guardian hasn't approved the account yet.
    guardian: profile.guardian
      ? { name: profile.guardian.name, relation: profile.guardian.relation, status: 'pending' }
      : null,
    idVerification: 'not-started',
    workPermit: 'not-started',
  };
}

export function useCurrentStudent() {
  return getCurrentStudent(useSession());
}
