import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { PortfolioProfile, PortfolioStat } from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

type ProfileSummaryProps = {
  profile: PortfolioProfile;
  stats: PortfolioStat[];
};

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfileSummary({ profile, stats }: ProfileSummaryProps) {
  const theme = useTheme();
  const percent = Math.round(profile.completeness * 100);

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.identity}>
        <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
          <ThemedText style={[styles.avatarText, { color: theme.onAccent }]}>
            {getInitials(profile.name)}
          </ThemedText>
        </View>
        <View style={styles.identityText}>
          <ThemedText style={styles.name}>{profile.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {profile.headline}
          </ThemedText>
        </View>
      </View>

      <View style={styles.metaList}>
        <MetaLine
          icon={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }}
          text={profile.school}
        />
        <MetaLine
          icon={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
          text={profile.location}
        />
      </View>

      <ThemedText type="small">{profile.bio}</ThemedText>

      <View style={styles.statsRow}>
        {stats.map((stat) => (
          <ThemedView key={stat.id} type="background" style={styles.stat}>
            <SymbolView name={stat.icon} size={16} tintColor={theme.accent} />
            <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.statLabel}>
              {stat.label}
            </ThemedText>
          </ThemedView>
        ))}
      </View>

      <View style={styles.progressBlock}>
        <View style={styles.progressLabels}>
          <ThemedText type="smallBold">Portfolio {percent}% complete</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {profile.nextStep}
          </ThemedText>
        </View>
        <View
          style={[styles.progressTrack, { backgroundColor: theme.backgroundSelected }]}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: percent }}>
          <View
            style={[styles.progressFill, { width: `${percent}%`, backgroundColor: theme.accent }]}
          />
        </View>
      </View>
    </ThemedView>
  );
}

function MetaLine({ icon, text }: { icon: SymbolViewProps['name']; text: string }) {
  const theme = useTheme();
  return (
    <View style={styles.metaLine}>
      <SymbolView name={icon} size={14} tintColor={theme.textSecondary} />
      <ThemedText type="small" themeColor="textSecondary">
        {text}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: Spacing.three,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
  },
  identityText: {
    flex: 1,
    gap: Spacing.half,
  },
  name: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: 700,
  },
  metaList: {
    gap: Spacing.one,
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + Spacing.half,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two + Spacing.half,
    borderRadius: Spacing.three,
    gap: Spacing.half,
  },
  statValue: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: 700,
  },
  statLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  progressBlock: {
    gap: Spacing.two,
  },
  progressLabels: {
    gap: Spacing.half,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
});
