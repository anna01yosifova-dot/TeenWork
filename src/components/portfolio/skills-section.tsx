import { StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/portfolio/section-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Skill, SkillLevel } from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

const levelLabels: Record<SkillLevel, string> = {
  1: 'Beginner',
  2: 'Intermediate',
  3: 'Advanced',
};

export function SkillsSection({ skills, onAdd }: { skills: Skill[]; onAdd?: () => void }) {
  const groups = (['Hard skills', 'Soft skills'] as const).map((group) => ({
    group,
    items: skills.filter((s) => s.group === group),
  }));

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Skills"
        subtitle="Endorsed by employers and teachers"
        actionLabel="Add"
        onAction={onAdd}
      />
      {groups.map(({ group, items }) => (
        <View key={group} style={styles.group}>
          <ThemedText type="small" themeColor="textSecondary" style={styles.groupTitle}>
            {group.toUpperCase()}
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.list}>
            {items.map((skill, index) => (
              <SkillRow key={skill.id} skill={skill} showDivider={index < items.length - 1} />
            ))}
          </ThemedView>
        </View>
      ))}
    </View>
  );
}

function SkillRow({ skill, showDivider }: { skill: Skill; showDivider: boolean }) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.row,
        showDivider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.backgroundSelected,
        },
      ]}>
      <View style={styles.rowText}>
        <ThemedText type="small">{skill.name}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.endorsements}>
          {levelLabels[skill.level]} · {skill.endorsements}{' '}
          {skill.endorsements === 1 ? 'endorsement' : 'endorsements'}
        </ThemedText>
      </View>
      <View
        style={styles.meter}
        accessible
        accessibilityLabel={`${levelLabels[skill.level]}, level ${skill.level} of 3`}>
        {[1, 2, 3].map((step) => (
          <View
            key={step}
            style={[
              styles.meterStep,
              {
                backgroundColor: step <= skill.level ? theme.accent : theme.backgroundSelected,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.three,
  },
  group: {
    gap: Spacing.two,
  },
  groupTitle: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
  list: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two + Spacing.half,
  },
  rowText: {
    flex: 1,
  },
  endorsements: {
    fontSize: 12,
    lineHeight: 16,
  },
  meter: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  meterStep: {
    width: 18,
    height: 6,
    borderRadius: 3,
  },
});
