import React from 'react';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  FileText,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import type { PortalView } from '../types/auth';

interface DemoPortalPreviewProps {
  identifier: string;
  onSignOut: () => void;
  onNavigate: (view: PortalView) => void;
}

export const DemoPortalPreview: React.FC<DemoPortalPreviewProps> = ({
  identifier,
  onSignOut,
  onNavigate,
}) => {
  const quickServices = [
    {
      title: 'Academic Timetable & Units',
      detail: 'Semester I · 2026/2027 Registration Open',
      icon: BookOpen,
    },
    {
      title: 'Fee Statement & Receipts',
      detail: 'View ledger & download statements',
      icon: FileText,
    },
    {
      title: 'Academic Calendar',
      detail: 'Exam dates & senate schedules',
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#14532D]/25 bg-[#14532D]/[0.05] p-4">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-[#14532D]">
              Demo Sign-In Successful
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#1C1917]">
              Authenticated locally in demo mode for{' '}
              <span className="font-semibold text-[#9E1B32]">{identifier}</span>.
              Your password was validated on the client and immediately discarded—nothing was stored or transmitted.
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
          Portal Services Preview
        </p>
        <div className="mt-3 divide-y divide-[#E7E5E4] rounded-xl border border-[#E7E5E4] bg-white">
          {quickServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="flex items-center gap-3.5 px-4 py-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FCFAF7] text-[#9E1B32] ring-1 ring-[#E7E5E4]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    {service.title}
                  </p>
                  <p className="text-xs text-[#57534E]">{service.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#57534E]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#C89B3C]" aria-hidden="true" />
        <span>
          This is a standalone frontend demonstration, not connected to Maasai Mara University&apos;s live servers.
        </span>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#9E1B32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A1224] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out to Login</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('help')}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D6D3D1] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#14532D] hover:text-[#14532D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2"
        >
          ICT Help Desk
        </button>
      </div>
    </div>
  );
};
