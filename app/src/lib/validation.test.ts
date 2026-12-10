import { describe, expect, it } from 'vitest';
import { validateCompanyName, validateCompanyStep, validatePhoneNumber } from './validation';

describe('validateCompanyName', () => {
  it('returns an error for an empty string', () => {
    expect(validateCompanyName('')).toBe('Enter your company name');
  });

  it('returns an error for whitespace-only values', () => {
    expect(validateCompanyName('   ')).toBe('Enter your company name');
    expect(validateCompanyName('\t\n')).toBe('Enter your company name');
  });

  it('returns null for a non-empty company name', () => {
    expect(validateCompanyName('Acme')).toBeNull();
    expect(validateCompanyName('  Acme Inc  ')).toBeNull();
  });
});

describe('validatePhoneNumber', () => {
  it('allows an empty phone number', () => {
    expect(validatePhoneNumber('')).toBeNull();
  });

  it('allows a phone number with a leading plus, spaces, and digits', () => {
    expect(validatePhoneNumber('+91 98765 43210')).toBeNull();
  });

  it('allows a phone number with parentheses and hyphens', () => {
    expect(validatePhoneNumber('(020) 7946-0958')).toBeNull();
  });

  it('allows a plain digit-only phone number', () => {
    expect(validatePhoneNumber('4155550123')).toBeNull();
  });

  it('rejects a phone number containing letters', () => {
    expect(validatePhoneNumber('12ab3456')).toBe('Enter a valid phone number');
  });

  it('rejects a phone number with too few digits', () => {
    expect(validatePhoneNumber('12345')).toBe('Enter a valid phone number');
  });

  it('rejects a phone number with too many digits', () => {
    expect(validatePhoneNumber('1234567890123456')).toBe('Enter a valid phone number');
  });

  it('rejects a phone number with more than one plus sign', () => {
    expect(validatePhoneNumber('++91 98765 43210')).toBe('Enter a valid phone number');
  });

  it('rejects a phone number with an invalid special character', () => {
    expect(validatePhoneNumber('+91.98765.43210')).toBe('Enter a valid phone number');
  });

  it('trims whitespace before validating', () => {
    expect(validatePhoneNumber('  +91 98765 43210  ')).toBeNull();
    expect(validatePhoneNumber('  12345  ')).toBe('Enter a valid phone number');
  });
});

describe('validateCompanyStep', () => {
  it('returns no errors for valid company data', () => {
    expect(validateCompanyStep({ companyName: 'Acme', phoneNumber: '+91 98765 43210' })).toEqual({});
  });

  it('returns an error for a missing company name', () => {
    expect(validateCompanyStep({ companyName: '', phoneNumber: '' })).toEqual({
      companyName: 'Enter your company name',
    });
  });

  it('returns an error for an invalid phone number', () => {
    expect(validateCompanyStep({ companyName: 'Acme', phoneNumber: '12ab3456' })).toEqual({
      phoneNumber: 'Enter a valid phone number',
    });
  });

  it('returns errors for both invalid fields', () => {
    expect(validateCompanyStep({ companyName: '   ', phoneNumber: '++91 98765 43210' })).toEqual({
      companyName: 'Enter your company name',
      phoneNumber: 'Enter a valid phone number',
    });
  });
});
