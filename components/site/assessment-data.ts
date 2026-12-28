export type Option = { value: string; label: string }
export type HintedOption = Option & { hint: string }
export type RecoveryType = '' | 'password' | 'seed' | 'both' | 'unsure'

export type AssessmentData = {
  recoveryType: RecoveryType
  wallet: string
  walletOther: string
  coins: string[]
  device: string
  lastAccess: string
  passwordLength: string
  passwordHints: string
  seedLength: string
  seedMissing: string
  seedOrder: string
  backups: string[]
  triedBefore: string
  notes: string
  firstName: string
  lastName: string
  email: string
  phone: string
  preferredContact: string
  country: string
  bestTime: string
  hearAbout: string
  urgency: string
  consent: boolean
}

export type AssessmentErrors = Partial<Record<keyof AssessmentData, string>>
export type UpdateAssessment = <K extends keyof AssessmentData>(
  key: K,
  value: AssessmentData[K],
) => void

export function emptyAssessment(): AssessmentData {
  return {
    recoveryType: '',
    wallet: '',
    walletOther: '',
    coins: [],
    device: '',
    lastAccess: '',
    passwordLength: '',
    passwordHints: '',
    seedLength: '',
    seedMissing: '',
    seedOrder: '',
    backups: [],
    triedBefore: '',
    notes: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    preferredContact: '',
    country: '',
    bestTime: '',
    hearAbout: '',
    urgency: '',
    consent: false,
  }
}

export const STEPS = [
  {
    id: 'wallet',
    label: 'Wallet',
    title: 'Which wallet is locked?',
    blurb:
      'Tell us what you are locked out of and where the wallet lives. Nothing here leaves your browser until you send it.',
  },
  {
    id: 'memory',
    label: 'Memory',
    title: 'What do you remember?',
    blurb:
      'Fragments are enough to start. Please never enter a full password, seed phrase, or private key.',
  },
  {
    id: 'contact',
    label: 'About you',
    title: 'How should we reach you?',
    blurb:
      'We reply personally — usually within one business day — with an honest read on your odds.',
  },
  {
    id: 'review',
    label: 'Review',
    title: 'Check it over',
    blurb: 'Make sure everything is right. You can still edit any step before sending.',
  },
] as const

export const RECOVERY_TYPE_OPTIONS: readonly HintedOption[] = [
  {
    value: 'password',
    label: 'Forgotten password',
    hint: 'You have the wallet file or device, but not the password',
  },
  {
    value: 'seed',
    label: 'Partial seed phrase',
    hint: 'Words are missing, wrong, or out of order',
  },
  {
    value: 'both',
    label: 'Both',
    hint: 'The wallet is encrypted and the phrase is also incomplete',
  },
  {
    value: 'unsure',
    label: "I'm not sure",
    hint: 'You have some pieces — we can help work out what they are',
  },
]

export const WALLET_OPTIONS: readonly Option[] = [
  { value: 'blockchain_com', label: 'Blockchain.com' },
  { value: 'bitcoin_core', label: 'Bitcoin Core' },
  { value: 'electrum', label: 'Electrum' },
  { value: 'metamask', label: 'MetaMask' },
  { value: 'trust_wallet', label: 'Trust Wallet' },
  { value: 'coinbase_wallet', label: 'Coinbase Wallet' },
  { value: 'exodus', label: 'Exodus' },
  { value: 'phantom', label: 'Phantom' },
  { value: 'ledger', label: 'Ledger' },
  { value: 'trezor', label: 'Trezor' },
  { value: 'other', label: 'Other wallet or app' },
  { value: 'not_sure', label: 'Not sure' },
]

export const COIN_OPTIONS: readonly Option[] = [
  { value: 'bitcoin', label: 'Bitcoin (BTC)' },
  { value: 'ethereum', label: 'Ethereum (ETH)' },
  { value: 'litecoin', label: 'Litecoin (LTC)' },
  { value: 'solana', label: 'Solana (SOL)' },
  { value: 'stablecoins', label: 'Tether / USDC' },
  { value: 'other', label: 'Other' },
  { value: 'not_sure', label: 'Not sure' },
]

export const DEVICE_OPTIONS: readonly Option[] = [
  { value: 'desktop', label: 'Desktop app' },
  { value: 'mobile', label: 'Mobile app' },
  { value: 'extension', label: 'Browser extension' },
  { value: 'hardware', label: 'Hardware wallet' },
  { value: 'paper', label: 'Paper backup only' },
  { value: 'not_sure', label: 'Not sure' },
]

export const LAST_ACCESS_OPTIONS: readonly Option[] = [
  { value: 'last_year', label: 'Within the last year' },
  { value: '1_3_years', label: '1–3 years ago' },
  { value: '3_6_years', label: '3–6 years ago' },
  { value: '6_plus_years', label: 'More than 6 years ago' },
  { value: 'not_sure', label: 'Not sure' },
]

export const PASSWORD_LENGTH_OPTIONS: readonly Option[] = [
  { value: 'under_8', label: 'Under 8 characters' },
  { value: '8_12', label: '8–12 characters' },
  { value: '13_20', label: '13–20 characters' },
  { value: 'over_20', label: 'Over 20 characters' },
  { value: 'not_sure', label: 'Not sure' },
]

export const SEED_LENGTH_OPTIONS: readonly Option[] = [
  { value: '12', label: '12 words' },
  { value: '18', label: '18 words' },
  { value: '24', label: '24 words' },
  { value: 'other', label: 'Another number of words' },
  { value: 'not_sure', label: 'Not sure' },
]

export const SEED_MISSING_OPTIONS: readonly Option[] = [
  { value: '1', label: '1 word' },
  { value: '2', label: '2 words' },
  { value: '3_4', label: '3–4 words' },
  { value: '5_plus', label: '5 or more words' },
  { value: 'none', label: 'None missing' },
  { value: 'not_sure', label: 'Not sure' },
]

export const SEED_ORDER_OPTIONS: readonly Option[] = [
  { value: 'in_order', label: 'In the right order' },
  { value: 'some_out', label: 'Some words are out of order' },
  { value: 'not_sure', label: 'Not sure' },
]

export const BACKUP_OPTIONS: readonly Option[] = [
  { value: 'wallet_dat', label: 'wallet.dat file' },
  { value: 'keystore', label: 'Keystore JSON file' },
  { value: 'auto_backup', label: 'Encrypted auto-backup' },
  { value: 'written_phrase', label: 'Handwritten phrase' },
  { value: 'hardware_device', label: 'Hardware wallet' },
  { value: 'photos', label: 'Photos or screenshots' },
  { value: 'none', label: 'None of these' },
  { value: 'not_sure', label: 'Not sure' },
]

export const TRIED_BEFORE_OPTIONS: readonly Option[] = [
  { value: 'no', label: 'No — this is the first try' },
  { value: 'self', label: 'Yes — I tried recovery tools myself' },
  { value: 'other_person', label: 'Yes — someone else looked at it' },
  { value: 'not_sure', label: 'Not sure' },
]

export const PREFERRED_CONTACT_OPTIONS: readonly Option[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'video', label: 'Video call' },
  { value: 'either', label: 'Either is fine' },
]

export const BEST_TIME_OPTIONS: readonly Option[] = [
  { value: 'anytime', label: 'Anytime' },
  { value: 'weekday_morning', label: 'Weekday mornings' },
  { value: 'weekday_afternoon', label: 'Weekday afternoons' },
  { value: 'weekday_evening', label: 'Weekday evenings' },
  { value: 'weekends', label: 'Weekends' },
]

export const HEAR_ABOUT_OPTIONS: readonly Option[] = [
  { value: 'search', label: 'Google search' },
  { value: 'adviser', label: 'Lawyer or estate adviser' },
  { value: 'forum', label: 'Reddit or a forum' },
  { value: 'news', label: 'News article' },
  { value: 'referral', label: 'Friend or family' },
  { value: 'other', label: 'Other' },
]

export const URGENCY_OPTIONS: readonly Option[] = [
  { value: 'exploring', label: 'Just exploring' },
  { value: 'month', label: 'Within the next month' },
  { value: 'urgent', label: 'Urgent — time-sensitive' },
]

export function showsPassword(data: AssessmentData): boolean {
  return (
    data.recoveryType === 'password' ||
    data.recoveryType === 'both' ||
    data.recoveryType === 'unsure'
  )
}

export function showsSeed(data: AssessmentData): boolean {
  return (
    data.recoveryType === 'seed' ||
    data.recoveryType === 'both' ||
    data.recoveryType === 'unsure'
  )
}

export function labelOf(options: readonly Option[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? ''
}

function labelsOf(options: readonly Option[], values: string[]): string {
  return values
    .map((value) => labelOf(options, value))
    .filter(Boolean)
    .join(', ')
}

export type SummaryGroup = {
  title: string
  step: number
  rows: { label: string; value: string }[]
}

const NOT_ANSWERED = 'Not answered'

function answer(value: string): string {
  return value || NOT_ANSWERED
}

export function buildSummary(data: AssessmentData): SummaryGroup[] {
  const walletLabel =
    data.wallet === 'other'
      ? data.walletOther.trim() || 'Other wallet or app'
      : labelOf(WALLET_OPTIONS, data.wallet)

  const walletRows = [
    { label: 'Locked out of', value: answer(labelOf(RECOVERY_TYPE_OPTIONS, data.recoveryType)) },
    { label: 'Wallet or app', value: answer(walletLabel) },
    { label: 'Coins / networks', value: answer(labelsOf(COIN_OPTIONS, data.coins)) },
    { label: 'Where it lives', value: answer(labelOf(DEVICE_OPTIONS, data.device)) },
    { label: 'Last access', value: answer(labelOf(LAST_ACCESS_OPTIONS, data.lastAccess)) },
  ]

  const memoryRows: { label: string; value: string }[] = []
  if (showsPassword(data)) {
    memoryRows.push({
      label: 'Password length',
      value: answer(labelOf(PASSWORD_LENGTH_OPTIONS, data.passwordLength)),
    })
    memoryRows.push({ label: 'Fragments remembered', value: answer(data.passwordHints.trim()) })
  }
  if (showsSeed(data)) {
    memoryRows.push({
      label: 'Phrase length',
      value: answer(labelOf(SEED_LENGTH_OPTIONS, data.seedLength)),
    })
    memoryRows.push({
      label: 'Words missing or wrong',
      value: answer(labelOf(SEED_MISSING_OPTIONS, data.seedMissing)),
    })
    memoryRows.push({
      label: 'Word order',
      value: answer(labelOf(SEED_ORDER_OPTIONS, data.seedOrder)),
    })
  }
  memoryRows.push({ label: 'Still have', value: answer(labelsOf(BACKUP_OPTIONS, data.backups)) })
  memoryRows.push({
    label: 'Tried before',
    value: answer(labelOf(TRIED_BEFORE_OPTIONS, data.triedBefore)),
  })
  memoryRows.push({ label: 'Other notes', value: answer(data.notes.trim()) })

  const fullName = [data.firstName.trim(), data.lastName.trim()].filter(Boolean).join(' ')
  const contactRows = [
    { label: 'Name', value: answer(fullName) },
    { label: 'Email', value: answer(data.email.trim()) },
    { label: 'Phone', value: answer(data.phone.trim()) },
    {
      label: 'Preferred contact',
      value: answer(labelOf(PREFERRED_CONTACT_OPTIONS, data.preferredContact)),
    },
    { label: 'Country', value: answer(data.country.trim()) },
    { label: 'Best time', value: answer(labelOf(BEST_TIME_OPTIONS, data.bestTime)) },
    { label: 'Urgency', value: answer(labelOf(URGENCY_OPTIONS, data.urgency)) },
    { label: 'Heard about us', value: answer(labelOf(HEAR_ABOUT_OPTIONS, data.hearAbout)) },
  ]

  return [
    { title: 'The wallet', step: 0, rows: walletRows },
    { title: 'What you remember', step: 1, rows: memoryRows },
    { title: 'About you', step: 2, rows: contactRows },
  ]
}

function sanitizeAssessment(raw: unknown): AssessmentData | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const input = raw as Record<string, unknown>
  const base = emptyAssessment() as unknown as Record<string, unknown>
  const copy = emptyAssessment() as unknown as Record<string, unknown>

  for (const key of Object.keys(base)) {
    const fallback = base[key]
    const value = input[key]
    if (Array.isArray(fallback)) {
      if (Array.isArray(value)) {
        copy[key] = value
          .filter((entry): entry is string => typeof entry === 'string')
          .slice(0, 24)
      }
    } else if (typeof fallback === 'boolean') {
      if (typeof value === 'boolean') copy[key] = value
    } else if (typeof value === 'string') {
      copy[key] = value.slice(0, 4000)
    }
  }

  const recoveryType = copy.recoveryType
  if (
    recoveryType !== '' &&
    !RECOVERY_TYPE_OPTIONS.some((option) => option.value === recoveryType)
  ) {
    copy.recoveryType = ''
  }

  return copy as unknown as AssessmentData
}

export { sanitizeAssessment }
