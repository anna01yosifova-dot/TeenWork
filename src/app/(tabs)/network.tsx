import { SymbolView } from 'expo-symbols';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { FilterChip } from '@/components/jobs/filter-chip';
import { SearchBar } from '@/components/jobs/search-bar';
import { ConnectionRow } from '@/components/network/connection-row';
import { OpportunityCard } from '@/components/network/opportunity-card';
import { RequestCard } from '@/components/network/request-card';
import { SuggestionCard } from '@/components/network/suggestion-card';
import { SegmentedControl } from '@/components/segmented-control';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing, WebTabBarInset } from '@/constants/theme';
import { jobs } from '@/data/mock-jobs';
import {
  connectionRequests,
  connections as initialConnections,
  networkOpportunities,
  relationshipFilters,
  suggestions,
  type Person,
  type Relationship,
} from '@/data/mock-network';
import { toggleSavedJob, useSavedJobs } from '@/hooks/use-saved-jobs';
import { useTheme } from '@/hooks/use-theme';

type NetworkTab = 'for-you' | 'connections';

function toggleInSet(set: ReadonlySet<string>, id: string) {
  const next = new Set(set);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

function matchesPerson(person: Person, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [person.name, person.role, person.organization].some((field) =>
    field.toLowerCase().includes(q),
  );
}

export default function NetworkScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const savedJobIds = useSavedJobs();

  const [tab, setTab] = useState<NetworkTab>('for-you');
  const [requests, setRequests] = useState(connectionRequests);
  const [myConnections, setMyConnections] = useState(initialConnections);
  const [pendingSuggestions, setPendingSuggestions] = useState<ReadonlySet<string>>(new Set());
  const [referrals, setReferrals] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState('');
  const [relationship, setRelationship] = useState<Relationship | 'all'>('all');

  const acceptRequest = (id: string) => {
    const request = requests.find((r) => r.id === id);
    if (request) setMyConnections((prev) => [request.person, ...prev]);
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };
  const declineRequest = (id: string) => setRequests((prev) => prev.filter((r) => r.id !== id));

  const opportunities = networkOpportunities.flatMap((opportunity) => {
    const job = jobs.find((j) => j.id === opportunity.jobId);
    const referrer = myConnections.find((p) => p.id === opportunity.referrerId);
    return job && referrer ? [{ opportunity, job, referrer }] : [];
  });

  const visibleConnections = myConnections.filter(
    (person) =>
      (relationship === 'all' || person.relationship === relationship) &&
      matchesPerson(person, query),
  );

  const tabs: { id: NetworkTab; label: string }[] = [
    { id: 'for-you', label: requests.length > 0 ? `For you (${requests.length})` : 'For you' },
    { id: 'connections', label: `Connections (${myConnections.length})` },
  ];

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + WebTabBarInset + Spacing.three,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
          },
        ]}>
        <View style={styles.titleBlock}>
          <ThemedText style={styles.headline}>Network</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Your workplace connections and the opportunities they share
          </ThemedText>
        </View>

        <SegmentedControl
          options={tabs}
          value={tab}
          onChange={setTab}
          accessibilityLabel="Network sections"
        />

        {tab === 'for-you' ? (
          <>
            <ThemedView
              style={[styles.safetyNote, { backgroundColor: theme.accentSoft }]}
              accessibilityRole="summary">
              <SymbolView
                name={{ ios: 'shield.lefthalf.filled', android: 'shield', web: 'shield' }}
                size={20}
                tintColor={theme.accent}
              />
              <ThemedText type="small" style={styles.safetyText}>
                Employers and teachers with a{' '}
                <ThemedText type="smallBold" style={{ color: theme.accent }}>
                  verified
                </ThemedText>{' '}
                badge have been checked by TeenWork. Only connect with people you know or trust.
              </ThemedText>
            </ThemedView>

            {requests.length > 0 && (
              <Section title="Connection requests" count={requests.length}>
                <View style={styles.stack}>
                  {requests.map((request) => (
                    <RequestCard
                      key={request.id}
                      request={request}
                      onAccept={acceptRequest}
                      onDecline={declineRequest}
                    />
                  ))}
                </View>
              </Section>
            )}

            <Section
              title="Opportunities from your network"
              subtitle="Jobs your connections shared with you">
              {opportunities.length > 0 ? (
                <View style={styles.stack}>
                  {opportunities.map(({ opportunity, job, referrer }) => (
                    <OpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                      job={job}
                      referrer={referrer}
                      referralRequested={referrals.has(opportunity.id)}
                      saved={savedJobIds.has(job.id)}
                      onRequestReferral={(id) => setReferrals((prev) => toggleInSet(prev, id))}
                      onToggleSave={toggleSavedJob}
                    />
                  ))}
                </View>
              ) : (
                <EmptyState
                  title="No shared jobs yet"
                  message="When your connections share openings, they'll show up here."
                  icon={{ ios: 'briefcase', android: 'work_outline', web: 'work_outline' }}
                />
              )}
            </Section>

            <Section title="People you may know" subtitle="Grow your network to hear about more jobs">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.edgeToEdge}
                contentContainerStyle={styles.suggestionRow}>
                {suggestions.map((suggestion) => (
                  <SuggestionCard
                    key={suggestion.id}
                    suggestion={suggestion}
                    pending={pendingSuggestions.has(suggestion.id)}
                    onConnect={(id) => setPendingSuggestions((prev) => toggleInSet(prev, id))}
                  />
                ))}
              </ScrollView>
            </Section>
          </>
        ) : (
          <>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder="Search name, role or workplace"
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.edgeToEdge}
              contentContainerStyle={styles.chipRow}>
              {relationshipFilters.map((filter) => (
                <FilterChip
                  key={filter.id}
                  label={filter.label}
                  icon={filter.icon}
                  selected={relationship === filter.id}
                  onPress={() => setRelationship(filter.id)}
                />
              ))}
            </ScrollView>

            {visibleConnections.length > 0 ? (
              <ThemedView type="backgroundElement" style={styles.connectionList}>
                {visibleConnections.map((person, index) => (
                  <ConnectionRow
                    key={person.id}
                    person={person}
                    showDivider={index < visibleConnections.length - 1}
                  />
                ))}
              </ThemedView>
            ) : (
              <EmptyState
                title="No connections found"
                message="Try a different name or relationship filter."
                icon={{ ios: 'person.crop.circle.badge.questionmark', android: 'person_search', web: 'person_search' }}
                actionLabel="Clear search & filters"
                onAction={() => {
                  setQuery('');
                  setRelationship('all');
                }}
              />
            )}
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}

function Section({
  title,
  subtitle,
  count,
  children,
}: {
  title: string;
  subtitle?: string;
  count?: number;
  children: ReactNode;
}) {
  const theme = useTheme();
  return (
    <View style={styles.section}>
      <View>
        <View style={styles.sectionTitleRow}>
          <ThemedText type="smallBold">{title}</ThemedText>
          {count !== undefined && (
            <View style={[styles.countBadge, { backgroundColor: theme.accent }]}>
              <ThemedText type="smallBold" style={[styles.countText, { color: theme.onAccent }]}>
                {count}
              </ThemedText>
            </View>
          )}
        </View>
        {subtitle && (
          <ThemedText type="small" themeColor="textSecondary">
            {subtitle}
          </ThemedText>
        )}
      </View>
      {children}
    </View>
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
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
  },
  titleBlock: {
    gap: Spacing.half,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 700,
  },
  safetyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  safetyText: {
    flex: 1,
  },
  section: {
    gap: Spacing.three,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: Spacing.one + Spacing.half,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 12,
    lineHeight: 16,
  },
  stack: {
    gap: Spacing.three,
  },
  edgeToEdge: {
    // Let horizontal rows scroll edge-to-edge past the page padding.
    marginHorizontal: -Spacing.three,
  },
  suggestionRow: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  chipRow: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  connectionList: {
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
});
