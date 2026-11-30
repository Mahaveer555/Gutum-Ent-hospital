import React from 'react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionHeading } from '../components/SectionHeading';
import { DoctorCard } from '../components/DoctorCard';
import { doctorsData } from '../data/doctors';

export const Doctors = () => {
  const doctor = doctorsData[0];

  const protocolSteps = [
    {
      num: '01',
      title: 'Detailed History Taking',
      desc: 'Listening to symptom onset, progression, prior treatments, and patient concerns in detail.',
    },
    {
      num: '02',
      title: 'Otoscopic & Clinical Inspection',
      desc: 'Direct examination using sanitized instruments for accurate ear canal, tympanic membrane, and throat assessment.',
    },
    {
      num: '03',
      title: 'Clear Patient Guidance',
      desc: 'Providing plain-language advice regarding condition severity, diagnostic testing, and health management.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Dr. Pragyanand Gautam (MBBS, M.S. ENT) | ENT Specialist in Kota"
        description="Consult Dr. Pragyanand Gautam (MBBS, M.S. ENT), ENT Specialist in Kota with 12+ years of clinical experience at Gautam ENT Clinic, Shrinathpuram-A."
        keywords="Dr Pragyanand Gautam, ENT Specialist in Kota, ENT Doctor in Kota, Ear Nose Throat Doctor Kota"
        canonical="https://gautamentclinic.com/doctors"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Doctor', url: 'https://gautamentclinic.com/doctors' },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Doctor Profile" />
            <h1 className="text-section-title text-[#172435]">
              Meet Your ENT Specialist
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Dr. Pragyanand Gautam (MBBS, M.S. ENT) — 12+ years of dedicated clinical expertise providing ear, nose, and throat care in Kota.
            </p>
          </div>
        </section>

        {/* Doctor Card */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <DoctorCard doctor={doctor} />
          </div>
        </section>

        {/* Consultation Protocol */}
        <section className="bg-white section-pad border-t border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Clinical Standards"
              title="Our Consultation Protocol"
              subtitle="What patients can expect during a clinical examination at Gautam ENT Clinic."
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {protocolSteps.map((step) => (
                <div
                  key={step.num}
                  className="bg-[#F2F6FA] rounded-[10px] p-6 border border-[#DCE5EE] space-y-3"
                >
                  <div className="w-10 h-10 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center font-bold text-[14px]">
                    {step.num}
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#172435]">{step.title}</h3>
                  <p className="text-[14px] text-[#526174] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Doctors;
