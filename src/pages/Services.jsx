import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Filter, Calendar, Phone } from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { servicesData } from '../data/services';
import { clinicData } from '../data/clinic';

export const Services = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('All Services');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam && ['Ear', 'Nose', 'Throat', 'Other'].includes(catParam)) {
      setSelectedCategory(catParam);
    } else {
      setSelectedCategory('All Services');
    }
  }, [location.search]);

  const categories = ['All Services', 'Ear', 'Nose', 'Throat', 'Other'];

  const filteredServices =
    selectedCategory === 'All Services'
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="ENT Treatments & Services in Kota | Gautam ENT Clinic"
        description="Explore ENT services at Gautam ENT Clinic Kota: ear infection treatment, hearing loss evaluation, audiometry, sinusitis treatment, tonsillitis care, and pediatric ENT."
        keywords="ENT Services Kota, Ear Infection Treatment in Kota, Sinus Treatment in Kota, Audiometry Test in Kota, Hearing Loss Treatment in Kota"
        canonical="https://gautamentclinic.com/services"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Services', url: 'https://gautamentclinic.com/services' },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Services" />
            <h1 className="text-section-title text-[#172435]">
              ENT Treatments &amp; Services
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Comprehensive ear, nose, throat, and pediatric ENT consultations in Shrinathpuram-A, Kota. Select a treatment below to read full clinical details.
            </p>
          </div>
        </section>

        {/* Category Filter Bar */}
        <section className="bg-white border-b border-[#DCE5EE] py-4">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2.5 overflow-x-auto scrollbar-none">
            <span className="text-[13px] font-semibold text-[#526174] flex items-center gap-1.5 mr-2 flex-shrink-0">
              <Filter className="w-4 h-4 text-[#1172BD]" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold transition-colors whitespace-nowrap flex-shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#1172BD] text-white'
                    : 'bg-[#F2F6FA] text-[#172435] border border-[#DCE5EE] hover:bg-[#E5F2FC] hover:text-[#1172BD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* 3-Column Treatments Grid */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Consultation Strip */}
        <section className="bg-[#1172BD] text-white py-12">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">Need an ENT Consultation in Kota?</h2>
              <p className="text-[14px] text-[#E5F2FC]">
                Clinic Hours: {clinicData.openingHoursNotice} • {clinicData.address}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 bg-[#ED1421] hover:bg-[#C90E19] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] shadow-red-btn transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={`tel:${clinicData.rawPhone}`}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#E5F2FC] text-[#1172BD] font-semibold text-[14px] px-6 py-3 rounded-[8px] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {clinicData.phone}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;
