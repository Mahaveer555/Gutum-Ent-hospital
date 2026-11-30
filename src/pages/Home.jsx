import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Compass,
  HeartPulse,
  MapPin,
  ShieldCheck,
  CalendarCheck,
  Ear,
  Wind,
  Activity,
  Clock,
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

export const Home = () => {
  const doctor = doctorsData[0];
  const featuredTreatments = servicesData.filter((s) => s.featured).slice(0, 6);
  const featuredGallery = galleryData.slice(0, 6);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const activeLightboxItem = lightboxIndex !== null ? featuredGallery[lightboxIndex] : null;

  const specialityIcons = [
    { label: 'Ear Care', icon: Ear, color: 'text-[#F59E0B] bg-amber-50', to: '/services?category=Ear' },
    { label: 'Nose & Sinus', icon: Wind, color: 'text-[#38BDF8] bg-sky-50', to: '/services?category=Nose' },
    { label: 'Throat & Voice', icon: Activity, color: 'text-[#6366F1] bg-indigo-50', to: '/services?category=Throat' },
    { label: 'Audiometry', icon: Compass, color: 'text-[#EC4899] bg-pink-50', to: '/services/audiometry' },
    { label: 'Pediatric ENT', icon: HeartPulse, color: 'text-[#1172BD] bg-[#E5F2FC]', to: '/services/pediatric-ent' },
  ];

  const clinicHighlights = [
    { value: `${doctor.experienceYears}+`, label: 'Years Experience' },
    { value: `${servicesData.length}+`, label: 'ENT Treatments' },
    { value: `${clinicData.googleRating}★`, label: 'Google Rating' },
    { value: '5–8 PM', label: 'Mon–Sat OPD' },
  ];

  const specialities = [
    {
      title: 'Ear Care',
      icon: Ear,
      image: '/images/ai-services/ear-care.webp',
      description: 'Diagnostic evaluation and treatment for ear infections, hearing changes, and ear canal blockages.',
      items: ['Ear infection', 'Hearing loss', 'Audiometry', 'Ear wax removal', 'Tinnitus'],
      link: '/services?category=Ear',
    },
    {
      title: 'Nose Care',
      icon: Wind,
      image: '/images/ai-services/sinus-care.webp',
      description: 'Comprehensive nasal and sinus assessment for allergies, congestion, and breathing difficulties.',
      items: ['Sinusitis', 'Nasal allergies', 'Nasal blockage', 'Deviated nasal septum'],
      link: '/services?category=Nose',
    },
    {
      title: 'Throat Care',
      icon: Activity,
      image: '/images/ai-services/throat-care.webp',
      description: 'Clinical consultation for throat infections, tonsil inflammation, swallowing issues, and voice care.',
      items: ['Throat infections', 'Tonsillitis', 'Voice-related problems', 'Swallowing difficulties'],
      link: '/services?category=Throat',
    },
  ];

  const whyChooseUs = [
    {
      icon: Stethoscope,
      title: 'Specialized ENT Consultation',
      desc: 'Dedicated consultations by Dr. Pragyanand Gautam (MBBS, M.S. ENT) with 12+ years of clinical experience.',
    },
    {
      icon: Compass,
      title: 'Diagnostic Evaluation',
      desc: 'Equipped with a precision binocular ENT microscope and clinical inspection instruments for accurate diagnosis.',
    },
    {
      icon: HeartPulse,
      title: 'Personalized Treatment',
      desc: 'Clear medical explanations and evidence-based treatment plans tailored to each patient’s symptoms.',
    },
    {
      icon: MapPin,
      title: 'Convenient Kota Location',
      desc: 'Located at 58, Shrinathpuram-A, Kota, with easy access from Dadabari, Talwandi, and Mahaveer Nagar.',
    },
    {
      icon: ShieldCheck,
      title: 'Patient-Focused Care',
      desc: 'Clean, sanitized clinical environment with an in-house pharmacy counter for prescription convenience.',
    },
    {
      icon: CalendarCheck,
      title: 'Easy Appointment Booking',
      desc: 'Simple appointment requests via phone call, online form, or WhatsApp during clinic hours.',
    },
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

        {/* 1B. Kridha-Style Blue Gradient Highlights Strip */}
        <section className="bg-gradient-to-r from-[#1172BD] via-[#0C4C85] to-[#082447] py-10 md:py-12">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {clinicHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-[12px] py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-[28px] sm:text-[36px] font-extrabold text-[#FBBF24] leading-tight">
                    {item.value}
                  </div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-white mt-1.5">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 1C. Our Specialities Icon Strip (Matching Reference Screenshot) */}
        <section className="bg-white py-12 md:py-14 border-b border-[#DCE5EE]">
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
              <p className="text-[14px] sm:text-[15px] text-[#526174] mt-1.5 mb-8">
                Providing specialized ENT healthcare services with expert medical care.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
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
                      className="group flex flex-col items-center gap-3 p-4 rounded-[12px] hover:bg-[#F2F6FA] transition-all duration-300 hover:-translate-y-1"
                    >
                      <div
                        className={`w-14 h-14 rounded-[12px] ${spec.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <IconComp className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <span className="text-[15px] font-bold text-[#172435] group-hover:text-[#1172BD] transition-colors">
                        {spec.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. About Clinic Section */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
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
                <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  ABOUT GAUTAM ENT CLINIC
                </span>

                <h2 className="text-section-title text-[#172435]">
                  Specialized ENT Care in Kota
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
                    className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3 rounded-[8px] shadow-blue-btn transition-colors"
                  >
                    <span>Know More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Original Clinic Building Photo */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="lg:col-span-6 space-y-4"
              >
                <div className="rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital bg-[#F2F6FA]">
                  <img
                    src="/images/clinic/clinic_storefront_main.jpg"
                    alt="Gautam Ear Nose Throat Clinic building at 58, Shrinathpuram-A, Kota"
                    className="w-full aspect-[16/10] object-cover object-center"
                    loading="lazy"
                    width="640"
                    height="400"
                  />
                </div>
                <div className="bg-[#F2F6FA] border border-[#DCE5EE] rounded-[10px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
                  <div className="flex items-center gap-2 text-[#172435] font-semibold">
                    <MapPin className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>{clinicData.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#526174]">
                    <Clock className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>{clinicData.openingHoursNotice}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Comprehensive ENT Specialities Section */}
        <section className="bg-[#F2F6FA] section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Our Specialities"
              title="Comprehensive ENT Specialities"
              subtitle="Specialized care for your ear, nose and throat health."
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specialities.map((spec) => {
                const IconComp = spec.icon;
                return (
                  <div
                    key={spec.title}
                    className="group bg-white rounded-[12px] border border-[#DCE5EE] hover:border-[#1172BD] shadow-hospital overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5F2FC]">
                        <img
                          src={spec.image}
                          alt={`${spec.title} at Gautam ENT Clinic Kota`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          width="400"
                          height="250"
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center flex-shrink-0">
                            <IconComp className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-subheading text-[#172435] group-hover:text-[#1172BD] transition-colors">
                            {spec.title}
                          </h3>
                        </div>

                        <p className="text-[14px] text-[#526174] leading-relaxed">
                          {spec.description}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {spec.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-[13px] font-medium text-[#172435]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#1172BD] flex-shrink-0" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-3 border-t border-[#DCE5EE]">
                      <Link
                        to={spec.link}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1172BD] group-hover:underline"
                      >
                        <span>Explore Treatments</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Our Treatments Section */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  Treatments &amp; Diagnostics
                </span>
                <h2 className="text-section-title text-[#172435]">
                  Our ENT Treatments
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#526174]">
                  Focused clinical evaluations and treatments for ear, nose, and throat conditions in Kota.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1172BD] hover:text-[#0C4C85] whitespace-nowrap"
              >
                <span>View All Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTreatments.map((service, idx) => (
                <ServiceCard key={service.id} service={service} index={idx} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] sm:text-[15px] px-7 py-3 rounded-[8px] shadow-blue-btn transition-colors"
              >
                <span>View All Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Doctor Profile Section */}
        <section className="bg-[#E5F2FC]/55 section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <DoctorProfile doctor={doctor} />
          </div>
        </section>

        {/* 6. Why Choose Gautam ENT Clinic */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Patient-Centered Care"
              title="Why Choose Gautam ENT Clinic"
              subtitle="Consistent clinical standards focused on accurate diagnosis, patient comfort, and clear communication."
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-2">
              {whyChooseUs.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-[10px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center flex-shrink-0 border border-[#1172BD]/15 group-hover:bg-[#1172BD] group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-[17px] font-semibold text-[#172435]">
                        {item.title}
                      </h3>
                      <p className="text-[14px] text-[#526174] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Clinic Gallery Section */}
        <section className="bg-[#F2F6FA] section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  Clinic Tour
                </span>
                <h2 className="text-section-title text-[#172435]">
                  Clinic Facilities &amp; Gallery
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#526174]">
                  Explore our examination suite, diagnostic microscope, and consultation spaces in Kota.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border border-[#1172BD] font-semibold text-[14px] px-5 py-2.5 rounded-[8px] transition-colors whitespace-nowrap"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
          </div>
        </section>

        {/* 8. Verified Patient Reviews Section */}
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

        {/* 9. Appointment Call-to-Action Section */}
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
                className="inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] shadow-red-btn transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={`tel:${clinicData.rawPhone}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello Gautam ENT Clinic, I would like to schedule a consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[8px] transition-colors"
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
