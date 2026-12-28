const linkInput = document.getElementById('videoLink');
const message = document.getElementById('message');
const checkBtn = document.getElementById('checkBtn');
const pasteBtn = document.getElementById('pasteBtn');

function showMessage(text, type = '') {
  message.textContent = text;
  message.className = `message ${type}`.trim();
}

pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (!text) return showMessage('Clipboard එකේ link එකක් නැහැ.', 'error');
    linkInput.value = text.trim();
    showMessage('Link එක paste කළා. දැන් CHECK LINK ඔබන්න.', 'success');
  } catch {
    showMessage('Clipboard access අවසර නැහැ. Input එක දිගට ඔබලා Paste කරන්න.', 'error');
  }
});

checkBtn.addEventListener('click', () => {
  const raw = linkInput.value.trim();
  if (!raw) return showMessage('මුලින්ම video link එක paste කරන්න.', 'error');

  let url;
  try { url = new URL(raw); } catch { return showMessage('වලංගු URL එකක් ඇතුළත් කරන්න.', 'error'); }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return showMessage('HTTP හෝ HTTPS link එකක් පමණක් භාවිතා කරන්න.', 'error');
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  const isTikTok = host === 'tiktok.com' || host.endsWith('.tiktok.com');
  const isPinterest = host === 'pinterest.com' || host.endsWith('.pinterest.com') || host === 'pin.it';
  if (!isTikTok && !isPinterest) {
    return showMessage('මෙම demo එක TikTok හෝ Pinterest link සඳහා පමණයි.', 'error');
  }

  showMessage('Link එක හඳුනාගත්තා. මෙම GitHub Pages demo එකට video download backend එකක් සම්බන්ධ කර නැහැ. අවසර ඇති content සඳහා source link එක විවෘත කළ හැකියි.', 'success');
  const open = document.createElement('a');
  open.href = url.href;
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  open.textContent = 'Open original video';
  open.style.cssText = 'display:inline-block;margin-top:8px;color:#65ceff;font-size:12px;text-decoration:underline';
  const old = document.getElementById('sourceLink');
  if (old) old.remove();
  open.id = 'sourceLink';
  message.appendChild(document.createElement('br'));
  message.appendChild(open);
});
