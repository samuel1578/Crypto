import { buildSummary, type AssessmentData } from './assessment-data'

export default function AssessmentSummary({
  data,
  onEdit,
}: {
  data: AssessmentData
  onEdit?: (step: number) => void
}) {
  return (
    <div className="car-summary">
      {buildSummary(data).map((group) => (
        <section key={group.title} className="car-summary__group">
          <div className="car-summary__group-head">
            <h4 className="car-summary__title">{group.title}</h4>
            {onEdit ? (
              <button
                type="button"
                className="car-summary__edit"
                onClick={() => onEdit(group.step)}
              >
                Edit<span className="car-sr-only"> {group.title}</span>
              </button>
            ) : null}
          </div>
          <dl className="car-summary__rows">
            {group.rows.map((row) => (
              <div key={row.label} className="car-summary__pair">
                <dt>{row.label}</dt>
                <dd data-empty={row.value === 'Not answered' ? 'true' : undefined}>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
