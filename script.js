// Initialize Lucide icons
lucide.createIcons();

// Language translations
const translations = {
  english: {
    // Navbar
    dashboard: "Dashboard",
    cropLibrary: "Crop Library",
    recommendations: "Recommendations",
    settings: "Settings",
    
    // Welcome section
    welcome: "Welcome, Farmer Ankit!",
    farmOverview: "Here's your farm overview for today.",
    
    // KPI Cards
    predictedYield: "Predicted Yield",
    cropHealthScore: "Crop Health Score",
    nextAction: "Next Action",
    weatherAlert: "Weather Alert",
    fromAverage: "+12% from average",
    optimal: "Optimal",
    irrigateField: "Irrigate Field 3",
    within24Hours: "Within 24 hours",
    sunny: "Sunny, 28°C",
    noRain: "5 km/h, No rain expected",
    
    // Charts and sections
    yieldPredictionTrend: "Yield Prediction Trend",
    weatherForecast: "7-Day Weather Forecast",
    soilHealthSummary: "Soil Health Summary",
    urgentRecommendations: "Urgent Recommendations",
    
    // Soil elements
    nitrogen: "Nitrogen (N)",
    phosphorus: "Phosphorus (P)",
    potassium: "Potassium (K)",
    phLevel: "pH Level",
    moderate: "Moderate",
    
    // Days of week
    today: "Today",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    sun: "Sun",
    
    // Recommendations
    adjustIrrigation: "Adjust irrigation for Maize Field 1.",
    soilMoistureLow: "Reason: Soil moisture low.",
    checkPests: "Check for pests in Wheat Plot 2.",
    earlyBlight: "Reason: Early blight detected.",
    markAsApplied: "Mark as Applied",
    applied: "Applied ✅",
    
    // Farm options
    maizeField1: "Maize Field 1",
    wheatPlot2: "Wheat Plot 2",
    vegetablePatch: "Vegetable Patch"
  },
  
  bengali: {
    // Navbar
    dashboard: "ড্যাশবোর্ড",
    cropLibrary: "ফসল লাইব্রেরি",
    recommendations: "সুপারিশ",
    settings: "সেটিংস",
    
    // Welcome section
    welcome: "স্বাগতম, কৃষক অংকিত!",
    farmOverview: "আজকের জন্য আপনার খামারের সংক্ষিপ্ত বিবরণ।",
    
    // KPI Cards
    predictedYield: "পূর্বাভাসিত ফলন",
    cropHealthScore: "ফসলের স্বাস্থ্য স্কোর",
    nextAction: "পরবর্তী পদক্ষেপ",
    weatherAlert: "আবহাওয়া সতর্কতা",
    fromAverage: "গড়ের থেকে +১২%",
    optimal: "সর্বোত্তম",
    irrigateField: "ক্ষেত ৩ সেচ করুন",
    within24Hours: "২৪ ঘন্টার মধ্যে",
    sunny: "রৌদ্রোজ্জ্বল, ২৮°সে",
    noRain: "৫ কি.মি./ঘন্টা, বৃষ্টির সম্ভাবনা নেই",
    
    // Charts and sections
    yieldPredictionTrend: "ফলন পূর্বাভাসের প্রবণতা",
    weatherForecast: "৭-দিনের আবহাওয়ার পূর্বাভাস",
    soilHealthSummary: "মাটির স্বাস্থ্যের সারসংক্ষেপ",
    urgentRecommendations: "জরুরি সুপারিশ",
    
    // Soil elements
    nitrogen: "নাইট্রোজেন (N)",
    phosphorus: "ফসফরাস (P)",
    potassium: "পটাসিয়াম (K)",
    phLevel: "pH স্তর",
    moderate: "মধ্যম",
    
    // Days of week
    today: "আজ",
    tue: "মঙ্গল",
    wed: "বুধ",
    thu: "বৃহস্পতি",
    fri: "শুক্র",
    sat: "শনি",
    sun: "রবি",
    
    // Recommendations
    adjustIrrigation: "ভুট্টা ক্ষেত ১-এর জন্য সেচ সামঞ্জস্য করুন।",
    soilMoistureLow: "কারণ: মাটির আর্দ্রতা কম।",
    checkPests: "গম প্লট ২-এ কীটপতঙ্গ পরীক্ষা করুন।",
    earlyBlight: "কারণ: প্রাথমিক ব্লাইট সনাক্ত।",
    markAsApplied: "প্রয়োগ করা হিসেবে চিহ্নিত করুন",
    applied: "প্রয়োগ করা হয়েছে ✅",
    
    // Farm options
    maizeField1: "ভুট্টা ক্ষেত ১",
    wheatPlot2: "গম প্লট ২",
    vegetablePatch: "সবজি প্যাচ"
  },
  
  hindi: {
    // Navbar
    dashboard: "डैशबोर्ड",
    cropLibrary: "फसल पुस्तकालय",
    recommendations: "सिफारिशें",
    settings: "सेटिंग्स",
    
    // Welcome section
    welcome: "स्वागत है, किसान अंकित!",
    farmOverview: "यहाँ आज के लिए आपके खेत का अवलोकन है।",
    
    // KPI Cards
    predictedYield: "अनुमानित उपज",
    cropHealthScore: "फसल स्वास्थ्य स्कोर",
    nextAction: "अगली कार्रवाई",
    weatherAlert: "मौसम चेतावनी",
    fromAverage: "औसत से +१२%",
    optimal: "अनुकूल",
    irrigateField: "खेत ३ की सिंचाई करें",
    within24Hours: "२४ घंटे के भीतर",
    sunny: "धूप, २८°से",
    noRain: "५ कि.मी./घंटा, बारिश की उम्मीद नहीं",
    
    // Charts and sections
    yieldPredictionTrend: "उपज पूर्वानुमान प्रवृत्ति",
    weatherForecast: "७-दिन मौसम पूर्वानुमान",
    soilHealthSummary: "मिट्टी स्वास्थ्य सारांश",
    urgentRecommendations: "जरूरी सिफारिशें",
    
    // Soil elements
    nitrogen: "नाइट्रोजन (N)",
    phosphorus: "फास्फोरस (P)",
    potassium: "पोटेशियम (K)",
    phLevel: "pH स्तर",
    moderate: "मध्यम",
    
    // Days of week
    today: "आज",
    tue: "मंगल",
    wed: "बुध",
    thu: "गुरु",
    fri: "शुक्र",
    sat: "शनि",
    sun: "रवि",
    
    // Recommendations
    adjustIrrigation: "मक्का खेत १ के लिए सिंचाई समायोजित करें।",
    soilMoistureLow: "कारण: मिट्टी की नमी कम।",
    checkPests: "गेहूं प्लॉट २ में कीटों की जांच करें।",
    earlyBlight: "कारण: प्रारंभिक ब्लाइट का पता चला।",
    markAsApplied: "लागू के रूप में चिह्नित करें",
    applied: "लागू किया गया ✅",
    
    // Farm options
    maizeField1: "मक्का खेत १",
    wheatPlot2: "गेहूं प्लॉट २",
    vegetablePatch: "सब्जी पैच"
  }
};

// Current language
let currentLanguage = 'english';

// Function to translate text
function translatePage(language) {
  currentLanguage = language;
  const t = translations[language];
  
  // Update navbar
  document.querySelector('[data-translate="dashboard"]').textContent = t.dashboard;
  document.querySelector('[data-translate="cropLibrary"]').textContent = t.cropLibrary;
  document.querySelector('[data-translate="recommendations"]').textContent = t.recommendations;
  document.querySelector('[data-translate="settings"]').textContent = t.settings;
  
  // Update welcome section
  document.querySelector('[data-translate="welcome"]').textContent = t.welcome;
  document.querySelector('[data-translate="farmOverview"]').textContent = t.farmOverview;
  
  // Update all elements with data-translate attribute
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    if (t[key]) {
      element.textContent = t[key];
    }
  });
  
  // Update select options
  document.querySelectorAll('option[data-translate]').forEach(option => {
    const key = option.getAttribute('data-translate');
    if (t[key]) {
      option.textContent = t[key];
    }
  });
}

// Language selector event listener
document.querySelector('.dropdown-select').addEventListener('change', function(e) {
  const selectedValue = e.target.value;
  let language = 'english';
  
  switch(selectedValue) {
    case 'বাংলা':
      language = 'bengali';
      break;
    case 'हिन्दी':
      language = 'hindi';
      break;
    default:
      language = 'english';
  }
  
  translatePage(language);
});

// Handle "Mark as Applied" buttons
document.querySelectorAll(".mark-applied").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.closest(".recommendation-item");
    item.style.opacity = "0.5";
    button.textContent = translations[currentLanguage].applied;
    button.disabled = true;
  });
});

// Initialize page
translatePage('english');