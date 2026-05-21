import { useState, useEffect } from 'react';
import { Language, ActiveTab } from '../types';
import { COMMON_TEXTS, LABELS_BY_LANG } from '../data';
import LucideIcon from './LucideIcon';

interface NavbarProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({
  currentLang,
  setCurrentLang,
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems: { id: ActiveTab; label: { en: string; gu: string } }[] = [
    { id: 'home', label: LABELS_BY_LANG.navigation.home },
    { id: 'about', label: LABELS_BY_LANG.navigation.about },
    { id: 'services', label: LABELS_BY_LANG.navigation.services },
    { id: 'gallery', label: LABELS_BY_LANG.navigation.gallery },
    { id: 'doctor', label: LABELS_BY_LANG.navigation.doctor },
    { id: 'appointment', label: LABELS_BY_LANG.navigation.appointment },
    { id: 'blog', label: LABELS_BY_LANG.navigation.blog },
    { id: 'contact', label: LABELS_BY_LANG.navigation.contact },
  ];

  const handleTabClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    
    // Smooth scroll support
    const element = document.getElementById(tabId);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-slate-850 py-3'
            : 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Details */}
          <div 
            onClick={() => handleTabClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-teal-600/20 group-hover:bg-teal-500 transition-colors border border-white/20">
              SR
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-sm sm:text-base leading-none tracking-tight transition-colors ${
                darkMode ? 'text-white group-hover:text-teal-400' : 'text-slate-900 group-hover:text-teal-600'
              }`}>
                {currentLang === 'en' ? 'Dr Monali Shah' : 'ડો. મોનાલી શાહ'}
              </span>
              <span className="font-sans font-medium text-[10px] sm:text-xs text-teal-600 dark:text-teal-400 font-semibold leading-tight">
                {currentLang === 'en' ? 'Shree Rang Dental Clinic' : 'શ્રી રંગ ડેન્ટલ ક્લિનિક'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`px-3 py-2 rounded-lg font-sans text-xs xl:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/10'
                    : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                    : 'text-slate-755 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label[currentLang]}
              </button>
            ))}
          </div>

          {/* Controls & Quick Call */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setCurrentLang(currentLang === 'en' ? 'gu' : 'en')}
              className={`p-2 rounded-lg border transition-all flex items-center gap-1.5 text-xs font-semibold uppercase cursor-pointer ${
                darkMode
                  ? 'border-slate-700 hover:border-slate-500 text-slate-300 bg-slate-800'
                  : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
              }`}
              title={currentLang === 'en' ? 'બદલો ગુજરાતીમાં' : 'Switch to English'}
            >
              <LucideIcon name="languages" size={15} className="text-teal-600 dark:text-teal-450" />
              <span>{currentLang === 'en' ? 'ગુજરાતી' : 'English'}</span>
            </button>

            {/* Light / Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                darkMode
                  ? 'border-slate-700 hover:border-slate-500 text-yellow-405 bg-slate-800'
                  : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
              }`}
            >
              <LucideIcon name={darkMode ? 'sun' : 'moon'} size={15} className={darkMode ? 'text-yellow-400' : 'text-slate-600'} />
            </button>

            {/* Quick Call Callout */}
            <a
              href="tel:+919408181891"
              className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-md shadow-teal-600/15 transition-all hover:scale-[1.02]"
            >
              <LucideIcon name="phone" size={14} className="animate-pulse" />
              <span>+91 94081 81891</span>
            </a>
          </div>

          {/* Mobile Actions Container */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Quick Switch for Language on Mobile */}
            <button
              onClick={() => setCurrentLang(currentLang === 'en' ? 'gu' : 'en')}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold leading-none uppercase cursor-pointer ${
                darkMode ? 'border-slate-800 text-slate-300 bg-slate-900' : 'border-slate-100 text-slate-700 bg-white'
              }`}
            >
              {currentLang === 'en' ? 'ગુજ' : 'Eng'}
            </button>

            {/* Toggle mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                darkMode ? 'border-slate-800 text-slate-300 bg-slate-900' : 'border-slate-205 text-slate-700 bg-white'
              }`}
              aria-label="Open Menu"
            >
              <LucideIcon name={mobileMenuOpen ? 'x' : 'menu'} size={18} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Backdrop & Sheet */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 top-[65px] z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            className={`w-full max-w-sm ml-auto h-[calc(100vh-65px)] flex flex-col justify-between py-6 px-5 shadow-2xl transition-transform duration-300 ${
              darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Links */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] uppercase tracking-widest text-teal-600 dark:text-teal-400 font-bold mb-2">
                {currentLang === 'en' ? 'Clinic Directory' : 'સારવાર માર્ગદર્શિકા'}
              </span>
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === item.id
                      ? 'bg-teal-600 text-white shadow-md'
                      : darkMode
                      ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label[currentLang]}
                </button>
              ))}
            </div>

            {/* Mobile Footer Actions */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                    darkMode ? 'border-slate-700 text-yellow-400 bg-slate-800' : 'border-slate-200 text-slate-700 bg-slate-50'
                  }`}
                >
                  <LucideIcon name={darkMode ? 'sun' : 'moon'} size={15} />
                  <span>{darkMode ? (currentLang === 'en' ? 'Light Scheme' : 'લાઇટ મોડ') : (currentLang === 'en' ? 'Dark Scheme' : 'ડાર્ક મોડ')}</span>
                </button>

                <a
                  href="tel:+919408181891"
                  className="flex-1 flex items-center justify-center gap-2 bg-teal-600 text-white p-3 rounded-xl text-xs font-semibold text-center"
                >
                  <LucideIcon name="phone" size={14} />
                  <span>{currentLang === 'en' ? 'Call Doctor' : 'કોલ કરો'}</span>
                </a>
              </div>
              <p className="text-[10px] text-center text-slate-400">
                {COMMON_TEXTS.gujaratiSubName[currentLang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
