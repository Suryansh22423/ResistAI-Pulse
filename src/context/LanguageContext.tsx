import React, { createContext, useContext, useState, useCallback } from "react";

export type Language = "en" | "hi" | "mr" | "te" | "ta";

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिंदी" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
];

// Translation dictionary
const translations: Record<string, Record<Language, string>> = {
  // Nav
  "nav.dashboard": { en: "Dashboard", hi: "डैशबोर्ड", mr: "डॅशबोर्ड", te: "డాష్‌బోర్డ్", ta: "டாஷ்போர்டு" },
  "nav.prediction": { en: "AI Prediction", hi: "AI भविष्यवाणी", mr: "AI भाकीत", te: "AI అంచనా", ta: "AI கணிப்பு" },
  "nav.heatmap": { en: "Heatmap", hi: "हीटमैप", mr: "हीटमॅप", te: "హీట్‌మ్యాప్", ta: "வெப்பவரைபடம்" },
  "nav.insights": { en: "Insights", hi: "अंतर्दृष्टि", mr: "अंतर्दृष्टी", te: "అంతర్దృష్టులు", ta: "நுண்ணறிவுகள்" },
  "nav.library": { en: "Antibiotic Library", hi: "एंटीबायोटिक लाइब्रेरी", mr: "प्रतिजैविक ग्रंथालय", te: "యాంటీబయాటిక్ లైబ్రరీ", ta: "நுண்ணுயிர் எதிர்ப்பி நூலகம்" },
  "nav.alerts": { en: "Alerts & Reports", hi: "अलर्ट और रिपोर्ट", mr: "सूचना आणि अहवाल", te: "హెచ్చరికలు & నివేదికలు", ta: "எச்சரிக்கைகள் & அறிக்கைகள்" },
  "nav.chatbot": { en: "AI Chatbot", hi: "AI चैटबॉट", mr: "AI चॅटबॉट", te: "AI చాట్‌బాట్", ta: "AI சாட்பாட்" },

  // Hero
  "hero.welcome": { en: "Welcome back, Doctor", hi: "नमस्ते डॉक्टर", mr: "नमस्कार डॉक्टर", te: "నమస్కారం డాక్టర్", ta: "வணக்கம் மருத்துவரே" },
  "hero.subtitle": { en: "Your AI-powered clinical decision support hub — analyze data, predict resistance, and get evidence-based recommendations.", hi: "आपका AI-संचालित नैदानिक निर्णय सहायता केंद्र — डेटा का विश्लेषण करें, प्रतिरोध की भविष्यवाणी करें, और साक्ष्य-आधारित सिफारिशें प्राप्त करें।", mr: "तुमचे AI-चालित क्लिनिकल निर्णय सहाय्य केंद्र — डेटा विश्लेषित करा, प्रतिकार अंदाज लावा, आणि पुराव्यावर आधारित शिफारसी मिळवा.", te: "మీ AI-ఆధారిత క్లినికల్ నిర్ణయ మద్దతు కేంద్రం — డేటాను విశ్లేషించండి, నిరోధకతను అంచనా వేయండి, మరియు ఆధారం-ఆధారిత సిఫార్సులను పొందండి.", ta: "உங்கள் AI-இயக்கப்படும் மருத்துவ முடிவு ஆதரவு மையம் — தரவை பகுப்பாய்வு செய்யுங்கள், எதிர்ப்பை கணிக்கவும், சான்று அடிப்படையிலான பரிந்துரைகளைப் பெறுங்கள்." },
  "hero.hospital": { en: "Sawai Man Singh Hospital, Jaipur", hi: "सवाई मान सिंह अस्पताल, जयपुर", mr: "सवाई मान सिंग हॉस्पिटल, जयपूर", te: "సవాయి మాన్ సింగ్ ఆసుపత్రి, జైపూర్", ta: "சவாய் மான் சிங் மருத்துவமனை, ஜெய்ப்பூர்" },

  // KPI stats
  "stat.predictions": { en: "Today's Predictions", hi: "आज की भविष्यवाणियाँ", mr: "आजचे अंदाज", te: "నేటి అంచనాలు", ta: "இன்றைய கணிப்புகள்" },
  "stat.patients": { en: "Patients Analyzed", hi: "विश्लेषित रोगी", mr: "विश्लेषित रुग्ण", te: "విశ్లేషించిన రోగులు", ta: "பகுப்பாய்வு செய்த நோயாளிகள்" },
  "stat.alerts": { en: "Critical Alerts", hi: "गंभीर अलर्ट", mr: "गंभीर सूचना", te: "క్లిష్టమైన హెచ్చరికలు", ta: "முக்கிய எச்சரிக்கைகள்" },
  "stat.activeCases": { en: "Active Cases", hi: "सक्रिय मामले", mr: "सक्रिय प्रकरणे", te: "యాక్టివ్ కేసులు", ta: "செயலில் உள்ள வழக்குகள்" },
  "stat.avgResistance": { en: "Avg Resistance", hi: "औसत प्रतिरोध", mr: "सरासरी प्रतिकार", te: "సగటు నిరోధకత", ta: "சராசரி எதிர்ப்பு" },
  "stat.timeSaved": { en: "Decision Time Saved", hi: "निर्णय समय बचत", mr: "निर्णय वेळ बचत", te: "నిర్ణయ సమయం ఆదా", ta: "முடிவு நேரம் சேமிப்பு" },
  "stat.stewardship": { en: "Stewardship Score", hi: "स्टीवर्डशिप स्कोर", mr: "स्टीवर्डशिप स्कोर", te: "స్టీవర్డ్‌షిప్ స్కోర్", ta: "பொறுப்பாளர் மதிப்பெண்" },
  "stat.regionalRisk": { en: "Regional Risk", hi: "क्षेत्रीय जोखिम", mr: "प्रादेशिक धोका", te: "ప్రాంతీయ ప్రమాదం", ta: "பிராந்திய ஆபத்து" },

  // Sections
  "section.quickAnalyzer": { en: "Quick Patient Analyzer", hi: "त्वरित रोगी विश्लेषक", mr: "जलद रुग्ण विश्लेषक", te: "త్వరిత రోగి విశ్లేషణ", ta: "விரைவு நோயாளி பகுப்பாய்வி" },
  "section.recommendations": { en: "Smart Antibiotic Recommendations", hi: "स्मार्ट एंटीबायोटिक सिफारिशें", mr: "स्मार्ट प्रतिजैविक शिफारसी", te: "స్మార్ట్ యాంటీబయాటిక్ సిఫార్సులు", ta: "ஸ்மார்ட் நுண்ணுயிர் எதிர்ப்பி பரிந்துரைகள்" },
  "section.antibiogram": { en: "Personalized Antibiogram", hi: "व्यक्तिगत एंटीबायोग्राम", mr: "वैयक्तिक अँटीबायोग्राम", te: "వ్యక్తిగత ఆంటీబయోగ్రామ్", ta: "தனிப்பயன் ஆன்டிபயோகிராம்" },
  "section.mdroRisk": { en: "MDRO Risk Assessment", hi: "MDRO जोखिम मूल्यांकन", mr: "MDRO धोका मूल्यांकन", te: "MDRO ప్రమాద అంచనా", ta: "MDRO ஆபத்து மதிப்பீடு" },
  "section.drugInteraction": { en: "Drug Interaction & Allergy Checker", hi: "दवा इंटरैक्शन और एलर्जी चेकर", mr: "औषध परस्परक्रिया आणि ॲलर्जी तपासक", te: "మందుల పరస్పర చర్య & అలర్జీ చెకర్", ta: "மருந்து தொடர்பு & ஒவ்வாமை சரிபார்ப்பான்" },
  "section.aware": { en: "AWaRe Stewardship", hi: "AWaRe स्टीवर्डशिप", mr: "AWaRe स्टीवर्डशिप", te: "AWaRe స్టీవర్డ్‌షిప్", ta: "AWaRe பொறுப்பாளர்" },
  "section.treatment": { en: "Treatment & De-escalation Advisor", hi: "उपचार और डी-एस्केलेशन सलाहकार", mr: "उपचार आणि डी-एस्केलेशन सल्लागार", te: "చికిత్స & డి-ఎస్కలేషన్ సలహాదారు", ta: "சிகிச்சை & டி-எஸ்கலேஷன் ஆலோசகர்" },
  "section.benchmarking": { en: "Hospital Benchmarking", hi: "अस्पताल बेंचमार्किंग", mr: "रुग्णालय बेंचमार्किंग", te: "ఆసుపత్రి బెంచ్‌మార్కింగ్", ta: "மருத்துவமனை அளவுகோல்" },
  "section.outbreakAlerts": { en: "Outbreak Early Warning", hi: "प्रकोप प्रारंभिक चेतावनी", mr: "उद्रेक पूर्व चेतावणी", te: "వ్యాప్తి ముందస్తు హెచ్చరిక", ta: "வெடிப்பு முன் எச்சரிக்கை" },
  "section.recentCases": { en: "Recent Cases & Tracking", hi: "हालिया मामले और ट्रैकिंग", mr: "अलीकडील प्रकरणे आणि मागोवा", te: "ఇటీవలి కేసులు & ట్రాకింగ్", ta: "சமீபத்திய வழக்குகள் & கண்காணிப்பு" },
  "section.diagnostics": { en: "Diagnostic Stewardship", hi: "नैदानिक स्टीवर्डशिप", mr: "निदान स्टीवर्डशिप", te: "డయాగ్నస్టిక్ స్టీవర్డ్‌షిప్", ta: "கண்டறிதல் பொறுப்பாளர்" },
  "section.decisionSummary": { en: "AI Decision Support Summary", hi: "AI निर्णय सहायता सारांश", mr: "AI निर्णय सहाय्य सारांश", te: "AI నిర్ణయ మద్దతు సారాంశం", ta: "AI முடிவு ஆதரவு சுருக்கம்" },
  "section.whatIf": { en: "What-If Scenario Simulator", hi: "अगर-तो परिदृश्य सिम्युलेटर", mr: "काय-जर परिस्थिती सिम्युलेटर", te: "ఏమైతే-ఏమి దృశ్య అనుకరణ", ta: "என்ன-இருந்தால் காட்சி உருவகி" },
  "section.costInsights": { en: "Cost & Sustainability", hi: "लागत और स्थिरता", mr: "खर्च आणि शाश्वतता", te: "ఖర్చు & స్థిరత్వం", ta: "செலவு & நிலைத்தன்மை" },
  "section.miniHeatmap": { en: "Regional Resistance Snapshot", hi: "क्षेत्रीय प्रतिरोध स्नैपशॉट", mr: "प्रादेशिक प्रतिकार स्नॅपशॉट", te: "ప్రాంతీయ నిరోధకత స్నాప్‌షాట్", ta: "பிராந்திய எதிர்ப்பு ஸ்னாப்ஷாட்" },
  "section.resistanceBars": { en: "Resistance Summary", hi: "प्रतिरोध सारांश", mr: "प्रतिकार सारांश", te: "నిరోధకత సారాంశం", ta: "எதிர்ப்பு சுருக்கம்" },

  // Buttons & Labels
  "btn.analyze": { en: "Analyze Now", hi: "अभी विश्लेषण करें", mr: "आत्ता विश्लेषण करा", te: "ఇప్పుడు విశ్లేషించండి", ta: "இப்போது பகுப்பாய்வு செய்" },
  "btn.analyzing": { en: "Analyzing...", hi: "विश्लेषण हो रहा है...", mr: "विश्लेषण सुरू आहे...", te: "విశ్లేషిస్తోంది...", ta: "பகுப்பாய்வு செய்கிறது..." },
  "btn.selectThis": { en: "Select This", hi: "यह चुनें", mr: "हे निवडा", te: "దీన్ని ఎంచుకోండి", ta: "இதைத் தேர்ந்தெடு" },
  "btn.exportPDF": { en: "Export PDF", hi: "PDF निर्यात", mr: "PDF निर्यात", te: "PDF ఎగుమతి", ta: "PDF ஏற்றுமதி" },
  "btn.exportCSV": { en: "Export CSV", hi: "CSV निर्यात", mr: "CSV निर्यात", te: "CSV ఎగుమతి", ta: "CSV ஏற்றுமதி" },
  "btn.print": { en: "Print", hi: "प्रिंट", mr: "प्रिंट", te: "ప్రింట్", ta: "அச்சிடு" },
  "btn.feedback": { en: "Help Improve AI", hi: "AI सुधारने में मदद करें", mr: "AI सुधारण्यात मदत करा", te: "AI మెరుగుపరచడంలో సహాయపడండి", ta: "AI மேம்படுத்த உதவுங்கள்" },
  "btn.labReport": { en: "Lab Report", hi: "लैब रिपोर्ट", mr: "लॅब अहवाल", te: "ల్యాబ్ రిపోర్ట్", ta: "ஆய்வக அறிக்கை" },

  // Labels
  "label.age": { en: "Age", hi: "आयु", mr: "वय", te: "వయస్సు", ta: "வயது" },
  "label.bacteria": { en: "Bacteria", hi: "बैक्टीरिया", mr: "जीवाणू", te: "బ్యాక్టీరియా", ta: "பாக்டீரியா" },
  "label.infection": { en: "Infection Type", hi: "संक्रमण प्रकार", mr: "संसर्ग प्रकार", te: "ఇన్ఫెక్షన్ రకం", ta: "நோய்த்தொற்று வகை" },
  "label.state": { en: "State", hi: "राज्य", mr: "राज्य", te: "రాష్ట్రం", ta: "மாநிலம்" },
  "label.antibiotic": { en: "Antibiotic", hi: "एंटीबायोटिक", mr: "प्रतिजैविक", te: "యాంటీబయాటిక్", ta: "நுண்ணுயிர் எதிர்ப்பி" },
  "label.resistance": { en: "Resistance", hi: "प्रतिरोध", mr: "प्रतिकार", te: "నిరోధకత", ta: "எதிர்ப்பு" },
  "label.susceptibility": { en: "Susceptibility", hi: "संवेदनशीलता", mr: "संवेदनशीलता", te: "సున్నితత్వం", ta: "உணர்திறன்" },
  "label.confidence": { en: "Confidence", hi: "विश्वास", mr: "विश्वास", te: "నమ్మకం", ta: "நம்பகத்தன்மை" },
  "label.recommended": { en: "Recommended", hi: "अनुशंसित", mr: "शिफारस केलेले", te: "సిఫార్సు చేయబడింది", ta: "பரிந்துரைக்கப்பட்டது" },
  "label.avoid": { en: "Avoid", hi: "बचें", mr: "टाळा", te: "నివారించండి", ta: "தவிர்க்கவும்" },
  "label.consider": { en: "Consider", hi: "विचार करें", mr: "विचार करा", te: "పరిగణించండి", ta: "பரிசீலிக்கவும்" },
  "label.high": { en: "High", hi: "उच्च", mr: "उच्च", te: "అధిక", ta: "அதிக" },
  "label.moderate": { en: "Moderate", hi: "मध्यम", mr: "मध्यम", te: "మధ్యస్థ", ta: "மிதமான" },
  "label.low": { en: "Low", hi: "निम्न", mr: "कमी", te: "తక్కువ", ta: "குறைவான" },
  "label.noData": { en: "No data", hi: "कोई डेटा नहीं", mr: "डेटा नाही", te: "డేటా లేదు", ta: "தரவு இல்லை" },
  "label.year": { en: "Year", hi: "वर्ष", mr: "वर्ष", te: "సంవత్సరం", ta: "ஆண்டு" },

  // Heatmap
  "heatmap.title": { en: "Resistance Heatmap – India", hi: "प्रतिरोध हीटमैप – भारत", mr: "प्रतिकार हीटमॅप – भारत", te: "నిరోధకత హీట్‌మ్యాప్ – భారతదేశం", ta: "எதிர்ப்பு வெப்பவரைபடம் – இந்தியா" },
  "heatmap.subtitle": { en: "Interactive state-level antibiotic resistance visualization", hi: "इंटरैक्टिव राज्य-स्तरीय एंटीबायोटिक प्रतिरोध विज़ुअलाइज़ेशन", mr: "इंटरॅक्टिव राज्य-स्तरीय प्रतिजैविक प्रतिकार दृश्यीकरण", te: "ఇంటరాక్టివ్ రాష్ట్ర-స్థాయి యాంటీబయాటిక్ నిరోధకత దృశ్యీకరణ", ta: "ஊடாடும் மாநில அளவிலான நுண்ணுயிர் எதிர்ப்பி எதிர்ப்பு காட்சிப்படுத்தல்" },
  "heatmap.legend": { en: "Color Legend", hi: "रंग संकेत", mr: "रंग संकेत", te: "రంగు సూచిక", ta: "நிற குறியீடு" },
  "heatmap.topStates": { en: "Top Resistance States", hi: "शीर्ष प्रतिरोध राज्य", mr: "शीर्ष प्रतिकार राज्ये", te: "అగ్ర నిరోధకత రాష్ట్రాలు", ta: "முதல் எதிர்ப்பு மாநிலங்கள்" },
  "heatmap.stateDetails": { en: "State Details", hi: "राज्य विवरण", mr: "राज्य तपशील", te: "రాష్ట్ర వివరాలు", ta: "மாநில விவரங்கள்" },
  "heatmap.avoidEmpirical": { en: "Avoid empirical use", hi: "अनुभवजन्य उपयोग से बचें", mr: "अनुभवजन्य वापरा टाळा", te: "అనుభవ వాడకం నివారించండి", ta: "அனுபவ பயன்பாட்டைத் தவிர்க்கவும்" },
  "heatmap.useWithCaution": { en: "Use with caution", hi: "सावधानी से उपयोग करें", mr: "सावधगिरीने वापरा", te: "జాగ్రత్తగా వాడండి", ta: "எச்சரிக்கையுடன் பயன்படுத்தவும்" },

  // Chatbot
  "chatbot.title": { en: "ResistAI Assistant", hi: "ResistAI सहायक", mr: "ResistAI सहाय्यक", te: "ResistAI సహాయకుడు", ta: "ResistAI உதவியாளர்" },
  "chatbot.online": { en: "Online • AI Clinical Support", hi: "ऑनलाइन • AI क्लिनिकल सहायता", mr: "ऑनलाइन • AI क्लिनिकल सहाय्य", te: "ఆన్‌లైన్ • AI క్లినికల్ మద్దతు", ta: "ஆன்லைன் • AI மருத்துவ ஆதரவு" },
  "chatbot.placeholder": { en: "Ask about resistance patterns, treatments...", hi: "प्रतिरोध पैटर्न, उपचार के बारे में पूछें...", mr: "प्रतिकार नमुने, उपचार बद्दल विचारा...", te: "నిరోధకత నమూనాలు, చికిత్సల గురించి అడగండి...", ta: "எதிர்ப்பு முறைகள், சிகிச்சைகள் பற்றி கேளுங்கள்..." },

  // Login
  "login.title": { en: "Sign In", hi: "साइन इन", mr: "साइन इन", te: "సైన్ ఇన్", ta: "உள்நுழைக" },
  "login.guest": { en: "Continue as Guest", hi: "अतिथि के रूप में जारी रखें", mr: "अतिथी म्हणून सुरू ठेवा", te: "అతిథిగా కొనసాగించు", ta: "விருந்தினராக தொடரவும்" },
  "login.signup": { en: "Create Account", hi: "खाता बनाएं", mr: "खाते तयार करा", te: "ఖాతా సృష్టించు", ta: "கணக்கை உருவாக்கு" },
};

interface LanguageCtx {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageCtx>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = useCallback((key: string): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[language] || entry.en || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
