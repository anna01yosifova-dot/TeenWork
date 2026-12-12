import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/portfolio/section-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Project } from '@/data/mock-portfolio';
import { useTheme } from '@/hooks/use-theme';

export function ProjectsSection({
  projects,
  onAdd,
}: {
  projects: Project[];
  onAdd?: () => void;
}) {
  return (
    <View style={styles.section}>
      <SectionHeader
        title="Projects"
        subtitle="Things you've made, led or helped with"
        actionLabel="Add"
        onAction={onAdd}
      />
      <View style={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </View>
    </View>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={[styles.cover, { backgroundColor: project.color }]}>
        <SymbolView name={project.icon} size={28} tintColor="#ffffff" />
        <View style={styles.dateBadge}>
          <ThemedText type="small" style={styles.dateText}>
            {project.date}
          </ThemedText>
        </View>
      </View>
      <View style={styles.cardBody}>
        <ThemedText type="smallBold" numberOfLines={1}>
          {project.title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={3}>
          {project.description}
        </ThemedText>
        <View style={styles.tags}>
          {project.tags.map((tag) => (
            <View key={tag} style={[styles.tag, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText type="small" themeColor="textSecondary" style={styles.tagText}>
                {tag}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>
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
    // Two columns on wide screens, one on narrow phones.
    flexGrow: 1,
    flexBasis: 260,
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  cover: {
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateBadge: {
    position: 'absolute',
    top: Spacing.two,
    right: Spacing.two,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  dateText: {
    color: '#ffffff',
    fontSize: 12,
    lineHeight: 16,
  },
  cardBody: {
    padding: Spacing.three,
    gap: Spacing.one + Spacing.half,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one + Spacing.half,
    marginTop: Spacing.one,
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
