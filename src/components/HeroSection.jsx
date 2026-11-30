import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { clinicData } from '../data/clinic';

const slides = [
  {
    id: 'ent-care',
    eyebrow: 'SPECIALIZED ENT CARE',
    heading: 'Advanced Ear, Nose & Throat Care',
    description:
      'Specialized ENT consultations, diagnostic evaluations and personalized treatment for ear, nose and throat conditions in Kota.',
    primaryBtn: { label: 'Book Appointment', to: '/appointment', icon: Calendar },
    secondaryBtn: { label: 'Call Now', href: `tel:${clinicData.rawPhone}`, icon: Phone },
    image: '/images/clinic/examination_room.webp',
    alt: 'Modern ENT examination suite at Gautam ENT Clinic Kota',
  },
  {
    id: 'ear-care',
    eyebrow: 'EAR & HEARING CARE',
    heading: 'Better Hearing. Better Living.',
    description:
      'Professional evaluation and treatment for ear infections, hearing problems, tinnitus and other ear-related conditions.',
    primaryBtn: { label: 'Book Appointment', to: '/appointment', icon: Calendar },
    secondaryBtn: { label: 'Explore Treatments', to: '/services?category=Ear', icon: ArrowRight },
    image: '/images/ai-services/hearing-audiometry.webp',
    alt: 'Ear and hearing audiometry evaluation',
  },
  {
    id: 'nose-sinus',
    eyebrow: 'NOSE & SINUS CARE',
    heading: 'Breathe Better. Live Better.',
    description:
      'Specialized evaluation for sinus problems, nasal allergies, nasal blockage and breathing difficulties.',
    primaryBtn: { label: 'Book Appointment', to: '/appointment', icon: Calendar },
    secondaryBtn: { label: 'Explore Treatments', to: '/services?category=Nose', icon: ArrowRight },
    image: '/images/ai-services/sinus-care.webp',
    alt: 'Nasal and sinus care consultation',
  },
  {
    id: 'throat-care',
    eyebrow: 'SPECIALIZED THROAT CARE',
    heading: 'Expert Care for Your Throat & Voice',
    description:
      'Professional consultation for throat infections, tonsil problems, swallowing difficulties and voice-related concerns.',
    primaryBtn: { label: 'Book Appointment', to: '/appointment', icon: Calendar },
    secondaryBtn: { label: 'Call Now', href: `tel:${clinicData.rawPhone}`, icon: Phone },
    image: '/images/ai-services/throat-care.webp',
    alt: 'Throat and voice specialist consultation',
  },
];

export const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = slides[currentIndex];
  const PrimaryIcon = activeSlide.primaryBtn.icon;
  const SecondaryIcon = activeSlide.secondaryBtn.icon;

  return (
    <section
      className="relative w-full h-[460px] sm:h-[500px] lg:h-[560px] overflow-hidden bg-[#F2F6FA] border-b border-[#DCE5EE]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Gautam ENT Clinic Featured Services"
    >
      {/* Background Slides (Full-Width) */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
          aria-hidden={idx !== currentIndex}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover object-right md:object-center"
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
          />
          {/* Light Blue / White Readability Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(242,246,250,0.90) 45%, rgba(229,242,252,0.55) 72%, rgba(17,114,189,0.12) 100%)',
            }}
          />
        </div>
      ))}

      {/* Foreground Content Container */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#E5F2FC] border border-[#1172BD]/20 text-[#1172BD] text-[12px] sm:text-[13px] font-bold tracking-wider uppercase">
            <span>{activeSlide.eyebrow}</span>
          </div>

          <h1 className="text-hero-title text-[#1172BD] tracking-tight">
            {activeSlide.heading}
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#526174] leading-relaxed max-w-xl font-normal">
            {activeSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={activeSlide.primaryBtn.to}
              className="inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] shadow-red-btn transition-colors"
            >
              <PrimaryIcon className="w-4 h-4" aria-hidden="true" />
              <span>{activeSlide.primaryBtn.label}</span>
            </Link>

            {activeSlide.secondaryBtn.href ? (
              <a
                href={activeSlide.secondaryBtn.href}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border-2 border-[#1172BD] font-semibold text-[14px] sm:text-[15px] px-6 py-3 rounded-[8px] transition-colors"
              >
                <SecondaryIcon className="w-4 h-4" aria-hidden="true" />
                <span>{activeSlide.secondaryBtn.label}</span>
              </a>
            ) : (
              <Link
                to={activeSlide.secondaryBtn.to}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border-2 border-[#1172BD] font-semibold text-[14px] sm:text-[15px] px-6 py-3 rounded-[8px] transition-colors"
              >
                <span>{activeSlide.secondaryBtn.label}</span>
                <SecondaryIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Previous & Next Slider Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1172BD] text-[#172435] hover:text-white border border-[#DCE5EE] shadow-hospital items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1172BD] text-[#172435] hover:text-white border border-[#DCE5EE] shadow-hospital items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
            aria-current={idx === currentIndex ? 'true' : 'false'}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? 'w-8 bg-[#1172BD]'
                : 'w-2.5 bg-[#1172BD]/35 hover:bg-[#1172BD]/65'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
