import { render, screen } from '@testing-library/react';
import App from './App';

it('shows the account creation heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
});
