// ============ DATA ============
const SCHEMES = [
  { id:1, name:"PM-KISAN Samman Nidhi", cat:"subsidy", icon:"💸", iconBg:"rgba(26,128,64,0.12)", benefit:"₹6,000/year — Direct Bank Transfer", eligibility:"All small & marginal farmers", deadline:"Mar 31, 2025", status:"open", statusLabel:"● Open", desc:"Direct income support of ₹6,000 per year to all registered farmer families in 3 equal installments." },
  { id:2, name:"Pradhan Mantri Fasal Bima", cat:"insurance", icon:"🛡️", iconBg:"rgba(43,108,176,0.1)", benefit:"Crop Insurance up to ₹2 Lakh", eligibility:"All notified crop farmers", deadline:"Apr 15, 2025", status:"open", statusLabel:"● Open", desc:"Comprehensive crop insurance covering natural calamities, pest attacks, and post-harvest losses." },
  { id:3, name:"Kisan Credit Card (KCC)", cat:"credit", icon:"💳", iconBg:"rgba(245,166,35,0.12)", benefit:"Credit up to ₹3 Lakh @ 4% interest", eligibility:"All farmer families", deadline:"Jun 30, 2025", status:"open", statusLabel:"● Open", desc:"Flexible credit for agricultural operations, allied activities, and consumption at subsidized 4% interest." },
  { id:4, name:"PM Krishi Sinchai Yojana", cat:"irrigation", icon:"💧", iconBg:"rgba(14,165,233,0.1)", benefit:"90% subsidy on drip/sprinkler", eligibility:"Small & marginal farmers", deadline:"Feb 28, 2025", status:"closing", statusLabel:"⚡ Closing Soon", desc:"Water conservation and assured irrigation with heavy subsidies on micro-irrigation systems." },
  { id:5, name:"Soil Health Card Scheme", cat:"subsidy", icon:"🌱", iconBg:"rgba(26,128,64,0.12)", benefit:"Free soil testing + fertilizer advisory", eligibility:"All farmers", deadline:"Ongoing", status:"open", statusLabel:"● Open", desc:"Free soil health cards with nutrient status, pH levels, and crop-specific fertilizer recommendations." },
  { id:6, name:"National Agri Market (eNAM)", cat:"subsidy", icon:"🏪", iconBg:"rgba(168,85,247,0.1)", benefit:"Online mandi — 20% better prices", eligibility:"Registered farmers with smartphone", deadline:"Ongoing", status:"new", statusLabel:"★ New", desc:"Online trading portal linking farmers to 1,000+ mandis across India for better price discovery and transparency." },
];

const MANDI_DATA = [
  { crop:"🌾 Wheat", mandi:"Raipur, CG", price:2290, msp:2275, min:2200, max:2380, trend:"up", dot:"#22c55e" },
  { crop:"🍚 Rice (Common)", mandi:"Lucknow, UP", price:2150, msp:2183, min:2050, max:2250, trend:"down", dot:"#3b82f6" },
  { crop:"🌽 Maize", mandi:"Pune, MH", price:2105, msp:2090, min:2010, max:2180, trend:"up", dot:"#f59e0b" },
  { crop:"🪴 Cotton (Long)", mandi:"Nagpur, MH", price:7150, msp:7020, min:6900, max:7400, trend:"up", dot:"#a855f7" },
  { crop:"🎋 Sugarcane", mandi:"Meerut, UP", price:350, msp:340, min:330, max:365, trend:"same", dot:"#06b6d4" },
  { crop:"🫘 Soybean", mandi:"Indore, MP", price:4750, msp:4892, min:4600, max:4950, trend:"down", dot:"#ef4444" },
  { crop:"🌾 Wheat (Grade A)", mandi:"Ludhiana, PB", price:2340, msp:2275, min:2290, max:2400, trend:"up", dot:"#22c55e" },
  { crop:"🧅 Mustard", mandi:"Jaipur, RJ", price:5200, msp:5650, min:5000, max:5400, trend:"down", dot:"#f97316" },
];

const CHAT_KB = {
  'pm-kisan': "💰 PM-KISAN provides ₹6,000/year to farmer families in 3 installments.\n\nTo apply:\n1. Go to Schemes section\n2. Click PM-KISAN → Apply Now\n3. Fill Aadhar + bank details\n4. Verify & submit\n\nFunds credited directly to your DBT-linked bank account within 30 days!",
  'status': "📊 To track your application:\n1. Scroll to Application Tracker section\n2. Enter your Application ID\n3. Enter registered mobile\n4. Click Track Status\n\nCurrent avg processing time: 7–10 working days.",
  'soil': "🧪 Your Soil Health Index:\n\n🟢 Nitrogen: 68% — Adequate\n🟡 Phosphorus: 45% — Low, apply SSP 20 kg/acre\n🔵 Potassium: 81% — Excellent\n🟣 pH: 6.8 — Optimal\n🔴 Organic Carbon: 38% — Low, add FYM\n\nDownload your full Soil Health Card from the Advisory section.",
  'mandi': "💹 Today's Mandi Prices (Modal):\n\n🌾 Wheat: ₹2,290/q (MSP ₹2,275)\n🍚 Rice: ₹2,150/q (MSP ₹2,183)\n🌽 Maize: ₹2,105/q (MSP ₹2,090)\n🪴 Cotton: ₹7,150/q (MSP ₹7,020)\n🫘 Soybean: ₹4,750/q (MSP ₹4,892)\n\nFor full live prices, visit Mandi Prices section.",
  'weather': "🌦️ Current Weather — Raipur, CG:\n\n🌡️ Temperature: 28°C\n💧 Humidity: 72%\n💨 Wind: 14 km/h\n🌧️ Rainfall: 12mm\n\n⚠️ ALERT: High humidity — Wheat Rust risk. Spray fungicide within 48 hrs.\n\nFull 5-day forecast in Advisory section.",
  'register': "✍️ Registration is FREE and takes just 2 minutes!\n\nYou need:\n• Aadhar card number\n• Aadhar-linked mobile\n• Bank account (IFSC)\n• Land details\n\nScroll to Registration section to begin. You'll get a unique Farmer ID instantly!",
  'scheme': "📋 Currently 52 active schemes! Top ones:\n\n1. PM-KISAN — ₹6,000/year cash\n2. Fasal Bima — Crop insurance\n3. KCC — Credit at 4%\n4. PM Sinchai — 90% irrigation subsidy\n5. Soil Health Card — Free\n\nView all in the Schemes section.",
  'default': "I can help you with:\n\n📋 Scheme applications\n📊 Application status\n🌾 Crop advisories\n🌦️ Weather alerts\n💹 Mandi prices\n🧪 Soil health\n\nJust ask me anything or use the quick buttons above!"
};

const CROP_ADVICE = {
  Wheat: "🌾 <strong>Wheat Advisory:</strong> Optimal sowing: Nov 1–20. Apply DAP 50 kg/acre at sowing, urea 25 kg/acre at crown root stage. Expected yield: 18–22 q/acre. Current MSP: <strong>₹2,275/q</strong>. Market trend: <span style='color:#16a34a'>↑ Rising (+₹15 from last week)</span>. Pest watch: Rust risk HIGH — spray Propiconazole now.",
  Rice: "🍚 <strong>Rice Advisory:</strong> Transplanting: Jun 15–Jul 15. Maintain 2–5cm water level. Apply NPK 120:60:60 kg/ha. Expected yield: 22–28 q/acre. Current MSP: <strong>₹2,183/q</strong>. Market trend: <span style='color:#ef4444'>↓ Slight dip (seasonal)</span>. Stem borer alert — use Cartap Hydrochloride.",
  Cotton: "🪴 <strong>Cotton Advisory:</strong> Sow after first monsoon rain (Jun–Jul). Apply FYM 5 tons + NPK 32:16:16. Current MSP: <strong>₹7,020/q</strong>. Market: <span style='color:#16a34a'>↑ Good demand</span>. CRITICAL: Pink Bollworm — deploy pheromone traps immediately. Avoid continuous same pesticide.",
  Maize: "🌽 <strong>Maize Advisory:</strong> Rabi sowing: Oct–Nov. Apply nitrogen in 3 splits (1/3 basal, 1/3 at knee height, 1/3 tasseling). Expected yield: 25–35 q/acre. MSP: <strong>₹2,090/q</strong>. Market: <span style='color:#16a34a'>↑ Rising</span>. Fall Armyworm alert — use Emamectin Benzoate spray.",
  Sugarcane: "🎋 <strong>Sugarcane Advisory:</strong> Planting: Feb–Mar. Deep plowing required. Apply FYM 25 tons/acre + NPK 250:100:100 kg/ha split over 3 months. Duration: 10–12 months. Average recovery: 10.5%. SAP: ₹350/q. Watch for Red Rot disease — remove affected stalks immediately.",
  Soybean: "🫘 <strong>Soybean Advisory:</strong> Kharif crop — sow Jun 15–Jul 15. Inoculate seeds with Rhizobium + PSB culture. Row spacing: 45cm. Apply DAP 100 kg/ha basal. MSP: <strong>₹4,892/q</strong>. Market: <span style='color:#ef4444'>↓ Below MSP</span> — consider holding stock or selling via eNAM.",
};

const TICKER_ITEMS = [
  "🌾 PM-KISAN 18th Installment Released — Check Your Account Now",
  "⚠️ Wheat Rust Alert Issued for MP & CG — Apply Fungicide",
  "📋 New: Drone Subsidy Scheme for Farmers — Apply by Mar 31",
  "💰 MSP for Wheat 2024-25: ₹2,275/quintal Announced",
  "🌧 IMD Forecast: Above-Normal Rainfall for Kharif 2025",
  "🔔 Soil Health Card Renewal — Free Testing at KVK Centers",
  "📊 Rabi Sowing 2024-25: 8% Above Last Year Target",
  "🏦 KCC Interest Subvention: 3% Additional Relief Available",
];
