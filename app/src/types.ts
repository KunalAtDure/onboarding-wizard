export type StepId = 'account' | 'company' | 'preferences';

export type TeamSize = '1-10' | '11-50' | '51-200' | '201+';
export type Country = 'India' | 'United States' | 'United Kingdom' | 'Germany' | 'Singapore';
export type Plan = 'starter' | 'team' | 'enterprise';

export interface FormData {
  fullName: string;
  workEmail: string;
  password: string;
  companyName: string;
  jobTitle: string;
  teamSize: TeamSize | '';
  country: Country | '';
  phoneNumber: string;
  plan: Plan;
  productUpdates: boolean;
  agreeTerms: boolean;
}

export const defaultFormData: FormData = {
  fullName: '',
  workEmail: '',
  password: '',
  companyName: '',
  jobTitle: '',
  teamSize: '',
  country: '',
  phoneNumber: '',
  plan: 'starter',
  productUpdates: false,
  agreeTerms: false,
};
