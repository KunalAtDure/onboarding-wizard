import { describe, expect, it } from 'vitest';
import { getStep, steps } from './steps';

describe('steps', () => {
  it('has three steps in the expected order', () => {
    expect(steps.map((step) => step.name)).toEqual(['Account', 'Company', 'Preferences']);
    expect(steps.map((step) => step.id)).toEqual(['account', 'company', 'preferences']);
  });

  it('assigns the correct fields to the Account step', () => {
    expect(getStep('account')).toMatchObject({
      name: 'Account',
      fieldNames: ['fullName', 'workEmail', 'password'],
    });
  });

  it('assigns the correct fields to the Company step', () => {
    expect(getStep('company')).toMatchObject({
      name: 'Company',
      fieldNames: ['companyName', 'jobTitle', 'teamSize', 'country', 'phoneNumber'],
    });
  });

  it('assigns the correct fields to the Preferences step', () => {
    expect(getStep('preferences')).toMatchObject({
      name: 'Preferences',
      fieldNames: ['plan', 'productUpdates', 'agreeTerms'],
    });
  });
});
