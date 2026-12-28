import {
  STEPS,
  sanitizeAssessment,
  type AssessmentData,
} from './assessment-data'

const DRAFT_KEY = 'car-assessment:draft:v1'
const SUBMISSION_KEY = 'car-assessment:submission:v1'
const DRAFT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30

export type AssessmentDraft = {
  data: AssessmentData
  step: number
  savedAt: number
  startedAt: number
}

export type AssessmentSubmission = {
  reference: string
  submittedAt: number
  data: AssessmentData
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function readDraft(): AssessmentDraft | null {
  const store = getStorage()
  if (!store) return null
  try {
    const raw = store.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const data = sanitizeAssessment(parsed.data)
    const savedAt = typeof parsed.savedAt === 'number' ? parsed.savedAt : 0
    if (!data || !savedAt) return null
    if (Date.now() - savedAt > DRAFT_MAX_AGE_MS) {
      store.removeItem(DRAFT_KEY)
      return null
    }
    const rawStep = typeof parsed.step === 'number' ? parsed.step : 0
    const step = Math.min(Math.max(Math.round(rawStep), 0), STEPS.length - 1)
    const startedAt = typeof parsed.startedAt === 'number' ? parsed.startedAt : savedAt
    return { data, step, savedAt, startedAt }
  } catch {
    return null
  }
}

export function writeDraft(draft: AssessmentDraft): boolean {
  const store = getStorage()
  if (!store) return false
  try {
    store.setItem(DRAFT_KEY, JSON.stringify(draft))
    return true
  } catch {
    return false
  }
}

export function clearDraft(): void {
  const store = getStorage()
  if (!store) return
  try {
    store.removeItem(DRAFT_KEY)
  } catch {
    // Storage can be unavailable in private browsing; nothing to clear.
  }
}

export function readSubmission(): AssessmentSubmission | null {
  const store = getStorage()
  if (!store) return null
  try {
    const raw = store.getItem(SUBMISSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const data = sanitizeAssessment(parsed.data)
    const reference = typeof parsed.reference === 'string' ? parsed.reference : ''
    const submittedAt = typeof parsed.submittedAt === 'number' ? parsed.submittedAt : 0
    if (!data || !reference || !submittedAt) return null
    return { reference, submittedAt, data }
  } catch {
    return null
  }
}

export function writeSubmission(submission: AssessmentSubmission): void {
  const store = getStorage()
  if (!store) return
  try {
    store.setItem(SUBMISSION_KEY, JSON.stringify(submission))
  } catch {
    // If the browser refuses storage the confirmation still renders from state.
  }
}

export function clearSubmission(): void {
  const store = getStorage()
  if (!store) return
  try {
    store.removeItem(SUBMISSION_KEY)
  } catch {
    // Nothing to clear.
  }
}

const REFERENCE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

export function createReference(now: number): string {
  const bytes = new Uint8Array(5)
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes)
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256)
    }
  }
  let code = ''
  for (const byte of bytes) {
    code += REFERENCE_ALPHABET.charAt(byte % REFERENCE_ALPHABET.length)
  }
  return `CAR-${new Date(now).getFullYear()}-${code}`
}
