import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Building2,
  Stethoscope,
  Layers,
  HeartPulse,
  Image as ImageIcon,
  PhoneCall,
  Calendar,
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  Clock,
  MapPin,
} from 'lucide-react';
import { clinicData, getWhatsAppUrl } from '../data/clinic';
import { servicesData } from '../data/services';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'specialities' | 'services' | null
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setMobileAccordion(null);
  }, [location.pathname, location.search]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const specialitiesLinks = [
    { name: 'Ear Care & Audiometry', path: '/services?category=Ear', desc: 'Infections, hearing loss, tinnitus & ear wax' },
    { name: 'Nose & Sinus Care', path: '/services?category=Nose', desc: 'Sinusitis, nasal allergies & septum care' },
    { name: 'Throat & Voice Care', path: '/services?category=Throat', desc: 'Tonsillitis, hoarseness & snoring evaluation' },
    { name: 'Pediatric & General ENT', path: '/services?category=Other', desc: 'Child-friendly ENT checkups & evaluations' },
  ];

  const featuredServices = servicesData.slice(0, 6);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 border-b border-[#DCE5EE] ${
        isScrolled ? 'shadow-hospital' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] lg:h-[84px] flex items-center justify-between gap-3">
        {/* Left: Original Logo + Clinic Name & Subtitle */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group focus:outline-none">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[10px] overflow-hidden border border-[#DCE5EE] bg-white flex items-center justify-center p-1 flex-shrink-0">
            <img
              src="/logo.png"
              alt="Gautam ENT Clinic Logo"
              className="w-full h-full object-contain"
              width="48"
              height="48"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-[16px] sm:text-[18px] text-[#172435] group-hover:text-[#1172BD] transition-colors">
              Gautam ENT Clinic
            </span>
            <span className="block text-[11px] sm:text-[12px] font-medium text-[#526174]">
              Ear, Nose &amp; Throat Specialist • Kota
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
              isActive('/')
                ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
            }`}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </Link>

          <Link
            to="/about"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
              isActive('/about')
                ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
            }`}
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            <span>About</span>
          </Link>

          <Link
            to="/doctors"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
              isActive('/doctors')
                ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
            }`}
          >
            <Stethoscope className="w-4 h-4" aria-hidden="true" />
            <span>Doctor</span>
          </Link>

          {/* Specialities Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('specialities')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'specialities'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'specialities' ? null : 'specialities')
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
                openDropdown === 'specialities'
                  ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                  : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
              }`}
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Specialities</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'specialities' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'specialities' && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white rounded-[12px] border border-[#DCE5EE] shadow-hospital-lg p-2 space-y-1">
                  {specialitiesLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block px-3.5 py-2.5 rounded-[8px] hover:bg-[#E5F2FC] transition-colors group"
                    >
                      <span className="block text-[14px] font-semibold text-[#172435] group-hover:text-[#1172BD]">
                        {item.name}
                      </span>
                      <span className="block text-[12px] text-[#526174] mt-0.5">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
                isActive('/services') || openDropdown === 'services'
                  ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                  : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
              }`}
            >
              <HeartPulse className="w-4 h-4" aria-hidden="true" />
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white rounded-[12px] border border-[#DCE5EE] shadow-hospital-lg p-2 space-y-0.5">
                  {featuredServices.map((srv) => (
                    <Link
                      key={srv.id}
                      to={`/services/${srv.id}`}
                      className="block px-3.5 py-2 rounded-[8px] text-[13px] font-medium text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD] transition-colors"
                    >
                      {srv.title}
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1 border-t border-[#DCE5EE]">
                    <Link
                      to="/services"
                      className="block px-3.5 py-2 rounded-[8px] text-[13px] font-semibold text-[#1172BD] hover:bg-[#E5F2FC] transition-colors"
                    >
                      View All ENT Treatments →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
              isActive('/gallery')
                ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
            }`}
          >
            <ImageIcon className="w-4 h-4" aria-hidden="true" />
            <span>Gallery</span>
          </Link>

          <Link
            to="/contact"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
              isActive('/contact')
                ? 'bg-[#E5F2FC] text-[#1172BD] font-semibold'
                : 'text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
            }`}
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Contact</span>
          </Link>
        </nav>

        {/* Right: Red Book Appointment CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/appointment"
            className="hidden sm:inline-flex items-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] px-4 lg:px-5 py-2.5 rounded-[8px] shadow-red-btn transition-colors whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="xl:hidden p-2.5 rounded-[8px] border border-[#DCE5EE] bg-[#F2F6FA] text-[#172435] hover:bg-[#E5F2FC] hover:text-[#1172BD] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#DCE5EE] max-h-[calc(100vh-120px)] overflow-y-auto shadow-hospital-lg">
          <div className="px-4 py-4 space-y-1">
            <Link
              to="/"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold ${
                isActive('/') ? 'bg-[#E5F2FC] text-[#1172BD]' : 'text-[#172435] hover:bg-[#F2F6FA]'
              }`}
            >
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link
              to="/about"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold ${
                isActive('/about') ? 'bg-[#E5F2FC] text-[#1172BD]' : 'text-[#172435] hover:bg-[#F2F6FA]'
              }`}
            >
              <Building2 className="w-4 h-4" /> About Clinic
            </Link>
            <Link
              to="/doctors"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold ${
                isActive('/doctors') ? 'bg-[#E5F2FC] text-[#1172BD]' : 'text-[#172435] hover:bg-[#F2F6FA]'
              }`}
            >
              <Stethoscope className="w-4 h-4" /> ENT Doctor
            </Link>

            {/* Mobile Specialities Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'specialities' ? null : 'specialities')
                }
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold text-[#172435] hover:bg-[#F2F6FA]"
              >
                <span className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4" /> Specialities
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'specialities' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'specialities' && (
                <div className="pl-9 pr-2 py-1 space-y-1">
                  {specialitiesLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block py-2 text-[13px] font-medium text-[#526174] hover:text-[#1172BD]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                }
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold text-[#172435] hover:bg-[#F2F6FA]"
              >
                <span className="flex items-center gap-2.5">
                  <HeartPulse className="w-4 h-4" /> Services
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'services' && (
                <div className="pl-9 pr-2 py-1 space-y-1">
                  {featuredServices.map((srv) => (
                    <Link
                      key={srv.id}
                      to={`/services/${srv.id}`}
                      className="block py-2 text-[13px] font-medium text-[#526174] hover:text-[#1172BD]"
                    >
                      {srv.title}
                    </Link>
                  ))}
                  <Link
                    to="/services"
                    className="block py-2 text-[13px] font-semibold text-[#1172BD]"
                  >
                    All ENT Treatments →
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/gallery"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold ${
                isActive('/gallery') ? 'bg-[#E5F2FC] text-[#1172BD]' : 'text-[#172435] hover:bg-[#F2F6FA]'
              }`}
            >
              <ImageIcon className="w-4 h-4" /> Gallery
            </Link>
            <Link
              to="/contact"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[14px] font-semibold ${
                isActive('/contact') ? 'bg-[#E5F2FC] text-[#1172BD]' : 'text-[#172435] hover:bg-[#F2F6FA]'
              }`}
            >
              <PhoneCall className="w-4 h-4" /> Contact
            </Link>

            <div className="pt-3 mt-2 border-t border-[#DCE5EE] space-y-2.5">
              <div className="bg-[#F2F6FA] p-3 rounded-[8px] border border-[#DCE5EE] text-[12px] text-[#526174] space-y-1">
                <div className="flex items-center gap-2 text-[#172435] font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#1172BD]" />
                  <span>{clinicData.openingHoursNotice}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#1172BD]" />
                  <span>{clinicData.address}</span>
                </div>
              </div>

              <Link
                to="/appointment"
                className="w-full flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] py-3 rounded-[8px]"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${clinicData.rawPhone}`}
                  className="flex items-center justify-center gap-1.5 bg-[#1172BD] text-white font-semibold text-[13px] py-2.5 rounded-[8px]"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white font-semibold text-[13px] py-2.5 rounded-[8px]"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
