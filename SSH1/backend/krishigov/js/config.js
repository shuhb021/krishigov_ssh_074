// ============ CONFIG ============
const CONFIG = {
  SUPABASE_URL: "https://pkxghpflppggkrpnxpir.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBreGdocGZscHBnZ2tycG54cGlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMjgzMTIsImV4cCI6MjA4NzcwNDMxMn0.soUHHSGtAvPq6EtQ3UiOd3ErokVEJZlRchsgRpSo5Ho",
  WEATHER_API_KEY: "YOUR_OPENWEATHERMAP_KEY_HERE", // ← Get free key at openweathermap.org
  WEATHER_DEFAULT_CITY: "New Delhi"
};

// ============ SUPABASE INIT ============
let supabaseClient;
try {
  const _supaLib = window.supabase || window['supabase'];
  supabaseClient = _supaLib.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  console.log("✅ Supabase Ready");
} catch(e) {
  console.error("❌ Supabase init failed:", e);
}
