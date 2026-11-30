import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const ServiceCard = ({ service }) => {
  return (
    <Link
      to={`/services/${service.id}`}
      className="group bg-white rounded-[10px] border border-[#DCE5EE] hover:border-[#1172BD] shadow-hospital hover:shadow-hospital-lg transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Consistent Image Aspect Ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F6FA]">
        <img
          src={service.image}
          alt={`${service.title} at Gautam ENT Clinic Kota`}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          width="400"
          height="250"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-[18px] sm:text-[19px] font-semibold text-[#172435] group-hover:text-[#1172BD] transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-[14px] text-[#526174] leading-relaxed line-clamp-3">
            {service.shortDescription}
          </p>
        </div>

        <div className="pt-2 border-t border-[#DCE5EE]/70 flex items-center justify-between text-[14px] font-semibold text-[#1172BD]">
          <span>Read More</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
