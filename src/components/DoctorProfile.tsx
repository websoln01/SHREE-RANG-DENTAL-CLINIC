import { Language } from '../types';
import { LABELS_BY_LANG, BADGES } from '../data';
import LucideIcon from './LucideIcon';
import drMonaliShahImg from '../assets/images/dr_monali_shah_1779358733781.png';

interface DoctorProfileProps {
  currentLang: Language;
  onNavigateToSection: (sectionId: 'appointment') => void;
  darkMode: boolean;
}

export default function DoctorProfile({ currentLang, onNavigateToSection, darkMode }: DoctorProfileProps) {
  return (
    <section 
      id="doctor" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Our Chief Clinical Specialist' : 'નિષ્ણાત મુખ્ય તબીબ પરામર્શ'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-909'
          }`}>
            {LABELS_BY_LANG.doctorProfile.title[currentLang]}
          </h2>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Doctor Info Card on the Left */}
          <div className="lg:col-span-6 relative">
            <div className={`p-6 sm:p-8 rounded-3xl border text-left shadow-2xl relative overflow-hidden flex flex-col gap-6 ${
              darkMode 
                ? 'bg-slate-900/60 border-slate-800/80' 
                : 'bg-slate-50/50 border-slate-100'
            }`}>
              
              {/* Doctor Details Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-slate-200 dark:border-slate-800/60">
                {/* Doctor Avatar Graphic with Luxury Borders */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-teal-100 dark:bg-teal-950/60 border-2 border-teal-500/20 shadow-md flex items-center justify-center shrink-0">
                  <img 
                    src={drMonaliShahImg} 
                    alt="Dr Monali Shah" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-1 right-1 w-4.5 h-4.5 rounded-full bg-teal-500 border-2 border-white flex items-center justify-center text-white">
                    <LucideIcon name="check" size={10} />
                  </div>
                </div>

                <div className="flex-1 text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider bg-gold-100 text-gold-600 dark:bg-gold-550/20 dark:text-gold-400 mb-2 border border-gold-500/10">
                    👑 {currentLang === 'en' ? 'Chief Dentist' : 'મુખ્ય દંત ચિકિત્સક'}
                  </div>
                  <h3 className={`font-display font-black text-2xl tracking-tight leading-none mb-2 ${
                    darkMode ? 'text-white' : 'text-slate-905'
                  }`}>
                    {LABELS_BY_LANG.doctorProfile.doctorName[currentLang]}
                  </h3>
                  <p className="font-sans text-xs font-bold text-teal-650 dark:text-teal-400">
                    {LABELS_BY_LANG.doctorProfile.qualifications[currentLang]}
                  </p>
                  <p className="font-sans text-[11px] text-slate-400 mt-1 uppercase tracking-widest font-extrabold flex items-center gap-1">
                    <LucideIcon name="award" size={14} className="text-gold-500" />
                    <span>{LABELS_BY_LANG.doctorProfile.experience[currentLang]}</span>
                  </p>
                </div>
              </div>

              {/* Personal statement */}
              <p className={`font-sans text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-655'
              }`}>
                {LABELS_BY_LANG.doctorProfile.introText[currentLang]}
              </p>

              {/* Timing schedule */}
              <div className={`p-4 rounded-xl border ${
                darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-150 shadow-sm'
              }`}>
                <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-wider mb-2 select-none flex items-center gap-2">
                  <LucideIcon name="clock" size={12} className="text-teal-500" />
                  <span>{LABELS_BY_LANG.doctorProfile.timingTitle[currentLang]}</span>
                </h4>
                
                <div className="flex flex-col gap-1.5 font-sans text-xs">
                  <p className={`font-extrabold ${darkMode ? 'text-slate-205' : 'text-slate-800'}`}>
                    {LABELS_BY_LANG.doctorProfile.morningHrs[currentLang]}
                  </p>
                  <p className={`font-extrabold ${darkMode ? 'text-slate-205' : 'text-slate-800'}`}>
                    {LABELS_BY_LANG.doctorProfile.eveningHrs[currentLang]}
                  </p>
                  <p className="font-semibold text-rose-500 block">
                    {LABELS_BY_LANG.doctorProfile.closedDay[currentLang]}
                  </p>
                </div>
              </div>

              {/* Direct router CTA */}
              <button
                onClick={() => onNavigateToSection('appointment')}
                className="w-full text-center bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-4 rounded-xl shadow-md cursor-pointer"
              >
                {currentLang === 'en' ? 'Schedule Consultation with the Doctor' : 'ડોક્ટર સાથે પરામર્શ બુક કરો'}
              </button>

            </div>
          </div>

          {/* Specializations & Trust Badges bento column on the Right */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <div>
              <span className="text-teal-650 dark:text-teal-400 text-xs font-extrabold uppercase tracking-widest block mb-1">
                {currentLang === 'en' ? 'Pioneering Healthcare Brand' : 'મુખ્ય દંત વ્યવસાય કૌશલ્યો'}
              </span>
              <h3 className={`font-display font-bold text-2xl tracking-tight mb-5 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {currentLang === 'en' ? 'Dr Monali Shah\'s Core Focus Areas' : 'દવાના ક્ષેત્રમાં મુખ્ય પકડ અને મકસદ'}
              </h3>
            </div>

            {/* Specialties bullet grid */}
            <div className="flex flex-col gap-3 mb-6">
              {LABELS_BY_LANG.doctorProfile.specialties.map((spec, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-teal-600 shrink-0">
                    <LucideIcon name="star" size={13} className="fill-current" />
                  </div>
                  <span className={`font-sans text-xs sm:text-sm font-semibold tracking-normal ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {spec[currentLang]}
                  </span>
                </div>
              ))}
            </div>

            {/* Interactive horizontal display cards for Badges */}
            <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-wider mb-1">
              {currentLang === 'en' ? 'Guaranteed Trust & Safety Badges' : 'આરોગ્ય અને સુવિધા પ્રમાણીકરણ'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BADGES.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border flex gap-3 text-left transition-colors ${
                    darkMode
                      ? 'bg-slate-900/40 border-slate-800 hover:bg-slate-900'
                      : 'bg-slate-50 border-slate-150 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-slate-950 flex items-center justify-center text-teal-600 shrink-0">
                    <LucideIcon name={badge.icon} size={16} />
                  </div>
                  <div>
                    <h5 className={`font-display font-bold text-xs ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {badge.title[currentLang]}
                    </h5>
                    <p className="font-sans text-[10px] sm:text-xs text-slate-400 leading-normal mt-0.5">
                      {badge.desc[currentLang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
