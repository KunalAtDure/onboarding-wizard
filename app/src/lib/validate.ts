import type { FormData } from '../types';

export const COMPANY_NAME_ERROR = 'Enter your company name';
export const PHONE_ERROR = 'Enter a valid phone number';
export const FULL_NAME_ERROR = 'Enter your full name';
export const EMAIL_ERROR = 'Enter a valid email address';
export const PASSWORD_ERROR = 'Use at least 8 characters, including a number';

export function validateFullName(value: string): string | undefined {
  return value.trim().length === 0 ? FULL_NAME_ERROR : undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length === 0) return EMAIL_ERROR;

  if (/\s/.test(trimmed)) return EMAIL_ERROR;

  const parts = trimmed.split('@');
  if (parts.length !== 2) return EMAIL_ERROR;

  const [local, domain] = parts;
  if (!local || !domain) return EMAIL_ERROR;

  const domainParts = domain.split('.');
  if (domainParts.length < 2 || domainParts.some((part) => part.length === 0)) {
    return EMAIL_ERROR;
  }

  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (value.length < 8) return PASSWORD_ERROR;
  if (!/\d/.test(value)) return PASSWORD_ERROR;
  return undefined;
}

export function validateCompanyName(value: string): string | undefined {
  return value.trim().length === 0 ? COMPANY_NAME_ERROR : undefined;
}

export function validatePhoneNumber(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length === 0) return undefined;

  if (/\+.*\+/.test(trimmed)) return PHONE_ERROR;
  if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return PHONE_ERROR;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return PHONE_ERROR;

  return undefined;
}

export type StepErrors = Partial<Record<keyof FormData, string>>;

export function validateAccountStep(formData: FormData): StepErrors {
  return {
    fullName: validateFullName(formData.fullName),
    workEmail: validateEmail(formData.workEmail),
    password: validatePassword(formData.password),
  };
}

export function validateCompanyStep(formData: FormData): StepErrors {
  return {
    companyName: validateCompanyName(formData.companyName),
    phoneNumber: validatePhoneNumber(formData.phoneNumber),
  };
}
