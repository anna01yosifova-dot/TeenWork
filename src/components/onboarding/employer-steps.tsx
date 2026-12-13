import { StyleSheet, View } from 'react-native';

import { CheckboxRow, ChoiceGroup, FieldGroup, TextField } from '@/components/apply/form-controls';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  businessTypes,
  teamSizes,
  type EmployerDraft,
  type EmployerStepId,
  type FieldErrors,
} from '@/utils/registration';

type EmployerStepProps = {
  step: EmployerStepId;
  draft: EmployerDraft;
  update: (patch: Partial<EmployerDraft>) => void;
  errors: FieldErrors;
};

export function EmployerStep({ step, draft, update, errors }: EmployerStepProps) {
  const theme = useTheme();

  switch (step) {
    case 'account':
      return (
        <View style={styles.step}>
          <TextField
            label="Your full name"
            value={draft.fullName}
            onChangeText={(fullName) => update({ fullName })}
            autoComplete="name"
            textContentType="name"
            error={errors.fullName}
          />
          <TextField
            label="Work email"
            hint="Students and guardians see your business name, not your email."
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
          <TextField
            label="Phone"
            hint="Used for verification only."
            value={draft.phone}
            onChangeText={(phone) => update({ phone })}
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
            error={errors.phone}
          />
        </View>
      );

    case 'business':
      return (
        <View style={styles.step}>
          <TextField
            label="Business name"
            hint="Hiring for your household? Use your family name, e.g. “The Nguyen Family”."
            value={draft.businessName}
            onChangeText={(businessName) => update({ businessName })}
            autoComplete="organization"
            textContentType="organizationName"
            error={errors.businessName}
          />
          <FieldGroup label="Type of business" error={errors.businessType}>
            <ChoiceGroup
              options={businessTypes}
              selected={draft.businessType ? [draft.businessType] : []}
              onToggle={(businessType) => update({ businessType })}
            />
          </FieldGroup>
          <TextField
            label="City or town"
            hint="Where students would work."
            value={draft.city}
            onChangeText={(city) => update({ city })}
            textContentType="addressCity"
            error={errors.city}
          />
          <TextField
            label="Website or social page"
            hint="Optional, but it helps us verify you faster."
            value={draft.website}
            onChangeText={(website) => update({ website })}
            keyboardType="url"
            autoCapitalize="none"
            autoComplete="url"
            textContentType="URL"
            placeholder="example.com"
            error={errors.website}
          />
          <FieldGroup label="Team size" error={errors.teamSize}>
            <ChoiceGroup
              options={teamSizes}
              selected={draft.teamSize ? [draft.teamSize] : []}
              onToggle={(teamSize) => update({ teamSize })}
            />
          </FieldGroup>
        </View>
      );

    case 'agreements':
      return (
        <View style={styles.step}>
          <View style={[styles.notice, { backgroundColor: theme.accentSoft }]}>
            <ThemedText type="smallBold">Keeping students safe</ThemedText>
            <ThemedText type="small">
              Every employer on TeenWork is verified before posting jobs. Verification usually takes
              1–2 business days.
            </ThemedText>
          </View>
          <FieldGroup label="Please confirm" error={errors.agreeLaborLaws}>
            <CheckboxRow
              checked={draft.agreeLaborLaws}
              onToggle={() => update({ agreeLaborLaws: !draft.agreeLaborLaws })}
              title="I'll follow youth employment laws"
              subtitle="Including work permits, hour limits and minimum wage for students."
            />
          </FieldGroup>
          <FieldGroup error={errors.agreeSafety}>
            <CheckboxRow
              checked={draft.agreeSafety}
              onToggle={() => update({ agreeSafety: !draft.agreeSafety })}
              title="I'll follow the Community Safety Guidelines"
              subtitle="Keep messages on TeenWork, where guardians can see them, and never meet a student alone off-site for interviews."
            />
          </FieldGroup>
          <FieldGroup error={errors.agreeVerification}>
            <CheckboxRow
              checked={draft.agreeVerification}
              onToggle={() => update({ agreeVerification: !draft.agreeVerification })}
              title="I agree to business and identity verification"
              subtitle="We may ask for a business license or ID, and a background check for jobs involving children."
            />
          </FieldGroup>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  step: {
    gap: Spacing.three,
  },
  notice: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
});
