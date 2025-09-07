import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';

interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password';
  showClearButton?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  showClearButton = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleClear = () => {
    if (onChange) {
      const event = {
        target: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const inputType = type === 'password' ? (isPasswordVisible ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col gap-1 w-full max-w-md relative">
      {label && (
        <label
          htmlFor="input-field"
          className={`text-sm font-medium ${
            invalid ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-300'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id="input-field"
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={invalid}
          aria-describedby={helperText || errorMessage ? 'input-description' : undefined}
          className={`
            w-full px-3 py-2 rounded-md border
            ${variant === 'filled' ? 'bg-gray-100 dark:bg-gray-800 border-none' : ''}
            ${variant === 'outlined' ? 'border-gray-300 dark:border-gray-600' : ''}
            ${variant === 'ghost' ? 'border-none bg-transparent' : ''}
            ${size === 'sm' ? 'text-sm py-1 pr-16' : size === 'lg' ? 'text-lg py-3 pr-16' : 'text-base pr-16'}
            ${invalid ? 'border-red-500 dark:border-red-400' : ''}
            ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
            focus:outline-none focus:ring-2
            ${invalid ? 'focus:ring-red-500 dark:focus:ring-red-400' : 'focus:ring-blue-500 dark:focus:ring-blue-400'}
            dark:bg-gray-900 dark:text-white
          `}
        />
        {loading && (
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <svg
              className="animate-spin h-5 w-5 text-blue-500 dark:text-blue-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              role="status"
              aria-label="Loading"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        )}
        {!loading && showClearButton && value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
            className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <X size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />
          </button>
        )}
        {!loading && type === 'password' && !disabled && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            {isPasswordVisible ? (
              <EyeOff size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />
            ) : (
              <Eye size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />
            )}
          </button>
        )}
      </div>
      {(helperText || errorMessage) && (
        <span
          id="input-description"
          className={`text-sm ${
            errorMessage ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          {errorMessage || helperText}
        </span>
      )}
    </div>
  );
};

export default InputField;