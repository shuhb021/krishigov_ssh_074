// ============ WEATHER API ============
const WEATHER_ICONS = {
  '01d':'☀️','01n':'🌙','02d':'⛅','02n':'⛅',
  '03d':'☁️','03n':'☁️','04d':'☁️','04n':'☁️',
  '09d':'🌧','09n':'🌧','10d':'🌦','10n':'🌧',
  '11d':'⛈','11n':'⛈','13d':'❄️','13n':'❄️','50d':'🌫','50n':'🌫'
};
const CROP_TIPS = {
  'clear sky':'☀️ Clear skies — ideal for spraying and fieldwork.',
  'few clouds':'🌤 Light clouds — good conditions for most field operations.',
  'scattered clouds':'⛅ Partly cloudy — suitable for sowing.',
  'broken clouds':'☁️ Cloudy — monitor for moisture buildup.',
  'shower rain':'🌧 Showers expected — delay harvesting.',
  'rain':'🌧 Rain — postpone spraying and outdoor operations.',
  'thunderstorm':'⛈ Thunderstorm — avoid fieldwork. Stay safe.',
  'snow':'❄️ Snow — protect crops from frost damage.',
  'mist':'🌫 Mist — watch for fungal disease risk.',
  'haze':'🌫 Hazy — reduce irrigation to prevent waterlogging.'
};
function getCropTip(desc) {
  const key = Object.keys(CROP_TIPS).find(k => desc.toLowerCase().includes(k));
  return key ? CROP_TIPS[key] : '🌾 Monitor crop conditions closely.';
}
async function fetchWeather(city) {
  city = (city || '').trim();
  if (!city) { showToast('⚠️ Enter a city name first', 'error'); return; }
  if (CONFIG.WEATHER_API_KEY === 'YOUR_OPENWEATHERMAP_KEY_HERE') {
    showToast('⚠️ Add your OpenWeatherMap API key in CONFIG', 'error');
    return;
  }
  showToast('🌤 Fetching weather for ' + city + '...', 'info');
  try {
    // Current weather
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${CONFIG.WEATHER_API_KEY}&units=metric`);
    if (!res.ok) { showToast('❌ City not found. Try again.', 'error'); return; }
    const w = await res.json();
    document.getElementById('wcCity').textContent = w.name + ', ' + w.sys.country;
    document.getElementById('wcTemp').textContent = Math.round(w.main.temp) + '°C';
    const desc = w.weather[0].description;
    document.getElementById('wcCond').textContent = (WEATHER_ICONS[w.weather[0].icon] || '🌡') + ' ' + desc.charAt(0).toUpperCase() + desc.slice(1) + ' — ' + getCropTip(desc);
    document.getElementById('wcIcon').innerHTML = '<span style="font-size:2.5rem">' + (WEATHER_ICONS[w.weather[0].icon] || '🌡') + '</span>';
    document.getElementById('wcHumidity').textContent = w.main.humidity + '%';
    document.getElementById('wcWind').textContent = Math.round(w.wind.speed * 3.6) + ' km/h';
    document.getElementById('wcFeels').textContent = Math.round(w.main.feels_like) + '°C';
    document.getElementById('wcVis').textContent = ((w.visibility || 0) / 1000).toFixed(1) + ' km';
    // 5-day forecast
    const fr = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${CONFIG.WEATHER_API_KEY}&units=metric&cnt=40`);
    const fd = await fr.json();
    const days = {};
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    fd.list.forEach(item => {
      const d = new Date(item.dt * 1000);
      const key = d.toDateString();
      if (!days[key]) days[key] = { day: dayNames[d.getDay()], icon: item.weather[0].icon, temps: [] };
      days[key].temps.push(item.main.temp);
    });
    const forecastDays = Object.values(days).slice(1, 6);
    const fc = document.getElementById('wcForecast');
    fc.innerHTML = forecastDays.map(d => {
      const avg = Math.round(d.temps.reduce((a,b)=>a+b,0)/d.temps.length);
      return `<div class="wc-day"><div class="day">${d.day}</div><div>${WEATHER_ICONS[d.icon]||'🌡'}</div><div class="temp">${avg}°C</div></div>`;
    }).join('');
    showToast('✅ Weather updated for ' + w.name, 'success');
  } catch(err) {
    console.error('Weather fetch error:', err);
    showToast('❌ Weather fetch failed. Check API key or network.', 'error');
  }
}
