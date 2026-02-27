// ============ REGISTRATION ============
function fmtAadhar(el) {
  let v = el.value.replace(/\D/g,'').slice(0,12);
  el.value = v.replace(/(.{4})(.{0,4})(.{0,4})/,'$1 $2 $3').trim();
}
function validateField(id, check) {
  const fld = document.getElementById(id);
  const wrap = fld?.closest('.field');
  if (!wrap) return check;
  if (!check) { wrap.classList.add('invalid'); return false; }
  wrap.classList.remove('invalid'); return true;
}
// Store form data temporarily until OTP is verified
let pendingFarmerData = null;

function submitReg() {
  const name = document.getElementById('r-name').value.trim();
  const aadhar = document.getElementById('r-aadhar').value.replace(/\s/g,'');
  const mobile = document.getElementById('r-mobile').value.trim();
  const state = document.getElementById('r-state').value;
  const district = document.getElementById('r-district').value.trim();
  const consent = document.getElementById('r-consent').checked;
  let ok = true;
  ok = validateField('r-name', name.length > 1) && ok;
  ok = validateField('r-aadhar', aadhar.length === 12) && ok;
  ok = validateField('r-mobile', mobile.length === 10 && /^\d+$/.test(mobile)) && ok;
  ok = validateField('r-state', !!state) && ok;
  ok = validateField('r-district', district.length > 1) && ok;
  if (!ok) { showToast('\u26a0\ufe0f Please fix the highlighted fields', 'error'); return; }
  if (!consent) { showToast('\u26a0\ufe0f Please accept the consent to proceed', 'error'); return; }

  pendingFarmerData = { name, mobile, state, district, aadhar };

  const otp = Math.floor(100000 + Math.random() * 900000);
  sessionStorage.setItem('reg_otp', otp);
  document.getElementById('regOTPDisplay').textContent = otp;
  document.getElementById('regOTPStep').style.display = '';
  document.getElementById('regSuccessStep').style.display = 'none';
  document.getElementById('reg-otp').value = '';
  openModal('regSuccessModal');
}

async function verifyRegOTP() {
  const entered = document.getElementById('reg-otp').value.trim();
  const saved = sessionStorage.getItem('reg_otp');
  if (entered !== saved) {
    showToast('❌ Incorrect OTP. Please try again.', 'error');
    return;
  }
  if (!supabaseClient) {
    showToast('❌ Supabase not initialized. Refresh the page.', 'error');
    return;
  }
  const fid = 'KG-' + Math.floor(10000 + Math.random() * 90000);
  showToast('⏳ Saving to Supabase...', 'info');
  try {
    const { data, error } = await supabaseClient
      .from('farmers')
      .insert([{
        name: pendingFarmerData.name,
        mobile: pendingFarmerData.mobile,
        state: pendingFarmerData.state,
        district: pendingFarmerData.district,
        aadhar: pendingFarmerData.aadhar,
        farmer_id: fid,
        created_at: new Date().toISOString()
      }])
      .select();
    if (error) {
      console.error('Supabase insert error:', error);
      showToast('❌ DB Error: ' + error.message, 'error');
      return;
    }
    console.log('Saved to Supabase:', data);
    document.getElementById('farmerID').textContent = fid;
    document.getElementById('regOTPStep').style.display = 'none';
    document.getElementById('regSuccessStep').style.display = '';
    showToast('🎉 Registered & saved to Supabase! ID: ' + fid, 'success');
    pendingFarmerData = null;
  } catch (err) {
    console.error('Supabase catch error:', err);
    showToast('❌ ' + err.message, 'error');
  }
}
