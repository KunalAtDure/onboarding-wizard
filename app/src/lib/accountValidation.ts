export const ACCOUNT_ERROR_MESSAGES = {
  fullName: 'Enter your full name',
  workEmail: 'Enter a valid email address',
  password: 'Use at least 8 characters, including a number',
} as const;

export interface AccountErrors {
  fullName?: string;
  workEmail?: string;
  password?: string;
}

export function validateFullName(value: string): string | null {
  return value.trim() === '' ? ACCOUNT_ERROR_MESSAGES.fullName : null;
}

export function validateWorkEmail(value: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ? null
    : ACCOUNT_ERROR_MESSAGES.workEmail;
}

export function validatePassword(value: string): string | null {
  return value.length >= 8 && /\d/.test(value)
    ? null
    : ACCOUNT_ERROR_MESSAGES.password;
}

export function validateAccount(data: {
  fullName: string;
  workEmail: string;
  password: string;
}): AccountErrors {
  const errors: AccountErrors = {};

  const fullNameError = validateFullName(data.fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const workEmailError = validateWorkEmail(data.workEmail);
  if (workEmailError) errors.workEmail = workEmailError;

  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  return errors;
}
