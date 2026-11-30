import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const ServiceCard = ({ service, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.3), ease: 'easeOut' }}
      className="h-full"
    >
      <Link
        to={`/services/${service.id}`}
        className="group bg-white rounded-[12px] border border-[#DCE5EE] hover:border-[#1172BD] shadow-hospital hover:shadow-hospital-lg hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between h-full space-y-4"
      >
        <div className="space-y-4">
          {/* Circular Medical Image/Icon (Matching Kridha Reference) */}
          <div className="w-14 h-14 rounded-full overflow-hidden border border-[#DCE5EE] bg-[#E5F2FC] flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
            <img
              src={service.image}
              alt={`${service.title} at Gautam ENT Clinic Kota`}
              className="w-full h-full object-cover"
              loading="lazy"
              width="56"
              height="56"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-[17px] font-bold text-[#172435] group-hover:text-[#1172BD] transition-colors leading-snug">
              {service.title}
            </h3>
            <p className="text-[13px] text-[#526174] leading-relaxed line-clamp-3">
              {service.shortDescription}
            </p>
          </div>
        </div>

        <div className="pt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[#1172BD]">
          <span>Read More</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </div>
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
