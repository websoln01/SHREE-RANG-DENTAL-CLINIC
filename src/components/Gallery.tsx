import { useState } from 'react';
import { Language, BeforeAfterCase, GalleryItem } from '../types';
import { BEFORE_AFTER_CASES, CLINIC_GALLERY } from '../data';
import LucideIcon from './LucideIcon';

interface GalleryProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Gallery({ currentLang, darkMode }: GalleryProps) {
  // Gallery Filtering
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'treatment' | 'equipment' | 'smile'>('all');
  
  // Lightbox View State
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState<string>('');

  // Before/After comparison toggle
  const [activeBACase, setActiveBACase] = useState<BeforeAfterCase>(BEFORE_AFTER_CASES[0]);
  const [baSliderVal, setBaSliderVal] = useState(50); // percentage split

  const filteredGallery = activeFilter === 'all' 
    ? CLINIC_GALLERY 
    : CLINIC_GALLERY.filter(item => item.category === activeFilter);

  const filterTabs = [
    { value: 'all', label: { en: 'All Media', gu: 'બધા ફોટા' } },
    { value: 'smile', label: { en: 'Smiles', gu: 'નવું સ્મિત' } },
    { value: 'interior', label: { en: 'Clinic Rooms', gu: 'ક્લિનિક લોન્જ' } },
    { value: 'equipment', label: { en: 'Advanced Tech', gu: 'જંતુમુક્ત મશીનો' } },
    { value: 'treatment', label: { en: 'Treatments', gu: 'સારવાર રૂમ' } }
  ] as const;

  return (
    <section 
      id="gallery" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-400 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Clinical Smiles & Interiors' : 'સ્માઇલ ટ્રાન્સફોર્મેશન ગેલેરી'}
          </span>
          
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-909'
          }`}>
            {currentLang === 'en' 
              ? 'Our Smile Makeover Gallery & Before/After Comparison' 
              : 'દાંતની સુંદર ક્રાંતિ અને સંતુષ્ટ પરિણામો'}
          </h2>

          <p className={`font-sans text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-450' : 'text-slate-500'
          }`}>
            {currentLang === 'en'
              ? 'Preview actual certified orthodontic and laser-whitening outcomes of Dr Monali Shah, along with our fully sterilized premium Vadodara facility.'
              : 'શ્રી રંગ દાંતના દવાખાનામાં થતી અદભુત રૈખિક લાઈવ સારવારના ફોટા અને કમ્પેરિસન ગાઈડ.'}
          </p>
        </div>

        {/* 1. BEFORE / AFTER COMPARISON SLIDER ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left panel: Case Selector */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div>
              <span className="text-gold-500 text-xs font-extrabold uppercase tracking-wider block mb-1">
                {currentLang === 'en' ? 'Slide Patient Cases' : 'દર્દી રીકેપ રિપોર્ટ્સ'}
              </span>
              <h3 className={`font-display font-extrabold text-2xl tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {currentLang === 'en' ? 'Real Time Before/After Transformations' : 'સ્મિત માં અદભુત પ્રગતિ વિગતો'}
              </h3>
            </div>

            {/* Cases Tab list */}
            <div className="flex flex-col gap-2.5">
              {BEFORE_AFTER_CASES.map((caseItem) => (
                <button
                  key={caseItem.id}
                  onClick={() => {
                    setActiveBACase(caseItem);
                    setBaSliderVal(50);
                  }}
                  className={`w-full text-left p-4 rounded-xl border flex flex-col gap-1 transition-all cursor-pointer ${
                    activeBACase.id === caseItem.id
                      ? 'bg-teal-600 border-teal-600 text-white shadow-lg shadow-teal-600/10'
                      : darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-150 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-display font-extrabold text-sm sm:text-base leading-none">
                    {caseItem.title[currentLang]}
                  </span>
                  <span className={`text-[10px] sm:text-xs leading-normal font-sans opacity-80 ${
                    activeBACase.id === caseItem.id ? 'text-teal-50' : 'text-slate-400'
                  }`}>
                    {caseItem.description[currentLang]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: Active Comparison Slider with interactive input range */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Visual Header indicators */}
            <div className="w-full max-w-xl flex justify-between px-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                ⬅️ {currentLang === 'en' ? 'Before Treatment' : 'સારવાર પહેલા (Before)'}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                {currentLang === 'en' ? 'After Treatment' : 'સારવાર પછી (After)'} ➡️
              </span>
            </div>

            {/* Slider frame */}
            <div className="relative w-full max-w-xl h-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 select-none">
              
              {/* After Image underneath */}
              <img
                src={activeBACase.afterImg}
                alt="Dental Treatment After"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Before Image on top, cropped using clip-path or width based on slider val */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${baSliderVal}%` }}
              >
                <img
                  src={activeBACase.beforeImg}
                  alt="Dental Treatment Before"
                  className="absolute inset-0 w-full h-[320px] sm:h-[384px] object-cover max-w-none"
                  style={{ width: '576px' }} // fixed maximum width to keep alignment constant
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Slider Drag Line */}
              <div 
                className="absolute inset-y-0 w-1 bg-white cursor-pointer flex items-center justify-center pointer-events-none"
                style={{ left: `${baSliderVal}%` }}
              >
                <div className="w-10 h-10 rounded-full bg-teal-650 text-white flex items-center justify-center shadow-lg border border-white">
                  ⚡
                </div>
              </div>

              {/* Hidden drag input overlaid */}
              <input
                type="range"
                min="0"
                max="100"
                value={baSliderVal}
                onChange={(e) => setBaSliderVal(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />

            </div>

            {/* Instruction footnote */}
            <p className="text-[11px] text-slate-400 text-center mt-3 leading-none italic select-none">
              ℹ️ {currentLang === 'en' ? 'Drag slider handles Left/Right to comparison details.' : 'વચ્ચેની લાઇન પકડીને આડી તરફ ખેંચવાથી તફાવત જોઈ શકાશે.'}
            </p>

          </div>

        </div>

        {/* 2. REGULAR INTERMEDIATE LIGHTBOX GALLERY AND FLTTERS */}
        <div className="border-t border-slate-100 dark:border-slate-850/60 pt-16">
          
          <h3 className={`font-display font-extrabold text-xl sm:text-2xl tracking-tight text-center mb-6 ${
            darkMode ? 'text-white' : 'text-slate-850'
          }`}>
            {currentLang === 'en' ? 'Interactive Media & Clinic Walkthrough' : 'અમારા ક્લિનિક રૂમ અને કાળજી સંગ્રહ'}
          </h3>

          {/* Filtering Tab controls */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`py-1.5 px-4 rounded-full text-xs font-bold tracking-normal transition-all cursor-pointer ${
                  activeFilter === tab.value
                    ? 'bg-teal-600 text-white shadow-md'
                    : darkMode
                    ? 'bg-slate-900 text-slate-350 hover:bg-slate-850 hover:text-white border border-slate-800'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-transparent'
                }`}
              >
                {tab.label[currentLang]}
              </button>
            ))}
          </div>

          {/* Gallery Media Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setLightboxImg(item.image);
                  setLightboxTitle(item.title[currentLang]);
                }}
                className={`relative rounded-xl overflow-hidden group border cursor-pointer ${
                  darkMode ? 'border-slate-802' : 'border-slate-150'
                }`}
              >
                {/* Visual */}
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title[currentLang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white text-xs font-bold font-sans">
                      🔍 {currentLang === 'en' ? 'Zoom Picture' : 'પોઝીશન મોટું ક્લિક કરો'}
                    </p>
                  </div>
                </div>

                {/* Footer labels */}
                <div className={`p-4 text-left border-t ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50/50 border-slate-100'
                }`}>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-teal-600 dark:text-teal-400">
                    {item.category}
                  </span>
                  <h4 className={`font-display font-bold text-xs sm:text-sm truncate leading-tight mt-0.5 ${
                    darkMode ? 'text-white' : 'text-slate-800'
                  }`}>
                    {item.title[currentLang]}
                  </h4>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* LIGHTBOX COMPACT PHOTO VIEWER */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          {/* Close cross trigger */}
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white z-50 transition-colors border border-slate-700 cursor-pointer"
          >
            <LucideIcon name="x" size={20} />
          </button>

          {/* High resolution Image wrapper */}
          <div className="max-w-4xl max-h-[75vh] relative flex items-center justify-center">
            <img
              src={lightboxImg}
              alt="High Resolution Clinic Sample"
              className="max-w-full max-h-[70vh] rounded-xl object-contain select-none shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-white font-display font-extrabold text-sm sm:text-base text-center mt-5 uppercase tracking-wide bg-teal-605/30 px-5 py-2 rounded-full border border-teal-500/10">
            {lightboxTitle}
          </p>
        </div>
      )}

    </section>
  );
}
