import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { SubmissionFeedback } from '../types/auth';

interface StatusAlertProps {
  feedback: SubmissionFeedback;
  onDismiss?: () => void;
}

export const StatusAlert: React.FC<StatusAlertProps> = ({
  feedback,
  onDismiss,
}) => {
  const styles = {
    success: {
      container: 'border-[#14532D]/25 bg-[#14532D]/[0.05] text-[#14532D]',
      icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />,
      body: 'text-[#1C1917]',
    },
    error: {
      container: 'border-[#9E1B32]/30 bg-[#9E1B32]/[0.05] text-[#9E1B32]',
      icon: <AlertCircle className="h-4 w-4 shrink-0 text-[#9E1B32]" aria-hidden="true" />,
      body: 'text-[#1C1917]',
    },
    info: {
      container: 'border-[#C89B3C]/40 bg-[#C89B3C]/[0.08] text-[#785917]',
      icon: <Info className="h-4 w-4 shrink-0 text-[#9E7318]" aria-hidden="true" />,
      body: 'text-[#1C1917]',
    },
  }[feedback.type];

  return (
    <div
      role={feedback.type === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border p-3.5 ${styles.container}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5">{styles.icon}</div>
        <div className="min-w-0 flex-1 text-sm">
          <p className="font-semibold leading-snug">{feedback.title}</p>
          <p className={`mt-1 text-xs leading-relaxed ${styles.body}`}>
            {feedback.message}
          </p>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notice"
            className="rounded p-1 text-[#78716C] transition-colors hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
