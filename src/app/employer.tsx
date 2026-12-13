import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { signOut, useSession } from '@/hooks/use-session';
import { useTheme } from '@/hooks/use-theme';
import { confirmAction } from '@/utils/dialogs';
import { getInitials } from '@/utils/initials';

type ChecklistItem = {
  title: string;
  detail: string;
  state: 'done' | 'current' | 'locked';
};

/**
 * Placeholder employer home shown after employer onboarding.
 * The full employer experience (posting jobs, reviewing applicants) is still to come.
 */
export default function EmployerHomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const session = useSession();

  if (session.role !== 'employer') return null;
  const { profile } = session;

  const checklist: ChecklistItem[] = [
    { title: 'Create your account', detail: 'Done', state: 'done' },
    {
      title: 'Business verification',
      detail: 'In review · usually 1–2 business days',
      state: 'current',
    },
    { title: 'Post your first job', detail: 'Available once you’re verified', state: 'locked' },
    { title: 'Review applicants', detail: 'See portfolios and message students', state: 'locked' },
  ];

  const logOut = async () => {
    const confirmed = await confirmAction({
      title: 'Log out?',
      message: "Accounts aren't saved yet in this version, so you'll go back to sign-up.",
      confirmLabel: 'Log out',
    });
    if (confirmed) signOut();
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.four, paddingBottom: insets.bottom + Spacing.four },
        ]}>
        <View style={styles.header}>
          <View style={[styles.logo, { backgroundColor: '#16A34A' }]}>
            <ThemedText style={styles.logoText}>{getInitials(profile.businessName)}</ThemedText>
          </View>
          <View style={styles.headerText}>
            <ThemedText type="small" themeColor="textSecondary">
              Welcome, {profile.fullName.split(' ')[0]}
            </ThemedText>
            <ThemedText style={styles.businessName}>{profile.businessName}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {profile.businessType} · {profile.city}
            </ThemedText>
          </View>
        </View>

        <ThemedView style={[styles.statusCard, { backgroundColor: theme.warningSoft }]}>
          <SymbolView
            name={{ ios: 'hourglass', android: 'hourglass_top', web: 'hourglass_top' }}
            size={22}
            tintColor={theme.warning}
          />
          <View style={styles.flex}>
            <ThemedText type="smallBold">Verification in progress</ThemedText>
            <ThemedText type="small">
              We’ll email {profile.email} when your business is verified and you can start posting
              jobs.
            </ThemedText>
          </View>
        </ThemedView>

        <View style={styles.section}>
          <ThemedText type="smallBold">Getting started</ThemedText>
          <ThemedView type="backgroundElement" style={styles.checklist}>
            {checklist.map((item) => (
              <ChecklistRow key={item.title} item={item} />
            ))}
          </ThemedView>
        </View>

        <View style={styles.stats}>
          <Stat label="Open jobs" value="0" />
          <Stat label="Applicants" value="0" />
          <Stat label="Hires" value="0" />
        </View>

        <PillButton
          label="Post a job"
          icon={{ ios: 'plus', android: 'add', web: 'add' }}
          disabled
          style={styles.button}
          accessibilityLabel="Post a job, available after verification"
        />
        <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
          The employer dashboard is coming soon.
        </ThemedText>

        <PillButton
          label="Log out"
          variant="neutral"
          icon={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
          onPress={logOut}
          style={styles.button}
        />
      </ScrollView>
    </ThemedView>
  );
}

function ChecklistRow({ item }: { item: ChecklistItem }) {
  const theme = useTheme();
  const icon: SymbolViewProps['name'] =
    item.state === 'done'
      ? { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }
      : item.state === 'current'
        ? { ios: 'circle.dotted', android: 'pending', web: 'pending' }
        : { ios: 'lock.fill', android: 'lock', web: 'lock' };
  const color =
    item.state === 'done' ? theme.success : item.state === 'current' ? theme.warning : theme.textSecondary;

  return (
    <View style={styles.checklistRow}>
      <SymbolView name={icon} size={20} tintColor={color} />
      <View style={styles.flex}>
        <ThemedText type="small" themeColor={item.state === 'locked' ? 'textSecondary' : 'text'}>
          {item.title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.detail}>
          {item.detail}
        </ThemedText>
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.stat}>
      <ThemedText style={styles.statValue}>{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.detail}>
        {label}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#ffffff',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
  },
  headerText: {
    flex: 1,
  },
  businessName: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  section: {
    gap: Spacing.two,
  },
  checklist: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  detail: {
    fontSize: 12,
    lineHeight: 16,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
  },
  statValue: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700,
  },
  button: {
    minHeight: 48,
  },
  center: {
    textAlign: 'center',
    marginTop: -Spacing.two,
  },
});
