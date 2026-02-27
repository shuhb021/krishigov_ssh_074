// ============ TOAST ============
function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  el.innerHTML = `<span>${icon}</span> ${msg}`;
  c.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 500);
  }, 3500);
}

// ============ SCROLL ACTIVE NAV ============
const sections = ['hero','dashboard','schemes-sec','advisory-sec','mandi-sec','reg-sec'];
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && scrollPos >= el.offsetTop && scrollPos < (el.offsetTop + el.offsetHeight)) {
      navLinks.forEach(l => l.classList.remove('active'));
      if (navLinks[i]) navLinks[i].classList.add('active');
    }
  });
});

// ============ INTERSECTION OBSERVER for impact counters ============
const impactObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateImpact(); impactObs.disconnect(); } });
}, { threshold: 0.3 });
document.querySelectorAll('.impact-num').forEach(el => impactObs.observe(el));

const soilObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateSoilBars(); soilObs.disconnect(); } });
}, { threshold: 0.3 });
document.querySelectorAll('.soil-fill').forEach(el => soilObs.observe(el));
