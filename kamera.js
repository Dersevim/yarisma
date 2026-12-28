/* Kameralı yarışmacı (Pasaparola): yarışmacı kamerasını siteden açar, görüntüsü yönetici ekranında tesbihin arkasında durur.
   Görüntü ve ses iki tarayıcı arasında doğrudan gider (WebRTC), hiçbir yere kaydedilmez. Bağlantı bilgisi yarışma kanalından {t:'kam'} mesajlarıyla geçer. */
window.Kamera = (function () {
const CSS = `
.kamV{position:absolute;inset:0;z-index:0;overflow:hidden;display:none}
.kamV video{width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.kamV.dik video{position:absolute;left:50%;transform:translateX(-50%);width:min(100%,86dvh)}
.Y.kam .kamV{display:block}
.Y.kam.kOrt main{justify-content:center}
.Y.kam.kOrt .tsE{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:1.4vh}
.Y.kam.kOrt .tsE .ts{--ts:min(100%,calc((100dvh - 236px)*.866))}
.Y.kam.kOrt .ts .ic{display:none}
.Y.kam.kOrt .ts svg{filter:drop-shadow(0 2px 5px rgba(0,0,0,.45))}
.Y.kam.kOrt .ts .ip{stroke:#F4C24E}.Y.kam.kOrt .ts .yer{stroke:rgba(255,253,247,.55)}
.Y.kam.kOrt .tsY{position:absolute;right:0;top:50%;transform:translateY(-50%);width:min(240px,23vw);background:rgba(255,250,238,.9);border-radius:20px;padding:14px;gap:9px;max-height:100%;overflow:auto}
.Y.kam.kOrt .tsY .sn{font-size:clamp(44px,5vw,84px)}
.kSerit{display:none}
.Y.kam.kOrt .kSerit{display:flex;align-items:center;gap:18px;width:100%;box-sizing:border-box;min-height:96px;background:rgba(255,250,238,.95);color:#3B2A12;border-radius:20px;padding:12px 22px;text-align:left}
.kSerit .h{font:800 54px/1 var(--disp);color:#B02A1C;flex:none}
.kSerit .s{font-weight:800;font-size:clamp(19px,2vw,32px);line-height:1.25;text-wrap:balance}
.kSerit .c{font:800 clamp(26px,3vw,46px)/1.05 var(--disp);color:#14683F}.kSerit small{display:block;font-weight:700;font-size:clamp(14px,1.2vw,19px)}
.Y.kam:not(.kOrt) .kamV{inset:auto 3vw 156px auto;width:min(300px,24vw);height:auto;aspect-ratio:16/10;border-radius:18px;z-index:4;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.Y.kam:not(.kOrt):has(.lobi2) .kamV{inset:76px 3vw auto auto}
.Y .kPan{display:flex;align-items:center;gap:8px;min-width:0;margin-left:8px;font:800 15px/1.25 var(--body)}
.Y .kPan span{min-width:0}
.Y .kPan,.Y.kam .bar button{white-space:nowrap}
.Y .bar .kPan button{white-space:nowrap;padding:9px 12px;font-size:15px}.Y.tsZ .bar .kPan button.ana{background:#B02A1C;color:#FEFDFA}
.Y .kPan select{font:800 15px var(--body);padding:6px 8px;max-width:150px}
.Y.kam .bar{background:#EFE0BD}
@media (max-width:900px){.Y .bar{flex-wrap:wrap}}
.Y .kPan button:focus-visible,.kTel button:focus-visible{outline:3px solid #0E6B75;outline-offset:2px}
.kTel{position:fixed;z-index:30;right:10px;bottom:calc(34px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;max-width:calc(100vw - 20px);box-sizing:border-box;padding:8px 10px;border-radius:18px;background:#FFFDF7;color:#3B2A12;font:800 14px/1.3 var(--body);box-shadow:0 4px 18px rgba(0,0,0,.25)}
.kTel video{width:64px;height:64px;border-radius:12px;object-fit:cover;transform:scaleX(-1);background:#000;flex:none}
.kTel button{font:800 15px var(--body);border:0;border-radius:12px;padding:11px 14px;cursor:pointer;background:#B02A1C;color:#FEFDFA}
.kTel button.sade{background:#EADBB8;color:#3B2A12}
.dar .kTel{display:none}`;
{ const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
const BUZ = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
const kapatAkis = (a) => a && a.getTracks().forEach((t) => t.stop());
/* yol adayları toplanınca tek mesajda gönder: kanal mesajı az olsun */
const topla = (pc) => new Promise((r) => { if (pc.iceGatheringState === 'complete') return r(); const b = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(b); r(); } }); });
const neden = (e) => (e && e.name === 'NotFoundError' ? 'Kamera ya da mikrofon bulunamadı.' : e && e.name === 'NotReadableError' ? 'Kamerayı başka bir uygulama kullanıyor.' : 'Kameraya izin verilmedi. Tarayıcının adres çubuğundan izin verip yeniden dene.');

/* ---------- yönetici ekranı ---------- */
const H = { ist: new Map(), id: null, no: 0, pc: null, mik: null, akis: null, kaynak: null, v: null, p: null, gonder: null, adi: null, sus: false, dur: '' };
function hKur(gonder, adi) { // yarışma açılınca
  hBitir(); H.gonder = gonder; H.adi = adi;
  H.v = el('<div class="kamV"><video autoplay playsinline></video></div>'); APP.prepend(H.v);
  H.p = el('<div class="kPan" role="status"></div>'); APP.querySelector('.bar .sp').before(H.p);
  const v = H.v.firstChild; v.onresize = () => H.v.classList.toggle('dik', v.videoWidth < v.videoHeight);
  hCiz();
}
function hCiz() {
  if (!H.p) return; const p = H.p; p.textContent = '';
  const yaz = (m) => { const s = document.createElement('span'); s.textContent = m; p.append(s); };
  const dug = (m, f, ana) => { const b = document.createElement('button'); b.textContent = m; if (ana) b.className = 'ana'; b.onclick = f; p.append(b); };
  const bek = [...H.ist.keys()].filter((id) => id !== H.id && H.adi(id));
  if (H.akis || H.id) {
    yaz(H.dur || (H.kaynak === 'pencere' ? '🖥 Seçtiğin pencere ekranda' : `📹 ${H.adi(H.id) || 'Yarışmacı'} ekranda`));
    if (H.id && H.mik && H.akis) dug(H.sus ? '🔇 Mikrofonun kapalı' : '🎙 Mikrofonun açık', () => { H.sus = !H.sus; H.mik.getAudioTracks().forEach((t) => (t.enabled = !H.sus)); hCiz(); });
    if (H.v && H.v.firstChild.muted && H.id && H.akis) dug('🔊 Sesini aç', () => { const v = H.v.firstChild; v.muted = false; v.play().catch(() => {}); hCiz(); }, true);
    if (H.dur && H.id && !H.akis) { const id = H.id; dug('Yeniden dene', () => hAl(id), true); dug('🖥 Pencereden al', hPencere); }
    dug(H.akis ? 'Görüntüyü kapat' : 'Vazgeç', () => hKapat());
  } else if (bek.length) {
    if (bek.length === 1) { yaz(`📹 ${H.adi(bek[0])} kamerasını açtı`); dug('Ekrana al', () => hAl(bek[0]), true); }
    else { yaz(`📹 ${bek.length} kişi kamerasını açtı`); const s = document.createElement('select'); s.setAttribute('aria-label', 'Ekrana alınacak yarışmacı'); bek.forEach((id) => s.add(new Option(H.adi(id), id))); p.append(s); dug('Ekrana al', () => hAl(s.value), true); }
  } else if (H.dur) { yaz(H.dur); dug('Tamam', () => { H.dur = ''; hCiz(); }); }
  else { yaz('📹 Yarışmacının kamerası bekleniyor'); if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) dug('🖥 Pencereden al', hPencere); }
  APP.classList.toggle('kam', !!H.akis);
}
function hGoster(akis, kaynak) { H.akis = akis; H.kaynak = kaynak; const v = H.v.firstChild; v.muted = false; v.srcObject = akis; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); hCiz(); }); hCiz(); }
async function hAl(id) {
  hKapat(true, id); H.id = id; const no = ++H.no; H.dur = '📹 Bağlanıyor...'; hCiz();
  try { if (!H.mik) H.mik = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { H.mik = null; } // mikrofon yoksa yalnız izlenir
  if (no !== H.no) { if (!H.id) { kapatAkis(H.mik); H.mik = null; } return; }
  const pc = (H.pc = new RTCPeerConnection(BUZ)), ak = new MediaStream(); let kop = null;
  if (H.mik) { H.mik.getAudioTracks().forEach((t) => { t.enabled = !H.sus; pc.addTrack(t, H.mik); }); } else pc.addTransceiver('audio', { direction: 'recvonly' });
  pc.addTransceiver('video', { direction: 'recvonly' });
  pc.ontrack = (e) => ak.addTrack(e.track);
  const koptu = (m) => { if (H.pc !== pc) return; pc.close(); H.pc = null; H.akis = null; H.dur = m; hCiz(); };
  pc.onconnectionstatechange = () => { clearTimeout(kop); const s = pc.connectionState;
    if (s === 'connected') { H.dur = ''; if (H.akis !== ak) hGoster(ak, 'kamera'); else hCiz(); }
    else if (s === 'failed') koptu('⚠️ Görüntü geçemedi');
    else if (s === 'disconnected') kop = setTimeout(() => koptu('⚠️ Bağlantı koptu'), 8000); };
  setTimeout(() => { if (H.pc === pc && pc.connectionState !== 'connected') koptu('⚠️ Görüntü gelmedi'); }, 25000);
  await pc.setLocalDescription(await pc.createOffer()); await topla(pc);
  if (H.pc === pc) H.gonder({ t: 'kam', is: 'teklif', kime: id, no, sdp: pc.localDescription.sdp });
}
async function hPencere() {
  let a; try { a = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false }); } catch (e) { if (e && e.name !== 'AbortError') { H.dur = 'Pencere alınamadı. İzin verilmedi ya da bu sayfa pencere paylaşımına kapalı.'; hCiz(); } return; }
  hKapat(true); H.dur = ''; a.getVideoTracks()[0].onended = () => { if (H.akis === a) hKapat(); }; hGoster(a, 'pencere');
}
function hKapat(degis, kalan) {
  if (H.id && H.id !== kalan) { H.gonder({ t: 'kam', is: 'bitti', kime: H.id }); H.ist.delete(H.id); } // yarışmacının kamerası da kapanır
  H.no++; if (H.pc) { const p = H.pc; H.pc = null; p.close(); } if (H.kaynak === 'pencere') kapatAkis(H.akis);
  H.id = H.akis = H.kaynak = null; H.dur = ''; if (H.v) H.v.firstChild.srcObject = null;
  if (!degis) { kapatAkis(H.mik); H.mik = null; hCiz(); }
}
async function hMesaj(m) {
  if (!H.p) return;
  if (m.is === 'iste' && H.adi(m.id)) { if (m.id === H.id || H.ist.has(m.id)) return; H.ist.set(m.id, 1); hCiz(); }
  else if (m.is === 'cevap' && m.id === H.id && m.no === H.no && H.pc && H.pc.signalingState === 'have-local-offer') { try { await H.pc.setRemoteDescription({ type: 'answer', sdp: String(m.sdp) }); } catch (e) { console.warn(e); } }
  else if (m.is === 'kapa') { H.ist.delete(m.id); if (m.id === H.id) hKapat(); else hCiz(); }
}
function hBitir() { if (H.p) { hKapat(); H.p.remove(); H.v.remove(); } H.p = H.v = null; H.ist.clear(); APP.classList.remove('kam', 'kOrt'); }
const serit = (h, ic) => `<div class="kSerit"><div class="h">${esc(h)}</div><div>${ic}</div></div>`;

/* ---------- yarışmacı ---------- */
const O = { k: null, akis: null, pc: null, ses: null, id: null, gonder: null, t: null, dur: '', yok: false };
function oHazir(id, gonder, acik) { // her durum mesajında çağrılır
  O.gonder = gonder; O.id = id;
  if (!acik) return oBitir(); if (O.k) return;
  if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.RTCPeerConnection)) return;
  O.k = el('<div class="kTel" role="status"></div>'); document.body.append(O.k); oCiz();
}
function oCiz() {
  if (!O.k) return; O.k.textContent = '';
  const dug = (m, f, c) => { const b = document.createElement('button'); b.textContent = m; if (c) b.className = c; b.onclick = f; O.k.append(b); };
  const yaz = (m) => { const s = document.createElement('span'); s.textContent = m; O.k.append(s); };
  if (O.akis) {
    const v = document.createElement('video'); v.muted = true; v.autoplay = true; v.playsInline = true; v.srcObject = O.akis; O.k.append(v);
    yaz(O.pc && O.pc.connectionState === 'connected' ? '🔴 Büyük ekranda görünüyorsun, sesin de gidiyor' : 'Kameran açık, öğretmenin seni ekrana alacak'); dug('Kapat', () => oKapat(true), 'sade');
  } else { if (O.dur) yaz(O.dur); dug('📹 Kameramı aç', oAc); }
}
async function oAc() {
  try { O.akis = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { O.dur = neden(e); return oCiz(); }
  if (!O.k) { kapatAkis(O.akis); O.akis = null; return; }
  O.dur = ''; oCiz(); iste(); clearInterval(O.t); O.t = setInterval(() => { if (O.akis && !(O.pc && O.pc.connectionState === 'connected')) iste(); }, 4000);
}
const iste = () => O.gonder && O.gonder({ t: 'kam', is: 'iste', id: O.id });
async function oMesaj(m) {
  if (m.kime !== O.id || !O.akis) return;
  if (m.is === 'bitti') return oKapat();
  if (m.is !== 'teklif') return;
  if (O.pc) O.pc.close(); const pc = (O.pc = new RTCPeerConnection(BUZ)); O.akis.getTracks().forEach((t) => pc.addTrack(t, O.akis));
  O.ses = O.ses || document.createElement('audio'); O.ses.autoplay = true; const ak = new MediaStream(); O.ses.srcObject = ak;
  pc.ontrack = (e) => { ak.addTrack(e.track); O.ses.play().catch(() => {}); };
  pc.onconnectionstatechange = () => { if (O.pc === pc) oCiz(); };
  await pc.setRemoteDescription({ type: 'offer', sdp: String(m.sdp) }); await pc.setLocalDescription(await pc.createAnswer()); await topla(pc);
  if (O.pc === pc) O.gonder({ t: 'kam', is: 'cevap', id: O.id, no: m.no, sdp: pc.localDescription.sdp });
}
function oKapat(ben) { clearInterval(O.t); if (ben && O.gonder) O.gonder({ t: 'kam', is: 'kapa', id: O.id }); if (O.pc) { O.pc.close(); O.pc = null; } kapatAkis(O.akis); O.akis = null; if (O.ses) O.ses.srcObject = null; oCiz(); }
function oBitir() { if (!O.k) return; oKapat(); O.k.remove(); O.k = null; O.dur = ''; }

return { host: { kur: hKur, mesaj: hMesaj, bitir: hBitir, serit, ciz: hCiz }, tel: { hazir: oHazir, mesaj: oMesaj, bitir: oBitir } };
})();
