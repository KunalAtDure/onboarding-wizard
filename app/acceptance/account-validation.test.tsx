/**
 * Acceptance tests for "Validate the Account step".
 * Written by a human reviewer. Protected: the factory's agents may not modify
 * anything under app/acceptance/ (enforced by the workspace and by CI).
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

const NAME_ERROR = 'Enter your full name';
const EMAIL_ERROR = 'Enter a valid email address';
const PASSWORD_ERROR = 'Use at least 8 characters, including a number';

const currentStep = () => document.querySelector('[aria-current="step"]')?.textContent ?? '';

function expectError(label: string, message: string) {
  const field = screen.getByLabelText(label);
  expect(field).toHaveAttribute('aria-invalid', 'true');
  expect(field).toHaveAccessibleDescription(expect.stringContaining(message));
  expect(screen.getByText(message)).toBeVisible();
}

function expectNoError(label: string) {
  expect(screen.getByLabelText(label)).not.toHaveAttribute('aria-invalid', 'true');
}

async function fillAccount(user: ReturnType<typeof userEvent.setup>, name: string, email: string, password: string) {
  if (name) await user.type(screen.getByLabelText('Full name'), name);
  if (email) await user.type(screen.getByLabelText('Work email'), email);
  if (password) await user.type(screen.getByLabelText('Password'), password);
}

describe('Account step validation (acceptance)', () => {
  it('shows no errors before the user tries to continue', () => {
    render(<App />);
    for (const label of ['Full name', 'Work email', 'Password']) expectNoError(label);
    for (const message of [NAME_ERROR, EMAIL_ERROR, PASSWORD_ERROR]) {
      expect(screen.queryByText(message)).not.toBeInTheDocument();
    }
  });

  it('blocks Next on an empty form and explains every problem', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(currentStep()).toContain('Account');
    expectError('Full name', NAME_ERROR);
    expectError('Work email', EMAIL_ERROR);
    expectError('Password', PASSWORD_ERROR);
  });

  it('treats a name of only spaces as empty', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillAccount(user, '   ', 'asha@acme.io', 'secret12');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(currentStep()).toContain('Account');
    expectError('Full name', NAME_ERROR);
    expectNoError('Work email');
    expectNoError('Password');
  });

  it.each(['asha', 'asha@', 'asha@acme', '@acme.io', 'asha @acme.io'])('rejects the email "%s"', async (email) => {
    const user = userEvent.setup();
    render(<App />);
    await fillAccount(user, 'Asha Rao', email, 'secret12');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(currentStep()).toContain('Account');
    expectError('Work email', EMAIL_ERROR);
  });

  it.each(['secret1', 'longpassword'])('rejects the password "%s"', async (password) => {
    const user = userEvent.setup();
    render(<App />);
    await fillAccount(user, 'Asha Rao', 'asha@acme.io', password);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(currentStep()).toContain('Account');
    expectError('Password', PASSWORD_ERROR);
  });

  it('moves to the Company step once every field is valid, and clears fixed errors', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expectError('Full name', NAME_ERROR);

    await fillAccount(user, 'Asha Rao', 'asha@acme.io', 'secret12');
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(currentStep()).toContain('Company');
    for (const message of [NAME_ERROR, EMAIL_ERROR, PASSWORD_ERROR]) {
      expect(screen.queryByText(message)).not.toBeInTheDocument();
    }

    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(currentStep()).toContain('Account');
    expect(screen.getByLabelText('Full name')).toHaveValue('Asha Rao');
    for (const label of ['Full name', 'Work email', 'Password']) expectNoError(label);
  });
});
