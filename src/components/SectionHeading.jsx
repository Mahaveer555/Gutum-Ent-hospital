import React from 'react';

export const SectionHeading = ({ badge, title, subtitle, centered = false }) => {
  return (
    <div className={`space-y-2.5 mb-8 md:mb-10 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      {badge && (
        <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
          {badge}
        </span>
      )}

      <h2 className="text-section-title text-[#172435]">
        {title}
      </h2>

      {subtitle && (
        <p className="text-[15px] sm:text-[16px] text-[#526174] leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
