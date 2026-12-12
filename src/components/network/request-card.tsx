import { StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/network/person-avatar';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { relationshipLabels, type ConnectionRequest } from '@/data/mock-network';

type RequestCardProps = {
  request: ConnectionRequest;
  onAccept: (id: string) => void;
  onDecline: (id: string) => void;
};

export function RequestCard({ request, onAccept, onDecline }: RequestCardProps) {
  const { person } = request;

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.header}>
        <PersonAvatar person={person} />
        <View style={styles.text}>
          <ThemedText type="smallBold">{person.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
            {person.role} · {person.organization}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.meta}>
            {relationshipLabels[person.relationship]} · {person.mutualConnections} mutual ·{' '}
            {request.sentAgo}
          </ThemedText>
        </View>
      </View>

      {request.message && (
        <ThemedView type="background" style={styles.message}>
          <ThemedText type="small">“{request.message}”</ThemedText>
        </ThemedView>
      )}

      <View style={styles.actions}>
        <PillButton
          label="Decline"
          variant="neutral"
          onPress={() => onDecline(request.id)}
          accessibilityLabel={`Decline request from ${person.name}`}
          style={styles.action}
        />
        <PillButton
          label="Accept"
          icon={{ ios: 'checkmark', android: 'check', web: 'check' }}
          onPress={() => onAccept(request.id)}
          accessibilityLabel={`Accept request from ${person.name}`}
          style={styles.action}
        />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  text: {
    flex: 1,
    gap: Spacing.half,
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
  },
  message: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  action: {
    flex: 1,
  },
});
