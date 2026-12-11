import React, { useState } from 'react';
import { ArrowLeft, BadgeCheck, CreditCard, Loader2, Mail, User } from 'lucide-react';
import type {
  PortalView,
  SignUpFormValues,
  SubmissionFeedback,
} from '../types/auth';
import { validateSignUpForm } from '../utils/validation';
import { PasswordInputField } from './PasswordInputField';
import { StatusAlert } from './StatusAlert';
import { TextInputField } from './TextInputField';

interface SignUpViewProps {
  onNavigate: (view: PortalView) => void;
  onAccountActivated: (identifier: string, firstName: string) => void;
}

export const SignUpView: React.FC<SignUpViewProps> = ({
  onNavigate,
  onAccountActivated,
}) => {
  const [values, setValues] = useState<SignUpFormValues>({
    identifier: '',
    fullName: '',
    email: '',
    role: 'student',
    feeBalance: '295,063.12',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof SignUpFormValues, string>>
  >({});
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = <K extends keyof SignUpFormValues>(
    field: K,
    value: SignUpFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validateSignUpForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        title: 'Incomplete activation details',
        message: 'Please correct the highlighted fields to complete demo registration.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const cleanId = values.identifier.trim().toUpperCase();
    const fullNameClean = values.fullName.trim();
    const firstName = fullNameClean.split(' ')[0] || fullNameClean;
    const balanceClean = values.feeBalance.trim() || '295,063.12';

    try {
      window.localStorage.setItem(`mmarau_name_${cleanId}`, firstName);
      window.localStorage.setItem(`mmarau_balance_${cleanId}`, balanceClean);
    } catch {
      // Ignore storage errors
    }

    window.setTimeout(() => {
      setIsSubmitting(false);
      setValues((prev) => ({
        ...prev,
        password: '',
        confirmPassword: '',
      }));
      onAccountActivated(cleanId, firstName);
    }, 450);
  };

  return (
    <div className="space-y-5">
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
          Activate Portal Account
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
          Register your Student or Employee number, custom fee balance, and set up portal access in this interactive demo.
        </p>
      </div>

      {feedback && (
        <StatusAlert
          feedback={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Interactive Role Switch */}
        <div>
          <span className="block text-sm font-semibold text-[#1C1917]">
            Account Category
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg bg-[#EFECE6] p-1">
            <button
              type="button"
              onClick={() => handleFieldChange('role', 'student')}
              className={`min-h-[38px] rounded-md px-3 text-xs font-semibold transition-colors ${
                values.role === 'student'
                  ? 'bg-white text-[#9E1B32] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => handleFieldChange('role', 'staff')}
              className={`min-h-[38px] rounded-md px-3 text-xs font-semibold transition-colors ${
                values.role === 'staff'
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              University Staff
            </button>
          </div>
        </div>

        <TextInputField
          id="signup-identifier"
          name="identifier"
          label={values.role === 'student' ? 'Student Number' : 'Employee Number'}
          value={values.identifier}
          onChange={(val) => handleFieldChange('identifier', val)}
          placeholder="Student No/ Employee No"
          error={errors.identifier}
          disabled={isSubmitting}
          icon={<User className="h-4 w-4" />}
        />

        <TextInputField
          id="signup-fullname"
          name="fullName"
          label="Full Official Name"
          value={values.fullName}
          onChange={(val) => handleFieldChange('fullName', val)}
          placeholder="e.g., Amina Kiprop"
          autoComplete="name"
          error={errors.fullName}
          disabled={isSubmitting}
          icon={<BadgeCheck className="h-4 w-4" />}
        />

        <TextInputField
          id="signup-email"
          name="email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={(val) => handleFieldChange('email', val)}
          placeholder="name@mmarau.ac.ke"
          autoComplete="email"
          error={errors.email}
          disabled={isSubmitting}
          icon={<Mail className="h-4 w-4" />}
        />

        <TextInputField
          id="signup-balance"
          name="feeBalance"
          label="Initial Fee Balance (KES)"
          value={values.feeBalance}
          onChange={(val) => handleFieldChange('feeBalance', val)}
          placeholder="e.g., 295,063.12"
          disabled={isSubmitting}
          icon={<CreditCard className="h-4 w-4" />}
          hint="Customize your fee balance to appear on your portal dashboard."
        />

        <PasswordInputField
          id="signup-password"
          name="password"
          label="Create Password"
          value={values.password}
          onChange={(val) => handleFieldChange('password', val)}
          placeholder="Minimum 6 characters"
          autoComplete="new-password"
          error={errors.password}
          disabled={isSubmitting}
        />

        <PasswordInputField
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          value={values.confirmPassword}
          onChange={(val) => handleFieldChange('confirmPassword', val)}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          disabled={isSubmitting}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#9E1B32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#7A1224] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Activating Demo Account...</span>
            </>
          ) : (
            <span>Complete Sign Up</span>
          )}
        </button>
      </form>
    </div>
  );
};
