import { useState } from 'react';
import './App.css';
import { AccountStep } from './components/AccountStep';
import { CompanyStep } from './components/CompanyStep';
import { Confirmation } from './components/Confirmation';
import { PreferencesStep } from './components/PreferencesStep';
import { Stepper } from './components/Stepper';
import { WizardNav } from './components/WizardNav';
import { steps } from './lib/steps';
import { validateAccountStep, validateCompanyStep, type StepErrors } from './lib/validate';
import { defaultFormData, type FormData, type StepId } from './types';

const stepValidators: Record<
  StepId,
  ((formData: FormData) => StepErrors) | undefined
> = {
  account: validateAccountStep,
  company: validateCompanyStep,
  preferences: undefined,
};

export default function App() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<StepId, StepErrors>>({
    account: {},
    company: {},
    preferences: {},
  });

  function updateFormData(updates: Partial<FormData>) {
    setFormData((previous) => ({ ...previous, ...updates }));
  }

  function handleBack() {
    setCurrentStepIndex((previous) => Math.max(0, previous - 1));
  }

  function handleNext() {
    const currentStepId = steps[currentStepIndex].id;
    const validator = stepValidators[currentStepId];

    if (validator) {
      const stepErrors = validator(formData);
      const hasErrors = Object.values(stepErrors).some((error) => error !== undefined);

      setErrors((previous) => ({ ...previous, [currentStepId]: stepErrors }));

      if (hasErrors) {
        return;
      }
    }

    setCurrentStepIndex((previous) => Math.min(steps.length - 1, previous + 1));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleStartOver() {
    setFormData(defaultFormData);
    setCurrentStepIndex(0);
    setSubmitted(false);
    setErrors({ account: {}, company: {}, preferences: {} });
  }

  const currentStepId = steps[currentStepIndex].id;

  return (
    <main className="page">
      <section className="card" aria-labelledby="title">
        <h1 id="title">Create your account</h1>
        <p className="muted">Set up your workspace in three short steps.</p>

        {submitted ? (
          <Confirmation formData={formData} onStartOver={handleStartOver} />
        ) : (
          <>
            <Stepper currentStepIndex={currentStepIndex} />

            <form className="wizard-form" onSubmit={(event) => event.preventDefault()}>
              {currentStepId === 'account' && (
                <AccountStep
                  value={{
                    fullName: formData.fullName,
                    workEmail: formData.workEmail,
                    password: formData.password,
                  }}
                  onChange={updateFormData}
                  errors={errors.account}
                />
              )}
              {currentStepId === 'company' && (
                <CompanyStep
                  value={{
                    companyName: formData.companyName,
                    jobTitle: formData.jobTitle,
                    teamSize: formData.teamSize,
                    country: formData.country,
                    phoneNumber: formData.phoneNumber,
                  }}
                  onChange={updateFormData}
                  errors={errors.company}
                />
              )}
              {currentStepId === 'preferences' && (
                <PreferencesStep
                  value={{
                    plan: formData.plan,
                    productUpdates: formData.productUpdates,
                    agreeTerms: formData.agreeTerms,
                  }}
                  onChange={updateFormData}
                />
              )}

              <WizardNav
                currentStepIndex={currentStepIndex}
                totalSteps={steps.length}
                onBack={handleBack}
                onNext={handleNext}
                onSubmit={handleSubmit}
              />
            </form>
          </>
        )}
      </section>
    </main>
  );
}
