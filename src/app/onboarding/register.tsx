import { Redirect, router, Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StepProgress } from '@/components/apply/step-progress';
import { EmployerStep } from '@/components/onboarding/employer-steps';
import { RegistrationComplete } from '@/components/onboarding/registration-complete';
import { StudentStep } from '@/components/onboarding/student-steps';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { completeEmployerOnboarding, completeStudentOnboarding } from '@/hooks/use-session';
import { useTheme } from '@/hooks/use-theme';
import {
  emptyEmployerDraft,
  emptyStudentDraft,
  getEmployerSteps,
  getStudentSteps,
  toEmployerProfile,
  toStudentProfile,
  validateEmployerStep,
  validateStudentStep,
  type EmployerDraft,
  type EmployerStepId,
  type StudentDraft,
  type StudentStepId,
} from '@/utils/registration';

export default function RegisterScreen() {
  const { role } = useLocalSearchParams<{ role?: string }>();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const [stepIndex, setStepIndex] = useState(0);
  const [studentDraft, setStudentDraft] = useState<StudentDraft>(emptyStudentDraft);
  const [employerDraft, setEmployerDraft] = useState<EmployerDraft>(emptyEmployerDraft);
  // Errors are only shown after the user tries to continue from a step.
  const [showErrors, setShowErrors] = useState(false);
  const [done, setDone] = useState(false);

  if (role !== 'student' && role !== 'employer') {
    return <Redirect href="/onboarding/role" />;
  }
  const isStudent = role === 'student';

  const steps = isStudent ? getStudentSteps(studentDraft) : getEmployerSteps();
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const isLastStep = stepIndex >= steps.length - 1;

  const currentErrors = () =>
    isStudent
      ? validateStudentStep(step.id as StudentStepId, studentDraft)
      : validateEmployerStep(step.id as EmployerStepId, employerDraft);
  const errors = showErrors ? currentErrors() : {};

  const goToStep = (index: number) => {
    setStepIndex(index);
    setShowErrors(false);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const back = () => (stepIndex === 0 ? router.back() : goToStep(stepIndex - 1));

  const next = () => {
    if (Object.keys(currentErrors()).length > 0) {
      setShowErrors(true);
      return;
    }
    if (isLastStep) {
      setDone(true);
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    } else {
      goToStep(stepIndex + 1);
    }
  };

  // Finishing onboarding flips the root route guards, which swaps in the student or employer app.
  const finish = () => {
    if (isStudent) completeStudentOnboarding(toStudentProfile(studentDraft));
    else completeEmployerOnboarding(toEmployerProfile(employerDraft));
  };

  const studentProfile = isStudent ? toStudentProfile(studentDraft) : null;

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: done ? '' : isStudent ? 'Student sign-up' : 'Employer sign-up',
          // Our Back button walks back through steps instead of leaving the form.
          gestureEnabled: false,
          headerLeft: done
            ? () => null
            : () => (
                <Pressable
                  onPress={back}
                  hitSlop={10}
                  accessibilityRole="button"
                  style={({ pressed }) => pressed && styles.pressed}>
                  <ThemedText style={{ color: theme.accent }}>
                    {stepIndex === 0 ? 'Change role' : 'Back'}
                  </ThemedText>
                </Pressable>
              ),
        }}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            done && { paddingBottom: insets.bottom + Spacing.four },
          ]}>
          {done ? (
            isStudent && studentProfile ? (
              <RegistrationComplete
                title={`Welcome, ${studentProfile.firstName}!`}
                message={
                  studentProfile.guardian
                    ? `Your account is ready. We've emailed ${studentProfile.guardian.name} to approve it.`
                    : 'Your account is ready. Time to find your first job.'
                }
                nextSteps={[
                  ...(studentProfile.guardian
                    ? [
                        {
                          icon: { ios: 'envelope.fill', android: 'mail', web: 'mail' } as const,
                          title: 'Guardian approval',
                          detail: 'You can browse now. Applications send once approved.',
                        },
                      ]
                    : []),
                  {
                    icon: { ios: 'magnifyingglass', android: 'search', web: 'search' },
                    title: 'Browse jobs',
                    detail: `Matched to ${studentProfile.interests.slice(0, 2).join(', ')}${studentProfile.interests.length > 2 ? ' and more' : ''}.`,
                  },
                  {
                    icon: { ios: 'person.text.rectangle', android: 'badge', web: 'badge' },
                    title: 'Build your portfolio',
                    detail: 'Add projects and skills so employers get to know you.',
                  },
                ]}
                buttonLabel="Start exploring"
                onContinue={finish}
              />
            ) : (
              <RegistrationComplete
                title={`Thanks, ${employerDraft.businessName.trim()}!`}
                message="Your employer account is created. We're verifying your business so students and guardians know they can trust you."
                nextSteps={[
                  {
                    icon: { ios: 'checkmark.shield.fill', android: 'verified_user', web: 'verified_user' },
                    title: 'Verification',
                    detail: 'Usually 1–2 business days. We may contact you for documents.',
                  },
                  {
                    icon: { ios: 'square.and.pencil', android: 'edit_note', web: 'edit_note' },
                    title: 'Draft your first job',
                    detail: 'Posts go live as soon as you’re verified.',
                  },
                ]}
                buttonLabel="Go to dashboard"
                onContinue={finish}
              />
            )
          ) : (
            <>
              <StepProgress current={stepIndex} total={steps.length} title={step.title} />
              {isStudent ? (
                <StudentStep
                  step={step.id as StudentStepId}
                  draft={studentDraft}
                  update={(patch) => setStudentDraft((prev) => ({ ...prev, ...patch }))}
                  errors={errors}
                />
              ) : (
                <EmployerStep
                  step={step.id as EmployerStepId}
                  draft={employerDraft}
                  update={(patch) => setEmployerDraft((prev) => ({ ...prev, ...patch }))}
                  errors={errors}
                />
              )}
            </>
          )}
        </ScrollView>

        {!done && (
          <View
            style={[
              styles.actionBar,
              {
                paddingBottom: insets.bottom + Spacing.three,
                borderTopColor: theme.backgroundSelected,
                backgroundColor: theme.background,
              },
            ]}>
            <PillButton
              label={isLastStep ? 'Create account' : 'Continue'}
              onPress={next}
              style={styles.nextButton}
            />
          </View>
        )}
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.five,
    gap: Spacing.four,
  },
  actionBar: {
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  nextButton: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    minHeight: 52,
  },
  pressed: {
    opacity: 0.7,
  },
});
