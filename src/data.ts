import { Service, BlogPost, Testimonial, BeforeAfterCase, GalleryItem } from './types';
import clinicLoungeImg from './assets/images/clinic_lounge_1779358773940.png';
import dentalSurgeryImg from './assets/images/dental_surgery_1779358797945.png';
import happySmileImg from './assets/images/happy_smile_1779358816407.png';
import dentalAutoclaveImg from './assets/images/dental_autoclave_1779359322660.png';
import dentalMicroscopeImg from './assets/images/dental_microscope_1779359338567.png';
import smilingChildDentistImg from './assets/images/smiling_child_dentist_1779359357462.png';
import dentalImplantModelImg from './assets/images/dental_implant_model_1779359377357.png';
import toothbrushHygieneImg from './assets/images/toothbrush_hygiene_1779359393546.png';
import smileBeforeTreatmentImg from './assets/images/smile_before_treatment_1779359414725.png';
import smileAfterTreatmentImg from './assets/images/smile_after_treatment_1779359436077.png';
import dentalImplantXrayImg from './assets/images/dental_implant_xray_1779359455168.png';
import teethStainsBeforeImg from './assets/images/teeth_stains_before_1779359472332.png';
import teethStainsAfterImg from './assets/images/teeth_stains_after_1779359486380.png';

export const COMMON_TEXTS = {
  clinicName: {
    en: "Dr Monali Shah – Shree Rang Dental Clinic & Implant Center",
    gu: "ડો. મોનાલી શાહ – શ્રી રંગ ડેન્ટલ ક્લિનિક અને ઈમ્પ્લાન્ટ સેન્ટર"
  },
  gujaratiSubName: {
    en: "Shree Rang Dant Nu Dawakhana (શ્રી રંગ દાંતનું દવાખાનું)",
    gu: "શ્રી રંગ દાંતનું દવાખાનું"
  },
  tagline: {
    en: "Creating Healthy & Beautiful Smiles with Advanced Dental Care",
    gu: "આધુનિક સારવાર દ્વારા સ્વસ્થ અને સુંદર સ્મિતનું સર્જન"
  },
  subTagline: {
    en: "Expert dental treatments, cosmetic smile solutions, and advanced implant care by Dr Monali Shah in Vadodara.",
    gu: "ડો. મોનાલી શાહ દ્વારા વડોદરામાં નિષ્ણાત ડેન્ટલ સારવાર, કોસ્મેટિક સ્માઇલ સોલ્યુશન્સ અને અત્યાધુનિક ઇમ્પ્લાન્ટ કેર."
  },
  emergencyLabel: {
    en: "Emergency Dental Assistance Available (24/7 Support for Pain Relief)",
    gu: "તાત્કાલિક ડેન્ટલ સહાય ઉપલબ્ધ (દુખાવામાં રાહત માટે ૨૪ X ૭ સપોર્ટ)"
  },
  womenOwnedBadge: {
    en: "100% Women-Led Trusted Clinic",
    gu: "૧૦૦% મહિલા સંચાલિત વિશ્વાસપાત્ર ક્લિનિક"
  },
  ctaBook: {
    en: "Book Appointment",
    gu: "એપોઇન્ટમેન્ટ બુક કરો"
  },
  ctaWhatsApp: {
    en: "WhatsApp Consultation",
    gu: "વોટ્સએપ પરામર્શ"
  },
  ctaCall: {
    en: "Call Clinic",
    gu: "ફોન કરો"
  },
  openNow: {
    en: "We are Open Now",
    gu: "હાલમાં ચાલુ છે"
  },
  closedNow: {
    en: "We are Closed Right Now",
    gu: "હાલમાં બંધ છે"
  },
  quickContact: {
    en: "Quick Emergency Support",
    gu: "ક્વિક ઇમરજન્સી સપોર્ટ"
  }
};

export const CLINIC_STATS = [
  {
    value: "12,000+",
    label: {
      en: "Happy Smiles Transformed",
      gu: "સ્મિતમાં સુંદર બદલાવ"
    },
    icon: "Smile"
  },
  {
    value: "99.8%",
    label: {
      en: "Implant Success Rate",
      gu: "ઇમ્પ્લાન્ટ સફળતા દર"
    },
    icon: "Award"
  },
  {
    value: "15+",
    label: {
      en: "Years of Expert Care",
      gu: "વર્ષોનો બહોળો અનુભવ"
    },
    icon: "Calendar"
  },
  {
    value: "8,500+",
    label: {
      en: "Satisfied Active Patients",
      gu: "સંતુષ્ટ દર્દીઓ"
    },
    icon: "Users"
  }
];

export const BADGES = [
  {
    id: "women_owned",
    title: { en: "Women-Owned Clinic", gu: "મહિલા ઓન્ડ વ્યવસાય" },
    desc: { en: "Empowering healthcare run by compassionate women experts.", gu: "સહાનુભૂતિ ધરાવતી મહિલા નિષ્ણાત દ્વારા સંચાલિત હેલ્થકેર." },
    icon: "UserCheck"
  },
  {
    id: "advanced_care",
    title: { en: "Advanced Dental Care", gu: "આધુનિક ડેન્ટલ સારવાર" },
    desc: { en: "State of the art technology & digital imaging diagnosis.", gu: "અદ્યતન ટેકનોલોજી અને ડિજિટલ ઇમેજિંગ ડાયગ્નોસિસ." },
    icon: "Cpu"
  },
  {
    id: "pain_free",
    title: { en: "Pain-Free Rotary RCT", gu: "દર્દ રહિત રુટ કેનાલ" },
    desc: { en: "Sensation-free micro-endodontic precision procedures.", gu: "માઈક્રો-એન્ડોડોન્ટિક ચોકસાઈ સાથે દર્દ રહિત પ્રક્રિયા." },
    icon: "HeartHandshake"
  },
  {
    id: "sterilized_env",
    title: { en: "Class-B Autoclave Sterilizer", gu: "૧૦૦% જંતુમુક્ત વાતાવરણ" },
    desc: { en: "Strict 10-step sterilization protocol for every patient.", gu: "દરેક દર્દી માટે કડક ૧૦-પગલાંનું નિયમનકારી વંધ્યીકરણ." },
    icon: "ShieldCheck"
  },
  {
    id: "smile_experts",
    title: { en: "Cosmetic & Smile Designers", gu: "સ્માઇલ ડિઝાઇન નિષ્ણાતો" },
    desc: { en: "Customized ceramic veneers, lumineers and laminates.", gu: "કસ્ટમાઇઝ્ડ સિરામિક વેનીયર્સ અને સ્માઈલ મેકઓવર." },
    icon: "Sparkles"
  }
];

export const SERVICES: Service[] = [
  {
    id: "implants",
    title: { en: "Dental Implants", gu: "ડેન્ટલ ઈમ્પ્લાન્ટ (દાંત રોપવા)" },
    description: {
      en: "Permanent, strong, natural-looking replacement of tooth roots with premium medical-grade titanium implants.",
      gu: "પ્રીમિયમ ટાઇટેનિયમ દ્વારા કાયમી, મજબૂત અને કુદરતી દેખાતા નવા દાંત બેસાડવાની અદ્યતન પદ્ધતિ."
    },
    icon: "Layers",
    priceRange: "₹18,000 - ₹35,000",
    duration: "2 - 3 Sessions",
    fullDetails: [
      { en: "Uses internationally certified biocompatible Swiss/German titanium implants.", gu: "આંતરરાષ્ટ્રીય સ્તરે પ્રમાણિત સ્વિસ/જર્મન ટાઇટેનિયમ ઇમ્પ્લાન્ટનો ઉપયોગ." },
      { en: "Completely painless suture-free guided surgery available for high comfort.", gu: "ઉત્તમ આરામ માટે સંપૂર્ણપણે દર્દરહિત અને ટાંકા વગરની ગાઇડેડ સર્જરી." },
      { en: "Lifetime structural integrity, restoring 100% natural chewing capacity.", gu: "ચાવવાની શક્તિ સો ટકા પાછી મેળવો, જીવનભર ચાલતી ટકાઉ રચના." }
    ]
  },
  {
    id: "rct",
    title: { en: "Root Canal Treatment (RCT)", gu: "રૂટ કેનાલ ટ્રીટમેન્ટ (RCT)" },
    description: {
      en: "Single-sitting rotary root canals using modern digital apex locators for absolute relief from severe toothache.",
      gu: "અદ્યતન રોટરી મશીન અને ડિઝીટલ ટેકનોલોજી દ્વારા માત્ર એક કે બે સીટીંગમાં પીડારહિત રૂટ કેનાલ સારવાર."
    },
    icon: "Zap",
    priceRange: "₹2,500 - ₹5,000",
    duration: "1 - 2 Sessions",
    fullDetails: [
      { en: "Saves natural damaged or decayed teeth from extraction.", gu: "સડી ગયેલા કુદરતી દાંતને બહાર કાઢવામાંથી બચાવે છે." },
      { en: "Highly computerized rotary equipment ensures 99% silent & fast operation.", gu: "અત્યંત કોમ્પ્યુટરાઈઝડ રોટરી મશીનરી ૯૯% શાંત અને ઝડપી ઓપરેશન સુનિશ્ચિત કરે છે." },
      { en: "Sealed with biocompatible thermoplastic Gutta-Percha to prevent re-infection.", gu: "ફરીથી ચેપ અટકાવવા માટે બાયોકોમ્પેટીબલ થર્મોપ્લાસ્ટિક ગુટ્ટા-પર્ચાથી સીલ કરવામાં આવે છે." }
    ]
  },
  {
    id: "smile_design",
    title: { en: "Smile Designing", gu: "ડિજિટલ સ્માઇલ ડિઝાઇનીંગ" },
    description: {
      en: "Transform your visual appearance. Customize tooth shape, symmetry, and shade using digital software and laminates.",
      gu: "ખરાબ આકારવાળા દાંત, ખાંચા કે કાળાશ દૂર કરી કમ્પ્યુટર સોફ્ટવેરની મદદથી આદર્શ અને આકર્ષક સ્મિત મેળવો."
    },
    icon: "Sparkles",
    priceRange: "Custom Pricing",
    duration: "2 Sessions",
    fullDetails: [
      { en: "Addresses spacing, crowding, chipping and alignment mismatches instantly.", gu: "દાંત વચ્ચેની જગ્યા, વાંકાચૂંકાપણું અને તૂટેલા છેડાને ઝડપથી સુધારે છે." },
      { en: "Preview your diagnostic wax-up mockups before beginning treatment.", gu: "સારવાર શરૂ કરતા પહેલા તમારા નવું સ્મિત કેવું લાગશે તેનો પ્રિવ્યુ મેળવો." },
      { en: "Uses premium ultrathin metal-free E.max ceramic veneers & laminates.", gu: "પ્રીમિયમ અલ્ટ્રાથિન મેટલ-ફ્રી E.max સિરામિક વેનીયર્સ અને લેમિનેટ્સનો ઉપયોગ કરે છે." }
    ]
  },
  {
    id: "whitening",
    title: { en: "Teeth Whitening", gu: "દાંત ચમકાવવા (Teeth Whitening)" },
    description: {
      en: "Professional laser-activated whitening that brightens your enamel by up to 8 shades in just 45 minutes.",
      gu: "અત્યંત સુરક્ષિત લેસર પદ્ધતિ દ્વારા પીળા પડી ગયેલા દાંતને ફક્ત ૪૫ મિનિટમાં મોતી જેવા સફેદ બનાવો."
    },
    icon: "Sun",
    priceRange: "₹5,000 - ₹10,000",
    duration: "45 Minutes",
    fullDetails: [
      { en: "Effectively removes stubborn tea, coffee, smoking and aging yellow-brown stains.", gu: "ચા, કોફી, ધૂમ્રપાન અને ઉંમરને કારણે દાંત પર પડેલા પીળા ડાઘ દૂર કરે છે." },
      { en: "Clinically monitored pH-balanced protective gels mean zero enamel or gum irritation.", gu: "ક્લિનિકલી મોનિટર કરેલ પીએચ-બેલેન્સ જેલનો ઉપયોગ જેથી રક્ષણાત્મક પડ સુરક્ષિત રહે." },
      { en: "Includes custom take-home maintenance kit for sustained brilliant luster.", gu: "લાંબા સમય સુધી સ્મિત જાળવી રાખવા માટે ઘરેલું સોલ્યુશન કીટનો સમાવેશ થાય છે." }
    ]
  },
  {
    id: "cosmetic",
    title: { en: "Cosmetic Dentistry", gu: "કોસ્મેટિક ડેન્ટિસ્ટ્રી (સુંદરતા વધારવી)" },
    description: {
      en: "Tooth-colored composite bonding, diasterma closure, aesthetic re-contouring, and custom tooth jewelry insertions.",
      gu: "દાંતના રંગનું જ કમ્પોઝીટ મટીરીયલ ભરીને દાંત વચ્ચેના કદરૂપા ગેપ પૂરવા અને હીરો ચોંટાડવાની કલાત્મક ટ્રીટમેન્ટ."
    },
    icon: "Gem",
    priceRange: "₹1,500 - ₹6,000",
    duration: "1 Session",
    fullDetails: [
      { en: "Composite bonding precisely matches your natural tooth enamel hue and fluorescence.", gu: "કુદરતી દાંતના રંગ સાથે સુમેળ સાધતો અદ્રશ્ય ફિલિંગ મસાલો." },
      { en: "Repairs chipped and worn edges in a single, comfortable, drill-free sitting.", gu: "બિન-આક્રમક રીતે એક જ સીટીંગમાં ઘસાયેલા કે તૂટેલા દાંતનું સમારકામ." },
      { en: "Certified authentic medical-grade Swarvoski tooth crystals for a safe sparkle.", gu: "સંપૂર્ણપણે સુરક્ષિત રીતે દાંત પર સુંદર સ્ફટિક પ્રસ્થાપિત કરો." }
    ]
  },
  {
    id: "braces",
    title: { en: "Orthodontic Braces & Aligners", gu: "વાંકાચૂંકા દાંતની ટ્રીટમેન્ટ (Braces)" },
    description: {
      en: "Correct jaw alignment with traditional metallic, modern ceramic braces, or virtually invisible crystal-clear aligners.",
      gu: "મેટલ અને સિરામિક બ્રેસીસ અથવા બહારથી બિલકુલ ન દેખાય તેવા અદ્રશ્ય ઓર્થોડોન્ટિક એલાઈનર્સ દ્વારા દાંત સીધા કરો."
    },
    icon: "Grid",
    priceRange: "₹25,000 - ₹85,000",
    duration: "6 - 18 Months",
    fullDetails: [
      { en: "Traditional premium low-friction metallic and aesthetic clear sapphire braces.", gu: "પરંપરાગત પ્રીમિયમ મેટાલિક અને દેખાવમાં અદ્રશ્ય જેવા સેફાયર ટ્રાન્સપરન્ટ બ્રેસીસ ઉપલબ્ધ." },
      { en: "Custom American-quality clear aligners: removable, hygienic, and pain-free.", gu: "યુએસ ક્વોલિટી ધરાવતા અદ્રશ્ય એલાઈનર્સ: જે કાઢી શકાય છે અને સંપૂર્ણ દર્દ રહિત છે." },
      { en: "Treatments guided by highly qualified child & adult structural orthodontists.", gu: "બાળકો અને પુખ્તો માટે નિષ્ણાત ઓર્થોડોન્ટિસ્ટની પેનલ હેઠળ આયોજન." }
    ]
  },
  {
    id: "crowns",
    title: { en: "Crowns & Bridges", gu: "ભરાવદાર કેપ અને બ્રીજ" },
    description: {
      en: "Restore damaged or missing teeth with metal-free Zirconia crowns (CAD/CAM computer-designed) with lifetime warranties.",
      gu: "તૂટેલા દાંતને મજબૂતી આપવા કોમ્પ્યુટર સહાયિત CAD/CAM ટેકનોલોજી આધારિત આજીવન ગેરંટી વાળી ઝિર્કોનિયા કેપ."
    },
    icon: "Crown",
    priceRange: "₹4,000 - ₹12,000",
    duration: "2 Sessions",
    fullDetails: [
      { en: "CAD/CAM computerized scanning provides 100% anatomical bite-fit mapping.", gu: "કોમ્પ્યુટરાઈઝ્ડ સ્કેનિંગ સો ટકા સચોટ ફિટિંગ અને આરામ પ્રદાન કરે છે." },
      { en: "Premium ultra-strong premium Zirconia brands with 10 to 15 years warranty cards.", gu: "ટોચના ઝિર્કોનિયા બ્રાન્ડ્સ, જેમાં ૧૦ થી ૧૫ વર્ષ સુધી રિપ્લેસમેન્ટ વોરંટી મળે છે." }
    ]
  },
  {
    id: "pediatric",
    title: { en: "Pediatric (Kids) Dentistry", gu: "બાળકોના દાંતની સારવાર" },
    description: {
      en: "Gentle and friendly dental care for children, including cavities filling, fluoride therapy, and dental sealants.",
      gu: "બાળકો માટે અત્યંત પ્રેમપૂર્વક અને હળવા હાથે ડેન્ટલ સારવાર, જેમાં કેવિટી ફિલિંગ અને ફ્લોરાઈડ થેરાપી સામેલ છે."
    },
    icon: "Smile",
    priceRange: "₹1,000 - ₹3,000",
    duration: "1 Session",
    fullDetails: [
      { en: "Pain-free cavity fillings using specialized kid-friendly restoration materials.", gu: "બાળકો માટે ખાસ ડિઝાઈન કરેલા રક્ષણાત્મક ફિલિંગ મસાલાની મદદથી દર્દરહિત મસાલો પૂરવો." },
      { en: "Fluoride applications and sealants to prevent decay on newly growing teeth.", gu: "નવા આવતા પ્રગતિશીલ દાંત પર સડન અટકાવવા ફ્લોરાઈડ એપ્લિકેશન." },
      { en: "Highly affectionate child management to eliminate dentist-fears completely.", gu: "પ્રેમાળ સારવાર જેથી બાળકો ખુશી ખુશી રમે." }
    ]
  },
  {
    id: "extraction",
    title: { en: "Tooth Extraction", gu: "દાંત સહેલાઇથી કઢાવવો" },
    description: {
      en: "Absolutely painless extractions and complicated third-molar (wisdom tooth) micro-surgeries with rapid-heal protocol.",
      gu: "અત્યંત આસાનીથી પીડારહિત દાંત ખેંચવાની પદ્ધતિ તેમજ ડહાપણની દાઢ માટે અત્યાધુનિક માઈક્રો સર્જરી."
    },
    icon: "Scissors",
    priceRange: "₹1,000 - ₹5,000",
    duration: "1 Session",
    fullDetails: [
      { en: "Administered with ultra-fine painless local anesthesia Delivery Systems.", gu: "અલ્ટ્રા-ફાઈન સોય સાથે દુખાવા રહિત લોકલ એનેસ્થેસિયાની આધુનિક સગવડ." },
      { en: "Atraumatic extraction techniques preserve bone volume for future implant placement.", gu: "પેઢા અને હાડકાને નુકસાન ન થાય તે રીતે આયોજન, જેથી ભવિષ્યમાં સરળતાથી ઈમ્પ્લાન્ટ થઈ શકે." },
      { en: "Post-extraction bio-collagen plugs to accelerate clot stabilization and faster healing.", gu: "ઝડપી રુઝ આવવા માટે બાયો-કોલાજન પદ્ધતિનો ઉપયોગ." }
    ]
  },
  {
    id: "dentures",
    title: { en: "Complete & Partial Dentures", gu: "કાયમી ફિક્સ અથવા હટાવી શકાય તેવું ચોકઠું" },
    description: {
      en: "Custom full-mouth high-impact acrylic dentures and highly flexible BPS-certified dentures for senior citizens.",
      gu: "વરિષ્ઠ નાગરિકો માટે સંપૂર્ણ મોં ના મજબૂત અને લવચીક BPS સિસ્ટમ પ્રમાણિત પ્રીમિયમ ચાવવાના ચોકઠા."
    },
    icon: "Shield",
    priceRange: "₹8,000 - ₹30,000",
    duration: "3 - 4 Sessions",
    fullDetails: [
      { en: "Premium BPS dentures offering superior bite power, dynamic fit and stain resistance.", gu: "બીપીએસ ડેન્ટર્સ: ઉત્કૃષ્ટ ચાવવાની શક્તિ, સચોટ ફિટિંગ અને લાંબા આયુષ્ય માટે શ્રેષ્ઠ." },
      { en: "Ultralight, flexible metal-free partial dentures (Valplast) that do not stress existing teeth.", gu: "વજનમાં હલકા અને વળી શકે તેવા હાર્ડ-પ્લાસ્ટિક વગરના કડ કડાટ ગેપ ચોકઠા." },
      { en: "Implant-supported overdentures for absolute slip-free confidence while talking & dining.", gu: "ઇમ્પ્લાન્ટ-આધારિત ક્લિક લોક ફિક્સ ઓવરડેન્ટર: વાત કરતી વખતે અને જમતી વખતે કોઈ સરકવાનો ભય નહીં." }
    ]
  },
  {
    id: "gum_treatment",
    title: { en: "Gum & Pyorrhea Treatment", gu: "પેઢાં અને પાયોરિયાની સારવાર" },
    description: {
      en: "Stop gum bleeding, bad breath, and loose teeth with deep ultrasonic scaling, root planing, and therapeutic laser curettage.",
      gu: "અલ્ટ્રાસોનિક થેરાપી અને લેસર ક્યુરેટેજ દ્વારા પેઢામાંથી લોહી નીકળવું, વાસ આવવી કે દાંત હલવાની સમસ્યા ઝડપથી અટકાવો."
    },
    icon: "Heart",
    priceRange: "₹1,500 - ₹8,000",
    duration: "1 - 2 Sessions",
    fullDetails: [
      { en: "Deep pocket scaling removes hardened tartar, toxic buildup, and microscopic plaque reservoirs.", gu: "ઊંડા પેઢાની અંદરથી કઠણ ક્ષાર, કેલ્ક્યુલસ અને નુકસાનકારક બેક્ટેરિયાની સફાઈ." },
      { en: "Laser treatment of infected pockets promotes collagen regrowth and reattaches gums snugly.", gu: "લેસર લાઈટ સારવારથી ચેપગ્રસ્ત પેશી નાશ પામે છે અને ઢીલા પેઢા મજબૂત પકડ લે છે." },
      { en: "Effectively cures bad breath (Halitosis) and returns pale gums to dynamic coral pink.", gu: "મોં ની દુર્ગંધ કાયમ માટે દૂર કરીને પેઢાને ફરીથી ગુલાબી અને હેલ્ધી બનાવે છે." }
    ]
  },
  {
    id: "preventive",
    title: { en: "Preventive Dental Care & Cleaning", gu: "દાંતની નિયમિત તપાસ અને પૉલિશિંગ" },
    description: {
      en: "Protect your dental health with professional cleaning every 6 months, diagnostic imaging, and oral cancer screenings.",
      gu: "દર છ મહિને પ્રોફેશનલ સ્કેલિંગ અને તપાસ જેથી દાંત લાંબો સમય સુરક્ષિત અને ચમકતા રહે."
    },
    icon: "Activity",
    priceRange: "₹1,000 - ₹2,000",
    duration: "30 Minutes",
    fullDetails: [
      { en: "Advanced ultrasonic scalers remove stains easily without thinning your natural enamel.", gu: "કુદરતી દાંતને જરાય નુકસાન કર્યા વગર પીળા/કથ્થઈ ડાઘ મિટાવી ચળકાટ આપવી." },
      { en: "Detailed diagnostic review with Intraoral video cameras to catch tiny hidden cavities.", gu: "મોં ની ફાઈબર-ઓપ્ટિક વિડિઓ તપાસ જેથી નજીવી સડન પણ શરૂઆતમાં જ પકડાય જાય." },
      { en: "Includes customized oral home-care guidance and enamel therapy.", gu: "બ્રશ કરવાની સાચી રીત અને આહાર ચાર્ટ સાથે કસ્ટમાઇઝ્ડ હોમ-કેર પરામર્શ." }
    ]
  }
];

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: "gal_1",
    category: 'smile',
    title: { en: "Laser Teeth Whitening Result", gu: "લેસર ટીથ વ્હાઇટનિંગ પરિણામ" },
    image: happySmileImg
  },
  {
    id: "gal_2",
    category: 'interior',
    title: { en: "Elite Sterilized Clinic Consultation Room", gu: "એલીટ જંતુમુક્ત કન્સલ્ટેશન રૂમ" },
    image: dentalSurgeryImg
  },
  {
    id: "gal_3",
    category: 'equipment',
    title: { en: "German Class-B Sterilizer and Apex Rotary Systems", gu: "જર્મન ક્લાસ-બી જંતુમુક્ત ઓટોક્લેવ અને અત્યાધુનિક મશીનરી" },
    image: dentalAutoclaveImg
  },
  {
    id: "gal_4",
    category: 'treatment',
    title: { en: "Microscopic Root Canal and Cosmetic Restoration", gu: "રૂટ કેનાલ અને કોસ્મેટિક સારવાર કેન્દ્ર" },
    image: dentalMicroscopeImg
  },
  {
    id: "gal_5",
    category: 'interior',
    title: { en: "Warm Welcoming Waiting Lounge for Families", gu: "પરિવારો માટે નરમ સોફા સાથે સ્વાગત લોન્જ" },
    image: clinicLoungeImg
  },
  {
    id: "gal_6",
    category: 'smile',
    title: { en: "Premium Dental Implant & Custom Smile Restoration", gu: "પ્રીમિયમ ડેન્ટલ ઈમ્પ્લાન્ટ અને કસ્ટમ સ્માઈલ ડિઝાઇનિંગ" },
    image: happySmileImg
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "ba_1",
    title: { en: "Full Aesthetic Smile Transformation", gu: "સંપૂર્ણ સૌંદર્યલક્ષી સ્માઈલ બદલાવ" },
    description: {
      en: "Corrected severe anterior crowding and multi-tooth discoloration in 2 sessions using metal-free porcelain veneers.",
      gu: "માત્ર ૨ બેઠકમાં મેટલ વગરના વિશિષ્ટ વેનીયર્સ સ્થાપિત કરી આડાઅવળા અને પીળા દાંત અદભુત રીતે સુધાર્યા."
    },
    // We can use distinct seed parameter to produce different high quality visual pairs
    beforeImg: smileBeforeTreatmentImg,
    afterImg: smileAfterTreatmentImg
  },
  {
    id: "ba_2",
    title: { en: "Biocompatible Dental Implant Placement", gu: "મેડિકલ ગ્રેડ ડેન્ટલ ઈમ્પ્લાન્ટ સ્થાપન" },
    description: {
      en: "Replaced missing premolar tooth with a strong titanium root foundation and perfectly matching zirconium crown.",
      gu: "ન રહેલા વચલા દાંતની જગ્યાએ સ્વિસ બાયો-ઇમ્પ્લાન્ટ બેસાડી ઉપર કુદરતી ઝિર્કોનિયા કેપ લગાવી."
    },
    beforeImg: dentalImplantXrayImg,
    afterImg: dentalImplantModelImg
  },
  {
    id: "ba_3",
    title: { en: "Professional Laser Stain Elimination", gu: "પ્રોફેશનલ ડેન્ટલ લેસર ક્લીનિંગ" },
    description: {
      en: "Eliminated decades of tobacco/nicotine and coffee stains in a single 45-minute painless scaling session.",
      gu: "લાંબા સમયથી જામેલા ડાઘ અને કેલ્ક્યુલસને અલ્ટ્રાસોનિક હીલિંગથી ગણતરીની મિનિટોમાં સાફ કર્યા."
    },
    beforeImg: teethStainsBeforeImg,
    afterImg: teethStainsAfterImg
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t_1",
    name: "Rajesh Patel",
    rating: 5,
    treatment: { en: "Advanced Implant Restoration", gu: "ડેન્ટલ ઈમ્પ્લાન્ટ સારવાર" },
    review: {
      en: "I was highly nervous about implants, but Dr Monali Shah made the process completely painless! She explains everything with immense patience. Excellent hygienic setup and sweet-spoken staff.",
      gu: "હું ઇમ્પ્લાન્ટ માટે ઘણો ગભરાયેલો હતો, પણ ડો. મોનાલી શાહની અદભુત કુશળતાથી ટ્રીટમેન્ટમાં જરાય દુખાવો ન થયો! ખૂબ જ ધીરજપૂર્વક સમજાવે છે. ક્લિનિક પણ હોસ્પિટલ જેવું અત્યંત ચોખ્ખું છે."
    },
    avatarSeed: "Rajesh"
  },
  {
    id: "t_2",
    name: "Heena Vyas",
    rating: 5,
    treatment: { en: "Pain-Free Root Canal (RCT) & Zirconia Crown", gu: "રૂટ કેનાલ અને કેપ ફિટિંગ" },
    review: {
      en: "Best dental experience in Vadodara. The digital single-sitting root canal was fast and gentle. Highly recommend this women-led clinic for families and senior citizens.",
      gu: "વડોદરામાં દાંતની સારવાર માટે સર્વશ્રેષ્ઠ ક્લિનિક. રૂટ કેનાલ ટ્રીટમેન્ટ ખુબ જ હળવા હાથે અને ઝડપથી પૂર્ણ કરી. વડીલો અને બહેનો માટે આ ક્લિનિક સંપૂર્ણ આરામદાયક છે."
    },
    avatarSeed: "Heena"
  },
  {
    id: "t_3",
    name: "Jignesh Shah",
    rating: 5,
    treatment: { en: "Digital Smile Designing & E.Max Veneers", gu: "સ્માઇલ ડિઝાઇન અને વેનીયર્સ" },
    review: {
      en: "Remarkable cosmetic results. My teeth spacing and chipped edge are corrected so beautifully that it looks 100% natural. Thank you Monali Ma'am for giving me my confidence back!",
      gu: "કલાત્મક પરિણામ! મારા આગળના વચલા દાંત વચ્ચેની જગ્યા અને તૂટેલો છેડો એટલી સુંદર રીતે સરખો કર્યો કે કોઈ કહી જ ના શકે કે નકલી કરાવ્યું છે. મારો આત્મવિશ્વાસ પાછો આપવા બદલ આભાર મેડમ."
    },
    avatarSeed: "Jignesh"
  },
  {
    id: "t_4",
    name: "Aaradhana Trivedi",
    rating: 5,
    treatment: { en: "Pediatric Dental Sealing", gu: "બાળકોના દાંતની સારવાર" },
    review: {
      en: "Dr Monali Shah handles kids with absolute love. My 6-year old daughter was laughing during her cavity filling. She holds zero dentist fear now! Outstanding clinic.",
      gu: "ડો. મોનાલી શાહ બાળકોને અત્યંત સ્નેહથી સંભાળે છે. મારી ૬ વર્ષની દીકરી દાંતનો મસાલો પૂરતી વખતે પણ ખુશ હતી. તેને હવે કદાપિ ડેન્ટિસ્ટનો ડર નહીં લાગે."
    },
    avatarSeed: "Aaradhana"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "b_1",
    title: {
      en: "5 Crucial Tips to Select the Best Dental Implants",
      gu: "શ્રેષ્ઠ ડેન્ટલ ઈમ્પ્લાન્ટની પસંદગી કરવા માટેની ૫ ઉપયોગી ટિપ્સ"
    },
    excerpt: {
      en: "Discover key longevity secrets of Swiss titanium implant systems, structural guidelines, and crucial hygiene protocols to make your implants last a lifetime.",
      gu: "સ્વિસ ટાઇટેનિયમ ઇમ્પ્લાન્ટ સિસ્ટમના આયુષ્ય, તેના ફાયદા અને આજીવન ટકાઉ રાખવા માટેની કાળજી વિશે જાણો."
    },
    category: { en: "Dental Implants", gu: "ડેન્ટલ ઇમ્પ્લાન્ટ" },
    readTime: "4 Mins",
    date: "May 18, 2026",
    image: dentalImplantModelImg,
    content: [
      {
        en: "Choosing a dental implant is a significant decision. Premium medical-grade titanium provides exceptional biocompatibility, meaning it merges naturally with your jawbone in a secure process called osseointegration.",
        gu: "ડેન્ટલ ઇમ્પ્લાન્ટની પસંદગી ખૂબ મહત્વનો નિર્ણય છે. પ્રીમિયમ મેડિકલ-ગ્રેડ ટાઇટેનિયમ શ્રેષ્ઠ સુસંગતતા પ્રદાન કરે છે, જે હાડકા સાથે કાયમી જોડાઈ જાય છે."
      },
      {
        en: "Always ask your clinic for European or American certified implants. Brands like Straumann and Nobel Biocare carry extensive international clinical trials and offer genuine lifetime replace warranties.",
        gu: "હંમેશા યુરોપિયન અથવા અમેરિકન પ્રમાણિત ઇમ્પ્લાન્ટ્સનો આગ્રહ રાખો જે લાંબા ગાળાના આંતરરાષ્ટ્રીય ટ્રાયલ્સ અને આજીવન વોરંટી પ્રદાન કરતા હોય."
      },
      {
        en: "Ensure that 3D CBCT digital scans are performed prior to the procedure so structural bone density is carefully mapped for maximum precision.",
        gu: "નક્કી કરો કે જડબાના હાડકાની ઘનતા માપવા માટે કોમ્પ્યુટરાઈઝ્ડ ૩D CBCT સ્કેન સારવાર પહેલા કરવામાં આવે જેથી સારવાર વધુ પ્રિસિઝન સાથે થાય."
      }
    ]
  },
  {
    id: "b_2",
    title: {
      en: "Why Modern Root Canal Treatment is Completely Painless Today",
      gu: "શા માટે આજની રૂટ કેનાલ સારવાર (RCT) બિલકુલ દર્દ રહિત છે?"
    },
    excerpt: {
      en: "Dissolving old stereotypes. Learn how automated rotary files, computerized local anesthesia systems, and advanced digital apex locators make Root Canals absolute pain-free.",
      gu: "જુના અનુભવો ભૂલી જાઓ. જાણો કઈ રીતે આધુનિક રોટરી ટેકનોલોજી અને વિશેષ એનેસ્થેસિયા રૂટ કેનાલને આસાનીથી પીડારહિત બનાવે છે."
    },
    category: { en: "Root Canal", gu: "રૂટ કેનાલ" },
    readTime: "3 Mins",
    date: "April 29, 2026",
    image: dentalMicroscopeImg,
    content: [
      {
        en: "Many people fear Root Canal Treatment because of outdated stories of heavy drilling. Today, computer-controlled rotary micro-endodontic handpieces operate silently, cleaning microscopic root roots with extreme smoothness.",
        gu: "ઘણા દર્દીઓ જુના નિત્યક્રમોના ડરના કારણે રૂટ કેનાલથી ડરે છે. પણ આજના સમયમાં કોમ્પ્યુટર સહાયિત સાધનો અતિશય શાંત અને સુંવાળી સફાઈ કરે છે."
      },
      {
        en: "Highly focused target local anesthetics and microscopic needles prevent pain signals completely. You will only feel a mild vibration similar to professional teeth polishing.",
        gu: "હાઇલી ફોકસ્ડ ટાર્ગેટ જંતુનાશક અને સોફ્ટ એનેસ્થેસિયાના ઈન્જેક્શનથી નસો સુન્ન થાય છે જેથી કોઈ પણ પ્રકારનો દુખાવો કે દર્દ બિલકુલ અનુભવાતું નથી."
      },
      {
        en: "Most root canals are successfully closed inside a single sitting of 45 minutes, returning you quickly to your active life and delicious meals.",
        gu: "મોટાભાગના રૂટ કેનાલ માત્ર ૪૫ મિનિટની એક જ બેઠકમાં સફળતાપૂર્વક પૂર્ણ કરી શકાય છે, જેથી તમે ઝડપથી સામાન્ય લાઈફમાં પાછા ફરી શકો."
      }
    ]
  },
  {
    id: "b_3",
    title: {
      en: "Ultimate Daily Practice to Prevent Yellowing and Cavities",
      gu: "દાંતની પીળાશ અને સડન રોકવા માટે અજમાવો આ દૈનિક પદ્ધતિઓ"
    },
    excerpt: {
      en: "Gentle daily brushing hacks, food-debris flossing secrets, optimal tongue dynamic hygiene, and pH alkaline mouth-rinses to keep your smile glittering.",
      gu: "સરળ હોમ બ્રશિંગ ટિપ્સ, ફ્લોસિંગનો સાચો રસ્તો અને મોં નું સંતુલન જાળવીને નવું જેવું સ્મિત મેળવો."
    },
    category: { en: "Preventive Care", gu: "દાંતની સાવચેતી" },
    readTime: "3 Mins",
    date: "April 15, 2026",
    image: toothbrushHygieneImg,
    content: [
      {
        en: "Prevention is better than cure! Brushing twice daily using soft-bristled non-abrasive brushes is the foundational pillar of lifetime dental health.",
        gu: "દાંત સડ્યા પછી જાગવા કરતા પહેલેથી રક્ષણ શ્રેષ્ઠ છે! દિવસમાં બે વખત નરમ બ્રશથી સફાઈ કરવી એ આજીવન ઓરલ હેલ્થનો મોટો પાયો છે."
      },
      {
        en: "Clean the gaps between teeth using specialized dental floss. Food particles trapped in sweet gums are primary breeding grounds for decay-causing streptococci bacteria.",
        gu: "દાંત વચ્ચેનો કચરો કાઢવા માટે રેગ્યુલર ફ્લોસ (પાતળા તાંતણા) નો ઉપયોગ કરો, સાદું બ્રશ અહીં પહોંચી શકતું નથી."
      }
    ]
  },
  {
    id: "b_4",
    title: {
      en: "Child Dental Care: Overcoming Dentist Phobia Early",
      gu: "બાળકોમાં ડેન્ટિસ્ટનો ડર કેવી રીતે દૂર કરવો?"
    },
    excerpt: {
      en: "Practical parent advice for milk tooth preservation, fluoride sealing benefits, and playful dental habits in Vadodara households.",
      gu: "દૂધિયા દાંતની યોગ્ય કાળજી, ફ્લોરાઈડ રક્ષણ અને રમતગમત દ્વારા બાળકોના મગજમાંથી દાંતનો ભય હમેશા માટે કાઢવાની રીત."
    },
    category: { en: "Pediatric Care", gu: "બાળકોની સારવાર" },
    readTime: "5 Mins",
    date: "March 28, 2026",
    image: smilingChildDentistImg,
    content: [
      {
        en: "Milk teeth act as primary natural space-holders for emerging adult teeth. Taking care of them prevents crooked alignment in secondary growth years.",
        gu: "બાળકોના દૂધિયા દાંત ભવિષ્યના નવા આવનારા કુદરતી કાયમી દાંત માટે યોગ્ય સ્પેસ જાળવી રાખે છે, જેથી તેની કાળજી લેવી મહત્વપૂર્ણ છે."
      },
      {
        en: "Never scare children stating 'Doctor will give injection'. Build happy references to tooth fairies and shiny crowns to cultivate an eager clinic attitude.",
        gu: "બાળકને ક્યારેય ડેન્ટિસ્ટથી ડરાવશો નહીં કે 'ડોક્ટર ઈન્જેક્શન આપશે'. હંમેશા દાંતની પરી અને ચમકદાર સિતારાવાળા દાંત જેવી હકારાત્મક વાર્તાઓ કહો."
      }
    ]
  }
];

export const LABELS_BY_LANG = {
  navigation: {
    home: { en: "Home", gu: "મુખ્ય પેજ" },
    about: { en: "About Clinic", gu: "ક્લિનિક વિશે" },
    services: { en: "Services", gu: "બધી સારવારો" },
    gallery: { en: "Before/After & Gallery", gu: "ગેલેરી" },
    doctor: { en: "Our Dentist", gu: "મુખ્ય તબીબ" },
    appointment: { en: "Book Appointment", gu: "એપોઇન્ટમેન્ટ" },
    blog: { en: "Dental Tips Blog", gu: "ડેન્ટલ બ્લોગ" },
    contact: { en: "Contact & Location", gu: "સંપર્ક કરો" }
  },
  aboutSection: {
    title: { en: "Shree Rang Dental Clinic & Implant Center", gu: "શ્રી રંગ ડેન્ટલ ક્લિનિક અને ઈમ્પ્લાન્ટ સેન્ટર" },
    subtitle: { en: "Dr Monali Shah's Flagship Healthcare Center in Vadodara", gu: "ડો. મોનાલી શાહ દ્વારા સંચાલિત વડોદરાના મુખ આરોગ્યનું પ્રતિક" },
    paragraph1: {
      en: "Established with a pure vision of merging luxurious patient comfort with advanced dental science, Shree Rang Dental Clinic & Implant Center stands as a shining beacon of trust and high hygiene. Set up in a premium and fully digitized infrastructure in Harni, Vadodara, we deliver high-integrity dental care from straightforward digital teeth cleaning to complex biocompatible titanium dental implants and artistic digital smile designs.",
      gu: "લક્ઝુરિયસ દર્દી સુવિધા અને અત્યાધુનિક દંત વિજ્ઞાનના સમન્વયના શુદ્ધ દ્રષ્ટિકોણ સાથે સ્થાપિત, શ્રી રંગ ડેન્ટલ ક્લિનિક આધુનિક ટેકનોલોજીનું સાચું પ્રતિક છે. હરણી રોડ, વડોદરા સ્થિત અમારા ક્લિનિકમાં પીડારહિત સોલ્યુશન્સ અને કડક જંતુમુક્ત વાતાવરણની ખાતરી આપવામાં આવે છે."
    },
    paragraph2: {
      en: "As a trusted 100% women-owned dental business, Dr Monali Shah and her specialized medical panel approach every patient with unique empathy, delicate hand skills, and gentle therapy. We specialize in eliminating dental phobias entirely, ensuring comfortable painless treatments for children, adults, and beloved senior citizens alike.",
      gu: "અગ્રણી મહિલા ડેન્ટિસ્ટ તરીકે, ડો. મોનાલી શાહ અને તેમની નિષ્ણાત તબીબ ટીમ દરેક દર્દીની સારવાર અત્યંત હળવા હાથે અને ઊંડી સંવેદનશીલતા સાથે કરે છે. અમે વડીલો અને બાળકોના મનમાંથી ડેન્ટલ સારવારનો ડર સંપૂર્ણ નાબૂદ કરવા માટે વિશેષ આયોજન ધરાવીએ છીએ."
    }
  },
  doctorProfile: {
    title: { en: "Chief Dental Surgeon & Specialist", gu: "મુખ્ય ડેન્ટલ સર્જન અને નિષ્ણાત" },
    doctorName: { en: "Dr Monali Shah", gu: "ડો. મોનાલી શાહ" },
    qualifications: { en: "B.D.S. (Chief Dentist, Implantologist & Smile Designer)", gu: "બી.ડી.એસ. (ડેન્ટલ ઈમ્પ્લાન્ટ અને કોસ્મેટિક સ્માઈલ સ્પેશિયાલિસ્ટ)" },
    experience: { en: "15+ Years of Clinical Excellence", gu: "૧૫ વર્ષથી વધુનો ક્લિનિકલ અનુભવ" },
    introText: {
      en: "Dr Monali Shah is an acclaimed dental surgeon in Vadodara, deeply passionate about aesthetic dental arts and full-mouth rehabilitation. Believing that every smile is a unique canvas, she blends dental engineering with fine artistry to deliver life-changing cosmetic smile designs and rock-solid dental implant restorations.",
      gu: "ડો. મોનાલી શાહ વડોદરાના પ્રતિષ્ઠિત ડેન્ટિલ સર્જન છે જે મુખ સૌંદર્ય અને અદ્યતન પુનર્વસન સારવાર માટે વિખ્યાત છે. તેઓ માને છે કે દરેક સ્મિત એક સુંદર કલાત્મક કેનવાસ છે, જેમાં દંત તકનીક અને કલાત્મક દ્રષ્ટિનો અદભુત સમન્વય જરૂરી છે."
    },
    specialtyTitle: { en: "Areas of Dental Specialization", gu: "વિશિષ્ટ સારવાર કૌશલ્ય" },
    specialties: [
      { en: "Advanced Titanium Dental Implants", gu: "અદ્યતન બાયો-ઇમ્પ્લાન્ટ પ્લેસમેન્ટ" },
      { en: "Pain-Free Single Sitting Rotary Root Canal", gu: "દર્દ રહિત સિંગલ સીટીંગ રૂટ કેનાલ" },
      { en: "E.Max Ceramic Veneers & Smile Makeovers", gu: "કોસ્મેટિક સ્માઇલ ડિઝાઇનીંગ અને વેનીયર્સ" },
      { en: "Full Mouth Dentures & BPS Acrylic Prosthesics", gu: "વડીલો માટે આરામદાયક ચોકઠાં અને બ્રીજ" },
      { en: "Pediatric Preventive Tooth Fillings", gu: "બાળકો માટે ફ્લોરાઈડ રક્ષણ પદ્ધતિઓ" }
    ],
    timingTitle: { en: "Our Regular Consultation Schedule", gu: "તપાસનો નિયમિત સમય" },
    morningHrs: { en: "Morning Hours: 10:00 AM – 01:30 PM", gu: "સવારનો સમય: ૧૦:૦૦ થી ૧:૩૦" },
    eveningHrs: { en: "Evening Hours: 05:30 PM – 09:00 PM", gu: "સાંજનો સમય: ૫:૩૦ થી ૯:૦૦" },
    closedDay: { en: "Sundays: Emergency Appointments Only", gu: "રવિવાર: ફક્ત તાત્કાલિક સારવાર માટે ખુલ્લું" }
  },
  technology: {
    sectionTitle: { en: "Pioneering Safeness & Sterilization Protocols", gu: "જળવાતી સચોટતા અને વંધ્યીકરણ (Safety & Hygiene)" },
    subtitle: { en: "No Compromise on Your Safety. We run a digital-first ultra-hygienic facility.", gu: "બિલકુલ બાંધછોડ વગર! જર્મન ટેકનોલોજી દ્વારા ૧૦૦% જંતુમુક્ત સાધનો અને વાતાવરણ" },
    cards: [
      {
        title: { en: "Class-B Autoclave Sterilizer", gu: "આજીવન જંતુમુકત લિમિટ ઓટોક્લેવ" },
        desc: { en: "100% destruction of bacterial and viral spores through saturated high-pressure steam cycles.", gu: "સંતૃપ્ત ઉચ્ચ તાપમાન વરાળ દ્વારા તમામ પ્રકારના નાના વાયરસ અને બેક્ટેરિયાનો નાશ." },
        icon: "ShieldAlert"
      },
      {
        title: { en: "Ultra-Low Radiation Digital RVG X-Ray", gu: "ડિઝીટલ અલ્ટ્રા-લો એક્સ-રે સિસ્ટમ" },
        desc: { en: "High-resolution digital tooth mapping with 90% lesser radiation dosage than old conventional films.", gu: "જૂની ફિલ્મની સરખામણીએ ખુબ જ ઓછું વિકિરણ અને માત્ર ૩ સેકન્ડમાં સચોટ નિદાન." },
        icon: "Radiation"
      },
      {
        title: { en: "Fibre-Optic Intraoral Video Cameras", gu: "ઈન્ટ્રાઓરલ વિડીયો માઈક્રો કેમેરા" },
        desc: { en: "See exactly what the doctor sees! Live 10x magnified high definition visuals of your cavities on screen.", gu: "ડોક્ટરની સાથે તમે પણ લાઈવ ટીવી સ્ક્રીન પર તમારા દાંતની અંદરની સડન અને બગાડ જોઈ શકો છો." },
        icon: "Tv"
      },
      {
        title: { en: "Premium Ergo Dental Lounge Chairs", gu: "સુવિધાજનક ડેન્ટલ લક્ઝરી ચેર" },
        desc: { en: "Double-articulated hydraulic neck supports with specialized zero-pressure memory foam cushioning.", gu: "ગરદન અને પીઠના સપોર્ટ માટે ઉત્તમ ગાદીવાળી ખુરશી, જે દર્દીના આરામમાં અનેક ગણો વધારો કરે છે." },
        icon: "Heart"
      }
    ]
  },
  appointmentForm: {
    sectionTitle: { en: "Schedule a Relaxing Appointment", gu: "ઓનલાઇન એપોઇન્ટમેન્ટ બુકિંગ" },
    subtitle: { en: "Confirm your dental consultation slot. Instant confirmation notice via WhatsApp & Email.", gu: "તમારી અનુકૂળતા મુજબ સમય પસંદ કરો. મોનિટરિંગ ટીમ દ્વારા એપોઇન્ટમેન્ટ કન્ફોર્મ કરો." },
    labelName: { en: "Full Name", gu: "તમારું આખું નામ" },
    labelPhone: { en: "Mobile number (preferably WhatsApp)", gu: "મોબાઈલ નંબર (વોટ્સએપ હોય તે)" },
    labelEmail: { en: "Email Address", gu: "ઈમેલ આઈડી" },
    labelDate: { en: "Preferred Appointment Date", gu: "પસંદગીની તારીખ" },
    labelTime: { en: "Preferred Appointment Slot", gu: "અનુકૂળ સમય" },
    labelTreatment: { en: "Dental Service Needed", gu: "જરૂરી ડેન્ટલ સારવાર" },
    labelMessage: { en: "Describe symptoms or requests (Optional)", gu: "તમારા લક્ષણો અથવા પૂછપરછ જણાવો" },
    submitBtn: { en: "Submit Booking Request", gu: "એપોઇન્ટમેન્ટ સબમિટ કરો" },
    submittingBtn: { en: "Registering in Dental System...", gu: "સારવાર સિસ્ટમમાં દાખલ થઈ રહ્યું છે..." },
    successHeader: { en: "Appointment Registered Successfully!", gu: "એપોઇન્ટમેન્ટ સફળતાપૂર્વક નોંધણી થઈ ગઈ છે!" },
    successBody: {
      en: "Your reservation request has been processed securely by our system. Please check your devices for a confirmatory draft.",
      gu: "તમારી વિગતો ક્લિનિકના કમ્પ્યુટરમાં સુરક્ષિત રીતે સેવ થઈ છે. કૃપા કરીને સક્રિય વોટ્સએપ પર કન્ફર્મેશન મેસેજ ચેક કરો."
    },
    successCtaWa: { en: "Send Direct Booking Draft to WhatsApp", gu: "વોટ્સએપ પર ડ્રાફ્ટ મેસેજ મોકલો" },
    successCtaAppList: { en: "View My Scheduled Appointments", gu: "મારા બુક થયેલા સમય પત્રકો જુઓ" }
  },
  contact: {
    sectionTitle: { en: "Reach Shree Rang Dental Clinic & Implant Center", gu: "અમારો ક્લિનિકલ સંપર્ક અને સરનામું" },
    addressLabel: { en: "Address", gu: "અમારું સરનામું" },
    addressText: {
      en: "1st Floor, Rudraksh Complex, Swami Premdas Chowk, Harni-Warasiya Ring Road, Harni, Vadodara, Gujarat 390006",
      gu: "પ્રથમ માળ, રુદ્રાક્ષ કોમ્પ્લેક્સ, સ્વામી પ્રેમદાસ ચોક, હરણી-વારસિયા રીંગ રોડ, હરણી, વડોદરા, ગુજરાત ૩૯૦૦૦૬"
    },
    navigationHelp: {
      en: "Location Code: 867F+38 Vadodara • High visibility corner above Swami Premdas Chowk. Lift facility available on site.",
      gu: "લોકેશન કોડ: 867F+38 વડોદરા • સ્વામી પ્રેમદાસ ચોક પાસે. લિફ્ટની ઉત્તમ સગવડ ઉપલબ્ધ છે."
    }
  }
};
