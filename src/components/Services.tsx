import { useState } from 'react';
import { Language, Service } from '../types';
import { SERVICES } from '../data';
import LucideIcon from './LucideIcon';

interface ServicesProps {
  currentLang: Language;
  onBookService: (serviceTitle: string) => void;
  darkMode: boolean;
}

export default function Services({ currentLang, onBookService, darkMode }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleOpenDetail = (srv: Service) => {
    setSelectedService(srv);
  };

  const handleCloseDetail = () => {
    setSelectedService(null);
  };

  return (
    <section 
      id="services" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-900 border-slate-805/40' : 'bg-slate-50/70 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Painless Elite Treatments' : 'સ્પેશિયલાઇઝડ ડેન્ટલ સારવાર'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {currentLang === 'en' 
              ? 'Our Comprehensive Dental Services & Interventions' 
              : 'તમામ પ્રકારની આધુનિક સગવડો એક જ છત નીચે'}
          </h2>

          <p className={`font-sans text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {currentLang === 'en'
              ? 'From aesthetic smile facelifts to bio-compatible structural dental implantations, choose a path for an exquisite lifestyle.'
              : 'કુદરતી સ્મિત પાછું મેળવવા અથવા પીડાથી કાયમી રાહત મેળવવા માટે નીચેની સારવારની માહિતી મેળવો.'}
          </p>
        </div>

        {/* 12 Services Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              onClick={() => handleOpenDetail(srv)}
              className={`p-6 rounded-2xl flex flex-col justify-between text-left border cursor-pointer transition-all hover:-translate-y-1.5 duration-300 group ${
                darkMode
                  ? 'bg-slate-950/80 hover:bg-slate-950 border-slate-800 hover:border-teal-500/30'
                  : 'bg-white hover:bg-white border-slate-150 hover:border-teal-500/20 hover:shadow-xl hover:shadow-slate-100'
              }`}
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-slate-900 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-5 group-hover:scale-110 transition-transform">
                  <LucideIcon name={srv.icon} size={22} className="group-hover:animate-pulse" />
                </div>

                <h3 className={`font-display font-bold text-base tracking-tight mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors ${
                  darkMode ? 'text-white' : 'text-slate-800'
                }`}>
                  {srv.title[currentLang]}
                </h3>

                <p className={`font-sans text-xs leading-relaxed line-clamp-3 mb-4 ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {srv.description[currentLang]}
                </p>
              </div>

              {/* Card Footer detail callout */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-2">
                <span className="text-[10px] font-sans font-extrabold uppercase text-slate-400 dark:text-slate-500 leading-none">
                  {currentLang === 'en' ? 'More Info' : 'વધુ માહિતી'}
                </span>
                
                <span className="text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform">
                  <LucideIcon name="chevronright" size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Expanded Treatment Detail Sheet (Interactive Modal) */}
      {selectedService && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleCloseDetail}
        >
          <div 
            className={`w-full max-w-xl rounded-2xl p-6 md:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] text-left border ${
              darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-100'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close trigger */}
            <button
              onClick={handleCloseDetail}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-800 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <LucideIcon name="x" size={18} />
            </button>

            {/* Icon & Title */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-slate-950 flex items-center justify-center text-teal-650 dark:text-teal-400">
                <LucideIcon name={selectedService.icon} size={28} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 block mb-0.5">
                  {currentLang === 'en' ? 'Shree Rang Care Guidelines' : 'નિષ્ણાત પરામર્શ અને માર્ગદર્શન'}
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-slate-905 dark:text-white">
                  {selectedService.title[currentLang]}
                </h3>
              </div>
            </div>

            {/* Summary description */}
            <p className={`font-sans text-sm sm:text-base leading-relaxed mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 ${
              darkMode ? 'text-slate-350' : 'text-slate-600'
            }`}>
              {selectedService.description[currentLang]}
            </p>

            {/* Scientific details */}
            <div className="mb-6">
              <h4 className="font-display font-extrabold text-sm mb-3 uppercase tracking-wider text-slate-400">
                {currentLang === 'en' ? 'Core Clinical Value Checklist' : 'સારવારના મુખ્ય લાભો'}
              </h4>
              <div className="flex flex-col gap-3">
                {selectedService.fullDetails.map((detail, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/60 mt-0.5 flex items-center justify-center text-teal-650 dark:text-teal-400 shrink-0">
                      <LucideIcon name="check" size={12} />
                    </div>
                    <p className={`font-sans text-xs sm:text-sm leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-705'
                    }`}>
                      {detail[currentLang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Estimates section */}
            <div className={`grid grid-cols-2 gap-4 p-4 rounded-xl border ${
              darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-150'
            } mb-6`}>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 select-none">
                  {currentLang === 'en' ? 'Typical Session Duration' : 'અંદાજીત જરૂરી સમય'}
                </span>
                <span className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {selectedService.duration ? selectedService.duration : '30-45 Mins'}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 select-none">
                  {currentLang === 'en' ? 'Standard Price Range' : 'સ્ટાન્ડર્ડ ચાર્જ મર્યાદા'}
                </span>
                <span className="text-sm font-extrabold text-teal-600 dark:text-teal-400">
                  {selectedService.priceRange ? selectedService.priceRange : 'Standard Charge'}
                </span>
              </div>
            </div>

            {/* Direct scheduling router */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onBookService(selectedService.title.en);
                  handleCloseDetail();
                }}
                className="flex-1 text-center bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-semibold py-3 px-4 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                {currentLang === 'en' ? 'Book Appointment for this' : 'સારવાર બુક કરો'}
              </button>

              <button
                onClick={handleCloseDetail}
                className={`px-5 py-3 rounded-xl border font-semibold text-xs xs:text-sm transition-all cursor-pointer ${
                  darkMode ? 'border-slate-800 text-slate-300 hover:bg-slate-950' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {currentLang === 'en' ? 'Close Guide' : 'બંધ કરો'}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
