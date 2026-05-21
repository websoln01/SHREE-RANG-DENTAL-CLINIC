import { useState, useEffect } from 'react';
import { Language } from '../types';
import { COMMON_TEXTS, LABELS_BY_LANG } from '../data';
import LucideIcon from './LucideIcon';

interface TimingsProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Timings({ currentLang, darkMode }: TimingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ en: '', gu: '' });

  useEffect(() => {
    const checkClinicStatus = () => {
      const now = new Date();
      const currentDay = now.getDay(); // 0 is Sunday, 1 is Monday ...
      
      if (currentDay === 0) {
        setIsOpen(false);
        setStatusMessage({
          en: "Closed today (Sundays are Emergency Only)",
          gu: "આજે ક્લિનિક બંધ છે (રવિવારે ફક્ત ઇમરજન્સી સેવા)"
        });
        return;
      }

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const decimalTime = hours + minutes / 60;

      // Morning timings: 10:00 AM (10.0) to 1:30 PM (13.50)
      // Evening timings: 5:30 PM (17.50) to 9:00 PM (21.00)
      const isMorningOpen = decimalTime >= 10.0 && decimalTime < 13.5;
      const isEveningOpen = decimalTime >= 17.5 && decimalTime < 21.0;

      if (isMorningOpen) {
        setIsOpen(true);
        setStatusMessage({
          en: `Open Now • Morning Session (Closes at 1:30 PM)`,
          gu: `હાલમાં ચાલુ છે • સવારનો સમય (બપોરે ૧:૩૦ સુધી)`
        });
      } else if (isEveningOpen) {
        setIsOpen(true);
        setStatusMessage({
          en: `Open Now • Evening Session (Closes at 9:00 PM)`,
          gu: `હાલમાં ચાલુ છે • સાંજનો સમય (રાત્રે ૯:૦૦ સુધી)`
        });
      } else {
        setIsOpen(false);
        if (decimalTime < 10.0) {
          setStatusMessage({
            en: "Closed Now • Opens at 10:00 AM Today",
            gu: "હાલમાં બંધ છે • આજે સવારે ૧૦:૦૦ વાગ્યે ખુલશે"
          });
        } else if (decimalTime >= 13.5 && decimalTime < 17.5) {
          setStatusMessage({
            en: "Closed Now • Afternoon recess (Opens at 5:30 PM)",
            gu: "હાલમાં બંધ છે • બપોરની રજા (સાંજે ૫:૩૦ વાગ્યે ખુલશે)"
          });
        } else {
          setStatusMessage({
            en: "Closed Now • Opens at 10:00 AM Tomorrow",
            gu: "હાલમાં બંધ છે • આવતીકાલે સવારે ૧૦:૦૦ વાગ્યે ખુલશે"
          });
        }
      }
    };

    checkClinicStatus();
    // Refresh check status every 30 seconds
    const interval = setInterval(checkClinicStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const weeklySchedule = [
    { day: { en: 'Monday', gu: 'સોમવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Tuesday', gu: 'મંગળવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Wednesday', gu: 'બુધવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Thursday', gu: 'ગુરૂવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Friday', gu: 'શુક્રવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Saturday', gu: 'શનિવાર' }, morning: '10:00 AM – 1:30 PM', evening: '5:30 PM – 9:00 PM' },
    { day: { en: 'Sunday', gu: 'રવિવાર' }, morning: 'CLOSED', evening: 'Emergency Only' },
  ];

  return (
    <section 
      id="timings-schedule" 
      className={`py-20 border-t ${
        darkMode ? 'bg-slate-900 border-slate-850/40' : 'bg-slate-50/70 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Live Status Left panel */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div>
              <span className="text-teal-605 dark:text-teal-400 text-xs font-extrabold uppercase tracking-widest block mb-1">
                {currentLang === 'en' ? 'Live Operating Hours' : 'મુલાકાત લેવાનો સમય'}
              </span>
              <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {currentLang === 'en' ? 'Clinic Schedule & Real-Time Open Status' : 'શ્રી રંગ દાંતના દવાખાના સમય ગાળો'}
              </h2>
            </div>

            {/* Live Indicator Card */}
            <div className={`p-6 rounded-2xl border flex items-center gap-4 ${
              isOpen
                ? 'bg-emerald-500/10 border-emerald-500/25'
                : 'bg-rose-500/10 border-rose-500/25'
            }`}>
              {/* Pulsing indicator ring */}
              <div className="relative flex h-3 w-3 shrink-0">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isOpen ? 'bg-emerald-400' : 'bg-rose-400'
                }`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${
                  isOpen ? 'bg-emerald-500' : 'bg-rose-500'
                }`}></span>
              </div>

              <div>
                <h4 className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-slate-850'}`}>
                  {isOpen ? COMMON_TEXTS.openNow[currentLang] : COMMON_TEXTS.closedNow[currentLang]}
                </h4>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  {statusMessage[currentLang]}
                </p>
              </div>
            </div>

            {/* Fast emergency help trigger */}
            <div className={`p-5 rounded-2xl border flex flex-col gap-3 ${
              darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-150'
            }`}>
              <h4 className={`text-xs uppercase font-extrabold tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                🏥 {COMMON_TEXTS.quickContact[currentLang]}
              </h4>
              <p className={`font-sans text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {currentLang === 'en'
                  ? 'Have excruciating toothache or broken braces wire late at night? Contact our specialist team directly.'
                  : 'અસહ્ય દાંત દુખાવા અથવા અકસ્માત માટે તાત્કાલિક અમારા નંબર પર સીધો સંપર્ક સાધો.'}
              </p>
              <a
                href="tel:+919408181891"
                className="inline-flex self-start items-center gap-2 text-teal-605 font-bold hover:underline py-1"
              >
                <LucideIcon name="phone" size={15} />
                <span>+91 94081 81891</span>
              </a>
            </div>

          </div>

          {/* Weekly Schedule Right panel */}
          <div className="lg:col-span-7">
            <div className={`rounded-2xl border border-separate overflow-hidden ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-150 shadow-lg shadow-slate-100/50'
            }`}>
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className={`border-b border-separate ${
                    darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-800'
                  }`}>
                    <th className="py-4 px-4 sm:px-6 font-bold font-display uppercase tracking-wider text-[11px] sm:text-xs">
                      {currentLang === 'en' ? 'WEEK DAY' : 'દિવસ'}
                    </th>
                    <th className="py-4 px-4 sm:px-6 font-bold font-display uppercase tracking-wider text-[11px] sm:text-xs">
                      {currentLang === 'en' ? 'MORNING HOURS' : 'સવારનો સમય'}
                    </th>
                    <th className="py-4 px-4 sm:px-6 font-bold font-display uppercase tracking-wider text-[11px] sm:text-xs">
                      {currentLang === 'en' ? 'EVENING HOURS' : 'સાંજનો સમય'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                  {weeklySchedule.map((sched, idx) => (
                    <tr 
                      key={idx}
                      className={`hover:bg-slate-50/50 dark:hover:bg-slate-900/60 ${
                        idx === new Date().getDay() - 1 
                          ? 'bg-teal-500/5 dark:bg-teal-500/10 font-bold text-teal-700 dark:text-teal-400' 
                          : darkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      <td className="py-4 px-4 sm:px-6 font-semibold">
                        {sched.day[currentLang]}
                      </td>
                      <td className="py-4 px-4 sm:px-6">
                        {sched.morning}
                      </td>
                      <td className="py-4 px-4 sm:px-6">
                        {sched.evening}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
