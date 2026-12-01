import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Calendar, Phone, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { clinicData } from '../data/clinic';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    id: 'ent-care',
    eyebrow: 'SPECIALIZED ENT CARE',
    heading: 'Advanced Ear, Nose & Throat Care',
    description:
      'Specialized ENT consultations, diagnostic evaluations and personalized treatment for ear, nose and throat conditions in Kota.',
    primaryBtn: { label: 'Book Appointment', to: '/appointment', icon: Calendar },
    secondaryBtn: { label: 'Call Now', href: `tel:${clinicData.rawPhone}`, icon: Phone },
    image: '/images/ai-services/consultation-env.webp',
    alt: 'ENT consultation and examination environment at Gautam ENT Clinic Kota',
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
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden border-b border-[#DCE5EE]" aria-label="Featured ENT Services">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={900}
        autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        navigation={{ nextEl: '.hero-next', prevEl: '.hero-prev' }}
        pagination={{ el: '.hero-pagination', clickable: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full"
      >
        {slides.map((slide, idx) => {
          const PrimaryIcon = slide.primaryBtn.icon;
          const SecondaryIcon = slide.secondaryBtn.icon;
          const isActive = idx === activeIndex;

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative h-[460px] sm:h-[500px] lg:h-[65vh] min-h-[460px] max-h-[580px] w-full bg-[#F2F6FA]">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="absolute inset-0 h-full w-full object-cover object-right"
                />
                {/* Clean White-to-Transparent Readability Overlay (Matching Kridha) */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 38%, rgba(242,246,250,0.35) 65%, rgba(255,255,255,0) 100%)',
                  }}
                />

                {/* Foreground Animated Content */}
                <div className="relative z-10 h-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center">
                  <div
                    key={isActive ? `active-${idx}` : `idle-${idx}`}
                    className="max-w-xl space-y-4 sm:space-y-5 text-left"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                      transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#ED1421]/10 px-4 py-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-wider text-[#ED1421]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ED1421]" aria-hidden="true" />
                      <span>{slide.eyebrow}</span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
                      className="text-hero-title text-[#1172BD] leading-[1.14]"
                    >
                      {slide.heading}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 18 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                      transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
                      className="max-w-lg text-[15px] sm:text-[16px] lg:text-[17px] leading-relaxed text-[#334155]"
                    >
                      {slide.description}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                      transition={{ duration: 0.45, delay: 0.34, ease: 'easeOut' }}
                      className="flex flex-wrap items-center gap-3 pt-1"
                    >
                      <Link
                        to={slide.primaryBtn.to}
                        className="inline-flex items-center gap-2 rounded-[8px] bg-[#ED1421] hover:bg-[#C90E19] px-6 py-3 text-[14px] sm:text-[15px] font-semibold text-white shadow-red-btn transition-all hover:-translate-y-0.5"
                      >
                        <PrimaryIcon className="w-4 h-4" aria-hidden="true" />
                        <span>{slide.primaryBtn.label}</span>
                      </Link>

                      {slide.secondaryBtn.href ? (
                        <a
                          href={slide.secondaryBtn.href}
                          className="inline-flex items-center gap-2 rounded-[8px] bg-white hover:bg-[#E5F2FC] border border-[#1172BD] px-6 py-3 text-[14px] sm:text-[15px] font-semibold text-[#1172BD] transition-all hover:-translate-y-0.5"
                        >
                          <SecondaryIcon className="w-4 h-4" aria-hidden="true" />
                          <span>{slide.secondaryBtn.label}</span>
                        </a>
                      ) : (
                        <Link
                          to={slide.secondaryBtn.to}
                          className="inline-flex items-center gap-2 rounded-[8px] bg-white hover:bg-[#E5F2FC] border border-[#1172BD] px-6 py-3 text-[14px] sm:text-[15px] font-semibold text-[#1172BD] transition-all hover:-translate-y-0.5"
                        >
                          <span>{slide.secondaryBtn.label}</span>
                          <SecondaryIcon className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Subtle Prev / Next Navigation Buttons */}
      <button
        type="button"
        aria-label="Previous slide"
        className="hero-prev hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-[#1172BD] text-[#172435] hover:text-white border border-[#DCE5EE]/80 shadow-sm items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="hero-next hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-[#1172BD] text-[#172435] hover:text-white border border-[#DCE5EE]/80 shadow-sm items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="hero-pagination absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2" />
    </section>
  );
};

export default HeroSection;
