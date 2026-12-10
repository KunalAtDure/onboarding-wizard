import type { StepId } from '../types';
import type { FormData } from './fields';

export interface StepDescriptor {
  id: StepId;
  name: string;
  fieldNames: (keyof FormData)[];
}

export const steps: StepDescriptor[] = [
  {
    id: 'account',
    name: 'Account',
    fieldNames: ['fullName', 'workEmail', 'password'],
  },
  {
    id: 'company',
    name: 'Company',
    fieldNames: ['companyName', 'jobTitle', 'teamSize', 'country', 'phoneNumber'],
  },
  {
    id: 'preferences',
    name: 'Preferences',
    fieldNames: ['plan', 'productUpdates', 'agreeTerms'],
  },
];

export function getStep(id: StepId): StepDescriptor | undefined {
  return steps.find((step) => step.id === id);
}
