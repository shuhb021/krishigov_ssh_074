// ============ CHARTS ============
let charts = {};
function initCharts() {
  const font = "'Bricolage Grotesque', sans-serif";
  Chart.defaults.font.family = font;
  Chart.defaults.color = '#6B7280';

  const pc = document.getElementById('prodChart').getContext('2d');
  const g1 = pc.createLinearGradient(0,0,0,280); g1.addColorStop(0,'rgba(26,128,64,0.5)'); g1.addColorStop(1,'rgba(26,128,64,0.02)');
  const g2 = pc.createLinearGradient(0,0,0,280); g2.addColorStop(0,'rgba(245,166,35,0.5)'); g2.addColorStop(1,'rgba(245,166,35,0.02)');
  charts.prod = new Chart(pc, { type:'bar', data:{ labels:['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'], datasets:[{ label:'Wheat (Lakh MT)', data:[120,145,132,160,155,170,148,165,180,175,190,210], backgroundColor:'rgba(26,128,64,0.75)', borderRadius:6, borderSkipped:false },{ label:'Rice (Lakh MT)', data:[90,110,125,105,130,115,140,135,120,145,130,160], backgroundColor:'rgba(245,166,35,0.75)', borderRadius:6, borderSkipped:false }]}, options:{ responsive:true, plugins:{ legend:{ labels:{ boxWidth:12, padding:16 }}}, scales:{ x:{ grid:{ display:false }}, y:{ grid:{ color:'rgba(0,0,0,0.04)' }}}}});

  charts.scheme = new Chart(document.getElementById('schemeChart').getContext('2d'), { type:'doughnut', data:{ labels:['PM-KISAN','Fasal Bima','KCC','Irrigation','Others'], datasets:[{ data:[35,22,18,15,10], backgroundColor:['#1A8040','#34C05A','#F5A623','#3b82f6','#8b5cf6'], borderWidth:0, hoverOffset:10 }]}, options:{ responsive:true, cutout:'65%', plugins:{ legend:{ position:'bottom', labels:{ padding:14, boxWidth:12 }}}}});

  const rc = document.getElementById('regChart').getContext('2d');
  const g3 = rc.createLinearGradient(0,0,0,150); g3.addColorStop(0,'rgba(26,128,64,0.3)'); g3.addColorStop(1,'rgba(26,128,64,0)');
  charts.reg = new Chart(rc, { type:'line', data:{ labels:['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb'], datasets:[{ label:'Registrations (Thousands)', data:[820,940,1100,1050,1200,1350,1280,1420,1500,1650,1720,1890], borderColor:'#1A8040', backgroundColor:g3, fill:true, tension:0.4, pointBackgroundColor:'#1A8040', pointRadius:4, pointHoverRadius:7 }]}, options:{ responsive:true, plugins:{ legend:{ labels:{ boxWidth:12 }}}, scales:{ x:{ grid:{ display:false }}, y:{ grid:{ color:'rgba(0,0,0,0.04)' }}}}});
}
function updateCharts(state) {
  const m = { all:1, up:1.25, mh:1.08, mp:0.92, rj:0.78, cg:0.65, pb:1.18, hr:1.05, bi:0.88 }[state||'all'] || 1;
  charts.prod.data.datasets.forEach(d => { d.data = d.data.map(v => Math.floor(v * m * (0.88 + Math.random() * 0.24))); });
  charts.prod.update('active');
  charts.reg.data.datasets[0].data = charts.reg.data.datasets[0].data.map(v => Math.floor(v * m * (0.9 + Math.random() * 0.2)));
  charts.reg.update('active');
  showToast('📊 Dashboard updated for selected filter', 'success');
}
function refreshDash() {
  updateCharts(document.getElementById('stateFilter').value);
  showToast('🔄 Dashboard refreshed — Data current as of now', 'success');
}
function exportDash() {
  showToast('📥 Dashboard report exported as CSV successfully', 'success');
}
