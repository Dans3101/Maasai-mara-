export type PortalView =
  | 'login'
  | 'forgot-password'
  | 'signup'
  | 'demo-portal'
  | 'help'
  | 'privacy';

export interface LoginFormValues {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormErrors {
  identifier?: string;
  password?: string;
  general?: string;
}

export interface ForgotPasswordValues {
  identifier: string;
  email: string;
}

export interface SignUpFormValues {
  identifier: string;
  fullName: string;
  email: string;
  role: 'student' | 'staff';
  feeBalance: string;
  password: string;
  confirmPassword: string;
}

export interface SubmissionFeedback {
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
