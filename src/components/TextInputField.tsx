import React from 'react';
import { AlertCircle } from 'lucide-react';

interface TextInputFieldProps {
  id: string;
  name: string;
  label: string;
  type?: 'text' | 'email';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export const TextInputField: React.FC<TextInputFieldProps> = ({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  hint,
  disabled = false,
  icon,
}) => {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#1C1917]"
      >
        {label}
      </label>

      <div className="relative">
        {icon && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#78716C]"
          >
            {icon}
          </div>
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={`block min-h-[46px] w-full rounded-lg border bg-white py-2.5 pr-4 text-[15px] text-[#1C1917] placeholder:text-[#A8A29E] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-[#F5F5F4] ${
            icon ? 'pl-10' : 'pl-3.5'
          } ${
            error
              ? 'border-[#9E1B32] focus-visible:border-[#9E1B32] focus-visible:ring-[#9E1B32]/25'
              : 'border-[#D6D3D1] hover:border-[#A8A29E] focus-visible:border-[#14532D] focus-visible:ring-[#C89B3C]/40'
          }`}
        />
      </div>

      {hint && !error && (
        <p id={hintId} className="text-xs text-[#78716C]">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[#9E1B32]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
