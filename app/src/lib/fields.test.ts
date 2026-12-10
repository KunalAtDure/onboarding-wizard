import { describe, expect, it } from 'vitest';
import { countryOptions, fields, getField, planOptions, teamSizeOptions } from './fields';

describe('fields', () => {
  it('contains every field required by the wizard', () => {
    const names = fields.map((field) => field.name);
    expect(names).toEqual([
      'fullName',
      'workEmail',
      'password',
      'companyName',
      'jobTitle',
      'teamSize',
      'country',
      'phoneNumber',
      'plan',
      'productUpdates',
      'agreeTerms',
    ]);
  });

  it('has the expected labels and kinds', () => {
    expect(fields).toContainEqual({ name: 'fullName', label: 'Full name', kind: 'text' });
    expect(fields).toContainEqual({ name: 'workEmail', label: 'Work email', kind: 'email' });
    expect(fields).toContainEqual({ name: 'password', label: 'Password', kind: 'password' });
    expect(fields).toContainEqual({ name: 'companyName', label: 'Company name', kind: 'text' });
    expect(fields).toContainEqual({ name: 'jobTitle', label: 'Job title', kind: 'text' });
    expect(fields).toContainEqual({ name: 'phoneNumber', label: 'Phone number', kind: 'text' });
    expect(fields).toContainEqual({ name: 'productUpdates', label: 'Send me product updates', kind: 'checkbox' });
    expect(fields).toContainEqual({ name: 'agreeTerms', label: 'I agree to the terms of service', kind: 'checkbox' });
  });

  it('provides team size options', () => {
    expect(teamSizeOptions).toEqual([
      { value: '1-10', label: '1-10' },
      { value: '11-50', label: '11-50' },
      { value: '51-200', label: '51-200' },
      { value: '201+', label: '201+' },
    ]);
    expect(getField('teamSize')).toMatchObject({ kind: 'select', options: teamSizeOptions });
  });

  it('provides country options', () => {
    expect(countryOptions).toEqual([
      { value: 'India', label: 'India' },
      { value: 'United States', label: 'United States' },
      { value: 'United Kingdom', label: 'United Kingdom' },
      { value: 'Germany', label: 'Germany' },
      { value: 'Singapore', label: 'Singapore' },
    ]);
    expect(getField('country')).toMatchObject({ kind: 'select', options: countryOptions });
  });

  it('provides plan options with Starter first', () => {
    expect(planOptions).toEqual([
      { value: 'starter', label: 'Starter' },
      { value: 'team', label: 'Team' },
      { value: 'enterprise', label: 'Enterprise' },
    ]);
    expect(getField('plan')).toMatchObject({ kind: 'radio', options: planOptions });
  });

  it('returns undefined for an unknown field', () => {
    expect(getField('unknown' as keyof import('../types').FormData)).toBeUndefined();
  });
});
