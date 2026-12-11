import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

const GATE_IMAGE_URL = '/public/assets/aistudio/Screenshot_20261210_192119_Chrome_2b591acf.jpg';

export const CampusHeroPanel: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <aside
      aria-label="Maasai Mara University Gate Monument Showcase"
      className="relative flex min-h-[320px] w-full flex-col justify-between overflow-hidden bg-[#14261B] lg:min-h-screen"
    >
      {/* Exact Monument Photo Provided by User */}
      {!imageError ? (
        <img
          src={GATE_IMAGE_URL}
          alt="Maasai Mara University Gate Monument with KNOWLEDGE FOR PROSPERITY"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#9E1B32] via-[#1C1917] to-[#14532D]"
        >
          <div className="flex h-full w-full items-center justify-center opacity-15">
            <GraduationCap className="h-32 w-32 text-[#C89B3C]" />
          </div>
        </div>
      )}

      {/* Subtle overlay for contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"
      />

      {/* University Tri-Color Heritage Accent Bar (Red · Gold · Green) */}
      <div
        aria-hidden="true"
        className="relative z-10 grid h-1.5 w-full grid-cols-3"
      >
        <div className="bg-[#9E1B32]" />
        <div className="bg-[#C89B3C]" />
        <div className="bg-[#14532D]" />
      </div>

      <div className="relative z-10 p-6 sm:p-10">
        {/* The photo itself already contains KNOWLEDGE FOR PROSPERITY overlay */}
      </div>

      <div className="relative z-10 p-6 sm:p-10">
        <div className="max-w-sm rounded-xl bg-black/50 p-4 backdrop-blur-md border border-white/10">
          <p className="text-xs text-white/90">
            Student and Staff Portal · Narok, Kenya
          </p>
        </div>
      </div>
    </aside>
  );
};
