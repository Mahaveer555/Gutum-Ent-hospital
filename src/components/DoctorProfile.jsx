import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, CheckCircle2, Clock, Award, Stethoscope } from 'lucide-react';

export const DoctorProfile = ({ doctor }) => {
  return (
    <div className="bg-white rounded-[14px] border border-[#DCE5EE] shadow-hospital overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left Column: Doctor Photograph */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-5 bg-[#E5F2FC] p-6 sm:p-8 flex items-center justify-center h-full"
        >
          <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[12px] overflow-hidden border border-[#DCE5EE] bg-white shadow-hospital">
            <img
              src={doctor.image}
              alt={`${doctor.name} - ${doctor.qualification}, ENT Specialist in Kota`}
              className="w-full h-full object-cover object-top"
              loading="lazy"
              width="340"
              height="425"
            />
          </div>
        </motion.div>

        {/* Right Column: Verified Doctor Information */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5"
        >
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] text-[12px] font-bold uppercase tracking-wider">
              Meet Your ENT Specialist
            </span>
            <h2 className="text-section-title text-[#172435]">
              {doctor.name}
            </h2>
            <p className="text-[15px] sm:text-[16px] font-semibold text-[#1172BD]">
              {doctor.qualification} • {doctor.specialty}
            </p>
          </div>

          {/* Verified Credentials Chips */}
          <div className="flex flex-wrap gap-2.5 text-[13px] font-medium text-[#172435]">
            <span className="inline-flex items-center gap-1.5 bg-[#F2F6FA] border border-[#DCE5EE] px-3 py-1.5 rounded-[8px]">
              <Award className="w-4 h-4 text-[#1172BD]" aria-hidden="true" />
              {doctor.experienceYears}+ Years Experience
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F2F6FA] border border-[#DCE5EE] px-3 py-1.5 rounded-[8px]">
              <Stethoscope className="w-4 h-4 text-[#1172BD]" aria-hidden="true" />
              {doctor.registrationNumber}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F2F6FA] border border-[#DCE5EE] px-3 py-1.5 rounded-[8px]">
              <Clock className="w-4 h-4 text-[#1172BD]" aria-hidden="true" />
              Mon–Sat: 5:00 PM–8:00 PM
            </span>
          </div>

          <p className="text-[15px] text-[#526174] leading-relaxed">
            {doctor.description}
          </p>

          {/* Areas of Specialization */}
          {doctor.areasOfConsultation && (
            <div className="space-y-2 pt-1">
              <h3 className="text-[14px] font-semibold text-[#172435] uppercase tracking-wider">
                Areas of Specialization
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {doctor.areasOfConsultation.map((area, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[14px] text-[#526174]">
                    <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] sm:text-[15px] px-6 py-3 rounded-[8px] shadow-red-btn transition-all hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] border border-[#1172BD] font-semibold text-[14px] sm:text-[15px] px-6 py-3 rounded-[8px] transition-all hover:-translate-y-0.5"
            >
              <span>View Doctor Profile</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DoctorProfile;
