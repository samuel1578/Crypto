import {
  BACKUP_OPTIONS,
  PASSWORD_LENGTH_OPTIONS,
  SEED_LENGTH_OPTIONS,
  SEED_MISSING_OPTIONS,
  SEED_ORDER_OPTIONS,
  TRIED_BEFORE_OPTIONS,
  showsPassword,
  showsSeed,
  type AssessmentData,
  type AssessmentErrors,
  type UpdateAssessment,
} from './assessment-data'
import { ChipGroup, SelectField, TextareaField } from './assessment-controls'

type StepProps = {
  data: AssessmentData
  errors: AssessmentErrors
  update: UpdateAssessment
}

export default function AssessmentStepMemory({ data, errors, update }: StepProps) {
  const passwordStep = showsPassword(data)
  const seedStep = showsSeed(data)
  const unsure = data.recoveryType === 'unsure'

  return (
    <>
      {passwordStep ? (
        <>
          <SelectField
            id="assessment-password-length"
            label="Roughly how long is the password?"
            value={data.passwordLength}
            onChange={(value) => update('passwordLength', value)}
            options={PASSWORD_LENGTH_OPTIONS}
            placeholder="Choose one"
            optional={unsure}
            error={errors.passwordLength}
          />
          <TextareaField
            id="assessment-password-hints"
            label="Password fragments you remember"
            value={data.passwordHints}
            onChange={(value) => update('passwordHints', value)}
            placeholder="e.g. a pet's name plus a year, first letter capitalised…"
            hint="Pieces only — a word, a year, a pattern. Never the whole password."
            optional
          />
        </>
      ) : null}

      {seedStep ? (
        <div className="car-wizard__grid car-wizard__grid--flow">
          <SelectField
            id="assessment-seed-length"
            label="How many words are in the phrase?"
            value={data.seedLength}
            onChange={(value) => update('seedLength', value)}
            options={SEED_LENGTH_OPTIONS}
            placeholder="Choose one"
            optional={unsure}
            error={errors.seedLength}
          />
          <SelectField
            id="assessment-seed-missing"
            label="How many words are missing or wrong?"
            value={data.seedMissing}
            onChange={(value) => update('seedMissing', value)}
            options={SEED_MISSING_OPTIONS}
            placeholder="Choose one"
            optional={unsure}
            error={errors.seedMissing}
          />
          <SelectField
            id="assessment-seed-order"
            label="Are the words in the right order?"
            value={data.seedOrder}
            onChange={(value) => update('seedOrder', value)}
            options={SEED_ORDER_OPTIONS}
            placeholder="Choose one"
            optional
          />
        </div>
      ) : null}

      <ChipGroup
        legend="What do you still have?"
        hint="Backups, files, or notes — pick anything that still exists."
        options={BACKUP_OPTIONS}
        values={data.backups}
        onChange={(value) => update('backups', value)}
      />

      <SelectField
        id="assessment-tried-before"
        label="Has anyone tried to recover it yet?"
        value={data.triedBefore}
        onChange={(value) => update('triedBefore', value)}
        options={TRIED_BEFORE_OPTIONS}
        placeholder="Choose one"
        optional
      />

      <TextareaField
        id="assessment-notes"
        label="Anything else that might help?"
        value={data.notes}
        onChange={(value) => update('notes', value)}
        placeholder="e.g. set up in 2019 on a MacBook, wallet file backed up to a USB drive…"
        hint="Never paste your seed phrase, private key, or full password — we don't ask for them."
        optional
      />
    </>
  )
}
