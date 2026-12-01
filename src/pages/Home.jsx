import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  HeartPulse,
  Ear,
  Wind,
  Activity,
} from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { DoctorProfile } from '../components/DoctorProfile';
import { GalleryCard } from '../components/GalleryCard';
import { ReviewCard } from '../components/ReviewCard';
import { Lightbox } from '../components/Lightbox';
import { clinicData, getWhatsAppUrl } from '../data/clinic';
import { servicesData } from '../data/services';
import { doctorsData } from '../data/doctors';
import { faqsData } from '../data/faqs';
import { galleryData } from '../data/gallery';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const AnimatedStatValue = ({ target, decimals = 0, suffix = '', fallbackText }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(fallbackText || `${decimals ? (0).toFixed(decimals) : 0}${suffix}`);

  useEffect(() => {
    if (!isInView || typeof target !== 'number') return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, decimals, suffix]);

  return <span ref={ref}>{display}</span>;
};

export const Home = () => {
  const doctor = doctorsData[0];
  const featuredTreatments = servicesData.slice(0, 8);
  const featuredGallery = galleryData.slice(0, 6);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const activeLightboxItem = lightboxIndex !== null ? featuredGallery[lightboxIndex] : null;

  const clinicHighlights = [
    { target: doctor.experienceYears, decimals: 0, suffix: '+', label: 'Years Experience' },
    { target: servicesData.length, decimals: 0, suffix: '+', label: 'ENT Treatments' },
    { target: clinicData.googleRating, decimals: 1, suffix: '★', label: 'Google Rating' },
    { fallbackText: '5–8 PM', label: 'Mon–Sat OPD' },
  ];

  const specialityIcons = [
    {
      label: 'Ear Care',
      desc: 'Evaluation for ear infections, wax removal, tinnitus & pain.',
      icon: Ear,
      color: 'text-[#F59E0B]',
      to: '/services?category=Ear',
    },
    {
      label: 'Nose & Sinus',
      desc: 'Treatment for sinusitis, nasal allergies & breathing blockage.',
      icon: Wind,
      color: 'text-[#38BDF8]',
      to: '/services?category=Nose',
    },
    {
      label: 'Throat & Voice',
      desc: 'Consultation for tonsillitis, sore throat & voice disorders.',
      icon: Activity,
      color: 'text-[#6366F1]',
      to: '/services?category=Throat',
    },
    {
      label: 'Audiometry',
      desc: 'Hearing sensitivity assessment & auditory function checkup.',
      icon: Compass,
      color: 'text-[#EC4899]',
      to: '/services/audiometry',
    },
    {
      label: 'Pediatric ENT',
      desc: 'Gentle, child-friendly care for ear, tonsil & sinus issues.',
      icon: HeartPulse,
      color: 'text-[#1172BD]',
      to: '/services/pediatric-ent',
    },
  ];

  const trustPoints = [
    'Specialized ENT Consultation',
    'Binocular Microscope Setup',
    'Diagnostic Evaluation',
    'Personalized Treatment',
    'Convenient Kota Location',
    'In-House Pharmacy Counter',
  ];

  return (
    <>
      <SEOHead
        title="Gautam ENT Clinic | ENT Specialist & Doctor in Kota, Rajasthan"
        description="Consult Dr. Pragyanand Gautam (MBBS, M.S. ENT) at Gautam ENT Clinic in Shrinathpuram-A, Kota. Specialized care for ear infections, hearing loss, audiometry, sinusitis, and throat disorders. Call +91 70145 61171."
        keywords="ENT Doctor in Kota, ENT Specialist in Kota, ENT Clinic in Kota, Ear Doctor in Kota, Nose Specialist in Kota, Throat Specialist in Kota, Sinus Treatment in Kota, Ear Infection Treatment in Kota, Audiometry Test in Kota, Hearing Loss Treatment in Kota, ENT Clinic in Shrinathpuram Kota"
        canonical="https://gautamentclinic.com/"
        faqItems={faqsData}
        breadcrumbs={[{ name: 'Home', url: 'https://gautamentclinic.com/' }]}
      />

      <div className="bg-[#F2F6FA] text-[#172435]">
        {/* 1. Full-Width Medical Hero Slider */}
        <HeroSection />

        {/* 2. About Clinic Section (Matching Screenshot 2) */}
        <section className="bg-white section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="lg:col-span-6 space-y-5"
              >
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  ABOUT GAUTAM ENT CLINIC
                </span>

                <h2 className="text-section-title text-[#172435]">
                  Specialized ENT Care <br />
                  <span className="text-[#ED1421]">in Kota, Rajasthan</span>
                </h2>

                <p className="text-[15px] sm:text-[16px] text-[#526174] leading-relaxed">
                  Gautam Ear Nose Throat Clinic in Shrinathpuram-A, Kota provides dedicated medical consultations and diagnostic evaluations for ear, nose, throat, sinus, and voice concerns. Led by Dr. Pragyanand Gautam (MBBS, M.S. ENT), the clinic combines careful clinical examination with modern ENT diagnostic instruments.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#172435]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>Binocular ENT Microscope</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#172435]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>Adult &amp; Pediatric ENT Care</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#172435]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>In-House Pharmacy Counter</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#172435]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>Evening OPD (Mon–Sat)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] shadow-blue-btn transition-all hover:-translate-y-0.5"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Original Clinic Building Photo */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="lg:col-span-6"
              >
                <div className="rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital-lg bg-[#F2F6FA]">
                  <img
                    src="/images/clinic/clinic_storefront_main.jpg"
                    alt="Gautam Ear Nose Throat Clinic building at 58, Shrinathpuram-A, Kota"
                    className="w-full aspect-[16/10] object-cover object-center"
                    loading="lazy"
                    width="640"
                    height="400"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Blue-to-Navy 4-Card Highlights Strip (Animated Count-Up + Hover Lift) */}
        <section className="bg-gradient-to-r from-[#1172BD] via-[#0C4C85] to-[#082447] py-10 md:py-12">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {clinicHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 22, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                  className="bg-white/10 hover:bg-white/20 border border-white/15 hover:border-[#FBBF24]/50 rounded-[12px] py-6 px-4 text-center shadow-sm hover:shadow-lg transition-colors duration-300 cursor-default"
                >
                  <div className="text-[28px] sm:text-[36px] font-extrabold text-[#FBBF24] leading-tight">
                    <AnimatedStatValue
                      target={item.target}
                      decimals={item.decimals}
                      suffix={item.suffix}
                      fallbackText={item.fallbackText}
                    />
                  </div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-white mt-1.5">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Our Specialities Icon Strip (Matching Screenshot 3) */}
        <section className="bg-white py-14 md:py-16 border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="text-section-title text-[#1172BD]">
                Our Specialities
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#526174] mt-1.5 mb-10">
                Providing specialized healthcare services with expert ENT medical care.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {specialityIcons.map((spec, idx) => {
                const IconComp = spec.icon;
                return (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                  >
                    <Link
                      to={spec.to}
                      className="group flex flex-col items-center text-center gap-2.5 p-3 rounded-[12px] hover:bg-[#F2F6FA] transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className={`w-12 h-12 flex items-center justify-center ${spec.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp className="w-8 h-8" aria-hidden="true" />
                      </div>
                      <h3 className="text-[16px] font-bold text-[#172435] group-hover:text-[#1172BD] transition-colors">
                        {spec.label}
                      </h3>
                      <p className="text-[12px] sm:text-[13px] text-[#526174] leading-relaxed">
                        {spec.desc}
                      </p>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Our Services Section — 4-Column Cards (Matching Screenshot 4) */}
        <section className="bg-[#F2F6FA] section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#ED1421]/10 text-[#ED1421] text-[12px] font-bold uppercase tracking-wider">
                OUR SERVICES
              </span>
              <h2 className="text-section-title text-[#172435]">
                Advanced ENT Treatments &amp; <br />
                <span className="text-[#1172BD]">Diagnostic Care</span>
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#526174]">
                Focused clinical evaluations and treatments for ear, nose, and throat conditions in Kota.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTreatments.map((service, idx) => (
                <ServiceCard key={service.id} service={service} index={idx} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-7 py-3 rounded-[8px] shadow-blue-btn transition-all hover:-translate-y-0.5"
              >
                <span>View All Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Doctor Profile Section */}
        <section className="bg-[#E5F2FC]/55 section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <DoctorProfile doctor={doctor} />
          </div>
        </section>

        {/* 7. Why Patients Trust Gautam ENT Clinic (Matching Screenshot 5) */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Clinic Examination Visual */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-6"
              >
                <div className="rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital bg-[#F2F6FA]">
                  <img
                    src="/images/clinic/examination_room.webp"
                    alt="ENT diagnostic examination suite at Gautam ENT Clinic Kota"
                    className="w-full aspect-[16/10] object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              {/* Right: Trust Points */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-6 space-y-5"
              >
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#ED1421]/10 text-[#ED1421] text-[12px] font-bold uppercase tracking-wider">
                  WHY CHOOSE US
                </span>
                <h2 className="text-section-title text-[#172435]">
                  Why Patients Trust <br />
                  <span className="text-[#1172BD]">Gautam ENT Clinic</span>
                </h2>
                <p className="text-[15px] text-[#526174] leading-relaxed">
                  Gautam ENT Clinic combines modern ENT diagnostic equipment, specialist clinical expertise, and compassionate care for patients across Kota.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {trustPoints.map((point) => (
                    <div key={point} className="flex items-center gap-2.5 text-[14px] font-medium text-[#172435]">
                      <CheckCircle2 className="w-4 h-4 text-[#F4B400] flex-shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/appointment"
                    className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] shadow-blue-btn transition-all hover:-translate-y-0.5"
                  >
                    <span>Book Appointment</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 8. Clinic Gallery Section (Matching Screenshot 5 Heading) */}
        <section className="bg-[#F2F6FA] section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                GALLERY
              </span>
              <h2 className="text-section-title text-[#172435]">
                Explore Our <span className="text-[#ED1421]">Modern Facilities</span>
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#526174]">
                Take a look inside our examination suite, binocular ENT microscope setup, and consultation spaces in Kota.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGallery.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <GalleryCard
                    item={item}
                    onClick={() => setLightboxIndex(idx)}
                  />
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border border-[#1172BD] font-semibold text-[14px] px-6 py-3 rounded-[8px] transition-colors"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Verified Patient Reviews Section */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Patient Feedback"
              title="Patient Reviews"
              subtitle="Authentic feedback from patients who visited Gautam ENT Clinic in Kota."
              centered
            />

            <ReviewCard />
          </div>
        </section>

        {/* 10. Appointment Call-to-Action Section */}
        <section className="bg-[#1172BD] text-white py-14 md:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="text-section-title text-white">
              Looking for Expert ENT Care in Kota?
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#E5F2FC] max-w-xl mx-auto">
              Schedule a consultation with Gautam ENT Clinic. Clinic hours: {clinicData.openingHoursNotice}.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/appointment"
                className="inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] shadow-red-btn transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={`tel:${clinicData.rawPhone}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello Gautam ENT Clinic, I would like to schedule a consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Gallery */}
      {activeLightboxItem && (
        <Lightbox
          image={activeLightboxItem.src}
          title={activeLightboxItem.title}
          caption={activeLightboxItem.caption}
          category={activeLightboxItem.category}
          currentIndex={lightboxIndex}
          totalCount={featuredGallery.length}
          onClose={() => setLightboxIndex(null)}
          onNext={
            lightboxIndex < featuredGallery.length - 1
              ? () => setLightboxIndex(lightboxIndex + 1)
              : null
          }
          onPrev={
            lightboxIndex > 0
              ? () => setLightboxIndex(lightboxIndex - 1)
              : null
          }
        />
      )}
    </>
  );
};

export default Home;
