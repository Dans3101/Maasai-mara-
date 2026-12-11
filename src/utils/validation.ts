import type {
  ForgotPasswordValues,
  LoginFormErrors,
  LoginFormValues,
  SignUpFormValues,
} from '../types/auth';

const IDENTIFIER_PATTERN = /^[A-Za-z0-9/_-]{4,32}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateIdentifier(rawValue: string): string | undefined {
  const value = rawValue.trim();
  if (!value) {
    return 'Please enter your Student No or Employee No.';
  }
  if (value.length < 4) {
    return 'Student No / Employee No must be at least 4 characters.';
  }
  if (!IDENTIFIER_PATTERN.test(value)) {
    return 'Use letters, numbers, slashes (/), hyphens (-), or underscores (_) without spaces.';
  }
  return undefined;
}

export function validatePassword(rawValue: string): string | undefined {
  if (!rawValue) {
    return 'Please enter your portal password.';
  }
  if (rawValue.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return undefined;
}

export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const identifierError = validateIdentifier(values.identifier);
  const passwordError = validatePassword(values.password);

  if (identifierError) {
    errors.identifier = identifierError;
  }
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

export function validateForgotPasswordForm(
  values: ForgotPasswordValues
): Partial<Record<keyof ForgotPasswordValues, string>> {
  const errors: Partial<Record<keyof ForgotPasswordValues, string>> = {};
  const identifierError = validateIdentifier(values.identifier);
  if (identifierError) {
    errors.identifier = identifierError;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your institutional or recovery email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (e.g., name@mmarau.ac.ke).';
  }

  return errors;
}

export function validateSignUpForm(
  values: SignUpFormValues
): Partial<Record<keyof SignUpFormValues, string>> {
  const errors: Partial<Record<keyof SignUpFormValues, string>> = {};

  const identifierError = validateIdentifier(values.identifier);
  if (identifierError) {
    errors.identifier = identifierError;
  }

  if (!values.fullName.trim() || values.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full official name.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your institutional or personal email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const passwordError = validatePassword(values.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}
