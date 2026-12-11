import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Loader2, User } from 'lucide-react';
import type {
  LoginFormErrors,
  LoginFormValues,
  PortalView,
  SubmissionFeedback,
} from '../types/auth';
import { validateLoginForm } from '../utils/validation';
import { PasswordInputField } from './PasswordInputField';
import { StatusAlert } from './StatusAlert';
import { TextInputField } from './TextInputField';

const REMEMBERED_ID_STORAGE_KEY = 'mmarau_portal_remembered_id';

interface LoginFormProps {
  onNavigate: (view: PortalView) => void;
  onDemoSignIn: (identifier: string) => void;
  initialFeedback?: SubmissionFeedback | null;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onNavigate,
  onDemoSignIn,
  initialFeedback = null,
}) => {
  const [values, setValues] = useState<LoginFormValues>({
    identifier: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(
    initialFeedback
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const savedId = window.localStorage.getItem(REMEMBERED_ID_STORAGE_KEY);
      if (savedId) {
        setValues((prev) => ({
          ...prev,
          identifier: savedId,
          rememberMe: true,
        }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (initialFeedback) {
      setFeedback(initialFeedback);
    }
  }, [initialFeedback]);

  const handleFieldChange = <K extends keyof LoginFormValues>(
    field: K,
    value: LoginFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'identifier' || field === 'password') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        title: 'Unable to sign in',
        message: 'Please review the highlighted fields below and try again.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const cleanIdentifier = values.identifier.trim().toUpperCase();

    try {
      if (values.rememberMe) {
        window.localStorage.setItem(REMEMBERED_ID_STORAGE_KEY, cleanIdentifier);
      } else {
        window.localStorage.removeItem(REMEMBERED_ID_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }

    window.setTimeout(() => {
      setIsSubmitting(false);
      setValues((prev) => ({ ...prev, password: '' }));
      onDemoSignIn(cleanIdentifier);
    }, 450);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight text-[#9E1B32] sm:text-[1.85rem]">
          Hi, welcome back
        </h2>
        <p className="mt-1 text-sm text-[#57534E]">
          Please fill in your details to log in
        </p>
      </div>

      {feedback && (
        <StatusAlert
          feedback={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextInputField
          id="login-identifier"
          name="identifier"
          label="Username"
          value={values.identifier}
          onChange={(val) => handleFieldChange('identifier', val)}
          placeholder="Student No/ Employee No"
          autoComplete="username"
          error={errors.identifier}
          disabled={isSubmitting}
          icon={<User className="h-4 w-4" />}
        />

        <PasswordInputField
          id="login-password"
          name="password"
          label="Password"
          value={values.password}
          onChange={(val) => handleFieldChange('password', val)}
          placeholder="Enter your Password"
          autoComplete="current-password"
          error={errors.password}
          disabled={isSubmitting}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <label
            htmlFor="remember-me"
            className="inline-flex min-h-[40px] cursor-pointer select-none items-center gap-2.5 text-sm text-[#44403C]"
          >
            <span className="relative flex h-4.5 w-4.5 items-center justify-center">
              <input
                id="remember-me"
                name="rememberMe"
                type="checkbox"
                checked={values.rememberMe}
                onChange={(e) =>
                  handleFieldChange('rememberMe', e.target.checked)
                }
                disabled={isSubmitting}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="flex h-4.5 w-4.5 items-center justify-center rounded border border-[#A8A29E] bg-white transition-colors duration-150 peer-checked:border-[#14532D] peer-checked:bg-[#14532D] peer-focus-visible:ring-2 peer-focus-visible:ring-[#C89B3C] peer-focus-visible:ring-offset-2"
              >
                <Check
                  className={`h-3 w-3 text-white transition-opacity ${
                    values.rememberMe ? 'opacity-100' : 'opacity-0'
                  }`}
                  strokeWidth={3}
                />
              </span>
            </span>
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => onNavigate('forgot-password')}
            className="min-h-[40px] text-sm font-semibold text-[#9E1B32] transition-colors hover:text-[#7A1224] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#9E1B32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#7A1224] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Verifying...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      <div className="border-t border-[#E7E5E4] pt-5 text-center text-sm text-[#57534E]">
        <span>Don&apos;t have an account ? </span>
        <button
          type="button"
          onClick={() => onNavigate('signup')}
          className="font-semibold text-[#9E1B32] transition-colors hover:text-[#7A1224] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};
