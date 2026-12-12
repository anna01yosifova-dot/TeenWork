import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BadgesSection } from '@/components/portfolio/badges-section';
import { ExperienceSection } from '@/components/portfolio/experience-section';
import { ProfileSummary } from '@/components/portfolio/profile-summary';
import { ProjectsSection } from '@/components/portfolio/projects-section';
import { SkillsSection } from '@/components/portfolio/skills-section';
import { SegmentedControl } from '@/components/segmented-control';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing, WebTabBarInset } from '@/constants/theme';
import {
  badges,
  experience,
  portfolioProfile,
  portfolioStats,
  projects,
  skills,
} from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

type PortfolioTab = 'projects' | 'experience' | 'skills' | 'badges';

const tabs: { id: PortfolioTab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'badges', label: 'Badges' },
];

async function sharePortfolio() {
  try {
    await Share.share({
      title: `${portfolioProfile.name} · TeenWork portfolio`,
      message: `Check out ${portfolioProfile.name}'s TeenWork portfolio: ${portfolioProfile.headline}.`,
    });
  } catch {
    // Sharing isn't available everywhere (e.g. some desktop browsers); ignore.
  }
}

export default function PortfolioScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<PortfolioTab>('projects');

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + WebTabBarInset + Spacing.three,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
          },
        ]}>
        <View style={styles.titleRow}>
          <ThemedText style={styles.headline}>Portfolio</ThemedText>
          <Pressable
            onPress={sharePortfolio}
            accessibilityRole="button"
            accessibilityLabel="Share portfolio"
            style={({ pressed }) => [
              styles.shareButton,
              { backgroundColor: theme.accentSoft },
              pressed && styles.pressed,
            ]}>
            <SymbolView
              name={{ ios: 'square.and.arrow.up', android: 'share', web: 'share' }}
              size={16}
              tintColor={theme.accent}
            />
            <ThemedText type="smallBold" style={{ color: theme.accent }}>
              Share
            </ThemedText>
          </Pressable>
        </View>

        <ProfileSummary profile={portfolioProfile} stats={portfolioStats} />

        <SegmentedControl
          options={tabs}
          value={tab}
          onChange={setTab}
          accessibilityLabel="Portfolio sections"
        />

        {tab === 'projects' && <ProjectsSection projects={projects} />}
        {tab === 'experience' && <ExperienceSection experience={experience} />}
        {tab === 'skills' && <SkillsSection skills={skills} />}
        {tab === 'badges' && <BadgesSection badges={badges} />}
      </ScrollView>
    </ThemedView>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 700,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + Spacing.half,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.7,
  },
});
