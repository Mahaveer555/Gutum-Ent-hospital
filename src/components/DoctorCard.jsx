import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Calendar, Award, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { clinicData, getWhatsAppUrl } from '../data/clinic';

export const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white rounded-[14px] border border-[#DCE5EE] shadow-hospital overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Doctor Portrait */}
        <div className="lg:col-span-5 bg-[#E5F2FC] p-6 sm:p-8 flex flex-col items-center justify-center">
          <div className="w-full max-w-[340px] aspect-[4/5] rounded-[12px] overflow-hidden border border-[#DCE5EE] bg-white shadow-hospital">
            <img
              src={doctor.image}
              alt={`${doctor.name} (${doctor.qualification})`}
              className="w-full h-full object-cover object-top"
              width="340"
              height="425"
            />
          </div>
          <div className="mt-4 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-white border border-[#DCE5EE] text-[12px] font-semibold text-[#1172BD]">
              <ShieldCheck className="w-4 h-4" />
              {doctor.registrationNumber}
            </span>
          </div>
        </div>

        {/* Right: Detailed Profile */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider mb-2">
              Consultant Otolaryngologist
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172435]">
              {doctor.name}
            </h2>
            <p className="text-[16px] font-semibold text-[#1172BD] mt-1">
              {doctor.qualification} — {doctor.specialty}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#F2F6FA] border border-[#DCE5EE] rounded-[10px] p-3.5 flex items-center gap-3">
              <Award className="w-5 h-5 text-[#1172BD] flex-shrink-0" />
              <div>
                <span className="block text-[12px] text-[#526174]">Clinical Experience</span>
                <span className="text-[14px] font-semibold text-[#172435]">{doctor.experienceYears}+ Years</span>
              </div>
            </div>
            <div className="bg-[#F2F6FA] border border-[#DCE5EE] rounded-[10px] p-3.5 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#1172BD] flex-shrink-0" />
              <div>
                <span className="block text-[12px] text-[#526174]">Clinic Timings</span>
                <span className="text-[14px] font-semibold text-[#172435]">{clinicData.openingHoursNotice}</span>
              </div>
            </div>
          </div>

          <p className="text-[15px] text-[#526174] leading-relaxed">
            {doctor.description}
          </p>

          {doctor.areasOfConsultation && (
            <div className="space-y-2.5">
              <h3 className="text-[14px] font-semibold text-[#172435] uppercase tracking-wider">
                Areas of ENT Consultation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {doctor.areasOfConsultation.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-[14px] text-[#172435]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="text-[13px] text-[#526174] bg-[#F2F6FA] p-3 rounded-[8px] border border-[#DCE5EE]">
            {doctor.availabilityNotice}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] px-5 py-3 rounded-[8px] shadow-red-btn transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <a
              href={`tel:${clinicData.rawPhone}`}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border border-[#1172BD] font-semibold text-[14px] px-5 py-3 rounded-[8px] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {clinicData.phone}</span>
            </a>
            <a
              href={getWhatsAppUrl(`Hello, I would like to book a consultation with ${doctor.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] px-5 py-3 rounded-[8px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
