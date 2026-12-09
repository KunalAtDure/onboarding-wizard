import { describe, expect, it } from 'vitest';
import { buildSummary } from './summary';
import type { FormData } from '../types';

const completeFormData: FormData = {
  fullName: 'Asha Rao',
  workEmail: 'asha@example.com',
  password: 'super-secret-123',
  companyName: 'Acme Inc',
  jobTitle: 'Engineer',
  teamSize: '11-50',
  country: 'Singapore',
  phoneNumber: '+65 6123 4567',
  plan: 'team',
  productUpdates: true,
  agreeTerms: false,
};

describe('buildSummary', () => {
  it('returns one item per non-password field', () => {
    const summary = buildSummary(completeFormData);
    expect(summary).toHaveLength(10);
  });

  it('maps the plan value to its option label', () => {
    const summary = buildSummary(completeFormData);
    const planItem = summary.find((item) => item.label === 'Plan');
    expect(planItem).toEqual({ label: 'Plan', value: 'Team' });
  });

  it('maps checked checkboxes to Yes and unchecked checkboxes to No', () => {
    const summary = buildSummary(completeFormData);
    expect(summary.find((item) => item.label === 'Send me product updates')).toEqual({
      label: 'Send me product updates',
      value: 'Yes',
    });
    expect(summary.find((item) => item.label === 'I agree to the terms of service')).toEqual({
      label: 'I agree to the terms of service',
      value: 'No',
    });
  });

  it('preserves empty strings for unfilled fields', () => {
    const summary = buildSummary({
      ...completeFormData,
      fullName: '',
      companyName: '',
    });
    expect(summary.find((item) => item.label === 'Full name')).toEqual({ label: 'Full name', value: '' });
    expect(summary.find((item) => item.label === 'Company name')).toEqual({ label: 'Company name', value: '' });
  });

  it('never includes the password label or value', () => {
    const summary = buildSummary(completeFormData);
    const labels = summary.map((item) => item.label);
    const values = summary.map((item) => item.value);

    expect(labels).not.toContain('Password');
    expect(values).not.toContain(completeFormData.password);
    expect(values).not.toContain('Password');
  });
});
