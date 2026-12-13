import { router } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const highlights: { icon: SymbolViewProps['name']; title: string; detail: string }[] = [
  {
    icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
    title: 'Real jobs near you',
    detail: 'After-school, weekend and summer work picked for students.',
  },
  {
    icon: { ios: 'checkmark.shield.fill', android: 'verified_user', web: 'verified_user' },
    title: 'Safe by design',
    detail: 'Every employer is verified, and guardians stay in the loop.',
  },
  {
    icon: { ios: 'star.fill', android: 'star', web: 'star' },
    title: 'Build your portfolio',
    detail: 'Turn every job into experience, skills and references.',
  },
];

export default function WelcomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.six, paddingBottom: insets.bottom + Spacing.four },
        ]}>
        <View style={styles.hero}>
          <View style={[styles.logo, { backgroundColor: theme.accent }]}>
            <SymbolView
              name={{ ios: 'briefcase.fill', android: 'work', web: 'work' }}
              size={36}
              tintColor={theme.onAccent}
            />
          </View>
          <ThemedText style={styles.brand}>TeenWork</ThemedText>
          <ThemedText style={styles.tagline}>
            First jobs for students.{'\n'}Trusted hiring for employers.
          </ThemedText>
        </View>

        <View style={styles.highlights}>
          {highlights.map((item) => (
            <View key={item.title} style={styles.highlight}>
              <View style={[styles.highlightIcon, { backgroundColor: theme.accentSoft }]}>
                <SymbolView name={item.icon} size={20} tintColor={theme.accent} />
              </View>
              <View style={styles.highlightText}>
                <ThemedText type="smallBold">{item.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {item.detail}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <PillButton
            label="Get started"
            onPress={() => router.push('/onboarding/role')}
            style={styles.primaryButton}
          />
          <ThemedText type="small" themeColor="textSecondary" style={styles.footnote}>
            For students aged 14–19 and the businesses that hire them.
          </ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.five,
  },
  hero: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  brand: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: 800,
  },
  tagline: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  highlights: {
    gap: Spacing.four,
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  highlightIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightText: {
    flex: 1,
  },
  actions: {
    marginTop: 'auto',
    gap: Spacing.three,
  },
  primaryButton: {
    minHeight: 52,
  },
  footnote: {
    textAlign: 'center',
  },
});
