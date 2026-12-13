import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/network/person-avatar';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Job } from '@/data/mock-jobs';
import type { NetworkOpportunity, Person } from '@/data/mock-network';
import { useTheme } from '@/hooks/use-theme';
import { formatPay } from '@/utils/format';
import { getInitials, getShortName } from '@/utils/initials';

type OpportunityCardProps = {
  opportunity: NetworkOpportunity;
  job: Job;
  referrer: Person;
  referralRequested: boolean;
  saved: boolean;
  onRequestReferral: (id: string) => void;
  onToggleSave: (jobId: string) => void;
};

export function OpportunityCard({
  opportunity,
  job,
  referrer,
  referralRequested,
  saved,
  onRequestReferral,
  onToggleSave,
}: OpportunityCardProps) {
  const theme = useTheme();
  const shortName = getShortName(referrer.name);

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.referrerRow}>
        <PersonAvatar person={referrer} size={32} />
        <ThemedText type="small" style={styles.referrerText} numberOfLines={2}>
          <ThemedText type="smallBold">{referrer.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {' '}
            shared a job · {opportunity.postedAgo}
          </ThemedText>
        </ThemedText>
      </View>

      <ThemedText type="small" style={styles.note}>
        {opportunity.note}
      </ThemedText>

      <Pressable
        onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id } })}
        accessibilityRole="button"
        accessibilityLabel={`View ${job.title} at ${job.employer}`}
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="background" style={styles.job}>
          <View style={[styles.logo, { backgroundColor: job.brandColor }]}>
            <ThemedText type="smallBold" style={styles.logoText}>
              {getInitials(job.employer)}
            </ThemedText>
          </View>
          <View style={styles.jobText}>
            <ThemedText type="smallBold" numberOfLines={1}>
              {job.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
              {job.employer} · {job.location}
            </ThemedText>
          </View>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {formatPay(job.payPerHour)}
          </ThemedText>
        </ThemedView>
      </Pressable>

      <View style={styles.actions}>
        <PillButton
          label={referralRequested ? 'Referral requested' : `Ask ${shortName} for a referral`}
          icon={
            referralRequested
              ? { ios: 'checkmark', android: 'check', web: 'check' }
              : { ios: 'hand.raised', android: 'front_hand', web: 'front_hand' }
          }
          variant={referralRequested ? 'neutral' : 'primary'}
          disabled={referralRequested}
          onPress={() => onRequestReferral(opportunity.id)}
          style={styles.referralButton}
        />
        <Pressable
          onPress={() => onToggleSave(job.id)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={saved ? `Unsave ${job.title}` : `Save ${job.title}`}
          accessibilityState={{ selected: saved }}
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: theme.backgroundSelected },
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={
              saved
                ? { ios: 'bookmark.fill', android: 'bookmark_added', web: 'bookmark_added' }
                : { ios: 'bookmark', android: 'bookmark', web: 'bookmark' }
            }
            size={18}
            tintColor={saved ? theme.accent : theme.text}
          />
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  referrerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  referrerText: {
    flex: 1,
  },
  note: {
    lineHeight: 20,
  },
  job: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.two + Spacing.half,
    borderRadius: Spacing.two + Spacing.half,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#ffffff',
  },
  jobText: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  referralButton: {
    flex: 1,
  },
  saveButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
