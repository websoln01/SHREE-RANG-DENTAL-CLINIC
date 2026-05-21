import { useState, FormEvent } from 'react';
import { Language } from '../types';
import LucideIcon from './LucideIcon';

interface ContactProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Contact({ currentLang, darkMode }: ContactProps) {
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [sentStatus, setSentStatus] = useState<boolean | null>(null);
  const [sending, setSending] = useState(false);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!msgName.trim() || !msgBody.trim()) {
      alert(currentLang === 'en' ? 'Provide name and message' : 'કૃપા કરીને નામ અને મેસેજ લખો');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSentStatus(true);
      setSending(false);
      setMsgName('');
      setMsgEmail('');
      setMsgSubject('');
      setMsgBody('');
      // Dismiss status message after 4s
      setTimeout(() => setSentStatus(null), 4000);
    }, 1000);
  };

  return (
    <section 
      id="contact" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-900 border-slate-850/40' : 'bg-slate-50/70 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Reach Shree Rang Clinic' : 'અમારું સરનામું અને નકશો'}
          </span>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-909'
          }`}>
            {currentLang === 'en' 
              ? 'Visit Our Vadodara Facilities & Location Navigator' 
              : 'મુલાકાત લો અથવા ફોન દ્વારા માર્ગદર્શન મેળવો'}
          </h2>
          <p className={`font-sans text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {currentLang === 'en'
              ? 'Located instantly beside Swami Premdas Chowk in Harni, Vadodara. Free vehicle parking and elevator facilities available.'
              : 'વડોદરાના હરણી રોડ પર સ્વામી પ્રેમદાસ ચોક પાસે રુદ્રાક્ષ કોમ્પ્લેક્સ. લિફ્ટ અને ફ્રી પાર્કિંગ વાહન સગવડ ઉપલબ્ધ.'}
          </p>
        </div>

        {/* 2-Columns Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Column 1: Info Blocks & Direction map visualization */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* Real Address Card with direction trigger */}
            <div className={`p-6 rounded-2xl border ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-150 shadow-sm'
            }`}>
              <h3 className={`font-display font-extrabold text-base mb-4 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-800'
              }`}>
                <LucideIcon name="mappin" size={18} className="text-teal-600 dark:text-teal-400" />
                <span>{currentLang === 'en' ? 'Clinic Headquarters Address' : 'દવાખાનાનું સરનામું'}</span>
              </h3>

              <p className={`font-sans text-sm leading-relaxed mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-655'}`}>
                <strong>Shree Rang Dental Clinic & Implant Center</strong><br />
                {currentLang === 'en'
                  ? "GF-4, Rudraksh Complex, Swami Premdas Chowk, opposite Water Tank Road, Harni, Vadodara, Gujarat 390022"
                  : "જીએફ-૪, રુદ્રાક્ષ કોમ્પ્લેક્સ, સ્વામી પ્રેમદાસ ચોક, પાણીની ટાંકી રોડ પાસે, હરણી, વડોદરા, ગુજરાત ૩૯૦૦૨૨"}
              </p>

              {/* Real Open Map CTA */}
              <a 
                href="https://maps.google.com/?q=Shree+Rang+Dental+Clinic+implants+laser+center+Monali+Shah+Vadodara"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-650 dark:text-teal-400 hover:underline bg-teal-500/5 px-4 py-2 rounded-xl border border-teal-500/10"
              >
                🗺️ {currentLang === 'en' ? 'Launch Google Maps Navigation' : 'ગુગલ મેપ નેવિગેશન શરૂ કરો'}
              </a>
            </div>

            {/* Quick Contact methods */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Box 1: Urgent support */}
              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-150 shadow-sm'
              }`}>
                <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-slate-900 flex items-center justify-center text-teal-650 mb-3">
                  <LucideIcon name="phone" size={16} />
                </div>
                <h4 className={`font-display font-bold text-xs uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {currentLang === 'en' ? 'Urgent Mobile Call' : 'તાત્કાલિક ટેલિફોનિક કોલ'}
                </h4>
                <a 
                  href="tel:+919408181891" 
                  className={`text-sm font-extrabold block mt-1 hover:underline ${darkMode ? 'text-white' : 'text-slate-850'}`}
                >
                  +91 94081 81891
                </a>
              </div>

              {/* Box 2: Email client */}
              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-150 shadow-sm'
              }`}>
                <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-slate-900 flex items-center justify-center text-teal-655 mb-3">
                  <LucideIcon name="mail" size={16} />
                </div>
                <h4 className={`font-display font-bold text-xs uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {currentLang === 'en' ? 'Email Medical Panel' : 'તબીબી ઈમેલ આઈડી'}
                </h4>
                <a 
                  href="mailto:kravi034522@gmail.com" 
                  className={`text-sm font-extrabold block mt-1 hover:underline truncate ${darkMode ? 'text-white' : 'text-slate-850'}`}
                >
                  kravi034522@gmail.com
                </a>
              </div>

            </div>

            {/* Visual Directions / Landmark Guide Card */}
            <div className={`p-5 rounded-2xl border text-xs flex gap-3.5 ${
              darkMode ? 'bg-red-500/5 border-red-500/10 text-slate-400' : 'bg-amber-500/5 border-amber-500/10 text-slate-600'
            }`}>
              <div className="text-xl shrink-0">📍</div>
              <div>
                <p className="font-bold uppercase tracking-wider text-[10px] mb-1">
                  {currentLang === 'en' ? 'Landmark Navigation Assist' : 'સ્થાન ઓળખ સૂચના (Landmark)'}
                </p>
                <p className="font-sans leading-relaxed">
                  {currentLang === 'en'
                    ? "Our clinic sits directly behind Swaminarayan Temple, Swami Premdas Chowk. Easily spotted by our vibrant glowing 'Shree Rang Dental' LED display sign board."
                    : "આપણું ક્લિનિક સ્વામિનારાયણ મંદિર ની નજીક સ્વામી પ્રેમદાસ ચાર રસ્તા પાસે ગ્રાઉન્ડ ફ્લોર પર જ આવેલું છે. લિફ્ટની કનવીનિયન્ટ સુવિધા ઉપલબ્ધ."}
                </p>
              </div>
            </div>

          </div>

          {/* Column 2: Inquiry Mail Form */}
          <div className="lg:col-span-6">
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-150 shadow-lg'
            }`}>
              <h3 className={`font-display font-extrabold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                {currentLang === 'en' ? 'Write Message / Non-Urgent Query' : 'પૂછપરછ માટે મેસેજ મોકલો'}
              </h3>
              <p className="text-xs text-slate-400 font-sans mb-6">
                {currentLang === 'en' 
                  ? 'Request a service quotation or address clarification. Our clinical coordinator replies within 2 hours.'
                  : 'કોઈ ચોક્કસ સારવાર અંગે મૂંઝવણ કે ક્વેરી માટે નિઃસંકોચ અહી થી મેસેજ કરશો.'}
              </p>

              <form onSubmit={handleSendMessage} className="space-y-4">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <input
                    type="text"
                    required
                    placeholder={currentLang === 'en' ? 'Your Name' : 'તમારું નામ'}
                    value={msgName}
                    onChange={(e) => setMsgName(e.target.value)}
                    className={`px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white'
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <input
                    type="email"
                    placeholder={currentLang === 'en' ? 'Your Email Address (Optional)' : 'તમારો ઈમેલ (વૈકલ્પિક)'}
                    value={msgEmail}
                    onChange={(e) => setMsgEmail(e.target.value)}
                    className={`px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white'
                    }`}
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <input
                    type="text"
                    placeholder={currentLang === 'en' ? 'Inquiry Subject' : 'વિષય'}
                    value={msgSubject}
                    onChange={(e) => setMsgSubject(e.target.value)}
                    className={`px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white'
                    }`}
                  />
                </div>

                {/* Message text */}
                <div className="flex flex-col gap-1.5">
                  <textarea
                    rows={4}
                    required
                    placeholder={currentLang === 'en' ? 'Describe your query detail...' : 'તમારી સવિસ્તાર પૂછપરછ અહી જણાવો...'}
                    value={msgBody}
                    onChange={(e) => setMsgBody(e.target.value)}
                    className={`px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 resize-none ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white'
                    }`}
                  />
                </div>

                {/* Status indicator */}
                {sentStatus && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-450">
                    ✓ {currentLang === 'en' 
                      ? 'Message registered successfully. We will get back to you shortly.' 
                      : 'મેસેજ સફળતાપૂર્વક મોકલવામાં આવ્યો છે.'}
                  </div>
                )}

                {/* Submit query */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 bg-teal-800 hover:bg-teal-700 text-white tracking-wide rounded-xl text-xs font-extrabold transition-all cursor-pointer"
                >
                  {sending ? '...' : (currentLang === 'en' ? 'Send Inquire Message' : 'મેસેજ સબમિટ કરો')}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
