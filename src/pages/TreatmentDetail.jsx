import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  Calendar,
  Phone,
  MessageCircle,
  ArrowRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQAccordion } from '../components/FAQAccordion';
import { servicesData } from '../data/services';
import { faqsData } from '../data/faqs';
import { clinicData, getWhatsAppUrl } from '../data/clinic';
import { NotFound } from './NotFound';

export const TreatmentDetail = () => {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);

  if (!service) {
    return <NotFound />;
  }

  const relatedTreatments = servicesData
    .filter((s) => s.id !== service.id && s.category === service.category)
    .slice(0, 4);

  const otherTreatments =
    relatedTreatments.length >= 3
      ? relatedTreatments
      : servicesData.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <>
      <SEOHead
        title={`${service.title} in Kota | Gautam ENT Clinic`}
        description={`${service.shortDescription} Consult Dr. Pragyanand Gautam (MBBS, M.S. ENT) at Gautam ENT Clinic, Shrinathpuram-A, Kota.`}
        keywords={`${service.title} in Kota, ENT Specialist in Kota, ENT Doctor in Kota, Gautam ENT Clinic`}
        canonical={`https://gautamentclinic.com/services/${service.id}`}
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Services', url: 'https://gautamentclinic.com/services' },
          { name: service.title, url: `https://gautamentclinic.com/services/${service.id}` },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb
              current={service.title}
              parent={{ label: 'Services', to: '/services' }}
            />
            <span className="inline-block px-3 py-1 rounded-[6px] bg-white border border-[#DCE5EE] text-[#1172BD] text-[12px] font-semibold">
              {service.category} Care
            </span>
            <h1 className="text-section-title text-[#172435]">
              {service.title}
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </section>

        {/* Main Article-Style Two-Column Layout */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column (8 Cols): Main Treatment Content */}
              <div className="lg:col-span-8 space-y-8">
                {/* Featured Medical Image */}
                <div className="bg-white rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital">
                  <img
                    src={service.image}
                    alt={`${service.title} at Gautam ENT Clinic Kota`}
                    className="w-full aspect-[16/9] object-cover"
                    loading="eager"
                  />
                </div>

                {/* Overview */}
                <div className="bg-white rounded-[12px] p-6 sm:p-8 border border-[#DCE5EE] shadow-hospital space-y-4">
                  <h2 className="text-subheading text-[#172435]">
                    Clinical Overview
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-[#526174] leading-relaxed">
                    {service.overview}
                  </p>
                  <p className="text-[14px] text-[#526174] leading-relaxed">
                    At Gautam ENT Clinic in Shrinathpuram-A, Kota, Dr. Pragyanand Gautam (MBBS, M.S. ENT) conducts a thorough physical ENT examination and reviews your symptom history before recommending an individualized management plan.
                  </p>
                </div>

                {/* Common Symptoms */}
                <div className="bg-white rounded-[12px] p-6 sm:p-8 border border-[#DCE5EE] shadow-hospital space-y-4">
                  <h2 className="text-subheading text-[#172435]">
                    Common Symptoms Evaluated
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.symptoms.map((symptom, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-[#F2F6FA] border border-[#DCE5EE] text-[14px] text-[#172435]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                        <span>{symptom}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* When to Consult */}
                <div className="bg-[#E5F2FC] rounded-[12px] p-6 border border-[#1172BD]/20 space-y-2">
                  <h2 className="text-[17px] font-semibold text-[#172435] flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-[#1172BD]" />
                    When to Consult an ENT Specialist
                  </h2>
                  <p className="text-[14px] sm:text-[15px] text-[#526174] leading-relaxed">
                    {service.whenToSeek}
                  </p>
                </div>

                {/* FAQs */}
                <div className="bg-white rounded-[12px] p-6 sm:p-8 border border-[#DCE5EE] shadow-hospital space-y-4">
                  <h2 className="text-subheading text-[#172435]">
                    Frequently Asked Questions
                  </h2>
                  <FAQAccordion items={faqsData.slice(0, 4)} />
                </div>
              </div>

              {/* Right Column (4 Cols): Sidebar Navigation & Appointment CTA */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                {/* Appointment CTA Card */}
                <div className="bg-white rounded-[12px] p-6 border border-[#DCE5EE] shadow-hospital space-y-4">
                  <h3 className="text-[18px] font-bold text-[#172435]">
                    Schedule a Consultation
                  </h3>
                  <p className="text-[13px] text-[#526174] leading-relaxed">
                    Consult Dr. Pragyanand Gautam (MBBS, M.S. ENT) for {service.title.toLowerCase()} in Kota.
                  </p>

                  <div className="space-y-2 text-[13px] text-[#526174] bg-[#F2F6FA] p-3.5 rounded-[8px] border border-[#DCE5EE]">
                    <div className="flex items-center gap-2 text-[#172435] font-medium">
                      <Clock className="w-4 h-4 text-[#1172BD]" />
                      <span>{clinicData.openingHoursNotice}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#1172BD] flex-shrink-0 mt-0.5" />
                      <span>{clinicData.address}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <Link
                      to="/appointment"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] py-3 rounded-[8px] shadow-red-btn transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Appointment</span>
                    </Link>

                    <a
                      href={`tel:${clinicData.rawPhone}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] py-3 rounded-[8px] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {clinicData.phone}</span>
                    </a>

                    <a
                      href={getWhatsAppUrl(`Hello Gautam ENT Clinic, I would like to enquire about ${service.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] py-3 rounded-[8px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>

                {/* Related Treatments */}
                <div className="bg-white rounded-[12px] p-6 border border-[#DCE5EE] shadow-hospital space-y-3">
                  <h3 className="text-[16px] font-bold text-[#172435]">
                    Related Treatments
                  </h3>
                  <div className="space-y-2">
                    {otherTreatments.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/services/${rel.id}`}
                        className="flex items-center justify-between p-3 rounded-[8px] bg-[#F2F6FA] hover:bg-[#E5F2FC] text-[13px] font-semibold text-[#172435] hover:text-[#1172BD] transition-colors"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="w-4 h-4 flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="inline-block text-[13px] font-semibold text-[#1172BD] hover:underline pt-1"
                  >
                    View All Treatments →
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default TreatmentDetail;
