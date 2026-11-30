import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { clinicData } from '../data/clinic';

export const PrivacyPolicy = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Gautam ENT Clinic Kota"
        description="Privacy policy and data protection guidance for Gautam ENT Clinic in Kota, Rajasthan."
        canonical="https://gautamentclinic.com/privacy"
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Privacy Policy" />
            <h1 className="text-section-title text-[#172435]">
              Patient Privacy Policy &amp; Data Protection
            </h1>
            <p className="text-[14px] text-[#526174]">
              Gautam ENT Clinic • {clinicData.address}
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[12px] p-6 sm:p-10 shadow-hospital border border-[#DCE5EE] space-y-6 text-[14px] sm:text-[15px] text-[#526174] leading-relaxed">
              <div className="flex items-center gap-2 font-semibold text-[16px] text-[#172435] border-b border-[#DCE5EE] pb-3">
                <ShieldCheck className="w-5 h-5 text-[#1172BD]" />
                <span>Our Patient Privacy Commitment</span>
              </div>

              <p>
                At <strong className="text-[#172435]">Gautam ENT Clinic</strong>, we treat patient privacy and data protection with confidentiality. This privacy notice outlines how information submitted through our website appointment request form and contact form is handled.
              </p>

              <h2 className="text-[18px] font-bold text-[#172435] pt-2">1. Information We Collect</h2>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>Patient full name</li>
                <li>Phone number (for appointment slot confirmation)</li>
                <li>Email address (optional)</li>
                <li>Selected ENT department/concern and preferred appointment date/time</li>
                <li>Optional brief description of symptoms provided voluntarily</li>
              </ul>

              <h2 className="text-[18px] font-bold text-[#172435] pt-2">2. How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>Contact you via telephone or WhatsApp to confirm appointment slot availability.</li>
                <li>Respond to general inquiries submitted via the contact form.</li>
              </ul>
              <p>
                We <strong className="text-[#172435]">never sell, rent, or trade</strong> your personal information or contact number to third-party marketing companies.
              </p>

              <h2 className="text-[18px] font-bold text-[#172435] pt-2">3. Medical Records Confidentiality</h2>
              <p>
                Detailed medical diagnosis and physical examination records remain strictly private within clinical records and are handled in compliance with applicable Indian medical ethics guidelines.
              </p>

              <h2 className="text-[18px] font-bold text-[#172435] pt-2">4. Contact Us</h2>
              <div className="bg-[#F2F6FA] p-4 rounded-[8px] border border-[#DCE5EE] text-[13px] space-y-1 text-[#172435]">
                <p className="font-semibold">{clinicData.name}</p>
                <p>{clinicData.address}</p>
                <p>Phone: {clinicData.phone}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicy;
