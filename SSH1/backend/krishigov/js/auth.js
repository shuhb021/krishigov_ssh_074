// ============ TRACKER ============
function trackApp() {
  const id = document.getElementById('trackerID').value.trim();
  const mob = document.getElementById('trackerMob').value.trim();
  if (!id && !mob) { showToast('⚠️ Enter your Application ID or mobile number', 'error'); return; }
  showToast(`🔍 Tracking application ${id || mob}... Status: Under Review`, 'info');
  setTimeout(() => showToast('📱 Status SMS sent to your registered mobile', 'success'), 1500);
}

// ============ LOGIN ============
let otpSent = false;
function sendOTP() {
  const a = document.getElementById('l-aadhar').value;
  const m = document.getElementById('l-mobile').value;
  if (!a || !m) { showToast('⚠️ Enter Aadhar and mobile number', 'error'); return; }
  const otp = Math.floor(100000 + Math.random() * 900000);
  sessionStorage.setItem('login_otp', otp);
  document.getElementById('otpDisplay').textContent = otp;
  document.getElementById('loginStep1').style.display = 'none';
  document.getElementById('loginStep2').style.display = '';
  otpSent = true;
  showToast('📱 OTP sent to your Aadhar-linked mobile', 'success');
}
function verifyOTP() {
  const entered = document.getElementById('l-otp').value.trim();
  const saved = sessionStorage.getItem('login_otp');
  if (entered === saved) {
    closeModal('loginModal');
    showToast('✅ Login successful! Welcome back, Farmer!', 'success');
    setTimeout(() => showToast('📊 Your dashboard is ready — 3 pending notifications', 'info'), 1500);
  } else {
    showToast('❌ Incorrect OTP. Please try again.', 'error');
  }
}
function switchTab(tab, btn) {
  document.querySelectorAll('.m-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('farmerLogin').style.display = tab === 'farmer' ? '' : 'none';
  document.getElementById('adminLogin').style.display = tab === 'admin' ? '' : 'none';
}
function adminLogin() {
  const u = document.getElementById('adm-user').value;
  const p = document.getElementById('adm-pass').value;
  if (!u || !p) { showToast('⚠️ Enter admin credentials', 'error'); return; }
  if (u.includes('@') && p.length >= 6) {
    closeModal('loginModal');
    showToast('🔐 Admin login successful! Redirecting to admin panel...', 'success');
  } else {
    showToast('❌ Invalid credentials', 'error');
  }
}

// ============ MODAL ============
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
