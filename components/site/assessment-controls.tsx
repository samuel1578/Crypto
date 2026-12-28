import { Check } from 'lucide-react'
import type { Option } from './assessment-data'

type OptionList = readonly Option[]

function describedBy(id: string, hint: string | undefined, error: string | undefined) {
  const ids: string[] = []
  if (hint && !error) ids.push(`${id}-hint`)
  if (error) ids.push(`${id}-error`)
  return ids.length > 0 ? ids.join(' ') : undefined
}

function FieldMessage({
  id,
  hint,
  error,
}: {
  id: string
  hint: string | undefined
  error: string | undefined
}) {
  if (error) {
    return (
      <span className="car-field__error" id={`${id}-error`} role="alert">
        {error}
      </span>
    )
  }
  if (hint) {
    return (
      <span className="car-field__hint" id={`${id}-hint`}>
        {hint}
      </span>
    )
  }
  return null
}

function OptionalTag() {
  return <span className="car-field__optional">Optional</span>
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  hint,
  error,
  optional,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: OptionList
  placeholder: string
  hint?: string
  error?: string
  optional?: boolean
}) {
  return (
    <div className="car-field">
      <label className="car-field__label" htmlFor={id}>
        {label}
        {optional ? <OptionalTag /> : null}
      </label>
      <span className="car-select-wrap">
        <select
          id={id}
          className={`car-field__control${error ? ' car-field__control--error' : ''}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </span>
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  error,
  optional,
  autoComplete,
  inputMode,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel'
  placeholder?: string
  hint?: string
  error?: string
  optional?: boolean
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel'
}) {
  return (
    <div className="car-field">
      <label className="car-field__label" htmlFor={id}>
        {label}
        {optional ? <OptionalTag /> : null}
      </label>
      <input
        id={id}
        className={`car-field__control${error ? ' car-field__control--error' : ''}`}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

export function TextareaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  optional,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  error?: string
  optional?: boolean
}) {
  return (
    <div className="car-field">
      <label className="car-field__label" htmlFor={id}>
        {label}
        {optional ? <OptionalTag /> : null}
      </label>
      <textarea
        id={id}
        className={`car-field__control car-field__control--textarea${error ? ' car-field__control--error' : ''}`}
        rows={3}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}

export function RadioGrid({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string
  legend: string
  options: readonly (Option & { hint?: string })[]
  value: string
  onChange: (value: string) => void
  error?: string
}) {
  const errorId = `${name}-error`
  return (
    <fieldset className="car-fieldset" aria-describedby={error ? errorId : undefined}>
      <legend>{legend}</legend>
      <div className="car-choice-grid">
        {options.map((option) => (
          <label key={option.value} className="car-choice">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              aria-invalid={error ? true : undefined}
            />
            <span className="car-choice__card">
              <span className="car-choice__title">{option.label}</span>
              {option.hint ? <span className="car-choice__hint">{option.hint}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <span className="car-field__error" id={errorId} role="alert">
          {error}
        </span>
      ) : null}
    </fieldset>
  )
}

export function ChipGroup({
  legend,
  options,
  values,
  onChange,
  hint,
}: {
  legend: string
  options: OptionList
  values: string[]
  onChange: (next: string[]) => void
  hint?: string
}) {
  function toggle(value: string) {
    onChange(values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value])
  }
  return (
    <fieldset className="car-fieldset">
      <legend>{legend}</legend>
      {hint ? <p className="car-field__hint">{hint}</p> : null}
      <div className="car-chips">
        {options.map((option) => (
          <label key={option.value} className="car-chip">
            <input
              type="checkbox"
              checked={values.includes(option.value)}
              onChange={() => toggle(option.value)}
            />
            <span className="car-chip__face">
              <span className="car-chip__check" aria-hidden="true">
                <Check size={14} />
              </span>
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
