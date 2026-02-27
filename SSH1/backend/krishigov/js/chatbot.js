// ============ CHATBOT ============
let chatOpen = false;
function toggleChat() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chat-win');
  const fab = document.getElementById('chatbot-fab');
  win.classList.toggle('open', chatOpen);
  fab.querySelector('i').className = chatOpen ? 'fas fa-times' : 'fas fa-comments';
  if (chatOpen) { fab.querySelector('.fab-badge').style.display = 'none'; }
}
function sendQuick(q) {
  addBubble(q, 'user');
  setTimeout(() => { showTyping(); setTimeout(() => { removeTyping(); addBubble(getBotReply(q), 'bot'); }, 900); }, 100);
}
function sendChat() {
  const inp = document.getElementById('chatInput');
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = '';
  addBubble(msg, 'user');
  showTyping();
  setTimeout(() => { removeTyping(); addBubble(getBotReply(msg), 'bot'); }, 900);
}
function addBubble(text, type) {
  const msgs = document.getElementById('chatMsgs');
  const el = document.createElement('div');
  el.className = `bubble ${type}`;
  el.innerHTML = text.replace(/\n/g, '<br>');
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}
function showTyping() {
  const msgs = document.getElementById('chatMsgs');
  const el = document.createElement('div');
  el.className = 'bubble bot typing-indicator';
  el.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTyping() {
  const t = document.querySelector('.typing-indicator');
  if (t) t.remove();
}
function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('pm-kisan') || m.includes('kisan') || m.includes('6000')) return CHAT_KB['pm-kisan'];
  if (m.includes('status') || m.includes('application') || m.includes('track')) return CHAT_KB['status'];
  if (m.includes('soil') || m.includes('nitrogen') || m.includes('npk') || m.includes('ph')) return CHAT_KB['soil'];
  if (m.includes('mandi') || m.includes('price') || m.includes('rate') || m.includes('msp')) return CHAT_KB['mandi'];
  if (m.includes('weather') || m.includes('rain') || m.includes('alert') || m.includes('pest')) return CHAT_KB['weather'];
  if (m.includes('register') || m.includes('signup') || m.includes('join')) return CHAT_KB['register'];
  if (m.includes('scheme') || m.includes('subsidy') || m.includes('benefit')) return CHAT_KB['scheme'];
  return CHAT_KB['default'];
}
