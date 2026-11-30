import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { clinicData, getWhatsAppUrl } from '../data/clinic';

export const BottomMobileActionBar = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#DCE5EE] shadow-hospital-lg px-2 py-2 grid grid-cols-3 gap-2">
      <a
        href={`tel:${clinicData.rawPhone}`}
        className="flex items-center justify-center gap-1.5 bg-[#1172BD] text-white font-semibold text-[12px] py-2.5 rounded-[8px]"
      >
        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Call Now</span>
      </a>

      <Link
        to="/appointment"
        className="flex items-center justify-center gap-1.5 bg-[#ED1421] text-white font-semibold text-[12px] py-2.5 rounded-[8px]"
      >
        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Book</span>
      </Link>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white font-semibold text-[12px] py-2.5 rounded-[8px]"
      >
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};

export default BottomMobileActionBar;
