import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { FilterChip } from '@/components/jobs/filter-chip';
import { FilterSheet } from '@/components/jobs/filter-sheet';
import { JobCard } from '@/components/jobs/job-card';
import { SearchBar } from '@/components/jobs/search-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing, WebTabBarInset } from '@/constants/theme';
import { employerCategories, jobs } from '@/data/mock-jobs';
import { toggleSavedJob, useSavedJobs } from '@/hooks/use-saved-jobs';
import { useTheme } from '@/hooks/use-theme';
import {
  countSheetFilters,
  defaultFilters,
  distanceLabel,
  filterJobs,
  sortOptions,
  type JobFilters,
  type SortOption,
} from '@/utils/job-filters';

const removeIcon = { ios: 'xmark', android: 'close', web: 'close' } as const;

export default function JobsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const savedIds = useSavedJobs();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<JobFilters>(defaultFilters);
  const [sort, setSort] = useState<SortOption>('newest');
  const [sheetOpen, setSheetOpen] = useState(false);

  const visibleJobs = filterJobs(jobs, query, filters, sort);
  const sheetFilterCount = countSheetFilters(filters);
  const hasAnyFilter = sheetFilterCount > 0 || filters.category !== 'all' || query.trim() !== '';

  const update = (patch: Partial<JobFilters>) => setFilters((prev) => ({ ...prev, ...patch }));
  const clearAll = () => {
    setFilters(defaultFilters);
    setQuery('');
  };

  // Removable pills for each filter set in the sheet.
  const activePills: { key: string; label: string; onRemove: () => void }[] = [
    ...filters.schedules.map((s) => ({
      key: `schedule-${s}`,
      label: s,
      onRemove: () => update({ schedules: filters.schedules.filter((x) => x !== s) }),
    })),
    ...(filters.minPay !== null
      ? [{ key: 'pay', label: `$${filters.minPay}+/hr`, onRemove: () => update({ minPay: null }) }]
      : []),
    ...(filters.distance !== 'any'
      ? [
          {
            key: 'distance',
            label: distanceLabel(filters.distance),
            onRemove: () => update({ distance: 'any' }),
          },
        ]
      : []),
    ...(filters.age !== null
      ? [{ key: 'age', label: `Age ${filters.age}`, onRemove: () => update({ age: null }) }]
      : []),
  ];

  const header = (
    <View style={styles.header}>
      <View style={styles.titleBlock}>
        <ThemedText style={styles.headline}>Jobs</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {jobs.length} openings for students near you
        </ThemedText>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <SearchBar value={query} onChangeText={setQuery} />
        </View>
        <Pressable
          onPress={() => setSheetOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={
            sheetFilterCount > 0 ? `Filters, ${sheetFilterCount} active` : 'Filters'
          }
          style={({ pressed }) => [
            styles.filterButton,
            {
              backgroundColor: sheetFilterCount > 0 ? theme.accent : theme.backgroundElement,
            },
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
            size={20}
            tintColor={sheetFilterCount > 0 ? theme.onAccent : theme.text}
          />
          {sheetFilterCount > 0 && (
            <View style={[styles.badge, { backgroundColor: theme.background }]}>
              <ThemedText type="smallBold" style={[styles.badgeText, { color: theme.accent }]}>
                {sheetFilterCount}
              </ThemedText>
            </View>
          )}
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.edgeToEdge}
        contentContainerStyle={styles.chipRow}>
        {employerCategories.map((c) => (
          <FilterChip
            key={c.id}
            label={c.label}
            icon={c.icon}
            selected={filters.category === c.id}
            onPress={() => update({ category: c.id })}
          />
        ))}
      </ScrollView>

      {activePills.length > 0 && (
        <View style={styles.pills}>
          {activePills.map((pill) => (
            <FilterChip
              key={pill.key}
              label={pill.label}
              trailingIcon={removeIcon}
              selected
              onPress={pill.onRemove}
              accessibilityLabel={`Remove filter ${pill.label}`}
            />
          ))}
          <Pressable
            onPress={() => setFilters((prev) => ({ ...defaultFilters, category: prev.category }))}
            hitSlop={8}
            accessibilityRole="button"
            style={({ pressed }) => [styles.clearLink, pressed && styles.pressed]}>
            <ThemedText type="small" style={{ color: theme.accent }}>
              Clear filters
            </ThemedText>
          </Pressable>
        </View>
      )}

      <View style={styles.resultsRow}>
        <ThemedText type="smallBold">
          {visibleJobs.length} {visibleJobs.length === 1 ? 'result' : 'results'}
        </ThemedText>
        <View style={styles.sortGroup} accessibilityRole="radiogroup" accessibilityLabel="Sort by">
          {sortOptions.map((option) => {
            const selected = sort === option.id;
            return (
              <Pressable
                key={option.id}
                onPress={() => setSort(option.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                style={({ pressed }) => [
                  styles.sortOption,
                  selected && { backgroundColor: theme.backgroundSelected },
                  pressed && styles.pressed,
                ]}>
                <ThemedText
                  type="small"
                  themeColor={selected ? 'text' : 'textSecondary'}
                  style={styles.sortText}>
                  {option.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={visibleJobs}
        keyExtractor={(job) => job.id}
        renderItem={({ item }) => (
          <JobCard job={item} saved={savedIds.has(item.id)} onToggleSave={toggleSavedJob} />
        )}
        extraData={savedIds}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState
            title="No jobs match your filters"
            message="Try removing a filter or searching for something else."
            actionLabel={hasAnyFilter ? 'Clear search & filters' : undefined}
            onAction={clearAll}
          />
        }
        ItemSeparatorComponent={Separator}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentInsetAdjustmentBehavior="never"
        style={styles.list}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + WebTabBarInset + Spacing.three,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
          },
        ]}
      />

      <FilterSheet
        visible={sheetOpen}
        filters={filters}
        countMatches={(draft) => filterJobs(jobs, query, draft).length}
        onApply={(next) => {
          setFilters(next);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </ThemedView>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
  },
  header: {
    gap: Spacing.three,
    paddingBottom: Spacing.three,
  },
  titleBlock: {
    gap: Spacing.half,
    marginBottom: Spacing.one,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 700,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  searchBar: {
    flex: 1,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    paddingHorizontal: Spacing.one,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 12,
    lineHeight: 16,
  },
  edgeToEdge: {
    // Let chips scroll edge-to-edge past the list's horizontal padding.
    marginHorizontal: -Spacing.three,
  },
  chipRow: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.two,
  },
  clearLink: {
    paddingHorizontal: Spacing.one,
  },
  resultsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  sortGroup: {
    flexDirection: 'row',
    gap: Spacing.half,
  },
  sortOption: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
  },
  sortText: {
    fontSize: 13,
  },
  separator: {
    height: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
