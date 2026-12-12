import { StyleSheet } from 'react-native';

import { PersonAvatar } from '@/components/network/person-avatar';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Suggestion } from '@/data/mock-network';

type SuggestionCardProps = {
  suggestion: Suggestion;
  pending: boolean;
  onConnect: (id: string) => void;
};

export function SuggestionCard({ suggestion, pending, onConnect }: SuggestionCardProps) {
  const { person } = suggestion;

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <PersonAvatar person={person} size={56} />
      <ThemedText type="smallBold" numberOfLines={1} style={styles.center}>
        {person.name}
      </ThemedText>
      <ThemedText
        type="small"
        themeColor="textSecondary"
        numberOfLines={2}
        style={[styles.center, styles.role]}>
        {person.role} · {person.organization}
      </ThemedText>
      <ThemedText type="small" style={[styles.center, styles.reason]} numberOfLines={1}>
        {suggestion.reason}
      </ThemedText>
      <PillButton
        label={pending ? 'Requested' : 'Connect'}
        icon={
          pending
            ? { ios: 'clock', android: 'schedule', web: 'schedule' }
            : { ios: 'person.badge.plus', android: 'person_add', web: 'person_add' }
        }
        variant={pending ? 'neutral' : 'soft'}
        onPress={() => onConnect(suggestion.id)}
        accessibilityLabel={
          pending ? `Cancel request to ${person.name}` : `Connect with ${person.name}`
        }
        style={styles.button}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 168,
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  center: {
    textAlign: 'center',
  },
  role: {
    fontSize: 12,
    lineHeight: 16,
    minHeight: 32,
  },
  reason: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: 600,
  },
  button: {
    alignSelf: 'stretch',
    marginTop: Spacing.two,
  },
});
