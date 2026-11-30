import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Clock,
  FileText,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { AppointmentForm } from '../components/AppointmentForm';
import { clinicData } from '../data/clinic';

export const Appointment = () => {
  const location = useLocation();
  const prefilled = location.state?.prefilled || null;

  return (
    <>
      <SEOHead
        title="Book Appointment | Gautam ENT Clinic Kota"
        description="Request a consultation appointment with Dr. Pragyanand Gautam (MBBS, M.S. ENT) at Gautam ENT Clinic in Shrinathpuram-A, Kota."
        keywords="Book ENT Appointment Kota, ENT Doctor Appointment Kota, Dr Pragyanand Gautam Appointment"
        canonical="https://gautamentclinic.com/appointment"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Book Appointment', url: 'https://gautamentclinic.com/appointment' },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Book Appointment" />
            <h1 className="text-section-title text-[#172435]">
              Request an Appointment
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Fill out your details below to request a consultation slot at Gautam ENT Clinic, Kota.
            </p>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                {/* Phone Booking Card */}
                <div className="bg-[#1172BD] text-white rounded-[12px] p-6 shadow-hospital space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[8px] bg-white/15 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-bold text-[18px] text-white">Prefer to Book by Phone?</h2>
                      <p className="text-[12px] text-[#E5F2FC]">Check today’s consultation availability</p>
                    </div>
                  </div>
                  <p className="text-[13px] text-[#E5F2FC] leading-relaxed">
                    Call our clinic desk directly during consultation hours to confirm your visit.
                  </p>
                  <a
                    href={`tel:${clinicData.rawPhone}`}
                    className="w-full bg-white hover:bg-[#E5F2FC] text-[#1172BD] font-semibold text-[14px] py-3 px-4 rounded-[8px] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {clinicData.phone}</span>
                  </a>
                </div>

                {/* Consultation Benefits */}
                <div className="bg-white rounded-[12px] p-6 border border-[#DCE5EE] shadow-hospital space-y-4">
                  <h3 className="font-bold text-[17px] text-[#172435] flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5 text-[#1172BD]" />
                    Consultation Information
                  </h3>
                  <ul className="space-y-3 text-[14px] text-[#526174]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                      <span>Patient-focused evaluation without rushed appointments.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                      <span>Care for both adult and pediatric ear, nose &amp; throat concerns.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                      <span>Convenient Shrinathpuram-A, Kota location with in-house pharmacy.</span>
                    </li>
                  </ul>
                </div>

                {/* What to Bring */}
                <div className="bg-white rounded-[12px] p-6 border border-[#DCE5EE] shadow-hospital space-y-3">
                  <h3 className="font-bold text-[16px] text-[#172435] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#1172BD]" />
                    What to Bring to Your Visit
                  </h3>
                  <ul className="space-y-2 text-[13px] text-[#526174] list-disc list-inside">
                    <li>Past ENT prescriptions, audiometry, or scan reports (if any).</li>
                    <li>List of current medications you are taking.</li>
                    <li>Photo ID for patient registration.</li>
                  </ul>
                </div>

                {/* Location & Timings */}
                <div className="bg-white p-5 rounded-[12px] border border-[#DCE5EE] shadow-hospital space-y-3 text-[13px]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#172435] block">Clinic Address:</strong>
                      <span className="text-[#526174]">{clinicData.address}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 pt-2 border-t border-[#DCE5EE]">
                    <Clock className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#172435] block">Clinic Timings:</strong>
                      <span className="text-[#526174]">{clinicData.openingHoursNotice}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (7 Cols): Appointment Form */}
              <div className="lg:col-span-7">
                <AppointmentForm prefilledData={prefilled} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Appointment;
