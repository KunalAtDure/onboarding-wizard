import type { FormData } from '../types';

export const FULL_NAME_ERROR = 'Enter your full name';
export const WORK_EMAIL_ERROR = 'Enter a valid email address';
export const PASSWORD_ERROR = 'Use at least 8 characters, including a number';

export type AccountErrors = Partial<Pick<FormData, 'fullName' | 'workEmail' | 'password'>>;

export function validateFullName(fullName: string): string | undefined {
  return fullName.trim().length > 0 ? undefined : FULL_NAME_ERROR;
}

export function validateWorkEmail(workEmail: string): string | undefined {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(workEmail) ? undefined : WORK_EMAIL_ERROR;
}

export function validatePassword(password: string): string | undefined {
  const hasMinimumLength = password.length >= 8;
  const hasDigit = /\d/.test(password);
  return hasMinimumLength && hasDigit ? undefined : PASSWORD_ERROR;
}

export function validateAccount(values: Pick<FormData, 'fullName' | 'workEmail' | 'password'>): AccountErrors {
  const errors: AccountErrors = {};

  const fullNameError = validateFullName(values.fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const workEmailError = validateWorkEmail(values.workEmail);
  if (workEmailError) errors.workEmail = workEmailError;

  const passwordError = validatePassword(values.password);
  if (passwordError) errors.password = passwordError;

  return errors;
}
