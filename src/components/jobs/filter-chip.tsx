import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type FilterChipProps = {
  label: string;
  icon?: SymbolViewProps['name'];
  trailingIcon?: SymbolViewProps['name'];
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
};

export function FilterChip({
  label,
  icon,
  trailingIcon,
  selected,
  onPress,
  accessibilityLabel,
}: FilterChipProps) {
  const theme = useTheme();
  const foreground = selected ? theme.onAccent : theme.text;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        { backgroundColor: selected ? theme.accent : theme.backgroundElement },
        pressed && styles.pressed,
      ]}>
      {icon && <SymbolView name={icon} size={16} tintColor={foreground} />}
      <ThemedText type="small" style={{ color: foreground }}>
        {label}
      </ThemedText>
      {trailingIcon && <SymbolView name={trailingIcon} size={14} tintColor={foreground} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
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
