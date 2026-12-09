import { countryOptions, teamSizeOptions } from '../lib/fields';
import type { FormData } from '../types';

interface CompanyStepProps {
  value: Pick<FormData, 'companyName' | 'jobTitle' | 'teamSize' | 'country' | 'faxNumber'>;
  onChange: (updates: Partial<Pick<FormData, 'companyName' | 'jobTitle' | 'teamSize' | 'country' | 'faxNumber'>>) => void;
}

export function CompanyStep({ value, onChange }: CompanyStepProps) {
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
        />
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
        <label htmlFor="faxNumber" className="field__label">
          Fax number
        </label>
        <input
          id="faxNumber"
          type="text"
          className="field__input"
          value={value.faxNumber}
          onChange={(event) => onChange({ faxNumber: event.target.value })}
        />
      </div>
    </div>
  );
}
