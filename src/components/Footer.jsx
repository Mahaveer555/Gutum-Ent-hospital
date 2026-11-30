import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Navigation, AlertTriangle, ChevronRight, MessageCircle, Mail } from 'lucide-react';
import { clinicData, getWhatsAppUrl } from '../data/clinic';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Doctor', path: '/doctors' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const departments = [
    { name: 'Ear Care & Audiometry', path: '/services?category=Ear' },
    { name: 'Nose & Sinus Care', path: '/services?category=Nose' },
    { name: 'Throat & Voice Care', path: '/services?category=Throat' },
    { name: 'Ear Infection Treatment', path: '/services/ear-infection' },
    { name: 'Sinusitis Treatment', path: '/services/sinusitis' },
    { name: 'Pediatric ENT Care', path: '/services/pediatric-ent' },
  ];

  return (
    <footer className="bg-[#0C192B] text-white pt-14 pb-24 md:pb-8 border-t border-[#105C9F]/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Balanced Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Clinic Brand, Intro & Action Icons */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[8px] bg-white p-1 flex items-center justify-center flex-shrink-0">
                <img
                  src="/logo.png"
                  alt="Gautam ENT Clinic Logo"
                  className="w-full h-full object-contain"
                  width="44"
                  height="44"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-[17px] text-white">Gautam ENT Clinic</span>
                <span className="block text-[12px] text-[#E5F2FC]/80">Kota, Rajasthan</span>
              </div>
            </Link>
            <p className="text-[13px] text-slate-300 leading-relaxed">
              Gautam ENT Clinic is a specialized Ear, Nose, and Throat center in Shrinathpuram-A, Kota providing compassionate diagnostic and clinical care.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`tel:${clinicData.rawPhone}`}
                aria-label="Call Clinic"
                className="w-9 h-9 rounded-[6px] bg-white/5 hover:bg-[#1172BD] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Clinic"
                className="w-9 h-9 rounded-[6px] bg-white/5 hover:bg-[#25D366] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${clinicData.email}`}
                aria-label="Email Clinic"
                className="w-9 h-9 rounded-[6px] bg-white/5 hover:bg-[#ED1421] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={clinicData.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="w-9 h-9 rounded-[6px] bg-white/5 hover:bg-[#1172BD] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <Navigation className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-5 font-bold text-[18px] text-white relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-[#ED1421]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-slate-300 transition-all hover:text-white hover:translate-x-1"
                  >
                    <ChevronRight className="w-4 h-4 text-[#ED1421] group-hover:text-white transition-colors" aria-hidden="true" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Departments */}
          <div>
            <h3 className="mb-5 font-bold text-[18px] text-white relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-[#ED1421]">
              Treatments
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {departments.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-slate-300 transition-all hover:text-white hover:translate-x-1"
                  >
                    <ChevronRight className="w-4 h-4 text-[#ED1421] group-hover:text-white transition-colors" aria-hidden="true" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch (With Colored Square Icon Badges Matching Screenshot 6) */}
          <div className="space-y-3.5">
            <h3 className="mb-5 font-bold text-[18px] text-white relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-12 after:bg-[#ED1421]">
              Get In Touch
            </h3>
            <div className="flex items-start gap-3 text-[13px] text-slate-300">
              <span className="w-8 h-8 rounded-[6px] bg-[#1172BD]/20 text-[#38BDF8] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="pt-0.5">{clinicData.address}</span>
            </div>
            <div className="flex items-center gap-3 text-[13px] text-slate-300">
              <span className="w-8 h-8 rounded-[6px] bg-[#ED1421]/20 text-[#F87171] flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <a href={`tel:${clinicData.rawPhone}`} className="hover:text-white font-semibold">
                {clinicData.phone}
              </a>
            </div>
            <div className="flex items-center gap-3 text-[13px] text-slate-300">
              <span className="w-8 h-8 rounded-[6px] bg-[#F4B400]/20 text-[#FBBF24] flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <a href={`mailto:${clinicData.email}`} className="hover:text-white break-all">
                {clinicData.email}
              </a>
            </div>
            <div className="flex items-center gap-3 text-[13px] text-slate-300">
              <span className="w-8 h-8 rounded-[6px] bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>{clinicData.openingHoursNotice}</span>
            </div>
          </div>
        </div>

        {/* Subtle Emergency Medical Disclaimer */}
        <div className="py-4 border-b border-white/10 flex items-start gap-2.5 text-[12px] text-slate-400 leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-slate-200">Medical Disclaimer:</strong> {clinicData.emergencyWarning}
          </p>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-400">
          <p>
            © {currentYear} <strong className="text-white">Gautam ENT Clinic</strong>. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://digiteeworld.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#38BDF8] font-semibold"
              >
                DIGITEE WORLD
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
