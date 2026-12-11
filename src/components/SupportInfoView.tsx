import React from 'react';
import { ArrowLeft, HelpCircle, ShieldAlert } from 'lucide-react';
import type { PortalView } from '../types/auth';

interface SupportInfoViewProps {
  mode: 'help' | 'privacy';
  onNavigate: (view: PortalView) => void;
}

export const SupportInfoView: React.FC<SupportInfoViewProps> = ({
  mode,
  onNavigate,
}) => {
  const isHelp = mode === 'help';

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

        <div className="mt-3 flex items-center gap-2.5">
          {isHelp ? (
            <HelpCircle className="h-5 w-5 text-[#9E1B32]" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
          )}
          <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1C1917]">
            {isHelp ? 'ICT Support & Format Guide' : 'Privacy & Demo Security'}
          </h2>
        </div>
      </div>

      {isHelp ? (
        <div className="space-y-4 text-sm leading-relaxed text-[#44403C]">
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4">
            <h3 className="font-semibold text-[#1C1917]">
              Accepted Username Formats
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Enter your official Student Registration Number (for example,{' '}
              <span className="font-mono text-[#1C1917]">BS01/JP/1024/2024</span>) or
              Staff Employee Number (for example,{' '}
              <span className="font-mono text-[#1C1917]">EMP/2048</span>).
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4">
            <h3 className="font-semibold text-[#1C1917]">
              ICT Directorate Desk
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Narok Main Campus · Administration Block, Ground Floor
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Monday – Friday · 8:00 AM – 5:00 PM EAT
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-sm leading-relaxed text-[#44403C]">
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4">
            <h3 className="font-semibold text-[#1C1917]">
              Zero Credential Storage or Transmission
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
              This application is a frontend UI demonstration. Entered passwords are validated locally in the browser and immediately cleared upon submission. No credentials are transmitted to any server, and this demo is not connected to Maasai Mara University&apos;s live authentication system.
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4">
            <h3 className="font-semibold text-[#1C1917]">
              Remember Me Preference
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
              When &ldquo;Remember Me&rdquo; is checked, only your Student or Employee number is saved locally in browser storage for convenience. Passwords are never saved.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => onNavigate('login')}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#9E1B32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A1224] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2"
      >
        Return to Login
      </button>
    </div>
  );
};
