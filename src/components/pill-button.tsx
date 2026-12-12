import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PillButtonProps = {
  label: string;
  onPress?: () => void;
  icon?: SymbolViewProps['name'];
  /** primary = solid accent, soft = tinted accent, neutral = gray. */
  variant?: 'primary' | 'soft' | 'neutral';
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function PillButton({
  label,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
  accessibilityLabel,
  style,
}: PillButtonProps) {
  const theme = useTheme();
  const colors = {
    primary: { background: theme.accent, foreground: theme.onAccent },
    soft: { background: theme.accentSoft, foreground: theme.accent },
    neutral: { background: theme.backgroundSelected, foreground: theme.text },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.background },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      {icon && <SymbolView name={icon} size={14} tintColor={colors.foreground} />}
      <ThemedText type="smallBold" style={{ color: colors.foreground }} numberOfLines={1}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one + Spacing.half,
    minHeight: 36,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.7,
  },
});
