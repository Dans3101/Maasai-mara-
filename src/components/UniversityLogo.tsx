import React, { useState } from 'react';

interface UniversityLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

const SEAL_IMAGE_URL = '/public/assets/aistudio/Screenshot_20261210_192559_Chrome_27d7f9f6.jpg';

export const UniversityLogo: React.FC<UniversityLogoProps> = ({
  onClick,
}) => {
  const [useExactImage, setUseExactImage] = useState(true);

  const content = (
    <div className="inline-flex items-center gap-3 text-left">
      {useExactImage ? (
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#C89B3C]/50 bg-white shadow-sm">
          <img
            src={SEAL_IMAGE_URL}
            alt="Maasai Mara University Logo"
            onError={() => setUseExactImage(false)}
            className="absolute -top-1 -left-1 h-16 w-16 max-w-none object-cover"
          />
        </div>
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B3C] bg-white">
          <span className="font-serif text-sm font-bold text-[#9E1B32]">MMU</span>
        </div>
      )}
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
