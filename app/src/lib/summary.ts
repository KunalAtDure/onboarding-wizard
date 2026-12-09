import { fields, planOptions } from './fields';
import type { FormData } from '../types';

export interface SummaryItem {
  label: string;
  value: string;
}

export function buildSummary(formData: FormData): SummaryItem[] {
  return fields
    .filter((field) => field.name !== 'password')
    .map((field) => {
      const rawValue = formData[field.name];

      if (field.name === 'plan') {
        const option = planOptions.find((opt) => opt.value === rawValue);
        return { label: field.label, value: option?.label ?? String(rawValue) };
      }

      if (typeof rawValue === 'boolean') {
        return { label: field.label, value: rawValue ? 'Yes' : 'No' };
      }

      return { label: field.label, value: String(rawValue) };
    });
}
