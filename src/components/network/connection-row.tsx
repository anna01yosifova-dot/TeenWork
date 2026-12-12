import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/network/person-avatar';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { relationshipLabels, type Person } from '@/data/mock-network';
import { useTheme } from '@/hooks/use-theme';

type ConnectionRowProps = {
  person: Person;
  showDivider: boolean;
  onMessage?: (person: Person) => void;
};

export function ConnectionRow({ person, showDivider, onMessage }: ConnectionRowProps) {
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
      <PersonAvatar person={person} size={44} />
      <View style={styles.text}>
        <View style={styles.nameRow}>
          <ThemedText type="smallBold" numberOfLines={1} style={styles.name}>
            {person.name}
          </ThemedText>
          <View style={[styles.tag, { backgroundColor: theme.backgroundSelected }]}>
            <ThemedText type="small" themeColor="textSecondary" style={styles.tagText}>
              {relationshipLabels[person.relationship]}
            </ThemedText>
          </View>
        </View>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
          {person.role} · {person.organization}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.mutual}>
          {person.mutualConnections} mutual
        </ThemedText>
      </View>
      <Pressable
        onPress={() => onMessage?.(person)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Message ${person.name}`}
        style={({ pressed }) => [
          styles.messageButton,
          { backgroundColor: theme.accentSoft },
          pressed && styles.pressed,
        ]}>
        <SymbolView
          name={{ ios: 'bubble.left.fill', android: 'chat_bubble', web: 'chat_bubble' }}
          size={16}
          tintColor={theme.accent}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  text: {
    flex: 1,
    gap: Spacing.half,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    flexShrink: 1,
  },
  tag: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
  },
  tagText: {
    fontSize: 11,
    lineHeight: 14,
  },
  mutual: {
    fontSize: 12,
    lineHeight: 16,
  },
  messageButton: {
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
