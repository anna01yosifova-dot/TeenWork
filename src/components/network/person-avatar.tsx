import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { Person } from '@/data/mock-network';
import { useTheme } from '@/hooks/use-theme';
import { getInitials } from '@/utils/initials';

export function PersonAvatar({ person, size = 48 }: { person: Person; size?: number }) {
  const theme = useTheme();
  const badgeSize = Math.round(size * 0.38);

  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: person.avatarColor },
      ]}>
      <ThemedText
        style={[styles.initials, { fontSize: size * 0.36, lineHeight: size * 0.44 }]}>
        {getInitials(person.name)}
      </ThemedText>
      {person.verified && (
        <View
          style={[
            styles.badge,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: badgeSize / 2,
              backgroundColor: theme.background,
            },
          ]}
          accessible
          accessibilityLabel="Verified">
          <SymbolView
            name={{ ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' }}
            size={badgeSize - 2}
            tintColor={theme.accent}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#ffffff',
    fontWeight: 700,
  },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
