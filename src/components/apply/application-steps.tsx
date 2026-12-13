import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  CheckboxRow,
  ChoiceGroup,
  FieldGroup,
  TextField,
} from '@/components/apply/form-controls';
import { FilterChip } from '@/components/jobs/filter-chip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import {
  MESSAGE_MAX_LENGTH,
  hoursOptions,
  messageStarters,
  startOptions,
  timeSlots,
  weekdays,
} from '@/data/mock-application';
import type { Job } from '@/data/mock-jobs';
import { experience, projects } from '@/data/mock-portfolio';
import { useCurrentStudent } from '@/hooks/use-current-student';
import { useTheme } from '@/hooks/use-theme';
import { toggleItem } from '@/utils/arrays';
import {
  getQuestions,
  type ApplicationDraft,
  type StepErrors,
} from '@/utils/application';

export type StepProps = {
  job: Job;
  draft: ApplicationDraft;
  update: (patch: Partial<ApplicationDraft>) => void;
  errors: StepErrors;
};

export function AboutStep({ draft, update, errors }: StepProps) {
  const student = useCurrentStudent();
  return (
    <View style={styles.step}>
      <StepIntro text="We filled this in from your profile. Employers use it to contact you." />
      <TextField
        label="Full name"
        value={draft.name}
        onChangeText={(name) => update({ name })}
        autoComplete="name"
        textContentType="name"
        error={errors.name}
      />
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
        label="Phone"
        value={draft.phone}
        onChangeText={(phone) => update({ phone })}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        error={errors.phone}
      />
      <ThemedView type="backgroundElement" style={styles.infoCard}>
        <InfoLine label="School" value={student.school} />
        <InfoLine label="Age" value={String(student.age)} />
        {student.guardian && (
          <InfoLine
            label="Guardian"
            value={`${student.guardian.name} (${student.guardian.relation})`}
          />
        )}
      </ThemedView>
    </View>
  );
}

export function AvailabilityStep({ job, draft, update, errors }: StepProps) {
  return (
    <View style={styles.step}>
      <StepIntro text={`This job's schedule: ${job.schedule.join(', ')}. Tell the employer when you can work.`} />
      <FieldGroup label="Which days can you work?" error={errors.days}>
        <ChoiceGroup
          options={weekdays}
          selected={draft.days}
          onToggle={(day) => update({ days: toggleItem(draft.days, day) })}
        />
      </FieldGroup>
      <FieldGroup label="What times?" error={errors.timeSlots}>
        <ChoiceGroup
          options={timeSlots}
          selected={draft.timeSlots}
          onToggle={(slot) => update({ timeSlots: toggleItem(draft.timeSlots, slot) })}
        />
      </FieldGroup>
      <FieldGroup label="When can you start?" error={errors.start}>
        <ChoiceGroup
          options={startOptions}
          selected={draft.start ? [draft.start] : []}
          onToggle={(start) => update({ start })}
        />
      </FieldGroup>
      <FieldGroup label="Hours per week" hint="Remember to leave time for school!" error={errors.hours}>
        <ChoiceGroup
          options={hoursOptions}
          selected={draft.hours ? [draft.hours] : []}
          onToggle={(hours) => update({ hours })}
        />
      </FieldGroup>
    </View>
  );
}

export function QuestionsStep({ job, draft, update, errors }: StepProps) {
  const setAnswer = (id: string, value: string) =>
    update({ answers: { ...draft.answers, [id]: value } });

  return (
    <View style={styles.step}>
      <StepIntro text={`${job.employer} asks every applicant these questions.`} />
      {getQuestions(job).map((question) => (
        <FieldGroup key={question.id} label={question.text} error={errors[question.id]}>
          <ChoiceGroup
            options={question.type === 'yes-no' ? ['Yes', 'No'] : (question.options ?? [])}
            selected={draft.answers[question.id] ? [draft.answers[question.id]] : []}
            onToggle={(value) => setAnswer(question.id, value)}
          />
        </FieldGroup>
      ))}
    </View>
  );
}

export function MessageStep({ job, draft, update, errors }: StepProps) {
  const insertStarter = (starter: string) => {
    const separator = draft.message && !draft.message.endsWith(' ') ? ' ' : '';
    update({ message: draft.message + separator + starter });
  };

  return (
    <View style={styles.step}>
      <TextField
        label={`Why do you want to work at ${job.employer}?`}
        hint="A few friendly sentences are perfect. Mention any related experience."
        value={draft.message}
        onChangeText={(message) => update({ message })}
        placeholder="Hi! I'd love to…"
        multiline
        maxCount={MESSAGE_MAX_LENGTH}
        error={errors.message}
      />
      <View style={styles.starters}>
        <ThemedText type="small" themeColor="textSecondary">
          Need a start? Tap to add:
        </ThemedText>
        <View style={styles.chipWrap}>
          {messageStarters.map((starter) => (
            <FilterChip
              key={starter}
              label={`${starter.trim()}…`}
              selected={false}
              onPress={() => insertStarter(starter)}
            />
          ))}
        </View>
      </View>

      <FieldGroup label="Attach from your portfolio" hint="Pick what's most relevant to this job.">
        <ThemedView type="backgroundElement" style={styles.checkList}>
          {experience.map((item) => (
            <CheckboxRow
              key={item.id}
              title={`${item.role} · ${item.organization}`}
              subtitle={item.verified ? 'Experience · Verified' : 'Experience'}
              checked={draft.experienceIds.includes(item.id)}
              onToggle={() => update({ experienceIds: toggleItem(draft.experienceIds, item.id) })}
            />
          ))}
          {projects.map((project) => (
            <CheckboxRow
              key={project.id}
              title={project.title}
              subtitle={`Project · ${project.tags.join(', ')}`}
              checked={draft.projectIds.includes(project.id)}
              onToggle={() => update({ projectIds: toggleItem(draft.projectIds, project.id) })}
            />
          ))}
        </ThemedView>
      </FieldGroup>
    </View>
  );
}

export function ReviewStep({
  job,
  draft,
  update,
  errors,
  onEdit,
}: StepProps & { onEdit: (stepIndex: number) => void }) {
  const theme = useTheme();
  const student = useCurrentStudent();
  const questions = getQuestions(job);
  const attachments = [
    ...experience.filter((e) => draft.experienceIds.includes(e.id)).map((e) => e.role),
    ...projects.filter((p) => draft.projectIds.includes(p.id)).map((p) => p.title),
  ];

  return (
    <View style={styles.step}>
      <StepIntro text="Check everything before sending. Tap Edit to change a section." />

      <ReviewCard title="About you" onEdit={() => onEdit(0)}>
        <InfoLine label="Name" value={draft.name} />
        <InfoLine label="Email" value={draft.email} />
        <InfoLine label="Phone" value={draft.phone} />
      </ReviewCard>

      <ReviewCard title="Availability" onEdit={() => onEdit(1)}>
        <InfoLine label="Days" value={draft.days.join(', ')} />
        <InfoLine label="Times" value={draft.timeSlots.join(', ')} />
        <InfoLine label="Start" value={draft.start ?? '—'} />
        <InfoLine label="Hours" value={draft.hours ? `${draft.hours} hrs/week` : '—'} />
      </ReviewCard>

      <ReviewCard title="Questions" onEdit={() => onEdit(2)}>
        {questions.map((q) => (
          <InfoLine key={q.id} label={q.text} value={draft.answers[q.id] ?? '—'} stacked />
        ))}
      </ReviewCard>

      <ReviewCard title="Message & portfolio" onEdit={() => onEdit(3)}>
        <ThemedText type="small">“{draft.message.trim()}”</ThemedText>
        <InfoLine
          label="Attached"
          value={attachments.length > 0 ? attachments.join(', ') : 'Nothing attached'}
          stacked
        />
      </ReviewCard>

      {student.guardian && (
        <View style={[styles.notice, { backgroundColor: theme.accentSoft }]}>
          <ThemedText type="small">
            <ThemedText type="smallBold">{student.guardian.name}</ThemedText> will get a request to
            approve this application. {job.employer} receives it once approved.
          </ThemedText>
        </View>
      )}

      <FieldGroup label="Confirm" error={errors.confirmed}>
        <CheckboxRow
          checked={draft.confirmed}
          onToggle={() => update({ confirmed: !draft.confirmed })}
          title="The information in this application is accurate and my own."
        />
      </FieldGroup>
    </View>
  );
}

function StepIntro({ text }: { text: string }) {
  return (
    <ThemedText type="small" themeColor="textSecondary">
      {text}
    </ThemedText>
  );
}

function InfoLine({ label, value, stacked = false }: { label: string; value: string; stacked?: boolean }) {
  return (
    <View style={stacked ? styles.infoStacked : styles.infoLine}>
      <ThemedText type="small" themeColor="textSecondary" style={!stacked && styles.infoLabel}>
        {label}
      </ThemedText>
      <ThemedText type="small" style={!stacked && styles.infoValue}>
        {value || '—'}
      </ThemedText>
    </View>
  );
}

function ReviewCard({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  const theme = useTheme();
  return (
    <ThemedView type="backgroundElement" style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <ThemedText type="smallBold">{title}</ThemedText>
        <Pressable
          onPress={onEdit}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${title}`}
          style={({ pressed }) => pressed && styles.pressed}>
          <ThemedText type="small" style={{ color: theme.accent }}>
            Edit
          </ThemedText>
        </Pressable>
      </View>
      {children}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  step: {
    gap: Spacing.four,
  },
  infoCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  infoLine: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  infoStacked: {
    gap: Spacing.half,
  },
  infoLabel: {
    width: 80,
  },
  infoValue: {
    flex: 1,
  },
  starters: {
    gap: Spacing.two,
    marginTop: -Spacing.two,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  checkList: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.three,
  },
  reviewCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.one,
  },
  notice: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
