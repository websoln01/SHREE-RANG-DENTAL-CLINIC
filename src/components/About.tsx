import { Language } from '../types';
import { CLINIC_STATS, LABELS_BY_LANG } from '../data';
import LucideIcon from './LucideIcon';

interface AboutProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function About({ currentLang, darkMode }: AboutProps) {
  return (
    <section 
      id="about" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Gujarati Welcome Sub-ribbon */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Welcome to Shree Rang Dental' : 'શ્રી રંગ દાંતના દવાખાનામાં આપનું સ્વાગત છે'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {LABELS_BY_LANG.aboutSection.title[currentLang]}
          </h2>

          <div className="inline-block mx-auto bg-teal-50 dark:bg-teal-955/35 text-teal-800 dark:text-teal-350 px-4 py-1.5 rounded-full text-xs font-semibold border border-teal-500/10">
            {currentLang === 'en' ? 'શ્રી રંગ ડેન્ટલ ક્લિનિકમાં આપનું સ્વાગત છે' : 'Welcome to Dr Monali Shah\'s Clinic'}
          </div>
        </div>

        {/* Content Layout GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Info Narratives */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <h3 className={`font-display font-bold text-xl sm:text-2xl tracking-normal ${
              darkMode ? 'text-teal-400' : 'text-teal-800'
            }`}>
              {LABELS_BY_LANG.aboutSection.subtitle[currentLang]}
            </h3>

            <p className={`font-sans text-sm sm:text-base leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {LABELS_BY_LANG.aboutSection.paragraph1[currentLang]}
            </p>

            <p className={`font-sans text-sm sm:text-base leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-650'
            }`}>
              {LABELS_BY_LANG.aboutSection.paragraph2[currentLang]}
            </p>

            {/* Quick value flags */}
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <LucideIcon name="check" size={13} />
                </div>
                <span className={`text-xs font-bold leading-none ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {currentLang === 'en' ? 'Highly Sterilized Setup' : '૧૦૦% સેનિટાઈઝડ વાતાવરણ'}
                </span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <LucideIcon name="check" size={13} />
                </div>
                <span className={`text-xs font-bold leading-none ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {currentLang === 'en' ? 'No-Hassle Elevator Access' : 'લિફ્ટ સગવડ ઉપલબ્ધ'}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <LucideIcon name="check" size={13} />
                </div>
                <span className={`text-xs font-bold leading-none ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {currentLang === 'en' ? 'Cosmetic Smile Designing' : 'સ્માઇલ ડિઝાઇન સ્પેશિયાલિસ્ટ'}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <LucideIcon name="check" size={13} />
                </div>
                <span className={`text-xs font-bold leading-none ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {currentLang === 'en' ? 'Biocompatible Titanium Implants' : 'બાયો-ઇમ્પ્લાન્ટ ટેકનિક'}
                </span>
              </div>
            </div>

          </div>

          {/* Stats Cards Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {CLINIC_STATS.map((stat, i) => (
              <div
                key={stat.label.en}
                className={`p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all border group ${
                  darkMode
                    ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900'
                    : 'bg-slate-50/80 border-slate-100 hover:bg-slate-100/50'
                } ${i === 1 || i === 3 ? 'translate-y-0 lg:translate-y-4' : ''}`}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4 group-hover:scale-110 transition-transform">
                  <LucideIcon name={stat.icon} size={24} />
                </div>
                
                <span className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {stat.value}
                </span>

                <span className={`font-sans text-xs font-semibold leading-normal ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {stat.label[currentLang]}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
