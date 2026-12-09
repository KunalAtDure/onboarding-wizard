import { describe, expect, it } from 'vitest';
import {
  ACCOUNT_ERROR_MESSAGES,
  validateAccount,
  validateFullName,
  validatePassword,
  validateWorkEmail,
} from './accountValidation';

describe('validateFullName', () => {
  it('accepts a non-empty name', () => {
    expect(validateFullName('Asha Rao')).toBeNull();
  });

  it('rejects an empty string', () => {
    expect(validateFullName('')).toBe(ACCOUNT_ERROR_MESSAGES.fullName);
  });

  it('rejects a name containing only spaces', () => {
    expect(validateFullName('   ')).toBe(ACCOUNT_ERROR_MESSAGES.fullName);
  });

  it('rejects a name that trims to nothing', () => {
    expect(validateFullName('\t\n ')).toBe(ACCOUNT_ERROR_MESSAGES.fullName);
  });
});

describe('validateWorkEmail', () => {
  it('accepts a typical email address', () => {
    expect(validateWorkEmail('asha@acme.io')).toBeNull();
  });

  it.each(['asha', 'asha@', 'asha@acme', '@acme.io', 'asha @acme.io'])(
    'rejects "%s"',
    (email) => {
      expect(validateWorkEmail(email)).toBe(ACCOUNT_ERROR_MESSAGES.workEmail);
    }
  );

  it('rejects an empty string', () => {
    expect(validateWorkEmail('')).toBe(ACCOUNT_ERROR_MESSAGES.workEmail);
  });
});

describe('validatePassword', () => {
  it('accepts at least 8 characters with a digit', () => {
    expect(validatePassword('secret12')).toBeNull();
  });

  it('rejects a password that is too short even with a digit', () => {
    expect(validatePassword('secret1')).toBe(ACCOUNT_ERROR_MESSAGES.password);
  });

  it('rejects a password without a digit', () => {
    expect(validatePassword('longpassword')).toBe(ACCOUNT_ERROR_MESSAGES.password);
  });

  it('rejects an empty password', () => {
    expect(validatePassword('')).toBe(ACCOUNT_ERROR_MESSAGES.password);
  });

  it('allows spaces in the password', () => {
    expect(validatePassword('secret 123')).toBeNull();
  });
});

describe('validateAccount', () => {
  it('returns an empty object when every field is valid', () => {
    expect(
      validateAccount({
        fullName: 'Asha Rao',
        workEmail: 'asha@acme.io',
        password: 'secret12',
      })
    ).toEqual({});
  });

  it('returns all three errors for an empty form', () => {
    expect(
      validateAccount({
        fullName: '',
        workEmail: '',
        password: '',
      })
    ).toEqual({
      fullName: ACCOUNT_ERROR_MESSAGES.fullName,
      workEmail: ACCOUNT_ERROR_MESSAGES.workEmail,
      password: ACCOUNT_ERROR_MESSAGES.password,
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
      fullName: ACCOUNT_ERROR_MESSAGES.fullName,
    });
  });
});
