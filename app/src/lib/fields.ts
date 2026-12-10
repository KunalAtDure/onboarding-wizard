import type { FormData } from '../types';

export type FieldKind = 'text' | 'email' | 'password' | 'select' | 'radio' | 'checkbox';

export interface Option {
  value: string;
  label: string;
}

export interface FieldDescriptor {
  name: keyof FormData;
  label: string;
  kind: FieldKind;
  options?: Option[];
}

export type { FormData };

export const teamSizeOptions: Option[] = [
  { value: '1-10', label: '1-10' },
  { value: '11-50', label: '11-50' },
  { value: '51-200', label: '51-200' },
  { value: '201+', label: '201+' },
];

export const countryOptions: Option[] = [
  { value: 'India', label: 'India' },
  { value: 'United States', label: 'United States' },
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'Germany', label: 'Germany' },
  { value: 'Singapore', label: 'Singapore' },
];

export const planOptions: Option[] = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise' },
];

export const fields: FieldDescriptor[] = [
  { name: 'fullName', label: 'Full name', kind: 'text' },
  { name: 'workEmail', label: 'Work email', kind: 'email' },
  { name: 'password', label: 'Password', kind: 'password' },
  { name: 'companyName', label: 'Company name', kind: 'text' },
  { name: 'jobTitle', label: 'Job title', kind: 'text' },
  { name: 'teamSize', label: 'Team size', kind: 'select', options: teamSizeOptions },
  { name: 'country', label: 'Country', kind: 'select', options: countryOptions },
  { name: 'phoneNumber', label: 'Phone number', kind: 'text' },
  { name: 'plan', label: 'Plan', kind: 'radio', options: planOptions },
  { name: 'productUpdates', label: 'Send me product updates', kind: 'checkbox' },
  { name: 'agreeTerms', label: 'I agree to the terms of service', kind: 'checkbox' },
];

export function getField(name: keyof FormData): FieldDescriptor | undefined {
  return fields.find((field) => field.name === name);
}
