import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Calendar, CheckCircle, Loader2, Phone, AlertCircle, ShieldCheck, MessageCircle } from 'lucide-react';
import { SERVICES_LIST } from '../config/clinicData';
import { useClinic } from '../context/ClinicContext';
import { getWhatsAppUrl } from '../data/clinic';
import api from '../services/api';

export const AppointmentForm = ({ prefilledData = null }) => {
  const { clinicData } = useClinic();
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const departments = [
    'Ear Care',
    'Nose Care',
    'Throat Care',
    'General ENT Consultation',
  ];

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patientName: prefilledData?.patientName || '',
      phone: prefilledData?.phone || '',
      email: '',
      age: '',
      patientType: 'Adult',
      department: 'General ENT Consultation',
      concern: prefilledData?.concern || SERVICES_LIST[0].title,
      preferredDate: prefilledData?.preferredDate || todayStr,
      preferredTime: 'Evening (5:00 PM - 6:00 PM)',
      visitType: 'First Visit',
      message: '',
      consent: true,
    },
  });

  const handleWhatsAppRequest = () => {
    const data = getValues();
    if (!data.patientName || !data.phone) {
      toast.error('Please enter your name and mobile number first.');
      return;
    }
    const text = `Hello Gautam ENT Clinic,
Patient Name: ${data.patientName}
Mobile: ${data.phone}
Department: ${data.department}
Preferred Date: ${data.preferredDate}
Preferred Time: ${data.preferredTime}
Message: ${data.message || 'N/A'}
I would like to request an appointment.`;
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessData(null);
    try {
      const payload = {
        ...data,
        concern: `${data.department} - ${data.concern}`,
        age: data.age ? Number(data.age) : undefined,
      };

      const response = await api.post('/appointments', payload);

      if (response.data && response.data.success) {
        setSuccessData(response.data.data);
        toast.success('Appointment request submitted. Clinic will confirm availability.');
        reset();
      } else {
        toast.error(response.data.message || 'Failed to submit request.');
      }
    } catch (error) {
      // Fallback to WhatsApp request if backend endpoint is unreachable
      toast.info('Opening WhatsApp to send your appointment request directly to the clinic.');
      handleWhatsAppRequest();
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="bg-white rounded-[12px] p-6 md:p-8 shadow-hospital border border-[#DCE5EE] text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
          <CheckCircle className="w-8 h-8" />
        </div>

        <h3 className="text-2xl font-bold text-[#172435]">Request Received</h3>
        <p className="text-[13px] font-semibold text-[#1172BD] mt-1">
          Request ID:{' '}
          <span className="font-mono bg-[#E5F2FC] text-[#1172BD] px-2.5 py-0.5 rounded">
            {successData.requestId}
          </span>
        </p>

        <div className="bg-[#F2F6FA] border-l-4 border-[#1172BD] p-4 rounded-r-[8px] text-left my-5 space-y-1.5 text-[14px] text-[#172435]">
          <p><strong>Patient Name:</strong> {successData.patientName}</p>
          <p><strong>Phone:</strong> {successData.phone}</p>
          <p><strong>Preferred Date:</strong> {successData.preferredDate}</p>
          <p><strong>Status:</strong> <span className="text-amber-700 font-semibold">{successData.status} (Pending Clinic Confirmation)</span></p>
        </div>

        <p className="text-[14px] text-[#526174] mb-6 leading-relaxed">
          Your appointment request has been submitted. Our clinic desk will contact you to confirm consultation availability.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="bg-[#F2F6FA] hover:bg-[#E5F2FC] text-[#172435] font-semibold text-[14px] px-6 py-3 rounded-[8px] border border-[#DCE5EE] transition-colors"
          >
            Submit Another Request
          </button>

          <a
            href={`tel:${clinicData.rawPhone}`}
            className="bg-[#1172BD] hover:bg-[#0C4C85] text-white font-semibold text-[14px] px-6 py-3 rounded-[8px] transition-colors inline-flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call Clinic Now</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[12px] p-6 md:p-8 shadow-hospital border border-[#DCE5EE]">
      <div className="mb-6">
        <h2 className="text-subheading text-[#172435]">
          Request an Appointment
        </h2>
        <p className="text-[14px] text-[#526174] mt-1">
          Clinic Consultation Hours: {clinicData.openingHoursNotice}. Fill in your details below.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Patient Name */}
        <div>
          <label htmlFor="appt-name" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
            Patient Name <span className="text-[#ED1421]">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            placeholder="e.g. Rajesh Sharma"
            {...register('patientName', {
              required: 'Patient name is required',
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

        {/* Mobile Number & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="appt-phone" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Mobile Number <span className="text-[#ED1421]">*</span>
            </label>
            <input
              id="appt-phone"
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

          <div>
            <label htmlFor="appt-email" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Email <span className="text-[#526174] font-normal">(Optional)</span>
            </label>
            <input
              id="appt-email"
              type="email"
              placeholder="name@example.com"
              {...register('email', {
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
              className="w-full text-[14px] rounded-[8px] px-4 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none"
            />
          </div>
        </div>

        {/* Select Department & Patient Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="appt-dept" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Select Department <span className="text-[#ED1421]">*</span>
            </label>
            <select
              id="appt-dept"
              {...register('department', { required: 'Please select a department' })}
              className="w-full text-[14px] rounded-[8px] px-3.5 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none bg-white"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appt-type" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Patient Type
            </label>
            <select
              id="appt-type"
              {...register('patientType')}
              className="w-full text-[14px] rounded-[8px] px-3.5 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none bg-white"
            >
              <option value="Adult">Adult Patient</option>
              <option value="Child">Child Patient (Pediatric)</option>
            </select>
          </div>
        </div>

        {/* Preferred Date & Consultation Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="appt-date" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Preferred Date <span className="text-[#ED1421]">*</span>
            </label>
            <input
              id="appt-date"
              type="date"
              min={todayStr}
              {...register('preferredDate', { required: 'Preferred date is required' })}
              className={`w-full text-[14px] rounded-[8px] px-4 py-2.5 border ${
                errors.preferredDate ? 'border-[#ED1421]' : 'border-[#DCE5EE] focus:border-[#1172BD]'
              } focus:outline-none`}
            />
            {errors.preferredDate && (
              <p className="text-[12px] text-[#ED1421] mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.preferredDate.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="appt-time" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
              Preferred Consultation Time
            </label>
            <select
              id="appt-time"
              {...register('preferredTime')}
              className="w-full text-[14px] rounded-[8px] px-3.5 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none bg-white"
            >
              <option value="Evening (5:00 PM - 6:00 PM)">Evening (5:00 PM - 6:00 PM)</option>
              <option value="Evening (6:00 PM - 7:00 PM)">Evening (6:00 PM - 7:00 PM)</option>
              <option value="Evening (7:00 PM - 8:00 PM)">Evening (7:00 PM - 8:00 PM)</option>
            </select>
          </div>
        </div>

        {/* Optional Message */}
        <div>
          <label htmlFor="appt-msg" className="block text-[12px] font-semibold text-[#172435] uppercase mb-1">
            Optional Message
          </label>
          <textarea
            id="appt-msg"
            rows="3"
            placeholder="Briefly describe your symptoms or question..."
            {...register('message')}
            className="w-full text-[14px] rounded-[8px] px-4 py-2.5 border border-[#DCE5EE] focus:border-[#1172BD] focus:outline-none resize-none"
          />
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              {...register('consent', {
                required: 'Please accept the privacy notice to submit',
              })}
              className="mt-1 w-4 h-4 rounded text-[#1172BD] focus:ring-[#1172BD] border-[#DCE5EE]"
            />
            <span className="text-[12px] text-[#526174] leading-relaxed">
              I consent to Gautam ENT Clinic contacting me regarding this appointment request in accordance with the clinic’s privacy policy.
            </span>
          </label>
          {errors.consent && (
            <p className="text-[12px] text-[#ED1421] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.consent.message}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ED1421] hover:bg-[#C90E19] disabled:opacity-50 text-white font-semibold text-[14px] py-3.5 rounded-[8px] shadow-red-btn transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4" />
                <span>Request Appointment</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleWhatsAppRequest}
            className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[14px] py-3.5 rounded-[8px] transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request via WhatsApp</span>
          </button>
        </div>

        <p className="text-[12px] text-center text-[#526174] pt-1 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#1172BD]" />
          Appointment is confirmed only after our clinic desk responds.
        </p>
      </form>
    </div>
  );
};

export default AppointmentForm;
