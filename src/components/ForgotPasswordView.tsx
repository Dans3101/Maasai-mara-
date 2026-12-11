import React, { useState } from 'react';
import { ArrowLeft, Loader2, Mail, Send, User } from 'lucide-react';
import type {
  ForgotPasswordValues,
  PortalView,
  SubmissionFeedback,
} from '../types/auth';
import { validateForgotPasswordForm } from '../utils/validation';
import { StatusAlert } from './StatusAlert';
import { TextInputField } from './TextInputField';

interface ForgotPasswordViewProps {
  onNavigate: (view: PortalView) => void;
}

export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({
  onNavigate,
}) => {
  const [values, setValues] = useState<ForgotPasswordValues>({
    identifier: '',
    email: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ForgotPasswordValues, string>>
  >({});
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validateForgotPasswordForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        title: 'Check your details',
        message: 'Please provide a valid Student/Employee No. and email address.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        type: 'success',
        title: 'Demo reset instructions prepared',
        message: `In a live environment, a password reset link for ${values.identifier.trim().toUpperCase()} would be sent to ${values.email.trim()}. No data was transmitted in this frontend demo.`,
      });
    }, 450);
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:text-[#9E1B32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Sign In</span>
        </button>

        <h2 className="mt-3 font-serif text-2xl font-bold tracking-tight text-[#1C1917]">
          Reset Portal Password
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
          Enter your Student No or Employee No alongside your registered university email to request a reset link.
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
          id="forgot-identifier"
          name="identifier"
          label="Username"
          value={values.identifier}
          onChange={(val) => {
            setValues((prev) => ({ ...prev, identifier: val }));
            setErrors((prev) => ({ ...prev, identifier: undefined }));
          }}
          placeholder="Student No/ Employee No"
          error={errors.identifier}
          disabled={isSubmitting}
          icon={<User className="h-4 w-4" />}
        />

        <TextInputField
          id="forgot-email"
          name="email"
          label="Recovery Email"
          type="email"
          value={values.email}
          onChange={(val) => {
            setValues((prev) => ({ ...prev, email: val }));
            setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="example@mmarau.ac.ke"
          autoComplete="email"
          error={errors.email}
          disabled={isSubmitting}
          icon={<Mail className="h-4 w-4" />}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#0F3F22] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing Link...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Reset Instructions</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
