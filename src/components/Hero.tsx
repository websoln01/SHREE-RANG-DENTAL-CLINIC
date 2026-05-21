import { Language } from '../types';
import { COMMON_TEXTS } from '../data';
import LucideIcon from './LucideIcon';

interface HeroProps {
  currentLang: Language;
  onNavigateToSection: (sectionId: 'appointment' | 'contact') => void;
  darkMode: boolean;
}

export default function Hero({ currentLang, onNavigateToSection, darkMode }: HeroProps) {
  
  const generateWhatsAppHref = () => {
    const textMsg = encodeURIComponent(
      currentLang === 'en'
        ? "Hello Dr. Monali Shah! I am visiting your Shree Rang Dental Clinic website and would like to request a consultation. Please guide me."
        : "નમસ્તે ડો. મોનાલી શાહ! હું આપની શ્રી રંગ ડેન્ટલ ક્લિનિક વેબસાઇટ પરથી સંપર્ક કરી રહ્યો/રહી છું અને દાંતની તપાસ માટે વિનંતિ કરવા માંગુ છું."
    );
    return `https://wa.me/919408181891?text=${textMsg}`;
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden"
    >
      {/* Dynamic Background Pattern & Soft Glowing Accents */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse ${
          darkMode ? 'bg-teal-900/40' : 'bg-teal-300'
        }`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-95 rounded-full mix-blend-multiply filter blur-3xl opacity-15 ${
          darkMode ? 'bg-teal-950/40' : 'bg-gold-200'
        }`} />
        
        {/* Subtle geometric medical mesh */}
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Emergency Dental Assistance Banner (High Impact Ribbon) */}
      <div className="relative z-10 w-full bg-gradient-to-r from-red-600 via-rose-600 to-red-650 text-white font-sans text-xs md:text-sm font-semibold py-3 px-4 shadow-md text-center flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3">
        <div className="flex items-center gap-1.5">
          <LucideIcon name="alertcircle" size={16} className="animate-bounce" />
          <span>{COMMON_TEXTS.emergencyLabel[currentLang]}</span>
        </div>
        <span className="hidden sm:inline opacity-60">|</span>
        <a href="tel:+919408181891" className="underline hover:text-rose-100 font-bold transition-all flex items-center gap-1">
          <LucideIcon name="phone" size={13} />
          <span>+91 94081 81891</span>
        </a>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Hero Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          {/* Badge */}
          <div className="inline-flex self-start items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-teal-500/10 bg-teal-50 text-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
            <LucideIcon name="usercheck" size={13} className="text-teal-650 dark:text-teal-400" />
            <span>{COMMON_TEXTS.womenOwnedBadge[currentLang]}</span>
          </div>

          <h1 className={`font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-905'
          }`}>
            {currentLang === 'en' ? (
              <>
                Creating <span className="text-teal-600 dark:text-teal-400">Healthy & Beautiful</span> Smiles
              </>
            ) : (
              <>
                તમારા દાંતની <span className="text-teal-600 dark:text-teal-400">સંપૂર્ણ કાળજી અને આદર્શ</span> સરહદ
              </>
            )}
          </h1>

          <p className={`font-sans text-base sm:text-lg leading-relaxed max-w-2xl ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            {COMMON_TEXTS.subTagline[currentLang]}
          </p>

          {/* Quick Stats Grid underneath tagline */}
          <div className="grid grid-cols-2 xs:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/60 mt-3">
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-display text-teal-600 dark:text-teal-400">4.8 ★</span>
              <span className="text-[11px] font-sans text-slate-400">58+ Direct Reviews</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-display text-slate-800 dark:text-slate-200">100%</span>
              <span className="text-[11px] font-sans text-slate-400">Hygienic Sterilized</span>
            </div>
            <div className="flex flex-col col-span-2 xs:col-span-1">
              <span className="text-2xl font-bold font-display text-teal-600 dark:text-teal-400">Painless</span>
              <span className="text-[11px] font-sans text-slate-400">Laser & Rotary RCT</span>
            </div>
          </div>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              onClick={() => onNavigateToSection('appointment')}
              className="flex items-center gap-2.5 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-sans text-sm font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-teal-605/20 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <LucideIcon name="calendar" size={16} />
              <span>{COMMON_TEXTS.ctaBook[currentLang]}</span>
            </button>

            <a
              href={generateWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans text-sm font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/10 transition-all hover:scale-[1.02]"
            >
              <LucideIcon name="messagesquare" size={16} />
              <span>{COMMON_TEXTS.ctaWhatsApp[currentLang]}</span>
            </a>

            <a
              href="tel:+919408181891"
              className={`flex items-center gap-2.5 border font-sans text-sm font-bold py-3.5 px-6 rounded-xl transition-all hover:scale-[1.02] ${
                darkMode
                  ? 'border-slate-700 hover:border-slate-500 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-250 hover:border-slate-350 text-slate-705 hover:bg-slate-50'
              }`}
            >
              <LucideIcon name="phone" size={16} />
              <span>{COMMON_TEXTS.ctaCall[currentLang]}</span>
            </a>
          </div>

        </div>

        {/* Hero Right Visual Column */}
        <div className="lg:col-span-5 relative flex justify-center">
          
          {/* Main Visual Card Container */}
          <div className={`relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl p-4 md:p-6 border transition-all ${
            darkMode 
              ? 'bg-slate-900/60 border-slate-800/80' 
              : 'bg-white/80 border-slate-100'
          }`}>
            
            {/* Visual Glass Header overlay */}
            <div className="relative h-64 rounded-xl overflow-hidden mb-5">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80" 
                alt="Shree Rang Dental Clinic Interior" 
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <span className="text-white text-xs font-semibold uppercase tracking-wider bg-teal-600/90 px-2.5 py-1 rounded">
                  {currentLang === 'en' ? 'Vadodara Clinic' : 'વડોદરા શાખા'}
                </span>
              </div>
            </div>

            {/* Clinic dynamic highlights overlay */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <LucideIcon name="award" size={18} />
                </div>
                <div className="flex-1 text-left">
                  <h4 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {currentLang === 'en' ? 'Clinical Rating' : 'આરોગ્ય રેટિંગ'}
                  </h4>
                  <p className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    4.8 ★ <span className="font-sans font-normal text-xs text-slate-400">(58 Verified Patient Reviews)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                <div className="w-9 h-9 rounded-full bg-yellow-50 dark:bg-yellow-950/40 flex items-center justify-center text-yellow-600 dark:text-yellow-405">
                  <LucideIcon name="shield" size={18} />
                </div>
                <div className="flex-1 text-left">
                  <h4 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {currentLang === 'en' ? 'Chief Specialist' : 'તબીબી સંચાલક'}
                  </h4>
                  <p className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                    Dr Monali Shah, B.D.S.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating absolute tooth element */}
            <div className="absolute -top-6 -right-6 w-14 h-14 rounded-xl bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-teal-500 border border-slate-100 dark:border-slate-700 animate-bounce">
              <LucideIcon name="smile" size={28} />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
