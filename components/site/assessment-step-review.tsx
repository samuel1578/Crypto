import { ShieldCheck } from 'lucide-react'
import AssessmentSummary from './assessment-summary'
import type { AssessmentData } from './assessment-data'

export default function AssessmentStepReview({
  data,
  onEdit,
}: {
  data: AssessmentData
  onEdit: (step: number) => void
}) {
  return (
    <>
      <AssessmentSummary data={data} onEdit={onEdit} />
      <div className="car-wizard__next">
        <p className="car-wizard__next-title">What happens next</p>
        <ul>
          <li>Chris or Charlie reads this and replies by email, usually within one business day.</li>
          <li>You get an honest read on the odds before any money changes hands.</li>
          <li>Cracking runs on offline machines, so nothing about your wallet is exposed online.</li>
        </ul>
      </div>
      <p className="car-wizard__fine">
        <ShieldCheck size={15} aria-hidden="true" />
        <span>No recovery, no fee. We never take custody of your coins.</span>
      </p>
    </>
  )
}
