import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const Breadcrumb = ({ current, parent }) => {
  return (
    <nav className="flex items-center flex-wrap gap-1.5 text-[13px] font-medium text-[#526174]" aria-label="Breadcrumb">
      <Link to="/" className="hover:text-[#1172BD] transition-colors">
        Home
      </Link>
      {parent && (
        <>
          <ChevronRight className="w-3.5 h-3.5 text-[#526174]/70" aria-hidden="true" />
          <Link to={parent.to} className="hover:text-[#1172BD] transition-colors">
            {parent.label}
          </Link>
        </>
      )}
      <ChevronRight className="w-3.5 h-3.5 text-[#526174]/70" aria-hidden="true" />
      <span className="text-[#1172BD] font-semibold">{current}</span>
    </nav>
  );
};

export default Breadcrumb;
