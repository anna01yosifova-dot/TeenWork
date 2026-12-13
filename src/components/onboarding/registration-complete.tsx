import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type NextStep = { icon: SymbolViewProps['name']; title: string; detail: string };

type RegistrationCompleteProps = {
  title: string;
  message: string;
  nextSteps: NextStep[];
  buttonLabel: string;
  onContinue: () => void;
};

export function RegistrationComplete({
  title,
  message,
  nextSteps,
  buttonLabel,
  onContinue,
}: RegistrationCompleteProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: theme.successSoft }]}>
        <SymbolView
          name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
          size={48}
          tintColor={theme.success}
        />
      </View>
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.message}>
        {message}
      </ThemedText>

      <ThemedView type="backgroundElement" style={styles.steps}>
        {nextSteps.map((step) => (
          <View key={step.title} style={styles.step}>
            <View style={[styles.stepIcon, { backgroundColor: theme.accentSoft }]}>
              <SymbolView name={step.icon} size={18} tintColor={theme.accent} />
            </View>
            <View style={styles.stepText}>
              <ThemedText type="smallBold">{step.title}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {step.detail}
              </ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      <PillButton label={buttonLabel} onPress={onContinue} style={styles.button} />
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
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 700,
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    maxWidth: 380,
  },
  steps: {
    alignSelf: 'stretch',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
    marginTop: Spacing.four,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  stepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    flex: 1,
  },
  button: {
    alignSelf: 'stretch',
    minHeight: 48,
    marginTop: Spacing.four,
  },
});
