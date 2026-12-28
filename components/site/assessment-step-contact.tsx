import {
  BEST_TIME_OPTIONS,
  HEAR_ABOUT_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  URGENCY_OPTIONS,
  type AssessmentData,
  type AssessmentErrors,
  type UpdateAssessment,
} from './assessment-data'
import { SelectField, TextField } from './assessment-controls'

type StepProps = {
  data: AssessmentData
  errors: AssessmentErrors
  update: UpdateAssessment
}

export default function AssessmentStepContact({ data, errors, update }: StepProps) {
  return (
    <>
      <div className="car-wizard__grid">
        <TextField
          id="assessment-first-name"
          label="First name"
          value={data.firstName}
          onChange={(value) => update('firstName', value)}
          placeholder="Chris"
          autoComplete="given-name"
          error={errors.firstName}
        />
        <TextField
          id="assessment-last-name"
          label="Last name"
          value={data.lastName}
          onChange={(value) => update('lastName', value)}
          autoComplete="family-name"
          optional
        />
      </div>

      <TextField
        id="assessment-email"
        label="Email"
        type="email"
        inputMode="email"
        value={data.email}
        onChange={(value) => update('email', value)}
        placeholder="you@example.com"
        autoComplete="email"
        hint="We reply from a real inbox, usually within one business day."
        error={errors.email}
      />

      <div className="car-wizard__grid">
        <TextField
          id="assessment-phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          value={data.phone}
          onChange={(value) => update('phone', value)}
          placeholder="+1 555 000 0000"
          autoComplete="tel"
          hint="Only if you would rather talk it through."
          optional
        />
        <SelectField
          id="assessment-preferred-contact"
          label="Preferred contact"
          value={data.preferredContact}
          onChange={(value) => update('preferredContact', value)}
          options={PREFERRED_CONTACT_OPTIONS}
          placeholder="Choose one"
          optional
        />
      </div>

      <div className="car-wizard__grid">
        <TextField
          id="assessment-country"
          label="Country"
          value={data.country}
          onChange={(value) => update('country', value)}
          placeholder="United States"
          autoComplete="country-name"
          optional
        />
        <SelectField
          id="assessment-best-time"
          label="Best time to reach you"
          value={data.bestTime}
          onChange={(value) => update('bestTime', value)}
          options={BEST_TIME_OPTIONS}
          placeholder="Choose one"
          optional
        />
      </div>

      <div className="car-wizard__grid">
        <SelectField
          id="assessment-hear-about"
          label="How did you hear about us?"
          value={data.hearAbout}
          onChange={(value) => update('hearAbout', value)}
          options={HEAR_ABOUT_OPTIONS}
          placeholder="Choose one"
          optional
        />
        <SelectField
          id="assessment-urgency"
          label="How urgent is it?"
          value={data.urgency}
          onChange={(value) => update('urgency', value)}
          options={URGENCY_OPTIONS}
          placeholder="Choose one"
          optional
        />
      </div>

      <div className="car-consent">
        <label className="car-check">
          <input
            type="checkbox"
            checked={data.consent}
            onChange={(event) => update('consent', event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'assessment-consent-error' : undefined}
          />
          <span className="car-check__box" aria-hidden="true">
            <span className="car-check__tick" />
          </span>
          <span>I agree to be contacted about this assessment.</span>
        </label>
        <p className="car-field__hint">
          We handle your details under our{' '}
          <a href="/legal/privacy-policy">privacy policy</a> and never ask for custody of your
          coins.
        </p>
        {errors.consent ? (
          <span className="car-field__error" id="assessment-consent-error" role="alert">
            {errors.consent}
          </span>
        ) : null}
      </div>
    </>
  )
}
