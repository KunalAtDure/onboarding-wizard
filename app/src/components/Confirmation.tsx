import { buildSummary } from '../lib/summary';
import type { FormData } from '../types';

interface ConfirmationProps {
  formData: FormData;
  onStartOver: () => void;
}

export function Confirmation({ formData, onStartOver }: ConfirmationProps) {
  const summary = buildSummary(formData);

  return (
    <section className="confirmation" aria-labelledby="confirmation-heading">
      <h2 id="confirmation-heading" className="confirmation__heading">
        Welcome aboard, {formData.fullName || 'friend'}!
      </h2>

      <dl className="confirmation__list">
        {summary.map(({ label, value }) => (
          <div key={label} className="confirmation__term">
            <dt className="confirmation__label">{label}</dt>
            <dd className="confirmation__value">{value}</dd>
          </div>
        ))}
      </dl>

      <button type="button" className="confirmation__action" onClick={onStartOver}>
        Start over
      </button>
    </section>
  );
}
