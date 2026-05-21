import { Language } from '../types';
import { LABELS_BY_LANG } from '../data';
import LucideIcon from './LucideIcon';

interface TechnologyProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Technology({ currentLang, darkMode }: TechnologyProps) {
  const techCards = LABELS_BY_LANG.technology.cards;

  return (
    <section 
      id="technology-practices" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-605 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Clinical Safety Elements' : 'ટેકનોલોજી અને જંતુમુક્ત વાતાવરણ'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-909'
          }`}>
            {LABELS_BY_LANG.technology.sectionTitle[currentLang]}
          </h2>

          <p className={`font-sans text-xs sm:text-sm max-w-xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {LABELS_BY_LANG.technology.subtitle[currentLang]}
          </p>
        </div>

        {/* Infographic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCards.map((card, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl text-left border flex flex-col justify-between transition-colors ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900'
                  : 'bg-slate-50/80 border-slate-150 hover:bg-slate-100/50'
              }`}
            >
              <div>
                {/* Visual Icon */}
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-slate-950 flex items-center justify-center text-teal-605 mb-5 select-none font-sans font-bold">
                  {idx + 1}
                </div>

                <h3 className={`font-display font-extrabold text-sm sm:text-base tracking-tight mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-850'
                }`}>
                  {card.title[currentLang]}
                </h3>

                <p className={`font-sans text-xs sm:text-sm leading-normal ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {card.desc[currentLang]}
                </p>
              </div>

              {/* Verified Badge footnote */}
              <div className="flex items-center gap-1.5 border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-6">
                <LucideIcon name="shieldcheck" size={13} className="text-teal-600 dark:text-teal-400" />
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-teal-650 dark:text-teal-400 leading-none">
                  {currentLang === 'en' ? 'Verified Safety' : 'તબીબી રીતે સુરક્ષિત'}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Sterilization Protocol Illustration Banner */}
        <div className={`mt-16 p-6 sm:p-10 rounded-3xl border text-left flex flex-col md:flex-row items-center justify-between gap-8 ${
          darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-teal-50/60 border-teal-500/10'
        }`}>
          <div className="flex-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wide bg-teal-600/10 text-teal-700 dark:text-teal-300 py-1 px-3 rounded-full mb-3 inline-block">
              {currentLang === 'en' ? 'FDA Standard Sterilization Program' : 'FDA પ્રમાણિત નિયમો'}
            </span>
            <h3 className={`font-display font-black text-xl sm:text-2xl leading-tight mb-2 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}>
              {currentLang === 'en' 
                ? 'Our 10-Step Dental Instrument Sterilization Protocol' 
                : 'જંતુમુક્ત કરવા માટેના અમારા કડક નિયમો'}
            </h3>
            <p className={`font-sans text-xs sm:text-sm leading-relaxed max-w-2xl ${
              darkMode ? 'text-slate-350' : 'text-slate-600'
            }`}>
              {currentLang === 'en'
                ? "Every instrument runs a rigorous pathway: ultrasonic pre-cleaning, chemical disinfection, pouch sealing, vacuum Class-B Autoclave sterilization, and sterile storage. No instrument hits a patient unless it's sealed fresh."
                : "દરેક સાધન અતિશય દબાણ પાત્ર હીટિંગ, કેમિકલ વૉશિંગ અને પેકેજ સીલિંગ માંથી પસાર થાય છે જેથી કોઈ જંતુ કે વાયરસ ફેલાવાનો નજીવો પણ ભય રહેતો નથી."}
            </p>
          </div>
          
          <div className="w-16 h-16 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-lg text-2xl">
            🔬
          </div>
        </div>

      </div>
    </section>
  );
}
