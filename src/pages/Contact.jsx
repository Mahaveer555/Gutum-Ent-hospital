import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { SEOHead } from '../utils/seo';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';
import { clinicData, getWhatsAppUrl } from '../data/clinic';
import { servicesData } from '../data/services';

export const Contact = () => {
  const todayStr = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patientName: '',
      phone: '',
      concern: servicesData[0].title,
      preferredDate: todayStr,
      message: '',
    },
  });

  const onSubmitWhatsApp = (data) => {
    const formattedText = `Hello Gautam ENT Clinic,
My name is ${data.patientName}.
Mobile number: ${data.phone}
Department / Concern: ${data.concern}
Preferred date: ${data.preferredDate}
Message: ${data.message || 'N/A'}
I would like to request an appointment.`;

    window.open(getWhatsAppUrl(formattedText), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SEOHead
        title="Contact Gautam ENT Clinic | ENT Clinic in Shrinathpuram Kota"
        description="Contact Gautam ENT Clinic at 58, Shrinathpuram-A, Kota. Call +91 70145 61171, get Google Maps directions, or request an appointment via WhatsApp."
        keywords="ENT Clinic in Shrinathpuram Kota, Contact Gautam ENT Clinic, ENT Doctor in Kota phone number"
        canonical="https://gautamentclinic.com/contact"
        breadcrumbs={[
          { name: 'Home', url: 'https://gautamentclinic.com/' },
          { name: 'Contact', url: 'https://gautamentclinic.com/contact' },
        ]}
      />

      <div className="bg-[#F2F6FA] min-h-screen text-[#172435]">
        {/* Clean Medical Breadcrumb Banner */}
        <section className="bg-[#E5F2FC] border-b border-[#DCE5EE] py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Breadcrumb current="Contact" />
            <h1 className="text-section-title text-[#172435]">
              Contact Gautam ENT Clinic
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#526174] max-w-2xl leading-relaxed">
              Call, visit our Shrinathpuram-A clinic in Kota, or send an appointment enquiry via WhatsApp.
            </p>
          </div>
        </section>

        {/* Quick Contact Info Cards */}
        <section className="pt-10 pb-6">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-[10px] p-5 border border-[#DCE5EE] shadow-hospital space-y-2.5">
                <div className="w-10 h-10 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-[15px] text-[#172435]">Call Desk</h2>
                <p className="text-[14px] font-semibold text-[#172435]">{clinicData.phone}</p>
                <a href={`tel:${clinicData.rawPhone}`} className="text-[13px] font-semibold text-[#1172BD] hover:underline inline-block">
                  Call Now →
                </a>
              </div>

              <div className="bg-white rounded-[10px] p-5 border border-[#DCE5EE] shadow-hospital space-y-2.5">
                <div className="w-10 h-10 rounded-[8px] bg-emerald-50 text-[#25D366] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-[15px] text-[#172435]">WhatsApp</h2>
                <p className="text-[13px] text-[#526174]">Send an appointment enquiry</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-semibold text-[#25D366] hover:underline inline-block"
                >
                  Open WhatsApp →
                </a>
              </div>

              <div className="bg-white rounded-[10px] p-5 border border-[#DCE5EE] shadow-hospital space-y-2.5">
                <div className="w-10 h-10 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-[15px] text-[#172435]">Clinic Address</h2>
                <p className="text-[13px] text-[#526174] leading-relaxed">{clinicData.address}</p>
                <a
                  href={clinicData.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-semibold text-[#1172BD] hover:underline inline-block"
                >
                  Get Directions →
                </a>
              </div>

              <div className="bg-white rounded-[10px] p-5 border border-[#DCE5EE] shadow-hospital space-y-2.5">
                <div className="w-10 h-10 rounded-[8px] bg-[#E5F2FC] text-[#1172BD] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-[15px] text-[#172435]">Clinic Timings</h2>
                <p className="text-[13px] text-[#526174]">{clinicData.openingHoursNotice}</p>
                <span className="text-[12px] font-medium text-[#1172BD] block">Call to confirm availability</span>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Main Section: Form & Map */}
        <section className="section-pad">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Left (6 Cols): WhatsApp Enquiry Form */}
              <div className="lg:col-span-6 bg-white rounded-[12px] p-6 sm:p-8 border border-[#DCE5EE] shadow-hospital space-y-5">
                <div>
                  <h2 className="text-subheading text-[#172435]">
                    Appointment Enquiry Form
                  </h2>
                  <p className="text-[13px] text-[#526174] mt-1">
                    Submit your request below to send a formatted appointment enquiry via WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmitWhatsApp)} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
                      Patient Name <span className="text-[#ED1421]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Rajesh Sharma"
                      {...register('patientName', {
                        required: 'Full name is required',
                        minLength: { value: 2, message: 'Name must be at least 2 characters' },
                      })}
                      className={`w-full text-[14px] rounded-[8px] px-4 py-2.5 border ${
                        errors.patientName ? 'border-[#ED1421]' : 'border-[#DCE5EE] focus:border-[#1172BD]'
                      } focus:outline-none`}
                    />
                    {errors.patientName && (
                      <p className="text-[12px] text-[#ED1421] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.patientName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
                      Mobile Number <span className="text-[#ED1421]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="10-digit mobile number"
                      {...register('phone', {
                        required: 'Mobile number is required',
                        pattern: {
                          value: /^(\+91[-\s]?)?[6789]\d{9}$/,
                          message: 'Enter a valid 10-digit Indian mobile number',
                        },
                      })}
                      className={`w-full text-[14px] rounded-[8px] px-4 py-2.5 border ${
                        errors.phone ? 'border-[#ED1421]' : 'border-[#DCE5EE] focus:border-[#1172BD]'
                      } focus:outline-none`}
                    />
                    {errors.phone && (
                      <p className="text-[12px] text-[#ED1421] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-concern" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
                        Department / Concern
                      </label>
                      <select
                        id="contact-concern"
                        {...register('concern')}
                        className="w-full text-[14px] rounded-[8px] px-3.5 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none bg-white"
                      >
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-date" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
                        Preferred Date <span className="text-[#ED1421]">*</span>
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        min={todayStr}
                        {...register('preferredDate', { required: 'Preferred date is required' })}
                        className={`w-full text-[14px] rounded-[8px] px-3.5 py-2.5 border ${
                          errors.preferredDate ? 'border-[#ED1421]' : 'border-[#DCE5EE] focus:border-[#1172BD]'
                        } focus:outline-none`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
                      Optional Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows="3"
                      placeholder="Briefly describe your symptoms or question..."
                      {...register('message')}
                      className="w-full text-[14px] rounded-[8px] px-4 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[15px] py-3.5 rounded-[8px] transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send Request via WhatsApp</span>
                  </button>

                  <p className="text-[12px] text-center text-[#526174]">
                    Appointment slot is confirmed only after our clinic desk responds.
                  </p>
                </form>
              </div>

              {/* Right (6 Cols): Map & Clinic Exterior Photo */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital">
                  <div className="bg-[#1172BD] text-white p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-5 h-5 text-[#E5F2FC]" />
                      <div>
                        <h3 className="font-semibold text-[15px] text-white">Gautam ENT Clinic</h3>
                        <p className="text-[12px] text-[#E5F2FC]">{clinicData.address}</p>
                      </div>
                    </div>
                    <a
                      href={clinicData.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-white text-[#1172BD] hover:bg-[#E5F2FC] font-semibold text-[12px] px-3.5 py-2 rounded-[8px] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="w-full h-72 sm:h-80 bg-[#F2F6FA]">
                    <iframe
                      title="Gautam ENT Clinic Kota Location Map"
                      src={clinicData.embedMapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                {/* Original Clinic Exterior Photograph */}
                <div className="bg-white rounded-[12px] overflow-hidden border border-[#DCE5EE] shadow-hospital">
                  <img
                    src="/images/clinic/clinic_storefront_main.jpg"
                    alt="Gautam ENT Clinic exterior at Shrinathpuram-A, Kota"
                    className="w-full aspect-[16/9] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white section-pad border-t border-[#DCE5EE]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="FAQs"
              title="Location & Appointment FAQs"
              subtitle="Quick answers regarding your visit to Gautam ENT Clinic in Kota."
              centered
            />
            <FAQAccordion />
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
