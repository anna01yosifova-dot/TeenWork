import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/portfolio/section-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Badge } from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

export function BadgesSection({ badges }: { badges: Badge[] }) {
  const earned = badges.filter((b) => b.earnedOn !== null);
  const locked = badges.filter((b) => b.earnedOn === null);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Badges"
        subtitle={`${earned.length} earned · ${locked.length} in progress`}
      />
      <View style={styles.grid}>
        {[...earned, ...locked].map((badge) => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}
      </View>
    </View>
  );
}

function BadgeCard({ badge }: { badge: Badge }) {
  const theme = useTheme();
  const isLocked = badge.earnedOn === null;
  const progressPercent = Math.round((badge.progress ?? 0) * 100);

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View
        style={[
          styles.medal,
          { backgroundColor: isLocked ? theme.backgroundSelected : badge.color },
        ]}>
        <SymbolView
          name={badge.icon}
          size={26}
          tintColor={isLocked ? theme.textSecondary : '#ffffff'}
        />
      </View>
      <ThemedText type="smallBold" style={styles.center} numberOfLines={1}>
        {badge.title}
      </ThemedText>
      <ThemedText
        type="small"
        themeColor="textSecondary"
        style={[styles.center, styles.description]}
        numberOfLines={2}>
        {badge.description}
      </ThemedText>

      {isLocked ? (
        <View style={styles.progressBlock}>
          <View
            style={[styles.progressTrack, { backgroundColor: theme.backgroundSelected }]}
            accessibilityRole="progressbar"
            accessibilityValue={{ min: 0, max: 100, now: progressPercent }}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercent}%`, backgroundColor: badge.color },
              ]}
            />
          </View>
          <ThemedText type="small" themeColor="textSecondary" style={styles.caption}>
            {progressPercent}%
          </ThemedText>
        </View>
      ) : (
        <ThemedText type="small" themeColor="textSecondary" style={styles.caption}>
          Earned {badge.earnedOn}
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.three,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  card: {
    // Two per row on phones, more on wider screens.
    flexGrow: 1,
    flexBasis: 150,
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  medal: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  center: {
    textAlign: 'center',
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    minHeight: 32,
  },
  progressBlock: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  progressTrack: {
    alignSelf: 'stretch',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: Spacing.one,
  },
});
