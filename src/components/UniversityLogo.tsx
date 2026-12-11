import React from 'react';

interface UniversityLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

const OFFICIAL_LOGO_URL = './assets/aistudio/Screenshot_20261211_073015_PDF_Reader_-_Hi_Read_344d78a8.jpg';

export const UniversityLogo: React.FC<UniversityLogoProps> = ({
  onClick,
}) => {
  const content = (
    <div className="inline-flex items-center gap-3 text-left">
      <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#C89B3C]/50 bg-white shadow-sm">
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Maasai Mara University Official Logo"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
      >
        {content}
      </button>
    );
  }

  return content;
};
