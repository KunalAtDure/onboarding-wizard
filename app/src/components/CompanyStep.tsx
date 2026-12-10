import { countryOptions, teamSizeOptions } from '../lib/fields';
import type { FormData } from '../types';

interface CompanyStepProps {
  value: Pick<FormData, 'companyName' | 'jobTitle' | 'teamSize' | 'country' | 'phoneNumber'>;
  onChange: (updates: Partial<Pick<FormData, 'companyName' | 'jobTitle' | 'teamSize' | 'country' | 'phoneNumber'>>) => void;
  errors?: {
    companyName?: string;
    phoneNumber?: string;
  };
}

export function CompanyStep({ value, onChange, errors = {} }: CompanyStepProps) {
  return (
    <div className="step">
      <h2 className="step__heading">Company</h2>
      <div className="field">
        <label htmlFor="companyName" className="field__label">
          Company name
        </label>
        <input
          id="companyName"
          type="text"
          className="field__input"
          value={value.companyName}
          onChange={(event) => onChange({ companyName: event.target.value })}
          aria-invalid={errors.companyName ? 'true' : 'false'}
          aria-describedby={errors.companyName ? 'companyName-error' : undefined}
        />
        {errors.companyName && (
          <span id="companyName-error" className="field__error">
            {errors.companyName}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="jobTitle" className="field__label">
          Job title
        </label>
        <input
          id="jobTitle"
          type="text"
          className="field__input"
          value={value.jobTitle}
          onChange={(event) => onChange({ jobTitle: event.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="teamSize" className="field__label">
          Team size
        </label>
        <select
          id="teamSize"
          className="field__select"
          value={value.teamSize}
          onChange={(event) => onChange({ teamSize: event.target.value as FormData['teamSize'] })}
        >
          <option value="">Select team size</option>
          {teamSizeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="country" className="field__label">
          Country
        </label>
        <select
          id="country"
          className="field__select"
          value={value.country}
          onChange={(event) => onChange({ country: event.target.value as FormData['country'] })}
        >
          <option value="">Select country</option>
          {countryOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="phoneNumber" className="field__label">
          Phone number
        </label>
        <input
          id="phoneNumber"
          type="text"
          className="field__input"
          value={value.phoneNumber}
          onChange={(event) => onChange({ phoneNumber: event.target.value })}
          aria-invalid={errors.phoneNumber ? 'true' : 'false'}
          aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
        />
        {errors.phoneNumber && (
          <span id="phoneNumber-error" className="field__error">
            {errors.phoneNumber}
          </span>
        )}
      </div>
    </div>
  );
}
