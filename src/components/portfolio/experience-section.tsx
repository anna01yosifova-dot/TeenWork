import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/portfolio/section-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Experience } from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

export function ExperienceSection({
  experience,
  onAdd,
}: {
  experience: Experience[];
  onAdd?: () => void;
}) {
  return (
    <View style={styles.section}>
      <SectionHeader
        title="Experience"
        subtitle="Jobs, volunteering and responsibilities"
        actionLabel="Add"
        onAction={onAdd}
      />
      <View>
        {experience.map((item, index) => (
          <ExperienceItem key={item.id} item={item} isLast={index === experience.length - 1} />
        ))}
      </View>
    </View>
  );
}

function ExperienceItem({ item, isLast }: { item: Experience; isLast: boolean }) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      {/* Timeline rail */}
      <View style={styles.rail}>
        <View
          style={[
            styles.dot,
            { backgroundColor: item.verified ? theme.accent : theme.backgroundSelected },
          ]}
        />
        {!isLast && <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />}
      </View>

      <View style={[styles.content, !isLast && styles.contentSpacing]}>
        <View style={styles.titleRow}>
          <ThemedText type="smallBold" style={styles.role}>
            {item.role}
          </ThemedText>
          {item.verified && (
            <View style={[styles.verified, { backgroundColor: theme.accentSoft }]}>
              <SymbolView
                name={{ ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' }}
                size={12}
                tintColor={theme.accent}
              />
              <ThemedText type="small" style={[styles.verifiedText, { color: theme.accent }]}>
                Verified
              </ThemedText>
            </View>
          )}
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {item.organization} · {item.period}
        </ThemedText>
        <ThemedText type="small">{item.description}</ThemedText>

        {item.testimonial && (
          <ThemedView
            type="backgroundElement"
            style={[styles.testimonial, { borderLeftColor: theme.accent }]}>
            <ThemedText type="small" style={styles.quote}>
              “{item.testimonial.quote}”
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              — {item.testimonial.author}
            </ThemedText>
          </ThemedView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  rail: {
    alignItems: 'center',
    width: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: Spacing.one,
  },
  line: {
    flex: 1,
    width: 2,
    marginTop: Spacing.one,
  },
  content: {
    flex: 1,
    gap: Spacing.one,
  },
  contentSpacing: {
    paddingBottom: Spacing.four,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  role: {
    fontSize: 16,
  },
  verified: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.half + Spacing.half,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: 999,
  },
  verifiedText: {
    fontSize: 12,
    lineHeight: 16,
  },
  testimonial: {
    marginTop: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.two,
    borderLeftWidth: 3,
    gap: Spacing.one,
  },
  quote: {
    fontStyle: 'italic',
  },
});
