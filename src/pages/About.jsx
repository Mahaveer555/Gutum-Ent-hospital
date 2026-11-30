import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Phone,
  MessageCircle,
  CheckCircle2,
  Calendar,
  Navigation,
  Clock,
  MapPin,
  Stethoscope,
  HeartPulse,
  Compass,
  AlertTriangle,
} from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { SectionHeading } from '../components/SectionHeading';
import { Breadcrumb } from '../components/Breadcrumb';
import { GoogleMap } from '../components/GoogleMap';
import { clinicData, getWhatsAppUrl } from '../data/clinic';
import { doctorsData } from '../data/doctors';

export const About = () => {
  const doctor = doctorsData[0];

  const philosophyCards = [
    {
      title: 'Clear Consultation',
      desc: 'Providing straightforward medical explanations of ear, nose, and throat symptoms without confusing jargon.',
      icon: MessageCircle,
    },
    {
      title: 'Careful Evaluation',
      desc: 'Thorough physical otoscopy, rhinoscopy, and throat evaluation designed for accurate diagnostic assessment.',
      icon: Compass,
    },
    {
      title: 'Diagnostic Support',
      desc: 'Utilizing precision binocular ENT microscopes and digital inspection equipment for clear clinical insight.',
      icon: Stethoscope,
    },
    {
      title: 'Patient Comfort',
      desc: 'Maintaining a clean, calm, and reassuring environment for adult and pediatric consultations alike.',
      icon: HeartPulse,
    },
  ];

  const facilitiesCards = [
    {
      id: 'fac-1',
      title: 'ENT Examination Suite',
      desc: 'Specialized examination chair with focused clinical light sources for detailed evaluation.',
      src: '/images/clinic/examination_room.webp',
    },
    {
      id: 'fac-2',
      title: 'Binocular ENT Microscope',
      desc: 'High-magnification microscope for precise eardrum and nasal cavity inspection.',
      src: '/images/clinic/ent_microscope.webp',
    },
    {
      id: 'fac-3',
      title: 'In-Clinic Pharmacy Counter',
      desc: 'On-site Vansh Medical counter providing convenient prescription medicine availability.',
      src: '/images/clinic/medicine_availability.webp',
    },
    {
      id: 'fac-4',
      title: 'Consultation Room',
      desc: 'Dr. Pragyanand Gautam’s consultation chamber and patient discussion space.',
      src: '/images/clinic/clinic_interior_achievements.webp',
    },
  ];

  return (
    <>
      <SEOHead
        title="About Us | Gautam ENT Clinic | ENT Specialist in Kota"
        description="Learn about Gautam ENT Clinic in Shrinathpuram-A, Kota. Led by Dr. Pragyanand Gautam (MBBS, M.S. ENT), providing compassionate, evidence-based ENT care."
        keywords="ENT Clinic in Kota, About Gautam ENT Clinic, Dr Pragyanand Gautam, ENT Specialist in Shrinathpuram Kota"
        canonical="https://gautamentclinic.com/about"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'About Us', url: 'https://gautamentclinic.com/about' },
        ]}
      />

      <div className="bg-[#F2F6FA] text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="About Us" />
            <h1 className="text-section-title text-[#172435]">
              About Gautam ENT Clinic
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Dedicated Ear, Nose, and Throat consultations in Shrinathpuram-A, Kota, built around accurate evaluation and patient-centered care.
            </p>
          </div>
        </section>

        {/* Clinic Story (Two-Column Layout) */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital bg-[#F2F6FA]">
                  <img
                    src="/images/clinic/clinic_storefront_main.jpg"
                    alt="Gautam ENT Clinic storefront at 58, Shrinathpuram-A, Kota"
                    className="w-full aspect-[4/3] object-cover"
                    loading="eager"
                    width="520"
                    height="390"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  Our Clinic &amp; Mission
                </span>
                <h2 className="text-section-title text-[#172435]">
                  Dedicated ENT Consultations in Kota
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#526174] leading-relaxed">
                  Gautam Ear Nose Throat Clinic provides reliable, patient-centered ENT consultations in Kota, Rajasthan. Located at {clinicData.address}, the clinic offers specialized checkups for earaches, hearing changes, sinus congestion, allergies, throat infections, and voice concerns.
                </p>
                <p className="text-[15px] sm:text-[16px] text-[#526174] leading-relaxed">
                  Our approach emphasizes detailed patient history, thorough physical examination, and objective diagnostic guidance using modern clinical instruments in a clean and organized environment.
                </p>

                <div className="bg-[#F2F6FA] p-4 rounded-[10px] border border-[#DCE5EE] flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#1172BD] flex-shrink-0 mt-0.5" />
                  <div className="text-[13px] text-[#526174]">
                    <strong className="block text-[#172435] mb-0.5">Ethical Medical Practice</strong>
                    We maintain transparency in medical advice, ensuring every patient receives objective assessment without unnecessary procedures.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Patient Care Approach */}
        <section className="bg-[#F2F6FA] section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Care Principles"
              title="Our Clinical Approach"
              subtitle="Four core pillars guiding every consultation and patient interaction."
              centered
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {philosophyCards.map((card) => {
                const IconComp = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-[10px] p-6 border border-[#DCE5EE] shadow-hospital space-y-3"
                  >
                    <div className="w-11 h-11 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-[17px] font-semibold text-[#172435]">{card.title}</h3>
                    <p className="text-[14px] text-[#526174] leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clinic Facilities */}
        <section className="bg-white section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Infrastructure"
              title="Clinic Facilities"
              subtitle="Actual clinical equipment and spaces available at Gautam ENT Clinic Kota."
              centered
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {facilitiesCards.map((fac) => (
                <div
                  key={fac.id}
                  className="bg-white rounded-[10px] overflow-hidden border border-[#DCE5EE] shadow-hospital group"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F6FA]">
                    <img
                      src={fac.src}
                      alt={fac.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-semibold text-[15px] text-[#172435]">{fac.title}</h3>
                    <p className="text-[13px] text-[#526174] leading-relaxed">{fac.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Doctor Introduction */}
        <section className="bg-[#E5F2FC]/55 section-pad border-b border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[14px] p-6 sm:p-10 border border-[#DCE5EE] shadow-hospital grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[300px] aspect-[4/5] rounded-[12px] overflow-hidden border border-[#DCE5EE] bg-[#E5F2FC]">
                  <img
                    src={doctor.image}
                    alt={`${doctor.name} (${doctor.qualification})`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
                  ENT Specialist
                </span>
                <h2 className="text-section-title text-[#172435]">
                  {doctor.name} — {doctor.qualification}
                </h2>
                <p className="text-[15px] text-[#526174] leading-relaxed">{doctor.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {doctor.areasOfConsultation.map((area) => (
                    <div key={area} className="flex items-center gap-2 text-[14px] text-[#172435]">
                      <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-3">
                  <Link
                    to="/appointment"
                    className="inline-flex items-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] shadow-red-btn transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
                  </Link>
                  <a
                    href={getWhatsAppUrl('Hello, I would like to book a consultation with Dr. Pragyanand Gautam.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit Clinic & Map */}
        <section className="bg-white section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="text-section-title text-[#172435]">Visit Gautam ENT Clinic</h2>
                <div className="space-y-3 text-[14px]">
                  <div className="p-4 rounded-[10px] bg-[#F2F6FA] border border-[#DCE5EE] flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1172BD] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#172435]">Address</strong>
                      <span className="text-[#526174]">{clinicData.address}</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-[10px] bg-[#F2F6FA] border border-[#DCE5EE] flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1172BD] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#172435]">Phone</strong>
                      <a href={`tel:${clinicData.rawPhone}`} className="text-[#1172BD] font-semibold hover:underline">
                        {clinicData.phone}
                      </a>
                    </div>
                  </div>
                  <div className="p-4 rounded-[10px] bg-[#F2F6FA] border border-[#DCE5EE] flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1172BD] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#172435]">Consultation Timings</strong>
                      <span className="text-[#526174]">{clinicData.openingHoursNotice}</span>
                    </div>
                  </div>
                </div>
                <a
                  href={clinicData.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-5 py-3 rounded-[8px] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Google Directions</span>
                </a>
              </div>

              <div className="lg:col-span-7 min-h-[320px] rounded-[12px] overflow-hidden border border-[#DCE5EE]">
                <GoogleMap height="100%" />
              </div>
            </div>

            {/* Subtle Medical Disclaimer */}
            <div className="bg-[#FEF2F2] border border-[#ED1421]/25 rounded-[10px] p-4 flex items-start gap-3 text-[13px] text-[#526174]">
              <AlertTriangle className="w-5 h-5 text-[#ED1421] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#172435]">Emergency Medical Notice:</strong> {clinicData.emergencyWarning}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
