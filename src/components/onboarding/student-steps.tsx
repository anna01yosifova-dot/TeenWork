import { StyleSheet, TextInput, View } from 'react-native';

import { CheckboxRow, ChoiceGroup, FieldGroup, TextField } from '@/components/apply/form-controls';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { toggleItem } from '@/utils/arrays';
import {
  availabilityOptions,
  getAge,
  GUARDIAN_REQUIRED_UNDER,
  grades,
  guardianRelations,
  studentInterests,
  type FieldErrors,
  type StudentDraft,
  type StudentStepId,
} from '@/utils/registration';

type StudentStepProps = {
  step: StudentStepId;
  draft: StudentDraft;
  update: (patch: Partial<StudentDraft>) => void;
  errors: FieldErrors;
};

export function StudentStep({ step, draft, update, errors }: StudentStepProps) {
  switch (step) {
    case 'account':
      return (
        <View style={styles.step}>
          <View style={styles.row}>
            <View style={styles.flex}>
              <TextField
                label="First name"
                value={draft.firstName}
                onChangeText={(firstName) => update({ firstName })}
                autoComplete="given-name"
                textContentType="givenName"
                error={errors.firstName}
              />
            </View>
            <View style={styles.flex}>
              <TextField
                label="Last name"
                value={draft.lastName}
                onChangeText={(lastName) => update({ lastName })}
                autoComplete="family-name"
                textContentType="familyName"
                error={errors.lastName}
              />
            </View>
          </View>
          <TextField
            label="Email"
            value={draft.email}
            onChangeText={(email) => update({ email })}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            error={errors.email}
          />
          <TextField
            label="Password"
            hint="At least 8 characters, with a letter and a number."
            value={draft.password}
            onChangeText={(password) => update({ password })}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            error={errors.password}
          />
        </View>
      );

    case 'about': {
      const age = getAge(draft);
      return (
        <View style={styles.step}>
          <FieldGroup
            label="Date of birth"
            hint={age !== null ? `You're ${age}.` : 'We use this to show jobs you’re old enough for.'}
            error={errors.birthDate}>
            <View style={styles.row}>
              <DatePart
                label="Month"
                placeholder="MM"
                maxLength={2}
                value={draft.birthMonth}
                onChange={(birthMonth) => update({ birthMonth })}
                hasError={!!errors.birthDate}
              />
              <DatePart
                label="Day"
                placeholder="DD"
                maxLength={2}
                value={draft.birthDay}
                onChange={(birthDay) => update({ birthDay })}
                hasError={!!errors.birthDate}
              />
              <DatePart
                label="Year"
                placeholder="YYYY"
                maxLength={4}
                value={draft.birthYear}
                onChange={(birthYear) => update({ birthYear })}
                hasError={!!errors.birthDate}
                wide
              />
            </View>
          </FieldGroup>
          <TextField
            label="School"
            value={draft.school}
            onChangeText={(school) => update({ school })}
            placeholder="e.g. Lincoln High School"
            error={errors.school}
          />
          <FieldGroup label="Grade" error={errors.grade}>
            <ChoiceGroup
              options={grades}
              selected={draft.grade ? [draft.grade] : []}
              onToggle={(grade) => update({ grade })}
            />
          </FieldGroup>
          <TextField
            label="City or town"
            hint="Used to find jobs near you. We never show your address."
            value={draft.city}
            onChangeText={(city) => update({ city })}
            autoComplete="postal-address-locality"
            textContentType="addressCity"
            error={errors.city}
          />
        </View>
      );
    }

    case 'guardian':
      return (
        <View style={styles.step}>
          <Notice
            text={`Because you're under ${GUARDIAN_REQUIRED_UNDER}, a parent or guardian needs to approve your account. We'll email them a link — it only takes a minute.`}
          />
          <TextField
            label="Their full name"
            value={draft.guardianName}
            onChangeText={(guardianName) => update({ guardianName })}
            error={errors.guardianName}
          />
          <TextField
            label="Their email"
            value={draft.guardianEmail}
            onChangeText={(guardianEmail) => update({ guardianEmail })}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.guardianEmail}
          />
          <FieldGroup label="They are my…" error={errors.guardianRelation}>
            <ChoiceGroup
              options={guardianRelations}
              selected={draft.guardianRelation ? [draft.guardianRelation] : []}
              onToggle={(guardianRelation) => update({ guardianRelation })}
            />
          </FieldGroup>
        </View>
      );

    case 'interests':
      return (
        <View style={styles.step}>
          <FieldGroup
            label="What kinds of jobs interest you?"
            hint="Pick as many as you like. You can change these later."
            error={errors.interests}>
            <ChoiceGroup
              options={studentInterests}
              selected={draft.interests}
              onToggle={(interest) => update({ interests: toggleItem(draft.interests, interest) })}
            />
          </FieldGroup>
          <FieldGroup label="When can you usually work?" hint="Optional">
            <ChoiceGroup
              options={availabilityOptions}
              selected={draft.availability}
              onToggle={(slot) => update({ availability: toggleItem(draft.availability, slot) })}
            />
          </FieldGroup>
          <FieldGroup label="Almost done" error={errors.acceptedTerms}>
            <CheckboxRow
              checked={draft.acceptedTerms}
              onToggle={() => update({ acceptedTerms: !draft.acceptedTerms })}
              title="I agree to the TeenWork Terms, Privacy Policy and Community Safety Guidelines."
            />
          </FieldGroup>
        </View>
      );
  }
}

function DatePart({
  label,
  placeholder,
  maxLength,
  value,
  onChange,
  hasError,
  wide = false,
}: {
  label: string;
  placeholder: string;
  maxLength: number;
  value: string;
  onChange: (value: string) => void;
  hasError: boolean;
  wide?: boolean;
}) {
  const theme = useTheme();
  return (
    <View style={wide ? styles.dateWide : styles.flex}>
      <ThemedText type="small" themeColor="textSecondary" style={styles.dateLabel}>
        {label}
      </ThemedText>
      <ThemedView
        type="backgroundElement"
        style={[styles.dateInput, { borderColor: hasError ? theme.danger : 'transparent' }]}>
        <TextInput
          value={value}
          onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, maxLength))}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          keyboardType="number-pad"
          maxLength={maxLength}
          accessibilityLabel={`Birth ${label.toLowerCase()}`}
          style={[styles.dateText, { color: theme.text }]}
        />
      </ThemedView>
    </View>
  );
}

function Notice({ text }: { text: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.notice, { backgroundColor: theme.accentSoft }]}>
      <ThemedText type="small">{text}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  step: {
    gap: Spacing.four,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  flex: {
    flex: 1,
  },
  dateWide: {
    flex: 1.4,
  },
  dateLabel: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: Spacing.one,
  },
  dateInput: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
  },
  dateText: {
    fontSize: 16,
    fontFamily: Fonts.sans,
    minHeight: 48,
    textAlign: 'center',
  },
  notice: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
});
