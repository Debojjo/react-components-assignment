import type { Meta, StoryObj } from '@storybook/react-vite';
import InputField from '../components/InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['filled', 'outlined', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    loading: { control: 'boolean' },
    showClearButton: { control: 'boolean' },
    type: { control: 'select', options: ['text', 'password'] },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    errorMessage: { control: 'text' },
    value: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    helperText: 'This is a helper text',
    value: '',
  },
};

export const Filled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    variant: 'filled',
    value: '',
  },
};

export const Ghost: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    variant: 'ghost',
    value: '',
  },
};

export const Small: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    size: 'sm',
    value: '',
  },
};

export const Large: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    size: 'lg',
    value: '',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    invalid: true,
    errorMessage: 'This field is required',
    value: '',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    disabled: true,
    value: 'Disabled text',
  },
};

export const Loading: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    loading: true,
    value: 'Loading text',
  },
};

export const WithClearButton: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    showClearButton: true,
    value: 'Text to clear',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    value: 'secret',
  },
};