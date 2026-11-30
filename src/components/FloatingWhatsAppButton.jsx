import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { clinicData, getWhatsAppUrl } from '../data/clinic';

export const FloatingWhatsAppButton = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="hidden md:flex fixed right-5 bottom-6 z-40 flex-col items-center gap-3">
      {/* Blue Call Button */}
      <a
        href={`tel:${clinicData.rawPhone}`}
        aria-label={`Call ${clinicData.phone}`}
        title={`Call ${clinicData.phone}`}
        className="w-[52px] h-[52px] rounded-full bg-[#1172BD] hover:bg-[#0C4C85] text-white shadow-blue-btn flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Green WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="w-[52px] h-[52px] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-hospital-lg flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Orange-Red Back to Top Button (Matching Reference) */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#F97316] to-[#ED1421] hover:from-[#EA580C] hover:to-[#C90E19] text-white shadow-red-btn flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default FloatingWhatsAppButton;
