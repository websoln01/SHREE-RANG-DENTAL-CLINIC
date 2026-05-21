import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import DoctorProfile from './components/DoctorProfile';
import AppointmentBooking from './components/AppointmentBooking';
import Testimonials from './components/Testimonials';
import Technology from './components/Technology';
import Timings from './components/Timings';
import Blog from './components/Blog';
import Contact from './components/Contact';
import LucideIcon from './components/LucideIcon';
import { Language, ActiveTab } from './types';
import { COMMON_TEXTS } from './data';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [preSelectedService, setPreSelectedService] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize Theme on startup
  useEffect(() => {
    const savedTheme = localStorage.getItem('shree_rang_theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  // Sync theme status to DOM class list and persist
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('shree_rang_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('shree_rang_theme', 'light');
    }
  }, [darkMode]);

  // Track scroll position to handle Back to Top visibility and Active Tab highlighters
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      // Simple active tab trigger on scroll
      const sections: ActiveTab[] = [
        'home',
        'about',
        'services',
        'gallery',
        'doctor',
        'appointment',
        'blog',
        'contact',
      ];
      const scrollPos = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigate smoothly to sections
  const navigateToSection = (sectionId: ActiveTab) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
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

  // Callback to select treatment and navigate to appointment section
  const handleBookService = (serviceTitle: string) => {
    setPreSelectedService(serviceTitle);
    navigateToSection('appointment');
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-300 overflow-x-hidden ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Theme Glowing Corner Graphic Decors (Sleek Interface Motif) */}
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft cyan blob on upper right corner */}
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-teal-400/15 dark:bg-teal-500/10 rounded-full blur-[140px]" />
        {/* Soft teal blob on bottom left corner */}
        <div className="absolute bottom-[200px] left-[-150px] w-[550px] h-[550px] bg-cyan-400/15 dark:bg-cyan-500/10 rounded-full blur-[150px]" />
      </div>

      {/* 1. STICKY GLASSMORPHIC NAVBAR HEADER */}
      <Navbar
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Container Core for Components */}
      <main className="relative z-10 w-full flex flex-col">
        
        {/* 2. HERO HIGHLIGHT ZONE */}
        <Hero
          currentLang={currentLang}
          onNavigateToSection={navigateToSection}
          darkMode={darkMode}
        />

        {/* 3. ABOUT SECTION - DR MONALI SHAH CLINICAL STORY */}
        <About
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 4. SERVICES - MAIN BENTO GRID LIST */}
        <Services
          currentLang={currentLang}
          onBookService={handleBookService}
          darkMode={darkMode}
        />

        {/* 5. BEFORE / AFTER COMPARISON TRANSFORMATION GALLERYS */}
        <Gallery
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 6. COMPASSIONATE CLINIC TECHNOLOGY & HYGIENE INFOGRAPHICS */}
        <Technology
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 7. CHIEF DENTIST EXPERTISE PROFILE */}
        <DoctorProfile
          currentLang={currentLang}
          onNavigateToSection={navigateToSection}
          darkMode={darkMode}
        />

        {/* 8. TESTIMONIALS & RATING SYSTEM */}
        <Testimonials
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 9. REAL TIME TIMINGS GRAPH MODULE */}
        <Timings
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 10. APPOINTMENT BOOKING CONSOLE */}
        <AppointmentBooking
          currentLang={currentLang}
          preSelectedService={preSelectedService}
          setPreSelectedService={setPreSelectedService}
          darkMode={darkMode}
        />

        {/* 11. DENTAL TIPS / INFORMAL GUIDES BLOG */}
        <Blog
          currentLang={currentLang}
          darkMode={darkMode}
        />

        {/* 12. ADDRESS & DIRECTIONS NAVIGATOR MAP BLOCK */}
        <Contact
          currentLang={currentLang}
          darkMode={darkMode}
        />

      </main>

      {/* 13. SYSTEM FOOTER */}
      <footer className={`py-12 relative z-10 border-t ${
        darkMode ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-white border-slate-100 text-slate-500'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 justifying-center md:justify-start">
              <div className="w-8 h-8 rounded-full bg-teal-850 flex items-center justify-center text-white text-xs font-bold font-display">
                SR
              </div>
              <span className={`font-display font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {currentLang === 'en' ? 'Shree Rang Dental Clinic' : 'શ્રી રંગ ડેન્ટલ ક્લિનિક'}
              </span>
            </div>
            <p className="text-xs font-sans max-w-sm mt-1 leading-relaxed">
              {currentLang === 'en'
                ? 'Expert dental procedures, rotary root canal therapy, and biocompatible medical implantology by Dr Monali Shah.'
                : 'વડોદરાના હરણીમાં ડો. મોનાલી શાહ દ્વારા સંચાલિત આધુનિક જંતુમુક્ત પાયોરિયા, ઈમ્પ્લાન્ટ, અને રૂટ કેનાલ કેન્દ્ર.'}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs font-sans items-center md:items-start justify-center">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-teal-600 dark:text-teal-400">
              {currentLang === 'en' ? 'Clinic Hours' : 'મુલાકાત લેવાનો સમય'}
            </span>
            <p className={darkMode ? 'text-slate-200' : 'text-slate-700'}>
              Mon – Sat: 10:00 AM – 1:30 PM | 5:30 PM – 9:00 PM
            </p>
            <p className="text-rose-500 font-bold">
              {currentLang === 'en' ? 'Sundays: Closed (Emergency Support Available)' : 'રવિવાર: રજા (ઇમરજન્સી પરામર્શ ચાલુ)'}
            </p>
          </div>

          <div className="flex flex-col gap-3 font-sans items-center md:items-end justify-center">
            <a 
              href="tel:+919408181891" 
              className={`text-sm font-extrabold flex items-center gap-1.5 p-2 rounded-xl bg-teal-500/5 hover:scale-[1.01] transition-transform ${darkMode ? 'text-white' : 'text-slate-800'}`}
            >
              <LucideIcon name="phone" size={14} className="text-teal-600" />
              <span>+91 94081 81891</span>
            </a>
            <p className="text-[10px] text-slate-400">
              © {new Date().getFullYear()} Shree Rang Dental Clinic. {currentLang === 'en' ? 'All Rights Reserved.' : 'સર્વાધિકાર સુરક્ષિત.'}
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING ACTION UTILITIES */}
      
      {/* 1. Quick Call Action */}
      <a
        href="tel:+919408181891"
        className="fixed bottom-6 left-6 z-40 p-4 rounded-full bg-teal-800 hover:bg-teal-705 text-white shadow-2xl transition-transform hover:scale-105 active:scale-95 flex items-center justify-center border border-white/20 cursor-pointer"
        title={currentLang === 'en' ? 'Call Office Manager' : 'ઇમરજન્સી કોલ કરો'}
      >
        <LucideIcon name="phone" size={20} className="animate-pulse" />
      </a>

      {/* 2. Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-24 right-6 z-40 p-3 rounded-xl bg-slate-900 border border-slate-700 text-teal-400 hover:text-white shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
          title="Scroll Back To Top"
        >
          <LucideIcon name="arrowup" size={18} />
        </button>
      )}

      {/* 3. Floating WhatsApp Consultation Guide */}
      <a
        href={`https://wa.me/919408181891?text=${encodeURIComponent(
          currentLang === 'en'
            ? 'Hello Dr. Monali Shah! I am contacting you from the Shree Rang Dental website. I would like to consult about dental care.'
            : 'નમસ્તે ડો. શાહ, હું આપની વેબસાઇટ શ્રી રંગ ડેન્ટલ પરથી સંપર્ક કરી રહ્યો/રહી છું.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-2xl transition-transform hover:scale-105 active:scale-95 flex items-center justify-center"
        title="Consult over WhatsApp"
      >
        <LucideIcon name="messagesquare" size={20} className="fill-current" />
      </a>

    </div>
  );
}
