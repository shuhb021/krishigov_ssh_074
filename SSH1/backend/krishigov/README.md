# KrishiGov Portal — File Structure

```
krishigov/
├── index.html              ← Main HTML (open this in browser)
├── css/
│   └── styles.css          ← All styles
├── js/
│   ├── config.js           ← API keys & Supabase init  ⬅ EDIT THIS
│   ├── data.js             ← Schemes, mandi, chatbot data
│   ├── weather.js          ← OpenWeatherMap API
│   ├── charts.js           ← Dashboard charts
│   ├── schemes.js          ← Scheme cards & apply
│   ├── mandi.js            ← Mandi price table
│   ├── advisory.js         ← Crop advisory tabs
│   ├── registration.js     ← Farmer registration → Supabase
│   ├── auth.js             ← Login, OTP, tracker
│   ├── chatbot.js          ← AI chatbot
│   ├── ui.js               ← Toast, modals, nav scroll
│   └── main.js             ← App init & counters
└── backend/
    ├── server.js           ← Express server (local/network hosting)
    └── package.json
```

## Setup

### 1. Add your API keys in js/config.js:
- `WEATHER_API_KEY` → Get free at openweathermap.org
- Supabase keys are already set

### 2. Create Supabase table (run in SQL Editor):
```sql
CREATE TABLE public.farmers (
  id bigint generated always as identity primary key,
  name text, mobile text, state text,
  district text, aadhar text, farmer_id text,
  created_at timestamptz default now()
);
ALTER TABLE public.farmers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert" ON public.farmers FOR INSERT WITH CHECK (true);
```

### 3. Run locally:
```bash
cd backend
npm install
npm start
```
Then open: http://localhost:5000

### 4. Access on local network:
The terminal will print your network IP like:
  Network: http://192.168.x.x:5000
Anyone on the same WiFi can open this URL.
