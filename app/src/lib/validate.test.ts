import { describe, expect, it } from 'vitest';
import {
  validateAccountStep,
  validateCompanyName,
  validateCompanyStep,
  validateEmail,
  validateFullName,
  validatePassword,
  validatePhoneNumber,
} from './validate';
import type { FormData } from '../types';

const defaultFormData: FormData = {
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

describe('validateFullName', () => {
  it('returns an error for an empty name', () => {
    expect(validateFullName('')).toBe('Enter your full name');
  });

  it('returns an error for a whitespace-only name', () => {
    expect(validateFullName('   ')).toBe('Enter your full name');
  });

  it('returns undefined for a valid name', () => {
    expect(validateFullName('Asha Rao')).toBeUndefined();
  });
});

describe('validateEmail', () => {
  it('returns an error for an empty email', () => {
    expect(validateEmail('')).toBe('Enter a valid email address');
  });

  it.each(['asha', 'asha@', 'asha@acme', '@acme.io', 'asha @acme.io'])('rejects "%s"', (email) => {
    expect(validateEmail(email)).toBe('Enter a valid email address');
  });

  it('returns undefined for a valid email', () => {
    expect(validateEmail('asha@acme.io')).toBeUndefined();
  });
});

describe('validatePassword', () => {
  it('returns an error for a short password', () => {
    expect(validatePassword('secret1')).toBe('Use at least 8 characters, including a number');
  });

  it('returns an error for a password without a number', () => {
    expect(validatePassword('longpassword')).toBe('Use at least 8 characters, including a number');
  });

  it('returns undefined for a valid password', () => {
    expect(validatePassword('secret12')).toBeUndefined();
  });
});

describe('validateCompanyName', () => {
  it('returns an error for an empty company name', () => {
    expect(validateCompanyName('')).toBe('Enter your company name');
  });

  it('returns an error for a whitespace-only company name', () => {
    expect(validateCompanyName('   ')).toBe('Enter your company name');
  });

  it('returns undefined for a valid company name', () => {
    expect(validateCompanyName('Acme')).toBeUndefined();
  });
});

describe('validatePhoneNumber', () => {
  it('allows an empty phone number', () => {
    expect(validatePhoneNumber('')).toBeUndefined();
  });

  it('allows a whitespace-only phone number', () => {
    expect(validatePhoneNumber('   ')).toBeUndefined();
  });

  it.each(['+91 98765 43210', '(020) 7946-0958', '4155550123'])('accepts "%s"', (phone) => {
    expect(validatePhoneNumber(phone)).toBeUndefined();
  });

  it.each(['12ab3456', '12345', '++91 98765 43210'])('rejects "%s"', (phone) => {
    expect(validatePhoneNumber(phone)).toBe('Enter a valid phone number');
  });
});

describe('validateAccountStep', () => {
  it('returns errors for every account field when empty', () => {
    const errors = validateAccountStep(defaultFormData);
    expect(errors).toEqual({
      fullName: 'Enter your full name',
      workEmail: 'Enter a valid email address',
      password: 'Use at least 8 characters, including a number',
    });
  });

  it('returns no errors when account fields are valid', () => {
    const errors = validateAccountStep({
      ...defaultFormData,
      fullName: 'Asha Rao',
      workEmail: 'asha@acme.io',
      password: 'secret12',
    });
    expect(errors).toEqual({});
  });
});

describe('validateCompanyStep', () => {
  it('returns an error when the company name is empty', () => {
    const errors = validateCompanyStep(defaultFormData);
    expect(errors).toEqual({ companyName: 'Enter your company name' });
  });

  it('returns no errors when the company name is valid and phone is empty', () => {
    const errors = validateCompanyStep({
      ...defaultFormData,
      companyName: 'Acme',
    });
    expect(errors).toEqual({});
  });

  it('returns a phone error when the phone number is invalid', () => {
    const errors = validateCompanyStep({
      ...defaultFormData,
      companyName: 'Acme',
      phoneNumber: '12345',
    });
    expect(errors).toEqual({ phoneNumber: 'Enter a valid phone number' });
  });
});
