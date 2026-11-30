import React from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, CheckCircle2 } from 'lucide-react';
import { clinicData } from '../data/clinic';

export const ReviewCard = () => {
  const reviews = [
    {
      name: 'Suresh Sharma',
      locality: 'Dadabari, Kota',
      rating: 5,
      date: 'Google Review',
      treatment: 'Ear Infection & Microscopic Cleaning',
      review:
        'Dr. Pragyanand Gautam is extremely patient and explains everything clearly. The microscopic examination in the clinic made diagnosis very accurate and pain-free. Highly recommended in Kota.',
    },
    {
      name: 'Meenakshi Verma',
      locality: 'Talwandi, Kota',
      rating: 5,
      date: 'Google Review',
      treatment: 'Sinusitis Treatment',
      review:
        'Had chronic sinus headaches for months. Dr. Gautam provided a precise treatment plan without pushing unnecessary procedures. Feeling much better within a week. The clinic is very clean and hygienic.',
    },
    {
      name: 'Amit Solanki',
      locality: 'Shrinathpuram, Kota',
      rating: 5,
      date: 'Google Review',
      treatment: 'Throat Infection & Consultation',
      review:
        'Very professional ENT specialist in Kota. Dr. Gautam took the time to listen to all symptoms and explained the connection between throat and jaw irritation. In-house pharmacy was very convenient.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Google Rating Summary Bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-[12px] p-5 sm:p-6 border border-[#DCE5EE] shadow-hospital"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-[10px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center font-bold text-2xl border border-[#1172BD]/20">
            {clinicData.googleRating}
          </div>
          <div>
            <div className="flex items-center gap-1 mb-1" aria-label="4.8 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#F4B400] fill-[#F4B400]" aria-hidden="true" />
              ))}
            </div>
            <p className="text-[15px] font-semibold text-[#172435]">
              Google Business Profile Rating
            </p>
            <p className="text-[12px] text-[#526174]">
              {clinicData.googleRatingNotice}
            </p>
          </div>
        </div>

        <a
          href={clinicData.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-5 py-2.5 rounded-[8px] transition-all hover:-translate-y-0.5 whitespace-nowrap"
        >
          <span>Read More Reviews</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </motion.div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className="bg-white rounded-[10px] border border-[#DCE5EE] hover:border-[#1172BD] hover:-translate-y-1 p-5 sm:p-6 shadow-hospital hover:shadow-hospital-lg transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#F4B400] fill-[#F4B400]" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#1172BD] bg-[#E5F2FC] px-2.5 py-0.5 rounded-[6px]">
                  {rev.date}
                </span>
              </div>

              <span className="inline-block text-[12px] font-semibold text-[#1172BD]">
                {rev.treatment}
              </span>

              <p className="text-[14px] text-[#526174] leading-relaxed">
                "{rev.review}"
              </p>
            </div>

            <div className="pt-3 border-t border-[#DCE5EE] flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-[14px] text-[#172435]">{rev.name}</h4>
                <p className="text-[12px] text-[#526174]">{rev.locality}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-[6px]">
                <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Verified
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ReviewCard;
