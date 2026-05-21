import { useState } from 'react';
import { Language } from '../types';
import { TESTIMONIALS } from '../data';
import LucideIcon from './LucideIcon';

interface TestimonialsProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Testimonials({ currentLang, darkMode }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const length = TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex(activeIndex === 0 ? length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    setActiveIndex(activeIndex === length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <section 
      id="testimonials" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-900 border-slate-850/40' : 'bg-slate-50/70 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Verified Patient Feedback' : 'દર્દીઓના સાચા અભિપ્રાયો (Reviews)'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-909'
          }`}>
            {currentLang === 'en' 
              ? 'What Our Patients Say About Shree Rang Dental Clinic' 
              : 'ડો. મોનાલી શાહ અંગે દર્દીઓના વડોદરાથી પ્રતિસાદો'}
          </h2>
          
          {/* Rating overview review box snippet */}
          <div className="inline-flex self-center mx-auto items-center gap-1.5 bg-white dark:bg-slate-950 px-4 py-2 mt-4 rounded-full border border-slate-201/10 shadow-sm text-xs font-semibold">
            <span className="text-yellow-500">★★★★★</span>
            <span className={`${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              4.8 / 5 Rating (Based on 58+ Detailed Patient Google Local Map Reviews)
            </span>
          </div>
        </div>

        {/* Carousel slide card */}
        <div className="max-w-4xl mx-auto relative px-2">
          
          {/* Quote bubble container */}
          <div className={`p-6 sm:p-12 rounded-3xl border transition-all text-left relative min-h-[250px] shadow-xl flex flex-col justify-between ${
            darkMode 
              ? 'bg-slate-950/80 border-slate-800' 
              : 'bg-white border-slate-150'
          }`}>
            
            {/* Massive styled decorative quote icon */}
            <span className="absolute top-4 right-8 font-serif leading-none text-7xl sm:text-9xl text-teal-500/10 select-none">
              “
            </span>

            <div className="flex flex-col gap-4">
              {/* Star Rating row */}
              <div className="flex items-center gap-1 text-yellow-500">
                {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, idx) => (
                  <span key={idx}>
                    <LucideIcon name="star" size={16} className="fill-current" />
                  </span>
                ))}
              </div>

              {/* Review Text */}
              <blockquote className={`font-sans text-sm sm:text-lg leading-relaxed font-medium italic ${
                darkMode ? 'text-slate-205' : 'text-slate-705'
              }`}>
                "{TESTIMONIALS[activeIndex].review[currentLang]}"
              </blockquote>
            </div>

            {/* Profile Avatar & Treatment Label */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-6 mt-8 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                {/* Seed-based visual initials badge */}
                <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-slate-900 border border-teal-500/10 flex items-center justify-center font-display font-extrabold text-sm text-teal-650 dark:text-teal-400">
                  {TESTIMONIALS[activeIndex].name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className={`font-display font-black text-sm pr-1 ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                    {TESTIMONIALS[activeIndex].name}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-400">
                    {currentLang === 'en' ? 'Verified Patient' : 'ચકાસાયેલ દર્દી'}
                  </p>
                </div>
              </div>

              {/* Treatment Category Tag */}
              <div className="inline-flex items-center gap-1 bg-teal-50 dark:bg-teal-955/35 text-teal-800 dark:text-teal-350 px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border border-teal-500/10">
                🏷️ {TESTIMONIALS[activeIndex].treatment[currentLang]}
              </div>
            </div>

          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={handlePrev}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                darkMode 
                  ? 'border-slate-800 hover:bg-slate-900 text-white hover:border-slate-500' 
                  : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-700 hover:border-slate-350 shadow-sm'
              }`}
              title="Previous Review"
            >
              <LucideIcon name="chevronleft" size={18} />
            </button>

            {/* Dash Indicators */}
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === i ? 'w-6 bg-teal-605' : 'w-2 bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                darkMode 
                  ? 'border-slate-800 hover:bg-slate-900 text-white hover:border-slate-500' 
                  : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-700 hover:border-slate-350 shadow-sm'
              }`}
              title="Next Review"
            >
              <LucideIcon name="chevronright" size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
