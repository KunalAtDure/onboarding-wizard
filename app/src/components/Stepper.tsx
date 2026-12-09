import { steps } from '../lib/steps';

interface StepperProps {
  currentStepIndex: number;
}

export function Stepper({ currentStepIndex }: StepperProps) {
  return (
    <nav aria-label="Progress" className="stepper">
      <ol className="stepper__list">
        {steps.map((step, index) => {
          const isCurrent = index === currentStepIndex;
          return (
            <li
              key={step.id}
              className={`stepper__item${isCurrent ? ' stepper__item--current' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="stepper__number" aria-hidden="true">
                {index + 1}
              </span>
              <span className="stepper__name">{step.name}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
