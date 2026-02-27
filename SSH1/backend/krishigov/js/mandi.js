// ============ MANDI ============
function renderMandi() {
  const body = document.getElementById('mandiBody');
  body.innerHTML = MANDI_DATA.map(r => `
    <tr onclick="showToast('📊 Full ${r.crop} price history and forecast opening...','info')">
      <td><div class="crop-tag"><span class="crop-dot" style="background:${r.dot}"></span>${r.crop}</div></td>
      <td>${r.mandi}</td>
      <td class="${r.trend==='up'?'price-up':r.trend==='down'?'price-down':'price-same'}">₹${r.price.toLocaleString('en-IN')}</td>
      <td class="msp-val">₹${r.msp.toLocaleString('en-IN')}</td>
      <td style="font-size:0.8rem;color:var(--muted)">₹${r.min}–₹${r.max}</td>
      <td class="trend-cell ${r.trend==='up'?'trend-up':r.trend==='down'?'trend-down':''}">
        ${r.trend==='up'?'▲ Rising':r.trend==='down'?'▼ Falling':'→ Stable'}
      </td>
      <td><button style="background:var(--forest);color:#fff;border:none;border-radius:7px;padding:5px 12px;font-size:0.75rem;cursor:pointer;font-family:'Bricolage Grotesque',sans-serif;font-weight:700" onclick="event.stopPropagation();showToast('💹 Price alert set for ${r.crop}','success')">Set Alert</button></td>
    </tr>`).join('');
}
