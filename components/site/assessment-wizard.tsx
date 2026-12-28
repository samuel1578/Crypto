'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  ClipboardCheck,
  KeyRound,
  Lock,
  MessageCircle,
  RotateCcw,
  WalletCards,
} from 'lucide-react'
import {
  STEPS,
  emptyAssessment,
  type AssessmentData,
  type AssessmentErrors,
} from './assessment-data'
import {
  clearDraft,
  clearSubmission,
  createReference,
  readDraft,
  readSubmission,
  writeDraft,
  writeSubmission,
  type AssessmentSubmission,
} from './assessment-storage'
import AssessmentStepWallet from './assessment-step-wallet'
import AssessmentStepMemory from './assessment-step-memory'
import AssessmentStepContact from './assessment-step-contact'
import AssessmentStepReview from './assessment-step-review'
import AssessmentConfirmation from './assessment-confirmation'
import { BrandLogo } from './brand-logo'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REVIEW_STEP = STEPS.length - 1
const STEP_BRANDING = [
  {
    eyebrow: '01 / WALLET',
    title: 'Start with what you still have.',
    description: 'Name the wallet or app and where it lives. “Not sure” is a valid answer.',
    Icon: WalletCards,
  },
  {
    eyebrow: '02 / WHAT YOU REMEMBER',
    title: 'Fragments are enough.',
    description: 'Share partial clues only. Never enter a full password or recovery phrase.',
    Icon: KeyRound,
  },
  {
    eyebrow: '03 / ABOUT YOU',
    title: 'A safe way to follow up.',
    description: 'Your contact details are for replying about this assessment.',
    Icon: MessageCircle,
  },
  {
    eyebrow: '04 / REVIEW',
    title: 'You stay in control.',
    description: 'Review your answers before sending. You can return to any earlier step.',
    Icon: ClipboardCheck,
  },
] as const
const COMPLETION_BRANDING = {
  eyebrow: 'ASSESSMENT SAVED',
  title: 'Your answers are saved.',
  description: 'Keep your reference handy to find this assessment in the browser.',
  Icon: CircleCheck,
}

function validateStep(step: number, data: AssessmentData): AssessmentErrors {
  const errors: AssessmentErrors = {}

  if (step === 0) {
    if (!data.recoveryType) errors.recoveryType = 'Pick what you are locked out of.'
    if (!data.wallet) errors.wallet = 'Choose a wallet, or pick “Not sure”.'
    if (data.wallet === 'other' && !data.walletOther.trim()) {
      errors.walletOther = 'Tell us the name of the wallet or app.'
    }
  }

  if (step === 1) {
    const needsPassword = data.recoveryType === 'password' || data.recoveryType === 'both'
    const needsSeed = data.recoveryType === 'seed' || data.recoveryType === 'both'
    if (needsPassword && !data.passwordLength) {
      errors.passwordLength = 'Choose roughly how long the password is.'
    }
    if (needsSeed) {
      if (!data.seedLength) errors.seedLength = 'Choose how many words are in the phrase.'
      if (!data.seedMissing) errors.seedMissing = 'Choose how many words are missing or wrong.'
    }
  }

  if (step === 2) {
    if (!data.firstName.trim()) errors.firstName = 'Enter your first name.'
    if (!data.email.trim()) {
      errors.email = 'Enter your email address.'
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      errors.email = 'Enter an email like you@example.com.'
    }
    if (!data.consent) errors.consent = 'Please agree to be contacted so we can reply.'
  }

  return errors
}

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export default function AssessmentWizard() {
  const [data, setData] = useState<AssessmentData>(emptyAssessment)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<AssessmentErrors>({})
  const [hydrated, setHydrated] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [restored, setRestored] = useState(false)
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const [submission, setSubmission] = useState<AssessmentSubmission | null>(null)

  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const focusErrorRef = useRef(false)
  const focusStepRef = useRef(false)
  const startedAtRef = useRef(0)
  const advancedAtRef = useRef(0)

  useEffect(() => {
    const savedSubmission = readSubmission()
    if (savedSubmission) {
      setSubmission(savedSubmission)
      setHydrated(true)
      return
    }
    const draft = readDraft()
    if (draft) {
      setData(draft.data)
      setStep(draft.step)
      setSavedAt(draft.savedAt)
      setDirty(true)
      setRestored(true)
      startedAtRef.current = draft.startedAt
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated || submission || !dirty) return
    const timer = window.setTimeout(() => {
      const now = Date.now()
      const startedAt = startedAtRef.current || now
      startedAtRef.current = startedAt
      const ok = writeDraft({ data, step, savedAt: now, startedAt })
      setSavedAt(ok ? now : null)
      setSaveFailed(!ok)
    }, 400)
    return () => window.clearTimeout(timer)
  }, [data, step, hydrated, submission, dirty])

  useEffect(() => {
    if (!focusStepRef.current) return
    focusStepRef.current = false
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  useEffect(() => {
    if (!focusErrorRef.current) return
    focusErrorRef.current = false
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  function update<K extends keyof AssessmentData>(key: K, value: AssessmentData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
    setDirty(true)
    setRestored(false)
  }

  function goToStep(target: number) {
    if (target < 0 || target > REVIEW_STEP || target === step) return
    setErrors({})
    focusStepRef.current = true
    setStep(target)
  }

  function goNext() {
    const nextErrors = validateStep(step, data)
    if (Object.keys(nextErrors).length > 0) {
      focusErrorRef.current = true
      setErrors(nextErrors)
      return
    }
    setErrors({})
    focusStepRef.current = true
    advancedAtRef.current = Date.now()
    setStep(Math.min(step + 1, REVIEW_STEP))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // The review step's submit button replaces Continue in the same spot, so a
    // double-click on the last Continue would otherwise send the form instantly.
    if (Date.now() - advancedAtRef.current < 500) return
    // Re-check the earlier steps so a stale draft can never be sent half-finished.
    for (let index = 0; index < REVIEW_STEP; index += 1) {
      const stepErrors = validateStep(index, data)
      if (Object.keys(stepErrors).length > 0) {
        focusErrorRef.current = true
        setErrors(stepErrors)
        setStep(index)
        return
      }
    }
    const now = Date.now()
    const record: AssessmentSubmission = {
      reference: createReference(now),
      submittedAt: now,
      data,
    }
    writeSubmission(record)
    clearDraft()
    setSubmission(record)
    setDirty(false)
    setRestored(false)
    setSaveFailed(false)
    setErrors({})
  }

  function resetAssessment() {
    clearDraft()
    clearSubmission()
    startedAtRef.current = 0
    setSubmission(null)
    setData(emptyAssessment())
    setStep(0)
    setErrors({})
    setDirty(false)
    setRestored(false)
    setSavedAt(null)
    setSaveFailed(false)
    window.requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }))
  }

  const showConfirmation = submission !== null
  const currentStep = STEPS[step]
  const activeBranding = showConfirmation ? COMPLETION_BRANDING : STEP_BRANDING[step]
  const StepIcon = activeBranding.Icon
  const stepProps = { data, errors, update }

  return (
    <div
      className="car-assessment-module"
      data-step={showConfirmation ? 'complete' : currentStep.id}
      data-motion-group="cascade"
    >
      <aside
        className="car-assessment-brand-panel"
        aria-label="Assessment step"
        data-motion-group="cascade"
      >
        <BrandLogo height={40} className="car-assessment-brand-panel__logo" />
        <div className="car-assessment-brand-panel__scene" data-motion-group="cascade">
          <span className="car-assessment-brand-panel__icon" aria-hidden="true">
            <StepIcon size={28} strokeWidth={1.7} />
          </span>
          <p className="car-assessment-brand-panel__eyebrow">{activeBranding.eyebrow}</p>
          <h2>{activeBranding.title}</h2>
          <p>{activeBranding.description}</p>
        </div>
        <p className="car-assessment-brand-panel__privacy">
          <Lock size={15} aria-hidden="true" />
          <span>We never need your full recovery phrase, private key, or password.</span>
        </p>
      </aside>

      <form
        ref={formRef}
        className="car-card car-wizard"
        onSubmit={handleSubmit}
        noValidate
        data-motion-group="cascade"
      >
        <div className="car-wizard__head" data-motion-group="cascade">
          <div className="car-wizard__head-row">
            <span className="car-wizard__eyebrow">
              {showConfirmation ? 'Your assessment' : `Step ${step + 1} of ${STEPS.length}`}
            </span>
            {!showConfirmation ? (
              <span className="car-wizard__meta">
                {saveFailed ? (
                  <span className="car-wizard__status car-wizard__status--error" role="status">
                    Couldn&apos;t save in this browser
                  </span>
                ) : (
                  <span className="car-wizard__status" role="status" aria-live="polite">
                    {hydrated && savedAt ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        {`Saved ${formatTime(savedAt)}`}
                      </>
                    ) : (
                      'Draft saves as you type'
                    )}
                  </span>
                )}
                {dirty ? (
                  <button
                    type="button"
                    className="car-wizard__reset"
                    onClick={resetAssessment}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Start over
                  </button>
                ) : null}
              </span>
            ) : null}
          </div>

          {!showConfirmation ? (
            <>
              <ol className="car-wizard__steps" aria-label="Assessment progress">
                {STEPS.map((item, index) => {
                  const state = index < step ? 'done' : index === step ? 'current' : 'todo'
                  return (
                    <li key={item.id} className="car-wizard__step" data-state={state}>
                      <button
                        type="button"
                        className="car-wizard__step-btn"
                        disabled={index >= step}
                        aria-current={index === step ? 'step' : undefined}
                        onClick={() => goToStep(index)}
                      >
                        <span className="car-wizard__step-bar" aria-hidden="true" />
                        <span className="car-wizard__step-label">{item.label}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <h3 ref={headingRef} tabIndex={-1} className="car-wizard__title">
                {currentStep.title}
              </h3>
              <p className="car-wizard__blurb">{currentStep.blurb}</p>
              {restored ? (
                <p className="car-wizard__restored">
                  <Check size={15} aria-hidden="true" />
                  <span>We picked up your saved draft from this browser — carry on where you left off.</span>
                </p>
              ) : null}
            </>
          ) : null}
        </div>

        {submission ? (
          <AssessmentConfirmation submission={submission} onReset={resetAssessment} />
        ) : (
          <>
            <div className="car-wizard__body" data-motion-group="cascade">
              {step === 0 ? <AssessmentStepWallet {...stepProps} /> : null}
              {step === 1 ? <AssessmentStepMemory {...stepProps} /> : null}
              {step === 2 ? <AssessmentStepContact {...stepProps} /> : null}
              {step === 3 ? <AssessmentStepReview data={data} onEdit={goToStep} /> : null}
            </div>

            <div className="car-wizard__foot" data-motion-group="cascade">
              <span className="car-wizard__foot-note">
                {step === 0 ? 'Four short steps — about two minutes.' : 'No recovery, no fee.'}
              </span>
              <div className="car-wizard__actions">
                {step > 0 ? (
                  <button
                    type="button"
                    className="car-btn car-btn--secondary car-btn--md"
                    onClick={() => goToStep(step - 1)}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back
                  </button>
                ) : null}
                {step < REVIEW_STEP ? (
                  <button
                    type="button"
                    className="car-btn car-btn--primary car-btn--md"
                    onClick={goNext}
                  >
                    Continue
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="submit" className="car-btn car-btn--primary car-btn--md">
                    Send my assessment
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </form>
    </div>
  )
}
