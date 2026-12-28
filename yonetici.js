/* Yönetici: oyunun beyni. Soru bankası şifreli. */
(function () {

/* Şifreli soru bankası: cevaplar bu sayfada açık durmaz, şifreyle çözülür */
const BANKA = {"s":"8NdscMxIIa9FhsQnr7i3fw==","i":"73BvfsDnZTnw86N4","c":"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"};

const $ = (s) => document.querySelector(s); let E = null, AKTIF = false;
let BANK = null;           // çözülmüş soru bankası
let G = null;              // oyun durumu
let ch = null, tick = null, yayinT = null, duy = null, duyHazir = false;

/* ---------- kalıcılık: sayfa yenilense de oyun sürer ---------- */
function kaydet() { try { localStorage.setItem('yarisma-sunucu', JSON.stringify(G)); } catch (e) {} }
function yukle() { try { const g = JSON.parse(localStorage.getItem('yarisma-sunucu') || 'null'); return g && Date.now() - g.olusma < 6 * 3600e3 ? g : null; } catch (e) { return null; } }

/* ---------- şifre çözme ---------- */
async function coz(pw) {
  const b = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b(BANKA.s), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(BANKA.i) }, key, b(BANKA.c));
  return JSON.parse(new TextDecoder().decode(pt));
}
const karistir = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- oturum ---------- */
function sirOku() { try { return localStorage.getItem('yarisma-pw') || sessionStorage.getItem('yarisma-pw'); } catch (e) { return null; } }
function sirSil() { try { localStorage.removeItem('yarisma-pw'); sessionStorage.removeItem('yarisma-pw'); } catch (e) {} }

/* ---------- 1) Yönetim paneli: sol menü + sayfalar ---------- */
const SINIF = 'Sınıfım';
/* yetkiler: yönetici her şeyi yapar; yardımcı yalnız izin verilenleri (sunucu da _yetki(s, izin) ile denetler) */
let BEN = { rol: 'yonetici' };
const yon = () => BEN.rol === 'yonetici';
const izin = (k) => yon() || (BEN.izinler || []).some((x) => String(k).split('|').includes(x));
const IZINLER = [['banka_gor', '📚', 'Soru bankasını görme'], ['banka_duzenle', '✏️', 'Soru bankasını değiştirme'], ['arsiv', '🗄️', 'Arşive ekleme ve düzenleme'], ['yarisma', '🚀', 'Yarışma düzenleme ve başlatma'], ['lider', '👑', 'Lider tablosunu görme']];
const SAYFA_IZIN = { baslat: 'yarisma', banka: 'banka_gor|banka_duzenle', arsiv: 'arsiv', lider: 'lider', geri: '', gecmis: '', sinif: '' };
const sayfaIzin = (k) => k === 'hesap' || (SAYFA_IZIN[k] ? izin(SAYFA_IZIN[k]) : yon());
let SIR = '', PS = { sayfa: 'baslat', konu: null, secili: null, gecmis: null, liste: null, ekSorular: '' };
const oranRenk = (o) => (o == null ? '#9AA9AA' : o < 50 ? '#E42E16' : o < 75 ? '#CA8E0B' : '#22A06B');
const oranEtiket = (o) => (o == null ? 'henüz sorulmadı' : '%' + o + ' bildi');
function soruId(q) { return q.t + '|' + (BANK.sets[q.s] || ''); }
function bankaCevir(d) { return { bekK: new Set(d.konular.filter((k) => k.beklet).map((k) => String(k.id))), sets: Object.fromEntries(d.konular.map((k) => [String(k.id), k.ad])), kaynaklar: Object.fromEntries((d.kaynaklar || []).map((k) => [String(k.id), k.baslik])), q: d.sorular.map((x) => ({ id: x.id, s: String(x.konu_id), t: x.metin, o: [x.dogru, ...(x.yanlislar || [])], why: x.aciklama || '', kid: x.kaynak_id || null, kyer: x.kaynak_yeri || '', taslak: x.durum === 'taslak', bek: !!x.beklet })) }; }
/* Beklemedeki konu ya da soru (dersi henüz görülmedi): rastgele tesbihe, bireysel oyuna ve toplu seçimlere girmez; elle seçilebilir */
const bekKonu = (k) => !!BANK.bekK?.has(String(k)), bekler = (q) => !!q.bek || bekKonu(q.s);
const bekSay = (k) => BANK.q.filter((q) => q.s === k && q.bek).length, bekYazi = (k) => (bekKonu(k) ? ', 💤 beklemede' : bekSay(k) ? `, ${bekSay(k)} soru beklemede` : '');
async function beklet(tur, idler, bekle) {
  await Veri.rpc('beklet', { s: SIR, p_tur: tur, p_idler: idler.map(Number), p_bekle: bekle });
  const x = new Set(idler.map(String)), konu = tur === 'konu'; BANK.bekK ||= new Set();
  if (konu) { x.forEach((k) => (bekle ? BANK.bekK.add(k) : BANK.bekK.delete(k))); if (bekle && PS.pas && x.has(PS.pas.konu)) PS.pas.konu = null; }
  BANK.q.forEach((q) => { if (!x.has(String(konu ? q.s : q.id))) return; if (!konu) { q.bek = bekle; if (PS.pas) bekle ? PS.pas.cikan.add(q.id) : PS.pas.cikan.delete(q.id); } if (bekle && PS.secili) PS.secili.delete(q.id); });
}
async function bankaYukle() {
  try { const d = await Veri.rpc('banka_getir', { s: SIR }); if (d && d.konular && d.konular.length) { const ilk = !BANK.q[0] || BANK.q[0].id == null; BANK = bankaCevir(d); if (ilk || !PS.secili) PS.secili = new Set(); } }
  catch (e) { toast('Soru bankası yüklenemedi, kayıtlı sürüm kullanılıyor'); }
  if (BANK.q[0] && BANK.q[0].id == null) BANK.q.forEach((q, i) => (q.id = 'e' + i));
}
/* şifre yenileme talepleri: menüde Sınıf listesi yanında bildirim */
function talepYukle() { Veri.rpc('uye_listesi', { s: SIR }).then((l) => { PS.uyeler = l || []; rozetGuncelle(); }).catch(() => {}); }
const talepSay = () => (PS.uyeler || []).filter((u) => u.sifre_talep).length;
function rozetGuncelle() {
  const n = talepSay(), e = document.getElementById('mTalep'), mb = document.getElementById('mbtn');
  if (e) { e.hidden = !n; e.textContent = n; e.title = n + ' yarışmacı yeni şifre istiyor'; }
  if (mb) mb.classList.toggle('talepVar', !!n);
}
async function veriYukle(zorla) {
  if (yon()) talepYukle();
  if (!izin('yarisma')) { if (!PS.gecmis) PS.gecmis = { ogrenciler: [], yarismalar: [], konular: [], sorular: [] }; PS.liste = PS.liste || []; }
  if (!izin('banka_gor|banka_duzenle|yarisma|arsiv')) { PS.bankaHazir = true; return; }
  // banka ile geçmiş aynı anda istenir (girişte bir ağ turu kazanılır)
  const gerek = !PS.gecmis || zorla;
  const [, gl] = await Promise.all([bankaYukle(), gerek ? Promise.all([Veri.rpc('gecmis', { s: SIR, p_sinif: SINIF }), Veri.rpc('sinif_listesi', { s: SIR })]).catch((e) => e) : null]);
  PS.bankaHazir = true;
  if (!gerek) return;
  if (gl instanceof Error || !gl) { PS.gecmis = { ogrenciler: [], yarismalar: [], konular: [], sorular: [], hata: true }; PS.liste = PS.liste || []; toast('Geçmiş yüklenemedi'); }
  else { PS.gecmis = gl[0]; PS.liste = gl[1] || []; }
}
/* sayfa geçişinde banka arkada yenilenir; değiştiyse ve sayfada yazılmış bir şey yoksa sayfa yeniden çizilir */
let arkaNo = 0;
async function arkaYenile(sayfaCiz) {
  const no = ++arkaNo, sayfa = PS.sayfa, once = JSON.stringify(BANK);
  await veriYukle();
  if (no !== arkaNo || sayfa !== PS.sayfa || G || JSON.stringify(BANK) === once) return;
  const kutu = P(); if (!kutu || sayfa === 'arsiv' || sayfa === 'kitaplar') return; // okunan sayfa yeniden çizilmesin

  const yaziyor = [...kutu.querySelectorAll('input,textarea')].some((e) => (e.type === 'checkbox' || e.type === 'radio' ? e.checked !== e.defaultChecked : e.value !== e.defaultValue));
  if (yaziyor || (document.activeElement && kutu.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) return;
  sayfaCiz();
}
function soruIst(q) { const k = BANK.sets[q.s] || ''; const l = PS.gecmis?.sorular || []; return l.find((x) => x.soru === q.t && x.konu === k) || l.find((x) => x.soru === q.t); } // konusu sonradan değişen soru da sorulmuş sayılır
function konuIst(k) { return (PS.gecmis?.konular || []).find((x) => x.konu === k); }
function kurulum() { panel(PS.sayfa); }
const SAYFALAR = [['baslat', '🚀', 'Yarışma başlat'], ['banka', '📚', 'Soru bankası'], ['arsiv', '🗄️', 'Arşiv (kaynaklar)'], ['kitaplar', '📖', 'Kitaplar'], ['dersler', '🎓', 'Dersler'], ['geri', '🌱', 'Geri bildirim'], ['gecmis', '🕘', 'Geçmiş yarışmalar'], ['lider', '👑', 'Lider tablosu'], ['sinif', '👩‍🎓', 'Sınıf listesi']];
/* Ana sayfa: menü başlıkları büyük tabelalar hâlinde; tabelaya basınca menülü sayfa düzeni açılır */
let ilkYuk = null;
/* Hesabım menüde değil, alttaki barda durur; panel açıkken görünür, yarışma ekranında gizlenir */
function hesapIsaret() { const b = $('#hesapB'); if (!b) return; b.hidden = false; if (PS.sayfa === 'hesap') b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
function anaSayfa() {
  PS.sayfa = 'ana'; hesapIsaret(); document.documentElement.classList.remove('menuacik');
  const K = SAYFALAR.filter((m) => sayfaIzin(m[0]));
  E.innerHTML = `<div class="anaS"><h2>${BEN.ad ? `Hoş geldin, ${esc(BEN.ad)}` : 'Yönetim paneli'}</h2><nav class="anaK" aria-label="Bölümler">${K.map(([k, i, a]) => `<button data-s="${k}"><i class="lvh"></i><span aria-hidden="true">${i}</span><b>${a}</b>${k === 'sinif' ? `<em class="mRozet" id="mTalep" ${talepSay() ? '' : 'hidden'}>${talepSay() || ''}</em>` : ''}</button>`).join('')}</nav></div>`;
  E.querySelector('.anaK').onclick = (e) => { const b = e.target.closest('button'); if (b) { PS.uye = null; panel(b.dataset.s); } };
  if (!PS.bankaHazir || !PS.gecmis) ilkYuk = ilkYuk || veriYukle().catch(() => {}).finally(() => (ilkYuk = null)); else if (yon()) talepYukle(); // veriler kutuya basılmadan yüklenmeye başlar
}
async function panel(sayfa) {
  E.classList.toggle('saltBanka', !izin('banka_duzenle')); E.classList.toggle('yarismaYok', !izin('yarisma')); E.classList.toggle('yardimciMod', !yon());
  const yc = $('#cikis'); if (yc) yc.hidden = true; const sb = $('#sesB'); if (sb) sb.hidden = true; const lb = $('#lider'); if (lb) lb.hidden = true; // panelde lider tablosu sol menüde
  if (bekleyenOku() && !bekGonderiliyor) bekleyenGonder(); // önceki yarışmadan kalan kaydedilmemiş sonuç
  if (sayfa === 'ana') return anaSayfa();
  PS.sayfa = sayfa || 'baslat'; const M0 = ['baslat', 'banka', 'arsiv', 'kitaplar', 'dersler', 'geri', 'gecmis', 'lider', 'sinif'].filter(sayfaIzin); if (!sayfaIzin(PS.sayfa)) PS.sayfa = M0[0] || 'hesap'; hesapIsaret(); document.documentElement.classList.remove('menuacik'); if (PS.sayfa === 'baslat') { PS.ysKonu = null; PS.ysAcikB = false; } if (PS.sayfa === 'banka') { PS.ysAcikS = false; } // kaydedilecek konu her açılışta bilinçli seçilir
  const M = SAYFALAR.filter((m) => sayfaIzin(m[0]));
  const aktifAd = (M.find((m) => m[0] === PS.sayfa) || (PS.sayfa === 'hesap' ? ['hesap', '👤', 'Hesabım'] : M[0]));
  let dar = !matchMedia('(min-width:1101px)').matches; try { const v = localStorage.getItem('yarisma-menu'); if (v) dar = v === 'kapali'; } catch (e) {}
  E.innerHTML = `<div class="panel${dar ? ' dar' : ''}"><button class="mbtn${talepSay() ? ' talepVar' : ''}" id="mbtn" aria-label="Menüyü aç" aria-expanded="false"><span class="hb">☰</span><b>Menü</b><span class="mak">${aktifAd[1]} ${aktifAd[2]}</span></button><div class="mperde" id="mperde"></div>
    <nav class="pmenu" id="pmenu"><div class="mbas"><img src="${KOK}logo.png" alt=""><b>${esc(yon() ? BEN.ad || 'Yönetici' : 'Yardımcı')}</b><button class="mkapa" id="mkapa" aria-label="Menüyü kapat">✕</button></div><div class="must"><span><span class="hb">☰</span> Menü</span><button class="mgizle" id="mgizle" title="Menüyü gizle" aria-label="Menüyü gizle">«</button></div><button data-s="ana"><span>🏠</span>Ana sayfa</button>${M.map(([k, i, a]) => `<button data-s="${k}" class="${k === PS.sayfa ? 'on' : ''}"><span>${i}</span>${a}${k === 'sinif' ? `<em class="mRozet" id="mTalep" ${talepSay() ? '' : 'hidden'}>${talepSay() || ''}</em>` : ''}</button>`).join('')}</nav>
    <section class="psayfa" id="psayfa"><div class="yuk">Yükleniyor...</div></section></div>`;
  E.querySelector('.pmenu').onclick = (e) => { const b = e.target.closest('button'); if (!b || !b.dataset.s) return; PS.uye = null; panel(b.dataset.s); };
  const pnl = E.querySelector('.panel'), menuAc = (on) => { pnl.classList.toggle('acik', on); document.documentElement.classList.toggle('menuacik', on); $('#mbtn').setAttribute('aria-expanded', on); };
  const genis = () => matchMedia('(min-width:700px)').matches;
  const sabitle = (kapali) => { pnl.classList.toggle('dar', kapali); try { localStorage.setItem('yarisma-menu', kapali ? 'kapali' : 'acik'); } catch (e) {} };
  $('#mbtn').onclick = () => (genis() ? sabitle(false) : menuAc(true));
  $('#mgizle').onclick = () => sabitle(true); $('#mperde').onclick = $('#mkapa').onclick = () => menuAc(false);
  const ciz = () => ({ baslat: sBaslat, banka: sBanka, geri: sGeri, gecmis: sGecmis, sinif: sSinif, arsiv: sArsiv, dersler: sDersler, kitaplar: sKitaplar, lider: sLider, hesap: sHesap })[PS.sayfa]();
  const buSayfa = PS.sayfa, ilk = !PS.bankaHazir || !PS.gecmis; // geçmiş silindiyse (yarışma kaydı sonrası) yine beklenir
  if (ilk) { if (ilkYuk) await ilkYuk; if (!PS.bankaHazir || !PS.gecmis) await veriYukle(); if (PS.sayfa !== buSayfa || !P() || G) return; } // girişte bir kez beklenir; sonraki geçişler eldeki bankayla anında açılır
  if (!PS.secili) PS.secili = new Set(); // başta hiçbir konu seçili gelmez
  ciz();
  if (!ilk) arkaYenile(ciz);
}
const P = () => $('#psayfa');

/* arama: büyük/küçük harf ve Türkçe işaretlerden bağımsız (kufur = küfür) */
const norm = (t) => String(t || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const araKutu = (id, deger, ph) => `<label class="arak"><span aria-hidden="true">🔍</span><input id="${id}" type="search" value="${esc(deger || '')}" placeholder="${ph}" autocomplete="off"><button type="button" class="arasil" data-for="${id}" aria-label="Aramayı temizle" ${deger ? '' : 'hidden'}>✕</button></label>`;

/* Soru bankasının iki bölümü: "bilgi" şıklı sorular, "pas" adı 📿 ile başlayan konular (Pasaparola tesbihleri). PS.bTur açık bölümdür */
const bolumu = (k) => (Tesbih.mu(BANK.sets[k]) ? 'pas' : 'bilgi');
const pasBolum = () => PS.bTur === 'pas';
const konuAdiYap = (ad) => (pasBolum() && !Tesbih.mu(ad) ? '📿 ' + ad.trim() : ad); // Pasaparola bölümünde açılan konu tesbih olur
const bolumKonulari = () => Object.entries(BANK.sets).filter(([k]) => bolumu(k) === (PS.bTur || 'bilgi'));
/* ✍️ Kendi sorunu yaz: Soru bankası sayfasında, açılıp kapanır; açık bölüme göre alanları değişir */
function ysHtml(acik, not) {
  const pas = pasBolum();
  return `<details class="pkart ysd" id="ysD" ${acik ? 'open' : ''}><summary><h3>✍️ Kendi sorunu yaz</h3><span class="ysok" aria-hidden="true">▾</span></summary>
    <div class="ysic">
    <label class="lbl">Soru</label><textarea id="ys-metin" rows="2" placeholder="${pas ? 'ör. Namaz vaktini duyuran çağrıya ne denir?' : 'ör. Abdestin farzı kaçtır?'}"></textarea>
    <div class="f2"><div><label class="lbl">${pas ? '✓ Cevap (ilk harfi tesbihteki harfi olur, başka yazılışı / ile ekle)' : '✓ Doğru cevap'}</label><input id="ys-dogru"></div>${(pas ? [] : [1, 2, 3]).map((k) => `<div><label class="lbl">✗ Yanlış ${k}${k > 1 ? ' (isteğe bağlı)' : ''}</label><input class="ys-yan"></div>`).join('')}</div>
    <label class="lbl">💡 Açıklama (isteğe bağlı)</label><input id="ys-aciklama">
    <div class="ekleb"><span class="lbl">Kaydedilecek konu</span><select id="ys-konu"><option value="" ${PS.ysKonu && BANK.sets[PS.ysKonu] ? '' : 'selected'} disabled>Seç...</option>${bolumKonulari().sort((a, b) => a[1].localeCompare(b[1], 'tr')).map(([k, ad]) => `<option value="${k}" ${k === PS.ysKonu ? 'selected' : ''}>${esc(Tesbih.adi(ad))}</option>`).join('')}<option value="__yeni">＋ Yeni konu oluştur...</option></select><button class="btn ana" id="ys-ekle">＋ Ekle</button></div>
    <p class="ip">${not}</p>
    <details><summary class="lbl" style="cursor:pointer">Toplu ekle (her satıra: ${pas ? 'Soru | Cevap' : 'Soru | Doğru | Yanlış | Yanlış'})</summary>
      <textarea id="ek" rows="4" style="width:100%;margin-top:6px" placeholder="${pas ? 'Namaz vaktini duyuran çağrıya ne denir? | Ezan' : "Kur'an kaç sureden oluşur? | 114 | 110 | 120"}">${esc(PS.ekSorular)}</textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:6px"><button class="btn2" id="ys-toplu">Seçili konuya toplu ekle</button></div></details>
    </div></details>`;
}
const ysAl = () => { const e = $('#ys-metin'); return e ? { m: e.value, d: $('#ys-dogru').value, y: [...document.querySelectorAll('.ys-yan')].map((x) => x.value), a: $('#ys-aciklama').value } : null; };
const ysVer = (f) => { if (!f || !$('#ys-metin')) return; $('#ys-metin').value = f.m; $('#ys-dogru').value = f.d; $('#ys-aciklama').value = f.a; document.querySelectorAll('.ys-yan').forEach((e, i) => (e.value = f.y[i] || '')); };
function ysBagla(yenidenCiz, yarismayaSec, acikKaydet) {
  const d = $('#ysD'); if (!d) return;
  d.addEventListener('toggle', () => { if (d === $('#ysD')) acikKaydet(d.open); });
  $('#ek').oninput = () => (PS.ekSorular = $('#ek').value);
  const konuSec = async () => { let k = $('#ys-konu').value; if (!k) { toast('Önce kaydedilecek konuyu seç'); $('#ys-konu').focus(); return null; } if (k !== '__yeni') return k; const ad = await sor('Yeni konunun adı', ''); if (!ad) return null; const id = await Veri.rpc('konu_kaydet', { s: SIR, p_id: null, p_ad: konuAdiYap(ad) }); return String(id); };
  $('#ys-konu').onchange = async (e) => { if (e.target.value === '__yeni') { try { const k = await konuSec(); if (k) { await bankaYukle(); PS.ysKonu = k; yenidenCiz(false); } else e.target.value = PS.ysKonu && BANK.sets[PS.ysKonu] ? PS.ysKonu : ''; } catch (er) { toast(er.message); } } else PS.ysKonu = e.target.value; };
  const ekle = async (liste) => {
    const k = await konuSec(); if (!k) return; let n = 0;
    for (const p of liste) { try { const id = await Veri.rpc('soru_kaydet', { s: SIR, p: { ...p, konu_id: +k } }); if (yarismayaSec) PS.secili.add(id); n++; } catch (e) { toast(e.message); } }
    if (n) { await bankaYukle(); PS.ysKonu = k; toast(`${n} soru "${Tesbih.adi(BANK.sets[k])}" konusuna eklendi`); return true; }
  };
  $('#ys-ekle').onclick = async () => {
    const p = { metin: $('#ys-metin').value, dogru: $('#ys-dogru').value, yanlislar: [...document.querySelectorAll('.ys-yan')].map((x) => x.value).filter((x) => x.trim()), aciklama: $('#ys-aciklama').value };
    if (!p.metin.trim() || !p.dogru.trim() || (!p.yanlislar.length && !pasBolum())) return toast(pasBolum() ? 'Soru ve cevap gerekli' : 'Soru, doğru cevap ve en az bir yanlış şık gerekli');
    if (await ekle([p])) yenidenCiz(true);
  };
  $('#ys-toplu').onclick = async () => {
    const l = $('#ek').value.split('\n').map((x) => x.split('|').map((y) => y.trim()).filter(Boolean)).filter((x) => x.length >= (pasBolum() ? 2 : 3) && x.length <= (pasBolum() ? 2 : 5)).map((x) => ({ metin: x[0], dogru: x[1], yanlislar: x.slice(2), aciklama: '' }));
    if (!l.length) return toast(`Uygun satır yok. Biçim: ${pasBolum() ? 'Soru | Cevap' : 'Soru | Doğru | Yanlış | Yanlış'}`);
    if (await ekle(l)) { PS.ekSorular = ''; yenidenCiz(false); }
  };
}

/* Yarışma başlat */
function sBaslatKoru(formTemizle) {
  const al = (id) => { const e = $(id); return e ? (e.type === 'checkbox' ? e.checked : e.value) : null; };
  const v = { yKod: al('#yKod'), adet: al('#adet'), okus: al('#okus'), sure: al('#sure'), pmod: al('#pmod'), kar: al('#kar'), cift: al('#cift'), bon: al('#bon'), tkm: al('#tkm'), lst: al('#lst') };
  const f = formTemizle ? null : ysAl();
  sBaslat(); if (turOku() === 'pas') return;
  const ver = (id, x) => { const e = $(id); if (e && x != null) e.type === 'checkbox' ? (e.checked = x) : (e.value = x); };
  Object.entries(v).forEach(([k, x]) => ver('#' + k, x));
  $('#pmod').dispatchEvent(new Event('change')); // bonus yazısı seçili puana göre
  gelismisYaz();
  if (f) ysVer(f); else { const m = $('#ys-metin'); if (m && PS.ysAcikB) m.focus(); }
}
/* İstenen sayıda soruyu seçili konulara eşit dağıtır (biten konunun payı diğerlerine geçer). Karıştır kapalıysa konu ve soru sırası korunur */
function konulardanSec(havuz, adet, karisik) {
  const g = new Map(); havuz.forEach((q) => { if (!g.has(q.s)) g.set(q.s, []); g.get(q.s).push(q); });
  const kuyruk = [...g.values()].map((l) => (karisik ? karistir(l) : l.slice())), sec = new Set();
  while (sec.size < adet && kuyruk.some((l) => l.length)) for (const l of kuyruk) { if (sec.size >= adet) break; if (l.length) sec.add(l.shift()); }
  const l = havuz.filter((q) => sec.has(q)); return karisik ? karistir(l) : l;
}
/* Yarışma başlat'ın üstündeki iki tür; seçilenin yalnız kendi ayarları görünür */
const turOku = () => { if (!PS.tur) { try { PS.tur = localStorage.getItem('yarisma-tur'); } catch (e) {} } return PS.tur === 'pas' ? 'pas' : 'bilgi'; };
const ikiTur = (secili, alt, etiket, sinif = '') => `<div class="turS ${sinif}" role="group" aria-label="${etiket}">${[['bilgi', '🎯', 'Bilgi Yarışması'], ['pas', '📿', 'Pasaparola']].map(([k, i, a]) => `<button type="button" data-t="${k}" aria-pressed="${secili === k}"><span aria-hidden="true">${i}</span><span style="font-size:inherit;line-height:inherit"><b>${a}</b>${alt[k] ? `<small>${alt[k]}</small>` : ''}</span></button>`).join('')}</div>`;
const turHtml = () => ikiTur(turOku(), {}, 'Yarışma türü');
function turBagla() { P().querySelector('.turS').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.t === turOku()) return; PS.tur = b.dataset.t; try { localStorage.setItem('yarisma-tur', PS.tur); } catch (er) {} sBaslat(); const y = P().querySelector('.turS [aria-pressed=true]'); if (y) y.focus(); }; }
/* Seyrek değişen kutular burada kapalı durur; data-v kutunun varsayılanı ('1' işaretli). Kapalıyken değişen ayar başlıkta sayıyla görünür */
const kutu = (id, varsayilan, isaretli, metin, ek = '') => `<label class="cb"><input type="checkbox" id="${id}" data-v="${varsayilan ? 1 : 0}" ${isaretli ? 'checked' : ''} ${ek}> <span>${metin}</span></label>`;
const gelismis = (ic) => `<details class="pkart gAy" id="gAy" ${PS.gAcik ? 'open' : ''}><summary><h3>⚙️ Gelişmiş ayarlar</h3><span class="gAyI" id="gAyI" hidden></span><span class="ok" aria-hidden="true">▾</span></summary><div class="gAyK">${ic}</div></details>`;
const gelismisYaz = () => { const e = $('#gAyI'); if (!e) return; const l = [...P().querySelectorAll('#gAy input')].filter((x) => !x.disabled && x.checked !== (x.dataset.v === '1')); e.hidden = !l.length; e.textContent = `${l.length} ayar değişik`; e.title = l.map((x) => `${x.parentElement.textContent.trim()}: ${x.checked ? 'açık' : 'kapalı'}`).join('\n'); };
function gelismisBagla() { const g = $('#gAy'); g.addEventListener('toggle', () => { PS.gAcik = g.open; }); g.addEventListener('change', gelismisYaz); gelismisYaz(); }
const listeKutu = (isaretli) => kutu('lst', false, isaretli && PS.liste?.length, `Katılımcılar sınıf listesinden adını seçsin ${PS.liste?.length ? `(${PS.liste.length} kişi)` : '(önce Sınıf listesi sayfasından ekle)'}`, PS.liste?.length ? '' : 'disabled');
const sikli = (q) => q.o.length > 1; // şıksız sorular yalnız Pasaparola'da sorulur
function sBaslat() {
  if (turOku() === 'pas') return sPas();
  const konular = Object.entries(BANK.sets).filter(([, ad]) => !Tesbih.mu(ad));
  const n = PS.secili.size;
  // konu kutusu tek tek beklemeye alınan soruları seçmez (hepsi beklemedeyse hepsini seçer)
  const toplu = (k) => { const l = BANK.q.filter((q) => q.s === k && !q.taslak && sikli(q)), y = l.filter((q) => !q.bek); return y.length ? y : l; };
  P().innerHTML = `<h2>Yarışma başlat</h2>
  ${turHtml()}
  <div class="pkart"><div class="kbaslik"><h3>📚 Konular</h3>${araKutu('kAra', PS.konuAra, 'Konu ara')}</div>
    <div class="klist">${konular.map(([k, ad]) => { const qs = BANK.q.filter((q) => q.s === k && !q.taslak && sikli(q)), say = qs.length, tsay = BANK.q.filter((q) => q.s === k && q.taslak).length, sec = qs.filter((q) => PS.secili.has(q.id)).length, tam = sec > 0 && toplu(k).every((q) => PS.secili.has(q.id)), ki = konuIst(ad), acik = PS.kAcik && PS.kAcik.has(k);
      return `<div class="kk krow ${acik ? 'acik' : ''}" data-ara="${esc(norm(ad))}"><div class="kSat"><label class="kSec"><input type="checkbox" data-k="${k}" ${tam ? 'checked' : ''} ${sec && !tam ? 'data-yarim="1"' : ''} ${say ? '' : 'disabled'}><span class="ka">${esc(ad)}</span></label><span class="ks">${sec} / ${say} soru${tsay ? `, ${tsay} taslak` : ''}${bekYazi(k)}</span><span class="ko" style="color:${oranRenk(ki?.oran)}">${oranEtiket(ki?.oran)}</span><button type="button" class="kAc" data-k="${k}" aria-expanded="${acik}" ${say ? '' : 'disabled'}>Soruları seç <span class="ok">▾</span></button></div>
      ${acik ? `<div class="kSorular">${qs.map((q) => `<label class="kSoru"><input type="checkbox" data-q="${q.id}" ${PS.secili.has(q.id) ? 'checked' : ''}><span>${esc(q.t)}${PS.gecmis && !PS.gecmis.hata && !soruIst(q) ? ' <em>(sorulmadı)</em>' : ''}${q.bek ? ' <em>(💤 beklemede)</em>' : ''}</span></label>`).join('')}</div>` : ''}</div>`; }).join('') || '<p class="ip">Henüz konu yok. Konular Soru bankası sayfasında eklenir.</p>'}</div>
    <div class="pkart bos" id="kBos" hidden>Eşleşen konu yok.</div>
    <div class="hizli"><button class="btn2" id="zor10">🎯 En zor 10 soru ile tekrar yarışması</button><button class="btn2" id="hepsi">Tümünü seç</button></div>
  </div>
  <div class="pkart kodK"><div><h3>🔑 Yarışma kodu</h3><div class="lbl">Her yarışmada kodu sen belirlersin: 4 rakam</div></div>
    <div class="kodG"><input id="yKod" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" aria-label="Yarışma kodu, 4 rakam"><button class="btn2" type="button" id="yKodR">🎲 Kod öner</button></div></div>
  <div class="pkart"><div class="row">
    <div><div class="lbl">Soru sayısı (en az 10)</div><input id="adet" type="number" min="10" max="200" value="10" style="width:110px"> <span class="lbl" id="adetS"></span></div>
    <div><div class="lbl">Soru süresi</div><select id="okus" title="Şıklar açılmadan önce sorunun tek başına ekranda kaldığı süre">${[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((x) => `<option ${x === 10 ? 'selected' : ''}>${x}</option>`).join('')}</select> sn</div>
    <div><div class="lbl">Cevap süresi</div><select id="sure">${[20, 25, 30, 35, 40, 45, 50, 55, 60].map((x) => `<option ${x === 30 ? 'selected' : ''}>${x}</option>`).join('')}</select> sn</div>
    <div><div class="lbl">Puanlama (her doğru)</div><select id="pmod">${[5, 10, 20, 50, 100].map((x) => `<option value="${x}" ${x === 10 ? 'selected' : ''}>${x} puan</option>`).join('')}</select></div>
    <div><div class="lbl">Bireysel ya da takım</div><select id="tkm"><option value="0">👤 Bireysel</option>${[2, 3, 4].map((x) => `<option value="${x}">🤝 ${x} takım</option>`).join('')}</select></div>
  </div><p class="ip" id="tkmS" hidden></p></div>
  ${gelismis(kutu('kar', false, false, 'Soruları karıştır') + kutu('cift', false, false, 'Son soru çift puan') + kutu('bon', true, true, 'Bonus puan <small id="bonS"></small>') + listeKutu(false))}
  <div class="err" id="err"></div>
  <div style="display:flex;justify-content:flex-end"><button class="btn ana acBuyuk" id="ac">🚀 YARIŞMAYI BAŞLAT</button></div>`;
  const kSuz = () => { const v = norm(PS.konuAra).trim(); let n = 0; P().querySelectorAll('.kk[data-ara]').forEach((e) => { const g = !v || e.dataset.ara.includes(v); e.hidden = !g; if (g) n++; });
    const b = $('#kBos'); if (b) b.hidden = !v || n > 0; const x = P().querySelector('.arasil[data-for=kAra]'); if (x) x.hidden = !v; };
  $('#kAra').oninput = (e) => { PS.konuAra = e.target.value; kSuz(); };
  P().querySelector('.arasil[data-for=kAra]').onclick = () => { PS.konuAra = ''; $('#kAra').value = ''; kSuz(); $('#kAra').focus(); };
  kSuz();
  // konu kutusu: o konunun tüm onaylı sorularını seçer / bırakır; yarım seçili konu "−" görünür
  P().querySelectorAll('.kSec input').forEach((c) => { if (c.dataset.yarim) c.indeterminate = true; c.onchange = () => { if (c.checked) toplu(c.dataset.k).forEach((q) => PS.secili.add(q.id)); else BANK.q.forEach((q) => { if (q.s === c.dataset.k) PS.secili.delete(q.id); }); sBaslatKoru(); }; });
  // Soruları seç: konunun soruları sayfada açılır (soru bankasına gitmeden), tek tek işaretlenir
  P().querySelectorAll('.kAc').forEach((b) => (b.onclick = () => { PS.kAcik ||= new Set(); PS.kAcik.has(b.dataset.k) ? PS.kAcik.delete(b.dataset.k) : PS.kAcik.add(b.dataset.k); sBaslatKoru(); }));
  P().querySelectorAll('.kSoru input').forEach((c) => (c.onchange = () => { const id = isNaN(+c.dataset.q) ? c.dataset.q : +c.dataset.q; c.checked ? PS.secili.add(id) : PS.secili.delete(id); sBaslatKoru(); }));
  $('#hepsi').onclick = () => { PS.secili = new Set(BANK.q.filter((q) => sikli(q) && !bekler(q)).map((q) => q.id)); sBaslatKoru(); };
  $('#zor10').onclick = () => {
    const sirali = BANK.q.filter((q) => sikli(q) && !bekler(q)).map((q) => ({ i: q.id, st: soruIst(q) })).filter((x) => x.st && x.st.kez).sort((a, b) => a.st.oran - b.st.oran).slice(0, 10);
    if (!sirali.length) return toast('Önce birkaç yarışma yapılmalı');
    PS.secili = new Set(sirali.map((x) => x.i)); sBaslatKoru(); $('#adet').value = sirali.length; $('#kar').checked = false; gelismisYaz(); toast('En az bilinen ' + sirali.length + ' soru seçildi');
  };
  $('#adetS').textContent = `/ ${BANK.q.filter((q) => PS.secili.has(q.id) && !q.taslak && sikli(q)).length} seçili`;
  turBagla();
  const bonYaz = () => { $('#bonS').textContent = `(üst üste doğrulara ${[2, 3, 4].map((s) => '+' + seriBonus(s, +$('#pmod').value)).join(', ')})`; };
  $('#pmod').addEventListener('change', bonYaz); bonYaz(); gelismisBagla();
  const tkmYaz = () => { const n = +$('#tkm').value, p = $('#tkmS'); p.hidden = !n; if (n) p.textContent = `Katılanlar ${n} takıma otomatik ve dengeli dağıtılır. Takım her soruda üyelerinin puan ortalamasını alır; takımın hepsi bilirse +${takimBonusu(+$('#pmod').value)} takım bonusu gelir (Gelişmiş ayarlar'da Bonus puan açıksa).`; };
  ['#tkm', '#pmod'].forEach((x) => $(x).addEventListener('change', tkmYaz)); tkmYaz();
  $('#yKod').oninput = (e) => { e.target.value = e.target.value.replace(/\D/g, ''); $('#err').textContent = ''; };
  $('#yKodR').onclick = () => { $('#yKod').value = String(1000 + Math.floor(Math.random() * 9000)); $('#err').textContent = ''; };
  $('#ac').onclick = () => {
    let havuz = BANK.q.filter((q) => PS.secili.has(q.id) && !q.taslak && sikli(q));
    if (!havuz.length) return ($('#err').textContent = 'Önce en az bir konu ya da soru seç');
    if (havuz.length < 10) return ($('#err').textContent = `En az 10 soru gerekli. Şu an ${havuz.length} soru seçili, başka konu da seç.`);
    const kod = $('#yKod').value; if (!/^\d{4}$/.test(kod)) { $('#err').textContent = 'Yarışma kodunu yaz: 4 rakam'; $('#yKod').focus(); return; }
    const adet = Math.max(10, Math.floor(+$('#adet').value) || 10);
    if (adet > havuz.length) return ($('#err').textContent = `${adet} soru istedin ama ${havuz.length} soru seçili. Başka konu ekle ya da soru sayısını ${havuz.length} yap.`);
    havuz = konulardanSec(havuz, adet, $('#kar').checked);
    const sorular = havuz.map((q) => { const sira = karistir(q.o.map((_, i) => i)); return { t: q.t, o: sira.map((i) => q.o[i]), c: sira.indexOf(0), why: q.why, konu: BANK.sets[q.s] || 'Kendi sorum' }; });
    const liste = $('#lst').checked ? PS.liste : null;
    yeniOyun(sorular, +$('#sure').value, $('#pmod').value, $('#cift').checked, liste, +$('#okus').value, kod, $('#bon').checked, +$('#tkm').value);
  };
}

/* Yarışma başlat > Pasaparola: hazır ya da rastgele tesbih, soru kutuları, harf başına süre. A.rast: rastgele tesbihin soruları (null: hazır tesbih seçili) */
function sPas() {
  const T = Object.entries(BANK.sets).filter(([, ad]) => Tesbih.mu(ad));
  const A = (PS.pas ||= { konu: null, rast: null, rCikan: new Set(), cikan: new Set(BANK.q.filter((q) => q.bek).map((q) => q.id)), acik: false, hazir: false, kat: false, kod: '', sure: '30', pmod: '10', pas: true, yarim: false, bon: false, lst: false, kam: false });
  if (!A.konu || !T.some(([k]) => k === A.konu)) A.konu = T[0] ? (T.find(([k]) => !bekKonu(k)) || T[0])[0] : null;
  const uygun = BANK.q.filter((q) => Tesbih.mu(BANK.sets[q.s]) && !q.taslak && !bekler(q) && !A.cikan.has(q.id)), karistirR = () => { A.rast = uygun.length ? Tesbih.rastgele(uygun, A.rast || []) : null; A.rCikan.clear(); };
  if (A.rast && !A.rast.every((id) => BANK.q.some((q) => q.id === id && !bekler(q)))) karistirR(); // sorusu beklemeye alınan ya da silinen rastgele tesbih yenilenir
  const R = !!A.rast, cikan = R ? A.rCikan : A.cikan;
  const harfli = (y) => y.map((q) => ({ q, h: Tesbih.harf(q.o[0]) })).sort((a, b) => Tesbih.HARF.indexOf(a.h) - Tesbih.HARF.indexOf(b.h));
  const havuz = BANK.q.filter((q) => Tesbih.mu(BANK.sets[q.s]) && !q.taslak), sorular = (k) => harfli(havuz.filter((q) => q.s === k));
  const l = R ? harfli(havuz.filter((q) => A.rast.includes(q.id))) : A.konu ? sorular(A.konu) : [], secili = () => l.filter((x) => !cikan.has(x.q.id)), harfler = (y) => [...new Set(y.map((x) => x.h))];
  const cevapAd = (q) => esc(Tesbih.cevaplar(q.o[0])[0]);
  P().innerHTML = `<h2>Yarışma başlat</h2>
  ${turHtml()}
  ${T.length ? `<div class="pkart kodK tsRk ${R ? 'acik' : ''}"><div><h3>🎲 Rastgele tesbih</h3><div class="lbl">${uygun.length ? 'Her harfe katılan konulardan rastgele bir soru gelir' : 'Hiçbir konu katılmıyor, aşağıdan en az birini işaretle'}</div></div>
    <button type="button" class="btn ana" id="tsR" ${uygun.length ? '' : 'disabled'}>${R ? '🔄 Yeniden karıştır' : '🎲 Rastgele tesbih oluştur'}</button>
    <details class="gAy tsKt" id="tsKt" ${A.kat ? 'open' : ''}><summary><b>Katılan konular: ${T.filter(([k]) => !bekKonu(k)).length} / ${T.length}</b><span class="ok" aria-hidden="true">▾</span></summary>
      <p class="ip">Dersi görülmeyen konunun işaretini kaldır, beklemeye geçer. İşaretlersen yeniden katılır.</p>
      <div class="tsKl">${T.map(([k, ad]) => `<label class="cb"><input type="checkbox" data-kat="${k}" ${bekKonu(k) ? '' : 'checked'}> <span>${esc(Tesbih.adi(ad))} <small>${sorular(k).length} soru${bekKonu(k) ? '' : bekYazi(k)}</small></span></label>`).join('')}</div>
      <div class="hizli"><button type="button" class="btn2" data-hep="1">Hepsi katılsın</button><button type="button" class="btn2" data-hep="0">Hepsini beklet</button></div></details></div>` : ''}
  <details class="pkart gAy" id="tsHz" ${A.hazir ? 'open' : ''}><summary><h3>📿 Hazır tesbihler</h3><span class="lbl">${R || !A.konu ? `${T.length} konu` : `Seçili: ${esc(Tesbih.adi(BANK.sets[A.konu]))}`}</span><span class="ok" aria-hidden="true">▾</span></summary>
    <div class="klist">${T.map(([k, ad]) => { const y = sorular(k), on = !R && k === A.konu; return `<div class="kk krow ${on ? 'acik' : ''}"><div class="kSat"><label class="kSec"><input type="radio" name="tsb" data-k="${k}" ${on ? 'checked' : ''} ${y.length ? '' : 'disabled'}><span class="ka">${esc(Tesbih.adi(ad))}</span></label><span class="ks">${harfler(y).length} harf, ${y.length} soru${bekYazi(k)}</span></div></div>`; }).join('') || '<p class="ip">Henüz hazır tesbih yok.</p>'}</div>
    <p class="ip">Soru eklemek ya da düzeltmek için Soru bankası'nda Pasaparola bölümünü aç. Orada eklediğin her konu burada tesbih olur.</p></details>
  ${l.length ? `<details class="pkart gAy tsQ" id="tsD" ${A.acik ? 'open' : ''}><summary><h3>${R ? '🎲 Rastgele tesbihin soruları' : '☑️ Sorular'}</h3><span class="lbl" id="tsS"></span><span class="ok" aria-hidden="true">▾</span></summary>
    <div class="hizli" style="margin:10px 0"><button type="button" class="btn2" id="tsHep">Tümünü seç</button><button type="button" class="btn2" id="tsHic">Tümünü kaldır</button></div>
    <p class="ip">${R ? 'Sorular değişsin istersen yukarıdaki Yeniden karıştır düğmesine bas. İşaretini kaldırdığın harf tesbihte yer almaz.' : 'Aynı harfte birden çok soru işaretliyse her yarışmada biri rastgele gelir. İşareti kalmayan harf tesbihte yer almaz.'}</p>
    <div class="kSorular">${l.map(({ q, h }) => `<label class="kSoru"><input type="checkbox" data-q="${q.id}" ${cikan.has(q.id) ? '' : 'checked'}><i class="tsH">${esc(h)}</i><span>${esc(q.t)} <b>${cevapAd(q)}</b>${R ? ` <em>(${esc(Tesbih.adi(BANK.sets[q.s]))})</em>` : q.bek ? ' <em>(💤 beklemede)</em>' : ''}</span></label>`).join('')}</div></details>` : ''}
  <div class="pkart kodK"><div><h3>🔑 Yarışma kodu</h3><div class="lbl">Her yarışmada kodu sen belirlersin: 4 rakam</div></div>
    <div class="kodG"><input id="yKod" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" aria-label="Yarışma kodu, 4 rakam" value="${esc(A.kod)}"><button class="btn2" type="button" id="yKodR">🎲 Kod öner</button></div></div>
  <div class="pkart"><div class="row">
    <div><div class="lbl">Harf başına süre</div><select id="sure">${[15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90].map((x) => `<option ${String(x) === A.sure ? 'selected' : ''}>${x}</option>`).join('')}</select> sn</div>
    <div><div class="lbl">Puanlama (her doğru)</div><select id="pmod">${[5, 10, 20, 50, 100].map((x) => `<option value="${x}" ${String(x) === A.pmod ? 'selected' : ''}>${x} puan</option>`).join('')}</select></div>
    <label class="cb"><input type="checkbox" id="kamH" ${A.kam ? 'checked' : ''}> 📹 Kameralı yarışmacı: görüntüsü tesbihin arkasında dursun</label>
  </div></div>
  ${gelismis(kutu('pasH', true, A.pas, `Pas geçilebilsin, pas harfler 2. turda yeniden sorulsun (${Tesbih.TUR2} saniye)`) + kutu('yrmH', false, A.yarim, '2. turda yarım puan verilsin', A.pas ? '' : 'disabled') + kutu('bon', false, A.bon, 'Üst üste doğrulara bonus puan') + listeKutu(A.lst))}
  <div class="err" id="err"></div>
  <div style="display:flex;justify-content:flex-end"><button class="btn ana acBuyuk" id="ac">📿 PASAPAROLA'YI BAŞLAT</button></div>
  <div class="pkart kodK bir"><div><h3>📱 Bireysel oyun</h3><div class="lbl" id="birS">Durumu okunuyor...</div></div><label class="anah"><input type="checkbox" role="switch" id="birH" disabled><i aria-hidden="true"></i><span>Öğrencilere aç</span></label></div>`;
  turBagla(); gelismisBagla(); bireyselBagla();
  const ozet = () => { const y = secili(), e = $('#tsS'); if (e) e.textContent = `${harfler(y).length} harf, ${y.length} / ${l.length} soru seçili`; $('#err').textContent = ''; }; ozet();
  P().querySelectorAll('[name=tsb]').forEach((r) => (r.onchange = () => { A.konu = r.dataset.k; A.rast = null; sPas(); P().querySelector('[name=tsb]:checked').focus(); }));
  if (T.length) {
    const kat = async (idler, bekle, odak) => { P().querySelectorAll('#tsKt input,#tsKt button,#tsR').forEach((e) => (e.disabled = true));
      let oldu = true; try { await beklet('konu', idler, bekle); } catch (e) { oldu = false; toast('Kaydedilemedi: ' + e.message); }
      if (PS.sayfa !== 'baslat' || !$('#tsKt')) return; sPas(); if (oldu && !bekle && A.rast) $('#tsR').click(); $(odak).focus(); }; // yeni katılan konu hazır duran rastgele tesbihe de girsin
    $('#tsKt').addEventListener('toggle', (e) => { A.kat = e.target.open; });
    P().querySelectorAll('[data-kat]').forEach((c) => (c.onchange = () => kat([c.dataset.kat], !c.checked, `[data-kat="${c.dataset.kat}"]`)));
    P().querySelectorAll('[data-hep]').forEach((b) => (b.onclick = () => kat(T.map(([k]) => k), b.dataset.hep === '0', `[data-hep="${b.dataset.hep}"]`)));
  }
  if (T.length) $('#tsR').onclick = () => { karistirR(); A.hazir = false; if (!R) A.acik = false; sPas(); $('#tsR').focus(); };
  P().querySelectorAll('[data-q]').forEach((c) => (c.onchange = () => { const id = isNaN(+c.dataset.q) ? c.dataset.q : +c.dataset.q; c.checked ? cikan.delete(id) : cikan.add(id); ozet(); }));
  const hepsi = (on) => { l.forEach(({ q }) => (on ? cikan.delete(q.id) : cikan.add(q.id))); P().querySelectorAll('[data-q]').forEach((c) => (c.checked = on)); ozet(); };
  if (l.length) { $('#tsHep').onclick = () => hepsi(true); $('#tsHic').onclick = () => hepsi(false); $('#tsD').addEventListener('toggle', (e) => { A.acik = e.target.open; }); }
  $('#tsHz').addEventListener('toggle', (e) => { A.hazir = e.target.open; }); // iki liste de kapalı gelir, sayfa kısa kalsın
  [['#sure', 'sure'], ['#pmod', 'pmod']].forEach(([i, a]) => ($(i).onchange = (e) => { A[a] = e.target.value; })); [['#pasH', 'pas'], ['#yrmH', 'yarim'], ['#bon', 'bon'], ['#kamH', 'kam'], ['#lst', 'lst']].forEach(([i, a]) => ($(i).onchange = (e) => { A[a] = e.target.checked; if (a === 'pas') $('#yrmH').disabled = !A.pas; }));
  $('#yKod').oninput = (e) => { A.kod = e.target.value = e.target.value.replace(/\D/g, ''); $('#err').textContent = ''; };
  $('#yKodR').onclick = () => { A.kod = $('#yKod').value = String(1000 + Math.floor(Math.random() * 9000)); $('#err').textContent = ''; };
  $('#ac').onclick = () => {
    const y = secili(), h = harfler(y);
    if (h.length < 3) return ($('#err').textContent = 'En az 3 harf seçili olmalı.');
    if (!/^\d{4}$/.test(A.kod)) { $('#err').textContent = 'Yarışma kodunu yaz: 4 rakam'; $('#yKod').focus(); return; }
    const ad = R ? 'Rastgele tesbih' : Tesbih.adi(BANK.sets[A.konu]);
    const s = h.map((x) => { const { q } = karistir(y.filter((z) => z.h === x))[0], c = Tesbih.cevaplar(q.o[0]); const yk = BANK.q.filter((z) => Tesbih.mu(BANK.sets[z.s])).flatMap((z) => Tesbih.cevaplar(z.o[0])).filter((z) => !c.includes(z) && Tesbih.uyar(z, c)); return { h: x, t: q.t, o: [c[0]], kb: c, yk: [...new Set(yk)], c: 0, why: q.why || [q.kid && (BANK.kaynaklar || {})[q.kid], q.kyer].filter(Boolean).join(', '), konu: BANK.sets[q.s] }; });
    A.kod = ''; yeniOyun(s, +A.sure, A.pmod, false, A.lst ? PS.liste : null, 0, $('#yKod').value, A.bon, 0, { ad, pas: A.pas, yarim: A.pas && A.yarim, kam: A.kam });
  };
}

/* Öğrencinin hesabındaki "Pasaparola oyna": yönetici açmadıkça düğme görünmez, sunucu da soru vermez (sorular derste ilk kez görülsün) */
function bireyselBagla() {
  const h = $('#birH'), ciz = (acik) => { if (!h.isConnected) return; h.checked = acik; h.disabled = false; $('#birS').textContent = acik ? 'Açık: öğrenciler hesaplarında "Pasaparola oyna" düğmesini görür ve soruları önceden görebilir' : 'Kapalı: öğrencilerin hesabında "Pasaparola oyna" düğmesi yok'; };
  Veri.rpc('tesbih_bireysel', {}).then((v) => ciz(!!v)).catch(() => { if (h.isConnected) $('#birS').textContent = 'Durumu okunamadı, sayfayı yenile'; });
  h.onchange = async () => { const acik = h.checked; h.disabled = true;
    try { await Veri.rpc('tesbih_bireysel_ayarla', { s: SIR, p_acik: acik }); ciz(acik); toast(acik ? '✓ Bireysel oyun öğrencilere açıldı' : '✓ Bireysel oyun kapandı'); duyuruBir({ t: 'tek' }); }
    catch (e) { ciz(!acik); toast('Kaydedilemedi: ' + e.message); } };
}
/* yarışma açık değilken duyuru kanalına tek mesaj: hesap sayfası açık duran telefonlar düğmeyi hemen yeniler */
function duyuruBir(m) { if (duy) { if (duyHazir) duy.gonder(m); return; } const k = kanal('duyuru', () => {}, (st) => { if (st === 'SUBSCRIBED') { k.gonder(m); setTimeout(() => k.kapat(), 500); } }); }

/* Soru bankası: konu ve soru düzenleyici, istatistikli */
function sBanka(duzen) {
  if (PS.konu && BANK.sets[PS.konu]) PS.bTur = bolumu(PS.konu); // açık konu hangi bölümdeyse o bölüm görünür
  const pas = pasBolum(), konular = bolumKonulari(), bolumdeki = (t) => BANK.q.filter((q) => bolumu(q.s) === t), sorular = bolumdeki(pas ? 'pas' : 'bilgi');
  if (!PS.konu || !BANK.sets[PS.konu]) PS.konu = konular[0] ? konular[0][0] : null;
  if (PS.ysKonu && (!BANK.sets[PS.ysKonu] || bolumu(PS.ysKonu) !== (pas ? 'pas' : 'bilgi'))) PS.ysKonu = null;
  const ara = norm(PS.bAra).trim();
  if (!PS.bFiltre) PS.bFiltre = new Set();
  const eslesen = (l) => l.filter((q) => norm([q.t, ...q.o, q.why, BANK.sets[q.s], q.kyer].join(' ')).includes(ara));
  const bulunan = ara ? eslesen(sorular) : [];
  const konuSay = {}; bulunan.forEach((q) => (konuSay[q.s] = (konuSay[q.s] || 0) + 1));
  [...PS.bFiltre].forEach((k) => { if (!konular.some(([x]) => x === k)) PS.bFiltre.delete(k); });
  const taslaklar = sorular.filter((q) => q.taslak), tMod = !ara && PS.bTaslak && taslaklar.length > 0;
  if (PS.bTaslak && !taslaklar.length) PS.bTaslak = false;
  const coklu = ara || tMod;
  const qs = (tMod ? taslaklar : ara ? bulunan.filter((q) => !PS.bFiltre.size || PS.bFiltre.has(q.s)) : BANK.q.filter((q) => q.s === PS.konu)).map((q) => ({ q, st: soruIst(q) }));
  const harfi = (q) => Tesbih.harf(q.o[0]), harfNo = (q) => Tesbih.HARF.indexOf(harfi(q)), harfSay = (k) => new Set(BANK.q.filter((q) => q.s === k).map(harfi)).size;
  const altYazi = (t) => { const l = bolumdeki(t), ts = l.filter((q) => q.taslak).length; return ara ? `${eslesen(l).length} sonuç` : `${l.length} soru, ${Object.keys(BANK.sets).filter((k) => bolumu(k) === t).length} konu${ts ? `, ${ts} taslak` : ''}`; };
  const bosHarf = pas && PS.konu ? [...Tesbih.HARF].filter((h) => !'ĞJ'.includes(h) && !BANK.q.some((q) => q.s === PS.konu && harfi(q) === h)) : [];
  if (PS.siraYeni && PS.siraYeniKonu !== PS.konu) PS.siraYeni = false; const yeniMod = PS.siraYeni && !coklu; const qs2 = yeniMod ? qs.filter((x) => !x.st) : qs; const sirala = PS.siraZor ? qs2.slice().sort((a, b) => (a.st?.oran ?? 101) - (b.st?.oran ?? 101)) : pas ? qs2.slice().sort((a, b) => harfNo(a.q) - harfNo(b.q)) : qs2;
  const form = (q) => `<div class="sform" data-id="${q ? q.id : ''}">
    <label class="lbl">Soru</label><textarea class="f-metin" rows="2">${esc(q ? q.t : '')}</textarea>
    <div class="f2"><div><label class="lbl">${pas ? '✓ Cevap (başka yazılışı / ile ekle)' : '✓ Doğru cevap'}</label><input class="f-dogru" value="${esc(q ? q.o[0] : '')}"></div>
    ${(pas && !(q && sikli(q)) ? [] : [1, 2, 3]).map((k) => `<div><label class="lbl">✗ Yanlış ${k}${k > 1 ? ' (isteğe bağlı)' : ''}</label><input class="f-yan" value="${esc(q && q.o[k] ? q.o[k] : '')}"></div>`).join('')}</div>
    <label class="lbl">💡 Açıklama (cevaptan sonra herkesin ekranına gelir)</label><textarea class="f-aciklama" rows="2">${esc(q ? q.why : '')}</textarea>
    <div class="f2"><div><label class="lbl">Konu</label><select class="f-konu">${konular.slice().sort((a, b) => a[1].localeCompare(b[1], 'tr')).map(([k, ad]) => `<option value="${k}" ${k === (q ? q.s : PS.konu) ? 'selected' : ''}>${esc(Tesbih.adi(ad))}</option>`).join('')}</select></div>
      <div><label class="lbl">📖 Kaynak (Arşiv)</label><select class="f-kaynak"><option value="">Kaynak yok</option>${Object.entries(BANK.kaynaklar || {}).map(([k, b]) => `<option value="${k}" ${q && String(q.kid) === k ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>
      <div><label class="lbl">Kaynaktaki yeri (sayfa, madde)</label><input class="f-kyer" value="${esc(q ? q.kyer : '')}" placeholder="ör. Küfr bahsi, madde 88"></div></div>
    <div class="fbtn"><button class="btn2 f-vaz">Vazgeç</button><button class="btn ana f-kay">Kaydet</button></div></div>`;
  P().innerHTML = `<div class="bbas"><h2>Soru bankası</h2></div>
  <div class="bara">${araKutu('bAra', PS.bAra, `${pas ? 'Pasaparola' : 'Bilgi Yarışması'} sorularında ara: soru, cevap, açıklama ya da konu`)}</div>
  ${ysHtml(!!PS.ysAcikS, 'Soru seçtiğin konuya kalıcı olarak kaydedilir.')}
  ${ikiTur(pas ? 'pas' : 'bilgi', { bilgi: altYazi('bilgi'), pas: altYazi('pas') }, 'Soru bankası bölümü', 'bnk')}
  <div class="kekle"><button class="btn ana" id="kEkle">＋ Konu ekle</button><button class="btn tbtn ${tMod ? 'on' : ''} ${taslaklar.length ? '' : 'bos'}" id="tGoster" ${taslaklar.length ? '' : 'aria-disabled="true" title="Onay bekleyen soru yok"'}>${taslaklar.length ? '📝' : '✓'} Onay bekleyen sorular <b>${taslaklar.length}</b></button></div>
  <div class="ktab">${konular.map(([k, ad]) => { const ki = konuIst(ad); return `<button data-k="${k}" class="${k === PS.konu && !coklu ? 'on' : ''} ${bekKonu(k) ? 'bkl' : ''}">${esc(Tesbih.adi(ad))}<small ${ki ? `style="color:${ki.oran >= 70 ? '#14683F' : ki.oran >= 40 ? '#7A5200' : '#A3220F'}"` : ''}>${BANK.q.filter((q) => q.s === k).length} soru${pas ? `, ${harfSay(k)} harf` : ''}${BANK.q.some((q) => q.s === k && q.taslak) ? ', ' + BANK.q.filter((q) => q.s === k && q.taslak).length + ' taslak' : ''}${ki ? ', %' + ki.oran + ' bilindi' : ''}${bekYazi(k)}</small></button>`; }).join('')}</div>
  ${ara ? `<div class="sonucb">🔍 "${esc(PS.bAra.trim())}" için ${PS.bFiltre.size ? `seçili ${PS.bFiltre.size} konuda` : 'tüm konularda'} <b>${qs.length}</b> soru bulundu<span class="sp"></span><button class="btn2 ${PS.bFiltre.size ? 'aktif' : ''}" id="bFiltre" aria-expanded="${!!PS.bFiltreAcik}">⚙️ Filtrele${PS.bFiltre.size ? ` (${PS.bFiltre.size})` : ''}</button><button class="btn2" id="bAraSil">Aramayı temizle</button></div>
  ${PS.bFiltreAcik ? `<div class="pkart bfiltre"><div class="bfb"><b>Hangi konulardan sonuç gelsin?</b><span class="sp"></span><button class="btn2" id="bfHepsi">Tümü</button><button class="btn2" id="bfHic">Temizle</button></div>
    <div class="bfl">${konular.map(([k, ad]) => `<label class="cb ${konuSay[k] ? '' : 'yok'}"><input type="checkbox" data-k="${k}" ${PS.bFiltre.has(k) ? 'checked' : ''}> ${esc(Tesbih.adi(ad))} <small>${konuSay[k] || 0}</small></label>`).join('')}</div>
    <p class="ip">Hiçbiri seçili değilse bütün konulardan sonuç gelir.</p></div>` : ''}` : ''}
  ${tMod ? `<div class="sonucb"><span class="tmetin">📝 Onay bekleyen <b>${taslaklar.length}</b> soru (tüm konular). Her soruyu oku, gerekirse düzenle, sonra ✓ Onayla. Onaylanmayan soru yarışmaya girmez.</span><span class="sp"></span><button class="btn2" id="tOnayHepsi">✓ Hepsini onayla</button><button class="btn2" id="tKapat">Kapat</button></div>` : ''}
  ${PS.konu || coklu ? `${coklu ? '' : `<div class="kbas kbas2"><div class="kbSol"><div class="kbSat"><div class="kad" id="kAd">${esc(Tesbih.adi(BANK.sets[PS.konu]))}</div>${bekKonu(PS.konu) ? '<span class="kbadge bekR">💤 Beklemede</span>' : ''}<button class="btn2" id="kBek">${bekKonu(PS.konu) ? '▶️ Beklemeden çıkar' : '💤 Beklemeye al'}</button><button class="btn2" id="kDuz">✏️ Adını değiştir</button><button class="btn2" id="kSil">🗑 Konuyu sil</button></div><div class="kbSat">${pas ? '' : '<button class="btn2" id="kHepsi">☑️ Tümünü seç</button><button class="btn2" id="kHic">⬜ Tümünü kaldır</button>'}<label class="btn2 kzor ${PS.siraZor ? 'on' : ''}"><input type="checkbox" id="szor" ${PS.siraZor ? 'checked' : ''}> En az bilinenler</label></div>${bekKonu(PS.konu) ? `<p class="ip bekN">${pas ? 'Bu konu rastgele tesbihe ve öğrencinin bireysel oyununa girmez.' : 'Bu konu toplu seçimlere girmez.'} İstersen Yarışma başlat sayfasında elle seçebilirsin.</p>` : ''}${bosHarf.length ? `<div class="kbSat bosH">Sorusu olmayan harfler: <b>${bosHarf.join(' ')}</b></div>` : ''}</div><button class="btn ana" id="sEkle">＋ Yeni soru</button></div>`}
  ${duzen === 'yeni' ? form(null) : ''}
  <div class="slist">${sirala.map(({ q, st }) => duzen === q.id ? form(q) : `<div class="sk ${q.taslak ? 'taslak' : ''} ${bekler(q) ? 'bkl' : ''}">${pas ? `<i class="tsH">${esc(harfi(q))}</i>` : `<input type="checkbox" data-id="${q.id}" ${PS.secili.has(q.id) ? 'checked' : ''} ${q.taslak ? 'disabled title="Önce onayla"' : 'title="Yarışmaya girsin"'}>`}
    <div>${coklu ? `<span class="kbadge">${esc(Tesbih.adi(BANK.sets[q.s] || ''))}</span>` : ''}${q.taslak ? '<span class="tbadge">Taslak: kontrol et ve onayla</span>' : ''}${q.bek || (coklu && bekler(q)) ? '<span class="kbadge bekR">💤 Beklemede</span>' : ''}<div class="st">${esc(q.t)}</div><div class="sa">✓ ${esc(q.o[0])}</div>${sikli(q) ? `<div class="sw">✗ ${q.o.slice(1).map(esc).join(', ')}</div>` : ''}${q.why ? `<div class="sy">💡 ${esc(q.why)}</div>` : ''}
    ${q.kid ? `<div class="skay">📖 ${esc((BANK.kaynaklar || {})[q.kid] || 'Kaynak')}${q.kyer ? ', ' + esc(q.kyer) : ''}</div>` : ''}
    <div class="sbtn">${q.taslak ? `<button class="btn2 s-onay" data-id="${q.id}">✓ Onayla</button>` : ''}<button class="btn2 s-duz" data-id="${q.id}">✏️ Düzenle</button>${bekKonu(q.s) ? '' : `<button class="btn2 s-bek" data-id="${q.id}">${q.bek ? '▶️ Beklemeden çıkar' : '💤 Beklemeye al'}</button>`}<button class="btn2 s-sil" data-id="${q.id}">🗑 Sil</button></div></div>
    <div class="sx" style="--c:${oranRenk(st?.oran)}"><b>${st ? '%' + st.oran : '·'}</b><span>${st ? `${st.bilen} / ${st.kez} bildi` : 'henüz sorulmadı'}</span></div></div>`).join('') || (ara ? '<div class="pkart bos">Aramana uyan soru yok. Başka bir kelime dene.</div>' : '<div class="pkart bos">Bu konuda henüz soru yok. "＋ Yeni soru" ile ekleyebilirsin.</div>')}</div>` : '<div class="pkart bos">Henüz konu yok. "＋ Konu ekle" ile başla.</div>'}`;
  const yenile = async (msg) => { await bankaYukle(); if (msg) toast(msg); sBanka(); };
  // bu konunun onaylı sorularını yarışmaya toplu seç / kaldır (taslaklar seçilemez)
  const konuSec = (ac) => { const h = BANK.q.filter((q) => q.s === PS.konu && !q.taslak), y = h.filter((q) => !q.bek), l = ac && y.length ? y : h; l.forEach((q) => (ac ? PS.secili.add(q.id) : PS.secili.delete(q.id))); sBanka(); toast(ac ? `${l.length} soru seçildi` : 'Bu konudaki seçimler kaldırıldı'); };
  const kh = $('#kHepsi'), kc = $('#kHic'); if (kh) kh.onclick = () => konuSec(true); if (kc) kc.onclick = () => konuSec(false);
  P().querySelector('.turS').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return; PS.bTur = b.dataset.t; PS.konu = (bolumKonulari()[0] || [null])[0]; PS.bTaslak = PS.siraYeni = PS.bFiltreAcik = false; PS.bFiltre = new Set(); sBanka(); P().querySelector('.turS [aria-pressed=true]').focus(); };
  P().querySelector('.ktab').onclick = (e) => { const b = e.target.closest('button[data-k]'); if (b) { PS.konu = b.dataset.k; PS.bAra = ''; sBanka(); } };
  let araT; const bAra = $('#bAra');
  bAra.oninput = () => { clearTimeout(araT); araT = setTimeout(() => { PS.bAra = bAra.value; const pos = bAra.selectionStart; sBanka(); const n = $('#bAra'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }, 250); };
  const temizle = () => { PS.bAra = ''; PS.bFiltreAcik = false; sBanka(); $('#bAra').focus(); };
  const bf = $('#bFiltre'); if (bf) bf.onclick = () => { PS.bFiltreAcik = !PS.bFiltreAcik; sBanka(); };
  P().querySelectorAll('.bfl input').forEach((c) => (c.onchange = () => { c.checked ? PS.bFiltre.add(c.dataset.k) : PS.bFiltre.delete(c.dataset.k); sBanka(); }));
  const bh = $('#bfHepsi'); if (bh) bh.onclick = () => { PS.bFiltre = new Set(konular.map(([k]) => k)); sBanka(); };
  const bn = $('#bfHic'); if (bn) bn.onclick = () => { PS.bFiltre = new Set(); sBanka(); };
  P().querySelector('.arasil[data-for=bAra]').onclick = temizle; const bs = $('#bAraSil'); if (bs) bs.onclick = temizle;
  $('#kEkle').onclick = async () => { const ad = await sor(pas ? 'Yeni tesbihin adı' : 'Yeni konunun adı', ''); if (!ad) return; try { const id = await Veri.rpc('konu_kaydet', { s: SIR, p_id: null, p_ad: konuAdiYap(ad) }); PS.konu = String(id); yenile('Konu eklendi'); } catch (e) { toast(e.message); } };
  ysBagla((temizle) => { const f = temizle ? null : ysAl(); sBanka(); ysVer(f); }, false, (v) => (PS.ysAcikS = v));
  const tg = $('#tGoster'); if (tg) tg.onclick = () => { if (!taslaklar.length) { toast('Onay bekleyen soru yok, hepsi onaylı'); return; } PS.bTaslak = !tMod; PS.bAra = ''; sBanka(); };
  const tk = $('#tKapat'); if (tk) tk.onclick = () => { PS.bTaslak = false; sBanka(); };
  const th = $('#tOnayHepsi'); if (th) th.onclick = async () => {
    if (!(await onay(`${taslaklar.length} taslak sorunun hepsi onaylansın mı? Onaylanan sorular yarışmalarda kullanılabilir. Okumadığın soru varsa önce tek tek kontrol etmen iyi olur.`, 'Hepsini onayla'))) return;
    let n = 0; for (const q of taslaklar) { try { await Veri.rpc('soru_kaydet', { s: SIR, p: { id: q.id, konu_id: +q.s, metin: q.t, dogru: q.o[0], yanlislar: q.o.slice(1), aciklama: q.why, kaynak_id: q.kid || '', kaynak_yeri: q.kyer || '', durum: 'onayli' } }); n++; } catch (e) {} }
    PS.bTaslak = false; await bankaYukle(); toast(`${n} soru onaylandı`); sBanka(); };
  if (!PS.konu && !coklu) return;
  if ($('#kDuz')) $('#kDuz').onclick = async () => { const ad = await sor('Konunun yeni adı', Tesbih.adi(BANK.sets[PS.konu])); if (!ad) return; try { await Veri.rpc('konu_kaydet', { s: SIR, p_id: +PS.konu, p_ad: konuAdiYap(ad) }); yenile('Konu adı güncellendi'); } catch (e) { toast(e.message); } };
  const bekYap = async (tur, id, bekle, msg, odak) => { try { await beklet(tur, [id], bekle); toast(msg); sBanka(); const e = P().querySelector(odak); if (e) e.focus(); } catch (e) { toast('Kaydedilemedi: ' + e.message); } };
  if ($('#kBek')) $('#kBek').onclick = () => { const b = !bekKonu(PS.konu); bekYap('konu', PS.konu, b, b ? '💤 Konu beklemeye alındı' : '✓ Konu beklemeden çıktı', '#kBek'); };
  P().querySelectorAll('.s-bek').forEach((e) => (e.onclick = () => { const b = !BANK.q.find((x) => String(x.id) === e.dataset.id).bek; bekYap('soru', e.dataset.id, b, b ? '💤 Soru beklemeye alındı' : '✓ Soru beklemeden çıktı', `.s-bek[data-id="${e.dataset.id}"]`); }));
  if ($('#kSil')) $('#kSil').onclick = async () => { if (!(await onay(`"${Tesbih.adi(BANK.sets[PS.konu])}" konusu ve içindeki ${qs.length} soru silinsin mi? Geçmiş sonuçlar silinmez.`, 'Sil'))) return; try { await Veri.rpc('konu_sil', { s: SIR, p_id: +PS.konu }); PS.konu = null; yenile('Konu silindi'); } catch (e) { toast(e.message); } };
  if ($('#szor')) $('#szor').onchange = (e) => { PS.siraZor = e.target.checked; sBanka(); };
  if ($('#szor') && !$('#syeni')) { $('#szor').parentElement.insertAdjacentHTML('afterend', `<label class="btn2 kzor ${PS.siraYeni ? 'on' : ''}" title="Şimdiye kadar hiç sorulmamış soruları gösterir${pas ? '' : ' ve yarışmaya seçer'}"><input type="checkbox" id="syeni" ${PS.siraYeni ? 'checked' : ''}> Hiç sorulmayanlar</label>`); if (PS.siraYeni && !P().querySelector('.slist .sk')) P().querySelector('.slist').innerHTML = '<div class="pkart bos">Bu konuda hiç sorulmamış soru kalmadı, hepsi en az bir kez soruldu.</div>'; $('#syeni').onchange = (e) => { const ac = e.target.checked; PS.siraYeni = ac; PS.siraYeniKonu = PS.konu; if (pas) return sBanka(); const l = BANK.q.filter((q) => q.s === PS.konu && !q.taslak && !q.bek && !soruIst(q)); l.forEach((q) => (ac ? PS.secili.add(q.id) : PS.secili.delete(q.id))); sBanka(); toast(ac ? (l.length ? `Hiç sorulmamış ${l.length} soru seçildi` : 'Bu konuda hiç sorulmamış soru yok') : 'Hiç sorulmayanların seçimi kaldırıldı'); }; }
  if ($('#sEkle')) $('#sEkle').onclick = () => sBanka('yeni');
  P().querySelectorAll('.sk input').forEach((c) => (c.onchange = () => { const id = isNaN(c.dataset.id) ? c.dataset.id : +c.dataset.id; c.checked ? PS.secili.add(id) : PS.secili.delete(id); }));
  P().querySelectorAll('.s-onay').forEach((b) => (b.onclick = async () => { const q = BANK.q.find((x) => String(x.id) === b.dataset.id); try { await Veri.rpc('soru_kaydet', { s: SIR, p: { id: q.id, konu_id: +q.s, metin: q.t, dogru: q.o[0], yanlislar: q.o.slice(1), aciklama: q.why, kaynak_id: q.kid || '', kaynak_yeri: q.kyer, durum: 'onayli' } }); if (!pas) PS.secili.add(q.id); yenile('Soru onaylandı, artık yarışmaya girebilir'); } catch (e) { toast(e.message); } }));
  P().querySelectorAll('.s-duz').forEach((b) => (b.onclick = () => sBanka(isNaN(b.dataset.id) ? b.dataset.id : +b.dataset.id)));
  P().querySelectorAll('.s-sil').forEach((b) => (b.onclick = async () => { const q = BANK.q.find((x) => String(x.id) === b.dataset.id); if (!(await onay(`Bu soru silinsin mi?\n"${q.t}"`, 'Sil'))) return; try { await Veri.rpc('soru_sil', { s: SIR, p_id: +b.dataset.id }); PS.secili.delete(q.id); yenile('Soru silindi'); } catch (e) { toast(e.message); } }));
  const f = P().querySelector('.sform');
  if (f) {
    f.scrollIntoView({ block: 'center' }); f.querySelector('.f-metin').focus();
    f.querySelector('.f-vaz').onclick = () => sBanka();
    f.querySelector('.f-kay').onclick = async () => {
      const p = { id: f.dataset.id || '', konu_id: +f.querySelector('.f-konu').value, metin: f.querySelector('.f-metin').value, dogru: f.querySelector('.f-dogru').value, yanlislar: [...f.querySelectorAll('.f-yan')].map((x) => x.value).filter((x) => x.trim()), aciklama: f.querySelector('.f-aciklama').value, kaynak_id: f.querySelector('.f-kaynak').value, kaynak_yeri: f.querySelector('.f-kyer').value };
      if (!p.metin.trim() || !p.dogru.trim() || (!p.yanlislar.length && !pas)) return toast(pas ? 'Soru ve cevap gerekli' : 'Soru, doğru cevap ve en az bir yanlış şık gerekli');
      try { const id = await Veri.rpc('soru_kaydet', { s: SIR, p }); if (!p.id && !pas) PS.secili.add(id); PS.konu = String(p.konu_id); yenile(p.id ? 'Soru güncellendi' : 'Soru eklendi'); } catch (e) { toast(e.message); }
    };
  }
}
/* Geri bildirim: nerede zorlanıyoruz, ne yapalım. İki bölüm: Bilgi Yarışması ve Pasaparola (konu adı 📿 ile başlayan kayıtlar) */
function sGeri() {
  const g = PS.gecmis, pas = PS.gTur === 'pas', y = g.yarismalar || [], pasMi = (r) => (r.konular || []).some(Tesbih.mu), say = (t) => `${y.filter((r) => pasMi(r) === t).length} yarışma`;
  P().innerHTML = `<h2>Geri bildirim</h2>${ikiTur(pas ? 'pas' : 'bilgi', { bilgi: say(false), pas: say(true) }, 'Geri bildirim bölümü', 'bnk')}${pas ? gPas(g, y.filter(pasMi)) : gBilgi(g, y.filter((r) => !pasMi(r)))}`;
  P().querySelector('.turS').onclick = (e) => { const b = e.target.closest('button'); if (!b || (b.dataset.t === 'pas') === pas) return; PS.gTur = b.dataset.t; sGeri(); P().querySelector('.turS [aria-pressed=true]').focus(); };
  ipucuBagla(P()); const t = $('#tekrarAc'), h = P().querySelector('.gHarf'), b = $('#gTum');
  if (t) t.onclick = () => { const ids = gZor(g).slice(0, 10).map(gBul).filter((q) => q && !bekler(q)).map((q) => q.id); PS.secili = new Set(ids); PS.tur = 'bilgi'; panel('baslat'); setTimeout(() => { $('#adet').value = ids.length; $('#kar').checked = false; }, 50); };
  if (h) h.onclick = (e) => { const x = e.target.closest('button'); if (!x) return; PS.gHarf = x.dataset.h; sGeri(); P().querySelector(`.gHarf [data-h="${PS.gHarf}"]`).focus(); };
  if (b) b.onclick = () => { PS.gTum = !PS.gTum; sGeri(); $('#gTum').focus(); };
}
const gBul = (s) => BANK.q.find((q) => q.t === s.soru && (BANK.sets[q.s] || '') === s.konu);
const gZor = (g) => (g.sorular || []).filter((s) => s.kez >= 2 && !Tesbih.mu(s.konu));
const yuzde = (a, b) => (b ? Math.round((100 * a) / b) : 0);
/* üzerine gelince ya da odaklanınca çıkan kutu: data-ip satırları "\n" ile ayrılır */
function ipucuBagla(kok) {
  let k = null; const kapat = () => { if (k) k.remove(); k = null; };
  const ac = (e) => { const h = e.target.closest('[data-ip]'); if (!h || !kok.contains(h)) return kapat(); if (!k) { k = document.createElement('div'); k.className = 'gIp'; k.setAttribute('aria-hidden', 'true'); (kok.closest('.Y') || document.body).append(k); }
    const [b, ...l] = h.dataset.ip.split('\n'), ba = document.createElement('b'); ba.textContent = b; k.textContent = ''; k.append(ba, ...l.map((x) => { const s = document.createElement('span'); s.textContent = x; return s; }));
    const r = h.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top; k.style.left = Math.max(8, Math.min(innerWidth - k.offsetWidth - 8, x + 14)) + 'px'; k.style.top = Math.max(8, y - k.offsetHeight - 12) + 'px'; };
  kok.onpointermove = ac; kok.onpointerleave = kapat; kok.onfocusin = ac; kok.onfocusout = kapat; kok.addEventListener('scroll', kapat, { passive: true });
}
/* pasta: dilimler konunun doğru cevap payı. Altıdan çok konuda en büyük beşi kalır, gerisi "Diğer" olur; komşu renkler renk körlüğünde de ayrılacak sırada */
const DILIM = [['#257DE0', '#FFFFFF'], ['#F47230', '#12302F'], ['#00B894', '#12302F'], ['#F2A600', '#12302F'], ['#EE7FAC', '#12302F'], ['#008A17', '#FFFFFF']], DIGER = ['#B9C6C7', '#12302F'];
function pasta(l) { // l: [{ad, n}] büyükten küçüğe, n > 0
  const top = l.reduce((a, x) => a + x.n, 0), R = 118, C = 125; let a = -Math.PI / 2;
  const nk = (t, r) => `${(C + r * Math.cos(t)).toFixed(1)} ${(C + r * Math.sin(t)).toFixed(1)}`;
  return `<svg class="pasta" viewBox="0 0 250 250" role="img" aria-label="${esc('Doğru cevapların konulara dağılımı: ' + l.map((x) => `${x.ad} yüzde ${yuzde(x.n, top)}`).join(', '))}">${l.map((x) => {
    const b = a, pay = x.n / top; a += pay * 2 * Math.PI; const o = (a + b) / 2, yol = pay > 0.999 ? `<circle cx="${C}" cy="${C}" r="${R}" fill="${x.renk[0]}"/>` : `<path d="M${C} ${C}L${nk(b, R)}A${R} ${R} 0 ${pay > 0.5 ? 1 : 0} 1 ${nk(a, R)}Z" fill="${x.renk[0]}"/>`;
    return `<g data-ip="${esc(`${x.ad}\n${x.n} doğru cevap\nBütün doğru cevaplar içindeki payı %${yuzde(x.n, top)}`)}">${yol}${pay >= 0.07 ? `<text x="${nk(o, pay > 0.999 ? 0 : R * 0.66).split(' ')[0]}" y="${nk(o, pay > 0.999 ? 0 : R * 0.66).split(' ')[1]}" fill="${x.renk[1]}">%${yuzde(x.n, top)}</text>` : ''}</g>`; }).join('')}</svg>`;
}
function gBilgi(g, yar) {
  const kon = (g.konular || []).filter((k) => !Tesbih.mu(k.konu)).map((k) => ({ ...k, bilen: k.bilen ?? Math.round((k.kez * k.oran) / 100) })).sort((a, b) => b.oran - a.oran || b.kez - a.kez), sor = gZor(g), og = (g.ogrenciler || []).filter((o) => o.toplam);
  if (!yar.length) return '<div class="pkart bos">Henüz kaydedilmiş yarışma yok. İlk yarışmadan sonra bu sayfa dolacak: hangi konuda zorlanıldığı, en az bilinen sorular ve öğrenci bazında gelişim.</div>';
  const kez = kon.reduce((a, k) => a + k.kez, 0), genel = kez ? yuzde(kon.reduce((a, k) => a + k.bilen, 0), kez) : null, zor = kon[kon.length - 1];
  const oneri = (o) => (o < 50 ? 'Konuyu yeniden anlatın, sonra kısa tekrar yarışması yapın' : o < 75 ? 'Kısa bir tekrar ve 5 soruluk pekiştirme yeterli' : 'Konu oturmuş; ara ara hatırlatma sorusu sorun');
  const pay = kon.filter((k) => k.bilen).sort((a, b) => b.bilen - a.bilen), tek = pay.length > 6 ? pay.slice(0, 5) : pay, dil = tek.map((k, i) => ({ ad: k.konu, n: k.bilen, renk: DILIM[i] })), diger = pay.slice(tek.length);
  if (diger.length) dil.push({ ad: `Diğer (${diger.length} konu)`, n: diger.reduce((a, k) => a + k.bilen, 0), renk: DIGER });
  const renk = (k) => (dil.find((x) => x.ad === k.konu) || { renk: DIGER }).renk[0];
  return `<div class="kpi"><div><b>${yar.length}</b>yarışma</div><div><b>${genel != null ? '%' + genel : '·'}</b>sınıf doğru oranı</div><div><b>${zor ? esc(zor.konu) : '·'}</b>en çok zorlanılan konu</div><div><b>${og.length}</b>öğrenci kaydı</div></div>
  <div class="pkart"><h3>Konuların bilinme oranı</h3><div class="gKon">${dil.length ? `<figure>${pasta(dil)}<figcaption>Dilimler: doğru cevapların ne kadarı bu konudan geldi${diger.length ? '. Gri dilim, kalan konuların toplamı' : ''}</figcaption></figure>` : ''}
    <div class="gList">${kon.map((k) => `<div class="kbar" data-ip="${esc(`${k.konu}\n${k.kez} cevabın ${k.bilen} tanesi doğru\nBilinme oranı %${k.oran}`)}"><span class="bn"><i class="gRenk" style="background:${renk(k)}"></i>${esc(k.konu)}</span><span class="bt"><i style="width:${k.oran}%;background:#0E6B75"></i></span><b>%${k.oran}</b><span class="bo">${oneri(k.oran)}</span></div>`).join('')}</div></div></div>
  <div class="pkart"><h3>En az bilinen sorular <small>(en az 2 kez sorulmuş)</small></h3>
    ${sor.slice(0, 10).map((s) => { const q = gBul(s); return `<div class="zs"><div class="zo" style="background:${oranRenk(s.oran)}">%${s.oran}</div><div><div class="st">${esc(s.soru)}</div><div class="ip">${esc(s.konu)}, ${s.bilen} / ${s.kez} bildi</div>${q ? `<div class="sa">✓ ${esc(q.o[0])}</div>${q.why ? `<div class="sy">💡 ${esc(q.why)}</div>` : ''}` : ''}</div></div>`; }).join('') || '<p class="ip">Yeterli veri yok.</p>'}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn ana" id="tekrarAc">🎯 Bu sorularla tekrar yarışması hazırla</button></div></div>
  <div class="pkart"><h3>Öğrenciler <small>(iki türün toplamı)</small></h3><div class="scroll"><table class="otab"><thead><tr><th>Ad</th><th>Yarışma</th><th>Doğru</th><th>Gidişat</th><th>Zorlandığı konu</th></tr></thead><tbody>
    ${og.map((o) => { const zk = Object.entries(o.konular || {}).sort((a, b) => a[1] - b[1])[0]; const oo = Math.round((100 * o.dogru) / o.toplam);
      return `<tr><td>${esc(o.ad)}</td><td>${o.yarisma}</td><td style="color:${oranRenk(oo)};font-weight:800">%${oo}</td><td>${spark(o.son || [])}</td><td>${zk && zk[1] < 75 ? `${esc(zk[0])} <span style="color:${oranRenk(zk[1])}">%${zk[1]}</span>` : '·'}</td></tr>`; }).join('')}
  </tbody></table></div></div>`;
}
/* Pasaparola: sorular doğru cevap sayısına göre, altında harf harf yazılan yanlış cevaplar. Aynı soru başka adlı konuda da sorulmuş olabilir, soru metnine göre toplanır */
function gPas(g, yar) {
  if (!yar.length) return '<div class="pkart bos">Henüz kaydedilmiş Pasaparola yok. İlk oyundan sonra burada en çok bilinen sorular ve yazılan yanlış cevaplar birikecek.</div>';
  const bank = new Map(BANK.q.filter((q) => Tesbih.mu(BANK.sets[q.s])).map((q) => [q.t, q])), m = new Map();
  const al = (soru) => { if (!m.has(soru)) { const q = bank.get(soru); m.set(soru, { soru, cevap: q ? Tesbih.cevaplar(q.o[0])[0] : '', h: q ? Tesbih.harf(q.o[0]) : '?', kez: 0, bilen: 0, yan: new Map(), yn: 0 }); } return m.get(soru); };
  (g.sorular || []).filter((s) => Tesbih.mu(s.konu)).forEach((s) => { const x = al(s.soru); x.kez += s.kez; x.bilen += s.bilen; });
  (g.yanlislar || []).forEach((y) => { const x = al(y.soru), k = norm(y.yazilan).replace(/[^a-z0-9]+/g, ' ').trim() || y.yazilan, z = x.yan.get(k) || { ad: y.yazilan, cok: 0, kez: 0, kim: new Set(), son: '' };
    if (y.kez > z.cok) { z.ad = y.yazilan; z.cok = y.kez; } z.kez += y.kez; (y.kisiler || []).forEach((a) => z.kim.add(a)); if (String(y.son) > z.son) z.son = String(y.son); x.yan.set(k, z); x.yn += y.kez; });
  const l = [...m.values()].filter((x) => x.kez).sort((a, b) => b.bilen - a.bilen || b.bilen / b.kez - a.bilen / a.kez || Tesbih.HARF.indexOf(a.h) - Tesbih.HARF.indexOf(b.h)), enCok = Math.max(1, ...l.map((x) => x.bilen)), kez = l.reduce((a, x) => a + x.kez, 0), bilen = l.reduce((a, x) => a + x.bilen, 0);
  const goster = PS.gTum ? l : l.slice(0, 12), yl = [...m.values()].filter((x) => x.yn), harfler = [...new Set(yl.map((x) => x.h))].sort((a, b) => Tesbih.HARF.indexOf(a) - Tesbih.HARF.indexOf(b) || (a === '?' ? 1 : -1)); if (!harfler.includes(PS.gHarf)) PS.gHarf = '';
  const tarih = (t) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }), harfAd = (h) => (h === '?' ? 'Bankada olmayan' : h);
  const kart = (x) => { const bos = x.kez - x.bilen - x.yn; return `<div class="gyS"><div class="st">${esc(x.soru)}</div>${x.cevap ? `<div class="sa">✓ ${esc(x.cevap)}</div>` : ''}<div class="ip">${x.bilen} / ${x.kez} bildi${bos > 0 ? `, ${bos} kez boş kaldı` : ''}</div>
      <ul>${[...x.yan.values()].sort((a, b) => b.kez - a.kez).map((z) => `<li><b>${esc(z.ad)}</b><span class="gKez">${z.kez} kez</span><small>${esc([...z.kim].join(', '))}${z.son ? `, ${z.kez > 1 ? 'son ' : ''}${tarih(z.son)}` : ''}</small></li>`).join('')}</ul></div>`; };
  return `<div class="kpi"><div><b>${yar.length}</b>yarışma</div><div><b>%${yuzde(bilen, kez)}</b>doğru oranı</div><div><b>${l.length}</b>sorulan soru</div><div><b>${yl.reduce((a, x) => a + x.yn, 0)}</b>yazılan yanlış cevap</div></div>
  <div class="pkart"><h3>En çok bilinen sorular <small>(doğru cevap sayısı, çoktan aza)</small></h3>
    <div class="gCub" role="list">${goster.map((x) => `<div class="gS" role="listitem" tabindex="0" data-ip="${esc(`${x.cevap || x.h}\n${x.soru}\n${x.kez} cevabın ${x.bilen} tanesi doğru, %${yuzde(x.bilen, x.kez)}`)}"><i class="tsH">${esc(x.h)}</i><div class="gA"><b>${esc(x.cevap || 'Bankada yok')}</b><span>${esc(x.soru)}</span></div><div class="gB"><i style="width:calc((100% - 46px) * ${(x.bilen / enCok).toFixed(4)})"></i><b>${x.bilen}</b></div><span class="gO">%${yuzde(x.bilen, x.kez)}</span></div>`).join('')}</div>
    ${l.length > 12 ? `<div><button class="btn2" id="gTum" aria-expanded="${!!PS.gTum}">${PS.gTum ? 'İlk 12 soruyu göster' : `Hepsini göster (${l.length} soru)`}</button></div>` : ''}</div>
  <div class="pkart"><h3>Harflere göre yanlış cevaplar</h3>${yl.length ? `<div class="gHarf" role="group" aria-label="Harf seç"><button type="button" data-h="" aria-pressed="${!PS.gHarf}">Tümü</button>${harfler.map((h) => `<button type="button" data-h="${esc(h)}" aria-pressed="${PS.gHarf === h}" ${h === '?' ? 'aria-label="Bankada olmayan sorular"' : ''}>${esc(h)}</button>`).join('')}</div>
    ${harfler.filter((h) => !PS.gHarf || h === PS.gHarf).map((h) => `<section class="gHk"><h4><i class="tsH">${esc(h)}</i>${h === '?' ? harfAd(h) + ' sorular' : ''}</h4><div>${yl.filter((x) => x.h === h).sort((a, b) => b.yn - a.yn).map(kart).join('')}</div></section>`).join('')}` : '<p class="ip">Henüz yazılmış yanlış cevap yok.</p>'}</div>`;
}
function sor(baslik, deger) {
  return new Promise((coz) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:90;background:rgba(10,40,44,.6);display:grid;place-items:center;padding:16px';
    d.innerHTML = `<form style="background:var(--bz);color:#12302F;border-radius:22px;padding:22px;max-width:460px;width:100%;font:700 17px Nunito,system-ui;display:flex;flex-direction:column;gap:12px"><label>${esc(baslik)}</label><input value="${esc(deger || '')}" style="font:700 18px Nunito,system-ui;border:3px solid #D4E7E8;border-radius:12px;padding:10px"><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" data-v="0" style="font:800 16px Nunito;border:0;border-radius:12px;padding:10px 16px;background:#E6F1F2;cursor:pointer">Vazgeç</button><button type="submit" style="font:800 16px Nunito;border:0;border-radius:12px;padding:10px 18px;background:#0E6B75;color:var(--bz);cursor:pointer">Kaydet</button></div></form>`;
    const i = d.querySelector('input'); d.querySelector('form').onsubmit = (e) => { e.preventDefault(); d.remove(); coz(i.value.trim()); };
    d.querySelector('[data-v="0"]').onclick = () => { d.remove(); coz(''); };
    document.body.appendChild(d); i.focus(); i.select();
  });
}
function spark(l) {
  if (!l.length) return '·'; const w = 90, h = 26, n = l.length;
  const pts = l.map((v, i) => `${n === 1 ? w / 2 : (i * (w - 6)) / (n - 1) + 3},${h - 3 - ((v ?? 0) / 100) * (h - 6)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="Son yarışmalardaki doğru oranı"><polyline points="${pts}" fill="none" stroke="#117884" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${l.map((v, i) => i === n - 1 ? `<circle cx="${pts.split(' ')[i].split(',')[0]}" cy="${pts.split(' ')[i].split(',')[1]}" r="3.5" fill="${oranRenk(v)}"/>` : '').join('')}</svg>`;
}

/* Geçmiş yarışmalar. Sil: 1. satırın altında onay kutusu, 2. son onay penceresi */
function sGecmis() {
  const y = PS.gecmis.yarismalar || [], sil = yon();
  P().innerHTML = `<h2>Geçmiş yarışmalar</h2>${y.length ? `<div class="pkart"><div class="scroll"><table class="otab"><thead><tr><th>Tarih</th><th>Konular</th><th>Soru</th><th>Katılımcı</th><th>Sınıf doğru</th><th>Birinci</th>${sil ? '<th class="gSil"><span class="gzl">Sil</span></th>' : ''}</tr></thead><tbody>
    ${y.map((r) => `<tr><td>${new Date(r.tarih).toLocaleString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td class="gKn">${(r.konular || []).map(esc).join(', ')}</td><td>${r.soru_sayisi}</td><td>${r.katilimci}</td><td style="color:${oranRenk(r.oran)};font-weight:800">${r.oran != null ? '%' + r.oran : '·'}</td><td>${esc(r.kazanan || '·')}</td>${sil ? `<td class="gSil"><button type="button" class="btn2 usil" data-id="${r.id}" aria-label="${gunSaat(r.tarih)} yarışmasını sil">🗑 Sil</button></td>` : ''}</tr>`).join('')}
  </tbody></table></div></div>` : '<div class="pkart bos">Henüz yarışma kaydı yok.</div>'}`;
  P().querySelectorAll('.gSil .usil').forEach((b) => (b.onclick = () => gecmisSil(b, y.find((r) => r.id === +b.dataset.id))));
}
function gecmisSil(b, r) {
  const tr = b.closest('tr'), acik = tr.nextElementSibling && tr.nextElementSibling.matches('.silTr'), eski = P().querySelector('.silTr'); if (eski) eski.remove(); if (acik) return;
  tr.insertAdjacentHTML('afterend', `<tr class="silTr"><td colspan="7"><div class="silF" role="alertdialog"><span>🗑 <b>${gunSaat(r.tarih)}</b> yarışması silinsin mi?<small>${esc((r.konular || []).join(', '))}</small><small id="silK">${r.katilimci} katılımcı</small></span><button class="btn sil" type="button" id="silE">Evet, sil</button><button class="btn2" type="button" id="silV">Vazgeç</button></div></td></tr>`);
  const f = tr.nextElementSibling; f.querySelector('.silF').style.width = tr.closest('.scroll').clientWidth + 'px';
  $('#silV').onclick = () => { f.remove(); b.focus(); }; $('#silV').focus();
  Veri.rpc('kayit_listesi', { s: SIR }).then((v) => { const l = v.sonuclar.filter((x) => x.y === r.id).map((x) => x.ad), k = f.querySelector('#silK'); if (l.length && f.isConnected) k.textContent = 'Katılanlar: ' + l.slice(0, 12).join(', ') + (l.length > 12 ? ` ve ${l.length - 12} kişi daha` : ''); }).catch(() => {}); // deneme yarışması isimlerinden tanınır
  $('#silE').onclick = async () => {
    if (!(await onay(`Son onay: ${gunSaat(r.tarih)} yarışması (${r.katilimci} katılımcı) kalıcı olarak silinecek. Puanları lider tablosundan, cevapları geri bildirim grafiklerinden düşer. Hesaplar ve öbür yarışmalar yerinde kalır. Bu işlem geri alınamaz.`, 'Kalıcı olarak sil'))) { f.remove(); b.focus(); return; }
    try { await Veri.rpc('yarisma_sil', { s: SIR, p_id: r.id }); } catch (e) { return toast('Yarışma silinemedi: ' + e.message); }
    toast('Yarışma silindi'); await veriYukle(true); if (PS.sayfa === 'gecmis' && P() && !G) sGecmis();
  };
}

/* Kitaplar: öğrencilerin Kitaplarım ekranı (raf, fihrist, okuma, notlar) panelin içinde. Okuma kaydı yöneticinin cihazında durur */
let ktpNo = 0;
function sKitaplar() {
  const kutu = P(), burada = () => kutu.isConnected && PS.sayfa === 'kitaplar', kq = (x) => kutu.querySelector(x);
  const yerles = () => { const g = kq('.kPnl'); if (!g) return; const r = kutu.getBoundingClientRect(), w = kutu.clientWidth, dar = w < 756, m = dar ? 0 : w / 2 - 376; // yan oklar panelin kenarlarına göre
    g.classList.toggle('dar', dar); g.style.setProperty('--sol', r.left + m + 'px'); g.style.setProperty('--sag', document.documentElement.clientWidth - r.left - w + m + 'px'); };
  const ctx = {
    ust: () => '<h2 class="kPb">Kitaplar</h2>', bagla: () => { const b = kq('.kPb'); if (b && kq('.kRaf') === null) b.outerHTML = '<button type="button" class="lnk kPb" id="kRafa">‹ Kitaplar</button>'; const g = kq('#kRafa'); if (g) g.onclick = () => Kitaplarim.ac(ctx); },
    no: () => (burada() ? ktpNo : -1), kq, uyeOku: () => ({ kadi: '@yonetici' }), kutu: () => kutu,
    kartAc: (ic) => { if (!burada()) return -2; ktpNo++; kutu.innerHTML = `<div class="G H kPnl"><div class="kart" id="kart">${ic}</div></div>`; kutu.scrollTop = 0; yerles(); return ktpNo; },
    geri: (h) => { if (!burada()) return; kutu.innerHTML = `<h2>Kitaplar</h2><div class="pkart"><p class="ip">${esc(h || 'Kitaplar açılamadı')}</p><div><button type="button" class="btn2" id="kYen">Yeniden dene</button></div></div>`; $('#kYen').onclick = () => Kitaplarim.ac(ctx); }, oturumBitti: (h) => ctx.geri(h),
    veri: { liste: () => Veri.rpc('yonetici_kitaplar', { s: SIR }), kitap: (id) => Veri.rpc('yonetici_kitap', { s: SIR, p_id: id }) },
  };
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => (burada() ? yerles() : ro.disconnect())); ro.observe(kutu); }
  Kitaplarim.ac(ctx);
}

/* Dersler: yönetici hazırlar, öğrenciler Benim sayfam > Derslerim'de okur. duz: düzenlenen dersin id'si */
async function sDersler(duz) {
  let l; try { l = (await Veri.rpc('ders_listele', { s: SIR })) || []; } catch (e) { if (PS.sayfa === 'dersler') P().innerHTML = `<h2>Dersler</h2><div class="pkart"><p class="ip">Dersler açılamadı: ${esc(e.message)}</p></div>`; return; }
  if (PS.sayfa !== 'dersler') return;
  const d = l.find((x) => x.id === duz);
  P().innerHTML = `<h2>Dersler</h2>
  <form class="pkart" id="drF"><h3>${d ? '✏️ Dersi düzenle' : '＋ Yeni ders'}</h3>
    <label class="lbl" for="drB">Ders başlığı</label><input id="drB" maxlength="150" autocomplete="off" value="${d ? esc(d.baslik) : ''}" placeholder="ör. Abdestin farzları">
    <label class="lbl" for="drM">Ders metni (isteğe bağlı)</label><textarea id="drM" rows="7" placeholder="Dersi buraya yaz. Paragrafları boş satırla ayır. Bağlantı yapıştırırsan öğrenci ona basabilir.">${d ? esc(d.metin) : ''}</textarea>
    <label class="cb"><input type="checkbox" id="drG" ${!d || d.gorunur ? 'checked' : ''}> Öğrenciler görsün</label>
    <div class="upSat"><button class="btn ana" type="submit">${d ? 'Değişikliği kaydet' : 'Dersi ekle'}</button>${d ? '<button class="btn2" type="button" id="drV">Vazgeç</button>' : ''}</div></form>
  <div class="pkart"><h3>🎓 Eklenen dersler${l.length ? ` (${l.length})` : ''}</h3><p class="ip">Öğrenciler dersleri bu sırayla, Benim sayfam içindeki Derslerim bölümünde görür.</p>
    ${l.map((x, i) => `<div class="drR" data-id="${x.id}"><span class="drN">${i + 1}</span><span class="drA"><b>${esc(x.baslik)}</b><small>${x.gorunur ? '' : '<em>Gizli</em> '}${x.metin.trim() ? esc(x.metin.replace(/\s+/g, ' ').trim().slice(0, 90)) : 'Metin eklenmedi'}</small></span>
      <span class="drD"><button type="button" class="btn2" data-i="yuk" aria-label="${esc(x.baslik)} yukarı taşı" ${i ? '' : 'disabled'}>↑</button><button type="button" class="btn2" data-i="as" aria-label="${esc(x.baslik)} aşağı taşı" ${i < l.length - 1 ? '' : 'disabled'}>↓</button><button type="button" class="btn2" data-i="duz">Düzenle</button><button type="button" class="btn2 usil" data-i="sil">Sil</button></span></div>`).join('') || '<p class="ip">Henüz ders yok. İlk dersi yukarıdan ekle.</p>'}</div>`;
  $('#drF').onsubmit = async (e) => {
    e.preventDefault(); const p = { baslik: $('#drB').value.trim(), metin: $('#drM').value.trim(), gorunur: $('#drG').checked }; if (d) p.id = d.id;
    if (!p.baslik) { toast('Ders başlığını yaz'); return $('#drB').focus(); }
    const b = e.target.querySelector('[type=submit]'); b.disabled = true;
    try { await Veri.rpc('ders_kaydet', { s: SIR, p }); } catch (er) { b.disabled = false; return toast('Ders kaydedilemedi: ' + er.message); }
    toast(d ? 'Ders güncellendi' : 'Ders eklendi'); if (PS.sayfa === 'dersler') sDersler();
  };
  if (d) { $('#drV').onclick = () => sDersler(); $('#drF').scrollIntoView({ block: 'start' }); $('#drB').focus({ preventScroll: true }); }
  const yazili = () => [$('#drB'), $('#drM')].some((x) => x.value !== x.defaultValue);
  P().querySelectorAll('.drD button').forEach((b) => (b.onclick = async () => {
    const id = +b.closest('.drR').dataset.id, i = l.findIndex((x) => x.id === id), is = b.dataset.i;
    if (yazili() && !(await onay('Yukarıdaki formda kaydedilmemiş yazı var. Devam edersen silinir.', 'Devam et'))) return;
    if (is === 'duz') return sDersler(id);
    if (is === 'sil' && !(await onay(`"${l[i].baslik}" dersi silinsin mi? Bu işlem geri alınamaz.`, 'Dersi sil'))) return;
    try {
      if (is === 'sil') await Veri.rpc('ders_sil', { s: SIR, p_id: id });
      else { const s = l.map((x) => x.id), j = is === 'yuk' ? i - 1 : i + 1; [s[i], s[j]] = [s[j], s[i]]; await Veri.rpc('ders_sirala', { s: SIR, p_idler: s }); }
    } catch (er) { return toast('Yapılamadı: ' + er.message); }
    if (is === 'sil') toast('Ders silindi'); if (PS.sayfa === 'dersler') sDersler();
  }));
}

/* Arşiv: soruların üretildiği kaynaklar */
const TURLER = ['Kitap', 'Site', 'Makale', 'Sohbet', 'Yazı', 'Diğer'];
async function dosyaOku(f) {
  const ad = f.name.toLowerCase();
  if (ad.endsWith('.epub')) {
    if (!window.JSZip) await new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    const z = await JSZip.loadAsync(f), adlar = Object.keys(z.files).filter((n) => /\.(x?html?)$/i.test(n) && !/toc|nav|titlepage/i.test(n)).sort();
    let metin = '';
    for (const n of adlar) { const h = await z.files[n].async('string'); const d = new DOMParser().parseFromString(h, 'text/html'); d.querySelectorAll('script,style').forEach((x) => x.remove()); d.querySelectorAll('p,h1,h2,h3,h4,div,br,li').forEach((x) => x.append('\n')); metin += d.body ? d.body.textContent : ''; metin += '\n'; }
    return metin.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  const t = await f.text();
  if (/\.html?$/.test(ad)) { const d = new DOMParser().parseFromString(t, 'text/html'); return (d.body ? d.body.innerText || d.body.textContent : t).trim(); }
  return t.trim();
}
async function sArsiv(acik, araIlk) {
  let l = []; try { l = await Veri.rpc('kaynak_listele', { s: SIR }); } catch (e) { toast('Arşiv yüklenemedi'); }
  if (acik) {
    let k = null; try { k = await Veri.rpc('kaynak_getir', { s: SIR, p_id: acik }); } catch (e) {}
    if (!k) return sArsiv();
    if (!k.metin && !k.eksik) try { // metni veritabanında değil sitede duran kitap (arsiv/kN.txt)
      const y = await Veri.rpc('yonetici_kitap', { s: SIR, p_id: acik }), r = y && y.dosya && await fetch(`${KOK}arsiv/${y.dosya}`); if (r && r.ok) k.metin = await r.text(); } catch (e) {}
    const qs = BANK.q.filter((q) => String(q.kid) === String(k.id));
    P().innerHTML = `<div class="bbas"><button class="btn2" id="geriA">‹ Arşiv</button><h2>${esc(k.baslik)}</h2><span class="ip">${esc(k.tur)}, ${(k.eksik ? k.uzunluk || 0 : (k.metin || '').length).toLocaleString('tr-TR')} karakter${k.eksik ? ' (metin yalnız GitHub sitesinde)' : ''}</span></div>
    ${k.aciklama ? `<div class="pkart"><p class="ip">${esc(k.aciklama)}</p></div>` : ''}
    <div class="kbtn2"><button class="btn2 kDuzA">✏️ Bilgileri düzenle</button><button class="btn2 kSilA">🗑 Arşivden kaldır</button></div>
    <details class="pkart ysd"><summary><h3>Bu kaynaktan üretilen sorular (${qs.length})</h3><span class="ysok" aria-hidden="true">▾</span></summary><div class="ysic">${qs.length ? qs.map((q) => `<div class="kq">${q.taslak ? '<span class="tbadge">Taslak</span>' : '✓'} ${esc(q.t)} <span class="ip">${esc(BANK.sets[q.s] || '')}${q.kyer ? ', ' + esc(q.kyer) : ''}</span></div>`).join('') : '<p class="ip">Henüz soru yok.</p>'}
      <p class="ip">Yeni soru için Claude'a şöyle yaz: <b>"Arşivdeki ${esc(k.baslik)} kaynağından 10 soru hazırla"</b>. Sorular yalnız bu kaynaktaki bilgilerle yazılır, Soru bankasına <b>taslak</b> olarak düşer; sen kontrol edip onaylarsın.</p></div></details>
    <div class="pkart kara"><div class="kara-ust">${araKutu('ara', araIlk || '', 'Kaynakta ara: kelime ya da ifade')}<span class="ip" id="araS"></span></div>
      <div class="kara-g"><div class="kliste" id="kliste" hidden></div>
        <div class="okuyucu"><div class="okb"><button class="btn2" id="oGeri">‹ Önceki sonuç</button><span id="oKonum"></span><button class="btn2" id="oIleri">Sonraki sonuç ›</button></div><div class="metin" id="metin"></div></div></div></div>
    <div class="kbtn2 kalt"><button class="btn2 kDuzA">✏️ Bilgileri düzenle</button><button class="btn2 kSilA">🗑 Arşivden kaldır</button></div>`;
    /* arama motoru: her geçiş bulunduğu cümle + önceki ve sonraki cümle ile listelenir; tıklanınca okuyucu o yere gider */
    const m = k.metin || '', ML = harfDuz(m), SAYFA = 100;
    const AY = new Set(['.', '!', '?', '…']); // tek satır sonu cümleyi bölmez, boş satır (paragraf) böler
    const sinir = (i) => AY.has(m[i]) || (m[i] === '\n' && (m[i + 1] === '\n' || m[i - 1] === '\n'));
    const cBas = (i) => { let j = Math.max(0, i); while (j > 0 && !sinir(j - 1)) j--; while (j < m.length && /\s/.test(m[j])) j++; return j; };
    const cSon = (i) => { let j = Math.max(0, i); while (j < m.length && !sinir(j)) j++; return Math.min(m.length, j + 1); };
    const duz = (t) => t.replace(/\s+/g, ' ').trim();
    const kisalt = (t, n, bas) => (t.length > n ? (bas ? '…' + t.slice(-n) : t.slice(0, n) + '…') : t);
    let q = '', bul = [], aktif = -1, gos = SAYFA;
    let posN = new Map();
    const isaretle = (t, ofs, okuyucu) => { if (!q) return esc(t); const T = harfDuz(t); let o = '', i = 0, p = T.indexOf(q);
      while (p >= 0) { const gercek = ofs + p; const n = okuyucu && posN.has(gercek) ? posN.get(gercek) : -1; o += esc(t.slice(i, p)) + `<mark${n >= 0 ? ` data-n="${n}"` : ''}>` + esc(t.slice(p, p + q.length)) + '</mark>'; i = p + q.length; p = T.indexOf(q, i); }
      return o + esc(t.slice(i)); };
    /* metin bölünmez: tamamı tek kutuda, kutu içinde kayar */
    const konum = () => { const bx = $('#metin'); if (!bx) return; if (bul.length && aktif >= 0) { $('#oKonum').textContent = `Sonuç ${aktif + 1} / ${bul.length}`; return; }
      const h = bx.scrollHeight - bx.clientHeight, y = h > 0 ? Math.round((100 * bx.scrollTop) / h) : 0; $('#oKonum').textContent = `Metnin %${y}'i`; };
    const ciz = () => { const bx = $('#metin'); bx.innerHTML = isaretle(m, 0, true); bx.scrollTop = 0;
      P().querySelector('.okb').classList.toggle('sonuclu', !!bul.length); konum(); };
    const oku = () => ciz();
    const git = (n) => { if (n < 0 || n >= bul.length) return; aktif = n; P().querySelectorAll('.kl').forEach((e) => e.classList.toggle('on', +e.dataset.n === n)); const e = P().querySelector(`.kl[data-n="${n}"]`), kl = $('#kliste'); if (e && kl) { const ky = e.offsetTop; if (ky < kl.scrollTop || ky + e.offsetHeight > kl.scrollTop + kl.clientHeight) kl.scrollTop = Math.max(0, ky - 8); }
      const bx = $('#metin'); bx.querySelectorAll('mark.cur').forEach((x) => x.classList.remove('cur')); const mk = bx.querySelector(`mark[data-n="${n}"]`);
      if (mk) { mk.classList.add('cur'); bx.scrollTop = Math.max(0, mk.offsetTop - bx.clientHeight / 2); } konum(); };
    const liste = () => {
      const el = $('#kliste');
      el.innerHTML = bul.slice(0, gos).map((b, n) => `<button class="kl ${n === aktif ? 'on' : ''}" data-n="${n}"><span class="kn">${n + 1}</span><span class="kc">${b.onc ? `<span class="ks">${esc(b.onc)} </span>` : ''}${isaretle(b.cum, b.cBas)}${b.sonra ? `<span class="ks"> ${esc(b.sonra)}</span>` : ''}${b.kez > 1 ? `<span class="kyak">+${b.kez - 1} yakın geçiş (sonraki 5 cümlede)</span>` : ''}</span></button>`).join('')
        + (bul.length > gos ? `<button class="btn2 kdaha" id="kDaha">${Math.min(SAYFA, bul.length - gos)} sonuç daha göster (${(bul.length - gos).toLocaleString('tr-TR')} kaldı)</button>` : '');
      el.querySelectorAll('.kl').forEach((b) => (b.onclick = () => git(+b.dataset.n)));
      const d = $('#kDaha'); if (d) d.onclick = () => { gos += SAYFA; liste(); };
    };
    const ara = (deger) => {
      q = harfDuz(deger.trim()); bul = []; aktif = -1; gos = SAYFA; posN = new Map();
      const x = P().querySelector('.arasil[data-for=ara]'); if (x) x.hidden = !deger;
      if (q.length < 2) { q = ''; $('#kliste').hidden = true; $('#araS').textContent = ''; P().querySelector('.kara-g').classList.remove('iki'); oku(0); return; }
      let p = ML.indexOf(q), sinirP = -1; // bir sonucu takip eden 5 cümledeki tekrarlar o sonuca sayılır, ayrı listelenmez
      while (p >= 0) {
        const cb = cBas(p), cs = cSon(p + q.length);
        if (p < sinirP) bul[bul.length - 1].kez++;
        else { let e = cs; for (let i = 0; i < 5 && e < m.length; i++) e = cSon(e + 1); sinirP = e; const ob = cb > 1 ? cBas(cb - 2) : cb; bul.push({ pos: p, cBas: cb, cum: kisalt(duz(m.slice(cb, cs)), 320), onc: cb > ob ? kisalt(duz(m.slice(ob, cb)), 140, true) : '', sonra: cs < m.length ? kisalt(duz(m.slice(cs, cSon(cs + 1))), 140) : '', kez: 1 }); }
        p = ML.indexOf(q, p + q.length);
      }
      const top = bul.reduce((t, b) => t + b.kez, 0);
      $('#araS').textContent = bul.length ? `${bul.length.toLocaleString('tr-TR')} sonuç, ${top.toLocaleString('tr-TR')} geçiş` : 'Bulunamadı';
      $('#kliste').hidden = !bul.length; P().querySelector('.kara-g').classList.toggle('iki', !!bul.length);
      posN = new Map(bul.map((b, n) => [b.pos, n])); ciz(); liste(); if (bul.length) git(0);
    };
    let aT; $('#ara').oninput = (e) => { clearTimeout(aT); aT = setTimeout(() => ara(e.target.value), 300); };
    P().querySelector('.arasil[data-for=ara]').onclick = () => { $('#ara').value = ''; ara(''); $('#ara').focus(); };
    $('#oGeri').onclick = () => { if (bul.length) git(aktif > 0 ? aktif - 1 : bul.length - 1); };
    $('#oIleri').onclick = () => { if (bul.length) git(aktif < bul.length - 1 ? aktif + 1 : 0); };
    /* iç kutular: tekerlek önce sayfayı kaydırır, kutu tam görünür olunca kutunun içi kayar; kutu ucuna gelince sayfa devam eder */
    const ps = P().closest('.psayfa') || P();
    const icKaydir = (el) => el && el.addEventListener('wheel', (e) => { let d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? ps.clientHeight : 1); if (!d) return;
      const pr = ps.getBoundingClientRect(), br = el.getBoundingClientRect();
      if (d > 0 && br.bottom > pr.bottom + 1 && ps.scrollTop + ps.clientHeight < ps.scrollHeight - 1) { e.preventDefault(); ps.scrollTop += Math.min(d, br.bottom - pr.bottom); }
      else if (d < 0 && br.top < pr.top - 1 && ps.scrollTop > 0) { e.preventDefault(); ps.scrollTop += Math.max(d, br.top - pr.top); } }, { passive: false });
    icKaydir($('#metin')); icKaydir($('#kliste'));
    let kT = 0; $('#metin').onscroll = () => { if (kT) return; kT = requestAnimationFrame(() => { kT = 0; konum(); }); };
    $('#metin').onclick = (e) => { const mk = e.target.closest('mark[data-n]'); if (mk) git(+mk.dataset.n); };
    ara(araIlk || '');
    $('#geriA').onclick = () => sArsiv();
    const kSil = async () => { if (!(await onay(`"${k.baslik}" arşivden kaldırılsın mı? Bu kaynaktan üretilmiş sorular silinmez.`, 'Kaldır'))) return; try { await Veri.rpc('kaynak_sil', { s: SIR, p_id: k.id }); toast('Kaldırıldı'); sArsiv(); } catch (e) { toast(e.message); } };
    P().querySelectorAll('.kSilA').forEach((b) => (b.onclick = kSil));
    P().querySelectorAll('.kDuzA').forEach((b) => (b.onclick = () => kaynakForm(k)));
    return;
  }
  /* tür kutuları: birkaçı birden seçilebilir; hiçbiri seçili değilse hepsi görünür */
  const turAd = (k) => k.tur || 'Diğer', turler = [...new Set(l.map(turAd))].sort((a, b) => (TURLER.indexOf(a) + 1 || 99) - (TURLER.indexOf(b) + 1 || 99)), secTur = (PS.aTur ||= new Set());
  secTur.forEach((t) => { if (!turler.includes(t)) secTur.delete(t); });
  const turKutu = (t, ad, n) => `<label class="cb"><input type="checkbox" data-t="${esc(t)}"> ${esc(ad)} <small>${n}</small></label>`;
  P().innerHTML = `<div class="bbas"><h2>Arşiv</h2><span class="ip">Soruların üretildiği kaynaklar. Sorular yalnız buradaki bilgilerden hazırlanır.</span></div>
  ${turler.length > 1 ? `<div class="aTur" role="group" aria-label="Türe göre göster">${turKutu('', 'Tümünü gör', l.length)}${turler.map((t) => turKutu(t, t, l.filter((k) => turAd(k) === t).length)).join('')}</div>` : ''}
  <div class="bara">${araKutu('aAra', PS.aAra, 'Arşivde ara: kitap adı ya da metnin içinde bir kelime')}</div>
  <div style="display:flex;justify-content:flex-end"><button class="btn ana" id="kEkleA">＋ Kaynak ekle</button></div>
  <div class="kaynaklar">${l.map((k) => `<button class="kyn" data-id="${k.id}" data-tur="${esc(turAd(k))}" data-ara="${esc(norm([k.baslik, k.tur, k.aciklama].join(' ')))}"><span class="kt">${esc(k.tur)}</span><b>${esc(k.baslik)}</b><span class="ip kac"${k.aciklama ? ` title="${esc(k.aciklama)}"` : ''}>${k.soru} soru${k.taslak ? ', ' + k.taslak + ' taslak' : ''}${k.aciklama ? ', ' + esc(k.aciklama) : ''}</span></button>`).join('') || '<div class="pkart bos">Arşiv boş. "＋ Kaynak ekle" ile kitap, sunum ya da ders notu ekleyebilirsin. EPUB, TXT ve HTML dosyası yüklenebilir ya da metin yapıştırılabilir.</div>'}</div>`;
  P().querySelector('.kaynaklar').insertAdjacentHTML('afterend', '<div id="aMetin"></div>');
  $('#kEkleA').onclick = () => kaynakForm(null);
  P().querySelectorAll('.kyn').forEach((b) => (b.onclick = () => sArsiv(+b.dataset.id, PS.aAra && PS.aAra.trim().length >= 3 ? PS.aAra.trim() : '')));
  let aT, sira = 0;
  const aSuz = () => {
    const ham = (PS.aAra || '').trim(), v = norm(ham); let n = 0;
    P().querySelectorAll('.kyn[data-ara]').forEach((e) => { const g = (!v || e.dataset.ara.includes(v)) && (!secTur.size || secTur.has(e.dataset.tur)); e.hidden = !g; if (g) n++; });
    const x = P().querySelector('.arasil[data-for=aAra]'); if (x) x.hidden = !ham;
    const hedef = $('#aMetin'); if (!hedef) return;
    if (ham.length < 3) { hedef.innerHTML = ham ? `<p class="ip aip">Başlıkta ${n} kaynak eşleşti. Metinlerin içinde aramak için en az 3 harf yaz.</p>` : ''; return; }
    hedef.innerHTML = `<p class="ip aip">Başlıkta ${n} kaynak eşleşti, metinlerde aranıyor...</p>`;
    const no = ++sira; clearTimeout(aT);
    aT = setTimeout(async () => {
      let r = []; try { r = (await Veri.rpc('kaynak_ara', { s: SIR, p_q: ham })) || []; } catch (e) { if (no === sira) hedef.innerHTML = '<p class="ip aip">Metin araması yapılamadı.</p>'; return; }
      if (no !== sira || !$('#aMetin')) return;
      if (secTur.size) r = r.filter((k) => secTur.has(turAd(k)));
      const top = r.reduce((t, k) => t + k.adet, 0);
      hedef.innerHTML = `<div class="pkart"><h3>📖 Metinlerin içinde: "${esc(ham)}"</h3><p class="ip">${r.length ? `${r.length} kaynakta ${top.toLocaleString('tr-TR')} yerde geçiyor. Kaynağa tıkla, metinde o kelime işaretli açılır.` : secTur.size ? 'Seçtiğin türlerdeki kaynakların metninde geçmiyor.' : 'Hiçbir kaynağın metninde geçmiyor.'}</p>
        ${r.map((k) => `<button class="asonuc" data-id="${k.id}"><span class="kt">${esc(k.tur || '')}</span><b>${esc(k.baslik)}</b><span class="adet">${k.adet.toLocaleString('tr-TR')} yerde</span>${(k.parcalar || []).map((p) => `<span class="parca">…${esc(p.on)}<mark>${esc(p.esl)}</mark>${esc(p.son)}…</span>`).join('')}</button>`).join('')}</div>`;
      hedef.querySelectorAll('.asonuc').forEach((b) => (b.onclick = () => sArsiv(+b.dataset.id, ham)));
    }, 400);
  };
  const turCiz = () => P().querySelectorAll('.aTur input').forEach((x) => (x.checked = x.dataset.t ? secTur.has(x.dataset.t) : !secTur.size));
  P().querySelectorAll('.aTur input').forEach((x) => (x.onchange = () => { const t = x.dataset.t; if (!t) secTur.clear(); else if (x.checked) secTur.add(t); else secTur.delete(t); turCiz(); aSuz(); }));
  turCiz();
  $('#aAra').oninput = (e) => { PS.aAra = e.target.value; aSuz(); };
  P().querySelector('.arasil[data-for=aAra]').onclick = () => { PS.aAra = ''; $('#aAra').value = ''; aSuz(); $('#aAra').focus(); };
  aSuz();
}
function kaynakForm(k) {
  P().innerHTML = `<div class="bbas"><button class="btn2" id="geriA">‹ Arşiv</button><h2>${k ? 'Kaynağı düzenle' : 'Kaynak ekle'}</h2><span class="sp"></span><button class="btn ana kayA">💾 Arşive kaydet</button></div>
  <div class="pkart"><div class="f2"><div><label class="lbl">Başlık</label><input id="kb" value="${esc(k ? k.baslik : '')}" placeholder="ör. Namaz Kitabı (Hakikat Kitabevi)"></div>
    <div><label class="lbl">Tür</label><select id="kt">${TURLER.concat(k && k.tur && !TURLER.includes(k.tur) ? [k.tur] : []).map((t) => `<option ${k && k.tur === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div></div>
    <label class="lbl">Açıklama (yazar, baskı, hangi bölümler)</label><input id="ka" value="${esc(k ? k.aciklama : '')}">
    <label class="lbl">Dosya yükle (EPUB, TXT, HTML) ya da metni aşağıya yapıştır</label><input type="file" id="kf" accept=".epub,.txt,.md,.html,.htm">
    <span class="ip" id="kfs"></span>
    <textarea id="km" rows="12" style="width:100%" placeholder="Kaynağın metni">${esc(k ? k.metin : '')}</textarea>
    <div class="fbtn"><button class="btn2" id="vazA">Vazgeç</button><button class="btn ana kayA">💾 Arşive kaydet</button></div></div>`;
  $('#geriA').onclick = $('#vazA').onclick = () => (k ? sArsiv(k.id) : sArsiv());
  $('#kf').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; $('#kfs').textContent = 'Okunuyor...';
    try { const t = await dosyaOku(f); $('#km').value = t; if (!$('#kb').value) $('#kb').value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); $('#kfs').textContent = t.length.toLocaleString('tr-TR') + ' karakter okundu'; } catch (er) { $('#kfs').textContent = 'Dosya okunamadı. Metni kopyalayıp yapıştırabilirsin.'; } };
  const kb = P().querySelectorAll('.kayA');
  const kayDurum = (on) => kb.forEach((b) => { b.disabled = on; b.textContent = on ? 'Kaydediliyor...' : '💾 Arşive kaydet'; });
  const kaydetA = async () => {
    const p = { id: k ? k.id : '', baslik: $('#kb').value, tur: $('#kt').value, aciklama: $('#ka').value, metin: $('#km').value };
    if (!p.baslik.trim()) return toast('Başlık gerekli'); if (!p.metin.trim()) return toast('Metin boş');
    kayDurum(true);
    try { const id = await Veri.rpc('kaynak_kaydet', { s: SIR, p }); await bankaYukle(); toast('Arşive kaydedildi'); sArsiv(id); } catch (e) { toast('Kaydedilemedi: ' + e.message); kayDurum(false); }
  };
  kb.forEach((b) => (b.onclick = kaydetA));
}

/* Sınıf listesi: tek tek ekle ve çıkar, toplu yapıştır */
function sSinif(donen) {
  SFR = null; if (PS.uye) return sUye(PS.uye); if (PS.sTur === 'birlestir') return sBirlestir();
  const l = PS.liste || [];
  P().innerHTML = `<h2>Sınıf listesi</h2>${sinifSekme()}
  <div class="pkart"><p class="ip">Yarışmaya girerken her öğrenci adını bu listeden seçer, büyük ekranda yalnız rumuzu görünür. Listeden çıkarılan öğrencinin geçmiş sonuçları silinmez.</p>
    <form class="ekle" id="ekleF"><input id="yeniAd" placeholder="Öğrenci adı" maxlength="40" autocomplete="off"><button class="btn ana" type="submit">＋ Ekle</button></form>
    <div class="ogl">${l.map((o) => `<div class="ogs"><span>${esc(o.ad)}</span><button class="btn2 ocik" data-ad="${esc(o.ad)}" aria-label="${esc(o.ad)} listeden çıkar">✕ Çıkar</button></div>`).join('') || '<p class="ip">Liste boş.</p>'}</div>
    <div class="ip">${l.length} kişi</div>
    <details><summary class="lbl" style="cursor:pointer">Toplu ekle (her satıra bir ad)</summary><textarea id="toplu" rows="6" style="width:100%;margin-top:8px"></textarea><div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn2" id="topluK">Listeye ekle</button></div></details>
  </div>
  <div class="pkart"><h3 style="margin:0">👤 Kayıtlı kullanıcılar</h3><p class="ip">Bir isme basınca o kullanıcının sayfası açılır: kitap durumu, notları, şifresi ve yarışmaları.</p>
    <div id="uyeL"><p class="ip">Yükleniyor...</p></div></div>`;
  sinifSekmeBagla();
  const kaydetListe = async (adlar, msg) => { try { PS.liste = await Veri.rpc('sinif_kaydet', { s: SIR, p_sinif: SINIF, adlar: [...new Set(adlar.map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean))] }); toast(msg); sSinif(); } catch (e) { toast('Kaydedilemedi'); } };
  const mevcut = () => (PS.liste || []).map((o) => o.ad);
  $('#ekleF').onsubmit = (e) => { e.preventDefault(); const ad = $('#yeniAd').value.trim(); if (!ad) return; kaydetListe([...mevcut(), ad], ad + ' eklendi'); };
  P().querySelectorAll('.ocik').forEach((b) => (b.onclick = async () => { if (!(await onay(b.dataset.ad + ' listeden çıkarılsın mı? Geçmiş sonuçları silinmez.', 'Çıkar'))) return; kaydetListe(mevcut().filter((a) => a !== b.dataset.ad), b.dataset.ad + ' çıkarıldı'); }));
  $('#topluK').onclick = () => kaydetListe([...mevcut(), ...$('#toplu').value.split('\n')], 'Liste güncellendi');
  if (donen !== +donen) { if (donen !== 'sekme') $('#yeniAd').focus(); donen = null; }
  uyeListesiCiz('', donen);
}
/* Sınıf listesinin iki sekmesi: liste ve hesaplar, kayıtları birleştirme */
const sinifSekme = () => `<div class="turS bnk" role="group" aria-label="Sınıf listesi bölümleri"><button type="button" data-t="liste" aria-pressed="${PS.sTur !== 'birlestir'}"><span aria-hidden="true">👩‍🎓</span><span style="font-size:inherit;line-height:inherit"><b>Liste</b><small>Öğrenciler ve hesaplar</small></span></button><button type="button" data-t="birlestir" aria-pressed="${PS.sTur === 'birlestir'}"><span aria-hidden="true">🔗</span><span style="font-size:inherit;line-height:inherit"><b>Kayıtları birleştir</b><small>Aynı kişinin farklı isimleri</small></span></button></div>`;
function sinifSekmeBagla() { P().querySelector('.turS').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return; PS.sTur = b.dataset.t; PS.brSec = null; sSinif('sekme'); P().querySelector('.turS [aria-pressed=true]').focus(); }; }

/* ---------- Kayıtları birleştir ----------
   Yarışmacı kullanıcı adını unutup yeni isimle girince kazançları ayrı isimlerde kalır. Yönetici aynı kişinin isimlerini işaretler, hangisinde kalacağını seçer.
   Kişi: hesap (uye) ya da hesapsız isim (yazılışı aynı olan sonuçlar). Öneriler yalnız işaretler; birleştirme hep yöneticinin onayıyla olur ve geri alınabilir. */
const brDuz = (ad) => norm(ad).replace(/\s+\d+$/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); // sondaki sayı: aynı yarışmada aynı adla ikinci giriş
function brBirHarf(a, b) { // en çok bir harf farkı (eksik, fazla, değişik)
  if (a.length > b.length) [a, b] = [b, a]; if (b.length - a.length > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(a.length === b.length ? i + 1 : i) === b.slice(i + 1);
}
function brBenzer(p, r) {
  const a = p.duz, b = r.duz, x = a.replace(/ /g, ''), y = b.replace(/ /g, ''); if (!x || !y) return false; if (x === y) return true;
  if (Math.min(x.length, y.length) >= 6 && brBirHarf(x, y)) return true;
  const [k, u] = a.length < b.length ? [a, b] : [b, a]; return u.startsWith(k + ' ') && (k.includes(' ') || k.length >= 7);
}
function brKisiler(v) {
  const m = new Map(); v.uyeler.forEach((u) => m.set('u' + u.id, { k: 'u' + u.id, uye: u.id, ad: u.ad, kadi: u.kadi, av: u.av, birlesen: u.birlesen || [], giris: u.son_giris || u.olusma }));
  v.sonuclar.forEach((x) => { const k = x.uye ? 'u' + x.uye : 'r' + String(x.ad || '').toLocaleLowerCase('tr'); if (!m.has(k)) m.set(k, { k, uye: null, ad: x.ad || '?', av: '🙂', birlesen: [], giris: null });
    const p = m.get(k); (p.y ||= []).push(x.y); (p.idler ||= []).push(...x.idler); p.puan = (p.puan || 0) + (x.puan || 0); if (!p.son || x.tarih > p.son) p.son = x.tarih; });
  return [...m.values()].map((p) => ({ y: [], idler: [], puan: 0, son: null, ...p, duz: brDuz(p.ad) })).sort((a, b) => a.ad.localeCompare(b.ad, 'tr') || b.y.length - a.y.length);
}
function brGruplar(l) { // benzer isimler kümesi
  const no = l.map((_, i) => i), kok = (i) => (no[i] === i ? i : (no[i] = kok(no[i]))); l.forEach((p, i) => l.forEach((r, j) => { if (j > i && brBenzer(p, r)) no[kok(j)] = kok(i); }));
  const g = {}; l.forEach((p, i) => (g[kok(i)] ||= []).push(p)); return Object.values(g).filter((x) => x.length > 1);
}
const brHesap = (p) => (p.uye ? '@' + esc(p.kadi) : 'hesapsız');
async function sBirlestir(not) {
  P().innerHTML = `<h2>Sınıf listesi</h2>${sinifSekme()}<div id="brI"><div class="pkart"><p class="ip">Yükleniyor...</p></div></div>`; sinifSekmeBagla();
  const kutu = $('#brI'); let v; try { v = await Veri.rpc('kayit_listesi', { s: SIR }); } catch (e) { if (kutu.isConnected) kutu.innerHTML = `<div class="pkart"><p class="ip">Kayıtlar açılamadı: ${esc(e.message)}</p></div>`; return; }
  if (!kutu.isConnected) return;
  const l = brKisiler(v), bul = Object.fromEntries(l.map((p) => [p.k, p])), g = brGruplar(l), sec = new Set((PS.brSec || []).filter((k) => bul[k])); PS.brSec = null; let ara = '';
  const gun = (t) => (t ? new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) : '-');
  kutu.innerHTML = `${not ? `<div class="sifreNot">${not}</div>` : ''}
  <div class="pkart"><p class="ip">Aynı kişinin isimlerini işaretle, "Birleştir"e bas ve hangi isimde kalacağını seç. Yarışmaları, puanları ve kitap kaydı tek isimde toplanır. Yanlış olursa geri alabilirsin.</p>
    ${g.length ? `<details class="brO"><summary>💡 Aynı kişi olabilir (${g.length})</summary><p class="ip">İsimleri birbirine benzeyenler. Emin değilsen birleştirme.</p>${g.map((x, i) => `<div class="brG"><span>${x.map((p) => `<b>${esc(p.ad)}</b> <small>${brHesap(p)}</small>`).join('<br>')}</span><button type="button" class="btn2" data-g="${i}">İşaretle</button></div>`).join('')}</details>` : ''}
    ${araKutu('brAra', '', 'İsim ya da kullanıcı adı ara')}<div class="uyeT" id="brL"></div></div>
  ${v.birlesmeler.length ? `<details class="pkart brY"><summary>↩ Yapılan birleştirmeler (${v.birlesmeler.length})</summary>${v.birlesmeler.map((b) => `<div class="brG"><span><b>${esc(b.kaynak_ad)}</b> <small>${b.kaynak_kadi ? '@' + esc(b.kaynak_kadi) : 'hesapsız'}</small><br><b>${esc(b.hedef_ad)}</b> kaydına eklendi<small>${gunSaat(b.zaman)}, ${b.n} yarışma sonucu</small></span><button type="button" class="btn2" data-b="${b.id}">Geri al</button></div>`).join('')}</details>` : ''}
  <div class="brAlt" id="brAlt" hidden><span id="brS" role="status"></span><button type="button" class="btn2" id="brT">Temizle</button><button type="button" class="btn ana" id="brB">Birleştir</button></div>`;
  const ciz = (onde) => {
    const q = norm(ara.trim()).replace(/^@/, ''), x = q ? l.filter((p) => norm(p.ad).includes(q) || norm(p.kadi).includes(q) || p.birlesen.some((b) => norm(b).includes(q)) || sec.has(p.k)) : l.slice(); if (onde) x.sort((a, b) => sec.has(b.k) - sec.has(a.k));
    $('#brL').innerHTML = x.map((p) => `<label class="uyeR brR${sec.has(p.k) ? ' on' : ''}"><input type="checkbox" data-k="${esc(p.k)}" ${sec.has(p.k) ? 'checked' : ''}><span class="uyeN"><b>${esc(p.ad)}</b><small>${[brHesap(p), ...p.birlesen.map((b) => '@' + esc(b))].join(', ')}</small></span><span class="uyeB"><b>${p.y.length}</b><small>yarışma</small></span><span class="uyeB"><b>${p.puan}</b><small>puan</small></span><span class="uyeB"><b>${gun(p.son || p.giris)}</b><small>${p.son ? 'son yarışma' : 'son giriş'}</small></span></label>`).join('') || '<p class="ip">Bu aramaya uyan kayıt yok.</p>';
  };
  const alt = () => { const x = [...sec].map((k) => bul[k]); $('#brAlt').hidden = !x.length; $('#brS').innerHTML = x.length === 1 ? `<b>${esc(x[0].ad)}</b> işaretli. Aynı kişinin öbür ismini de işaretle.` : `<b>${x.length} isim:</b> ${x.map((p) => esc(p.ad)).join(', ')}`; $('#brB').disabled = x.length < 2; };
  $('#brL').onchange = (e) => { const c = e.target.closest('[data-k]'); if (!c) return; sec[c.checked ? 'add' : 'delete'](c.dataset.k); c.closest('.brR').classList.toggle('on', c.checked); alt(); };
  const ab = $('#brAra'), as = P().querySelector('.arasil'); ab.oninput = () => { ara = ab.value; as.hidden = !ara; ciz(); }; as.onclick = () => { ab.value = ara = ''; as.hidden = true; ciz(); ab.focus(); };
  $('#brT').onclick = () => { sec.clear(); ciz(); alt(); }; $('#brB').onclick = () => brPencere([...sec].map((k) => bul[k]));
  kutu.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { sec.clear(); g[+b.dataset.g].forEach((p) => sec.add(p.k)); ab.value = ara = ''; as.hidden = true; ciz(true); alt(); $('#brL').scrollIntoView({ block: 'start' }); })); // işaretlenenler listenin başında
  kutu.querySelectorAll('[data-b]').forEach((b) => (b.onclick = async () => { const x = v.birlesmeler.find((z) => z.id === +b.dataset.b);
    if (!(await onay(`${x.kaynak_ad}, ${x.hedef_ad} kaydından ayrılsın mı? Taşınan yarışmalar eski ismine döner. Birleştirmeden sonra kazandıkları ${x.hedef_ad} isminde kalır.`, 'Geri al'))) return;
    try { await Veri.rpc('kayit_ayir', { s: SIR, p_id: x.id }); } catch (e) { return toast(e.message); } if (kutu.isConnected) sBirlestir(`✓ <b>${esc(x.kaynak_ad)}</b> yeniden ayrı bir kayıt.`); }));
  ciz(); alt();
}
/* Hangi isimde kalsın: hesabı olan varsa yalnız hesaplardan biri kalabilir */
function brPencere(x) {
  const aday = x.some((p) => p.uye) ? x.filter((p) => p.uye) : x, ilk = aday.slice().sort((a, b) => b.y.length - a.y.length || b.puan - a.puan || String(b.giris || '').localeCompare(String(a.giris || '')))[0];
  const kez = {}; x.forEach((p) => new Set(p.y).forEach((y) => (kez[y] = (kez[y] || 0) + 1))); const ortak = Object.values(kez).filter((n) => n > 1).length;
  const d = document.createElement('div'); d.className = 'brM'; d.innerHTML = `<form class="pkart" role="dialog" aria-modal="true" aria-labelledby="brMb"><h3 id="brMb">Hangi isimde kalsın?</h3>
    <div class="brA">${aday.map((p) => `<label><input type="radio" name="brH" value="${esc(p.k)}" ${p === ilk ? 'checked' : ''}><span><b>${esc(p.ad)}</b><small>${brHesap(p)}, ${p.y.length} yarışma, ${p.puan} puan</small></span></label>`).join('')}</div>
    ${ortak ? `<p class="talepNot">⚠️ Bu isimler ${ortak === 1 ? 'bir yarışmada' : ortak + ' yarışmada'} birlikte yer almış. Farklı kişilerse birleştirme. Aynı kişiyse iki isimle de bildiği soru bir kez sayılır.</p>` : ''}
    <p class="ip" id="brOz"></p><div class="brD"><button type="button" class="btn2" id="brV">Vazgeç</button><button class="btn ana" type="submit">Birleştir</button></div></form>`;
  E.appendChild(d); const f = d.firstChild, kalan = () => x.find((p) => p.k === f.elements.brH.value || p.k === (f.querySelector('[name=brH]:checked') || {}).value);
  const oz = () => { const h = kalan(), o = x.filter((p) => p !== h), hs = o.filter((p) => p.uye); $('#brOz').innerHTML = `<b>${o.map((p) => esc(p.ad)).join(', ')}</b> kaydındaki yarışmalar <b>${esc(h.ad)}</b> ismine geçer.${hs.length ? ` ${hs.map((p) => '@' + esc(p.kadi)).join(' ve ')} kullanıcı adıyla girince de bu kayıt açılır, şifresi değişmez.` : ''}`; };
  const kapat = () => { d.remove(); removeEventListener('keydown', tus, true); }, tus = (e) => { if (e.key === 'Escape') { e.stopPropagation(); kapat(); } }; addEventListener('keydown', tus, true);
  f.onchange = oz; oz(); d.onclick = (e) => { if (e.target === d) kapat(); }; $('#brV').onclick = kapat; f.querySelector('[name=brH]:checked').focus();
  f.onsubmit = async (e) => { e.preventDefault(); const h = kalan(), o = x.filter((p) => p !== h), b = f.querySelector('[type=submit]'); b.disabled = true;
    try { await Veri.rpc('kayit_birlestir', { s: SIR, p: { hedef_uye: h.uye, hedef_ad: h.ad, kaynaklar: o.map((p) => (p.uye ? { uye: p.uye, ad: p.ad } : { ad: p.ad, idler: p.idler })) } }); } catch (er) { b.disabled = false; return toast('Birleştirilemedi: ' + er.message); }
    kapat(); if (PS.sayfa === 'sinif' && !PS.uye) { await sBirlestir(`✓ <b>${o.map((p) => esc(p.ad)).join(', ')}</b> artık <b>${esc(h.ad)}</b> kaydında. Yanlışsa en alttaki "Yapılan birleştirmeler"den geri al.`); $('#psayfa')?.scrollTo(0, 0); scrollTo(0, 0); } };
}
/* Kayıtlı kullanıcılar: listede yalnız ad ve kısa durum; ada basınca kullanıcının sayfası (sUye) açılır */
/* şifre: yalnız istenince sunucudan gelir, bellekte kalır, sayfa açılışında gizli */
let SFR = null;
async function sifreleriAl() { if (!SFR) SFR = (await Veri.rpc('uye_sifreleri', { s: SIR })) || {}; return SFR; }
function sifreYaz(b, ac) {
  const v = SFR && SFR[b.dataset.id];
  b.classList.toggle('acik', ac);
  b.textContent = !ac ? '🔒 ••••' : v ? v : '?';
  b.title = !ac ? 'Şifreyi göster' : v ? 'Şifreyi gizle' : 'Eski hesap: bir sonraki girişinde ya da şifre sıfırlanınca görünür';
  b.setAttribute('aria-label', b.title);
}
/* Kitap okuma durumu yalnız yöneticiye gelir; sunucuda henüz yoksa od null kalır */
const okYuzde = (k) => (k.okunan && k.toplam ? Math.min(100, Math.max(1, Math.floor((100 * k.okunan) / k.toplam))) : 0);
const okAd = (od, k) => esc((od.kitaplar.find((v) => v.id === k.id) || {}).baslik || 'Kitap');
const okKitaplar = (od, id) => (od.uyeler.find((v) => v.id === id) || {}).kitaplar || [];
const okCubuk = (od, k) => `<span class="okC"><span><b>📖 ${okAd(od, k)}</b><em>%${okYuzde(k)}</em></span><i><u style="width:${okYuzde(k)}%"></u></i></span>`;
const gunSaat = (t) => new Date(t).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
async function uyeListesiCiz(not, donen) {
  const kutu = $('#uyeL'); if (!kutu) return;
  let l, od; try { [l, od] = await Promise.all([Veri.rpc('uye_listesi', { s: SIR }), Veri.rpc('okuma_durumu', { s: SIR }).catch(() => null)]); l ||= []; } catch (e) { kutu.innerHTML = `<p class="ip">Liste açılamadı: ${esc(e.message)}</p>`; return; }
  PS.uyeler = l; rozetGuncelle(); const talep = l.filter((u) => u.sifre_talep).length;
  const tarih = (t) => (t ? new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) : '-');
  const okuma = (u) => { if (!od) return ''; const K = okKitaplar(od, u.id), nt = K.reduce((m, k) => m + k.notlar.length, 0); return K.length ? `<span class="okR"><span class="okK">${K.map((k) => okCubuk(od, k)).join('')}</span><span class="okS">${nt ? `🖍 ${nt} not` : 'Not yok'}</span></span>` : '<span class="okBos">📖 Henüz kitap okumadı</span>'; };
  kutu.innerHTML = (not ? `<div class="sifreNot">${not}</div>` : '') + (talep ? `<div class="talepNot">🔑 <b>${talep} kullanıcı yeni şifre istiyor.</b> Adına bas, sayfasında "Yeni şifre ver" ile değiştir ve kendisine söyle.</div>` : '') + (l.length ? `<div class="uyeT">${l.map((u) => `<button type="button" class="uyeK${u.sifre_talep ? ' talep' : ''}" data-id="${u.id}"><span class="uyeR">
      <span class="uyeA">${esc(u.av)}</span><span class="uyeN"><b>${esc(u.ad)}</b><small>@${esc(u.kadi)}${u.sifre_talep ? ` <span class="talepE">🔑 Şifre istiyor, ${gunSaat(u.sifre_talep)}</span>` : ''}</small></span>
      <span class="uyeB"><b>${u.yarisma}</b><small>yarışma</small></span><span class="uyeB"><b>${tarih(u.son_giris)}</b><small>son giriş</small></span><span class="uyeO" aria-hidden="true">›</span></span>${okuma(u)}</button>`).join('')}</div><div class="ip">${l.length} kayıtlı kullanıcı</div>` : '<p class="ip">Henüz kayıtlı kullanıcı yok.</p>');
  kutu.querySelectorAll('.uyeK').forEach((b) => (b.onclick = () => sUye(+b.dataset.id)));
  const d = donen && kutu.querySelector(`.uyeK[data-id="${donen}"]`); if (d) { d.scrollIntoView({ block: 'center' }); d.focus({ preventScroll: true }); }
}

/* Kullanıcının sayfası: kitap durumu, notlar, şifre, yarışmalar, kaydı silme */
let ogNotKayit = Promise.resolve(); // süren not kaydı: sayfa yeniden açılırken önce o biter
async function sUye(id, not) {
  PS.uye = id; SFR = null;
  const liste = (x) => { PS.uye = null; sSinif(x); }, geri = '<button type="button" class="btn2 upGeri" id="upGeri">‹ Kayıtlı kullanıcılar</button>';
  P().innerHTML = `${geri}<div class="pkart"><p class="ip">Yükleniyor...</p></div>`; $('#upGeri').onclick = () => liste(id); scrollTo(0, 0);
  const kutu = P().lastElementChild, burada = () => kutu.isConnected && PS.uye === id;
  await ogNotKayit;
  let l, od, yv, on; try { [l, od, yv, on] = await Promise.all([Veri.rpc('uye_listesi', { s: SIR }), Veri.rpc('okuma_durumu', { s: SIR }).catch(() => null), Veri.rpc('uye_yarismalari', { s: SIR, p_id: id }).catch(() => null), Veri.rpc('ogretmen_notu', { s: SIR, p_id: id }).catch(() => null)]); }
  catch (e) { if (burada()) kutu.innerHTML = `<p class="ip">Sayfa açılamadı: ${esc(e.message)}</p>`; return; }
  if (!burada()) return;
  PS.uyeler = l || []; rozetGuncelle(); const u = PS.uyeler.find((v) => v.id === id); if (!u) { kutu.innerHTML = '<p class="ip">Bu kullanıcının kaydı bulunamadı.</p>'; return; }
  const ad = esc(u.ad), gun = (t) => (t ? new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '-');
  const K = od ? okKitaplar(od, id) : [], N = K.flatMap((k) => k.notlar.slice().sort((a, b) => (a.s || 0) - (b.s || 0) || a.z - b.z).map((n) => ({ ...n, k })));
  const Y = yv || [], top = (f) => Y.reduce((t, y) => t + (f(y) || 0), 0), sor = top((y) => y.soru_sayisi || y.cevaplanan), oran = sor ? Math.round((100 * top((y) => y.dogru)) / sor) : null;
  const kn = {}; Y.forEach((y) => (y.cevaplar || []).forEach((c) => { if (!c.konu) return; const o = (kn[c.konu] ||= { d: 0, t: 0 }); o.t++; if (c.dogru_mu) o.d++; }));
  const konular = Object.entries(kn).map(([k, o]) => ({ k, o: Math.round((100 * o.d) / o.t) })).sort((a, b) => a.o - b.o);
  const cevap = (c) => `<li><span class="d" style="background:${c.dogru_mu ? '#22A06B' : c.cevap_verdi ? '#E42E16' : '#6F7F80'}" role="img" aria-label="${c.dogru_mu ? 'Doğru' : c.cevap_verdi ? 'Yanlış' : 'Süre bitti'}">${c.dogru_mu ? '✓' : c.cevap_verdi ? '✗' : '⏰'}</span><div>${esc(c.soru)}${!c.dogru_mu && c.dogru_cevap ? `<div class="dc">Doğru cevap: ${esc(c.dogru_cevap)}</div>` : ''}</div></li>`;
  P().innerHTML = `${geri}
  <div class="pkart upBas"><span class="upAv">${esc(u.av)}</span><div><h2>${ad}</h2><p class="ip">@${esc(u.kadi)}, kayıt: ${gun(u.olusma)}, son giriş: ${gun(u.son_giris)}</p>${(u.birlesen || []).length ? `<p class="ip">🔗 Bu kayda eklenen kullanıcı adları: ${u.birlesen.map((b) => '@' + esc(b)).join(', ')}</p>` : ''}</div></div>
  <div class="pkart" id="upSfr"><h3>🔑 Şifresi</h3>${not ? `<div class="sifreNot">${not}</div>` : ''}${u.sifre_talep ? `<div class="talepNot">Yeni şifre istiyor, ${gunSaat(u.sifre_talep)}. Yeni şifre ver ve kendisine söyle.</div>` : ''}
    <div class="upSat"><button type="button" class="sfrG" data-id="${id}">🔒 ••••</button><button type="button" class="btn2" id="upYeni">Yeni şifre ver</button></div><p class="ip">Şifreyi görmek için üstüne bas. Ekran paylaşılıyorsa herkese görünür.</p></div>
  <div class="pkart"><h3><label for="ogNot">📝 Öğretmenin notları</label></h3>${on ? `<textarea id="ogNot" rows="3" maxlength="5000" placeholder="Özel isim, özel durum gibi kendine notlar">${esc(on.metin)}</textarea>
    <div class="upSat"><button type="button" class="btn2" id="ogKay">Kaydet</button><span class="ip" id="ogDur" role="status">${on.zaman ? 'Son kayıt: ' + gunSaat(on.zaman) : ''}</span></div><p class="ip">Bu notu yalnız sen görürsün, kullanıcı ve yardımcılar göremez.</p>` : '<p class="ip">Not alınamadı.</p>'}</div>
  <div class="pkart"><h3>📖 Kitap durumu</h3>${!od ? '<p class="ip">Kitap bilgisi alınamadı.</p>' : K.length ? K.map((k) => `<div>${okCubuk(od, k)}<p class="ip">${k.toplam ? `${k.toplam} sayfadan ${k.okunan} tanesini okudu` : 'Okumaya başladı'}${k.sayfa ? `, ${k.sayfa}. sayfada kaldı` : ''}. Son okuma: ${gunSaat(k.zaman)}</p></div>`).join('') : '<p class="ip">Henüz kitap okumadı.</p>'}</div>
  <div class="pkart"><h3>🖍 Notları${N.length ? ` (${N.length})` : ''}</h3>${N.length ? K.filter((k) => k.notlar.length).map((k) => `<h4>${okAd(od, k)}</h4>${N.filter((n) => n.k === k).map((n) => `<div class="okN"><small>${[n.s ? `Sayfa ${n.s}` : '', n.b || ''].filter(Boolean).map(esc).join(', ') || 'Not'}</small><span>${esc(n.t)}</span></div>`).join('')}`).join('') : `<p class="ip">${od ? 'Henüz not almadı.' : 'Notlar alınamadı.'}</p>`}</div>
  <div class="pkart"><h3>🏆 Yarışmaları</h3>${!yv ? '<p class="ip">Yarışma bilgisi alınamadı.</p>' : !Y.length ? '<p class="ip">Hesabıyla katıldığı yarışma yok.</p>' : `
    <div class="kpi upKpi"><div><b>${Y.length}</b>yarışma</div><div><b>${top((y) => y.puan)}</b>toplam puan</div><div><b>${oran == null ? '·' : '%' + oran}</b>doğru</div><div><b>${Y.filter((y) => y.sira === 1).length}</b>birincilik</div></div>
    ${konular.length ? `<h4>Konulara göre doğru oranı</h4>${konular.map((k) => `<div class="kbar"><span class="bn">${esc(k.k)}</span><span class="bt"><i style="width:${k.o}%;background:${oranRenk(k.o)}"></i></span><b>%${k.o}</b></div>`).join('')}` : ''}
    <h4>Katıldığı yarışmalar</h4>${Y.map((y) => `<details class="upY"><summary><span class="upS">${y.sira ? y.sira + '.' : '-'}<small>${y.katilimci || 1} kişi</small></span><span class="upK"><b>${esc((y.konular || []).join(', ') || 'Yarışma')}</b><small>${gunSaat(y.tarih)}</small></span><span class="upP"><b>${y.puan || 0} puan</b><small>${y.dogru || 0} / ${y.soru_sayisi || y.cevaplanan || 0} doğru</small></span><span class="okO" aria-hidden="true">▾</span></summary>${(y.cevaplar || []).length ? `<ol>${y.cevaplar.map(cevap).join('')}</ol>` : '<p class="ip">Bu yarışmanın soru ayrıntısı yok.</p>'}</details>`).join('')}`}</div>
  <div class="upAlt"><button type="button" class="btn2 upBr" id="upBr">🔗 Bu kişinin başka ismini ekle</button><button type="button" class="btn2 usil" id="upSil">🗑 Kaydı sil</button></div>`;
  $('#upGeri').onclick = () => liste(id); $('#upBr').onclick = () => { PS.uye = null; PS.sTur = 'birlestir'; PS.brSec = ['u' + id]; sSinif(0); scrollTo(0, 0); };
  const nt = $('#ogNot'); if (nt) {
    let son = nt.value; const dur = $('#ogDur');
    const kaydetNot = () => { // düğmeye basınca ya da alandan çıkınca
      const m = nt.value; if (m === son) { if (m) dur.textContent = 'Kaydedildi'; return; }
      dur.textContent = 'Kaydediliyor...'; const once = son; son = m;
      ogNotKayit = ogNotKayit.then(() => Veri.rpc('ogretmen_notu_kaydet', { s: SIR, p_id: id, p_metin: m })).then(() => { nt.defaultValue = m; if (nt.value === m) dur.textContent = m.trim() ? 'Kaydedildi' : 'Not silindi'; })
        .catch((er) => { if (son === m) son = once; dur.textContent = 'Kaydedilemedi, yeniden dene'; toast('Not kaydedilemedi: ' + er.message); });
    };
    nt.oninput = () => (dur.textContent = 'Kaydedilmedi'); nt.onchange = kaydetNot; $('#ogKay').onclick = kaydetNot;
  }
  const g = P().querySelector('.sfrG'); sifreYaz(g, false);
  g.onclick = async () => { const ac = !g.classList.contains('acik'); if (ac) { try { await sifreleriAl(); } catch (er) { return toast('Şifre alınamadı: ' + er.message); } } sifreYaz(g, ac); };
  $('#upYeni').onclick = () => {
    const eski = P().querySelector('.sfrF'); if (eski) return eski.remove();
    P().querySelector('.upSat').insertAdjacentHTML('afterend', `<form class="sfrF"><label for="sfrY">Yeni şifre</label><input id="sfrY" value="${1000 + Math.floor(Math.random() * 9000)}" maxlength="30" autocomplete="off"><button class="btn ana" type="submit">Kaydet</button><button class="btn2" type="button" id="sfrV">Vazgeç</button></form>`);
    const f = P().querySelector('.sfrF'); $('#sfrY').select(); $('#sfrV').onclick = () => f.remove();
    f.onsubmit = async (e) => {
      e.preventDefault(); const yeni = $('#sfrY').value.trim();
      if (yeni.length < 4) return toast('Şifre en az 4 karakter olmalı');
      try { await Veri.rpc('uye_sifre_sifirla', { s: SIR, p_id: id, p_yeni: yeni }); } catch (er) { return toast('Şifre değiştirilemedi: ' + er.message); }
      if (!f.isConnected) return;
      await sUye(id, `✓ Yeni şifresi: <b class="sfrK">${esc(yeni)}</b>. Bunu kendisine söyle. Açık oturumları kapandı, girince Profilim'den kendi şifresini koyabilir.`); $('#upSfr')?.scrollIntoView({ block: 'center' });
    };
  };
  /* kaydı sil: 1. satır içi onay kutusu, 2. son onay penceresi (yanlış basıma karşı iki adım) */
  $('#upSil').onclick = () => {
    if (P().querySelector('.silF')) return;
    P().querySelector('.upAlt').insertAdjacentHTML('beforeend', `<div class="silF" role="alertdialog"><span>🗑 <b>${ad}</b> (@${esc(u.kadi)}) kaydı silinsin mi?</span><button class="btn sil" type="button" id="silE">Evet, sil</button><button class="btn2" type="button" id="silV">Vazgeç</button></div>`);
    const f = P().querySelector('.silF'); $('#silV').onclick = () => f.remove(); $('#silV').focus();
    $('#silE').onclick = async () => {
      if (!(await onay(`Son onay: ${u.ad} (@${u.kadi}) kaydı kalıcı olarak silinecek.\nBu kullanıcı adıyla bir daha giriş yapılamaz, açık oturumu kapanır.${(u.birlesen || []).length ? ' Bu kayda eklenen ' + u.birlesen.map((b) => '@' + b).join(', ') + ' da silinir.' : ''} Yarışma sonuçları geçmişte kalır ama hesabına bağlı olmaz.\nBu işlem geri alınamaz.`, 'Kalıcı olarak sil'))) { f.remove(); return; }
      try { await Veri.rpc('uye_sil', { s: SIR, p_id: id }); } catch (er) { return toast('Kayıt silinemedi: ' + er.message); }
      toast(`${u.ad} kaydı silindi`); if (burada2()) liste(0);
    };
  };
  const burada2 = () => PS.uye === id && PS.sayfa === 'sinif';
}

/* ---------- oyun ---------- */
function yeniOyun(sorular, sure, pmod, cift, liste, okuSure, kod, bonus = true, takim = 0, ts = null) {
  const onceki = {}; (PS.gecmis?.ogrenciler || []).forEach((o) => { if (o.toplam) onceki[o.id] = Math.round((100 * o.dogru) / o.toplam); });
  G = { kod, // Yarışma başlat'ta yönetici yazar
    olusma: Date.now(), sorular, sure, okuSure: okuSure || 10, pmod, cift, bonus, liste: liste && liste.length ? liste.map((o) => ({ id: o.id, ad: o.ad })) : null, onceki, kayit: [], ist: [], ph: 'lobi', qi: -1, qBas: 0, okuBitis: 0, oy: {}, cv: {}, sonuc: {} };
  if (takim) { G.takim = TAKIMLAR.slice(0, takim).map(() => ({ top: 0, sira: 0, onceki: 0, kz: 0, bn: 0 })); gucAl(G); }
  if (ts) G.ts = { ...ts, tur: 1, sira: sorular.map((_, i) => i), k: 0, kalan: [], sinif: sorular.map(() => '-') }; // Pasaparola
  kaydet(); baglan(); goster();
}
/* ---------- bekleme odası ----------
   Üst üste BOS_SINIR soruda süresi içinde cevap vermeyen (o.bos) ya da başka hesaba geçen yarışmacı beklemeye alınır (o.bek).
   Bekleyen sayıya ve sıralamaya girmez, soru onu beklemez; telefonundaki "Yarışmaya geri dön" ile puanı durarak döner. "Pas" cevap sayılır. */
const BOS_SINIR = 3;
const faal = () => Object.entries(G.oy).filter(([, o]) => !o.bek);
const oyunda = () => { const l = faal(); return l.length ? l : Object.entries(G.oy); }; // herkes beklemedeyse yarışma yine yürüsün
const beklenen = () => (G.ts ? tsHakli() : oyunda().map(([id]) => id)); // bu soruda cevabı beklenenler
const bitti = () => ['son', 'rozet', 'tekrar'].includes(G.ph);
const yaniti = (o) => (o.cevapSay || 0) > 0;
function siraDuzelt() { if (G.qi >= 0) faal().sort((a, b) => b[1].top - a[1].top || (a[1].sureT || 0) - (b[1].sureT || 0)).forEach(([, o], i) => { o.sira = i + 1; }); }
/* cevap sayısı ve "herkes cevapladı" denetimi: cevap gelince ya da biri beklemeye geçince */
function sayYaz() {
  if (G.ph !== 'soru') return; const l = beklenen(), n = l.filter((id) => G.cv[id]).length, a = $('#cvs'), b = $('#cvt'); if (a) a.textContent = n; if (b) b.textContent = l.length;
  const qi = G.qi; if (n && n >= l.length) setTimeout(() => G && G.ph === 'soru' && G.qi === qi && cevapla(), 600);
}
function bosSay(o, erken) { // yönetici soruyu daha yarısında bitirdiyse cevapsız sayılmaz; soru ortasında gelen o soruda sayılmaz
  if (o.bot || o.gq === G.qi || (erken && Date.now() - G.qBas < G.sure * 500)) return; o.bos = (o.bos || 0) + 1;
}
function beklemeyeAl() { // soru bitince
  const l = faal(), git = l.filter(([id, o]) => (o.bos || 0) >= BOS_SINIR && !o.bot && !(G.ts && G.ts.kam && Kamera.host.kim() === id));
  if (git.length < l.length) git.forEach(([id, o]) => { if (G.ts && G.ts.kam) Kamera.host.mesaj({ is: 'kapa', id, cikti: true }); o.bek = true; o.sira = 0; }); bekCiz();
}
/* telefonundan çıkan ya da başka hesapla giren: hiç cevap vermediyse silinir, verdiyse beklemeye geçer */
function ayrildi(id) {
  const o = G.oy[id]; if (!o || o.bot || bitti()) return; if (G.ts && G.ts.kam) Kamera.host.mesaj({ is: 'kapa', id, cikti: true });
  if (G.ph === 'lobi' || !yaniti(o)) { delete G.oy[id]; delete G.cv[id]; takimDenkle(); } else { o.bek = true; o.sira = 0; }
  siraDuzelt(); kaydet(); if (G.ph === 'lobi') goster(); sayYaz(); bekCiz(); yayinla();
}
function geriDon(id) {
  const o = G.oy[id]; if (!o || !o.bek || bitti()) return;
  Object.assign(o, { bek: false, bos: 0, gq: G.qi, onceki: 0, son: { ok: null, p: 0 } }); siraDuzelt(); kaydet(); sayYaz(); bekCiz(); yayinla();
}
/* aynı hesap başka telefondan ya da tarayıcıdan girdi: kayıt yeni yere taşınır, puan durur */
function tasi(eski, m) {
  const o = G.oy[eski]; delete G.oy[eski]; G.oy[m.id] = o; if (G.cv[eski]) { G.cv[m.id] = G.cv[eski]; delete G.cv[eski]; } if (G.sonuc[eski]) { G.sonuc[m.id] = G.sonuc[eski]; delete G.sonuc[eski]; }
  if (G.ts && G.ts.kam) Kamera.host.tasi(eski, m.id); ch.gonder({ t: 'red', id: eski, neden: 'Bu hesapla yarışmaya başka bir yerden girildi.' });
  if (o.bek) geriDon(m.id); kaydet(); adinGonder(m.id); if (G.ph === 'lobi') goster(); yayinla();
}
const devir = new Map(); // eski kimlik: yeni gelenin mesajı. Eski telefon "buradayım" derse ikisi de kalır
function bekCiz() {
  const b = $('#bekB'); if (!b) return; const l = G ? Object.entries(G.oy).filter(([, o]) => o.bek) : []; b.hidden = !l.length; b.textContent = `💤 ${l.length} beklemede`;
  const p = document.getElementById('bekP'); if (!p) return; if (!l.length) return p.remove();
  p.querySelector('ul').innerHTML = l.map(([id, o]) => `<li><span>${o.av} ${esc(o.ad)}<small>${o.top} puan</small></span><button type="button" class="btn2" data-id="${esc(id)}">Yarışmaya al</button></li>`).join('');
}
function bekAc() {
  const v = document.getElementById('bekP'); if (v) return v.remove();
  const p = document.createElement('div'); p.id = 'bekP'; p.className = 'bekP'; p.innerHTML = `<b>Bekleme odası</b><p>Üst üste ${BOS_SINIR} soruya cevap vermeyenler ve hesabından çıkanlar. Telefonlarından "Yarışmaya geri dön"e basınca puanlarıyla dönerler.</p><ul></ul>`;
  APP.append(p); bekCiz(); p.onclick = (e) => { const b = e.target.closest('button'); if (b) geriDon(b.dataset.id); };
}
/* ---------- takım yarışması ----------
   G.takim: takımların puanı ve sırası; oyuncunun takımı o.tk (sıra no). Kişi puanı bireysel yarışmadaki gibi işler.
   Takım her soruda üyelerinin puan ortalamasını alır, böylece kalabalık takım öne geçmez. */
const TAKIMLAR = [{ ad: 'Lale', s: '🌷', r: '#B02A1C' }, { ad: 'Yonca', s: '🍀', r: '#1B7044' }, { ad: 'Papatya', s: '🌼', r: '#875600' }, { ad: 'Sümbül', s: '🌸', r: '#5B45A0' }];
const takimUye = (i) => faal().filter(([, o]) => o.tk === i);
const takimAdi = (i) => `${TAKIMLAR[i].s} ${TAKIMLAR[i].ad}`;
const takimBonusu = (taban) => Math.max(1, Math.round(taban / 2));
/* geçmiş doğru oranı (ada göre): takımlar dengeli olsun diye. Alınamazsa herkes eşit sayılır */
async function gucAl(g) {
  try {
    const t = {}; ((await Veri.rpc('lider_tablosu', { s: SIR, p_sinif: null })) || []).forEach((r) => { const n = r.soru_sayisi || r.cevaplanan; if (!n) return; new Set([r.ad, r.rumuz].filter(Boolean).map(norm)).forEach((k) => { const x = (t[k] ||= [0, 0]); x[0] += r.dogru || 0; x[1] += n; }); });
    g.guc = Object.fromEntries(Object.entries(t).map(([k, [d, n]]) => [k, Math.round((100 * d) / n)])); if (G === g) kaydet();
  } catch (e) {}
}
const guc = (o) => (G.guc && G.guc[norm(o.ad)]) ?? 65;
const ortGuc = (i) => { const u = takimUye(i); return u.length ? u.reduce((t, [, o]) => t + guc(o), 0) / u.length : 0; };
/* yeni gelen: en az kişili takıma, eşitlikte geçmişi daha zayıf olana */
function takimaKat(id) {
  if (!G.takim) return;
  G.oy[id].tk = G.takim.map((_, i) => ({ i, n: takimUye(i).length, g: ortGuc(i) })).sort((a, b) => a.n - b.n || a.g - b.g || a.i - b.i)[0].i;
}
/* çıkanlardan sonra kişi sayıları arasında en çok 1 fark kalsın */
function takimDenkle() {
  if (!G.takim || G.ph !== 'lobi' || G.tkEl) return;
  for (;;) {
    const s = G.takim.map((_, i) => ({ i, u: takimUye(i) })).sort((a, b) => a.u.length - b.u.length), az = s[0], cok = s[s.length - 1];
    if (cok.u.length - az.u.length < 2) return;
    cok.u[cok.u.length - 1][1].tk = az.i;
  }
}
/* herkesi baştan dağıt: güçlüden zayıfa, yılan sırasıyla (1 2 3, 3 2 1...) */
function takimDagit() {
  const n = G.takim.length; G.tkEl = false;
  karistir(faal().map(([, o]) => o)).sort((a, b) => guc(b) - guc(a)).forEach((o, k) => { const t = Math.floor(k / n), y = k % n; o.tk = t % 2 ? n - 1 - y : y; });
}
function takimPuanla(q) {
  const kat = ciftMi() ? 2 : 1;
  G.takim.forEach((t, i) => {
    const u = takimUye(i).map(([, o]) => o), bil = u.filter((o) => o.son && o.son.ok).length;
    t.bn = G.bonus !== false && u.length > 1 && bil === u.length ? takimBonusu(+G.pmod || 10) * kat : 0;
    t.kz = (u.length ? u.reduce((x, o) => x + (o.son ? o.son.p : 0), 0) / u.length : 0) + t.bn;
    t.bil = bil; t.n = u.length; t.eski = t.top; t.top += t.kz;
  });
  G.takim.forEach((t) => { t.onceki = t.sira; t.sira = 1 + G.takim.filter((x) => Math.round(x.top) > Math.round(t.top)).length; }); // eşit puan aynı sıra
}
const takimSirali = () => G.takim.map((t, i) => ({ ...t, i })).sort((a, b) => b.top - a.top || a.i - b.i);
const kazananTakimlar = () => (G.takim || []).map((t, i) => (t.sira === 1 && t.top > 0 ? i : -1)).filter((i) => i >= 0);
function takimYayin() {
  return { ad: G.takim.map((_, i) => [TAKIMLAR[i].ad, TAKIMLAR[i].s, TAKIMLAR[i].r]), kim: Object.fromEntries(Object.entries(G.oy).map(([id, o]) => [id, o.tk])), p: G.takim.map((t, i) => [Math.round(t.top), t.sira, Math.round(t.kz), t.bn, takimUye(i).length]) };
}
function takimLobi() {
  return `<div class="tkL">${G.takim.map((_, i) => { const u = takimUye(i); return `<div class="tkK" style="--tk:${TAKIMLAR[i].r}"><h3>${takimAdi(i)} <small>${u.length} kişi</small></h3><div class="tkU">${u.map(([id, o]) => `<span data-id="${id}"><button class="tkT" title="Başka takıma al" aria-label="${esc(o.ad)}, başka takıma al">${o.av} ${esc(o.ad)}${G.liste && !o.ogr && !o.bot ? ' <em class="bek">ad seçiyor</em>' : ''}</button><button class="cik" title="${esc(o.ad)} yarışmadan çıkar" aria-label="${esc(o.ad)} çıkar">✕</button></span>`).join('')}</div></div>`; }).join('')}</div>`;
}
function takimSira() {
  const l = takimSirali(), eski = [...l].sort((a, b) => b.eski - a.eski || a.i - b.i), mx = Math.max(1, l[0].top), son = G.qi + 1 >= G.sorular.length;
  const lider = l.filter((t) => t.sira === 1), hep = l.filter((t) => t.bn);
  const bant = hep.length ? `🤝 ${hep.map((t) => takimAdi(t.i)).join(' ve ')}: hepsi bildi, +${hep[0].bn} takım bonusu!` : lider.length > 1 && l[0].top ? `⚖️ ${lider.map((t) => takimAdi(t.i)).join(' ve ')} başa baş` : l[0].top ? `👑 ${takimAdi(l[0].i)} önde` : '';
  E.innerHTML = `<div class="qh"><h1 style="font-size:clamp(32px,3.4vw,56px)">Takımlar</h1><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length} sonrası</span></div>
  ${bant ? `<div class="bant">${bant}</div>` : ''}
  <div class="tkS">${l.map((t) => `<div class="tkR" style="--tk:${TAKIMLAR[t.i].r}" data-o="${eski.findIndex((x) => x.i === t.i)}"><div class="tkA"><b>${takimAdi(t.i)}</b><small>${t.bil} / ${t.n} kişi bildi</small></div><div class="tkB"><i style="width:${(100 * t.eski) / mx}%" data-w="${(100 * t.top) / mx}"></i></div><span class="art">+${Math.round(t.kz)}</span><span class="p" data-from="${Math.round(t.eski)}" data-to="${Math.round(t.top)}">${Math.round(t.eski)}</span></div>`).join('')}</div>
  <div class="tkAlt"><button class="btn" id="kisiG">👤 Kişi sıralaması</button><button class="btn ana" id="il">${son ? 'Sonuçlar 🏆' : 'Sonraki soru'}</button></div>`;
  const R = [...E.querySelectorAll('.tkR')], ara = R[1] ? R[1].offsetTop - R[0].offsetTop : 0;
  R.forEach((r, k) => { r.style.transform = `translateY(${(+r.dataset.o - k) * ara}px)`; });
  setTimeout(() => {
    R.forEach((r) => { r.style.transition = 'transform 1.1s cubic-bezier(.3,1.25,.5,1)'; r.style.transform = ''; const i = r.querySelector('.tkB i'); i.style.width = i.dataset.w + '%'; });
    E.querySelectorAll('.tkR .p').forEach((el) => { const a = +el.dataset.from, b = +el.dataset.to; if (a === b) return; const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(a + (b - a) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    Ses.ton(660, 0.2, 'triangle', 0.15);
  }, 500);
  $('#kisiG').onclick = () => { G.kisiGor = true; siraEkrani(); }; $('#il').onclick = ileri;
}
function takimPodyum() {
  Muzik.dur(); sonucKaydet();
  const l = takimSirali(), kz = l.filter((t) => t.sira === 1), yuk = { 1: 1, 2: .73, 3: .55, 4: .42 }, bg = { 1: '#FFD54F', 2: '#EEF0F5', 3: '#F6B88E', 4: '#D8E6E4' }, gec = [3.2, 6, 0.8];
  const kisi = (i) => { const u = takimUye(i).map(([, o]) => o); return u.slice(0, 8).map((o) => o.av).join('') + (u.length > 8 ? ` +${u.length - 8}` : ''); };
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(40px,4.6vw,78px)">🏆 ${kz.length > 1 ? 'Kazanan takımlar' : 'Kazanan takım'}</h1>
  <div class="pod">${[l[1], l[0], l[2]].map((t, i) => { if (!t) return ''; const g = t.sira === 1 ? gec[1] : gec[i]; return `<div class="c"><div class="a pop" style="animation-delay:${g + .4}s">${TAKIMLAR[t.i].s}</div><div class="nm up" style="animation-delay:${g + .4}s"><span class="tkN" style="--tk:${TAKIMLAR[t.i].r}">${TAKIMLAR[t.i].ad}</span></div>
    <div class="st" style="--k:${yuk[t.sira]};background:${bg[t.sira]};animation-delay:${g}s">${t.sira}<small>${Math.round(t.top)} puan</small><small>${kisi(t.i)}</small></div></div>`; }).join('')}</div>
  ${l[3] ? `<div class="rest up" style="animation-delay:7s"><span>${l[3].sira}. ${takimAdi(l[3].i)}, ${Math.round(l[3].top)} puan</span></div>` : ''}
  <div style="display:flex;justify-content:flex-end"><button class="btn ana up" id="tk" style="animation-delay:7.5s">Günün en iyileri ⭐</button></div>
  <div class="kSahne sol up" style="animation-delay:6s">${karakter('kirmizi', 'dans', 'Tebrikler!')}</div><div class="kSahne sag kSahneUst up" style="animation-delay:6.3s">${karakter('sari', 'dans')}</div>`;
  $('#tk').onclick = ileri;
  Ses.podyum(gec); setTimeout(() => { if (G && G.ph === 'son' && !G.podKisi) { Ses.fanfar(); havaiFisek({ sure: 11000, yogun: 1.3 }); } }, 6000);
}
function baglan() {
  if (ch) ch.kapat();
  ch = kanal(G.kod, mesaj, (st) => { $('#durum').textContent = st === 'SUBSCRIBED' ? '🟢 Bağlı, kod ' + G.kod : '🟠 Bağlanıyor...'; if (st === 'SUBSCRIBED') { ch.gonder({ t: 'kim' }); yayinla(); } });
  if (G.ts && G.ts.kam && !bitti()) Kamera.host.kur((m) => ch && ch.gonder(m), (id) => G && G.oy[id] && G.oy[id].ad, () => (G ? faal().filter(([, o]) => !o.bot).map(([id, o]) => [id, o.ad]) : []), G.ts.kk, (id) => { if (!G) return; G.ts.kk = id; kaydet(); yayinla(); }); // kameralı yarışmacı
  if (!duy) duy = kanal('duyuru', () => {}, (st) => { duyHazir = st === 'SUBSCRIBED'; duyur(); });
  clearInterval(yayinT); yayinT = setInterval(() => { yayinla(); duyur(); }, 3000); // geç gelenler ve kopanlar için
}
/* Giriş yapmış yarışmacıların "tek tuşla katıl" düğmesi için açık yarışmayı bildirir; provada ve yarışma bitince bildirmez */
function duyur() { if (!duy || !duyHazir || !G) return; const kapali = G.oy.prova || G.ph === 'son' || G.ph === 'tekrar' || G.ph === 'rozet'; duy.gonder(kapali ? { t: 'bitti', kod: G.kod } : { t: 'acik', kod: G.kod, ph: G.ph }); }
function oyuncuListesi() { return faal().map(([id, o]) => [id, o.ad, o.av]); }

function mesaj(m) {
  if (!G) return;
  if (m.t === 'kam') { if (G.ts && G.ts.kam) Kamera.host.mesaj(m); return; }
  if (m.t === 'katil') {
    const ad = String(m.ad || '').slice(0, 16).trim(); if (!ad) return;
    const uye = /^[0-9a-f-]{36}$/i.test(String(m.uye || '')) ? String(m.uye).toLowerCase() : '';
    if (m.eski && m.eski !== m.id && G.oy[m.eski]) ayrildi(m.eski); // aynı telefondan başka hesapla girdi
    if (G.oy[m.id]) { if (m.yeni && G.oy[m.id].bek) geriDon(m.id); adinGonder(m.id); yayinla(); return; }
    if (G.atilan && G.atilan.includes(m.id)) { ch.gonder({ t: 'red', id: m.id, neden: 'Yarışma yöneticisi seni çıkardı.' }); return; }
    const ayni = uye && !m.ayri && Object.keys(G.oy).find((k) => G.oy[k].uye === uye);
    if (ayni) {
      if (G.oy[ayni].bek) return tasi(ayni, m); if (devir.has(ayni)) return; devir.set(ayni, m); ch.gonder({ t: 'varmi', id: ayni });
      setTimeout(() => { if (devir.get(ayni) !== m) return; devir.delete(ayni); if (G && G.oy[ayni] && !G.oy[m.id]) tasi(ayni, m); }, 2500); return;
    }
    let son = ad, n = 2; const adlar = new Set(Object.values(G.oy).map((o) => o.ad.toLowerCase()));
    while (adlar.has(son.toLowerCase())) son = ad.slice(0, 13) + ' ' + n++;
    G.oy[m.id] = { ad: son, av: AVATAR.includes(m.av) ? m.av : '🐱', top: 0, seri: 0, dogru: 0, sira: 0, gq: G.qi, no: (G.no = (G.no || 0) + 1) };
    if (uye) G.oy[m.id].uye = uye; // kayıtlı yarışmacı: sonuç geçmişine bağlanır
    ogrAta(m.id, m.ogr); takimaKat(m.id);
    kaydet(); adinGonder(m.id); Ses.giris();
    if (G.ph === 'lobi') goster(); sayYaz(); yayinla();
    return;
  }
  if (m.t === 'ayril') return ayrildi(m.id);
  if (m.t === 'don') return geriDon(m.id);
  if (m.t === 'var') { const y = devir.get(m.id); if (y) { devir.delete(m.id); mesaj({ ...y, ayri: true }); } return; }
  if (m.t === 'kimim' && G.oy[m.id]) { ogrAta(m.id, m.ogr, true); kaydet(); adinGonder(m.id); if (G.ph === 'lobi') goster(); return; }
  if (m.t === 'cvp' && G.ph === 'soru' && m.qi === G.qi && G.oy[m.id] && !G.oy[m.id].bek) {
    if (G.ts && m.tur !== G.ts.tur) return;
    ch.gonder({ t: 'al', id: m.id, qi: m.qi });
    if (G.cv[m.id]) return;
    const q = G.sorular[G.qi], ms = Math.max(0, Date.now() - G.qBas);
    if (G.ts) {
      if (!tsHak(m.id)) return; const y = String(m.y || '').slice(0, 60).trim();
      if (m.pas) { if (!G.ts.pas || G.ts.tur > 1) return; G.cv[m.id] = { c: -1, pas: true, ms }; } else if (y) G.cv[m.id] = { c: Tesbih.uyar(y, q.kb, q.yk) ? 0 : 1, y, ms }; else return;
    } else { if (!(m.c >= 0 && m.c < q.o.length)) return; G.cv[m.id] = { c: m.c, ms }; }
    kaydet();
    const n = Object.keys(G.cv).length, du = $('#dusen'); if (du) du.insertAdjacentHTML('beforeend', `<span class="dus" title="${esc(G.oy[m.id].ad)}">${G.oy[m.id].av}</span>`);
    Ses.ton(500 + n * 20, 0.05, 'sine', 0.08); sayYaz();
  }
}

/* yayın: oyunculara yalnız gerekeni gönder (doğru cevap soru bitmeden gitmez) */
/* sınıf listesi: her öğrenci adı bir kez seçilebilir; seçilmemişse telefona liste gider */
function ogrAta(id, ogr, misafirOlabilir) {
  if (!G.liste) return;
  if (ogr === 'misafir' && misafirOlabilir) { G.oy[id].ogr = null; G.oy[id].misafir = true; return; }
  const n = +ogr; if (!n || !G.liste.some((o) => o.id === n)) return;
  const kim = Object.entries(G.oy).find(([k, o]) => k !== id && o.ogr === n); if (kim) { if (!kim[1].bek) return; kim[1].ogr = null; } // beklemedekinin adı boşa çıkar
  G.oy[id].ogr = n; G.oy[id].misafir = false;
}
function adinGonder(id) {
  const o = G.oy[id], m = { t: 'adin', id, ad: o.ad };
  if (G.liste && !o.ogr && !o.misafir) { const alinan = new Set(faal().map(([, x]) => x.ogr).filter(Boolean)); m.sec = G.liste.filter((x) => !alinan.has(x.id)); }
  if (o.ogr) m.ogr = o.ogr;
  ch.gonder(m);
}
function yayinla() {
  if (!ch || !G) return; if (G.ts && G.ts.kam) Kamera.host.ciz();
  const m = { t: 'st', ph: G.ph, qi: G.qi, qn: G.sorular.length };
  const bk = Object.entries(G.oy).filter(([, o]) => o.bek); if (bk.length) m.bek = Object.fromEntries(bk.map(([id, o]) => [id, o.top]));
  if (G.takim) m.takim = takimYayin();
  if (G.ts) m.ts = tsYayin();
  if (G.ph === 'lobi') m.oy = oyuncuListesi();
  if (G.ph === 'hazir') { m.cift = ciftMi(); m.konu = G.sorular[G.qi].konu; }
  if (G.ph === 'oku') { m.soru = G.sorular[G.qi].t; m.kalan = Math.max(0, G.okuBitis - Date.now()); m.cift = ciftMi(); }
  if (G.ph === 'soru') { const q = G.sorular[G.qi]; m.soru = q.t; if (!G.ts) m.sik = q.o; m.kalan = Math.min(G.sure * 1000, Math.max(0, G.qBas + G.sure * 1000 - Date.now())); m.cift = ciftMi(); }
  if (G.ph === 'son') m.rozet = rozetHesapla();
  if (G.ph === 'sira' || G.ph === 'son') m.oy = oyuncuListesi();
  if (G.ph === 'cevap' || G.ph === 'sira' || G.ph === 'son') { m.sonuc = G.sonuc; if (G.ph === 'cevap' && !(G.ts && !G.ts.acik)) { const q = G.sorular[G.qi]; m.dogru = q.c; m.dogruMetin = q.o[q.c]; m.why = q.why; } }
  ch.gonder(m);
}

function siraHesapla() {
  const l = oyunda().sort((a, b) => b[1].top - a[1].top || (a[1].sureT || 0) - (b[1].sureT || 0) || a[1].ad.localeCompare(b[1].ad, 'tr'));
  l.forEach(([id, o], i) => { o.onceki = o.sira || 0; o.sira = i + 1; });
  return l;
}
/* seri bonusu: üst üste 2., 3., 4. ve sonraki doğrularda soru puanının %10, %20, %30'u */
function seriBonus(seri, taban) { return Math.max(1, Math.round(taban / 10)) * Math.min(3, seri - 1); }
function ciftMi() { return !!G.cift && G.qi === G.sorular.length - 1 && G.sorular.length > 1; }
function okumaSuresi() { return ((G && G.okuSure) || 10) * 1000; } // Soru süresi: şıklardan önce soru tek başına (Yarışma başlat'ta 5-15 sn, varsayılan 10)
let akisT = null;
function soruBaslat() {
  clearTimeout(akisT); clearInterval(tick);
  if (G.ts) return tsTur();
  G.qi++; G.ph = 'hazir'; G.cv = {}; kaydet(); Muzik.dur();
  goster(); yayinla(); Ses.basla();
  akisT = setTimeout(okuBaslat, 3200);
}
function okuBaslat() {
  G.ph = 'oku'; G.okuBitis = Date.now() + okumaSuresi(G.sorular[G.qi].t); kaydet();
  goster(); yayinla();
  akisT = setTimeout(sikBaslat, G.okuBitis - Date.now());
}
function sikBaslat() {
  if (G.ts) return tsSoru();
  G.ph = 'soru'; G.qBas = Date.now() + 300; kaydet();
  goster(); yayinla(); Ses.ton(880, 0.15, 'triangle', 0.15); Muzik.cal('soru');
  const qi = G.qi; // deneme oyuncuları birkaç saniye içinde rastgele cevap verir (%60 doğru)
  Object.entries(G.oy).filter(([, o]) => o.bot && !o.ben).forEach(([id]) => setTimeout(() => {
    if (!G || G.ph !== 'soru' || G.qi !== qi) return; const q = G.sorular[qi];
    const c = Math.random() < 0.6 ? q.c : Math.floor(Math.random() * q.o.length);
    mesaj({ t: 'cvp', id, qi, c });
  }, 1500 + Math.random() * G.sure * 600));
  clearInterval(tick);
  let son = -1;
  tick = setInterval(() => {
    const k = Math.max(0, Math.ceil((G.qBas + G.sure * 1000 - Date.now()) / 1000));
    const r = $('#rk'); if (r) r.textContent = k;
    const c = $('#rc'); if (c) c.style.strokeDashoffset = 314 * (1 - Math.max(0, G.qBas + G.sure * 1000 - Date.now()) / (G.sure * 1000));
    if (k !== son && k <= 5 && k > 0) Ses.tik(); son = k;
    if (k <= 0) cevapla();
  }, 200);
}
function cevapla(erken) { // erken: yönetici süreyi bitirdi
  if (G.ph !== 'soru') return; clearInterval(tick);
  if (G.ts) return tsCevapla(erken);
  const q = G.sorular[G.qi];
  G.sonuc = {};
  for (const [id, o] of oyunda()) {
    const c = G.cv[id];
    let ok = null, p = 0;
    if (c) {
      ok = c.c === q.c; o.bos = 0;
      o.sureT = (o.sureT || 0) + c.ms; o.cevapSay = (o.cevapSay || 0) + 1;
      if (ok) { o.seri++; o.dogru++; o.dogruMs = (o.dogruMs || 0) + c.ms; o.enSeri = Math.max(o.enSeri || 0, o.seri); const taban = +G.pmod || 10; p = (G.pmod === 'hiz' ? Math.round(10 * (1 - Math.min(1, c.ms / (G.sure * 1000)) / 2)) : taban) + (G.bonus === false ? 0 : seriBonus(o.seri, taban)); if (ciftMi()) p *= 2; }
      else o.seri = 0;
    } else { o.seri = 0; o.sureT = (o.sureT || 0) + G.sure * 1000; bosSay(o, erken); }
    o.top += p; o.son = { ok, p };
    if (!o.bot) G.kayit.push({ no: o.no, ogrenci_id: o.ogr || '', uye: o.uye || '', rumuz: o.ad, soru_no: G.qi + 1, konu: q.konu || '', soru: q.t, dogru_mu: !!ok, cevap_verdi: !!c, ms: c ? c.ms : null });
  }
  beklemeyeAl(); if (G.takim) takimPuanla(q);
  const eskiLider = Object.entries(G.oy).find(([, o]) => o.sira === 1)?.[0];
  const l = siraHesapla();
  G.liderDegisti = !!(eskiLider && l[0] && l[0][0] !== eskiLider && l[0][1].top > 0);
  l.forEach(([id, o], i) => { const ust = l[i - 1]; G.sonuc[id] = [o.son.ok, o.son.p, o.top, o.sira, o.onceki, o.seri, o.dogru, ust ? ust[1].ad : '', ust ? ust[1].top - o.top : 0]; });
  const bilen = Object.values(G.cv).filter((c) => c.c === q.c).length;
  G.ist[G.qi] = { bilen, cevap: Object.keys(G.cv).length, kisi: oyunda().length };
  G.ph = 'cevap'; kaydet(); Muzik.dur(); Ses.gong(); goster(); yayinla();
}
async function ileri() {
  if (!G) return;
  if (G.ph === 'lobi') {
    if (G.takim) { const bos = G.takim.map((_, i) => i).filter((i) => !takimUye(i).length); if (bos.length) return toast(`${bos.map(takimAdi).join(', ')} takımında kimse yok. Her takımda en az bir kişi olmalı.`); }
    if (!Object.values(G.oy).some((o) => !o.bot)) { if (!(await onay(`Henüz katılan yok. Prova yapmak ister misin? ${G.ts ? 'Cevabı ekrana yazarak' : 'Şıklara tıklayarak'} sen de cevap verebilirsin.`, 'Prova yap'))) return; G.prova = true; G.oy.prova = { ad: 'Sen (prova)', av: '🎤', top: 0, seri: 0, dogru: 0, sira: 0, bot: true, ben: true }; takimaKat('prova'); } soruBaslat(); }
  else if (G.ph === 'hazir' || G.ph === 'oku') { clearTimeout(akisT); sikBaslat(); }
  else if (G.ph === 'soru') cevapla(true);
  else if (G.ts && ['cevap', 'sira', 'ozet'].includes(G.ph)) tsIleri();
  else if (G.ph === 'cevap') { G.ph = 'sira'; G.kisiGor = false; kaydet(); goster(); yayinla(); }
  else if (G.ph === 'sira') { if (G.qi + 1 < G.sorular.length) soruBaslat(); else { G.ph = 'son'; G.podKisi = false; kaydet(); goster(); yayinla(); } }
  else if (G.ph === 'son' && G.takim && !G.podKisi) { G.podKisi = true; havaiFisekDur(); kaydet(); goster(); }
  else if (G.ph === 'son') { G.ph = 'rozet'; kaydet(); goster(); }
  else if (G.ph === 'rozet') { G.ph = 'tekrar'; kaydet(); goster(); }
}

/* ---------- ekranlar ---------- */
function goster() {
  APP.classList.toggle('kOrt', !!(G.ts && G.ts.kam) && ['soru', 'cevap', 'ozet'].includes(G.ph));
  APP.classList.toggle('tsZ', !!G.ts); // Pasaparola'nın zemini krem
  const yc = $('#cikis'); if (yc) yc.hidden = false; sesCiz(); bekCiz(); const hb = $('#hesapB'); if (hb) hb.hidden = true; const lb = $('#lider'); if (lb) lb.hidden = !izin('lider');
  if (G.ph === 'lobi') lobi();
  else if (G.ph === 'soru') soruEkrani();
  else if (G.ph === 'cevap') cevapEkrani();
  else if (G.ph === 'sira') siraEkrani();
  else if (G.ph === 'ozet') tsOzetEkrani();
  else if (G.ph === 'son') sonEkrani();
  else if (G.ph === 'hazir') hazirEkrani();
  else if (G.ph === 'oku') okuEkrani();
  else if (G.ph === 'tekrar') tekrarEkrani();
  else if (G.ph === 'rozet') rozetEkrani();
}
function katilmaLinki() { const u = new URL(KOK, location.href); u.search = ''; u.hash = ''; if (YEREL) u.searchParams.set('yerel', '1'); u.searchParams.set('kod', G.kod); return u.toString(); }
function qrSvg(t) { try { const q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { return ''; } }

function lobi() {
  Muzik.cal('lobi');
  const l = oyuncuListesi(), link = katilmaLinki(), kisa = link.replace(/^https?:\/\//, '').replace(/\?.*$/, '');
  E.innerHTML = `<div class="lobi2">
    <div class="lbSol"><div class="lbBas">${G.takim ? 'Takımlar' : 'Katılanlar'}</div>
      <div class="oy${G.takim ? ' tkOy' : ''}" id="oy">${G.takim ? takimLobi() : l.map(([id, ad, av]) => `<span data-id="${id}"><i>${av}</i>${esc(ad)}${G.oy[id] && G.oy[id].uye ? ' <em class="uyeI" title="Kayıtlı yarışmacı">✓</em>' : ''}${G.liste && G.oy[id] && !G.oy[id].ogr && !G.oy[id].bot ? ' <em class="bek">ad seçiyor</em>' : ''}<button class="cik" title="${esc(ad)} yarışmadan çıkar" aria-label="${esc(ad)} çıkar">✕</button></span>`).join('') || '<p class="lbBos">Henüz kimse yok. Kodu yazan burada görünür.</p>'}</div>
    </div>
    <div class="lbOrta">
      <div class="lbHos"><div class="lbHosY">Hoş geldiniz!</div><div class="lbLale"><img class="laleDans" src="${KOK}karakter/lale-dans.webp" alt="" draggable="false"></div></div>
      <div class="lbKod"><span>Yarışma kodu</span><div class="k pop">${G.kod}</div></div>
      <div class="qr pop" title="Büyütmek için tıkla">${qrSvg(link)}</div>
    </div>
    <div class="lbSag">
      <div class="say">${l.length} kişi</div>
      ${G.takim && l.length > 1 ? '<button class="btn" id="tkD">🔀 Takımları yeniden dağıt</button>' : ''}
      <button class="btn" id="bot">🤖 ${G.takim ? 'Her takıma deneme oyuncusu' : 'Deneme oyuncusu ekle'}</button>
      ${Object.values(G.oy).some((o) => o.bot) ? '<button class="btn" id="botSil">🧹 Deneme oyuncularını kaldır</button>' : ''}
      <button class="btn ana" id="bas">${l.length ? 'Başlat' : 'Prova yap'}</button>
      <div style="font-weight:700;opacity:.8;font-size:14px">${G.ts ? `📿 ${esc(G.ts.ad)}<br>${G.sorular.length} harf` : `${G.sorular.length} soru`}, ${G.sure} sn</div>
    </div>
    <div class="lbLink"><img src="${KOK}logo.png" alt=""><span>Telefondan ya da bilgisayardan gir:</span><b>${esc(kisa)}</b></div>
  </div>`;
  $('#bas').onclick = ileri;
  const bs = $('#botSil'); if (bs) bs.onclick = () => { Object.keys(G.oy).forEach((id) => { if (G.oy[id].bot) delete G.oy[id]; }); takimDenkle(); kaydet(); lobi(); yayinla(); };
  $('#bot').onclick = () => { for (let k = 0; k < (G.takim ? G.takim.length : 1); k++) { const adlar = ['Neşeli Kedi', 'Hızlı Tavşan', 'Bilge Baykuş', 'Minik Arı', 'Cesur Aslan', 'Uykucu Panda']; const n = Object.values(G.oy).filter((o) => o.bot).length; const ad = adlar[n % adlar.length] + (n >= adlar.length ? ' ' + (n + 1) : ''); const id = 'bot' + n + Math.random().toString(36).slice(2, 5); G.oy[id] = { ad, av: AVATAR[(n * 5) % AVATAR.length], top: 0, seri: 0, dogru: 0, sira: 0, bot: true }; takimaKat(id); } kaydet(); Ses.giris(); lobi(); yayinla(); };
  const td = $('#tkD'); if (td) td.onclick = () => { takimDagit(); kaydet(); lobi(); yayinla(); };
  $('.qr').onclick = () => { const d = document.createElement('div'); d.className = 'qrbuyuk'; d.innerHTML = `<div class="qr">${qrSvg(link)}</div><div class="k">${G.kod}</div><p>Kapatmak için dokun</p>`; d.onclick = () => d.remove(); document.body.appendChild(d); };
  $('#oy').onclick = async (e) => {
    const tt = e.target.closest('.tkT'); if (tt) { const o = G.oy[tt.closest('span').dataset.id]; if (o) { o.tk = (o.tk + 1) % G.takim.length; G.tkEl = true; kaydet(); lobi(); yayinla(); } return; }
    if (!e.target.closest('.cik')) return; const s = e.target.closest('span'); if (!s) return; const id = s.dataset.id; if (!(await onay(G.oy[id].ad + ' yarışmadan çıkarılsın mı?', 'Çıkar'))) return; delete G.oy[id]; (G.atilan ||= []).push(id); ch.gonder({ t: 'red', id, neden: 'Yarışma yöneticisi seni çıkardı.' }); takimDenkle(); kaydet(); lobi(); yayinla(); };
}

function sikHtml(q, cevapModu) {
  const say = q.o.map(() => 0); Object.values(G.cv).forEach((c) => say[c.c]++);
  const top = Math.max(1, Object.values(G.cv).length);
  return `<div class="opts n${q.o.length}">${q.o.map((s, i) => `<div class="o up ${cevapModu ? (i === q.c ? 'ok' : 'dim') : ''}" style="--i:${i};background:${SIK[i].r}">
    ${cevapModu ? `<div class="fill" data-w="${(say[i] / top) * 100}"></div>` : ''}<span class="s">${SIK[i].s}</span><span class="t">${esc(s)}</span>${cevapModu ? `<span class="n">${say[i]}</span>` : ''}</div>`).join('')}</div>`;
}
function hazirEkrani() {
  const q = G.sorular[G.qi], T = G.ts;
  E.innerHTML = `<div class="center"><div class="pill pop">${T ? `📿 ${esc(T.ad)}, ${T.tur === 1 ? T.sira.length + ' harf' : `2. tur: pas geçilen ${T.sira.length} harf, ${G.sure} saniye`}` : `Soru ${G.qi + 1} / ${G.sorular.length}${q.konu ? ', ' + esc(q.konu) : ''}`}</div>
    ${ciftMi() ? '<div class="cift pop">Son soru! Puanlar ×2</div>' : ''}
    <div class="geri nab" id="geri">3</div><div style="font:800 clamp(22px,2.2vw,36px) var(--body)">Hazır ol!</div></div>`;
  let n = 3; const t = setInterval(() => { n--; const g = $('#geri'); if (!g || n <= 0 || G.ph !== 'hazir') return clearInterval(t); g.textContent = n; g.classList.remove('nab'); void g.offsetWidth; g.classList.add('nab'); Ses.tik(); }, 1000);
}
function okuEkrani() {
  const q = G.sorular[G.qi], ms = Math.max(0, G.okuBitis - Date.now());
  E.innerHTML = `<div class="qh"><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length}</span>${ciftMi() ? '<span class="pill">×2</span>' : ''}</div>
  <div class="center"><div class="qt pop" style="max-width:92%">${esc(q.t)}</div>
  <div class="okubar"><i style="animation-duration:${ms}ms"></i></div><div style="font-weight:800;opacity:.85">Soruyu oku, şıklar birazdan geliyor...</div></div>`;
}
function tekrarEkrani() {
  const l = G.sorular.map((q, i) => ({ q, i, s: G.ist[i] })).filter((x) => x.s && x.s.cevap).sort((a, b) => a.s.bilen / a.s.cevap - b.s.bilen / b.s.cevap).slice(0, 3);
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(36px,4vw,64px)">Birlikte tekrar edelim</h1>
  <div class="tekrar">${l.map((x, k) => `<div class="tk up" style="--i:${k}"><div class="tq">${esc(x.q.t)}</div><div class="ta">✓ ${esc(x.q.o[x.q.c])}</div>${x.q.why ? `<div class="tw">💡 ${esc(x.q.why)}</div>` : ''}<div class="tp">${x.s.bilen} / ${x.s.cevap} kişi bildi</div></div>`).join('') || '<p style="text-align:center">Tekrar edilecek soru yok.</p>'}</div>
  <div style="display:flex;justify-content:space-between;margin-top:auto"><button class="btn" id="geriP">‹ Podyuma dön</button><button class="btn ana" id="yeni">Yeni yarışma</button></div>`;
  $('#geriP').onclick = () => { G.ph = 'son'; kaydet(); goster(); };
  $('#yeni').onclick = () => $('#cikis').click();
}
function soruEkrani() {
  if (G.ts) return tsSoruEkrani();
  const q = G.sorular[G.qi];
  E.innerHTML = `<div class="qh"><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length}</span><span class="pill">Kod ${G.kod}</span></div>
  <div class="qt pop">${esc(q.t)}</div>
  <div class="mid">
    <div class="ring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="50" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="10"/><circle id="rc" cx="55" cy="55" r="50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="0"/></svg><b id="rk">${G.sure}</b></div>
    <div class="dusen" id="dusen">${Object.keys(G.cv).map((id) => G.oy[id] ? `<span class="dus">${G.oy[id].av}</span>` : '').join('')}</div>
    <div class="cnt"><b><span id="cvs">${beklenen().filter((id) => G.cv[id]).length}</span> / <span id="cvt">${beklenen().length}</span></b>kişi cevapladı</div>
  </div>
  ${sikHtml(q, false)}
  <div style="display:flex;justify-content:flex-end"><button class="btn" id="atla">Süreyi bitir</button></div>`;
  $('#atla').onclick = () => cevapla(true);
  if (G.oy.prova) {
    const ops = document.querySelectorAll('#E .opts .o, .opts .o');
    const sec = (i) => { ops.forEach((o, j) => o.classList.toggle(j === i ? 'secildi' : 'dim', true)); };
    if (G.cv.prova) sec(G.cv.prova.c);
    ops.forEach((o, i) => { o.classList.add('tik'); o.onclick = () => { if (G.ph !== 'soru' || G.cv.prova) return; sec(i); mesaj({ t: 'cvp', id: 'prova', qi: G.qi, c: i }); }; });
    E.insertAdjacentHTML('beforeend', '<p class="provaip">🎤 Prova: bir şıkka tıklayarak cevap ver</p>');
  }
}
function cevapEkrani() {
  if (G.ts) return tsCevapEkrani();
  const q = G.sorular[G.qi];
  const bilen = Object.entries(G.cv).filter(([, c]) => c.c === q.c).sort((a, b) => a[1].ms - b[1].ms).map(([id]) => G.oy[id]).filter(Boolean);
  E.innerHTML = `<div class="qh"><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length}</span><span class="pill">${bilen.length} kişi bildi</span></div>
  <div class="qt" style="font-size:clamp(24px,2.8vw,46px)">${esc(q.t)}</div>
  ${sikHtml(q, true)}
  ${q.why ? `<div class="why up" style="--i:4">💡 ${esc(q.why)}</div>` : ''}
  ${G.takim ? `<div class="tkC">${G.takim.map((t, i) => `<span style="--tk:${TAKIMLAR[i].r}">${takimAdi(i)} <b>${t.bil} / ${t.n}</b>${t.bn ? ' 🤝' : ''}</span>`).join('')}</div>` : ''}
  <div class="bil">${bilen.slice(0, 12).map((o, i) => `<span class="up" style="--i:${i + 5}">${i === 0 ? '⚡ ' : ''}${o.av} ${esc(o.ad)}</span>`).join('')}${bilen.length > 12 ? `<span>+${bilen.length - 12}</span>` : ''}</div>
  <div style="display:flex;justify-content:flex-end;margin-top:auto"><button class="btn ana" id="il">${G.takim ? 'Takımlar' : 'Sıralama'}</button></div>`;
  setTimeout(() => document.querySelectorAll('.fill').forEach((f) => (f.style.width = f.dataset.w + '%')), 300);
  $('#il').onclick = ileri;
}
function siraEkrani(bitis) { // bitis: Pasaparola'nın podyumundan açılan son sıralama, son harfin puan ve sıra hareketi gösterilmez
  if (G.takim && !G.kisiGor) return takimSira();
  const l = oyunda().map(([, o]) => o).sort((a, b) => a.sira - b.sira), n = l.length;
  const son = G.ts ? tsSonra() === 'son' : G.qi + 1 >= G.sorular.length;
  const tirmanan = l.filter((o) => o.onceki && o.onceki - o.sira >= 2).sort((a, b) => (b.onceki - b.sira) - (a.onceki - a.sira))[0];
  const bant = bitis ? '' : G.liderDegisti ? `🏁 Lider değişti! ${esc(l[0].av)} ${esc(l[0].ad)} 1. sıraya çıktı` : tirmanan ? `🚀 ${esc(tirmanan.ad)} ${tirmanan.onceki - tirmanan.sira} sıra yükseldi!` : l[0] && l[0].top ? `👑 ${esc(l[0].ad)} zirvede` : '';
  // kalabalıkta (12+ kişi, geniş ekran) kule iki sütun olur; satır boyu kalan yüksekliğe göre
  const iki = n > 12 && innerWidth > 820, R = iki ? Math.ceil(n / 2) : n;
  const rh = Math.max(iki ? 22 : 30, Math.min(64, Math.floor((innerHeight * (bant ? 0.62 : iki ? 0.7 : 0.66)) / Math.max(1, R)) - 6));
  E.innerHTML = `<div class="qh"><h1 style="font-size:clamp(32px,3.4vw,56px)">Sıralama</h1><span class="pill">${bitis ? `📿 ${esc(G.ts.ad)}` : G.ts ? tsNerede() : `Soru ${G.qi + 1} / ${G.sorular.length} sonrası`}</span></div>
  ${bant ? `<div class="bant">${bant}</div>` : ''}
  <div class="kule ${iki ? 'iki' : ''}" id="kule" style="--rh:${rh}px;--R:${R}">${l.map((o, i) => {
    const mv = bitis ? `<span class="mv"></span>` : o.onceki && o.onceki !== o.sira ? (o.onceki > o.sira ? `<span class="mv u">▲${o.onceki - o.sira}</span>` : `<span class="mv d">▼${o.sira - o.onceki}</span>`) : '<span class="mv"></span>';
    const p = o.son && !bitis ? o.son.p : 0;
    return `<div class="kr ${i === 0 ? 'ilk' : ''}" data-o="${(!bitis && o.onceki) || o.sira}" data-s="${o.sira}"><span class="no">${o.sira}</span><span class="av">${o.av}</span><span class="ad">${G.takim ? TAKIMLAR[o.tk].s + ' ' : ''}${esc(o.ad)}${o.seri >= 3 ? ' 🔥' : ''}</span>${mv}<span class="art ${p || bitis ? '' : 'yok'}">${bitis ? '✓\u00a0' + o.dogru : p ? '+' + p : '·'}</span><span class="p" data-from="${o.top - p}" data-to="${o.top}">${o.top - p}</span></div>`;
  }).join('')}</div>
  <div class="tkAlt">${G.takim ? '<button class="btn" id="tkG">‹ Takımlar</button>' : bitis ? '<button class="btn" id="geriP">‹ Podyum</button>' : '<span></span>'}<button class="btn ana" id="il">${bitis ? 'Rozetler 🎖️' : son ? 'Sonuçlar 🏆' : G.ts ? tsDugme() : 'Sonraki soru'}</button></div>`;
  const tg = $('#tkG'); if (tg) tg.onclick = () => { G.kisiGor = false; siraEkrani(); };
  // F1 kulesi: satırlar eski sıradan yeni sıraya kayar, puanlar sayarak artar
  const rows = [...document.querySelectorAll('#kule .kr')];
  const sw = iki && rows[0] ? rows[0].getBoundingClientRect().width + 14 : 0; // iki sütunda sütun aralığı
  const yer = (k) => (iki ? [Math.floor((k - 1) / R), (k - 1) % R] : [0, k - 1]);
  rows.forEach((r) => { const [c0, y0] = yer(+r.dataset.o), [c1, y1] = yer(+r.dataset.s); r.style.transition = 'none'; r.style.transform = `translate(${(c0 - c1) * sw}px, ${(y0 - y1) * (rh + 6)}px)`; });
  setTimeout(() => {
    rows.forEach((r, i) => { r.style.transition = `transform 1.1s cubic-bezier(.3,1.25,.5,1) ${i * 40}ms`; r.style.transform = ''; });
    document.querySelectorAll('#kule .p').forEach((el) => { const a = +el.dataset.from, b = +el.dataset.to; if (a === b) return; const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(a + (b - a) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    if (G.liderDegisti && !bitis) Ses.fanfar(); else Ses.ton(660, 0.2, 'triangle', 0.15);
  }, 500);
  $('#il').onclick = ileri; if (bitis) $('#geriP').onclick = goster;
}
function rozetHesapla() {
  const l = oyunda(), R = {};
  const ver = (id, r) => { if (id) (R[id] ||= []).push(r); };
  const ilk = l.find(([, o]) => o.sira === 1); if (ilk && ilk[1].top > 0) ver(ilk[0], '🏆 Şampiyon');
  const hiz = l.filter(([, o]) => o.dogru > 0).sort((a, b) => a[1].dogruMs / a[1].dogru - b[1].dogruMs / b[1].dogru)[0]; if (hiz) ver(hiz[0], '⚡ Şimşek');
  const seri = l.filter(([, o]) => (o.enSeri || 0) >= 2).sort((a, b) => b[1].enSeri - a[1].enSeri)[0]; if (seri) l.filter(([, o]) => o.enSeri === seri[1].enSeri).forEach(([id]) => ver(id, '🔥 Seri ustası'));
  l.filter(([, o]) => (o.cevapSay || 0) >= G.sorular.length).forEach(([id]) => ver(id, '🌱 Pes etmeyen'));
  const gel = l.filter(([, o]) => o.ogr && G.onceki && G.onceki[o.ogr] != null).map(([id, o]) => [id, Math.round((100 * o.dogru) / G.sorular.length) - G.onceki[o.ogr]]).filter(([, f]) => f >= 10).sort((a, b) => b[1] - a[1])[0];
  if (gel) ver(gel[0], '📈 En çok gelişen');
  kazananTakimlar().forEach((i) => takimUye(i).forEach(([id]) => ver(id, '🤝 Kazanan takım')));
  return R;
}
function rozetEkrani() {
  const R = rozetHesapla(), tur = [['🏆 Şampiyon', 'En yüksek puan'], ['⚡ Şimşek', 'Doğrularını en hızlı veren'], ['🔥 Seri ustası', 'Üst üste en çok bilen'], ['🌱 Pes etmeyen', 'Hiç soru kaçırmayan'], ['📈 En çok gelişen', 'Önceki yarışmalarına göre en çok ilerleyen'], ...(G.takim ? [['🤝 Kazanan takım', 'Birlikte en yüksek puan']] : [])];
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(40px,4.4vw,72px)">🎖️ Rozetler</h1>
  <div class="rozetler">${tur.map(([r, acik], k) => { const kim = Object.entries(R).filter(([, rs]) => rs.includes(r)).map(([id]) => G.oy[id]).filter(Boolean); return `<div class="rz up" style="--i:${k}"><div class="rb">${r}</div><div class="ra">${acik}</div><div class="rk">${kim.length ? kim.slice(0, 12).map((o) => `<span>${o.av} ${esc(o.ad)}</span>`).join('') + (kim.length > 12 ? `<span>+${kim.length - 12}</span>` : '') : '<span class="bos">Bu sefer kimse</span>'}</div></div>`; }).join('')}</div>
  <div style="display:flex;justify-content:space-between;margin-top:auto"><button class="btn" id="geriP">‹ Podyum</button><button class="btn ana" id="il">Zorlanılan soruları tekrar et</button></div>`;
  $('#geriP').onclick = () => { G.ph = 'son'; kaydet(); goster(); };
  $("#il").onclick = ileri; Ses.basla(); setTimeout(() => konfeti(80), 300);
}
async function sonucKaydet() {
  if (!G || G.kaydedildi || G.prova) return;
  const gercek = Object.values(G.oy).filter((o) => !o.bot);
  if (!gercek.length) return;
  const R = rozetHesapla();
  // beklemede kalan: cevap verdiyse sonucu en sonda kaydolur, hiç vermediyse (yanlış hesap) kaydolmaz
  const kal = Object.entries(G.oy).filter(([, o]) => !o.bot && o.bek && yaniti(o)).sort((a, b) => b[1].top - a[1].top), oyn = faal(), l = [...oyn.filter(([, o]) => !o.bot).map(([id, o]) => [id, o, o.sira]), ...kal.map(([id, o], i) => [id, o, oyn.length + i + 1])], yok = new Set(Object.values(G.oy).filter((o) => o.bek && !yaniti(o)).map((o) => o.no));
  const veri = { kod: G.kod, sinif: SINIF, konular: [...new Set(G.sorular.map((q) => q.konu))], soru_sayisi: G.sorular.length, puan_modu: G.pmod,
    sonuclar: l.map(([id, o, sira]) => ({ ogrenci_id: o.ogr || '', uye: o.uye || '', rumuz: o.ad, puan: o.top, dogru: o.dogru, cevaplanan: o.cevapSay || 0, sira, rozetler: R[id] || [], sure_ms: o.sureT || 0 })),
    cevaplar: G.kayit.filter((x) => !x.no || !yok.has(x.no)).map(({ no, ...x }) => x) };
  G.kaydedildi = true; kaydet(); // tekrar tekrar kaydedilmesin; asıl güvence bekleyen kayıt
  bekleyenYaz(veri); bekleyenGonder();
}
/* kayıt güvenliği: sonuç önce tarayıcıya yazılır, buluta gidince silinir; 3 deneme, olmazsa ekranda tekrar butonu kalır */
const BEK_KEY = 'yarisma-bekleyen-sonuc';
function bekleyenOku() { try { return JSON.parse(localStorage.getItem(BEK_KEY) || 'null'); } catch (e) { return null; } }
function bekleyenYaz(v) { try { v ? localStorage.setItem(BEK_KEY, JSON.stringify(v)) : localStorage.removeItem(BEK_KEY); } catch (e) {} }
let bekGonderiliyor = false;
async function bekleyenGonder(elle) {
  const veri = bekleyenOku(); if (!veri || bekGonderiliyor || !SIR) return;
  bekGonderiliyor = true; bekButon(false);
  for (let i = 0; i < (elle ? 1 : 3); i++) {
    try { await Veri.rpc('sonuc_kaydet', { s: SIR, veri }); bekleyenYaz(null); bekGonderiliyor = false; PS.gecmis = null; toast('✓ Sonuçlar geçmişe kaydedildi'); return; }
    catch (e) { if (i < (elle ? 0 : 2)) await new Promise((r) => setTimeout(r, [2000, 5000][i])); else toast('Sonuçlar kaydedilemedi: ' + e.message); }
  }
  bekGonderiliyor = false; bekButon(true);
}
function bekButon(goster) {
  let b = document.getElementById('bekBtn');
  if (!goster) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'bekBtn'; b.type = 'button'; document.body.appendChild(b); b.onclick = () => bekleyenGonder(true); }
  b.textContent = 'Kaydedilemedi. Sonuçları tekrar kaydet';
}
function sonEkrani() {
  if (G.takim && !G.podKisi) return takimPodyum();
  Muzik.dur(); sonucKaydet();
  const l = oyunda().map(([, o]) => o).sort((a, b) => a.sira - b.sira);
  const p = [l[1], l[0], l[2]]; const h = [.73, 1, .55], bg = ['#EEF0F5', '#FFD54F', '#F6B88E'], no = [2, 1, 3], gec = [3.2, 6, 0.8];
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(44px,5vw,84px)">${G.takim ? '⭐ Günün en iyileri' : '🏆 Kazananlar'}</h1>
  <div class="pod">${p.map((o, i) => o ? `<div class="c"><div class="a pop" style="animation-delay:${gec[i] + .4}s">${o.av}</div><div class="nm up" style="animation-delay:${gec[i] + .4}s">${esc(o.ad)}</div>
    <div class="st" style="--k:${h[i]};background:${bg[i]};animation-delay:${gec[i]}s">${no[i]}<small>${o.top} puan, ${o.dogru} doğru</small></div></div>` : '<div class="c"></div>').join('')}</div>
  ${l.length > 3 ? `<div class="rest up" style="animation-delay:7s">${l.slice(3, 40).map((o) => `<span>${o.av} ${esc(o.ad)}, ${o.dogru} doğru</span>`).join('')}</div>` : ''}
  <div style="display:flex;justify-content:flex-end;gap:12px">${G.ts ? '<button class="btn up" id="sonS" style="animation-delay:7.5s">Sıralama</button>' : ''}<button class="btn ana up" id="tk" style="animation-delay:7.5s">Rozetler 🎖️</button></div>
  <div class="kSahne sol up" style="animation-delay:6s">${karakter('kirmizi', 'dans', 'Tebrikler!')}</div><div class="kSahne sag kSahneUst up" style="animation-delay:6.3s">${karakter('sari', 'dans')}</div>`;
  $('#tk').onclick = ileri; const sr = $('#sonS'); if (sr) sr.onclick = () => { havaiFisekDur(); siraEkrani(true); };
  Ses.podyum(gec); setTimeout(() => { if (G && G.ph === 'son') { Ses.fanfar(); havaiFisek({ sure: 11000, yogun: 1.3 }); } }, 6000);
}
/* ---------- Pasaparola (tesbih) ----------
   G.ts: {ad, pas, tur, sira: bu turun soruları, k: sıradaki, kalan: 2. tura kalanlar, sinif: çemberin renkleri, acik: cevap açıldı mı, gor: 1. turda yönetici cevabı büyük ekranda gösterdi mi}.
   o.ts: oyuncunun kendi tesbihi, harf başına bir işaret (d doğru, y yanlış, p 2. tura kaldı, b boş, - sorulmadı).
   1. turda cevap büyük ekranda birebirde (tek yarışmacı) ve herkes bildiyse kendiliğinden görünür; öbür toplu yarışmada herkes sonucunu telefonunda görür, yönetici isterse gösterir.
   1. turda pas geçen olursa cevap açılmaz; o harf 2. turda, yanıtlamamış olanlara yeniden sorulur ve bitince cevabı her zaman görünür, çünkü bir daha dönülmez.
   Son harften sonra, podyumdan önce (ph 'ozet') herkesin bildikleri dışındaki cevaplar tesbihin çevresinde, harfinin yanında durur. Puanı aynıdır, T.yarim işaretliyse yarısıdır; bonus yalnız 1. turdadır. */
const tsD = (o) => (o.ts ||= '-'.repeat(G.sorular.length));
const tsKoy = (o, i, x) => { const d = tsD(o); o.ts = d.slice(0, i) + x + d.slice(i + 1); };
const tsHak = (id, i = G.qi) => !'dy'.includes(tsD(G.oy[id])[i]);
const tsHakli = (i = G.qi) => oyunda().map(([id]) => id).filter((id) => tsHak(id, i));
const tsKalanSira = () => G.ts.sira.slice(G.ts.k + 1).filter((i) => tsHakli(i).length); // çıkanlar yüzünden soracak kimse kalmayan harf atlanır
const tsSonra = () => (tsKalanSira().length ? 'harf' : G.ts.tur === 1 && G.ts.kalan.some((i) => tsHakli(i).length) ? 'tur' : 'son');
const tsNerede = () => `${G.ts.tur > 1 ? '2. tur, ' : ''}${G.ts.k + 1} / ${G.ts.sira.length} harf`;
const tsDugme = () => (tsSonra() === 'tur' ? `2. tur (${G.ts.kalan.length} harf)` : 'Sonraki harf');
function tsYayin() { const T = G.ts; return { ad: T.ad, kam: !!T.kam && !bitti(), kk: T.kam ? Kamera.host.yer() : null, yarim: !!T.yarim, tur: T.tur, k: T.k, kn: T.sira.length, pas: !!T.pas && T.tur === 1, acik: !!T.acik, h: G.sorular.map((q) => q.h), d: Object.fromEntries(Object.entries(G.oy).map(([id, o]) => [id, tsD(o)])) }; }
const tsBirebir = () => oyunda().length < 2;
const tsHepsi = () => oyunda().every(([, o]) => tsD(o)[G.qi] === 'd'); // yarışmadaki herkes bu harfi bildi
function tsTur() { const T = G.ts; T.acik = T.gor = false; G.qi = T.sira[T.k]; G.ph = 'hazir'; G.cv = {}; kaydet(); Muzik.dur(); goster(); yayinla(); Ses.basla(); akisT = setTimeout(tsSoru, 3200); }
function tsSoru() {
  clearTimeout(akisT); clearInterval(tick);
  G.ts.acik = G.ts.gor = false; G.cv = {}; G.ph = 'soru'; G.qBas = Date.now() + 300; kaydet();
  goster(); yayinla(); Ses.ton(880, 0.15, 'triangle', 0.15); Muzik.cal('soru');
  const qi = G.qi, tur = G.ts.tur, q = G.sorular[qi]; // deneme oyuncuları: çoğu bilir, bazısı pas geçer
  tsHakli().filter((id) => G.oy[id].bot && !G.oy[id].ben).forEach((id) => setTimeout(() => {
    if (!G || G.ph !== 'soru' || G.qi !== qi) return; const z = Math.random();
    mesaj({ t: 'cvp', id, qi, tur, ...(tur === 1 && G.ts.pas && z > 0.9 ? { pas: true } : { y: z < 0.65 ? q.o[0] : 'bilmiyorum' }) });
  }, 1500 + Math.random() * Math.min(9000, G.sure * 600)));
  let son = -1;
  tick = setInterval(() => {
    const kalan = Math.max(0, G.qBas + G.sure * 1000 - Date.now()), k = Math.ceil(kalan / 1000), r = $('#rk');
    if (r) r.textContent = Math.min(G.sure, k); Tesbih.yay(kalan / (G.sure * 1000));
    if (k !== son && k <= 5 && k > 0) Ses.tik(); son = k;
    if (k <= 0) cevapla();
  }, 200);
}
function tsKayit(o, c) { const q = G.sorular[G.qi]; if (!o.bot) G.kayit.push({ no: o.no, ogrenci_id: o.ogr || '', uye: o.uye || '', rumuz: o.ad, soru_no: G.qi + 1, konu: q.konu || '', soru: q.t, dogru_mu: !!c && c.c === 0, cevap_verdi: !!c && !c.pas, yazilan: c && c.c === 1 ? c.y : '', ms: c && !c.pas ? c.ms : null }); }
function tsSinif() { const l = oyunda().map(([, o]) => o), d = l.filter((o) => tsD(o)[G.qi] === 'd').length; return d && d * 2 >= l.length ? 'd' : 'y'; } // sınıfın en az yarısı bildiyse yeşil
function tsCevapla(erken) {
  const T = G.ts, taban = +G.pmod || 10, hak = new Set(tsHakli());
  T.acik = !(T.tur === 1 && T.pas && Object.values(G.cv).some((c) => c.pas));
  for (const [id, o] of oyunda()) {
    if (!hak.has(id)) { o.son = { ok: null, p: 0 }; continue; }
    const c = G.cv[id]; let ok = null, p = 0; if (c) o.bos = 0; else bosSay(o, erken);
    if (c && !c.pas) {
      ok = c.c === 0; o.sureT = (o.sureT || 0) + c.ms; o.cevapSay = (o.cevapSay || 0) + 1;
      if (ok) { o.dogru++; o.dogruMs = (o.dogruMs || 0) + c.ms; if (T.tur === 1) { o.seri++; o.enSeri = Math.max(o.enSeri || 0, o.seri); } p = T.tur > 1 && T.yarim ? Math.ceil(taban / 2) : taban + (T.tur > 1 || G.bonus === false || o.seri < 2 ? 0 : seriBonus(o.seri, taban)); }
      else if (T.tur === 1) o.seri = 0;
      tsKoy(o, G.qi, ok ? 'd' : 'y'); tsKayit(o, c);
    } else {
      o.sureT = (o.sureT || 0) + (c ? c.ms : G.sure * 1000); if (!c && T.tur === 1) o.seri = 0; // pas seriyi bozmaz
      tsKoy(o, G.qi, T.acik ? 'b' : 'p'); if (T.acik) tsKayit(o, null);
    }
    o.top += p; o.son = { ok, p };
  }
  if (!T.acik) T.kalan.push(G.qi); beklemeyeAl();
  T.sinif[G.qi] = T.acik ? tsSinif() : 'p';
  const eskiLider = Object.entries(G.oy).find(([, o]) => o.sira === 1)?.[0], l = siraHesapla();
  G.liderDegisti = !!(eskiLider && l[0] && l[0][0] !== eskiLider && l[0][1].top > 0);
  G.sonuc = {}; l.forEach(([id, o], i) => { const ust = l[i - 1]; G.sonuc[id] = [o.son.ok, o.son.p, o.top, o.sira, o.onceki, o.seri, o.dogru, ust ? ust[1].ad : '', ust ? ust[1].top - o.top : 0]; });
  const v = Object.values(G.cv).filter((c) => !c.pas), e = G.ist[G.qi] || { bilen: 0, cevap: 0 };
  G.ist[G.qi] = { bilen: e.bilen + v.filter((c) => c.c === 0).length, cevap: e.cevap + v.length, kisi: oyunda().length };
  G.ph = 'cevap'; kaydet(); Muzik.dur(); Ses.gong(); goster(); yayinla();
}
/* yönetici cevabı büyük ekranda gösterir; pas geçen varsa harf 2. tura kalmaz, cevabı herkese açılır */
function tsAc() {
  const T = G.ts; if (G.ph !== 'cevap') return; T.gor = true; if (T.acik) { kaydet(); return goster(); }
  Object.values(G.oy).forEach((o) => { if (tsD(o)[G.qi] === 'p') { tsKoy(o, G.qi, 'b'); tsKayit(o, null); } });
  T.kalan = T.kalan.filter((i) => i !== G.qi); T.acik = true; T.sinif[G.qi] = tsSinif(); kaydet(); goster(); yayinla();
}
function tsIleri() {
  const T = G.ts, n = tsSonra();
  if (n === 'harf') { const i = tsKalanSira()[0]; T.k = T.sira.indexOf(i); G.qi = i; return tsSoru(); }
  if (n === 'tur') { T.tur = 2; T.sira = T.kalan.filter((i) => tsHakli(i).length); T.kalan = []; T.k = 0; G.sure = Math.min(G.sure, Tesbih.TUR2); return tsTur(); }
  if (G.ph !== 'ozet' && tsOzet().length) { G.ph = 'ozet'; kaydet(); goster(); yayinla(); return; }
  Kamera.host.bitir(); T.kk = null; G.ph = 'son'; // podyumda kamera kapanır; telefon kamerasını durum mesajıyla kapatır
  G.podKisi = false; kaydet(); goster(); yayinla();
}
function tsSoruEkrani() {
  const q = G.sorular[G.qi], T = G.ts, kalan = Math.min(1, Math.max(0, (G.qBas + G.sure * 1000 - Date.now()) / (G.sure * 1000)));
  E.innerHTML = `<div class="tsE">${Tesbih.halka(G.sorular.map((x) => x.h), T.sinif, G.qi, Tesbih.soruIc(q.h, q.t), 100 * kalan)}${T.kam ? Kamera.host.serit(q.h, `<div class="s">${esc(q.t)}</div>`) : ''}
    <div class="tsY"><span class="pill">${tsNerede()}</span><span class="pill">Kod ${G.kod}</span><div class="sn" id="rk">${G.sure}</div>
      <div class="cnt"><b><span id="cvs">${beklenen().filter((id) => G.cv[id]).length}</span> / <span id="cvt">${beklenen().length}</span></b> kişi cevapladı</div>
      <div class="dusen" id="dusen">${Object.keys(G.cv).map((id) => (G.oy[id] ? `<span class="dus">${G.oy[id].av}</span>` : '')).join('')}</div>
      <div class="tsN">${T.tur > 1 ? 'Yalnız pas geçenler ve cevap yazmayanlar cevaplıyor' : `Cevabı telefonuna yaz${T.pas ? ', bilmiyorsan pas geç' : ''}`}</div>
      ${G.oy.prova && tsHak('prova') ? `<form class="tsP" id="tsPr"><input id="tsPi" autocomplete="off" aria-label="Prova cevabı" placeholder="${esc(q.h)}..."><button class="btn">Yaz</button></form>${T.pas && T.tur === 1 ? '<button class="btn" id="tsPp">Pas</button>' : ''}` : ''}
      <button class="btn" id="atla">Süreyi bitir</button></div></div>`;
  $('#atla').onclick = () => cevapla(true);
  const f = $('#tsPr'), pp = $('#tsPp'), ver = (x) => { if (G.ph !== 'soru' || G.cv.prova) return; mesaj({ t: 'cvp', id: 'prova', qi: G.qi, tur: T.tur, ...x }); if (G.cv.prova && f) { f.querySelectorAll('input,button').forEach((e) => (e.disabled = true)); if (pp) pp.disabled = true; } };
  if (f) { f.onsubmit = (e) => { e.preventDefault(); ver({ y: $('#tsPi').value }); }; if (!G.cv.prova) $('#tsPi').focus(); }
  if (pp) pp.onclick = () => ver({ pas: true });
}
function tsCevapEkrani() {
  const q = G.sorular[G.qi], T = G.ts, n = tsSonra(), hepsi = !tsBirebir() && tsHepsi(), pas = oyunda().filter(([, o]) => tsD(o)[G.qi] === 'p').length;
  const bilen = Object.entries(G.cv).filter(([, c]) => c.c === 0).sort((a, b) => a[1].ms - b[1].ms).map(([id]) => G.oy[id]).filter(Boolean);
  const gor = T.acik && (T.tur > 1 || T.gor || tsBirebir() || hepsi), gizli = !gor && !tsBirebir(), bas = gizli ? 'Cevaplar alındı' : 'Pas', alt = gizli ? q.t : 'Cevap 2. turda açılacak';
  const dug = gor ? '' : `<button class="btn tsA">${T.acik ? 'Cevabı göster' : 'Cevabı şimdi aç'}</button>`; // kutunun altında: kamera varsa soldaki kutunun, yoksa çemberin içinde
  E.innerHTML = `<div class="tsE">${Tesbih.halka(G.sorular.map((x) => x.h), T.sinif, G.qi, gor ? `${Tesbih.cevapIc(q.o[0], q.why)}<small style="font-weight:700">${esc(q.t)}</small>` : `<div class="h">${esc(q.h)}</div>${Tesbih.cevapIc(bas, alt)}${dug}`)}${T.kam ? Kamera.host.serit(q.h, gor ? `<div class="c">${esc(q.o[0])}</div><small>${esc(q.why || q.t)}</small>` : `<div class="c">${bas}</div><small>${esc(alt)}</small>`, dug) : ''}
    <div class="tsY"><span class="pill">${tsNerede()}</span><div class="tsN">${hepsi ? '🎉 Herkes bildi!' : bilen.length + ' kişi bildi'}${T.acik ? '' : `<br>${pas} kişi 2. turda deneyecek`}${gizli ? '<br><small>Herkes sonucunu telefonunda görüyor</small>' : ''}</div>
      <div class="bil">${bilen.slice(0, 10).map((o, i) => `<span class="up" style="--i:${i + 2}">${i ? '' : '⚡ '}${o.av} ${esc(o.ad)}</span>`).join('')}${bilen.length > 10 ? `<span>+${bilen.length - 10}</span>` : ''}</div>
      <button class="btn ana" id="il">${n !== 'son' ? tsDugme() : tsOzet().length ? 'Cevaplar 📿' : 'Sonuçlar 🏆'}</button></div></div>`;
  $('#il').onclick = ileri; E.querySelectorAll('.tsA').forEach((a) => (a.onclick = tsAc));
}
/* Podyumdan önce: herkesin bildikleri dışındaki cevaplar. Cevaba basınca sorusu tesbihin ortasında açılır */
const tsOzet = () => { const l = oyunda(); return G.sorular.map((_, i) => i).filter((i) => !l.every(([, o]) => tsD(o)[i] === 'd')); };
function tsOzetEkrani() {
  Muzik.dur(); sonucKaydet(); const S = G.sorular, l = tsOzet(), orta = `<div class="c">Cevaplar</div><small>${l.length} harf</small>`; // sonuç burada kaydolur: yönetici podyuma geçmeden kapatırsa kaybolmasın
  E.innerHTML = `<div class="tsE tsOz">${Tesbih.halka(S.map((q) => q.h), G.ts.sinif, -1, orta, null, S.map((q, i) => (l.includes(i) ? q.o[0] : null)))}
    <div class="ozL">${l.map((i) => `<button type="button" data-i="${i}" aria-pressed="false"><i class="tsH">${esc(S[i].h)}</i>${esc(S[i].o[0])}</button>`).join('')}</div><button class="btn ana" id="il">Sonuçlar 🏆</button></div>`;
  let sec = -1; const ic = E.querySelector('.ts .ic'), bn = E.querySelectorAll('.ts .bn');
  const ac = (i) => { sec = sec === i ? -1 : i; E.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === sec)); bn.forEach((b, k) => b.classList.toggle('on', k === sec)); ic.classList.toggle('sec', sec >= 0); const q = S[sec]; ic.innerHTML = q ? `${Tesbih.cevapIc(q.o[0], q.why)}<small style="font-weight:700">${esc(q.t)}</small>` : orta; };
  E.querySelector('.tsOz').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) ac(+b.dataset.i); };
  E.querySelector('.ts').onkeydown = (e) => { const b = e.target.closest('.ozE'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); ac(+b.dataset.i); } };
  $('#il').onclick = ileri; Ses.ton(660, 0.2, 'triangle', 0.12);
}
/* 👑 Lider tablosu: kayıtlı yarışmaların toplamı; ekranda rumuz, istenirse gerçek ad */
const LT = { donem: 'hepsi', ad: false };
/* Lider tablosu: menüde sabit sayfa (sLider); yarışma sırasında alt çubuktaki 👑 açılır pencere olarak açar */
/* ---------- Hesabım: hesap bilgileri, parola, yardımcılar ve yetkileri ---------- */
function sirYenile(yeni) { let kalici = false; try { kalici = !!localStorage.getItem('yarisma-pw'); } catch (e) {} sirSil(); Yonetici.sirYaz(yeni, kalici); SIR = yeni; }
const sirParca = () => { const i = SIR.indexOf(':'); return [SIR.slice(0, i), SIR.slice(i + 1)]; };
const kucuk = (v) => String(v || '').trim().toLocaleLowerCase('tr');
const parolaForm = (not) => `<div class="pkart hes"><h3>🔑 Parola değiştir</h3><form id="psF" class="hform" autocomplete="off">
  <label>Şu anki parola<input id="p0" type="password" autocomplete="current-password"></label><label>Yeni parola<input id="p1" type="password" autocomplete="new-password"></label><label>Yeni parola (tekrar)<input id="p2" type="password" autocomplete="new-password"></label>
  <button class="btn ana" type="submit">Parolayı değiştir</button></form><p class="ip">${not}</p></div>`;
function sHesap() {
  const k = P();
  if (!yon()) { // yardımcı: kendi bilgisi, yetkileri, parolası
    const iz = BEN.izinler || [];
    k.innerHTML = `<h2>👤 Hesabım</h2>
    <div class="pkart hes"><div class="hesBas"><span class="hesAv">${esc(BEN.av || '🙂')}</span><div><b>${esc(BEN.ad)}</b><small>@${esc(BEN.kadi)}, yardımcı</small></div></div>
      <h4>Yetkilerin</h4><ul class="yetL">${iz.length ? IZINLER.filter((x) => iz.includes(x[0])).map((x) => `<li>${x[1]} ${x[2]}</li>`).join('') : '<li>Henüz yetki verilmedi</li>'}</ul><p class="ip">Yetkilerini yönetici belirler.</p>
      <form id="yaF" class="hform"><label>Görünen adın<input id="yaAd" maxlength="16" value="${esc(BEN.ad)}"></label><button class="btn ana" type="submit">Kaydet</button></form></div>
    ${parolaForm('En az 4 karakter. Yarışmacı girişinde de bu parolayı kullanırsın.')}
    <div class="pkart hes"><button class="btn2 hesCik" id="hesCik">⎋ Yönetim panelinden çık</button><p class="ip">Yarışmacı hesabın açık kalır.</p></div>`;
    const tok = SIR.slice(2);
    $('#yaF').onsubmit = async (e) => { e.preventDefault(); const ad = $('#yaAd').value.trim().replace(/\s+/g, ' ');
      try { const y = await Veri.rpc('uye_guncelle', { p_token: tok, p_ad: ad, p_av: BEN.av }); BEN.ad = y.ad; toast('✓ Adın güncellendi'); } catch (er) { toast(er.message); } };
    $('#psF').onsubmit = async (e) => { e.preventDefault(); const [a, b, c] = ['#p0', '#p1', '#p2'].map((x) => $(x).value);
      if (b.length < 4) return toast('Yeni parola en az 4 karakter olmalı'); if (b !== c) return toast('Yeni parolalar aynı değil');
      try { await Veri.rpc('uye_sifre_degistir', { p_token: tok, p_eski: a, p_yeni: b }); toast('✓ Parolan değişti'); sHesap(); } catch (er) { toast(er.message); } };
    $('#hesCik').onclick = hesapCik; return;
  }
  const [kadi] = sirParca();
  k.innerHTML = `<h2>👤 Hesabım</h2>
  <div class="pkart hes"><h3>🪪 Hesap bilgileri</h3><form id="hbF" class="hform" autocomplete="off">
    <label>Görünen ad<input id="hAd" maxlength="30" value="${esc(BEN.ad || 'Yönetici')}"></label><label>Kullanıcı adı<input id="hKadi" maxlength="30" autocapitalize="off" value="${esc(BEN.kadi || kadi)}"></label><label>Şu anki parola<input id="hP0" type="password" autocomplete="current-password"></label>
    <button class="btn ana" type="submit">Kaydet</button></form><p class="ip">Görünen ad menünün başında yazar. Kullanıcı adını değiştirirsen girişte yenisini yazarsın.</p></div>
  ${parolaForm('En az 4 karakter, büyük küçük harf fark etmez. Parola değişince başka cihazlarda hatırlanan yönetici girişleri kapanır.')}
  <div class="pkart hes"><h3>🤝 Yardımcılarım</h3><p class="ip">Kayıtlı yarışmacılardan birini yardımcı yap ve neleri yapabileceğini işaretle. Yardımcı kendi hesabıyla girince "🛠 Yönetim paneli" butonunu görür, yalnız izin verdiğin sayfalara girer. Sınıf listesi, şifreler, geçmiş yarışmalar, geri bildirim, konu ve kaynak silme yalnız sende kalır.</p>
    <form id="yF" class="yform"><select id="yUye"><option value="">Yarışmacı seç...</option></select>
      <div class="yIz">${IZINLER.map(([v, i, a]) => `<label><input type="checkbox" value="${v}"> ${i} ${a}</label>`).join('')}</div>
      <button class="btn ana" type="submit">＋ Yardımcı ekle</button></form>
    <h4>🔐 Yetkilendirme listesi</h4><div id="yL"><p class="ip">Yükleniyor...</p></div></div>
  <div class="pkart hes"><button class="btn2 hesCik" id="hesCik">⎋ Hesaptan çık</button></div>`;
  $('#hesCik').onclick = hesapCik;
  $('#hbF').onsubmit = async (e) => { e.preventDefault(); const ad = $('#hAd').value.trim(), yk = kucuk($('#hKadi').value), p0 = kucuk($('#hP0').value);
    if (p0 !== sirParca()[1]) return toast('Şu anki parola yanlış');
    try { BEN = await Veri.rpc('yonetici_guncelle', { s: SIR, p_kadi: yk, p_sifre: p0, p_ad: ad }); sirYenile(yk + ':' + p0); panel('hesap'); toast('✓ Hesap bilgilerin güncellendi'); } catch (er) { toast(er.message); } };
  $('#psF').onsubmit = async (e) => { e.preventDefault(); const [a, b, c] = ['#p0', '#p1', '#p2'].map((x) => kucuk($(x).value)); const [yk, eski] = sirParca();
    if (a !== eski) return toast('Şu anki parola yanlış'); if (b.length < 4) return toast('Yeni parola en az 4 karakter olmalı'); if (b !== c) return toast('Yeni parolalar aynı değil');
    try { BEN = await Veri.rpc('yonetici_guncelle', { s: SIR, p_kadi: yk, p_sifre: b, p_ad: BEN.ad || 'Yönetici' }); sirYenile(yk + ':' + b); sHesap(); toast('✓ Parolan değişti. Bir sonraki girişte yeni parolayı yaz.'); } catch (er) { toast(er.message); } };
  yardimciCiz();
}
async function yardimciCiz(not) {
  const kutu = $('#yL'), sec = $('#yUye'); if (!kutu) return;
  let yl, ul; try { [yl, ul] = await Promise.all([Veri.rpc('yardimci_listesi', { s: SIR }), Veri.rpc('uye_listesi', { s: SIR })]); } catch (e) { kutu.innerHTML = `<p class="ip">Liste açılamadı: ${esc(e.message)}</p>`; return; }
  yl = yl || []; ul = ul || []; const var_ = new Set(yl.map((y) => y.id));
  sec.innerHTML = '<option value="">Yarışmacı seç...</option>' + ul.filter((u) => !var_.has(u.id)).sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map((u) => `<option value="${u.id}">${esc(u.av)} ${esc(u.ad)} (@${esc(u.kadi)})</option>`).join('');
  if (!ul.length) sec.innerHTML = '<option value="">Henüz kayıtlı yarışmacı yok</option>';
  kutu.innerHTML = (not ? `<div class="sifreNot">${not}</div>` : '') + (yl.length ? `<div class="ytabK"><table class="ytab"><thead><tr><th>Yardımcı</th>${IZINLER.map(([, i, a]) => `<th title="${a}"><span>${i}</span><small>${a}</small></th>`).join('')}<th></th></tr></thead><tbody>
    ${yl.map((y) => `<tr data-u="${y.id}" data-ad="${esc(y.ad)}"><td><span class="yAv">${esc(y.av)}</span><b>${esc(y.ad)}</b><small>@${esc(y.kadi)}</small></td>${IZINLER.map(([v, , a]) => `<td><input type="checkbox" value="${v}" aria-label="${esc(y.ad)}: ${a}" ${(y.izinler || []).includes(v) ? 'checked' : ''}></td>`).join('')}<td><button class="btn2 yCik" type="button">Çıkar</button></td></tr>`).join('')}
    </tbody></table></div><p class="ip">Kutuyu işaretleyince ya da kaldırınca hemen kaydedilir. "Soru bankasını değiştirme" görmeyi de içerir.</p>` : '<p class="ip">Henüz yardımcın yok.</p>');
  const izAl = (kap) => [...kap.querySelectorAll('input[type=checkbox]')].filter((x) => x.checked).map((x) => x.value);
  const duzelt = (kap, d) => { const g = kap.querySelector('[value=banka_gor]'), dz = kap.querySelector('[value=banka_duzenle]'); if (d === dz && dz.checked) g.checked = true; if (d === g && !g.checked) dz.checked = false; };
  kutu.querySelectorAll('tbody tr').forEach((tr) => tr.querySelectorAll('input').forEach((c) => (c.onchange = async () => {
    duzelt(tr, c);
    try { await Veri.rpc('yardimci_kaydet', { s: SIR, p_uye: +tr.dataset.u, p_izinler: izAl(tr) }); toast(`✓ ${tr.dataset.ad} yetkileri kaydedildi`); }
    catch (er) { toast('Kaydedilemedi: ' + er.message); yardimciCiz(); }
  })));
  kutu.querySelectorAll('.yCik').forEach((b) => (b.onclick = async () => { const tr = b.closest('tr');
    if (!(await onay(`${tr.dataset.ad} yardımcılıktan çıkarılsın mı? Yarışmacı hesabı silinmez, yalnız yönetim paneline giremez.`, 'Çıkar'))) return;
    try { await Veri.rpc('yardimci_sil', { s: SIR, p_uye: +tr.dataset.u }); yardimciCiz(`✓ <b>${esc(tr.dataset.ad)}</b> yardımcılıktan çıkarıldı.`); } catch (er) { toast(er.message); } }));
  const f = $('#yF'); f.querySelectorAll('.yIz input').forEach((c) => (c.onchange = () => duzelt(f, c)));
  f.onsubmit = async (e) => { e.preventDefault(); const id = +sec.value; if (!id) return toast('Önce yarışmacı seç');
    const iz = izAl(f.querySelector('.yIz')); if (!iz.length) return toast('En az bir yetki işaretle');
    const ad = sec.selectedOptions[0].textContent.replace(/\s*\(@.*$/, '');
    try { await Veri.rpc('yardimci_kaydet', { s: SIR, p_uye: id, p_izinler: iz }); f.querySelectorAll('.yIz input').forEach((c) => (c.checked = false)); yardimciCiz(`✓ <b>${esc(ad)}</b> yardımcı oldu. Kendi hesabıyla girince "🛠 Yönetim paneli" butonunu görecek.`); }
    catch (er) { toast(er.message); } };
}
function sLider() { P().innerHTML = '<h2>Lider tablosu</h2><div class="lt ltSayfa"><div class="yuk">Yükleniyor...</div></div>'; liderTablosu(P()); }
async function liderTablosu(sayfa) {
  let d = sayfa || document.querySelector('.lt-perde');
  if (!d) { d = document.createElement('div'); d.className = 'lt-perde'; document.body.appendChild(d); }
  if (!sayfa) d.innerHTML = '<div class="lt"><div class="yuk">Yükleniyor...</div></div>';
  const esck = (e) => { if (e.key === 'Escape') { e.stopPropagation(); kapat(); } };
  const kapat = () => { if (sayfa) return; d.remove(); removeEventListener('keydown', esck, true); };
  if (!sayfa) { addEventListener('keydown', esck, true); d.onclick = (e) => { if (e.target === d) kapat(); }; }
  let rows = [];
  try { rows = (await Veri.rpc('lider_tablosu', { s: SIR, p_sinif: null })) || []; } catch (e) { d.querySelector('.lt').innerHTML = `<p>Lider tablosu açılamadı: ${esc(e.message)}</p>${sayfa ? '' : '<button class="btn" id="ltK">Kapat</button>'}`; if (!sayfa) $('#ltK').onclick = kapat; return; }
  const ciz = () => {
    const sinir = LT.donem === 'hafta' ? Date.now() - 7 * 864e5 : LT.donem === 'ay' ? Date.now() - 30 * 864e5 : 0;
    const m = {};
    rows.filter((r) => new Date(r.tarih).getTime() >= sinir).forEach((r) => {
      const k = r.ogrenci_id ? 'o' + r.ogrenci_id : r.uye_id ? 'u' + r.uye_id : 'r' + String(r.rumuz || '').toLocaleLowerCase('tr');
      const o = (m[k] ||= { ad: r.ad, rumuz: r.rumuz, puan: 0, yar: 0, bir: 0, dogru: 0, cevap: 0, soru: 0, rozet: 0, son: 0 });
      o.puan += r.puan || 0; o.yar++; if (r.sira === 1) o.bir++; o.dogru += r.dogru || 0; o.soru += r.soru_sayisi || r.cevaplanan || 0; o.rozet += (r.rozetler || []).length;
      const t = new Date(r.tarih).getTime(); if (t >= o.son) { o.son = t; o.rumuz = r.rumuz; }
    });
    const l = Object.values(m).sort((a, b) => b.puan - a.puan || b.bir - a.bir || b.dogru - a.dogru);
    const isim = (o) => esc(LT.ad ? o.ad : o.rumuz) + (LT.ad && o.rumuz && o.rumuz !== o.ad ? ` <small>${esc(o.rumuz)}</small>` : '');
    const oran = (o) => (o.soru ? Math.round((100 * o.dogru) / o.soru) + '%' : '-');
    const pod = [l[1], l[0], l[2]];
    d.querySelector('.lt').innerHTML = `${sayfa ? '' : '<div class="lt-bas"><h2><span class="lt-tac">👑</span> Lider tablosu</h2><button class="lt-x" id="ltK" aria-label="Kapat">✕</button></div>'}
      <div class="lt-ara"><div class="lt-sek">${[['hafta', 'Bu hafta'], ['ay', 'Bu ay'], ['hepsi', 'Tüm zamanlar']].map(([k, a]) => `<button data-d="${k}" class="${LT.donem === k ? 'on' : ''}">${a}</button>`).join('')}</div>
      <label class="lt-adg"><input type="checkbox" id="ltAd" ${LT.ad ? 'checked' : ''}> Gerçek adları göster</label></div>
      ${l.length ? `<div class="lt-pod">${pod.map((o, i) => o ? `<div class="lt-p p${[2, 1, 3][i]}"><div class="lt-av">${[2, 1, 3][i] === 1 ? '👑' : [2, 1, 3][i] === 2 ? '🥈' : '🥉'}</div><b>${isim(o)}</b><span>${o.puan} puan</span><div class="lt-blok">${[2, 1, 3][i]}</div></div>` : '<div></div>').join('')}</div>
      <div class="lt-tab"><table><thead><tr><th>#</th><th>${LT.ad ? 'Ad' : 'Rumuz'}</th><th class="s">Puan</th><th class="s">Yarışma</th><th class="s">🥇</th><th class="s">Doğru</th><th class="s">Rozet</th></tr></thead>
      <tbody>${l.map((o, i) => `<tr class="${i < 3 ? 'ilk' : ''}"><td>${i + 1}</td><td>${isim(o)}</td><td class="s"><b>${o.puan}</b></td><td class="s">${o.yar}</td><td class="s">${o.bir}</td><td class="s">${oran(o)}</td><td class="s">${o.rozet}</td></tr>`).join('')}</tbody></table></div>`
      : `<div class="lt-bos">🏁 ${LT.donem === 'hepsi' ? 'Henüz kayıtlı yarışma yok.' : 'Bu dönemde yarışma yok.'}<br><small>Her yarışma bitince puanlar buraya eklenir. Provalar ve deneme oyuncuları sayılmaz.</small></div>`}${sayfa && yon() && l.length ? '<button type="button" class="btn2 ltBr" id="ltBr">🔗 Aynı kişi iki isimle mi görünüyor? Kayıtları birleştir</button>' : ''}`;
    const br = $('#ltBr'); if (br) br.onclick = () => { PS.uye = null; PS.sTur = 'birlestir'; panel('sinif'); };
    if (!sayfa) $('#ltK').onclick = kapat;
    d.querySelectorAll('.lt-sek button').forEach((b) => (b.onclick = () => { LT.donem = b.dataset.d; ciz(); }));
    $('#ltAd').onchange = (e) => { LT.ad = e.target.checked; ciz(); };
  };
  ciz();
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

/* ---------- başlat / kapat ---------- */
function iskelet() {
  APP.className = 'Y';
  APP.innerHTML = `<div class="bg" aria-hidden="true"><i style="width:40vw;height:40vw;left:-10vw;top:-10vw"></i><i style="width:30vw;height:30vw;right:-8vw;bottom:-8vw;animation-delay:-5s"></i><i style="width:14vw;height:14vw;right:20vw;top:6vh;animation-delay:-9s"></i></div>
  <main id="ekran"></main>
  <div class="bar"><img class="blogo" src="${KOK}logo.png" alt="Dersevim"><button id="sesB" hidden></button><button id="lider" class="tac" title="Lider tablosu" hidden>👑 Lider tablosu</button><button id="bekB" title="Bekleme odasındakiler" hidden></button><span class="sp"></span><span id="durum" style="font-weight:800;opacity:.8"></span><button id="cikis" title="Yarışmayı kapat, kontrol paneline dön" hidden>⎋ Yarışmadan çık</button><button id="hesapB" title="Hesap bilgileri, parola, yardımcılar" hidden>👤 Hesabım</button><button id="tam" title="Tam ekran (F)">⛶ Tam ekran</button></div>`;
  E = $('#ekran');
  $('#lider').onclick = () => liderTablosu();
  $('#tam').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
  $('#sesB').onclick = sesDegis; $('#bekB').onclick = bekAc;
  $('#hesapB').onclick = () => { PS.uye = null; panel('hesap'); };
  $('#cikis').onclick = async () => { if (G && G.ph !== 'tekrar' && G.ph !== 'rozet' && !(await onay('Yarışmadan çıkılsın mı? Yarışma kapanır, kontrol paneline dönersin.', 'Yarışmadan çık'))) return; havaiFisekDur(); durdur(); try { localStorage.removeItem('yarisma-sunucu'); } catch (e) {} kurulum(); };
}
/* Yarışmanın her ekranında alt köşede duran hoparlör düğmesi (M tuşu da aynı): müzik ve bütün efektler; kameralı yarışmacının sesi ayrıdır, ona dokunmaz */
function sesCiz() { const b = $('#sesB'); if (!b) return; b.hidden = !G; b.textContent = Ses.ac ? '🔊' : '🔇'; b.title = Ses.ac ? 'Yarışmanın sesini kapat (M)' : 'Yarışmanın sesini aç (M)'; b.setAttribute('aria-label', b.title); b.classList.toggle('kapali', !Ses.ac); }
function sesDegis() { Ses.sustur(Ses.ac); try { localStorage.setItem('yarisma-ses', Ses.ac ? '1' : '0'); } catch (e) {} sesCiz(); }
async function hesapCik() { if (!(await onay(yon() ? 'Hesaptan çıkılsın mı? Tekrar girmek için kullanıcı adı ve parola gerekir.' : 'Yönetim panelinden çıkılsın mı? Yarışmacı hesabın açık kalır.', yon() ? 'Hesaptan çık' : 'Panelden çık'))) return; durdur(); BANK = null; sirSil(); try { localStorage.removeItem('yarisma-sunucu'); } catch (e) {} AKTIF = false; Giris.goster(); }
function durdur() { Kamera.host.bitir(); APP.classList.remove('tsZ'); clearTimeout(akisT); Muzik.dur(); clearInterval(tick); clearInterval(yayinT); if (duy) { const d = duy; if (duyHazir && G) d.gonder({ t: 'bitti', kod: G.kod }); duy = null; duyHazir = false; setTimeout(() => d.kapat(), 300); } if (ch) ch.kapat(); ch = null; G = null; bekCiz(); devir.clear(); const d = $('#durum'); if (d) d.textContent = ''; }
addEventListener('keydown', (e) => {
  if (!AKTIF || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (!G && e.target.closest('button,a,summary')) return; // panelde odaktaki düğme klavyeyle basılabilsin
  if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); ileri(); }
  if ((e.key === 'm' || e.key === 'M') && G) { sesDegis(); toast(Ses.ac ? '🔊 Yarışmanın sesi açık' : '🔇 Yarışmanın sesi kapalı'); }
  if (e.key === 'f' || e.key === 'F') $('#tam').click();
});
window.Yonetici = {
  coz, sirOku, sirSil,
  sirYaz(sir, hatirla) { try { (hatirla ? localStorage : sessionStorage).setItem('yarisma-pw', sir); } catch (e) {} },
  basla(bank, sir, ben) {
    BEN = ben || { rol: 'yonetici' }; window._tohum = bank; BANK = bank; PS.bankaHazir = false; PS.secili = null; SIR = sir || sirOku() || ''; AKTIF = true; PS.sayfa = 'ana'; try { Ses.sustur(localStorage.getItem('yarisma-ses') === '0'); } catch (e) {} iskelet(); // her girişte önce ana sayfa
    const g = yukle();
    if (g) { G = g; baglan(); if (['hazir', 'oku', 'soru'].includes(G.ph)) { if (G.ts && G.ph === 'soru') tsSoru(); else { if (!G.ts) G.qi--; soruBaslat(); } } else goster(); }
    else kurulum();
  },
};

})();
