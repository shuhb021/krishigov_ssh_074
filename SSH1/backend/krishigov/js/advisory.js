// ============ ADVISORY ============
function selectCrop(crop, btn) {
  document.querySelectorAll('.crop-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('cropAdvBox').innerHTML = CROP_ADVICE[crop] || 'Select a crop for advisory.';
}
