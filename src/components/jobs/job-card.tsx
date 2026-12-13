import { router } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Job } from '@/data/mock-jobs';
import { useAppliedJobs } from '@/hooks/use-applied-jobs';
import { useTheme } from '@/hooks/use-theme';
import { formatPay } from '@/utils/format';
import { getInitials } from '@/utils/initials';

type JobCardProps = {
  job: Job;
  saved: boolean;
  onToggleSave: (id: string) => void;
};

function formatPosted(daysAgo: number) {
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  return `${daysAgo}d ago`;
}

export function JobCard({ job, saved, onToggleSave }: JobCardProps) {
  const theme = useTheme();
  const applied = useAppliedJobs().has(job.id);
  const isNew = job.postedDaysAgo <= 1;
  const locationText =
    job.distanceKm === null ? job.location : `${job.location} · ${job.distanceKm} km`;

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${job.title} at ${job.employer}, ${formatPay(job.payPerHour)}`}
      style={({ pressed }) => pressed && styles.cardPressed}>
      <ThemedView type="backgroundElement" style={styles.card}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: job.brandColor }]}>
            <ThemedText type="smallBold" style={styles.avatarText}>
              {getInitials(job.employer)}
            </ThemedText>
          </View>

          <View style={styles.headerText}>
            <ThemedText type="default" style={styles.title} numberOfLines={1}>
              {job.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
              {job.employer}
            </ThemedText>
          </View>

          <Pressable
            onPress={() => onToggleSave(job.id)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={saved ? `Unsave ${job.title}` : `Save ${job.title}`}
            accessibilityState={{ selected: saved }}
            style={({ pressed }) => pressed && styles.pressed}>
            <SymbolView
              name={
                saved
                  ? { ios: 'bookmark.fill', android: 'bookmark_added', web: 'bookmark_added' }
                  : { ios: 'bookmark', android: 'bookmark', web: 'bookmark' }
              }
              size={22}
              tintColor={saved ? theme.accent : theme.textSecondary}
            />
          </Pressable>
        </View>

        <View style={styles.metaRow}>
          <MetaItem
            icon={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
            text={locationText}
          />
          <MetaItem
            icon={{ ios: 'clock', android: 'schedule', web: 'schedule' }}
            text={formatPosted(job.postedDaysAgo)}
          />
        </View>

        <View style={styles.footer}>
          <View style={styles.tags}>
            {applied && <Tag label="Applied" highlighted />}
            {isNew && !applied && <Tag label="New" highlighted />}
            {job.schedule.map((s) => (
              <Tag key={s} label={s} />
            ))}
            <Tag label={`${job.minAge}+`} />
          </View>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {formatPay(job.payPerHour)}
          </ThemedText>
        </View>
      </ThemedView>
    </Pressable>
  );
}

function MetaItem({ icon, text }: { icon: SymbolViewProps['name']; text: string }) {
  const theme = useTheme();
  return (
    <View style={styles.metaItem}>
      <SymbolView name={icon} size={14} tintColor={theme.textSecondary} />
      <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
        {text}
      </ThemedText>
    </View>
  );
}

function Tag({ label, highlighted = false }: { label: string; highlighted?: boolean }) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: highlighted ? theme.accentSoft : theme.backgroundSelected },
      ]}>
      <ThemedText
        type="small"
        style={[styles.tagText, { color: highlighted ? theme.accent : theme.textSecondary }]}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontWeight: 600,
  },
  pressed: {
    opacity: 0.6,
  },
  cardPressed: {
    opacity: 0.85,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    flexShrink: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  tags: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one + Spacing.half,
  },
  tag: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
  },
  tagText: {
    fontSize: 12,
    lineHeight: 16,
  },
});
