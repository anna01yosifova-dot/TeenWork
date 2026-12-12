import { SymbolView } from 'expo-symbols';
import { useState, type ReactNode } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { FilterChip } from '@/components/jobs/filter-chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  ageOptions,
  defaultFilters,
  distanceLabel,
  distanceOptions,
  payOptions,
  scheduleOptions,
  type JobFilters,
} from '@/utils/job-filters';

type FilterSheetProps = {
  visible: boolean;
  filters: JobFilters;
  /** How many jobs a given set of filters would show, for the apply button. */
  countMatches: (filters: JobFilters) => number;
  onApply: (filters: JobFilters) => void;
  onClose: () => void;
};

export function FilterSheet({ visible, filters, countMatches, onApply, onClose }: FilterSheetProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : undefined}
      onRequestClose={onClose}>
      {/* Mounting the body only while visible resets the draft each time the sheet opens. */}
      {visible && (
        <SafeAreaProvider>
          <FilterSheetBody
            initialFilters={filters}
            countMatches={countMatches}
            onApply={onApply}
            onClose={onClose}
          />
        </SafeAreaProvider>
      )}
    </Modal>
  );
}

function FilterSheetBody({
  initialFilters,
  countMatches,
  onApply,
  onClose,
}: Omit<FilterSheetProps, 'visible' | 'filters'> & { initialFilters: JobFilters }) {
  const theme = useTheme();
  const [draft, setDraft] = useState(initialFilters);
  const matchCount = countMatches(draft);

  const update = (patch: Partial<JobFilters>) => setDraft((prev) => ({ ...prev, ...patch }));

  const toggleSchedule = (schedule: JobFilters['schedules'][number]) =>
    update({
      schedules: draft.schedules.includes(schedule)
        ? draft.schedules.filter((s) => s !== schedule)
        : [...draft.schedules, schedule],
    });

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Pressable
            onPress={onClose}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Close filters"
            style={({ pressed }) => pressed && styles.pressed}>
            <SymbolView
              name={{ ios: 'xmark', android: 'close', web: 'close' }}
              size={20}
              tintColor={theme.text}
            />
          </Pressable>
          <ThemedText type="smallBold" style={styles.headerTitle}>
            Filters
          </ThemedText>
          <Pressable
            onPress={() => setDraft({ ...defaultFilters, category: draft.category })}
            hitSlop={10}
            accessibilityRole="button"
            style={({ pressed }) => pressed && styles.pressed}>
            <ThemedText type="small" style={{ color: theme.accent }}>
              Reset
            </ThemedText>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          <Section title="When can you work?" hint="Pick any that fit">
            {scheduleOptions.map((s) => (
              <FilterChip
                key={s}
                label={s}
                selected={draft.schedules.includes(s)}
                onPress={() => toggleSchedule(s)}
              />
            ))}
          </Section>

          <Section title="Minimum pay">
            <FilterChip
              label="Any"
              selected={draft.minPay === null}
              onPress={() => update({ minPay: null })}
            />
            {payOptions.map((amount) => (
              <FilterChip
                key={amount}
                label={`$${amount}+/hr`}
                selected={draft.minPay === amount}
                onPress={() => update({ minPay: amount })}
              />
            ))}
          </Section>

          <Section title="Distance">
            <FilterChip
              label="Any"
              selected={draft.distance === 'any'}
              onPress={() => update({ distance: 'any' })}
            />
            {distanceOptions.map((option) => (
              <FilterChip
                key={String(option)}
                label={distanceLabel(option)}
                selected={draft.distance === option}
                onPress={() => update({ distance: option })}
              />
            ))}
          </Section>

          <Section title="Your age" hint="Only show jobs you're old enough for">
            <FilterChip
              label="Any"
              selected={draft.age === null}
              onPress={() => update({ age: null })}
            />
            {ageOptions.map((age) => (
              <FilterChip
                key={age}
                label={age === 16 ? '16+' : String(age)}
                selected={draft.age === age}
                onPress={() => update({ age })}
              />
            ))}
          </Section>
        </ScrollView>

        <View style={[styles.footer, { borderTopColor: theme.backgroundSelected }]}>
          <Pressable
            onPress={() => onApply(draft)}
            disabled={matchCount === 0}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.applyButton,
              { backgroundColor: theme.accent },
              matchCount === 0 && styles.disabled,
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.onAccent }}>
              {matchCount === 0
                ? 'No matching jobs'
                : `Show ${matchCount} ${matchCount === 1 ? 'job' : 'jobs'}`}
            </ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View>
        <ThemedText type="smallBold">{title}</ThemedText>
        {hint && (
          <ThemedText type="small" themeColor="textSecondary">
            {hint}
          </ThemedText>
        )}
      </View>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.four,
  },
  section: {
    gap: Spacing.two,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  footer: {
    padding: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  applyButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: Spacing.three,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
});
