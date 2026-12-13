import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ApplicationSent } from '@/components/apply/application-sent';
import {
  AboutStep,
  AvailabilityStep,
  MessageStep,
  QuestionsStep,
  ReviewStep,
} from '@/components/apply/application-steps';
import { StepProgress } from '@/components/apply/step-progress';
import { EmptyState } from '@/components/empty-state';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useCurrentStudent } from '@/hooks/use-current-student';
import { jobs } from '@/data/mock-jobs';
import { markJobApplied, useAppliedJobs } from '@/hooks/use-applied-jobs';
import { useTheme } from '@/hooks/use-theme';
import {
  applicationSteps,
  createDraft,
  isDraftDirty,
  validateStep,
  type ApplicationDraft,
} from '@/utils/application';
import { confirmAction } from '@/utils/dialogs';
import { formatPay } from '@/utils/format';
import { getInitials } from '@/utils/initials';

export default function ApplyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const appliedIds = useAppliedJobs();
  const student = useCurrentStudent();

  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<ApplicationDraft>(() => createDraft(student));
  // Errors are only shown after the user tries to continue from a step.
  const [showErrors, setShowErrors] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const job = jobs.find((j) => j.id === id);
  const needsGuardian = student.guardian !== null;

  const close = async () => {
    if (!submitted && isDraftDirty(draft, student)) {
      const discard = await confirmAction({
        title: 'Discard application?',
        message: "Your answers won't be saved.",
        confirmLabel: 'Discard',
        destructive: true,
      });
      if (!discard) return;
    }
    router.back();
  };

  const header = (
    <Stack.Screen
      options={{
        title: submitted ? '' : 'Apply',
        // Only the Cancel button closes the flow, so answers aren't lost to a stray swipe.
        gestureEnabled: submitted,
        headerLeft: submitted
          ? () => null
          : () => (
              <Pressable
                onPress={close}
                hitSlop={10}
                accessibilityRole="button"
                style={({ pressed }) => pressed && styles.pressed}>
                <ThemedText style={{ color: theme.accent }}>Cancel</ThemedText>
              </Pressable>
            ),
      }}
    />
  );

  if (!job) {
    return (
      <ThemedView style={styles.container}>
        {header}
        <EmptyState
          title="This job isn't available"
          message="It may have been filled or removed."
          actionLabel="Close"
          onAction={() => router.back()}
        />
      </ThemedView>
    );
  }

  if (!submitted && (appliedIds.has(job.id) || student.age < job.minAge)) {
    const alreadyApplied = appliedIds.has(job.id);
    return (
      <ThemedView style={styles.container}>
        {header}
        <EmptyState
          title={alreadyApplied ? "You've already applied" : `This job is for ages ${job.minAge}+`}
          message={
            alreadyApplied
              ? `We'll let you know when ${job.employer} responds.`
              : 'Keep an eye out for jobs that match your age.'
          }
          icon={
            alreadyApplied
              ? { ios: 'checkmark.circle', android: 'check_circle', web: 'check_circle' }
              : { ios: 'person.fill.xmark', android: 'person_off', web: 'person_off' }
          }
          actionLabel="Close"
          onAction={() => router.back()}
        />
      </ThemedView>
    );
  }

  const step = applicationSteps[stepIndex];
  const isLastStep = stepIndex === applicationSteps.length - 1;
  const errors = showErrors ? validateStep(step.id, draft, job) : {};
  const update = (patch: Partial<ApplicationDraft>) => setDraft((prev) => ({ ...prev, ...patch }));

  const goToStep = (index: number) => {
    setStepIndex(index);
    setShowErrors(false);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const next = () => {
    const stepErrors = validateStep(step.id, draft, job);
    if (Object.keys(stepErrors).length > 0) {
      setShowErrors(true);
      return;
    }
    if (isLastStep) {
      markJobApplied(job.id);
      setSubmitted(true);
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    } else {
      goToStep(stepIndex + 1);
    }
  };

  const stepProps = { job, draft, update, errors };

  return (
    <ThemedView style={styles.container}>
      {header}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            submitted && { paddingBottom: insets.bottom + Spacing.four },
          ]}>
          {submitted ? (
            <ApplicationSent
              job={job}
              guardianName={student.guardian?.name ?? null}
              onDone={() => router.back()}
              onBrowse={() => router.dismissTo('/jobs')}
            />
          ) : (
            <>
              {/* Job being applied to */}
              <ThemedView type="backgroundElement" style={styles.jobCard}>
                <View style={[styles.logo, { backgroundColor: job.brandColor }]}>
                  <ThemedText type="smallBold" style={styles.logoText}>
                    {getInitials(job.employer)}
                  </ThemedText>
                </View>
                <View style={styles.flex}>
                  <ThemedText type="smallBold" numberOfLines={1}>
                    {job.title}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                    {job.employer} · {formatPay(job.payPerHour)}
                  </ThemedText>
                </View>
              </ThemedView>

              <StepProgress current={stepIndex} total={applicationSteps.length} title={step.title} />

              {step.id === 'about' && <AboutStep {...stepProps} />}
              {step.id === 'availability' && <AvailabilityStep {...stepProps} />}
              {step.id === 'questions' && <QuestionsStep {...stepProps} />}
              {step.id === 'message' && <MessageStep {...stepProps} />}
              {step.id === 'review' && <ReviewStep {...stepProps} onEdit={goToStep} />}
            </>
          )}
        </ScrollView>

        {!submitted && (
          <View
            style={[
              styles.actionBar,
              {
                paddingBottom: insets.bottom + Spacing.three,
                borderTopColor: theme.backgroundSelected,
                backgroundColor: theme.background,
              },
            ]}>
            <View style={styles.actionBarInner}>
              {stepIndex > 0 && (
                <PillButton
                  label="Back"
                  variant="neutral"
                  icon={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
                  onPress={() => goToStep(stepIndex - 1)}
                  style={styles.backButton}
                />
              )}
              <PillButton
                label={
                  isLastStep ? (needsGuardian ? 'Send for approval' : 'Submit application') : 'Continue'
                }
                icon={
                  isLastStep
                    ? { ios: 'paperplane.fill', android: 'send', web: 'send' }
                    : undefined
                }
                onPress={next}
                style={styles.nextButton}
              />
            </View>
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
  flex: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.three,
    paddingBottom: Spacing.five,
    gap: Spacing.four,
  },
  jobCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#ffffff',
  },
  actionBar: {
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBarInner: {
    flexDirection: 'row',
    gap: Spacing.two,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  backButton: {
    minHeight: 48,
    paddingHorizontal: Spacing.four,
  },
  nextButton: {
    flex: 1,
    minHeight: 48,
  },
  pressed: {
    opacity: 0.7,
  },
});
