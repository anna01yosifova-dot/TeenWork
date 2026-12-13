import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { FilterChip } from '@/components/jobs/filter-chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Label, optional hint, the control, and an error message. */
export function FieldGroup({
  label,
  hint,
  error,
  children,
}: {
  label?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  const theme = useTheme();
  return (
    <View style={styles.group}>
      {(label || hint) && (
        <View>
          {label && <ThemedText type="smallBold">{label}</ThemedText>}
          {hint && (
            <ThemedText type="small" themeColor="textSecondary" style={styles.hint}>
              {hint}
            </ThemedText>
          )}
        </View>
      )}
      {children}
      {error && (
        <View style={styles.errorRow} accessibilityLiveRegion="polite">
          <SymbolView
            name={{ ios: 'exclamationmark.circle.fill', android: 'error', web: 'error' }}
            size={14}
            tintColor={theme.danger}
          />
          <ThemedText type="small" style={[styles.errorText, { color: theme.danger }]}>
            {error}
          </ThemedText>
        </View>
      )}
    </View>
  );
}

type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  hint?: string;
  error?: string;
  /** Shows a character counter when set. */
  maxCount?: number;
};

export function TextField({ label, hint, error, maxCount, multiline, value, ...inputProps }: TextFieldProps) {
  const theme = useTheme();
  const count = value?.length ?? 0;

  return (
    <FieldGroup label={label} hint={hint} error={error}>
      <ThemedView
        type="backgroundElement"
        style={[styles.inputWrapper, error ? { borderColor: theme.danger } : null]}>
        <TextInput
          {...inputProps}
          value={value}
          multiline={multiline}
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel={label}
          style={[styles.input, multiline && styles.multiline, { color: theme.text }]}
        />
      </ThemedView>
      {maxCount !== undefined && (
        <ThemedText
          type="small"
          style={[
            styles.counter,
            { color: count > maxCount ? theme.danger : theme.textSecondary },
          ]}>
          {count}/{maxCount}
        </ThemedText>
      )}
    </FieldGroup>
  );
}

/** A wrap of chips; single- or multi-select. */
export function ChoiceGroup<T extends string>({
  options,
  selected,
  onToggle,
}: {
  options: readonly T[];
  selected: readonly T[];
  onToggle: (option: T) => void;
}) {
  return (
    <View style={styles.choices}>
      {options.map((option) => (
        <FilterChip
          key={option}
          label={option}
          selected={selected.includes(option)}
          onPress={() => onToggle(option)}
        />
      ))}
    </View>
  );
}

export function CheckboxRow({
  checked,
  onToggle,
  title,
  subtitle,
}: {
  checked: boolean;
  onToggle: () => void;
  title: string;
  subtitle?: string;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={({ pressed }) => [styles.checkboxRow, pressed && styles.pressed]}>
      <View
        style={[
          styles.checkbox,
          checked
            ? { backgroundColor: theme.accent, borderColor: theme.accent }
            : { borderColor: theme.textSecondary },
        ]}>
        {checked && (
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            size={14}
            tintColor={theme.onAccent}
          />
        )}
      </View>
      <View style={styles.checkboxText}>
        <ThemedText type="small">{title}</ThemedText>
        {subtitle && (
          <ThemedText type="small" themeColor="textSecondary" style={styles.hint}>
            {subtitle}
          </ThemedText>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: Spacing.two,
  },
  hint: {
    fontSize: 12,
    lineHeight: 16,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  errorText: {
    fontSize: 13,
    lineHeight: 18,
  },
  inputWrapper: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: Spacing.three,
  },
  input: {
    fontSize: 16,
    fontFamily: Fonts.sans,
    paddingVertical: Spacing.three - Spacing.one,
    minHeight: 48,
  },
  multiline: {
    minHeight: 140,
    textAlignVertical: 'top',
    paddingTop: Spacing.three,
  },
  counter: {
    alignSelf: 'flex-end',
    fontSize: 12,
    lineHeight: 16,
  },
  choices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxText: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
