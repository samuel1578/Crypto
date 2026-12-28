'use client'

import { useEffect, useRef } from 'react'
import { CircleCheck, RotateCcw } from 'lucide-react'
import AssessmentSummary from './assessment-summary'
import type { AssessmentSubmission } from './assessment-storage'

function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function AssessmentConfirmation({
  submission,
  onReset,
}: {
  submission: AssessmentSubmission
  onReset: () => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  const firstName = submission.data.firstName.trim()
  const email = submission.data.email.trim()

  return (
    <div className="car-confirm" data-motion-group="cascade">
      <span className="car-confirm__icon" aria-hidden="true">
        <CircleCheck size={22} />
      </span>
      <div className="car-confirm__copy" data-motion-group="cascade">
        <h3 ref={headingRef} tabIndex={-1} className="car-wizard__title">
          {firstName ? `Thanks, ${firstName} — it's logged.` : 'Your assessment is logged.'}
        </h3>
        <p className="car-wizard__blurb">
          Chris or Charlie will reply to <strong>{email}</strong> with an honest read on your odds,
          usually within one business day.
        </p>
      </div>
      <p className="car-confirm__ref">
        <span>Reference</span>
        {submission.reference}
      </p>
      <p className="car-confirm__meta">Submitted {formatDate(submission.submittedAt)}</p>
      <AssessmentSummary data={submission.data} />
      <p className="car-wizard__restored">
        Preview build: no intake inbox is connected yet, so nothing was emailed. This assessment is
        saved in this browser under your reference.
      </p>
      <div className="car-wizard__actions car-confirm__actions" data-motion-group="cascade">
        <button type="button" className="car-btn car-btn--secondary car-btn--md" data-motion-hover="lift" onClick={onReset}>
          <RotateCcw size={15} aria-hidden="true" />
          Start a new assessment
        </button>
      </div>
    </div>
  )
}
