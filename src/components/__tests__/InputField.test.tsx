import { render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import InputField from '../InputField';

describe('InputField', () => {
  it('renders with label, placeholder, and helper text', () => {
    render(
      <InputField
        label="Username"
        placeholder="Enter your username"
        helperText="This is a helper text"
      />
    );
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your username')).toBeInTheDocument();
    expect(screen.getByText('This is a helper text')).toBeInTheDocument();
  });

  it('renders with error message when invalid', () => {
    render(
      <InputField
        label="Username"
        invalid
        errorMessage="This field is required"
      />
    );
    expect(screen.getByLabelText('Username')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('renders with disabled state', () => {
    render(<InputField label="Username" disabled value="Disabled" />);
    const input = screen.getByLabelText('Username');
    expect(input).toBeDisabled();
    expect(input).toHaveValue('Disabled');
  });

  it('renders with loading state', () => {
    render(<InputField label="Username" loading value="Loading" />);
    const input = screen.getByLabelText('Username');
    expect(input).toBeDisabled();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders clear button and clears input on click', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <InputField
        label="Username"
        value="Test"
        onChange={handleChange}
        showClearButton
      />
    );
    const clearButton = screen.getByRole('button', { name: 'Clear input' });
    expect(clearButton).toBeInTheDocument();
    await user.click(clearButton);
    expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({ target: { value: '' } }));
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    render(<InputField label="Password" type="password" value="secret" />);
    const input = screen.getByLabelText('Password');
    const toggleButton = screen.getByRole('button', { name: 'Show password' });

    expect(input).toHaveAttribute('type', 'password');
    await user.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
  });

  it('applies correct variant and size classes', () => {
    render(<InputField label="Username" variant="filled" size="lg" />);
    const input = screen.getByLabelText('Username');
    expect(input).toHaveClass('bg-gray-100 dark:bg-gray-800 border-none');
    expect(input).toHaveClass('text-lg py-3 pr-16');
  });
});