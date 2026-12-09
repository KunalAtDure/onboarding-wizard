import { planOptions } from '../lib/fields';
import type { FormData } from '../types';

interface PreferencesStepProps {
  value: Pick<FormData, 'plan' | 'productUpdates' | 'agreeTerms'>;
  onChange: (updates: Partial<Pick<FormData, 'plan' | 'productUpdates' | 'agreeTerms'>>) => void;
}

export function PreferencesStep({ value, onChange }: PreferencesStepProps) {
  return (
    <div className="step">
      <h2 className="step__heading">Preferences</h2>
      <fieldset className="field field--radio-group">
        <legend className="field__label">Plan</legend>
        <div className="field__radio-group">
          {planOptions.map((option) => (
            <label key={option.value} className="field__radio-label">
              <input
                type="radio"
                name="plan"
                value={option.value}
                checked={value.plan === option.value}
                onChange={(event) => onChange({ plan: event.target.value as FormData['plan'] })}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field field--checkbox">
        <label className="field__checkbox-label">
          <input
            type="checkbox"
            checked={value.productUpdates}
            onChange={(event) => onChange({ productUpdates: event.target.checked })}
          />
          Send me product updates
        </label>
      </div>
      <div className="field field--checkbox">
        <label className="field__checkbox-label">
          <input
            type="checkbox"
            checked={value.agreeTerms}
            onChange={(event) => onChange({ agreeTerms: event.target.checked })}
          />
          I agree to the terms of service
        </label>
      </div>
    </div>
  );
}
