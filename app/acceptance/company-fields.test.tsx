/**
 * Acceptance tests for "Update the Company step fields".
 * Written by a human reviewer. Protected: the factory's agents may not modify
 * anything under app/acceptance/ (enforced by the workspace and by CI).
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

const COMPANY_ERROR = 'Enter your company name';
const PHONE_ERROR = 'Enter a valid phone number';

type User = ReturnType<typeof userEvent.setup>;

const currentStep = () => document.querySelector('[aria-current="step"]')?.textContent ?? '';
const next = (user: User) => user.click(screen.getByRole('button', { name: 'Next' }));

function expectError(label: string, message: string) {
  const field = screen.getByLabelText(label);
  expect(field).toHaveAttribute('aria-invalid', 'true');
  expect(field).toHaveAccessibleDescription(expect.stringContaining(message));
  expect(screen.getByText(message)).toBeVisible();
}

/** Valid Account answers, so these tests pass whether or not the Account step validates. */
async function goToCompany(user: User) {
  render(<App />);
  await user.type(screen.getByLabelText('Full name'), 'Asha Rao');
  await user.type(screen.getByLabelText('Work email'), 'asha@acme.io');
  await user.type(screen.getByLabelText('Password'), 'secret12');
  await next(user);
  expect(currentStep()).toContain('Company');
}

async function fillCompany(user: User, company: string, phone = '') {
  if (company) await user.type(screen.getByLabelText('Company name'), company);
  await user.type(screen.getByLabelText('Job title'), 'CTO');
  await user.selectOptions(screen.getByLabelText('Team size'), '11-50');
  await user.selectOptions(screen.getByLabelText('Country'), 'India');
  if (phone) await user.type(screen.getByLabelText('Phone number'), phone);
}

describe('Company step fields (acceptance)', () => {
  it('no longer asks for a fax number, and offers an optional phone number instead', async () => {
    const user = userEvent.setup();
    await goToCompany(user);
    expect(screen.queryByLabelText('Fax number')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Phone number')).toBeInTheDocument();
  });

  it('requires a company name', async () => {
    const user = userEvent.setup();
    await goToCompany(user);
    await fillCompany(user, '');
    await next(user);
    expect(currentStep()).toContain('Company');
    expectError('Company name', COMPANY_ERROR);
  });

  it('continues without a phone number', async () => {
    const user = userEvent.setup();
    await goToCompany(user);
    await fillCompany(user, 'Acme');
    await next(user);
    expect(currentStep()).toContain('Preferences');
  });

  it.each(['12ab3456', '12345', '++91 98765 43210'])('rejects the phone number "%s"', async (phone) => {
    const user = userEvent.setup();
    await goToCompany(user);
    await fillCompany(user, 'Acme', phone);
    await next(user);
    expect(currentStep()).toContain('Company');
    expectError('Phone number', PHONE_ERROR);
  });

  it.each(['+91 98765 43210', '(020) 7946-0958', '4155550123'])('accepts the phone number "%s"', async (phone) => {
    const user = userEvent.setup();
    await goToCompany(user);
    await fillCompany(user, 'Acme', phone);
    await next(user);
    expect(currentStep()).toContain('Preferences');
  });

  it('shows the phone number, and no fax number, in the welcome summary', async () => {
    const user = userEvent.setup();
    await goToCompany(user);
    await fillCompany(user, 'Acme', '+91 98765 43210');
    await next(user);
    await user.click(screen.getByLabelText('I agree to the terms of service'));
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByRole('heading', { name: 'Welcome aboard, Asha Rao!' })).toBeInTheDocument();
    expect(screen.getByText('Phone number')).toBeInTheDocument();
    expect(screen.getByText('+91 98765 43210')).toBeInTheDocument();
    expect(screen.queryByText('Fax number')).not.toBeInTheDocument();
  });
});
