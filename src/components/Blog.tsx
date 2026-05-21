import { useState } from 'react';
import { Language, BlogPost } from '../types';
import { BLOGS } from '../data';
import LucideIcon from './LucideIcon';

interface BlogProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Blog({ currentLang, darkMode }: BlogProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Gather unique categories
  const categories = ['all', ...Array.from(new Set(BLOGS.map(post => post.category.en)))];

  const filteredBlogs = activeCategory === 'all'
    ? BLOGS
    : BLOGS.filter(post => post.category.en === activeCategory);

  const getLocalizedCategory = (catEn: string) => {
    if (catEn === 'all') return currentLang === 'en' ? 'All Tips' : 'બધા બ્લોગ';
    const post = BLOGS.find(b => b.category.en === catEn);
    return post ? post.category[currentLang] : catEn;
  };

  return (
    <section 
      id="blog" 
      className={`py-20 border-t transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-teal-600 dark:text-teal-450 text-sm font-extrabold uppercase tracking-widest block">
            {currentLang === 'en' ? 'Educating Our Patients' : 'અમારું ઓરલ હેલ્થ બ્લોગ'}
          </span>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {currentLang === 'en' 
              ? 'Expert Dental Health Tips & Medical Insights' 
              : 'દાંત સંબંધિત સંભાળ અને ઉપયોગી માર્ગદર્શન ટિપ્સ'}
          </h2>
          <p className={`font-sans text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {currentLang === 'en'
              ? 'Stay informed with standard dental advice and wisdom curated personally by chief surgeon Dr Monali Shah.'
              : 'મારા પૂર્વજ્ઞાન અને જાગરૂકતા આશયથી લખાયેલા દૈનિક ઓરલ હાઈજીન વડોદરા દર્દી બ્લોગ.'}
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`py-1.5 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-teal-700 text-white shadow-md'
                  : darkMode
                  ? 'bg-slate-900 text-slate-300 hover:bg-slate-850 hover:text-white border border-slate-800'
                  : 'bg-slate-50 text-slate-650 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {getLocalizedCategory(cat)}
            </button>
          ))}
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBlogs.map((post) => (
            <article 
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:-translate-y-1 duration-300 group ${
                darkMode 
                  ? 'bg-slate-900/60 border-slate-800/80 hover:border-teal-500/20' 
                  : 'bg-slate-50/50 border-slate-150 hover:bg-white hover:border-teal-500/10 hover:shadow-xl'
              }`}
            >
              <div>
                {/* Visual Image */}
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title[currentLang]} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-teal-800/90 backdrop-blur-sm text-white px-3 py-1 rounded-full border border-white/10">
                      {post.category[currentLang]}
                    </span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 text-left">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 font-sans mb-3 font-semibold">
                    <span>{post.date}</span>
                    <span className="opacity-40">•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className={`font-display font-bold text-lg sm:text-xl tracking-tight leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors mb-3 ${
                    darkMode ? 'text-white' : 'text-slate-850'
                  }`}>
                    {post.title[currentLang]}
                  </h3>

                  <p className={`font-sans text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {post.excerpt[currentLang]}
                  </p>
                </div>
              </div>

              {/* Read button tag */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-100/10 dark:border-slate-800/40 flex items-center justify-between">
                <span className="text-xs font-bold font-sans text-teal-650 dark:text-teal-400 group-hover:underline">
                  {currentLang === 'en' ? 'Read Complete Post ->' : 'આખો લેખ વાંચો ->'}
                </span>
                <span className="text-xs text-slate-400 font-sans">
                  {currentLang === 'en' ? `Written by Dr. Shah` : 'ડો. શાહ દ્વારા લેખિત'}
                </span>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Full Modal Reading Popup */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className={`w-full max-w-2xl rounded-3xl p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[92vh] text-left border ${
              darkMode ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 dark:bg-slate-950 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <LucideIcon name="x" size={18} />
            </button>

            {/* Header category */}
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest bg-teal-500/10 text-teal-700 dark:text-teal-400 px-3 py-1 rounded-full mb-3">
              {selectedPost.category[currentLang]}
            </span>

            {/* Title */}
            <h3 className="font-display font-black text-xl sm:text-2xl leading-tight text-slate-905 dark:text-white mb-3">
              {selectedPost.title[currentLang]}
            </h3>

            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-slate-400 font-sans mb-6 pb-4 border-b border-slate-150/10 dark:border-slate-800/40 font-semibold">
              <span>{selectedPost.date}</span>
              <span className="opacity-40">•</span>
              <span>{selectedPost.readTime}</span>
              <span className="opacity-40">•</span>
              <span>{currentLang === 'en' ? 'Verified by Surgeon' : 'તબીબી રીતે ચકાસાયેલ'}</span>
            </div>

            {/* Image banner inside */}
            <div className="h-64 sm:h-80 rounded-2xl overflow-hidden mb-6">
              <img 
                src={selectedPost.image} 
                alt="Banner article" 
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Article Content Paragraphs */}
            <div className="space-y-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-655 dark:text-slate-300">
              {selectedPost.content.map((p, idx) => (
                <p key={idx} className="indent-4">
                  {p[currentLang]}
                </p>
              ))}
            </div>

            {/* Disclaimer */}
            <div className={`mt-8 p-4 rounded-xl border italic text-[11px] ${
              darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-201 text-slate-500'
            }`}>
              ⚠️ {currentLang === 'en'
                ? "Disclaim: This clinical post is intended for dental knowledge amplification in patients and does not override certified emergency dentist operations."
                : "ડિસ્ક્લેમર: આ લેખ ફક્ત દર્દીઓના સામાન્ય જ્ઞાન માટે છે, અને ડુંગળી/ઇલાજ અથવા આપત્તિકાલીન નિષ્ણાત સારવારનો સચોટ વિકલ્પ નથી."}
            </div>

            {/* Close footer button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2.5 bg-teal-800 text-white rounded-xl text-xs font-bold hover:bg-teal-705 tracking-wide cursor-pointer"
              >
                {currentLang === 'en' ? 'Back to Tips' : 'દૂર કરો'}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
