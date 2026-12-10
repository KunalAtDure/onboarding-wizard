import { describe, expect, it } from 'vitest';
import {
  FULL_NAME_ERROR,
  PASSWORD_ERROR,
  validateAccount,
  validateFullName,
  validatePassword,
  validateWorkEmail,
  WORK_EMAIL_ERROR,
} from './accountValidation';

describe('validateFullName', () => {
  it('returns an error for an empty string', () => {
    expect(validateFullName('')).toBe(FULL_NAME_ERROR);
  });

  it('returns an error for a string containing only spaces', () => {
    expect(validateFullName('   ')).toBe(FULL_NAME_ERROR);
    expect(validateFullName('\t\n')).toBe(FULL_NAME_ERROR);
  });

  it('returns undefined for a non-empty name', () => {
    expect(validateFullName('Asha Rao')).toBeUndefined();
  });

  it('returns undefined for a name with leading or trailing spaces', () => {
    expect(validateFullName('  Asha Rao  ')).toBeUndefined();
  });
});

describe('validateWorkEmail', () => {
  it('accepts a simple valid email', () => {
    expect(validateWorkEmail('asha@acme.io')).toBeUndefined();
  });

  it('accepts emails with subdomains', () => {
    expect(validateWorkEmail('asha@team.acme.io')).toBeUndefined();
  });

  it('accepts emails with dots and plus signs in the local part', () => {
    expect(validateWorkEmail('asha.rao+work@acme.io')).toBeUndefined();
  });

  it('rejects a missing domain', () => {
    expect(validateWorkEmail('asha@')).toBe(WORK_EMAIL_ERROR);
  });

  it('rejects a missing local part', () => {
    expect(validateWorkEmail('@acme.io')).toBe(WORK_EMAIL_ERROR);
  });

  it('rejects a missing TLD', () => {
    expect(validateWorkEmail('asha@acme')).toBe(WORK_EMAIL_ERROR);
  });

  it('rejects an email without an @ sign', () => {
    expect(validateWorkEmail('asha')).toBe(WORK_EMAIL_ERROR);
  });

  it('rejects an email containing spaces', () => {
    expect(validateWorkEmail('asha @acme.io')).toBe(WORK_EMAIL_ERROR);
    expect(validateWorkEmail('asha@acme .io')).toBe(WORK_EMAIL_ERROR);
  });

  it('rejects emails with leading or trailing whitespace', () => {
    expect(validateWorkEmail(' asha@acme.io')).toBe(WORK_EMAIL_ERROR);
    expect(validateWorkEmail('asha@acme.io ')).toBe(WORK_EMAIL_ERROR);
  });
});

describe('validatePassword', () => {
  it('accepts a password with at least 8 characters and a digit', () => {
    expect(validatePassword('secret12')).toBeUndefined();
    expect(validatePassword('p@ssw0rd!')).toBeUndefined();
  });

  it('rejects a password that is too short even if it contains a digit', () => {
    expect(validatePassword('secret1')).toBe(PASSWORD_ERROR);
  });

  it('rejects a password that is long enough but contains no digits', () => {
    expect(validatePassword('longpassword')).toBe(PASSWORD_ERROR);
  });

  it('rejects an empty password', () => {
    expect(validatePassword('')).toBe(PASSWORD_ERROR);
  });
});

describe('validateAccount', () => {
  it('returns an empty object when all fields are valid', () => {
    expect(
      validateAccount({
        fullName: 'Asha Rao',
        workEmail: 'asha@acme.io',
        password: 'secret12',
      })
    ).toEqual({});
  });

  it('returns errors for all fields when the form is empty', () => {
    expect(
      validateAccount({
        fullName: '',
        workEmail: '',
        password: '',
      })
    ).toEqual({
      fullName: FULL_NAME_ERROR,
      workEmail: WORK_EMAIL_ERROR,
      password: PASSWORD_ERROR,
    });
  });

  it('returns only the invalid field errors', () => {
    expect(
      validateAccount({
        fullName: '   ',
        workEmail: 'asha@acme.io',
        password: 'secret12',
      })
    ).toEqual({
      fullName: FULL_NAME_ERROR,
    });
  });
});
