import {
  COIN_OPTIONS,
  DEVICE_OPTIONS,
  LAST_ACCESS_OPTIONS,
  RECOVERY_TYPE_OPTIONS,
  WALLET_OPTIONS,
  type AssessmentData,
  type AssessmentErrors,
  type RecoveryType,
  type UpdateAssessment,
} from './assessment-data'
import { ChipGroup, RadioGrid, SelectField, TextField } from './assessment-controls'

type StepProps = {
  data: AssessmentData
  errors: AssessmentErrors
  update: UpdateAssessment
}

export default function AssessmentStepWallet({ data, errors, update }: StepProps) {
  return (
    <>
      <RadioGrid
        name="recoveryType"
        legend="What are you locked out of?"
        options={RECOVERY_TYPE_OPTIONS}
        value={data.recoveryType}
        onChange={(value) => update('recoveryType', value as RecoveryType)}
        error={errors.recoveryType}
      />
      <div className="car-wizard__grid">
        <SelectField
          id="assessment-wallet"
          label="Wallet or app"
          value={data.wallet}
          onChange={(value) => update('wallet', value)}
          options={WALLET_OPTIONS}
          placeholder="Choose your wallet"
          hint="Pick the closest match. “Not sure” is a fine answer."
          error={errors.wallet}
        />
        {data.wallet === 'other' ? (
          <TextField
            id="assessment-wallet-other"
            label="Name of the wallet or app"
            value={data.walletOther}
            onChange={(value) => update('walletOther', value)}
            placeholder="e.g. Wasabi, BlueWallet"
            error={errors.walletOther}
          />
        ) : null}
      </div>
      <ChipGroup
        legend="Which coins or networks are involved?"
        hint="Pick any that apply. A rough guess helps."
        options={COIN_OPTIONS}
        values={data.coins}
        onChange={(value) => update('coins', value)}
      />
      <div className="car-wizard__grid">
        <SelectField
          id="assessment-device"
          label="Where the wallet lives"
          value={data.device}
          onChange={(value) => update('device', value)}
          options={DEVICE_OPTIONS}
          placeholder="Choose one"
          optional
        />
        <SelectField
          id="assessment-last-access"
          label="When you last had access"
          value={data.lastAccess}
          onChange={(value) => update('lastAccess', value)}
          options={LAST_ACCESS_OPTIONS}
          placeholder="Choose one"
          optional
        />
      </div>
    </>
  )
}
