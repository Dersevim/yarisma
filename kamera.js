/* Kameralı yarışmacı (Pasaparola): yarışmacı kamerasını siteden açar, görüntüsü yönetici ekranında tesbihin arkasında durur.
   Kamera tek kişiliktir: yarışmacılar yalnız istek gönderir, yönetici birini seçer, "Kameramı aç" yalnız onda çıkar. Seçilenin yeri bağlantısı kopsa da tutulur;
   yarışmadan çıkarsa ya da yönetici "Başkasını seç" derse boşalır. Seçilen kimlik yarışma durumuyla (ts.kk) bütün telefonlara gider. */
/* Mesajlar {t:'kam', is}: telefondan iste, vaz, acik (kamera açık, bağlan), kapa, cevap; yöneticiden teklif, bitti.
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
.kSol{display:none}
.Y.kam.kOrt .kSol{grid-area:1/1;display:flex;flex-direction:column;gap:12px;min-width:0;max-height:100%}
.kSol .tsA{flex:none;width:100%;font-size:clamp(16px,1.4vw,24px)}
.kSerit{min-height:0;display:flex;flex-direction:column;align-items:center;gap:1.6vh;box-sizing:border-box;width:100%;max-height:100%;overflow:auto;background:#FFFDF7;color:#3B2A12;border-radius:20px;padding:2.4vh 1.4vw;text-align:center}
.kSerit .h{font:800 clamp(54px,6.4vw,120px)/1 var(--disp);color:#B02A1C;flex:none}
.kSerit .s{font-weight:800;font-size:clamp(20px,2.05vw,40px);line-height:1.28;text-wrap:balance;overflow-wrap:break-word}
.kSerit .c{font:800 clamp(26px,3vw,58px)/1.08 var(--disp);color:#14683F;overflow-wrap:anywhere}.kSerit small{display:block;font-weight:700;font-size:clamp(14px,1.3vw,24px);line-height:1.35;margin-top:.5em}
@media (max-aspect-ratio:3/2){ /* dar ekran: soru altta şerit */
.Y.kam.kOrt{--kts:min(58vw,calc((95.6dvh - 212px)*.866))}
.Y.kam.kOrt .tsE{grid-template-rows:minmax(0,1fr) auto;row-gap:1.4vh}
.Y.kam.kOrt .kSol{grid-area:2/1/3/4}.kSerit{flex-direction:row;gap:18px;text-align:left;padding:12px 20px}.kSerit .h{font-size:54px}}
.Y.kam:not(.kOrt) .kamV{inset:auto 3vw 156px auto;width:min(300px,24vw);height:auto;aspect-ratio:16/10;border-radius:18px;z-index:4;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.Y.kam:not(.kOrt):has(.lobi2) .kamV{inset:76px 3vw auto auto}
.Y .kPan{display:flex;align-items:center;gap:8px;min-width:0;margin-left:8px;font:800 15px/1.25 var(--body)}
.Y .kPan,.Y.kam .bar button{white-space:nowrap}
.Y .kPan span{white-space:normal;min-width:min(100%,8.5em);text-wrap:balance}
.Y .bar .kPan button{white-space:nowrap;padding:9px 12px;font-size:15px}.Y.tsZ .bar .kPan button.ana{background:#B02A1C;color:#FEFDFA}
.Y .kPan select{font:800 15px var(--body);padding:6px 8px;max-width:150px}
.Y.kam .bar{background:#EFE0BD}
@media (max-width:1180px){.Y.kam .bar .kPan span{display:none}}
@media (max-width:900px){.Y .bar{flex-wrap:wrap}}
.Y .kPan button:focus-visible,.kTel button:focus-visible{outline:3px solid #0E6B75;outline-offset:2px}
.kTel{position:relative;z-index:3;display:flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;width:100%;padding:calc(6px + env(safe-area-inset-top)) 12px 6px;background:#FFFDF7;color:#3B2A12;font:800 14px/1.25 var(--body);box-shadow:0 2px 10px rgba(0,0,0,.14)}
.kTel[hidden]{display:none}.kTel:not([hidden])~.top{padding-top:8px}
.kTel>span{min-width:0;text-align:left}.kTel.ac>span,.kTel.cag>span{flex:1}
.kTel video{width:40px;height:40px;border-radius:10px;object-fit:cover;transform:scaleX(-1);background:#000;flex:none}
.O:has(.kTel):not(:has(.tsF)) .kTel video{width:64px;height:64px}
.kTel button{font:800 15px var(--body);border:0;border-radius:12px;padding:9px 13px;min-height:40px;cursor:pointer;background:#B02A1C;color:#FEFDFA;flex:none}
.kTel button.sade{background:#EADBB8;color:#3B2A12}
.kTel.cag{background:#F4C24E}.kTel.cag button.sade{background:#FFFDF7}
.O:has(#tsF:not([hidden])) .kTel.ist{display:none}
.kTel.yar{flex-wrap:wrap;justify-content:flex-start;padding:calc(12px + env(safe-area-inset-top)) 16px 12px;font-size:16px}
.kTel.yar>div{flex:1 1 100%;text-align:left}.kTel.yar b{font-size:18px}.kTel.yar ol{margin:8px 0 4px;padding-left:22px;display:grid;gap:6px;font-weight:700}.kTel.yar small{color:#7A5B2B}.kTel.yar em{display:none;font-style:normal;font-weight:700;font-size:14px}
.kTel.yar button{min-height:44px;flex:1}
.O:has(.tsF) .kTel.yar :is(ol,small){display:none}.O:has(.tsF) .kTel.yar em{display:block}
/* klavye açıkken yalnız küçük görüntü, sayaç satırının sağında */
.klv .kTel{position:fixed;z-index:6;top:calc(var(--gt,0px) + 6px);right:10px;width:auto;padding:0;background:none;box-shadow:none}
.klv .kTel>:not(video),.klv .kTel:not(.ac){display:none}.klv .O:has(.kTel.ac) .tsU{padding-right:52px}`;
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
const H = { ist: new Map(), sec: null, id: null, tok: null, oldu: false, no: 0, pc: null, mik: null, akis: null, kaynak: null, v: null, p: null, gonder: null, adi: null, liste: null, degis: null, sus: false, dur: '', not: '', elle: null, iz: '' };
/* gonder: kanala yazar, adi: kimlikten ad, liste: seçilebilecek yarışmacılar [[kimlik, ad]], sec: önceden seçilmiş kimlik (sayfa yenilendi), degis: seçim değişti */
function hKur(gonder, adi, liste, sec, degis) { // yarışma açılınca
  hBitir(); Object.assign(H, { gonder, adi, liste, degis, sec: sec && adi(sec) ? sec : null });
  H.v = el('<div class="kamV"><video autoplay playsinline></video></div>'); APP.prepend(H.v);
  H.p = el('<div class="kPan" role="status"></div>'); APP.querySelector('.bar .sp').before(H.p);
  hCiz();
}
/* Alt çubuk. Her yayında da çağrılır: bir şey değişmediyse ya da yönetici listeyi açmış seçiyorsa dokunmaz */
function hCiz() {
  if (!H.p) return; const p = H.p, aday = H.sec || H.akis ? [] : H.liste(), var_ = new Map(aday), bek = [...H.ist.keys()].filter((id) => var_.has(id)), ad = H.adi(H.sec) || 'Yarışmacı';
  const kip = H.akis ? 'ekran' : H.sec ? 'secili' : 'liste', iz = JSON.stringify([kip, H.sec, H.id, H.kaynak, H.dur, H.not, H.sus, !!H.mik, H.v.firstChild.muted, aday, bek]), s0 = p.querySelector('select');
  if (iz === H.iz || (kip === 'liste' && s0 && s0 === document.activeElement)) return; H.iz = iz; p.textContent = '';
  const yaz = (m) => { const s = document.createElement('span'); s.textContent = m; p.append(s); };
  const dug = (m, f, ana) => { const b = document.createElement('button'); b.textContent = m; if (ana) b.className = 'ana'; b.onclick = f; p.append(b); };
  const pencere = () => { if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) dug('🖥 Pencereden al', hPencere); };
  if (kip === 'ekran') {
    yaz(H.kaynak === 'pencere' ? '🖥 Seçtiğin pencere ekranda' : `📹 ${ad} ekranda`);
    if (H.id && H.mik) dug(H.sus ? '🔇 Mikrofonun kapalı' : '🎙 Mikrofonun açık', () => { H.sus = !H.sus; H.mik.getAudioTracks().forEach((t) => (t.enabled = !H.sus)); hCiz(); });
    if (H.v.firstChild.muted && H.id) dug('🔊 Sesini aç', () => { const v = H.v.firstChild; v.muted = false; v.play().catch(() => {}); hCiz(); }, true);
    dug('Görüntüyü kapat', () => hBirak());
  } else if (kip === 'secili') {
    yaz(H.dur || `📹 ${ad} seçildi, kamerasını açması bekleniyor`);
    if (H.id && !H.pc && !H.oldu) { const id = H.id; dug('Yeniden dene', () => hAl(id), true); pencere(); }
    dug('Başkasını seç', () => hBirak());
  } else if (!aday.length) { yaz(H.not || '📹 Kamera için yarışmacı bekleniyor'); pencere(); }
  else {
    yaz(H.not || (bek.length ? `✋ ${bek.length} kişi kameraya çıkmak istiyor` : '📹 Kameraya kim çıksın?'));
    const s = document.createElement('select'); s.setAttribute('aria-label', 'Kamerası açılacak yarışmacı');
    if (!bek.length) { const o = new Option('Kişi seç', ''); o.disabled = true; s.add(o); }
    bek.forEach((id) => s.add(new Option('✋ ' + var_.get(id), id))); aday.forEach(([id, a]) => { if (!bek.includes(id)) s.add(new Option(a, id)); });
    s.value = var_.has(H.elle) ? H.elle : bek[0] || ''; s.onchange = () => { H.elle = s.value; s.blur(); }; p.append(s);
    dug('Kameraya al', () => { if (s.value) hSec(s.value); else s.focus(); }, !!bek.length); pencere();
  }
  APP.classList.toggle('kam', !!H.akis);
}
function hSec(id) { // yeri bu yarışmacıya verir; kamerası telefonunda "Kameramı aç"a basınca açılır
  hKapat(); Object.assign(H, { sec: id, tok: null, not: '', elle: null }); H.ist.delete(id); H.degis(id); hCiz();
}
function hBirak(not = '') { const id = H.sec; if (id) H.gonder({ t: 'kam', is: 'bitti', kime: id }); hKapat(); Object.assign(H, { sec: null, tok: null, not }); if (id) H.degis(null); hCiz(); }
function hGoster(akis, kaynak) { H.akis = akis; H.kaynak = kaynak; const v = H.v.firstChild; v.muted = false; v.srcObject = akis; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); hCiz(); }); hCiz(); }
async function hAl(id) {
  hKapat(true); H.id = id; const no = ++H.no, ad = H.adi(id) || 'Yarışmacı'; H.dur = `📹 ${ad} bağlanıyor...`; hCiz();
  Ses.tur(true); try { if (!H.mik) H.mik = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { H.mik = null; } // mikrofon yoksa yalnız izlenir
  if (no !== H.no) { if (!H.id) { kapatAkis(H.mik); H.mik = null; } return; }
  const pc = (H.pc = new RTCPeerConnection(BUZ)), ak = new MediaStream(); let kop = null;
  if (H.mik) { H.mik.getAudioTracks().forEach((t) => { t.enabled = !H.sus; pc.addTrack(t, H.mik); }); } else pc.addTransceiver('audio', { direction: 'recvonly' });
  pc.addTransceiver('video', { direction: 'recvonly' });
  pc.ontrack = (e) => ak.addTrack(e.track);
  const koptu = (m) => { if (H.pc !== pc) return; pc.close(); H.pc = H.akis = H.kaynak = null; H.v.firstChild.srcObject = null; H.dur = H.oldu ? `⚠️ ${ad}: bağlantısı koptu, dönmesi bekleniyor` : m; hCiz(); };
  pc.onconnectionstatechange = () => { clearTimeout(kop); const s = pc.connectionState;
    if (s === 'connected') { H.oldu = true; H.dur = ''; if (H.akis !== ak) hGoster(ak, 'kamera'); else hCiz(); }
    else if (s === 'failed') koptu(`⚠️ ${ad}: görüntüsü geçemedi`);
    else if (s === 'disconnected') kop = setTimeout(() => koptu(''), 6000); };
  setTimeout(() => { if (H.pc === pc && pc.connectionState !== 'connected') koptu(`⚠️ ${ad}: görüntüsü gelmedi`); }, 25000);
  await pc.setLocalDescription(await pc.createOffer()); await topla(pc);
  if (H.pc === pc) H.gonder({ t: 'kam', is: 'teklif', kime: id, no, sdp: pc.localDescription.sdp });
}
async function hPencere() {
  let a; try { a = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false }); } catch (e) { if (e && e.name !== 'AbortError') { H.dur = 'Pencere alınamadı. İzin verilmedi ya da bu sayfa pencere paylaşımına kapalı.'; hCiz(); } return; }
  hKapat(true); H.not = ''; a.getVideoTracks()[0].onended = () => { if (H.akis === a) hBirak(); }; hGoster(a, 'pencere'); H.degis(H.sec);
}
function hKapat(degis) { // görüntüyü indirir, seçilenin yeri durur; degis: hemen yenisi gelecek, mikrofon açık kalsın
  H.no++; if (H.pc) { const p = H.pc; H.pc = null; p.close(); } if (H.kaynak === 'pencere') kapatAkis(H.akis);
  H.id = H.akis = H.kaynak = null; H.oldu = false; H.dur = ''; if (H.v) H.v.firstChild.srcObject = null;
  if (!degis) { if (H.mik) Ses.tur(false); kapatAkis(H.mik); H.mik = null; }
}
async function hMesaj(m) {
  if (!H.p) return; const ad = H.adi(m.id);
  if (m.is === 'iste' && ad) { if (m.id !== H.sec && !H.ist.has(m.id)) { H.ist.set(m.id, 1); hCiz(); } }
  else if (m.is === 'vaz') { if (H.ist.delete(m.id)) hCiz(); }
  else if (m.is === 'acik' && ad) { // bağlanana kadar 4 saniyede bir gelir; tok her kamera açılışında yenidir
    if (m.id !== H.sec) return H.gonder({ t: 'kam', is: 'bitti', kime: m.id }); if (H.kaynak === 'pencere') return;
    if (H.id === m.id && H.tok === m.tok && (H.pc || !H.oldu)) return; H.tok = m.tok; hAl(m.id);
  }
  else if (m.is === 'cevap' && m.id === H.id && m.no === H.no && H.pc && H.pc.signalingState === 'have-local-offer') { try { await H.pc.setRemoteDescription({ type: 'answer', sdp: String(m.sdp) }); } catch (e) { console.warn(e); } }
  else if (m.is === 'kapa') { H.ist.delete(m.id); if (m.id === H.sec) hBirak(`📹 ${ad || 'Yarışmacı'} ${m.cikti ? 'yarışmadan çıktı' : m.acmadi ? 'kameraya çıkmak istemedi' : 'kamerasını kapattı'}, yeni birini seç`); else hCiz(); }
}
/* aynı hesap başka telefondan girdi: isteği ve yeri yeni telefona geçer */
function hTasi(eski, yeni) { if (H.ist.delete(eski)) H.ist.set(yeni, 1); if (H.p && H.sec === eski) hSec(yeni); else hCiz(); }
function hBitir() { if (H.p) { hKapat(); H.p.remove(); H.v.remove(); } H.p = H.v = H.sec = null; H.not = H.iz = ''; H.ist.clear(); APP.classList.remove('kam', 'kOrt'); }
const serit = (h, ic, dug = '') => `<div class="kSol"><div class="kSerit"><div class="h">${esc(h)}</div><div>${ic}</div></div>${dug}</div>`; // dug: kutunun altındaki düğme

/* ---------- yarışmacı ---------- */
const O = { k: null, akis: null, pc: null, ses: null, id: null, gonder: null, t: null, dur: null, sessiz: false, kk: null, ist: false, tok: '' };
/* her durum mesajında çağrılır. kk: kameraya seçilen kimlik ('p': yönetici pencere gösteriyor, null: yer boş) */
function oHazir(id, gonder, acik, kk = null) {
  O.gonder = gonder; O.id = id;
  if (!acik) return oBitir(); const ilk = !O.k || !O.k.isConnected, eski = O.kk; if (!O.k) O.k = el('<div class="kTel" role="status"></div>');
  if (ilk) APP.prepend(O.k); // en üstte, adın üstünde; akışta durduğu için hiçbir şeyi örtmez
  O.kk = kk; if (kk === id) O.ist = false; else { O.dur = null; if (O.akis) return oKapat(); }
  if (kk === id && eski !== id && !O.akis) try { navigator.vibrate && navigator.vibrate([80, 60, 80]); } catch (e) {}
  if (ilk || eski !== kk) oCiz(); if (O.ist && !kk) yolla('iste'); // yönetici sayfayı yenilediyse isteği yeniden görsün
}
const yolla = (is, ek) => O.gonder && O.gonder({ t: 'kam', is, id: O.id, ...ek });
function oCiz() {
  if (!O.k) return; const ben = O.kk === O.id, k = O.k; k.textContent = ''; k.hidden = !O.akis && !ben && !!O.kk; k.className = 'kTel ' + (O.akis ? 'ac' : O.dur ? 'yar' : ben ? 'cag' : 'ist');
  const dug = (m, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = m; if (c) b.className = c; b.onclick = f; k.append(b); };
  const yaz = (m) => { const s = document.createElement('span'); s.textContent = m; k.append(s); };
  if (O.akis) {
    const v = document.createElement('video'); v.muted = true; v.autoplay = true; v.playsInline = true; v.srcObject = O.akis; k.append(v);
    yaz(O.pc && O.pc.connectionState === 'connected' ? `🔴 Büyük ekrandasın, ${O.sessiz ? 'mikrofonun kapalı' : 'sesin de gidiyor'}` : `Büyük ekrana bağlanıyor${O.sessiz ? ', mikrofonun kapalı' : ''}...`); dug('Kapat', () => oKapat(true), 'sade');
  } else if (O.dur) {
    const [baslik, adim, ad] = O.dur, d = document.createElement('div'), b = document.createElement('b'); b.textContent = baslik; d.append(b);
    if (adim.length) { const l = document.createElement('ol'), e = document.createElement('em'); adim.forEach((x) => { const li = document.createElement('li'); li.textContent = x; l.append(li); }); e.textContent = 'Nasıl düzeleceği soru bitince burada yazacak.'; d.append(l, e); }
    if (ad) { const s = document.createElement('small'); s.textContent = `Hata: ${ad}`; d.append(s); }
    k.append(d); dug('Yeniden dene', oAc); dug('Vazgeç', () => { O.dur = null; oKapat(true); }, 'sade');
  } else if (ben) { yaz('📹 Kameraya sen seçildin!'); dug('Kameramı aç', oAc); dug('İstemiyorum', () => oKapat(true), 'sade'); }
  else if (O.ist) { yaz('✋ İsteğin öğretmenine gitti'); dug('Vazgeç', () => { O.ist = false; yolla('vaz'); oCiz(); }, 'sade'); }
  else dug('✋ Kameraya çıkmak istiyorum', () => { O.ist = true; yolla('iste'); oCiz(); }, 'sade');
  dispatchEvent(new Event('kam-boy')); // tesbih kalan yere göre yeniden boylanır
}
/* Önce yalnız kamera, sonra mikrofon istenir: iPhone'da ikisi birlikte istenince mikrofonun engeli kamerayı da reddettirir.
   Kamera isteği basışın içinde, araya hiçbir bekleme girmeden yapılmalı; yoksa iPhone soruyu çıkarmadan reddeder. */
async function oAc() {
  let akis; O.sessiz = false; Ses.tur(true);
  try {
    if (!destek()) throw { name: 'destekYok' };
    akis = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } });
  } catch (e) { console.warn('kamera', e); Ses.tur(false); O.dur = [...neden(e), `${(e && e.name) || e}, ${await izinler()}`]; return oCiz(); }
  if (!O.k || O.kk !== O.id) { Ses.tur(false); return kapatAkis(akis); } // izin sorulurken yarışma bitti ya da yer başkasına verildi
  O.akis = akis; O.dur = null; O.tok = Math.random().toString(36).slice(2); oCiz();
  try { const m = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); if (O.akis !== akis) return kapatAkis(m); m.getAudioTracks().forEach((t) => akis.addTrack(t)); }
  catch (e) { console.warn('mikrofon', e); if (O.akis !== akis) return; O.sessiz = true; }
  oCiz(); acik(); clearInterval(O.t); O.t = setInterval(() => { if (O.akis && !(O.pc && O.pc.connectionState === 'connected')) acik(); }, 4000);
}
/* hata satırına eklenir: tarayıcının bu site için tuttuğu izinler */
const izinler = async () => (await Promise.all([['kamera', 'camera'], ['mikrofon', 'microphone']].map(async ([ad, n]) => { try { return `${ad}: ${{ granted: 'açık', denied: 'kapalı', prompt: 'sorulacak' }[(await navigator.permissions.query({ name: n })).state]}`; } catch (e) { return `${ad}: bilinmiyor`; } }))).join(', ');
const acik = () => yolla('acik', { tok: O.tok });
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
function oKapat(ben) {
  clearInterval(O.t); if (ben) { yolla('kapa', O.akis ? {} : { acmadi: true }); O.kk = null; }
  if (O.pc) { O.pc.close(); O.pc = null; } if (O.akis) Ses.tur(false); kapatAkis(O.akis); O.akis = null; if (O.ses) O.ses.srcObject = null; oCiz();
}
function oBitir() { if (!O.k) return; oKapat(); O.k.remove(); O.k = O.dur = O.kk = null; O.ist = false; dispatchEvent(new Event('kam-boy')); }

return { host: { kim: () => (H.akis ? H.id : null), yer: () => H.sec || (H.kaynak === 'pencere' ? 'p' : null), tasi: hTasi, kur: hKur, mesaj: hMesaj, bitir: hBitir, serit, ciz: hCiz }, tel: { hazir: oHazir, mesaj: oMesaj, bitir: oBitir } };
})();
