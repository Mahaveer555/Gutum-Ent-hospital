import React from 'react';
import { Expand } from 'lucide-react';

export const GalleryCard = ({ item, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full text-left bg-white rounded-[10px] border border-[#DCE5EE] hover:border-[#1172BD] shadow-hospital overflow-hidden transition-all duration-300 focus:outline-none"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F6FA]">
        <img
          src={item.src}
          alt={item.title || 'Gautam ENT Clinic Kota Photo'}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          width="400"
          height="300"
        />
        <div className="absolute inset-0 bg-[#0C4C85]/0 group-hover:bg-[#0C4C85]/25 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 rounded-full bg-white text-[#1172BD] flex items-center justify-center shadow-hospital">
            <Expand className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
      {(item.title || item.caption) && (
        <div className="p-3.5">
          {item.title && (
            <h3 className="text-[14px] font-semibold text-[#172435] group-hover:text-[#1172BD] transition-colors truncate">
              {item.title}
            </h3>
          )}
          {item.caption && (
            <p className="text-[12px] text-[#526174] mt-0.5 line-clamp-1">
              {item.caption}
            </p>
          )}
        </div>
      )}
    </button>
  );
};

export default GalleryCard;
