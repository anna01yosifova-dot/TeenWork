import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type RoleCardProps = {
  title: string;
  description: string;
  points: string[];
  icon: SymbolViewProps['name'];
  color: string;
  selected: boolean;
  onPress: () => void;
};

export function RoleCard({ title, description, points, icon, color, selected, onPress }: RoleCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={`${title}. ${description}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: selected ? theme.accentSoft : theme.backgroundElement,
          borderColor: selected ? theme.accent : 'transparent',
        },
        pressed && styles.pressed,
      ]}>
      <View style={styles.header}>
        <View style={[styles.icon, { backgroundColor: color }]}>
          <SymbolView name={icon} size={24} tintColor="#ffffff" />
        </View>
        <View style={styles.headerText}>
          <ThemedText style={styles.title}>{title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {description}
          </ThemedText>
        </View>
        <View
          style={[
            styles.radio,
            { borderColor: selected ? theme.accent : theme.textSecondary },
          ]}>
          {selected && <View style={[styles.radioDot, { backgroundColor: theme.accent }]} />}
        </View>
      </View>
      <View style={styles.points}>
        {points.map((point) => (
          <View key={point} style={styles.point}>
            <SymbolView
              name={{ ios: 'checkmark', android: 'check', web: 'check' }}
              size={14}
              tintColor={selected ? theme.accent : theme.textSecondary}
            />
            <ThemedText type="small" style={styles.pointText}>
              {point}
            </ThemedText>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.four,
    borderWidth: 2,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: Spacing.half,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  points: {
    gap: Spacing.one + Spacing.half,
    paddingLeft: Spacing.one,
  },
  point: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  pointText: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
});
