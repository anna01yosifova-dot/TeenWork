import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PillButton } from '@/components/pill-button';
import { SegmentedControl } from '@/components/segmented-control';
import { SettingsGroup } from '@/components/settings/settings-group';
import { SettingsRow } from '@/components/settings/settings-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing, WebTabBarInset } from '@/constants/theme';
import {
  jobPreferences,
  notificationSettings,
  visibilityDescriptions,
  visibilityOptions,
  type NotificationSettingId,
  type ProfileVisibility,
} from '@/data/mock-account';
import { useCurrentStudent } from '@/hooks/use-current-student';
import { signOut } from '@/hooks/use-session';
import { useTheme } from '@/hooks/use-theme';
import { confirmAction, showMessage } from '@/utils/dialogs';
import { getInitials } from '@/utils/initials';

const iconColors = {
  blue: '#2563EB',
  green: '#16A34A',
  orange: '#EA580C',
  purple: '#7C3AED',
  pink: '#DB2777',
  teal: '#0891B2',
  yellow: '#CA8A04',
  gray: '#6B7280',
};

/** Placeholder for rows whose detail screens don't exist yet. */
function comingSoon(feature: string) {
  return () => showMessage(feature, 'This screen is coming soon.');
}

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const student = useCurrentStudent();

  const [notifications, setNotifications] = useState<Record<NotificationSettingId, boolean>>(
    () =>
      Object.fromEntries(notificationSettings.map((s) => [s.id, s.defaultValue])) as Record<
        NotificationSettingId,
        boolean
      >,
  );
  const [visibility, setVisibility] = useState<ProfileVisibility>('verified');
  const [showSchool, setShowSchool] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(false);

  const handleLogOut = async () => {
    const confirmed = await confirmAction({
      title: 'Log out?',
      message: "Accounts aren't saved yet in this version, so you'll go back to sign-up.",
      confirmLabel: 'Log out',
    });
    if (confirmed) signOut();
  };

  const handleDeactivate = async () => {
    const confirmed = await confirmAction({
      title: 'Deactivate account?',
      message:
        'Your profile will be hidden from employers until you log in again. Your guardian will be notified.',
      confirmLabel: 'Deactivate',
      destructive: true,
    });
    if (confirmed) showMessage('Deactivate account', 'Account deactivation is not connected yet.');
  };

  const handleDelete = async () => {
    const confirmed = await confirmAction({
      title: 'Delete account?',
      message:
        'This permanently deletes your profile, portfolio, applications and messages. This cannot be undone.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (confirmed) showMessage('Delete account', 'Account deletion is not connected yet.');
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + WebTabBarInset + Spacing.three,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
          },
        ]}>
        <ThemedText style={styles.headline}>Profile</ThemedText>

        {/* Account header */}
        <ThemedView type="backgroundElement" style={styles.headerCard}>
          <View style={styles.identity}>
            <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
              <ThemedText style={[styles.avatarText, { color: theme.onAccent }]}>
                {getInitials(student.name)}
              </ThemedText>
            </View>
            <View style={styles.identityText}>
              <ThemedText style={styles.name}>{student.name}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                {student.email}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.memberSince}>
                Age {student.age} · Member since {student.memberSince}
              </ThemedText>
            </View>
          </View>
          <View style={styles.headerActions}>
            <PillButton
              label="Edit profile"
              icon={{ ios: 'pencil', android: 'edit', web: 'edit' }}
              variant="soft"
              onPress={comingSoon('Edit profile')}
              style={styles.headerAction}
            />
            <PillButton
              label="View portfolio"
              icon={{ ios: 'person.text.rectangle', android: 'badge', web: 'badge' }}
              variant="neutral"
              onPress={() => router.navigate('/portfolio')}
              style={styles.headerAction}
            />
          </View>
        </ThemedView>

        <SettingsGroup title="Account">
          <SettingsRow
            label="Personal info"
            description="Name, birthday, school"
            icon={{ ios: 'person.fill', android: 'person', web: 'person' }}
            iconColor={iconColors.blue}
            onPress={comingSoon('Personal info')}
          />
          <SettingsRow
            label="Email & phone"
            description={student.phone || 'Add a phone number'}
            icon={{ ios: 'envelope.fill', android: 'mail', web: 'mail' }}
            iconColor={iconColors.teal}
            onPress={comingSoon('Email & phone')}
          />
          <SettingsRow
            label="Password & security"
            description="Two-step verification on"
            icon={{ ios: 'lock.fill', android: 'lock', web: 'lock' }}
            iconColor={iconColors.gray}
            onPress={comingSoon('Password & security')}
          />
        </SettingsGroup>

        <SettingsGroup
          title={student.guardian ? 'Guardian & verification' : 'Verification'}
          footer={
            student.guardian
              ? "Because you're under 18, your guardian approves new job applications and can see which employers you message."
              : undefined
          }>
          {student.guardian && (
            <SettingsRow
              label="Parent / guardian"
              description={`${student.guardian.name} · ${student.guardian.relation}`}
              icon={{
                ios: 'figure.2.and.child.holdinghands',
                android: 'family_restroom',
                web: 'family_restroom',
              }}
              iconColor={iconColors.pink}
              status={student.guardian.status}
              onPress={comingSoon('Parent / guardian')}
            />
          )}
          <SettingsRow
            label="ID verification"
            description="Confirms your age for employers"
            icon={{ ios: 'person.text.rectangle.fill', android: 'badge', web: 'badge' }}
            iconColor={iconColors.green}
            status={student.idVerification}
            onPress={comingSoon('ID verification')}
          />
          <SettingsRow
            label="Work permit"
            description="Required for some jobs in your area"
            icon={{ ios: 'doc.text.fill', android: 'description', web: 'description' }}
            iconColor={iconColors.orange}
            status={student.workPermit}
            onPress={comingSoon('Work permit')}
          />
        </SettingsGroup>

        <SettingsGroup title="Job preferences" footer="Used to pick your recommended jobs on Home.">
          <SettingsRow
            label="Availability"
            value={jobPreferences.availability}
            icon={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }}
            iconColor={iconColors.blue}
            onPress={comingSoon('Availability')}
          />
          <SettingsRow
            label="Job types"
            value={jobPreferences.jobTypes}
            icon={{ ios: 'briefcase.fill', android: 'work', web: 'work' }}
            iconColor={iconColors.purple}
            onPress={comingSoon('Job types')}
          />
          <SettingsRow
            label="Distance"
            value={jobPreferences.maxDistance}
            icon={{ ios: 'location.fill', android: 'near_me', web: 'near_me' }}
            iconColor={iconColors.teal}
            onPress={comingSoon('Distance')}
          />
          <SettingsRow
            label="Minimum pay"
            value={jobPreferences.minPay}
            icon={{ ios: 'dollarsign.circle.fill', android: 'payments', web: 'payments' }}
            iconColor={iconColors.green}
            onPress={comingSoon('Minimum pay')}
          />
        </SettingsGroup>

        <SettingsGroup title="Notifications">
          {notificationSettings.map((setting) => (
            <SettingsRow
              key={setting.id}
              label={setting.label}
              description={setting.description}
              icon={
                setting.id === 'weeklyDigest'
                  ? { ios: 'envelope.open.fill', android: 'drafts', web: 'drafts' }
                  : setting.id === 'messages'
                    ? { ios: 'bubble.left.fill', android: 'chat_bubble', web: 'chat_bubble' }
                    : { ios: 'bell.fill', android: 'notifications', web: 'notifications' }
              }
              iconColor={setting.id === 'weeklyDigest' ? iconColors.gray : iconColors.orange}
              toggle={{
                value: notifications[setting.id],
                onValueChange: (value) =>
                  setNotifications((prev) => ({ ...prev, [setting.id]: value })),
              }}
            />
          ))}
        </SettingsGroup>

        <View style={styles.privacyBlock}>
          <ThemedText type="small" themeColor="textSecondary" style={styles.groupTitle}>
            PRIVACY & SAFETY
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.visibilityCard}>
            <ThemedText type="small">Who can see your full profile</ThemedText>
            <SegmentedControl
              options={visibilityOptions}
              value={visibility}
              onChange={setVisibility}
              accessibilityLabel="Profile visibility"
            />
            <ThemedText type="small" themeColor="textSecondary" style={styles.visibilityHint}>
              {visibilityDescriptions[visibility]}
            </ThemedText>
          </ThemedView>
          <SettingsGroup>
            <SettingsRow
              label="Show my school"
              description="Displayed on your profile and portfolio"
              icon={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }}
              iconColor={iconColors.blue}
              toggle={{ value: showSchool, onValueChange: setShowSchool }}
            />
            <SettingsRow
              label="Show when I'm online"
              icon={{ ios: 'circle.fill', android: 'circle', web: 'circle' }}
              iconColor={iconColors.green}
              toggle={{ value: showOnlineStatus, onValueChange: setShowOnlineStatus }}
            />
            <SettingsRow
              label="Blocked accounts"
              value="0"
              icon={{ ios: 'hand.raised.fill', android: 'block', web: 'block' }}
              iconColor={iconColors.gray}
              onPress={comingSoon('Blocked accounts')}
            />
            <SettingsRow
              label="Safety center"
              description="Tips for safe work and reporting"
              icon={{ ios: 'shield.lefthalf.filled', android: 'shield', web: 'shield' }}
              iconColor={iconColors.teal}
              onPress={comingSoon('Safety center')}
            />
          </SettingsGroup>
        </View>

        <SettingsGroup title="Support">
          <SettingsRow
            label="Help center"
            icon={{ ios: 'questionmark.circle.fill', android: 'help', web: 'help' }}
            iconColor={iconColors.blue}
            onPress={comingSoon('Help center')}
          />
          <SettingsRow
            label="Contact support"
            icon={{ ios: 'envelope.fill', android: 'support_agent', web: 'support_agent' }}
            iconColor={iconColors.teal}
            onPress={comingSoon('Contact support')}
          />
          <SettingsRow
            label="Terms & privacy policy"
            icon={{ ios: 'doc.plaintext.fill', android: 'policy', web: 'policy' }}
            iconColor={iconColors.gray}
            onPress={comingSoon('Terms & privacy policy')}
          />
        </SettingsGroup>

        <SettingsGroup title="Account management">
          <SettingsRow
            label="Download my data"
            description="Get a copy of your profile and activity"
            icon={{ ios: 'arrow.down.circle.fill', android: 'download', web: 'download' }}
            iconColor={iconColors.purple}
            onPress={comingSoon('Download my data')}
          />
          <SettingsRow
            label="Deactivate account"
            icon={{ ios: 'pause.circle.fill', android: 'pause_circle', web: 'pause_circle' }}
            iconColor={iconColors.yellow}
            onPress={handleDeactivate}
          />
          <SettingsRow
            label="Delete account"
            icon={{ ios: 'trash.fill', android: 'delete', web: 'delete' }}
            iconColor={iconColors.gray}
            onPress={handleDelete}
            destructive
          />
        </SettingsGroup>

        <PillButton
          label="Log out"
          icon={{
            ios: 'rectangle.portrait.and.arrow.right',
            android: 'logout',
            web: 'logout',
          }}
          variant="neutral"
          onPress={handleLogOut}
          style={styles.logOut}
        />

        <ThemedText type="small" themeColor="textSecondary" style={styles.version}>
          TeenWork {Constants.expoConfig?.version ?? ''}
        </ThemedText>
      </ScrollView>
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
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 700,
  },
  headerCard: {
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: Spacing.three,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
  },
  identityText: {
    flex: 1,
    gap: Spacing.half,
  },
  name: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: 700,
  },
  memberSince: {
    fontSize: 12,
    lineHeight: 16,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  headerAction: {
    flex: 1,
  },
  privacyBlock: {
    gap: Spacing.two,
  },
  groupTitle: {
    fontSize: 12,
    letterSpacing: 0.5,
    paddingHorizontal: Spacing.three,
  },
  visibilityCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two + Spacing.half,
  },
  visibilityHint: {
    fontSize: 12,
    lineHeight: 16,
  },
  logOut: {
    minHeight: 48,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
  },
});
