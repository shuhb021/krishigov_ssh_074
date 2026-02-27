// ============ MAIN — App Init ============
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('splash').classList.add('gone'), 2400);
  initTicker();
  renderSchemes(SCHEMES);
  renderMandi();
  animateHeroCards();
  initCharts();
  setTimeout(animateImpact, 3000);
  setTimeout(animateSoilBars, 3500);
  // Auto-load default city weather
  document.getElementById('weatherCityInput').value = CONFIG.WEATHER_DEFAULT_CITY;
  setTimeout(() => fetchWeather(CONFIG.WEATHER_DEFAULT_CITY), 2600);
});

// ============ TICKER ============
function initTicker() {
  const track = document.getElementById('tickerTrack');
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  track.innerHTML = items.map(t => `<span class="ticker-item">▶ ${t}</span>`).join('');
}

// ============ NAV ============
function gotoSection(id) {
  const el = document.getElementById(id) || document.querySelector(`.${id}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
}
function toggleMob() {
  document.getElementById('mobNav').classList.toggle('open');
}

// ============ NAV ============
function gotoSection(id) {
  const el = document.getElementById(id) || document.querySelector(`.${id}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
}
function toggleMob() {
  document.getElementById('mobNav').classList.toggle('open');
}

// ============ LANGUAGE ============
let isHindi = false;
const T = {
  heroDesc: { en: "A unified digital platform connecting 1.4 crore farmers to government schemes, real-time advisories, and market intelligence — secure, accessible, impactful.", hi: "एक एकीकृत डिजिटल प्लेटफॉर्म जो 1.4 करोड़ किसानों को सरकारी योजनाओं, रियल-टाइम सलाह और बाज़ार की जानकारी से जोड़ता है।" },
  featTitle: { en: "Everything a Farmer Needs", hi: "किसान की हर जरूरत" },
  featSub: { en: "One portal. All services. From subsidies to soil health — available 24/7 in your language.", hi: "एक पोर्टल। सभी सेवाएं। सब्सिडी से मृदा स्वास्थ्य तक — आपकी भाषा में 24/7 उपलब्ध।" },
};
function toggleLang() {
  isHindi = !isHindi;
  document.getElementById('langToggle').textContent = isHindi ? 'English' : 'हिंदी';
  Object.keys(T).forEach(k => {
    const el = document.getElementById(k);
    if (el) el.textContent = isHindi ? T[k].hi : T[k].en;
  });
  showToast(isHindi ? '🇮🇳 Hindi / हिंदी में बदला गया' : '🇬🇧 Switched to English', 'success');
}

// ============ COUNTERS ============
function animateVal(el, start, end, dur, fmt) {
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(start + (end - start) * ease);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function animateHeroCards() {
  animateVal(document.getElementById('hc1'), 0, 1.42, 1800, v => v.toFixed(2) + ' Cr');
  animateVal(document.getElementById('hc2'), 0, 52, 1400, v => Math.floor(v));
  animateVal(document.getElementById('hc3'), 0, 48000, 2000, v => '₹' + Math.floor(v).toLocaleString('en-IN') + ' Cr');
  animateVal(document.getElementById('hc4'), 0, 28, 1200, v => Math.floor(v));
}
function animateImpact() {
  document.querySelectorAll('.impact-num[data-target]').forEach(el => {
    const t = parseInt(el.dataset.target);
    const fmt = el.dataset.fmt;
    animateVal(el, 0, t, 2200, v => {
      if (fmt === 'crore') return (v / 10000000).toFixed(2) + ' Cr';
      if (fmt === 'k-cr') return Math.floor(v / 1000) + ',000';
      return Math.floor(v).toLocaleString('en-IN');
    });
  });
}
function animateSoilBars() {
  document.querySelectorAll('.soil-fill[data-w]').forEach(bar => {
    bar.style.width = bar.dataset.w + '%';
  });
}
