import { useState, useEffect, FormEvent } from 'react';
import { Language, Appointment } from '../types';
import { SERVICES, LABELS_BY_LANG, COMMON_TEXTS } from '../data';
import LucideIcon from './LucideIcon';

interface AppointmentBookingProps {
  currentLang: Language;
  preSelectedService: string; // From the Services Learn More button
  setPreSelectedService: (srv: string) => void;
  darkMode: boolean;
}

export default function AppointmentBooking({
  currentLang,
  preSelectedService,
  setPreSelectedService,
  darkMode
}: AppointmentBookingProps) {
  // Booking Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00 AM');
  const [treatment, setTreatment] = useState('Preventive Dental Care & Cleaning');
  const [message, setMessage] = useState('');

  // UI States
  const [submitting, setSubmitting] = useState(false);
  const [lastBookedAppointment, setLastBookedAppointment] = useState<Appointment | null>(null);
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [viewHistory, setViewHistory] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Sync selected treatment from Services section
  useEffect(() => {
    if (preSelectedService) {
      setTreatment(preSelectedService);
    }
  }, [preSelectedService]);

  // Load existing bookings of user from localStorage
  useEffect(() => {
    const recordsStr = localStorage.getItem('shree_rang_bookings');
    if (recordsStr) {
      try {
        setMyAppointments(JSON.parse(recordsStr));
      } catch (err) {
        setMyAppointments([]);
      }
    }
  }, []);

  const validate = () => {
    const err: { [key: string]: string } = {};
    if (!name.trim()) err.name = currentLang === 'en' ? 'Full name is required' : 'તમારું આખું નામ જરૂરી છે';
    
    const phoneRegex = /^[0-9+ ]{10,14}$/;
    if (!phone) {
      err.phone = currentLang === 'en' ? 'Mobile number is required' : 'મોબાઈલ નંબર જરૂરી છે';
    } else if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      err.phone = currentLang === 'en' ? 'Provide a valid 10-digit mobile number' : 'કૃપા કરીને આખો ૧૦ અંકનો સાચો નંબર લખો';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.email = currentLang === 'en' ? 'Provide a valid email format' : 'મહેરબાની કરીને સાચો ઈમેલ નાખો';
    }

    if (!date) {
      err.date = currentLang === 'en' ? 'Appointment date is required' : 'તારીખ સિલેક્ટ કરવી જરૂરી છે';
    } else {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        err.date = currentLang === 'en' ? 'Appointments must be in the future' : 'સારવારની તારીખ આજની કે ભવિષ્યની રાખવી જરૂરી છે';
      }
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Simulate database pipeline
    setTimeout(() => {
      const newBooking: Appointment = {
        id: 'A' + Math.floor(Math.random() * 900000 + 100000),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || 'not_provided@clinic.com',
        date,
        time,
        treatmentType: treatment,
        notes: message.trim(),
        status: 'confirmed', // Immediate confirmation simulation
        createdAt: new Date().toISOString()
      };

      const updatedList = [newBooking, ...myAppointments];
      localStorage.setItem('shree_rang_bookings', JSON.stringify(updatedList));
      setMyAppointments(updatedList);
      setLastBookedAppointment(newBooking);
      setSubmitting(false);

      // Clean Form inputs
      setName('');
      setPhone('');
      setEmail('');
      setDate('');
      setMessage('');
      setPreSelectedService('');
    }, 1200);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = myAppointments.filter(app => app.id !== bookingId);
    localStorage.setItem('shree_rang_bookings', JSON.stringify(updated));
    setMyAppointments(updated);
  };

  const generateWhatsAppDraft = (booking: Appointment) => {
    const msg = encodeURIComponent(
      currentLang === 'en'
        ? `*BOOKING RECEIPT - SHREE RANG DENTAL CLINIC*\n\n` +
          `• *Patient Name*: ${booking.name}\n` +
          `• *Mobile Phone*: ${booking.phone}\n` +
          `• *Requested Date*: ${booking.date}\n` +
          `• *Preferred Slot*: ${booking.time}\n` +
          `• *Dental Service*: ${booking.treatmentType}\n` +
          `• *Additional Note*: ${booking.notes || 'None'}\n\n` +
          `Please confirm this appointment slot. Thank you!`
        : `*એપોઇન્ટમેન્ટ ડ્રાફ્ટ - શ્રી રંગ ડેન્ટલ ક્લિનિક*\n\n` +
          `• *દર્દીનું નામ*: ${booking.name}\n` +
          `• *મોબાઈલ*: ${booking.phone}\n` +
          `• *પસંદગીની તારીખ*: ${booking.date}\n` +
          `• *સમય પત્રક*: ${booking.time}\n` +
          `• *સારવારનો પ્રકાર*: ${booking.treatmentType}\n` +
          `• *પૂછપરછ*: ${booking.notes || 'નથી'}\n\n` +
          `કૃપા કરીને આ સમય કન્ફોર્મ કરવા વિનંતી છે. આભાર!`
    );
    return `https://wa.me/919408181891?text=${msg}`;
  };

  const generateEmailDraft = (booking: Appointment) => {
    const subject = encodeURIComponent("Dental Appointment: " + booking.name);
    const body = encodeURIComponent(
      `Hello Shree Rang Dental Team,\n\n` +
      `I would like to confirm my dental consultation. Here are my details:\n` +
      `- Patient Name: ${booking.name}\n` +
      `- Mobile No: ${booking.phone}\n` +
      `- Requested Service: ${booking.treatmentType}\n` +
      `- Requested Date & Time: ${booking.date} at ${booking.time}\n` +
      `- Notes: ${booking.notes || 'None'}\n\n` +
      `Please let me know if this slot is free.\n` +
      `Best regards!`
    );
    return `mailto:kravi034522@gmail.com?subject=${subject}&body=${body}`;
  };

  const getAvailableTimeSlots = () => {
    return [
      '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM',
      '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM'
    ];
  };

  return (
    <section 
      id="appointment" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-900 border-slate-850/40' : 'bg-slate-50/70 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with tab triggers to swap between Form and History */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-left max-w-2xl">
            <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block mb-1">
              {currentLang === 'en' ? 'Direct Appointment Console' : 'સરળ ઓનલાઇન બુકિંગ'}
            </span>
            <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              {LABELS_BY_LANG.appointmentForm.sectionTitle[currentLang]}
            </h2>
            <p className={`font-sans text-xs sm:text-sm mt-1 leading-relaxed ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {LABELS_BY_LANG.appointmentForm.subtitle[currentLang]}
            </p>
          </div>

          {/* History / Booking Swap Tab */}
          <div className={`p-1 rounded-xl border flex gap-1 shrink-0 ${
            darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <button
              onClick={() => setViewHistory(false)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !viewHistory
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-205 dark:hover:text-white'
              }`}
            >
              {currentLang === 'en' ? 'Booking Form' : 'નવું રજીસ્ટ્રેશન'}
            </button>
            
            <button
              onClick={() => setViewHistory(true)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all relative flex items-center gap-1.5 cursor-pointer ${
                viewHistory
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-205 dark:hover:text-white'
              }`}
            >
              <span>{currentLang === 'en' ? 'My Schedule' : 'મારા સમય પત્રકો'}</span>
              {myAppointments.length > 0 && (
                <span className="w-4 h-4 bg-teal-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                  {myAppointments.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Outer Layout Card */}
        <div className={`max-w-4xl mx-auto rounded-3xl border shadow-xl p-6 sm:p-10 text-left ${
          darkMode 
            ? 'bg-slate-950/80 border-slate-800/80 shadow-slate-950/25' 
            : 'bg-white border-slate-150'
        }`}>

          {!viewHistory ? (
            /* Booking Form View */
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Patient Name */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelName[currentLang]} <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Priyesh Shah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      errors.name 
                        ? 'border-red-500 bg-red-50/5' 
                        : darkMode 
                        ? 'border-slate-800 bg-slate-900/60 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-800 focus:border-teal-600'
                    }`}
                  />
                  {errors.name && <span className="text-red-505 text-xs font-semibold">{errors.name}</span>}
                </div>

                {/* Patient Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelPhone[currentLang]} <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 94285 xxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      errors.phone 
                        ? 'border-red-500 bg-red-50/5' 
                        : darkMode 
                        ? 'border-slate-800 bg-slate-900/60 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-850 focus:border-teal-600'
                    }`}
                  />
                  {errors.phone && <span className="text-red-505 text-xs font-semibold">{errors.phone}</span>}
                </div>

                {/* Patient Email */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelEmail[currentLang]}
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. customer@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      errors.email 
                        ? 'border-red-500 bg-red-50/5' 
                        : darkMode 
                        ? 'border-slate-800 bg-slate-900/60 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-850 focus:border-teal-600'
                    }`}
                  />
                  {errors.email && <span className="text-red-505 text-xs font-semibold">{errors.email}</span>}
                </div>

                {/* Service Selection Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelTreatment[currentLang]}
                  </label>
                  <select
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      darkMode 
                        ? 'border-slate-800 bg-slate-900 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-800 focus:border-teal-600'
                    }`}
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.title.en}>
                        {srv.title[currentLang]}
                      </option>
                    ))}
                    <option value="General Query / Pain Relief">{currentLang === 'en' ? 'General Query / Tooth Pain Relief' : 'સામાન્ય તપાસ / અસહ્ય દાંત દુખાવાની સારવાર'}</option>
                  </select>
                </div>

                {/* Appointment Date */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelDate[currentLang]} <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      errors.date 
                        ? 'border-red-500 bg-red-50/5' 
                        : darkMode 
                        ? 'border-slate-800 bg-slate-900/60 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-850 focus:border-teal-600'
                    }`}
                  />
                  {errors.date && <span className="text-red-505 text-xs font-semibold">{errors.date}</span>}
                </div>

                {/* Preferred time slot select */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {LABELS_BY_LANG.appointmentForm.labelTime[currentLang]}
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all ${
                      darkMode 
                        ? 'border-slate-800 bg-slate-900 text-white focus:border-teal-550' 
                        : 'border-slate-200 bg-white text-slate-800 focus:border-teal-600'
                    }`}
                  >
                    {getAvailableTimeSlots().map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Symptoms / Custom notes */}
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {LABELS_BY_LANG.appointmentForm.labelMessage[currentLang]}
                </label>
                <textarea
                  rows={3}
                  placeholder={currentLang === 'en' ? 'Tell us details about your tooth ache, bleeding gums or food trap...' : 'તમારી પૂછપરછ અથવા દાંતના દુખાવા વિશે વિગતે જણાવો...'}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`px-4 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/25 transition-all resize-none ${
                    darkMode 
                      ? 'border-slate-800 bg-slate-900 text-white focus:border-teal-550' 
                      : 'border-slate-200 bg-white text-slate-850 focus:border-teal-600'
                  }`}
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full text-center bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-sans text-sm font-extrabold py-4 px-6 rounded-xl shadow-lg transition-all hover:scale-[1.01] cursor-pointer"
              >
                {submitting 
                  ? LABELS_BY_LANG.appointmentForm.submittingBtn[currentLang] 
                  : LABELS_BY_LANG.appointmentForm.submitBtn[currentLang]}
              </button>

            </form>
          ) : (
            /* Historical Appointment View */
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className={`font-display font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {currentLang === 'en' ? 'Your Scheduled Consultations' : 'બુક થયેલી એપોઇન્ટમેન્ટ લિસ્ટ'}
                </h3>
              </div>

              {myAppointments.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400">
                    <LucideIcon name="calendar" size={28} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className={`font-semibold text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {currentLang === 'en' ? 'No Appointments Registered Yet.' : 'હજુ સુધી કોઈ એપોઇન્ટમેન્ટ નોંધાયેલું નથી.'}
                    </p>
                    <p className="text-xs text-slate-400">
                      {currentLang === 'en' ? 'Select the Booking Form tab above to reserve a clinic slot.' : 'ઉપર આપેલા નવું રજીસ્ટ્રેશન ટેબ થી નવો સમય બુક કરો.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {myAppointments.map((app) => (
                    <div
                      key={app.id}
                      className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all ${
                        darkMode 
                          ? 'bg-slate-900 border-slate-800 hover:bg-slate-900/85' 
                          : 'bg-white border-slate-150 hover:shadow-md hover:shadow-slate-100'
                      }`}
                    >
                      <div className="text-left flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-650 border border-teal-500/10">
                            {app.id}
                          </span>
                          <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-550 border border-amber-500/10 flex items-center gap-1">
                            <LucideIcon name="check" size={8} />
                            <span>{currentLang === 'en' ? 'Registered' : 'નોંધાયેલ'}</span>
                          </span>
                        </div>

                        <h4 className={`font-display font-bold text-base leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {app.name}
                        </h4>
                        
                        <p className="text-xs text-slate-405 flex items-center gap-1.5 font-sans font-medium">
                          <LucideIcon name="clock" size={13} className="text-teal-500" />
                          <span>{app.date} • {app.time}</span>
                        </p>

                        <p className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {currentLang === 'en' ? 'Treatment' : 'સારવાર'}: <span className="text-teal-600 dark:text-teal-400">{app.treatmentType}</span>
                        </p>

                        {app.notes && (
                          <p className="text-[11px] text-slate-400 font-sans italic leading-none block">
                            " {app.notes} "
                          </p>
                        )}
                      </div>

                      {/* Utility Action Buttons */}
                      <div className="flex gap-2 sm:self-center">
                        <a
                          href={generateWhatsAppDraft(app)}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all"
                          title="Generate WhatsApp Confirmation Draft"
                        >
                          <LucideIcon name="messagesquare" size={14} />
                          <span>{currentLang === 'en' ? 'Send draft' : 'વોટ્સએપ'}</span>
                        </a>

                        <button
                          onClick={() => handleCancelBooking(app.id)}
                          className={`p-2.5 rounded-xl border transition-all text-xs font-bold flex items-center justify-center gap-1 cursor-pointer ${
                            darkMode 
                              ? 'border-slate-800 hover:bg-slate-950 text-rose-400' 
                              : 'border-slate-205 hover:bg-slate-50 text-rose-500'
                          }`}
                          title="Remove Booking Record"
                        >
                          <LucideIcon name="trash2" size={14} />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>

      </div>

      {/* Appointment confirmation screen modal popup */}
      {lastBookedAppointment && (
        <div className="fixed inset-0 z-50 bg-slate-915/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 sm:p-8 rounded-3xl relative text-center border shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900'
          }`}>
            
            <button
              onClick={() => setLastBookedAppointment(null)}
              className="absolute top-4 h-8 w-8 right-4 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-950 rounded-full cursor-pointer text-slate-400"
            >
              <LucideIcon name="x" size={18} />
            </button>

            {/* Success icon animation */}
            <div className="w-16 h-16 rounded-full bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-650 dark:text-teal-400 mx-auto mb-5 border border-teal-500/10">
              <LucideIcon name="smile" size={32} className="animate-pulse" />
            </div>

            <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-tight mb-2 text-slate-905 dark:text-white">
              {LABELS_BY_LANG.appointmentForm.successHeader[currentLang]}
            </h3>
            
            <p className={`font-sans text-xs sm:text-sm leading-relaxed mb-6 ${
              darkMode ? 'text-slate-350' : 'text-slate-600'
            }`}>
              {LABELS_BY_LANG.appointmentForm.successBody[currentLang]}
            </p>

            {/* Booking Details Card summary */}
            <div className={`p-4 rounded-xl text-left border text-xs gap-2 mb-6 ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-150'
            }`}>
              <div className="flex justify-between border-b border-slate-205/10 pb-2 mb-2">
                <span className="text-slate-400 font-sans font-medium uppercase text-[10px]">{currentLang === 'en' ? 'PATIENT' : 'દર્દી'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{lastBookedAppointment.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-205/10 pb-2 mb-2">
                <span className="text-slate-400 font-sans font-medium uppercase text-[10px]">{currentLang === 'en' ? 'SERVICE' : 'સારવારประเภท'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{lastBookedAppointment.treatmentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans font-medium uppercase text-[10px]">{currentLang === 'en' ? 'SCHEDULE SLOT' : 'બુકિંગ સમય'}</span>
                <span className="font-bold text-teal-650 dark:text-teal-400">{lastBookedAppointment.date} - {lastBookedAppointment.time}</span>
              </div>
            </div>

            {/* Actions for User */}
            <div className="flex flex-col gap-2">
              <a
                href={generateWhatsAppDraft(lastBookedAppointment)}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md"
              >
                <LucideIcon name="messagesquare" size={16} />
                <span>{LABELS_BY_LANG.appointmentForm.successCtaWa[currentLang]}</span>
              </a>

              <a
                href={generateEmailDraft(lastBookedAppointment)}
                className={`w-full flex items-center justify-center gap-2 border py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  darkMode ? 'border-slate-800 text-slate-300 hover:bg-slate-950' : 'border-slate-202 text-slate-705 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <LucideIcon name="mail" size={16} />
                <span>{currentLang === 'en' ? 'Send Confirmation via Mail Client' : 'જીમેલ દ્વારા કન્ફર્મ કરો'}</span>
              </a>

              <button
                onClick={() => {
                  setLastBookedAppointment(null);
                  setViewHistory(true);
                }}
                className="mt-2 text-xs font-bold text-teal-600 dark:text-teal-450 hover:underline block cursor-pointer"
              >
                {LABELS_BY_LANG.appointmentForm.successCtaAppList[currentLang]}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
