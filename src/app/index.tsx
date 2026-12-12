import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilterChip } from '@/components/home/filter-chip';
import { JobCard } from '@/components/home/job-card';
import { SearchBar } from '@/components/home/search-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  currentUser,
  employerCategories,
  jobs,
  type EmployerCategoryId,
  type Job,
} from '@/data/mock-jobs';
import { useTheme } from '@/hooks/use-theme';

/** The web tab bar floats over the top of the screen. */
const WebTabBarInset = Platform.OS === 'web' ? 80 : 0;

function matchesSearch(job: Job, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [job.title, job.employer, job.location].some((field) => field.toLowerCase().includes(q));
}

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<EmployerCategoryId>('all');
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());

  const visibleJobs = jobs.filter(
    (job) => (category === 'all' || job.category === category) && matchesSearch(job, query),
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.greetingRow}>
        <View style={styles.greetingText}>
          <ThemedText type="small" themeColor="textSecondary">
            Hi, {currentUser.firstName} 👋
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
          <JobCard job={item} saved={savedIds.has(item.id)} onToggleSave={toggleSave} />
        )}
        extraData={savedIds}
        ListHeaderComponent={header}
        ListEmptyComponent={<EmptyState />}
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

function EmptyState() {
  const theme = useTheme();
  return (
    <View style={styles.empty}>
      <SymbolView
        name={{ ios: 'magnifyingglass', android: 'search_off', web: 'search_off' }}
        size={32}
        tintColor={theme.textSecondary}
      />
      <ThemedText type="smallBold">No jobs match yet</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
        Try a different search or employer filter.
      </ThemedText>
    </View>
  );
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
  empty: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
  },
  emptyText: {
    textAlign: 'center',
  },
});
