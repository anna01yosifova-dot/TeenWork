import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { PersonAvatar } from '@/components/network/person-avatar';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { account } from '@/data/mock-account';
import { jobDetails } from '@/data/mock-job-details';
import { jobs, type Job } from '@/data/mock-jobs';
import { connections } from '@/data/mock-network';
import { markJobApplied, useAppliedJobs } from '@/hooks/use-applied-jobs';
import { toggleSavedJob, useSavedJobs } from '@/hooks/use-saved-jobs';
import { useTheme } from '@/hooks/use-theme';
import { confirmAction } from '@/utils/dialogs';
import { formatPay } from '@/utils/format';
import { getInitials, getShortName } from '@/utils/initials';

function formatPosted(daysAgo: number) {
  if (daysAgo === 0) return 'Posted today';
  if (daysAgo === 1) return 'Posted yesterday';
  return `Posted ${daysAgo} days ago`;
}

/** Up to three other jobs in the same category, then with an overlapping schedule. */
function getSimilarJobs(job: Job) {
  const others = jobs.filter((j) => j.id !== job.id);
  const sameCategory = others.filter((j) => j.category === job.category);
  const sameSchedule = others.filter(
    (j) => j.category !== job.category && j.schedule.some((s) => job.schedule.includes(s)),
  );
  return [...sameCategory, ...sameSchedule].slice(0, 3);
}

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const savedIds = useSavedJobs();
  const appliedIds = useAppliedJobs();

  const job = jobs.find((j) => j.id === id);
  const detail = job ? jobDetails[job.id] : undefined;

  if (!job || !detail) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: 'Job not found' }} />
        <EmptyState
          title="This job isn't available"
          message="It may have been filled or removed by the employer."
          icon={{ ios: 'briefcase', android: 'work_off', web: 'work_off' }}
          actionLabel="Browse jobs"
          onAction={() => router.navigate('/jobs')}
        />
      </ThemedView>
    );
  }

  const saved = savedIds.has(job.id);
  const applied = appliedIds.has(job.id);
  const tooYoung = account.age < job.minAge;
  const needsGuardianApproval = account.age < 18;
  const insider = connections.find((person) => person.organization === job.employer);
  const similarJobs = getSimilarJobs(job);
  const locationText =
    job.distanceKm === null ? 'Remote' : `${job.location} · ${job.distanceKm} km`;

  const share = async () => {
    try {
      await Share.share({
        title: job.title,
        message: `${job.title} at ${job.employer} (${formatPay(job.payPerHour)}) — found on TeenWork`,
      });
    } catch {
      // Sharing isn't available everywhere (e.g. some desktop browsers); ignore.
    }
  };

  const apply = async () => {
    const confirmed = await confirmAction({
      title: `Apply to ${job.title}?`,
      message: needsGuardianApproval
        ? `${account.guardian.name} will be asked to approve, then your portfolio will be sent to ${job.employer}.`
        : `Your portfolio will be sent to ${job.employer}.`,
      confirmLabel: 'Apply',
    });
    if (confirmed) markJobApplied(job.id);
  };

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: job.employer,
          headerRight: () => (
            <Pressable
              onPress={share}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Share job"
              style={({ pressed }) => pressed && styles.pressed}>
              <SymbolView
                name={{ ios: 'square.and.arrow.up', android: 'share', web: 'share' }}
                size={20}
                tintColor={theme.accent}
              />
            </Pressable>
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 96 + insets.bottom }]}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.logo, { backgroundColor: job.brandColor }]}>
            <ThemedText style={styles.logoText}>{getInitials(job.employer)}</ThemedText>
          </View>
          <ThemedText style={styles.title}>{job.title}</ThemedText>
          <View style={styles.employerRow}>
            <ThemedText type="small" themeColor="textSecondary">
              {job.employer}
            </ThemedText>
            {detail.employer.verified && (
              <SymbolView
                name={{ ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' }}
                size={14}
                tintColor={theme.accent}
              />
            )}
            <ThemedText type="small" themeColor="textSecondary">
              · ★ {detail.employer.rating.toFixed(1)} ({detail.employer.reviewCount})
            </ThemedText>
          </View>
          <ThemedText type="small" themeColor="textSecondary" style={styles.posted}>
            {formatPosted(job.postedDaysAgo)}
          </ThemedText>
        </View>

        {/* Key facts */}
        <View style={styles.facts}>
          <Fact
            icon={{ ios: 'dollarsign.circle.fill', android: 'payments', web: 'payments' }}
            label="Pay"
            value={formatPay(job.payPerHour)}
            highlight
          />
          <Fact
            icon={{ ios: 'clock.fill', android: 'schedule', web: 'schedule' }}
            label="Hours"
            value={detail.hoursPerWeek}
          />
          <Fact
            icon={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
            label="Location"
            value={locationText}
          />
          <Fact
            icon={{ ios: 'person.fill.checkmark', android: 'how_to_reg', web: 'how_to_reg' }}
            label="Minimum age"
            value={`${job.minAge}+`}
          />
        </View>

        {/* Someone in your network works here */}
        {insider && (
          <ThemedView style={[styles.insider, { backgroundColor: theme.accentSoft }]}>
            <PersonAvatar person={insider} size={40} />
            <View style={styles.flex}>
              <ThemedText type="smallBold">{insider.name} works here</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {insider.role} · in your network
              </ThemedText>
            </View>
            <PillButton
              label={`Ask ${getShortName(insider.name)}`}
              variant="primary"
              onPress={() => router.navigate('/network')}
              accessibilityLabel={`Ask ${insider.name} for a referral in Network`}
            />
          </ThemedView>
        )}

        <Section title="About the role">
          <ThemedText type="small" style={styles.body}>
            {detail.description}
          </ThemedText>
        </Section>

        <Section title="What you'll do">
          <BulletList items={detail.responsibilities} />
        </Section>

        <Section title="Schedule">
          <View style={styles.tags}>
            {job.schedule.map((s) => (
              <Tag key={s} label={s} />
            ))}
          </View>
          <ThemedText type="small" style={styles.body}>
            {detail.shifts}
          </ThemedText>
        </Section>

        <Section title="Requirements">
          <BulletList items={detail.requirements} />
          {detail.workPermitRequired && (
            <Notice
              tone={account.workPermit === 'verified' ? 'success' : 'warning'}
              icon={{ ios: 'doc.text.fill', android: 'description', web: 'description' }}
              text={
                account.workPermit === 'verified'
                  ? 'Work permit required — yours is verified.'
                  : 'Work permit required — yours is still pending. You can apply, but the employer may ask for it before your first shift.'
              }
            />
          )}
        </Section>

        <Section title="Skills you'll build">
          <View style={styles.tags}>
            {detail.skills.map((skill) => (
              <Tag key={skill} label={skill} />
            ))}
          </View>
        </Section>

        <Section title={`About ${job.employer}`}>
          <ThemedText type="small" style={styles.body}>
            {detail.employer.about}
          </ThemedText>
          <View style={styles.employerStats}>
            <EmployerStat value={detail.employer.rating.toFixed(1)} label="Rating" />
            <EmployerStat value={String(detail.employer.reviewCount)} label="Reviews" />
            <EmployerStat value={String(detail.employer.teensHired)} label="Teens hired" />
          </View>
        </Section>

        {needsGuardianApproval && (
          <Notice
            tone="info"
            icon={{
              ios: 'figure.2.and.child.holdinghands',
              android: 'family_restroom',
              web: 'family_restroom',
            }}
            text={`${account.guardian.name} (your ${account.guardian.relation.toLowerCase()}) will be asked to approve your application before it's sent.`}
          />
        )}

        {similarJobs.length > 0 && (
          <Section title="Similar jobs">
            <ThemedView type="backgroundElement" style={styles.similarList}>
              {similarJobs.map((similar, index) => (
                <SimilarJobRow key={similar.id} job={similar} showDivider={index > 0} />
              ))}
            </ThemedView>
          </Section>
        )}
      </ScrollView>

      {/* Sticky action bar */}
      <ThemedView
        style={[
          styles.actionBar,
          { paddingBottom: insets.bottom + Spacing.three, borderTopColor: theme.backgroundSelected },
        ]}>
        <View style={styles.actionBarInner}>
          <Pressable
            onPress={() => toggleSavedJob(job.id)}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Unsave job' : 'Save job'}
            accessibilityState={{ selected: saved }}
            style={({ pressed }) => [
              styles.saveButton,
              { backgroundColor: theme.backgroundElement },
              pressed && styles.pressed,
            ]}>
            <SymbolView
              name={
                saved
                  ? { ios: 'bookmark.fill', android: 'bookmark_added', web: 'bookmark_added' }
                  : { ios: 'bookmark', android: 'bookmark', web: 'bookmark' }
              }
              size={22}
              tintColor={saved ? theme.accent : theme.text}
            />
          </Pressable>
          <PillButton
            label={
              applied
                ? needsGuardianApproval
                  ? 'Applied · Awaiting guardian approval'
                  : 'Application sent'
                : tooYoung
                  ? `Must be ${job.minAge}+ to apply`
                  : 'Apply now'
            }
            icon={
              applied
                ? { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }
                : { ios: 'paperplane.fill', android: 'send', web: 'send' }
            }
            variant={applied || tooYoung ? 'neutral' : 'primary'}
            disabled={applied || tooYoung}
            onPress={apply}
            style={styles.applyButton}
          />
        </View>
      </ThemedView>
    </ThemedView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <ThemedText type="smallBold" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

function Fact({
  icon,
  label,
  value,
  highlight = false,
}: {
  icon: SymbolViewProps['name'];
  label: string;
  value: string;
  highlight?: boolean;
}) {
  const theme = useTheme();
  return (
    <ThemedView type="backgroundElement" style={styles.fact}>
      <SymbolView name={icon} size={18} tintColor={theme.accent} />
      <ThemedText type="small" themeColor="textSecondary" style={styles.factLabel}>
        {label}
      </ThemedText>
      <ThemedText
        type="smallBold"
        style={highlight ? { color: theme.accent } : undefined}
        numberOfLines={2}>
        {value}
      </ThemedText>
    </ThemedView>
  );
}

function BulletList({ items }: { items: string[] }) {
  const theme = useTheme();
  return (
    <View style={styles.bullets}>
      {items.map((item) => (
        <View key={item} style={styles.bulletRow}>
          <View style={[styles.bulletDot, { backgroundColor: theme.accent }]} />
          <ThemedText type="small" style={[styles.body, styles.flex]}>
            {item}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

function Tag({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: theme.backgroundElement }]}>
      <ThemedText type="small">{label}</ThemedText>
    </View>
  );
}

function Notice({
  tone,
  icon,
  text,
}: {
  tone: 'info' | 'success' | 'warning';
  icon: SymbolViewProps['name'];
  text: string;
}) {
  const theme = useTheme();
  const colors = {
    info: { background: theme.accentSoft, foreground: theme.accent },
    success: { background: theme.successSoft, foreground: theme.success },
    warning: { background: theme.warningSoft, foreground: theme.warning },
  }[tone];

  return (
    <View style={[styles.notice, { backgroundColor: colors.background }]}>
      <SymbolView name={icon} size={18} tintColor={colors.foreground} />
      <ThemedText type="small" style={styles.flex}>
        {text}
      </ThemedText>
    </View>
  );
}

function EmployerStat({ value, label }: { value: string; label: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.employerStat}>
      <ThemedText style={styles.employerStatValue}>{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.factLabel}>
        {label}
      </ThemedText>
    </ThemedView>
  );
}

function SimilarJobRow({ job, showDivider }: { job: Job; showDivider: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${job.title} at ${job.employer}, ${formatPay(job.payPerHour)}`}
      style={({ pressed }) => [
        styles.similarRow,
        showDivider && {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.backgroundSelected,
        },
        pressed && { backgroundColor: theme.backgroundSelected },
      ]}>
      <View style={[styles.similarLogo, { backgroundColor: job.brandColor }]}>
        <ThemedText type="smallBold" style={styles.similarLogoText}>
          {getInitials(job.employer)}
        </ThemedText>
      </View>
      <View style={styles.flex}>
        <ThemedText type="smallBold" numberOfLines={1}>
          {job.title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
          {job.employer}
        </ThemedText>
      </View>
      <ThemedText type="smallBold" style={{ color: theme.accent }}>
        {formatPay(job.payPerHour)}
      </ThemedText>
      <SymbolView
        name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
        size={14}
        tintColor={theme.textSecondary}
      />
    </Pressable>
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
    padding: Spacing.three,
    gap: Spacing.four,
  },
  hero: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingTop: Spacing.two,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 700,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
    textAlign: 'center',
  },
  employerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  posted: {
    fontSize: 12,
    lineHeight: 16,
  },
  facts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  fact: {
    flexGrow: 1,
    flexBasis: '45%',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.half,
  },
  factLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  insider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  section: {
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    lineHeight: 21,
  },
  bullets: {
    gap: Spacing.two,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  tag: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two + Spacing.half,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  employerStats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  employerStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two + Spacing.half,
    borderRadius: Spacing.three,
  },
  employerStatValue: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: 700,
  },
  similarList: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  similarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
  },
  similarLogo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  similarLogoText: {
    color: '#ffffff',
  },
  actionBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  saveButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButton: {
    flex: 1,
    minHeight: 48,
  },
  pressed: {
    opacity: 0.7,
  },
});
