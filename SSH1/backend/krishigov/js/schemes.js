// ============ SCHEMES ============
let activeFilter = 'all';
function renderSchemes(list) {
  const grid = document.getElementById('schemesGrid');
  document.getElementById('schemesCount').textContent = `Showing ${list.length} scheme${list.length !== 1 ? 's' : ''}`;
  grid.innerHTML = list.map(s => `
    <div class="scheme-card" onclick="openSchemeById(${s.id})">
      <div class="sc-head">
        <div class="sc-icon" style="background:${s.iconBg}">${s.icon}</div>
        <div>
          <div class="sc-name">${s.name}</div>
          <div class="sc-cat">${s.cat.charAt(0).toUpperCase()+s.cat.slice(1)} Scheme</div>
          <span class="sc-pill ${s.status==='open'?'pill-open':s.status==='new'?'pill-new':'pill-closing'}">${s.statusLabel}</span>
        </div>
      </div>
      <div class="sc-benefit">🎁 ${s.benefit}</div>
      <div class="sc-meta">
        <span>👥 ${s.eligibility}</span>
        <span class="${s.deadline!=='Ongoing'?'sc-deadline':''}">📅 ${s.deadline}</span>
      </div>
      <div class="sc-btns">
        <button class="btn-apply" onclick="event.stopPropagation();openApply(${s.id})">Apply Now →</button>
        <button class="btn-info" onclick="event.stopPropagation();showSchemeInfo(${s.id})"><i class="fas fa-info"></i></button>
        <button class="btn-track" onclick="event.stopPropagation();showToast('🔍 Checking eligibility for ${s.name.replace(/'/g,'...')}...','info')"><i class="fas fa-check-circle"></i> Eligibility</button>
      </div>
    </div>`).join('');
}
function filterSchemes(q) {
  const f = SCHEMES.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.cat.includes(q.toLowerCase()) || s.benefit.toLowerCase().includes(q.toLowerCase()));
  renderSchemes(activeFilter === 'all' ? f : f.filter(s => s.cat === activeFilter));
}
function filterCat(cat, btn) {
  activeFilter = cat;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('schemeSearch').value;
  const list = cat === 'all' ? SCHEMES : SCHEMES.filter(s => s.cat === cat);
  renderSchemes(q ? list.filter(s => s.name.toLowerCase().includes(q.toLowerCase())) : list);
}
function openSchemeById(id) {
  const s = SCHEMES.find(x => x.id === id);
  if (!s) return;
  openApply(id);
}
function openApply(id) {
  const s = SCHEMES.find(x => x.id === id);
  document.getElementById('applyTitle').textContent = `Apply: ${s.name}`;
  document.getElementById('applyDesc').textContent = `${s.desc} Benefit: ${s.benefit}`;
  document.getElementById('applyForm').style.display = '';
  document.getElementById('applySuccess').style.display = 'none';
  document.getElementById('ap-aadhar').value = '';
  document.getElementById('ap-bank').value = '';
  document.getElementById('ap-ifsc').value = '';
  document.getElementById('ap-decl').checked = false;
  openModal('applyModal');
}
function showSchemeInfo(id) {
  const s = SCHEMES.find(x => x.id === id);
  showToast(`ℹ️ ${s.name}: ${s.desc.substring(0,80)}...`, 'info');
}
function submitApplication() {
  const a = document.getElementById('ap-aadhar').value;
  const b = document.getElementById('ap-bank').value;
  const ifsc = document.getElementById('ap-ifsc').value;
  const d = document.getElementById('ap-decl').checked;
  if (!a || !b || !ifsc) { showToast('⚠️ Please fill all required fields', 'error'); return; }
  if (!d) { showToast('⚠️ Please accept the declaration', 'error'); return; }
  const ref = 'APP-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('refCode').textContent = ref;
  document.getElementById('applyForm').style.display = 'none';
  document.getElementById('applySuccess').style.display = '';
  showToast('✅ Application submitted successfully!', 'success');
}
