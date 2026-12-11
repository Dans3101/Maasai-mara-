import React from 'react';
import type { PortalView } from '../types/auth';

interface PortalFooterProps {
  currentView: PortalView;
  onNavigate: (view: PortalView) => void;
}

export const PortalFooter: React.FC<PortalFooterProps> = ({
  currentView,
  onNavigate,
}) => {
  return (
    <footer className="border-t border-[#E7E5E4] pt-5 text-xs text-[#78716C]">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-[#57534E]">
          Copyright © 2026- ABNO Softwares International
        </p>
        <nav
          aria-label="Portal Footer Navigation"
          className="flex items-center gap-3"
        >
          <button
            type="button"
            onClick={() => onNavigate('help')}
            className={`whitespace-nowrap transition-colors hover:text-[#9E1B32] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] ${
              currentView === 'help' ? 'font-semibold text-[#9E1B32]' : ''
            }`}
          >
            ICT Help Desk
          </button>
          <span aria-hidden="true" className="text-[#D6D3D1]">
            ·
          </span>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className={`whitespace-nowrap transition-colors hover:text-[#9E1B32] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] ${
              currentView === 'privacy' ? 'font-semibold text-[#9E1B32]' : ''
            }`}
          >
            Privacy Notice
          </button>
        </nav>
      </div>
    </footer>
  );
};
