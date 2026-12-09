import type { FormData } from '../types';

interface AccountStepProps {
  value: Pick<FormData, 'fullName' | 'workEmail' | 'password'>;
  onChange: (updates: Partial<Pick<FormData, 'fullName' | 'workEmail' | 'password'>>) => void;
}

export function AccountStep({ value, onChange }: AccountStepProps) {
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
          onChange={(event) => onChange({ fullName: event.target.value })}
        />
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
          onChange={(event) => onChange({ workEmail: event.target.value })}
        />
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
          onChange={(event) => onChange({ password: event.target.value })}
        />
      </div>
    </div>
  );
}
