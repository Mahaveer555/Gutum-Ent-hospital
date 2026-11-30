import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { clinicData } from '../data/clinic';

export const TopContactBar = () => {
  return (
    <div className="bg-[#105C9F] text-white text-[12px] sm:text-[13px] font-medium border-b border-[#0C4C85]/40">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[42px] py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {/* Left: Clinic Address (Clickable Google Maps) */}
        <a
          href={clinicData.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-colors truncate max-w-full"
          title="View Clinic Location on Google Maps"
        >
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-[#E5F2FC]" aria-hidden="true" />
          <span className="truncate">{clinicData.address}</span>
        </a>

        {/* Right: Timings & Clickable Phone */}
        <div className="flex items-center gap-3 sm:gap-4 ml-auto">
          <div className="hidden sm:inline-flex items-center gap-1.5 text-white/95">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-[#E5F2FC]" aria-hidden="true" />
            <span>{clinicData.openingHoursNotice}</span>
          </div>

          <span className="hidden sm:inline-block h-3.5 w-px bg-white/30" aria-hidden="true" />

          <a
            href={`tel:${clinicData.rawPhone}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E5F2FC] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span>{clinicData.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopContactBar;
