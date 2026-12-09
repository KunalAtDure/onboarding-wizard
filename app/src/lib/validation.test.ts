import { describe, expect, it } from 'vitest';
import { validateCompanyName, validatePhoneNumber } from './validation';

describe('validateCompanyName', () => {
  it('returns an error for an empty value', () => {
    expect(validateCompanyName('')).toBe('Enter your company name');
  });

  it('returns an error for whitespace-only values', () => {
    expect(validateCompanyName('   ')).toBe('Enter your company name');
    expect(validateCompanyName('\t\n')).toBe('Enter your company name');
  });

  it('returns null for a non-empty value', () => {
    expect(validateCompanyName('Acme')).toBeNull();
  });

  it('returns null for a value with leading or trailing whitespace', () => {
    expect(validateCompanyName('  Acme  ')).toBeNull();
  });
});

describe('validatePhoneNumber', () => {
  it('returns null for an empty value', () => {
    expect(validatePhoneNumber('')).toBeNull();
  });

  it('returns null for valid phone numbers', () => {
    expect(validatePhoneNumber('+91 98765 43210')).toBeNull();
    expect(validatePhoneNumber('(020) 7946-0958')).toBeNull();
    expect(validatePhoneNumber('4155550123')).toBeNull();
  });

  it('returns an error for phone numbers containing letters', () => {
    expect(validatePhoneNumber('12ab3456')).toBe('Enter a valid phone number');
  });

  it('returns an error for phone numbers with too few digits', () => {
    expect(validatePhoneNumber('12345')).toBe('Enter a valid phone number');
    expect(validatePhoneNumber('123-456')).toBe('Enter a valid phone number');
  });

  it('returns an error for phone numbers with too many digits', () => {
    expect(validatePhoneNumber('1234567890123456')).toBe('Enter a valid phone number');
    expect(validatePhoneNumber('+1 234 567 890 123 456')).toBe('Enter a valid phone number');
  });

  it('returns an error for multiple leading plus signs', () => {
    expect(validatePhoneNumber('++91 98765 43210')).toBe('Enter a valid phone number');
  });

  it('returns an error when the plus sign is not at the start', () => {
    expect(validatePhoneNumber('91+ 98765 43210')).toBe('Enter a valid phone number');
  });

  it('returns an error for disallowed characters', () => {
    expect(validatePhoneNumber('+91.98765.43210')).toBe('Enter a valid phone number');
    expect(validatePhoneNumber('91_98765_43210')).toBe('Enter a valid phone number');
  });

  it('accepts boundary digit counts', () => {
    expect(validatePhoneNumber('1234567')).toBeNull();
    expect(validatePhoneNumber('123456789012345')).toBeNull();
  });
});
