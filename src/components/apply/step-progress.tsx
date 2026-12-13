import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function StepProgress({
  current,
  total,
  title,
}: {
  /** 0-based index of the current step. */
  current: number;
  total: number;
  title: string;
}) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <ThemedText type="small" themeColor="textSecondary">
          Step {current + 1} of {total}
        </ThemedText>
        <ThemedText type="smallBold">{title}</ThemedText>
      </View>
      <View
        style={styles.segments}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 1, max: total, now: current + 1 }}>
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            style={[
              styles.segment,
              { backgroundColor: index <= current ? theme.accent : theme.backgroundSelected },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  segments: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
});
