import type { AccountErrors } from '../lib/accountValidation';
import type { FormData } from '../types';

interface AccountStepProps {
  value: Pick<FormData, 'fullName' | 'workEmail' | 'password'>;
  errors: AccountErrors;
  onChange: (updates: Partial<Pick<FormData, 'fullName' | 'workEmail' | 'password'>>) => void;
}

export function AccountStep({ value, errors, onChange }: AccountStepProps) {
  return (
    <div className="step">
      <h2 className="step__heading">Account</h2>
      <div className="field">
        <label htmlFor="fullName" className="field__label">
          Full name
        </label>
        <input
          id="fullName"
          type="text"
          className="field__input"
          value={value.fullName}
          aria-invalid={errors.fullName ? 'true' : undefined}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          onChange={(event) => onChange({ fullName: event.target.value })}
        />
        {errors.fullName && (
          <p id="fullName-error" className="field__error">
            {errors.fullName}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="workEmail" className="field__label">
          Work email
        </label>
        <input
          id="workEmail"
          type="email"
          className="field__input"
          value={value.workEmail}
          aria-invalid={errors.workEmail ? 'true' : undefined}
          aria-describedby={errors.workEmail ? 'workEmail-error' : undefined}
          onChange={(event) => onChange({ workEmail: event.target.value })}
        />
        {errors.workEmail && (
          <p id="workEmail-error" className="field__error">
            {errors.workEmail}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="password" className="field__label">
          Password
        </label>
        <input
          id="password"
          type="password"
          className="field__input"
          value={value.password}
          aria-invalid={errors.password ? 'true' : undefined}
          aria-describedby={errors.password ? 'password-error' : undefined}
          onChange={(event) => onChange({ password: event.target.value })}
        />
        {errors.password && (
          <p id="password-error" className="field__error">
            {errors.password}
          </p>
        )}
      </div>
    </div>
  );
}
