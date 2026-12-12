import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, Switch, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { VerificationStatus } from '@/data/mock-account';
import { useTheme } from '@/hooks/use-theme';

type SettingsRowProps = {
  label: string;
  icon: SymbolViewProps['name'];
  /** Background of the icon tile. */
  iconColor: string;
  description?: string;
  /** Secondary text on the right (e.g. the current value). */
  value?: string;
  status?: VerificationStatus;
  /** Turns the row into a switch. */
  toggle?: { value: boolean; onValueChange: (value: boolean) => void };
  onPress?: () => void;
  destructive?: boolean;
};

const statusLabels: Record<VerificationStatus, string> = {
  verified: 'Verified',
  pending: 'Pending',
  'not-started': 'Not started',
};

export function SettingsRow({
  label,
  icon,
  iconColor,
  description,
  value,
  status,
  toggle,
  onPress,
  destructive = false,
}: SettingsRowProps) {
  const theme = useTheme();
  const labelColor = destructive ? theme.danger : theme.text;

  const content = (
    <>
      <View style={[styles.iconTile, { backgroundColor: destructive ? theme.danger : iconColor }]}>
        <SymbolView name={icon} size={16} tintColor="#ffffff" />
      </View>

      <View style={styles.text}>
        <ThemedText type="small" style={{ color: labelColor }}>
          {label}
        </ThemedText>
        {description && (
          <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
            {description}
          </ThemedText>
        )}
      </View>

      {status && <StatusBadge status={status} />}

      {value && (
        <ThemedText
          type="small"
          themeColor="textSecondary"
          numberOfLines={1}
          style={styles.value}>
          {value}
        </ThemedText>
      )}

      {toggle ? (
        <Switch
          value={toggle.value}
          onValueChange={toggle.onValueChange}
          trackColor={{ false: theme.backgroundSelected, true: theme.accent }}
          thumbColor={Platform.OS === 'android' ? '#ffffff' : undefined}
          ios_backgroundColor={theme.backgroundSelected}
          accessibilityLabel={label}
        />
      ) : (
        onPress &&
        !destructive && (
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={14}
            tintColor={theme.textSecondary}
          />
        )
      )}
    </>
  );

  if (toggle || !onPress) {
    return <View style={styles.row}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={value ? `Currently ${value}` : undefined}
      style={({ pressed }) => [
        styles.row,
        pressed && { backgroundColor: theme.backgroundSelected },
      ]}>
      {content}
    </Pressable>
  );
}

function StatusBadge({ status }: { status: VerificationStatus }) {
  const theme = useTheme();
  const colors = {
    verified: { background: theme.successSoft, foreground: theme.success },
    pending: { background: theme.warningSoft, foreground: theme.warning },
    'not-started': { background: theme.backgroundSelected, foreground: theme.textSecondary },
  }[status];

  return (
    <View style={[styles.badge, { backgroundColor: colors.background }]}>
      <ThemedText type="small" style={[styles.badgeText, { color: colors.foreground }]}>
        {statusLabels[status]}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + Spacing.half,
    minHeight: 52,
  },
  iconTile: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
  value: {
    flexShrink: 1,
    maxWidth: '45%',
    textAlign: 'right',
  },
  badge: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: 600,
  },
});
