import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { Job } from '@/data/mock-jobs';
import { useTheme } from '@/hooks/use-theme';

type ApplicationSentProps = {
  job: Job;
  guardianName: string | null;
  onDone: () => void;
  onBrowse: () => void;
};

export function ApplicationSent({ job, guardianName, onDone, onBrowse }: ApplicationSentProps) {
  const theme = useTheme();

  const steps = [
    ...(guardianName
      ? [{ title: `${guardianName} approves`, detail: 'Usually within a day', current: true }]
      : []),
    {
      title: `${job.employer} reviews`,
      detail: 'Most employers reply within 3–5 days',
      current: !guardianName,
    },
    { title: 'Interview or offer', detail: "We'll notify you right away", current: false },
  ];

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: theme.successSoft }]}>
        <SymbolView
          name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
          size={48}
          tintColor={theme.success}
        />
      </View>
      <ThemedText style={styles.title}>
        {guardianName ? 'Sent for approval!' : 'Application sent!'}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
        {guardianName
          ? `${guardianName} has been asked to approve your application for ${job.title}.`
          : `${job.employer} has received your application for ${job.title}.`}
      </ThemedText>

      <View style={styles.timeline}>
        <ThemedText type="smallBold">What happens next</ThemedText>
        {steps.map((step, index) => (
          <View key={step.title} style={styles.timelineRow}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: step.current ? theme.accent : theme.backgroundSelected },
                ]}>
                <ThemedText
                  type="smallBold"
                  style={[styles.dotText, { color: step.current ? theme.onAccent : theme.textSecondary }]}>
                  {index + 1}
                </ThemedText>
              </View>
              {index < steps.length - 1 && (
                <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />
              )}
            </View>
            <View style={styles.timelineText}>
              <ThemedText type="smallBold">{step.title}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {step.detail}
              </ThemedText>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <PillButton label="Done" onPress={onDone} style={styles.button} />
        <PillButton
          label="Browse more jobs"
          variant="soft"
          onPress={onBrowse}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingTop: Spacing.five,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 360,
  },
  timeline: {
    alignSelf: 'stretch',
    gap: Spacing.three,
    marginTop: Spacing.four,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  rail: {
    alignItems: 'center',
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotText: {
    fontSize: 13,
    lineHeight: 16,
  },
  line: {
    width: 2,
    flex: 1,
    minHeight: Spacing.three,
    marginTop: Spacing.one,
  },
  timelineText: {
    flex: 1,
    paddingBottom: Spacing.two,
  },
  actions: {
    alignSelf: 'stretch',
    gap: Spacing.two,
    marginTop: Spacing.four,
  },
  button: {
    minHeight: 48,
  },
});
