interface WizardNavProps {
  currentStepIndex: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function WizardNav({ currentStepIndex, totalSteps, onBack, onNext, onSubmit }: WizardNavProps) {
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === totalSteps - 1;

  return (
    <div className="wizard-nav">
      {!isFirst && (
        <button type="button" className="wizard-nav__button wizard-nav__button--secondary" onClick={onBack}>
          Back
        </button>
      )}
      {!isLast && (
        <button type="button" className="wizard-nav__button wizard-nav__button--primary" onClick={onNext}>
          Next
        </button>
      )}
      {isLast && (
        <button type="button" className="wizard-nav__button wizard-nav__button--primary" onClick={onSubmit}>
          Submit
        </button>
      )}
    </div>
  );
}
