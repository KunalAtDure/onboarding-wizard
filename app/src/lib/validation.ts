import type { FormData } from '../types';

export function validateCompanyName(value: string): string | null {
  return value.trim() === '' ? 'Enter your company name' : null;
}

export function validatePhoneNumber(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed === '') {
    return null;
  }

  if (trimmed.split('').filter((char) => char === '+').length > 1) {
    return 'Enter a valid phone number';
  }

  const withoutPlus = trimmed.startsWith('+') ? trimmed.slice(1) : trimmed;
  if (!/^[\d\s\-()]+$/.test(withoutPlus)) {
    return 'Enter a valid phone number';
  }

  const digits = withoutPlus.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return 'Enter a valid phone number';
  }

  return null;
}

export interface CompanyStepErrors {
  companyName?: string;
  phoneNumber?: string;
}

export function validateCompanyStep(data: Pick<FormData, 'companyName' | 'phoneNumber'>): CompanyStepErrors {
  const errors: CompanyStepErrors = {};

  const companyNameError = validateCompanyName(data.companyName);
  if (companyNameError) {
    errors.companyName = companyNameError;
  }

  const phoneNumberError = validatePhoneNumber(data.phoneNumber);
  if (phoneNumberError) {
    errors.phoneNumber = phoneNumberError;
  }

  return errors;
}
