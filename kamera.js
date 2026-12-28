/* Kameralı yarışmacı (Pasaparola): yarışmacı kamerasını siteden açar, görüntüsü yönetici ekranında tesbihin arkasında durur.
   Görüntü ve ses iki tarayıcı arasında doğrudan gider (WebRTC), hiçbir yere kaydedilmez. Bağlantı bilgisi yarışma kanalından {t:'kam'} mesajlarıyla geçer. */
window.Kamera = (function () {
const CSS = `
.kamV{position:absolute;inset:0;z-index:0;overflow:hidden;display:none}
.kamV video{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.Y.kam .kamV{display:block}
/* harf ekranında görüntü tesbihin kutusu kadardır (--kts): yüz çemberin içinde kalır, boncuklar yüzün önüne gelmez. Soru solda, süre sağda */
.Y.kam.kOrt{--kts:min(48vw,calc((95.6dvh - 66px)*.866))}
.Y.kam.kOrt .kamV{inset:2.2vh auto auto 50%;transform:translateX(-50%);width:var(--kts);aspect-ratio:400/462;border-radius:26px;box-shadow:0 0 0 4px #F4C24E,0 10px 30px rgba(70,45,10,.35)}
.Y.kam.kOrt .tsE{display:grid;grid-template-columns:minmax(0,1fr) var(--kts) minmax(0,1fr);gap:2vw;align-items:center}
.Y.kam.kOrt .tsE .ts{--ts:var(--kts);grid-area:1/2;align-self:start}
.Y.kam.kOrt .ts .ic{display:none}
.Y.kam.kOrt .ts svg{filter:drop-shadow(0 2px 5px rgba(0,0,0,.45))}
.Y.kam.kOrt .ts .ip{stroke:#F4C24E}.Y.kam.kOrt .ts .yer{stroke:rgba(255,253,247,.55)}
.Y.kam.kOrt .tsY{grid-area:1/3;justify-self:center;width:min(100%,320px);box-sizing:border-box;background:rgba(255,253,247,.75);border-radius:20px;padding:16px;gap:11px;max-height:100%;overflow:auto}
.Y.kam.kOrt .tsY .sn{font-size:clamp(44px,6vw,110px)}
.kSerit{display:none}
.Y.kam.kOrt .kSerit{grid-area:1/1;display:flex;flex-direction:column;align-items:center;gap:1.6vh;box-sizing:border-box;width:100%;max-height:100%;overflow:auto;background:#FFFDF7;color:#3B2A12;border-radius:20px;padding:2.4vh 1.4vw;text-align:center}
.kSerit .h{font:800 clamp(54px,6.4vw,120px)/1 var(--disp);color:#B02A1C;flex:none}
.kSerit .s{font-weight:800;font-size:clamp(20px,2.05vw,40px);line-height:1.28;text-wrap:balance;overflow-wrap:break-word}
.kSerit .c{font:800 clamp(26px,3vw,58px)/1.08 var(--disp);color:#14683F;overflow-wrap:anywhere}.kSerit small{display:block;font-weight:700;font-size:clamp(14px,1.3vw,24px);line-height:1.35;margin-top:.5em}
@media (max-aspect-ratio:3/2){ /* dar ekran: soru altta şerit */
.Y.kam.kOrt{--kts:min(58vw,calc((95.6dvh - 212px)*.866))}
.Y.kam.kOrt .tsE{grid-template-rows:minmax(0,1fr) auto;row-gap:1.4vh}
.Y.kam.kOrt .kSerit{grid-area:2/1/3/4;flex-direction:row;gap:18px;text-align:left;padding:12px 20px}.kSerit .h{font-size:54px}}
.Y.kam:not(.kOrt) .kamV{inset:auto 3vw 156px auto;width:min(300px,24vw);height:auto;aspect-ratio:16/10;border-radius:18px;z-index:4;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.Y.kam:not(.kOrt):has(.lobi2) .kamV{inset:76px 3vw auto auto}
.Y .kPan{display:flex;align-items:center;gap:8px;min-width:0;margin-left:8px;font:800 15px/1.25 var(--body)}
.Y .kPan span{min-width:0}
.Y .kPan,.Y.kam .bar button{white-space:nowrap}
.Y .bar .kPan button{white-space:nowrap;padding:9px 12px;font-size:15px}.Y.tsZ .bar .kPan button.ana{background:#B02A1C;color:#FEFDFA}
.Y .kPan select{font:800 15px var(--body);padding:6px 8px;max-width:150px}
.Y.kam .bar{background:#EFE0BD}
@media (max-width:1180px){.Y.kam .bar .kPan span{display:none}}
@media (max-width:900px){.Y .bar{flex-wrap:wrap}}
.Y .kPan button:focus-visible,.kTel button:focus-visible{outline:3px solid #0E6B75;outline-offset:2px}
.kTel{position:fixed;z-index:30;right:10px;bottom:calc(34px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;max-width:calc(100vw - 20px);box-sizing:border-box;padding:8px 10px;border-radius:18px;background:#FFFDF7;color:#3B2A12;font:800 14px/1.3 var(--body);box-shadow:0 4px 18px rgba(0,0,0,.25)}
.kTel video{width:64px;height:64px;border-radius:12px;object-fit:cover;transform:scaleX(-1);background:#000;flex:none}
.kTel button{font:800 15px var(--body);border:0;border-radius:12px;padding:11px 14px;cursor:pointer;background:#B02A1C;color:#FEFDFA}
.kTel button.sade{background:#EADBB8;color:#3B2A12}
.kTel.yar{flex-wrap:wrap;width:min(400px,calc(100vw - 20px));max-height:70dvh;overflow:auto;padding:14px 16px;font-size:16px}
.kTel.yar>div{flex:1 1 100%}.kTel.yar b{font-size:18px}.kTel.yar ol{margin:8px 0 4px;padding-left:22px;display:grid;gap:6px;font-weight:700}.kTel.yar small{color:#7A5B2B}
.kTel.yar button{min-height:44px;flex:1}
.dar .kTel{display:none}`;
{ const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
const BUZ = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
const kapatAkis = (a) => a && a.getTracks().forEach((t) => t.stop());
/* yol adayları toplanınca tek mesajda gönder: kanal mesajı az olsun */
const topla = (pc) => new Promise((r) => { if (pc.iceGatheringState === 'complete') return r(); const b = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(b); r(); } }); });
/* Kamera açılamayınca: ne oldu ve bu cihazda nereden düzelir. [başlık, [adımlar]] */
const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), AND = /Android/.test(UA);
const ICTE = (IOS && !/Safari\//.test(UA)) || /FBAN|FBAV|Instagram|; wv\)/.test(UA); // sayfa başka bir uygulamanın içinde açılmış
const TARAYICI = { CriOS: ["Chrome'u", "Chrome'da"], EdgiOS: ["Edge'i", "Edge'de"], FxiOS: ["Firefox'u", "Firefox'ta"], GSA: ["Google'ı", "Google'da"] }[(UA.match(/CriOS|EdgiOS|FxiOS|GSA/) || [])[0]]; // iPhone'da Safari dışındakiler
const destek = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.RTCPeerConnection);
function neden(e) {
  const ad = (e && e.name) || '', son = 'Buraya dön, sayfayı yenile, "Kameramı aç"a bas. Telefon sorarsa izin ver.';
  if (ICTE) return ['Kamera bu pencerede açılamıyor.', ['Sayfa başka bir uygulamanın içinde açılmış.', `Site adresini ${IOS ? "Safari'de ya da Chrome'da" : "Chrome'da"} aç, aynı kodla gir.`]];
  if (ad === 'destekYok') return ['Bu tarayıcı kamerayı açamıyor.', [`Siteyi ${IOS ? "Safari'de ya da Chrome'da" : "Chrome'da"} aç, aynı kodla gir.`]];
  if (ad === 'NotFoundError' || ad === 'OverconstrainedError') return ['Bu cihazda kamera bulunamadı.', []];
  if (ad !== 'NotAllowedError' && ad !== 'SecurityError') return ['Kamera şu an açılamadı.', ['Kamerayı kullanan başka bir uygulama ya da görüşme varsa kapat.', '"Yeniden dene"ye bas.']];
  if (window.top !== window) return ['Kamera bu çerçevenin içinde açılamıyor.', ['Yarışmaya sitenin kendi adresinden, aynı kodla gir.']];
  if (TARAYICI) return ['Kameraya izin verilmemiş.', [`iPhone'un Ayarlar uygulamasını aç, Uygulamalar'dan ${TARAYICI[0]} seç.`, 'Kamera ve Mikrofon düğmelerini aç.', son, `Olmazsa ${TARAYICI[1]} adres çubuğundaki simgeye dokun, bu sitenin kamera ve mikrofon iznini aç.`]];
  if (IOS) return ['Kameraya izin verilmemiş.', ["Safari'de adres çubuğundaki sayfa simgesine (aA) dokun, Web Sitesi Ayarları'nı seç.", "Kamera ve Mikrofon için İzin Ver'i seç.", son, "Olmazsa iPhone'un Ayarlar uygulamasında Uygulamalar'dan Safari'yi seç, Kamera ve Mikrofon'u \"Sor\" yap."]];
  if (AND) return ['Kameraya izin verilmemiş.', ['Adres çubuğunun solundaki simgeye dokun, İzinler bölümünü aç.', "Kamera ve Mikrofon'a izin ver.", son]];
  return ['Kameraya izin verilmemiş.', ['Adres çubuğundaki kamera ya da ayar simgesine tıkla.', "Kamera ve Mikrofon'a izin ver.", '"Yeniden dene"ye bas.']];
}

/* ---------- yönetici ekranı ---------- */
const H = { ist: new Map(), id: null, no: 0, pc: null, mik: null, akis: null, kaynak: null, v: null, p: null, gonder: null, adi: null, sus: false, dur: '' };
function hKur(gonder, adi) { // yarışma açılınca
  hBitir(); H.gonder = gonder; H.adi = adi;
  H.v = el('<div class="kamV"><video autoplay playsinline></video></div>'); APP.prepend(H.v);
  H.p = el('<div class="kPan" role="status"></div>'); APP.querySelector('.bar .sp').before(H.p);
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
  Ses.tur(true); try { if (!H.mik) H.mik = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { H.mik = null; } // mikrofon yoksa yalnız izlenir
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
  if (!degis) { if (H.mik) Ses.tur(false); kapatAkis(H.mik); H.mik = null; hCiz(); }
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
const O = { k: null, akis: null, pc: null, ses: null, id: null, gonder: null, t: null, dur: null, sessiz: false };
function oHazir(id, gonder, acik) { // her durum mesajında çağrılır
  O.gonder = gonder; O.id = id;
  if (!acik) return oBitir(); if (O.k) return;
  O.k = el('<div class="kTel" role="status"></div>'); document.body.append(O.k); oCiz();
}
function oCiz() {
  if (!O.k) return; O.k.textContent = ''; O.k.classList.toggle('yar', !O.akis && !!O.dur);
  const dug = (m, f, c) => { const b = document.createElement('button'); b.textContent = m; if (c) b.className = c; b.onclick = f; O.k.append(b); };
  const yaz = (m) => { const s = document.createElement('span'); s.textContent = m; O.k.append(s); };
  if (O.akis) {
    const v = document.createElement('video'); v.muted = true; v.autoplay = true; v.playsInline = true; v.srcObject = O.akis; O.k.append(v);
    yaz(O.pc && O.pc.connectionState === 'connected' ? `🔴 Büyük ekranda görünüyorsun, ${O.sessiz ? 'mikrofonun kapalı' : 'sesin de gidiyor'}` : `Kameran açık${O.sessiz ? ', mikrofonun kapalı' : ''}. Öğretmenin seni ekrana alacak`); dug('Kapat', () => oKapat(true), 'sade');
  } else if (O.dur) {
    const [baslik, adim, ad] = O.dur, d = document.createElement('div'), b = document.createElement('b'); b.textContent = baslik; d.append(b);
    if (adim.length) { const l = document.createElement('ol'); adim.forEach((x) => { const li = document.createElement('li'); li.textContent = x; l.append(li); }); d.append(l); }
    if (ad) { const k = document.createElement('small'); k.textContent = `Hata: ${ad}`; d.append(k); }
    O.k.append(d); dug('Yeniden dene', oAc); dug('Kapat', () => { O.dur = null; oCiz(); }, 'sade');
  } else dug('📹 Kameramı aç', oAc);
}
/* Önce yalnız kamera, sonra mikrofon istenir: iPhone'da ikisi birlikte istenince mikrofonun engeli kamerayı da reddettirir.
   Kamera isteği basışın içinde, araya hiçbir bekleme girmeden yapılmalı; yoksa iPhone soruyu çıkarmadan reddeder. */
async function oAc() {
  let akis; O.sessiz = false; Ses.tur(true);
  try {
    if (!destek()) throw { name: 'destekYok' };
    akis = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } });
  } catch (e) { console.warn('kamera', e); Ses.tur(false); O.dur = [...neden(e), `${(e && e.name) || e}, ${await izinler()}`]; return oCiz(); }
  if (!O.k) { Ses.tur(false); return kapatAkis(akis); }
  O.akis = akis; O.dur = null; oCiz();
  try { const m = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); if (O.akis !== akis) return kapatAkis(m); m.getAudioTracks().forEach((t) => akis.addTrack(t)); }
  catch (e) { console.warn('mikrofon', e); if (O.akis !== akis) return; O.sessiz = true; }
  oCiz(); iste(); clearInterval(O.t); O.t = setInterval(() => { if (O.akis && !(O.pc && O.pc.connectionState === 'connected')) iste(); }, 4000);
}
/* hata satırına eklenir: tarayıcının bu site için tuttuğu izinler */
const izinler = async () => (await Promise.all([['kamera', 'camera'], ['mikrofon', 'microphone']].map(async ([ad, n]) => { try { return `${ad}: ${{ granted: 'açık', denied: 'kapalı', prompt: 'sorulacak' }[(await navigator.permissions.query({ name: n })).state]}`; } catch (e) { return `${ad}: bilinmiyor`; } }))).join(', ');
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
function oKapat(ben) { clearInterval(O.t); if (ben && O.gonder) O.gonder({ t: 'kam', is: 'kapa', id: O.id }); if (O.pc) { O.pc.close(); O.pc = null; } if (O.akis) Ses.tur(false); kapatAkis(O.akis); O.akis = null; if (O.ses) O.ses.srcObject = null; oCiz(); }
function oBitir() { if (!O.k) return; oKapat(); O.k.remove(); O.k = null; O.dur = null; }

return { host: { kim: () => H.id, kur: hKur, mesaj: hMesaj, bitir: hBitir, serit, ciz: hCiz }, tel: { hazir: oHazir, mesaj: oMesaj, bitir: oBitir } };
})();
