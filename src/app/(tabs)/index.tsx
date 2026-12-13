import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { FilterChip } from '@/components/jobs/filter-chip';
import { JobCard } from '@/components/jobs/job-card';
import { SearchBar } from '@/components/jobs/search-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing, WebTabBarInset } from '@/constants/theme';
import { employerCategories, jobs, type EmployerCategoryId } from '@/data/mock-jobs';
import { useCurrentStudent } from '@/hooks/use-current-student';
import { toggleSavedJob, useSavedJobs } from '@/hooks/use-saved-jobs';
import { useTheme } from '@/hooks/use-theme';
import { defaultFilters, filterJobs } from '@/utils/job-filters';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const student = useCurrentStudent();
  const savedIds = useSavedJobs();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<EmployerCategoryId>('all');

  const visibleJobs = filterJobs(jobs, query, { ...defaultFilters, category });

  const header = (
    <View style={styles.header}>
      <View style={styles.greetingRow}>
        <View style={styles.greetingText}>
          <ThemedText type="small" themeColor="textSecondary">
            Hi, {student.firstName} 👋
          </ThemedText>
          <ThemedText style={styles.headline}>Find your next gig</ThemedText>
        </View>
        <View style={[styles.savedBadge, { backgroundColor: theme.accentSoft }]}>
          <SymbolView
            name={{ ios: 'bookmark.fill', android: 'bookmark', web: 'bookmark' }}
            size={14}
            tintColor={theme.accent}
          />
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {savedIds.size}
          </ThemedText>
        </View>
      </View>

      <SearchBar value={query} onChangeText={setQuery} />

      <View style={styles.section}>
        <ThemedText type="smallBold">Browse by employer</ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          style={styles.chipScroller}>
          {employerCategories.map((c) => (
            <FilterChip
              key={c.id}
              label={c.label}
              icon={c.icon}
              selected={category === c.id}
              onPress={() => setCategory(c.id)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.listHeading}>
        <ThemedText type="smallBold">
          {category === 'all' && !query.trim() ? 'Recommended for you' : 'Results'}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {visibleJobs.length} {visibleJobs.length === 1 ? 'job' : 'jobs'}
        </ThemedText>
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
            title="No jobs match yet"
            message="Try a different search or employer filter."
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
    gap: Spacing.four,
    paddingBottom: Spacing.three,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  greetingText: {
    flex: 1,
    gap: Spacing.half,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 700,
  },
  savedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.one + Spacing.half,
    paddingHorizontal: Spacing.two + Spacing.half,
    borderRadius: 999,
  },
  section: {
    gap: Spacing.two,
  },
  chipScroller: {
    // Let chips scroll edge-to-edge past the list's horizontal padding.
    marginHorizontal: -Spacing.three,
  },
  chips: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  listHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  separator: {
    height: Spacing.three,
  },
});
