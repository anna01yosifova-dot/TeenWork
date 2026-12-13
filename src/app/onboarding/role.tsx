import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RoleCard } from '@/components/onboarding/role-card';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Role } from '@/utils/registration';

export default function RoleScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [role, setRole] = useState<Role | null>(null);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heading}>
          <ThemedText style={styles.title}>How will you use TeenWork?</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            We’ll tailor sign-up to you.
          </ThemedText>
        </View>

        <View accessibilityRole="radiogroup" style={styles.cards}>
          <RoleCard
            title="I'm a student"
            description="Find jobs and build my experience"
            points={['Browse jobs picked for your age', 'Build a portfolio of your work', 'Your guardian stays in the loop']}
            icon={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }}
            color="#2563EB"
            selected={role === 'student'}
            onPress={() => setRole('student')}
          />
          <RoleCard
            title="I'm hiring"
            description="For businesses and families"
            points={['Post jobs for students nearby', 'Review applications and portfolios', 'Verified employer badge']}
            icon={{ ios: 'building.2.fill', android: 'store', web: 'store' }}
            color="#16A34A"
            selected={role === 'employer'}
            onPress={() => setRole('employer')}
          />
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: insets.bottom + Spacing.three, borderTopColor: theme.backgroundSelected },
        ]}>
        <PillButton
          label={
            role === 'employer'
              ? 'Continue as employer'
              : role === 'student'
                ? 'Continue as student'
                : 'Choose one to continue'
          }
          disabled={!role}
          onPress={() => role && router.push({ pathname: '/onboarding/register', params: { role } })}
          style={styles.button}
        />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.four,
    paddingTop: Spacing.two,
    gap: Spacing.four,
  },
  heading: {
    gap: Spacing.one,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 700,
  },
  cards: {
    gap: Spacing.three,
  },
  footer: {
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  button: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    minHeight: 52,
  },
});
