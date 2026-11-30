import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { clinicData } from '../data/clinic';

export const TopContactBar = () => {
  return (
    <div className="bg-[#105C9F] text-white text-[12px] sm:text-[13px] font-medium">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[44px] py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {/* Left: Clinic Address (Clickable Google Maps) */}
        <a
          href={clinicData.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 tracking-wide opacity-95 hover:opacity-100 transition-opacity truncate max-w-full"
          title="View Clinic Location on Google Maps"
        >
          <MapPin className="w-4 h-4 flex-shrink-0 text-[#FFD34D]" aria-hidden="true" />
          <span className="truncate">{clinicData.address}</span>
        </a>

        {/* Right: Timings & Clickable Phone */}
        <div className="flex items-center gap-4 sm:gap-5 ml-auto">
          <div className="hidden sm:inline-flex items-center gap-1.5 text-white/95">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-[#FFD34D]" aria-hidden="true" />
            <span>{clinicData.openingHoursNotice}</span>
          </div>

          <a
            href={`tel:${clinicData.rawPhone}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFD34D] transition-colors sm:border-l sm:border-white/20 sm:pl-5 whitespace-nowrap"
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
