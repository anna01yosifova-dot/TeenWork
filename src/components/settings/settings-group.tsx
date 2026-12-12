import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SettingsGroupProps = {
  title?: string;
  footer?: string;
  children: ReactNode;
};

/** A titled, rounded group of settings rows with dividers between them. */
export function SettingsGroup({ title, footer, children }: SettingsGroupProps) {
  const theme = useTheme();
  const rows = Children.toArray(children).filter(Boolean);

  return (
    <View style={styles.container}>
      {title && (
        <ThemedText type="small" themeColor="textSecondary" style={styles.title}>
          {title.toUpperCase()}
        </ThemedText>
      )}
      <ThemedView type="backgroundElement" style={styles.group}>
        {rows.map((row, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
            )}
            {row}
          </Fragment>
        ))}
      </ThemedView>
      {footer && (
        <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
          {footer}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  title: {
    fontSize: 12,
    letterSpacing: 0.5,
    paddingHorizontal: Spacing.three,
  },
  group: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    // Line up with the row text, past the icon.
    marginLeft: Spacing.three + 30 + Spacing.three,
  },
  footer: {
    fontSize: 12,
    lineHeight: 16,
    paddingHorizontal: Spacing.three,
  },
});
