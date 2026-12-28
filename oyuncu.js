/* Katılımcı ekranı */
(function () {
const BEN_KEY = 'yarisma-ben' + (new URLSearchParams(location.search).get('tel') || '');

const $ = (s) => document.querySelector(s); let E = null;
let ben = null;          // {kod,id,ad,av}
let ch = null, sonDurum = null, secim = null, qiAktif = -1, gonderTimer = null, bitis = 0, sayac = null, toplam = 0, hostGordu = false;

function kayitliOku() { try { return JSON.parse(localStorage.getItem(BEN_KEY) || 'null'); } catch (e) { return null; } }
function kayitliYaz() { try { localStorage.setItem(BEN_KEY, JSON.stringify(ben)); } catch (e) {} }
let tkm = null; // takım yarışması: {i: takımım, ad: [[ad, simge, renk]], p: [[puan, sıra, kazanç, bonus, kişi]]}
const tkBen = () => (tkm && tkm.ad[tkm.i]) || null;
function arkaplan(c) { const t = tkBen(); APP.className = 'O ' + (c || (tsM ? 'tsZ' : t ? 'tk' : '')); if (t) APP.style.setProperty('--tk', t[2]); }

let tsM = false; // Pasaparola oynanıyor: zemin krem
/* 2) Kanala bağlan ve katıl */
function baglan() {
  if (ch) ch.kapat();
  hostGordu = false; tsM = false; Kamera.tel.bitir();
  bekle('Yarışmaya bağlanılıyor...');
  ch = kanal(ben.kod, mesaj, (st) => {
    $('#conn').hidden = st === 'SUBSCRIBED';
    if (st === 'SUBSCRIBED') katil();
  });
  setTimeout(() => { if (!hostGordu) { if (ch) ch.kapat(); ch = null; Giris.goster('Bu kodla açık bir yarışma bulunamadı. Kodu kontrol et.'); }; }, 7000);
}
let yeniMi = null; // "Katıl"a yeni basıldı: {eski: bu telefonun aynı yarışmadaki önceki kimliği}. Bağlantı kopup gelince gönderilmez
function katil() { ch.gonder({ t: 'katil', id: ben.id, ad: ben.ad, av: ben.av, ogr: ben.ogr || null, uye: ben.uye || null, ...(yeniMi ? { yeni: true, eski: yeniMi.eski } : {}) }); }

function ustBar() {
  $('#top').hidden = false;
  const t = tkBen();
  $('#me').innerHTML = `${t ? `<span class="tkE">${t[1]} ${esc(t[0])}</span>` : ''}<span style="font-size:22px">${ben.av}</span>${esc(ben.ad)}`;
  $('#pt').textContent = toplam + ' puan';
}
function bekle(m, alt) { arkaplan(); E.innerHTML = `<div class="spin"></div><h2>${esc(m)}</h2>${alt ? `<p>${esc(alt)}</p>` : ''}`; }

/* 3) Sunucudan gelen mesajlar */
function mesaj(m) {
  if (!ch) return;
  if (m.t === 'varmi' && m.id === ben.id) { ch.gonder({ t: 'var', id: ben.id }); return; } // aynı hesapla başka yerden girilmek isteniyor, ama bu telefon da oyunda
  if (m.t === 'adin' && m.id === ben.id) { hostGordu = true; yeniMi = null; ben.ad = m.ad; if (m.ogr) ben.ogr = m.ogr; kayitliYaz(); ustBar(); if (m.sec) adSec(m.sec); else if (secimde) { secimde = false; sonDurum = null; bekle('Hazırsın!', 'Yarışma birazdan başlıyor.'); } return; }
  if (m.t === 'red' && m.id === ben.id) { hostGordu = true; Kamera.tel.bitir(); ch.kapat(); ch = null; Giris.goster(m.neden); return; }
  if (m.t === 'al' && m.id === ben.id && m.qi === qiAktif) { clearInterval(gonderTimer); gonderTimer = null; return; }
  if (m.t === 'kam') { Kamera.tel.mesaj(m); return; }
  if (m.t === 'kim') { katil(); return; } // sunucu yeniden açıldı
  if (m.t !== 'st') return;
  if (yeniMi) { hostGordu = true; return katil(); } // daha kabul edilmedi (ilk mesaj yolda kaldı ya da aynı hesabın eski kaydı soruluyor)
  if (m.bek && ben.id in m.bek) return bekleme(m);
  if (bekDe) { bekDe = false; clearInterval(gonderTimer); sonDurum = null; }
  const oyuncu = m.oy && m.oy.some((o) => o[0] === ben.id);
  if (m.oy && !oyuncu) { katil(); return; } // listede yoksak yeniden katıl
  hostGordu = true;
  Kamera.tel.hazir(ben.id, (x) => ch && ch.gonder(x), !!(m.ts && m.ts.kam), m.ts && m.ts.kk); // podyumda ts.kam kapanır, kamera da durur
  tsM = !!m.ts;
  tkm = m.takim && m.takim.kim[ben.id] != null ? { i: m.takim.kim[ben.id], ad: m.takim.ad, p: m.takim.p } : null;
  const anahtar = m.ph + ':' + (m.qi ?? '') + (m.ph === 'lobi' && tkm ? ':' + tkm.i : '') + (m.ts ? ':' + m.ts.tur + (m.ph === 'cevap' && m.ts.acik ? 'a' : '') : ''); // lobide takımı değişen telefon yenilenir
  if (sonDurum === anahtar && m.ph !== 'soru') return;
  const yeni = sonDurum !== anahtar; sonDurum = anahtar;
  if (m.sonuc && m.sonuc[ben.id]) toplam = m.sonuc[ben.id][2];
  ustBar();
  if (m.ts && m.ph === 'soru') { if (yeni) tsSoru(m); else bitis = Date.now() + m.kalan; return; }
  if (m.ts && m.ph === 'cevap') return tsCevap(m);
  if (m.ts && m.ph === 'ozet') return tsOzet(m);
  if (m.ph === 'lobi') { if (!secimde) lobi(m); }
  else if (m.ph === 'hazir') hazir(m);
  else if (m.ph === 'oku') { if (yeni) oku(m); }
  else if (m.ph === 'soru') { if (yeni) soru(m); else bitis = Date.now() + m.kalan; }
  else if (m.ph === 'cevap') cevap(m);
  else if (m.ph === 'sira') sira(m);
  else if (m.ph === 'son') son(m);
}

/* Bekleme odası: üst üste cevap vermeyen yarışmacı; puanı durur, düğmeyle döner */
let bekDe = false;
function bekleme(m) {
  hostGordu = true; toplam = m.bek[ben.id]; const an = m.ph === 'son' ? 'bek:son' : 'bek'; if (sonDurum === an) return; sonDurum = an; bekDe = true;
  clearInterval(sayac); clearInterval(gonderTimer); qiAktif = -1; klvKalk(); tsM = !!m.ts; ustBar(); if (m.ph === 'son') return son(m);
  arkaplan(); titret([120, 80, 120]);
  E.innerHTML = `<div style="font-size:64px" aria-hidden="true">💤</div><h1>Bekleme odasındasın</h1><p>Bir süredir cevap vermedin, yarışma sensiz devam ediyor. Puanın duruyor.</p><div class="pill">${toplam} puan</div><button type="button" class="gbtn ana buyuk" id="bkD">Yarışmaya geri dön</button>`;
  $('#bkD').onclick = () => { const b = $('#bkD'), g = () => ch && ch.gonder({ t: 'don', id: ben.id }); b.disabled = true; b.textContent = 'Dönülüyor...'; g(); let n = 0; clearInterval(gonderTimer);
    gonderTimer = setInterval(() => { if (++n > 5) { clearInterval(gonderTimer); if (b.isConnected) { b.disabled = false; b.textContent = 'Yarışmaya geri dön'; } return; } g(); }, 1200); };
}
/* soru sürerken gelen ya da dönen: bu sorunun sonucu yok */
function geldi() { arkaplan(); clearInterval(sayac); E.innerHTML = `<h1>Yarışmadasın!</h1><div class="pill">${toplam} puan</div><p>Sonraki soruda oynuyorsun.</p>`; }
function lobi(m) {
  arkaplan();
  E.innerHTML = `${karakter('sari', 'selam', 'Hoş geldin, ' + String(ben.ad).split(' ')[0] + '!')}<h1 class="pop">Hazırsın! ${ben.av}</h1>
  ${tkBen() ? `<div class="tkBu pop">${tkBen()[1]}<b>${esc(tkBen()[0])} takımındasın</b></div>` : ''}
  <p>Adın büyük ekranda görünüyor. Yarışma birazdan başlıyor.</p>
  <div class="pill">${m.oy.length} kişi katıldı</div>`;
}

let secimde = false;
function adSec(liste) {
  secimde = true; arkaplan();
  E.innerHTML = `<h2>Sen kimsin?</h2><p>Adını listeden seç. Büyük ekranda yazdığın isim görünecek.</p>
  <div class="adlar">${liste.map((o) => `<button data-o="${o.id}">${esc(o.ad)}</button>`).join('')}<button data-o="misafir" class="mis">Listede yokum</button></div>`;
  E.querySelector('.adlar').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const o = b.dataset.o; if (o !== 'misafir') ben.ogr = +o; kayitliYaz(); ch.gonder({ t: 'kimim', id: ben.id, ogr: o }); bekle('Kaydediliyor...'); };
}
function hazir(m) {
  arkaplan(); clearInterval(sayac);
  E.innerHTML = `<span class="pill">${m.ts ? `📿 ${m.ts.tur > 1 ? '2. tur' : 'Pasaparola'}` : `Soru ${m.qi + 1} / ${m.qn}`}</span>${m.ts ? `<p>${m.ts.tur > 1 ? `Pas geçilen ${m.ts.kn} harf yeniden soruluyor` : `${esc(m.ts.ad)}, ${m.ts.kn} harf`}</p>` : m.konu ? `<p>${esc(m.konu)}</p>` : ''}${m.cift ? '<div class="cift pop">Son soru! Puanlar ×2</div>' : ''}<div class="geri nab" id="geri">3</div><h2>Hazır ol!</h2>${tkBen() ? `<p>${tkBen()[1]} ${esc(tkBen()[0])} takımı için oynuyorsun</p>` : ''}`;
  let n = 3; sayac = setInterval(() => { n--; const g = $('#geri'); if (!g || n <= 0) return clearInterval(sayac); g.textContent = n; g.classList.remove('nab'); void g.offsetWidth; g.classList.add('nab'); }, 1000);
}
function oku(m) {
  arkaplan(); clearInterval(sayac);
  E.innerHTML = `<span class="pill">Soru ${m.qi + 1} / ${m.qn}${m.cift ? ', puanlar ×2' : ''}</span><div class="q big pop">${esc(m.soru)}</div>
  <div class="okubar"><i style="animation-duration:${m.kalan}ms"></i></div><p>Acele etme, soruyu oku. Şıklar birazdan geliyor.</p>`;
}
function soru(m) {
  arkaplan(); secim = null; qiAktif = m.qi; clearInterval(gonderTimer);
  bitis = Date.now() + m.kalan;
  const n = m.sik.length;
  E.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><span class="pill">Soru ${m.qi + 1} / ${m.qn}</span><span class="timer" id="tm"></span></div>
  <div class="q">${esc(m.soru)}</div>
  <div class="gonderildi" id="gond" hidden></div>
  <div class="opts n${n}" id="opts">${m.sik.map((s, i) => `<button class="o" data-i="${i}" style="background:${SIK[i].r}"><span class="s">${SIK[i].s}</span>${esc(s)}</button>`).join('')}</div>`;
  $('#opts').onclick = (e) => { const b = e.target.closest('.o'); if (!b || secim !== null) return; sec(+b.dataset.i); };
  clearInterval(sayac);
  const tk = () => {
    const k = Math.max(0, Math.ceil((bitis - Date.now()) / 1000)); const t = $('#tm'); if (t) t.textContent = '⏱ ' + k;
    if (k <= 0) { clearInterval(sayac); if (secim === null) bekle('Süre doldu!', 'Cevap ekrana geliyor...'); else { const g = $('#gond'); if (g) g.innerHTML = '⏳ Süre doldu. Cevap birazdan açıklanıyor...'; } }
  };
  tk(); sayac = setInterval(tk, 250);
}
function sec(i) {
  secim = i; Ses.ton(700, 0.08, 'sine', 0.15);
  document.querySelectorAll('.o').forEach((b) => b.classList.toggle(+b.dataset.i === i ? 'sec' : 'dim', true));
  const msg = { t: 'cvp', id: ben.id, qi: qiAktif, c: i };
  ch.gonder(msg);
  clearInterval(gonderTimer); let say = 0;
  gonderTimer = setInterval(() => { if (++say > 6 || Date.now() > bitis) return clearInterval(gonderTimer); ch.gonder(msg); }, 1200);
  const g = $('#gond'); if (g) { g.hidden = false; g.innerHTML = `<b>✓ Cevabın gönderildi</b><span>Diğerleri bekleniyor. Herkes cevaplayınca açıklanacak.</span>`; }
}

function cevap(m) {
  clearInterval(sayac); clearInterval(gonderTimer);
  const r = m.sonuc[ben.id]; // [ok, puan, toplam, sira, onceki, seri]
  if (!r) return geldi();
  if (r[0] === null) {
    arkaplan('bad');
    E.innerHTML = `${karakter('sari', 'uzgun', 'Bir dahakine hızlanalım!')}<h1>Süre yetmedi</h1><p>Doğru cevap:</p><div class="pill">${SIK[m.dogru].s} ${esc(m.dogruMetin)}</div>${aciklama(m)}`;
    Ses.yanlis(); return;
  }
  if (r[0]) {
    arkaplan('ok'); Ses.dogru(); titret([60]); konfetiPatlat(r[5] >= 3 ? 160 : 110);
    E.innerHTML = `${karakter('kirmizi', 'sevinc', r[5] >= 3 ? 'Durdurulamıyorsun!' : 'Aferin sana!')}<h1>Doğru!</h1><div class="pill pop">+${r[1]} puan</div>${r[5] >= 2 ? `<p>🔥 ${r[5]} doğru üst üste</p>` : ''}${aciklama(m)}`;
  } else {
    arkaplan('bad'); Ses.yanlis(); titret([120, 80, 120]);
    E.innerHTML = `${karakter('sari', 'uzgun', 'Üzülme, birlikte öğreniyoruz')}<h1>Bu sefer olmadı</h1><p>Doğru cevap:</p><div class="pill">${SIK[m.dogru].s} ${esc(m.dogruMetin)}</div>${aciklama(m)}<p>Bir sonrakinde yaparsın!</p>`;
  }
}
/* Pasaparola: soru tesbihin ortasında, cevap yazılır; taneler kişinin kendi sonucuna göre renklenir */
const tsBen = (m) => (m.ts.d && m.ts.d[ben.id]) || '-'.repeat(m.ts.h.length);
/* Soru, yazı kutusu ve düğmeler her durumda birlikte görünsün: tesbih kalan yere göre küçülür, okunmayacak kadar küçülecekse (klavye açık) yerine büyük yazılı soru gelir.
   iPhone'da klavye sayfayı küçültmez, yukarı iter; klv iken ekran görünen alana (--gt, --gy) oturtulur */
const KOKE = document.documentElement;
const klvKalk = () => KOKE.classList.remove('dar', 'klv', 'alcak', 'byk');
function tsBoy() {
  const v = window.visualViewport, h = v ? v.height : innerHeight, klv = KOKE.clientHeight - h > 120, t = E && E.isConnected && E.querySelector('.ts');
  KOKE.style.setProperty('--gy', Math.round(h) + 'px'); KOKE.style.setProperty('--gt', Math.round(v ? v.offsetTop : 0) + 'px');
  if (!t || !E.querySelector('.tsF')) return klvKalk();
  KOKE.classList.toggle('klv', klv); KOKE.classList.toggle('dar', klv || h < 560); KOKE.classList.toggle('alcak', klv && h < 230 && innerWidth > 480); KOKE.classList.remove('byk'); /* alcak: yan tutulan telefonda klavye açık, yalnız soru ve cevap satırı sığar */
  const st = getComputedStyle(E), boy = (l) => l.reduce((n, e) => n + (/fixed|absolute/.test(getComputedStyle(e).position) ? 0 : e.offsetHeight), 0), diger = [...E.children].filter((e) => e !== t && e.offsetHeight);
  const yer = h - (klv ? 0 : boy([...APP.children].filter((e) => e !== E))) - boy(diger) - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom) - (parseFloat(st.rowGap) || 0) * diger.length, en = Math.floor((yer - 2) * 0.866);
  KOKE.classList.toggle('byk', en < 270); t.style.setProperty('--ts', `min(100%, 520px, ${Math.max(270, en)}px)`);
  if (en < 270) for (let y = 19; y > 13; y--) { t.style.setProperty('--ys', y + 'px'); if (t.scrollHeight <= t.clientHeight) break; } // uzun soru küçük ekranda kesilmesin
}
if (window.visualViewport) { visualViewport.addEventListener('resize', tsBoy); visualViewport.addEventListener('scroll', () => KOKE.style.setProperty('--gt', Math.round(visualViewport.offsetTop) + 'px')); }
addEventListener('resize', tsBoy); addEventListener('kam-boy', tsBoy);
function tsSoru(m) {
  arkaplan(); secim = null; qiAktif = m.qi; clearInterval(gonderTimer); clearInterval(sayac); bitis = Date.now() + m.kalan;
  const top = Math.max(m.kalan, 1000), d = tsBen(m), h = m.ts.h[m.qi], hak = !'dy'.includes(d[m.qi]);
  E.innerHTML = `<div class="tsU"><span class="pill">${m.ts.tur > 1 ? '2. tur, ' : ''}${m.ts.k + 1} / ${m.ts.kn}</span><span class="timer" id="tm"></span></div>
  ${Tesbih.halka(m.ts.h, d, m.qi, Tesbih.soruIc(h, m.soru), 100)}
  ${hak ? `<form class="tsF ${m.ts.pas ? '' : 'pasYok'}" id="tsF" autocomplete="off">${m.ts.pas ? '<button type="button" class="pas" id="tsPas">Pas</button>' : ''}<input id="tsI" aria-label="Cevabın" placeholder="${esc(h)} ile başlıyor" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="send"><button class="gon" type="submit">Gönder</button></form>` : ''}
  <div class="tsG" id="tsG" role="status" ${hak ? 'hidden' : ''}>${hak ? '' : 'Bu harfi zaten cevapladın. Pas geçen arkadaşların deniyor.'}</div>`;
  tsBoy();
  const ver = (x, yazi) => {
    if (secim !== null || Date.now() > bitis) return; secim = x; Ses.ton(700, 0.08, 'sine', 0.15); if (document.activeElement) document.activeElement.blur();
    const msg = { t: 'cvp', id: ben.id, qi: m.qi, tur: m.ts.tur, ...x }; ch.gonder(msg); let say = 0;
    gonderTimer = setInterval(() => { if (++say > 6 || Date.now() > bitis || !ch) return clearInterval(gonderTimer); ch.gonder(msg); }, 1200);
    $('#tsF').hidden = true; $('#tsF').style.display = 'none'; const g = $('#tsG'); g.hidden = false; g.textContent = yazi;
  };
  if (hak) {
    $('#tsF').onsubmit = (e) => { e.preventDefault(); const y = $('#tsI').value.trim(); if (y) ver({ y }, `✓ Cevabın gönderildi: ${y}`); else $('#tsI').focus(); };
    const p = $('#tsPas'); if (p) p.onclick = () => ver({ pas: true }, 'Pas geçtin. Bu harf 2. turda yeniden gelecek.');
    if (matchMedia('(pointer:fine)').matches) $('#tsI').focus({ preventScroll: true });
  }
  const tk = () => { const kl = Math.max(0, bitis - Date.now()), k = Math.ceil(kl / 1000), t = $('#tm'); if (t) t.textContent = '⏱ ' + k; Tesbih.yay(kl / top);
    if (k <= 0) { clearInterval(sayac); const f = $('#tsF'), g = $('#tsG'); if (f && secim === null) { f.style.display = 'none'; g.hidden = false; g.textContent = 'Süre doldu.'; } } };
  tk(); sayac = setInterval(tk, 250);
}
function tsCevap(m) {
  clearInterval(sayac); clearInterval(gonderTimer); klvKalk();
  if (!m.sonuc[ben.id]) return geldi();
  const r = m.sonuc[ben.id], d = tsBen(m), s = d[m.qi], c = m.dogruMetin, h = m.ts.h[m.qi];
  const ic = m.ts.acik ? Tesbih.cevapIc(c, m.why) : `<div class="h">${esc(h)}</div><small>Cevap 2. turda açılacak</small>`;
  let bas, alt = '';
  if (r[0]) { arkaplan('ok'); Ses.dogru(); titret([60]); konfetiPatlat(r[5] >= 3 ? 140 : 90); bas = 'Doğru!'; alt = `<div class="pill pop">+${r[1]} puan</div>${r[5] >= 2 && m.ts.tur === 1 ? `<p>🔥 ${r[5]} doğru üst üste</p>` : ''}${m.ts.acik ? '' : '<p>Cevabı söyleme, pas geçenler 2. turda deneyecek.</p>'}`; }
  else if (r[0] === false) { arkaplan('bad'); Ses.yanlis(); titret([120, 80, 120]); bas = 'Bu sefer olmadı'; alt = '<p>Üzülme, birlikte öğreniyoruz.</p>'; }
  else { arkaplan(); bas = s === 'p' ? 'Bu harf sana yine gelecek' : s === 'd' ? 'Bunu zaten bilmiştin' : s === 'y' ? 'İşte doğrusu' : 'Cevap bu harfte'; if (s === 'p') alt = '<p>2. turda ' + (m.ts.yarim ? 'yarım puana ' : '') + 'yeniden sorulacak.</p>'; }
  E.innerHTML = `<h1>${bas}</h1>${Tesbih.halka(m.ts.h, d, m.qi, ic)}${alt}`;
  E.querySelector('.ts').style.setProperty('--ts', `min(100%, 420px, ${APP.querySelector('.kTel:not([hidden])') ? 'calc(54dvh - 60px)' : '54dvh'})`);
}
/* Son harften sonra, podyumdan önce: cevaplar büyük ekranda, telefonda kişinin kendi tesbihi */
function tsOzet(m) {
  clearInterval(sayac); clearInterval(gonderTimer); klvKalk(); arkaplan(); const d = tsBen(m);
  E.innerHTML = `<h1>Tesbih tamamlandı</h1>${Tesbih.halka(m.ts.h, d, -1, `<div class="c">${[...d].filter((x) => x === 'd').length} / ${d.length}</div><small>doğru cevap</small>`)}<p>Bilinmeyen harflerin cevapları büyük ekranda. Birazdan sonuçlar gelecek.</p>`;
  E.querySelector('.ts').style.setProperty('--ts', 'min(100%, 420px, 54dvh)');
}
function aciklama(m) { return m.why ? `<div class="why">💡 ${esc(m.why)}</div>` : ''; }
function titret(d) { try { navigator.vibrate && navigator.vibrate(d); } catch (e) {} }
function hareket(r) {
  if (!r[4] || r[4] === r[3]) return '<span class="mv">= yerini korudu</span>';
  return r[4] > r[3] ? `<span class="mv">▲ ${r[4] - r[3]} sıra yükseldin</span>` : `<span class="mv">▼ ${r[3] - r[4]} sıra düştün</span>`;
}
function liste(m) {
  if (!m.oy || !m.sonuc) return '';
  const l = m.oy.filter(([id]) => m.sonuc[id]).map(([id, ad, av]) => ({ id, ad, av, r: m.sonuc[id] })).sort((a, b) => a.r[3] - b.r[3]);
  return `<div class="isl"><div class="isl-b">👥 Sıralama (${l.length} kişi)</div><ol>${l.map((o) => `<li class="${o.id === ben.id ? 'ben' : ''}${o.r[3] <= 3 ? ' ust' : ''}"><span class="isl-no">${o.r[3] === 1 ? '👑' : o.r[3]}</span><span class="isl-av">${esc(o.av)}</span><span class="isl-ad">${esc(o.ad)}${o.id === ben.id ? ' <small>(sen)</small>' : ''}</span><b class="isl-p">${o.r[2]}</b></li>`).join('')}</ol></div>`;
}
function benGoster() { const b = E.querySelector('.isl li.ben'); if (b) b.scrollIntoView({ block: 'nearest' }); }
function takimListe() {
  if (!tkBen()) return '';
  return `<div class="tkP">${tkm.p.map((p, i) => ({ p, i })).sort((a, b) => a.p[1] - b.p[1] || a.i - b.i).map(({ p, i }) => `<div class="${i === tkm.i ? 'ben' : ''}" style="--tk:${tkm.ad[i][2]}"><b>${p[1]}.</b><span>${tkm.ad[i][1]} ${esc(tkm.ad[i][0])}${i === tkm.i ? ' <small>(senin takımın)</small>' : ''}</span><b>${p[0]}</b></div>`).join('')}</div>`;
}
function sira(m) {
  arkaplan(); const r = m.sonuc[ben.id];
  if (!r) return geldi();
  const tp = tkBen() && tkm.p[tkm.i];
  E.innerHTML = `${tp ? `<h2>${tkBen()[1]} Takımın ${tp[1]}. sırada</h2>${tp[3] ? `<div class="pill pop">🤝 Hepiniz bildiniz! +${tp[3]}</div>` : ''}${takimListe()}` : ''}<p>${tp ? 'Kişi sıralaman' : 'Sıralaman'}</p><div class="rank pop">${r[3]}.</div>${hareket(r)}<div class="pill">${r[2]} puan</div>
  <p>${r[3] === 1 ? 'Zirvedesin! 👑' : r[7] ? (r[8] > 0 ? `${esc(r[7])} ile arandaki fark ${r[8]} puan. Yetişebilirsin!` : `${esc(r[7])} ile başa baş gidiyorsunuz!`) : ''}</p>${liste(m)}`;
  benGoster();
}
function son(m) {
  const r = m.sonuc[ben.id], tkz = !!tkBen() && tkm.p[tkm.i][1] === 1 && tkm.p[tkm.i][0] > 0; arkaplan(!tkBen() && r && r[3] <= 3 ? 'ok' : '');
  if (tkz || (r && r[3] <= 3)) { havaiFisek({ sure: 9000, yogun: 1 }); Ses.fanfar(); } else havaiFisek({ sure: 6000, yogun: 0.6 });
  const madalya = r ? ['🥇', '🥈', '🥉'][r[3] - 1] || '🎉' : '🎉';
  const rz = (m.rozet && m.rozet[ben.id]) || [];
  if (rz.length && !(r && r[3] <= 3)) Ses.dogru();
  E.innerHTML = `<div class="kIkili">${karakter('kirmizi', 'dans', madalya + ' Tebrikler!')}${karakter('sari', 'dans')}</div><h1>${tkz ? `${tkBen()[1]} Takımın kazandı!` : 'Yarışma bitti!'}</h1>${takimListe()}${rz.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${rz.map((x) => `<span class="pill pop">${esc(x)}</span>`).join('')}</div>` : ''}
  ${r ? `<div class="rank">${r[3]}.</div><div class="pill">${r[2]} puan, ${r[6] || 0} doğru</div>` : toplam ? `<div class="pill">${toplam} puan</div>` : ''}
  <p>Katıldığın için teşekkürler!</p>
  ${ben.uye ? '<button class="gbtn" id="sGecmis">🌷 Benim sayfama git</button>' : '<button class="gbtn" id="sKayit">✨ Hesap oluştur, sonraki yarışmaların saklansın</button>'}${liste(m)}`;
  const g = $('#sGecmis'), k = $('#sKayit');
  if (g) g.onclick = () => { birak(); havaiFisekDur(); Hesap.gecmis(); };
  if (k) k.onclick = () => { birak(); havaiFisekDur(); Hesap.kayit(); };
}
function birak() { Kamera.tel.bitir(); clearInterval(sayac); clearInterval(gonderTimer); if (ch) { const c = ch; ch = null; c.kapat(); } } // kanaldan sessizce ayrıl (sonuç listesinden düşmez)


/* ---------- Pasaparola oyna: yarışmacı kendi hesabıyla tek başına oynar. Sorular bütün tesbih konularından karışık gelir, konu seçilmez.
   Pas denen ya da süresi dolan harf 2. turda bir kez daha sorulur; sonunda bilinmeyenlerin cevapları gösterilir ---------- */
const TEK_SURE = 30; // harf başına saniye, sınıftaki gibi
let tek = null; // {u, q: [{h, t, kb, yk, why}], d: çemberin renkleri, sira, k, tur}
const tekKayit = (u) => { try { return JSON.parse(localStorage.getItem('yarisma-tek-' + u.kod)) || {}; } catch (e) { return {}; } }; // {once: son tesbihin soruları, iyi: en iyi sonuç}
const tekYaz = (u, x) => { try { localStorage.setItem('yarisma-tek-' + u.kod, JSON.stringify({ ...tekKayit(u), ...x })); } catch (e) {} };
const tekDogru = () => tek.d.filter((x) => x === 'd').length;
function tekKapat(hata) { clearInterval(sayac); havaiFisekDur(); klvKalk(); tek = null; tsM = false; hesapAna(hata); }
async function tekAc() {
  const u = uyeOku(); if (!u) return yolSec();
  Duyuru.birak(); havaiFisekDur(); clearInterval(sayac); const no = ++kartNo; tsM = true;
  APP.innerHTML = `<div class="top"><button type="button" class="me cik" id="tkCik">✕ Çık</button><div class="pt" id="tkP" hidden></div></div><main id="ekran"></main>`;
  E = $('#ekran'); document.title = 'Pasaparola'; bekle('Tesbih hazırlanıyor...'); scrollTo(0, 0);
  $('#tkCik').onclick = async () => { if (tek && tek.k >= 0 && !(await onay('Oyundan çıkılsın mı? Bu tesbih yarım kalır.', 'Çık'))) return; if (no === kartNo) tekKapat(); };
  let v; try { v = await Veri.rpc('uye_tesbih', { p_token: u.token }); if (no !== kartNo) return; }
  catch (er) { if (no !== kartNo) return; if (/Oturum/.test(er.message)) { tsM = false; uyeYaz(null); return yolSec(er.message); } return tekKapat(/kapalı/.test(er.message) ? er.message : 'Pasaparola açılamadı: ' + er.message); }
  const hv = ((v && v.sorular) || []).map((x) => ({ id: x.id, s: x.konu, t: x.metin, o: [x.dogru], why: [x.aciklama, x.kaynak !== x.aciklama && x.kaynak, x.yer !== x.aciklama && x.yer].filter(Boolean).join(', ') }));
  const sec = Tesbih.rastgele(hv, tekKayit(u).once || []), hepsi = ((v && v.cevaplar) || []).flatMap(Tesbih.cevaplar);
  if (sec.length < 3) return tekKapat('Henüz oynanacak tesbih yok.');
  const q = sec.map((id) => hv.find((x) => x.id === id)).map((x) => { const kb = Tesbih.cevaplar(x.o[0]); return { h: Tesbih.harf(x.o[0]), t: x.t, kb, yk: hepsi.filter((z) => !kb.includes(z) && Tesbih.uyar(z, kb)), why: x.why }; }).sort((a, b) => Tesbih.HARF.indexOf(a.h) - Tesbih.HARF.indexOf(b.h));
  tek = { u, ids: sec, q, d: q.map(() => '-'), sira: q.map((_, i) => i), k: -1, tur: 1 };
  arkaplan(); E.innerHTML = `${Tesbih.halka(q.map((x) => x.h), tek.d, -1, `<div class="h">${q.length} harf</div><small>Cevabı yaz. Bilmediğine pas de, sonda yeniden gelir.</small>`)}<button type="button" class="gbtn ana buyuk" id="tkB">Başla</button>`;
  $('#tkB').onclick = () => { tekYaz(u, { once: tek.ids }); Ses.basla(); tekIleri(); }; $('#tkB').focus({ preventScroll: true });
}
/* sıradaki harf; 1. tur bitince cevaplanmamış harflerle 2. tur, o da bitince sonuç */
function tekIleri() {
  if (++tek.k >= tek.sira.length) { const kalan = tek.tur === 1 ? tek.sira.filter((i) => tek.d[i] === 'p') : []; if (!kalan.length) return tekSon(); Object.assign(tek, { tur: 2, sira: kalan, k: 0 }); }
  tekSoru();
}
const tekHalka = (i, ic, kalan) => Tesbih.halka(tek.q.map((x) => x.h), tek.d, i, ic, kalan);
function tekPuan() { const p = $('#tkP'); p.hidden = false; p.textContent = `✓ ${tekDogru()} doğru`; }
function tekSoru() {
  const i = tek.sira[tek.k], q = tek.q[i], ikinci = tek.tur === 2, sn = ikinci ? Math.min(TEK_SURE, Tesbih.TUR2) : TEK_SURE; let bitti = false;
  document.querySelectorAll('body > i').forEach((e) => e.remove()); // önceki harfin konfetisi soruyu örtmesin
  clearInterval(sayac); arkaplan(); tekPuan(); const son = Date.now() + sn * 1000;
  E.innerHTML = `<div class="tsU"><span class="pill">${ikinci ? '2. tur, ' : ''}${tek.k + 1} / ${tek.sira.length}</span><span class="timer" id="tm"></span></div>
  ${tekHalka(i, Tesbih.soruIc(q.h, q.t), 100)}
  <form class="tsF" id="tsF" autocomplete="off"><button type="button" class="pas" id="tsPas">${ikinci ? 'Geç' : 'Pas'}</button><input id="tsI" aria-label="Cevabın" placeholder="${esc(q.h)} ile başlıyor" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="send"><button class="gon" type="submit">Gönder</button></form>`;
  tsBoy(); scrollTo(0, 0);
  const ver = (y, sure) => { if (bitti || !tek) return; bitti = true; clearInterval(sayac);
    if (y) { tek.d[i] = Tesbih.uyar(y, q.kb, q.yk) ? 'd' : 'y'; return tekCevap(i, y); }
    tek.d[i] = ikinci ? 'b' : 'p'; if (!ikinci && !sure) { Ses.ton(700, 0.08, 'sine', 0.15); return tekIleri(); } tekCevap(i, '', sure); };
  $('#tsF').onsubmit = (e) => { e.preventDefault(); const y = $('#tsI').value.trim(); if (y) ver(y); else $('#tsI').focus(); };
  $('#tsPas').onclick = () => ver('');
  if (matchMedia('(pointer:fine)').matches) $('#tsI').focus({ preventScroll: true });
  const tk = () => { if (!tek || !$('#tm')) return clearInterval(sayac); const kl = Math.max(0, son - Date.now()); $('#tm').textContent = '⏱ ' + Math.ceil(kl / 1000); Tesbih.yay(kl / (sn * 1000)); if (!kl) ver('', true); };
  tk(); sayac = setInterval(tk, 250);
}
function tekCevap(i, yazilan, sure) {
  const q = tek.q[i], s = tek.d[i], acik = s !== 'p'; klvKalk(); if (document.activeElement) document.activeElement.blur();
  let bas, alt = '';
  if (s === 'd') { arkaplan('ok'); Ses.dogru(); titret([60]); konfetiPatlat(70); bas = 'Doğru!'; }
  else if (s === 'y') { arkaplan('bad'); Ses.yanlis(); titret([120, 80, 120]); bas = 'Bu sefer olmadı'; alt = `<p>Sen yazdın: ${esc(yazilan)}</p>`; }
  else { arkaplan(); bas = sure ? 'Süre doldu' : 'İşte cevabı'; if (!acik) alt = '<p>Bu harf 2. turda yeniden gelecek.</p>'; }
  const biter = tek.k + 1 >= tek.sira.length && !(tek.tur === 1 && tek.sira.some((x) => tek.d[x] === 'p')); tekPuan();
  E.innerHTML = `<h1>${bas}</h1>${tekHalka(i, acik ? Tesbih.cevapIc(q.kb[0], q.why) : `<div class="h">${esc(q.h)}</div>`)}${alt}<button type="button" class="gbtn ana buyuk" id="tkI">${biter ? 'Sonucu gör' : 'Sonraki harf'}</button>`;
  E.querySelector('.ts').style.setProperty('--ts', 'min(100%, 420px, 54dvh)'); scrollTo(0, 0);
  $('#tkI').onclick = tekIleri; $('#tkI').focus({ preventScroll: true });
}
function tekSon() {
  const n = tek.q.length, dg = tekDogru(), eski = tekKayit(tek.u).iyi, rekor = eski != null && dg > eski, iyi = dg / n >= 0.6, kalan = tek.q.map((q, i) => ({ q, s: tek.d[i] })).filter((x) => x.s !== 'd');
  if (eski == null || rekor) tekYaz(tek.u, { iyi: dg }); arkaplan(); tek.k = -1; $('#tkP').hidden = true;
  if (iyi || rekor) { havaiFisek({ sure: 5000, yogun: 0.6 }); Ses.fanfar(); } else Ses.dogru();
  E.innerHTML = `<h1>${iyi ? 'Tebrikler!' : 'Tesbih tamamlandı'}</h1>${tekHalka(-1, `<div class="c">${dg} / ${n}</div><small>${rekor ? '🏆 Yeni en iyi sonucun!' : dg === n ? 'Hepsini bildin!' : 'doğru cevap'}${!rekor && eski != null ? `<br>En iyi sonucun: ${eski}` : ''}</small>`)}
  <div class="tkD"><button type="button" class="gbtn ana" id="tkY">📿 Yeni tesbih</button><button type="button" class="gbtn" id="tkH">Hesabıma dön</button></div>
  ${kalan.length ? `<section class="tkL"><h2>Bilemediğin harfler</h2><ol>${kalan.map(({ q }) => `<li><i>${esc(q.h)}</i><div>${esc(q.t)}<b>${esc(q.kb[0])}</b>${q.why ? `<small>${esc(q.why)}</small>` : ''}</div></li>`).join('')}</ol></section>` : ''}`;
  E.querySelector('.ts').style.setProperty('--ts', 'min(100%, 420px, 54dvh)'); scrollTo(0, 0);
  $('#tkY').onclick = () => { tek = null; tekAc(); }; $('#tkH').onclick = () => tekKapat();
}

/* ---------- Yarışmacı hesabı: kayıt ol, giriş yap, kayıt olmadan devam, beni hatırla, geçmişim ---------- */
const UYE_KEY = 'yarisma-uye' + (new URLSearchParams(location.search).get('tel') || '');
function uyeOku() { try { return JSON.parse(localStorage.getItem(UYE_KEY) || sessionStorage.getItem(UYE_KEY) || 'null'); } catch (e) { return null; } }
function uyeYaz(u, hat) { try { localStorage.removeItem(UYE_KEY); sessionStorage.removeItem(UYE_KEY); if (u) (hat ? localStorage : sessionStorage).setItem(UYE_KEY, JSON.stringify(u)); } catch (e) {} }
function uyeTazele(u) { try { const yer = localStorage.getItem(UYE_KEY) ? localStorage : sessionStorage; yer.setItem(UYE_KEY, JSON.stringify(u)); } catch (e) {} }
const HS = { geri: null, dogrulandi: false, kod: '' };
const kq = (s) => APP.querySelector(s);
let kartNo = 0; // geç gelen veri başka ekranın üstüne yazmasın diye
function kartAc(ic, genis) { kartNo++; APP.className = 'G' + (genis ? ' H' : ''); document.title = 'Bilgi Yarışması'; APP.innerHTML = `<div class="kart" id="kart">${LOGO}${ic}</div>`; scrollTo(0, 0); return kartNo; }
function hataVer(t) { const e = kq('#err'); if (!e) return; e.textContent = t; const c = kq('#kart'); c.classList.remove('salla'); void c.offsetWidth; c.classList.add('salla'); }
function rastgeleAv() { return AVATAR[Math.floor(Math.random() * AVATAR.length)]; }
function avIzgara(av) { return `<div class="av" id="avs">${AVATAR.map((a) => `<button type="button" data-a="${a}" class="${a === av ? 'on' : ''}">${a}</button>`).join('')}</div>`; }
function avBagla(cb) { kq('#avs').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; kq('#avs').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); cb(b.dataset.a); }; }
function gozBagla() { const g = kq('#goz'); if (g) g.onclick = () => { const p = kq('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; }; }
function kodAl() { return new URLSearchParams(location.search).get('kod') || HS.kod || ''; }
function kadiDuz(v) { return String(v || '').toLocaleLowerCase('tr').replace(/\s+/g, '.').replace(/[^a-z0-9çğıöşü._]/g, '').slice(0, 20); }
function katilKimlik(kod, uyeKod) { const e = kayitliOku(); return e && e.kod === kod && (e.uye || null) === (uyeKod || null) ? e.id : Math.random().toString(36).slice(2, 10); }
function kodGir() { const k = kq('#kod'); if (k) k.oninput = () => { k.value = k.value.replace(/\D/g, ''); }; }

/* 1) Seçim: iki yol + giriş bağlantısı */
function yolSec(hata) {
  HS.geri = null;
  kartAc(`<h1>Bilgi Yarışması</h1><p class="alt">Hoş geldin! Nasıl devam etmek istersin?</p>
  <div class="secim">
    <button class="gir" id="hKayit">✨ Kullanıcı kaydı oluştur<small>Puanların, rozetlerin ve geçmişin saklanır</small></button>
    <button class="gir ikinci" id="hMisafir">Kayıt olmadan devam et<small>Sadece bu yarışmaya katıl</small></button>
  </div>
  <div class="err" id="err" role="alert">${esc(hata || '')}</div>
  <button class="lnk" id="hGiris">Hesabın var mı? <u>Giriş yap</u></button>`);
  kq('#hKayit').onclick = () => kayit(); kq('#hMisafir').onclick = () => misafir(); kq('#hGiris').onclick = () => giris();
}

/* 2) Kayıt ol */
function kayit(hata) {
  let av = rastgeleAv(), elle = false;
  kartAc(`<h1>Kayıt ol</h1><p class="alt">Bir kere kaydol, kendi sayfan olsun</p>
  <form id="fm" autocomplete="on">
    <label class="lbl" for="ad">İsmin</label>
    <div class="fld"><span>👤</span><input id="ad" maxlength="16" placeholder="ör. Zeynep" autocomplete="nickname"></div>
    <label class="lbl" for="ku">Kullanıcı adı</label>
    <div class="fld"><span>@</span><input id="ku" name="username" maxlength="20" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="ör. zeynep.k"></div>
    <div class="ipucu">Küçük harf, rakam ve nokta. Girişte bunu yazacaksın.</div>
    <label class="lbl" for="pw">Şifre</label>
    <div class="fld"><span>🔒</span><input id="pw" name="password" type="password" autocomplete="new-password" placeholder="En az 4 karakter"><button type="button" class="goz" id="goz" aria-label="Şifreyi göster">👁</button></div>
    <div class="ipucu">Başka yerde kullandığın bir şifreyi seçme. Yarışma yöneticisi şifreni görebilir.</div>
    <div class="lbl" style="margin-top:4px">Simgen</div>${avIzgara(av)}
    <label class="hat" style="margin-top:6px"><input type="checkbox" id="hat"> Bu cihazda beni hatırla</label>
    <div class="err" id="err" role="alert">${esc(hata || '')}</div>
    <button class="gir" id="git" type="submit">Kaydol</button>
  </form>
  <div class="altlnk"><button class="lnk" id="geri">‹ Geri</button><button class="lnk" id="hGiris">Hesabın var mı? Giriş yap</button></div>`);
  avBagla((a) => (av = a)); gozBagla();
  kq('#ad').oninput = () => { if (!elle) kq('#ku').value = kadiDuz(kq('#ad').value); };
  kq('#ku').oninput = () => { elle = true; const k = kq('#ku'); k.value = kadiDuz(k.value); };
  kq('#geri').onclick = () => yolSec(); kq('#hGiris').onclick = () => giris();
  kq('#fm').onsubmit = async (e) => {
    e.preventDefault(); Ses._c();
    const ad = kq('#ad').value.trim().replace(/\s+/g, ' '), ku = kadiDuz(kq('#ku').value), pw = kq('#pw').value;
    if (ad.length < 2) return hataVer('İsmin en az 2 harf olmalı');
    if (ku.length < 3) return hataVer('Kullanıcı adı en az 3 harf olmalı');
    if (pw.length < 4) return hataVer('Şifre en az 4 karakter olmalı');
    const b = kq('#git'); b.disabled = true; b.textContent = 'Kaydediliyor...';
    try { const hat = kq('#hat').checked, u = await Veri.rpc('uye_kayit', { p_kadi: ku, p_sifre: pw, p_ad: ad, p_av: av, p_hatirla: hat }); uyeYaz(u, hat); HS.dogrulandi = true; hesapAna(null, 'Kaydın oluşturuldu 🎉'); }
    catch (er) { b.disabled = false; b.textContent = 'Kaydol'; hataVer(er.message); }
  };
  kq('#ad').focus();
}

/* 3) Giriş yap */
function giris(hata) {
  kartAc(`<h1>Giriş yap</h1><p class="alt">Kullanıcı adın ve şifrenle gir</p>
  <form id="fm" autocomplete="on">
    <label class="lbl" for="ku">Kullanıcı adı</label>
    <div class="fld"><span>@</span><input id="ku" name="username" maxlength="20" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="Kullanıcı adı"></div>
    <label class="lbl" for="pw">Şifre</label>
    <div class="fld"><span>🔒</span><input id="pw" name="password" type="password" autocomplete="current-password" placeholder="Şifre"><button type="button" class="goz" id="goz" aria-label="Şifreyi göster">👁</button></div>
    <label class="hat" style="margin-top:6px"><input type="checkbox" id="hat"> Bu cihazda beni hatırla</label>
    <div class="err" id="err" role="alert">${esc(hata || '')}</div>
    <button class="gir" id="git" type="submit">Giriş yap</button>
  </form>
  <button class="lnk" id="unut">Şifremi unuttum</button>
  <div class="bilgi" id="unutB" role="status" hidden></div>
  <div class="altlnk"><button class="lnk" id="geri">‹ Geri</button><button class="lnk" id="hKayit">Hesabın yok mu? Kaydol</button></div>`);
  gozBagla(); kq('#geri').onclick = () => yolSec(); kq('#hKayit').onclick = () => kayit();
  kq('#unut').onclick = async () => {
    const b = kq('#unutB'), ku = kadiDuz(kq('#ku').value); b.hidden = false;
    if (ku.length < 3) { b.innerHTML = '🔑 Önce yukarıya <b>kullanıcı adını</b> yaz, sonra yine <b>Şifremi unuttum</b>a bas.'; kq('#ku').focus(); return; }
    b.textContent = 'Gönderiliyor...';
    try { await Veri.rpc('uye_sifre_talep', { p_kadi: ku }); b.innerHTML = '✓ <b>Yöneticiye yeni şifre talebin iletildi.</b> Yönetici sana yeni şifreni söyleyecek. Girdikten sonra Profilim sayfasından kendi şifreni koyabilirsin.'; }
    catch (er) { b.textContent = 'Talep gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.'; }
  };
  kq('#ku').oninput = () => { const k = kq('#ku'); k.value = kadiDuz(k.value); };
  kq('#fm').onsubmit = async (e) => {
    e.preventDefault(); Ses._c();
    const b = kq('#git'); b.disabled = true; b.textContent = 'Kontrol ediliyor...';
    /* yönetici bilgileriyle girilirse yönetici sayfasına geçer (bilgiler üye sistemine gönderilmez) */
    if (typeof Yonetici !== 'undefined') { const sir = kq('#ku').value.trim().toLocaleLowerCase('tr') + ':' + kq('#pw').value.trim().toLocaleLowerCase('tr');
      try { const ben = await Veri.rpc('yonetici_ben', { s: sir }); if (ben && ben.rol === 'yonetici') { Yonetici.sirYaz(sir, kq('#hat').checked); b.textContent = 'Yönetici paneli açılıyor...'; location.href = KOK + 'yonetici/' + location.search; return; } } catch (_) {} }
    try { const hat = kq('#hat').checked, u = await Veri.rpc('uye_giris', { p_kadi: kadiDuz(kq('#ku').value), p_sifre: kq('#pw').value, p_hatirla: hat }); uyeYaz(u, hat); HS.dogrulandi = true; hesapAna(null, 'Tekrar hoş geldin!'); }
    catch (er) { b.disabled = false; b.textContent = 'Giriş yap'; hataVer(er.message); }
  };
  kq('#ku').focus();
}

/* 4) Kayıt olmadan devam: eski katılım formu */
function misafir(hata) {
  HS.geri = 'misafir';
  const k = kayitliOku(); let av = (k && !k.uye && k.av) || rastgeleAv();
  kartAc(`<h1>Bilgi Yarışması</h1><p class="alt">Kodu ve ismini yaz, katıl!</p>
  <form id="fm" autocomplete="off">
    <label class="lbl" for="kod">Yarışma kodu</label>
    <div class="fld"><span>#</span><input class="kod" id="kod" inputmode="numeric" maxlength="4" placeholder="••••" value="${esc(kodAl())}"></div>
    <label class="lbl" for="ad">İsmin</label>
    <div class="fld"><span>👤</span><input id="ad" maxlength="16" placeholder="ör. Zeynep" value="${esc((k && !k.uye && k.ad) || '')}"></div>
    <div class="lbl" style="margin-top:8px">Simgen</div>${avIzgara(av)}
    <div class="err" id="err" role="alert">${esc(hata || '')}</div>
    <button class="gir" id="git" type="submit">Katıl</button>
  </form>
  <div class="altlnk"><button class="lnk" id="geri">‹ Geri</button><button class="lnk" id="hKayit">Kendi sayfan için kaydol</button></div>`);
  avBagla((a) => (av = a)); kq('#geri').onclick = () => yolSec(); kq('#hKayit').onclick = () => kayit();
  kq('#kod').oninput = () => { kq('#kod').value = kq('#kod').value.replace(/\D/g, ''); if (kq('#kod').value.length === 4 && !kq('#ad').value) kq('#ad').focus(); };
  kq('#fm').onsubmit = (e) => {
    e.preventDefault(); Ses._c();
    const kod = kq('#kod').value, ad = kq('#ad').value.trim().replace(/\s+/g, ' ');
    if (!/^\d{4}$/.test(kod)) return hataVer('Yarışma kodu 4 haneli olmalı');
    if (ad.length < 2) return hataVer('İsmin en az 2 harf olmalı');
    const eski = kayitliOku(); HS.kod = kod;
    Oyuncu.basla({ kod, ad, av, ogr: (eski && !eski.uye && eski.ogr) || null, id: katilKimlik(kod, null) });
  };
  if (!kq('#kod').value) kq('#kod').focus(); else kq('#ad').focus();
}

/* Tek tuşla katıl: yönetici açık yarışmayı 'duyuru' kanalında 3 sn'de bir bildirir; yalnız giriş yapmış yarışmacı dinler */
/* "Pasaparola oyna" yalnız yönetici bireysel oyunu açtıysa görünür */
function tekBak() { if (!kq('#hTek')) return; Veri.rpc('tesbih_bireysel', {}).then((v) => { const b = kq('#hTek'); if (b) b.hidden = !v; }).catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) tekBak(); });
const Duyuru = {
  k: null, acik: new Map(), t: null,
  dinle() { if (this.k) return; this.k = kanal('duyuru', (m) => { if (m && m.t === 'tek') return tekBak(); if (!m || !/^\d{4}$/.test(String(m.kod))) return; if (m.t === 'acik') this.acik.set(m.kod, { ph: m.ph, z: Date.now() }); else if (m.t === 'bitti') this.acik.delete(m.kod); katilCiz(); });
    this.t = setInterval(() => { let d = false; this.acik.forEach((v, kod) => { if (Date.now() - v.z > 9000) { this.acik.delete(kod); d = true; } }); if (d) katilCiz(); }, 2000); },
  birak() { clearInterval(this.t); this.acik.clear(); if (this.k) { this.k.kapat(); this.k = null; } },
};
function katilCiz() {
  const y = kq('#yAcik'); if (!y) return; const l = [...Duyuru.acik.entries()], imza = JSON.stringify(l.map(([k, v]) => [k, v.ph === 'lobi']));
  if (y.dataset.imza === imza) return; y.dataset.imza = imza;
  y.innerHTML = l.length ? l.map(([k, v]) => `<button type="button" class="yKatil" data-k="${k}">🚀 ${v.ph === 'lobi' ? 'Yarışma açıldı, katıl!' : 'Yarışma sürüyor, katıl!'}<small>Kod ${k}</small></button>`).join('') : '<div class="yBekle">Yarışma açılınca buradan katılacaksın</div>';
  kq('#fm').hidden = l.length > 0;
}
function uyeKatil(kod) { const u = uyeOku(); if (!u) return yolSec(); const eski = kayitliOku(); HS.kod = kod;
  Oyuncu.basla({ kod, ad: u.ad, av: u.av, uye: u.kod, ogr: (eski && eski.uye === u.kod && eski.ogr) || null, id: katilKimlik(kod, u.kod) }); }
const bolumCtx = (b) => ({ ust: () => sayfaUst(b), bagla: sayfaBagla, no: () => kartNo, kartAc, kq, uyeOku, hata: hataVer, geri: (h) => hesapAna(h), oturumBitti: (m) => { uyeYaz(null); yolSec(m); } });

/* 5) Hesabım: kayıtlı yarışmacının ana ekranı */
function hesapAna(hata, mesaj) {
  const u = uyeOku(); if (!u) return yolSec(hata);
  HS.geri = 'hesap';
  kartAc(`<div class="uyeBas"><span class="uyeAv">${esc(u.av)}</span><div><h2>Merhaba ${esc(String(u.ad).split(' ')[0])}!</h2><small>@${esc(u.kadi)}</small></div></div>
  <p class="alt">${esc(mesaj || '')}</p>
  <div id="yAcik" style="width:100%" aria-live="polite"></div>
  <form id="fm" autocomplete="off">
    <label class="lbl" for="kod">Yarışma kodu</label>
    <div class="fld"><span>#</span><input class="kod" id="kod" inputmode="numeric" maxlength="4" placeholder="••••" value="${esc(kodAl())}"></div>
    <button class="gir" id="git" type="submit">Katıl</button>
  </form>
  <div class="err" id="err" role="alert">${esc(hata || '')}</div>
  <button class="gir ikinci genis" id="hTek" hidden>📿 Pasaparola oyna<small>Tek başına, karışık sorularla</small></button>
  <button class="gir ikinci genis" id="hGecmis">🌷 Benim sayfam</button>
  <button class="gir ikinci genis" id="hPanel" hidden>🛠 Yönetim paneli</button>
  <div class="altlnk"><button class="lnk" id="hProfil">✏️ Profilim</button><button class="lnk" id="hCik">Çıkış yap</button></div>`);
  /* yardımcı seçilen yarışmacıya yönetim paneli girişi */
  if (typeof Yonetici !== 'undefined') Veri.rpc('yonetici_ben', { s: 'y:' + u.token }).then((ben) => { const pb = kq('#hPanel'); if (!pb || !ben || ben.rol !== 'yardimci') return; pb.hidden = false;
    pb.onclick = () => { let kalici = false; try { kalici = !!localStorage.getItem(UYE_KEY); } catch (e) {} Yonetici.sirSil(); Yonetici.sirYaz('y:' + u.token, kalici); location.href = KOK + 'yonetici/' + location.search; }; }).catch(() => {});
  kodGir(); Duyuru.dinle(); katilCiz(); tekBak();
  kq('#yAcik').onclick = (e) => { const b = e.target.closest('.yKatil'); if (b) { Ses._c(); uyeKatil(b.dataset.k); } };
  Yanlislarim.yukle(u.token).then(takilRozet).catch(() => {}); // Benim sayfam'daki sayı hazır olsun
  kq('#hTek').onclick = () => { Ses._c(); tekAc(); }; kq('#hGecmis').onclick = () => gecmis(); kq('#hProfil').onclick = () => profil(); kq('#hCik').onclick = () => cikis();
  kq('#fm').onsubmit = (e) => {
    e.preventDefault(); Ses._c();
    const kod = kq('#kod').value; if (!/^\d{4}$/.test(kod)) return hataVer('Yarışma kodu 4 haneli olmalı');
    uyeKatil(kod);
  };
  if (!kq('#kod').value) kq('#kod').focus();
  if (!HS.dogrulandi) { HS.dogrulandi = true; Veri.rpc('uye_ben', { p_token: u.token }).then((y) => { if (y) uyeTazele({ ...u, ...y, token: u.token }); }).catch((er) => { if (/Oturum/.test(er.message)) { uyeYaz(null); yolSec('Oturumun sona erdi, tekrar giriş yap.'); } }); }
}
function profil() {
  const u = uyeOku(); if (!u) return yolSec(); let av = u.av;
  kartAc(`<h1>Profilim</h1><p class="alt">@${esc(u.kadi)}</p>
  <form id="fm" autocomplete="off">
    <label class="lbl" for="ad">İsmin</label>
    <div class="fld"><span>👤</span><input id="ad" maxlength="16" value="${esc(u.ad)}"></div>
    <div class="lbl" style="margin-top:4px">Simgen</div>${avIzgara(av)}
    <div class="err" id="err" role="alert"></div>
    <button class="gir" id="git" type="submit">Kaydet</button>
  </form>
  <details class="sd"><summary>🔑 Şifremi değiştir</summary>
    <form id="sf" autocomplete="on">
      <input type="text" name="username" autocomplete="username" value="${esc(u.kadi)}" hidden>
      <label class="lbl" for="pwE">Şu anki şifren</label>
      <div class="fld"><span>🔒</span><input id="pwE" type="password" autocomplete="current-password"></div>
      <label class="lbl" for="pwY">Yeni şifre</label>
      <div class="fld"><span>🔑</span><input id="pwY" type="password" autocomplete="new-password" placeholder="En az 4 karakter"></div>
      <div class="err" id="err2" role="alert"></div>
      <button class="gir ikinci" id="sfG" type="submit">Şifreyi değiştir</button>
    </form></details>
  <div class="altlnk"><button class="lnk" id="geri">‹ Geri</button></div>`);
  avBagla((a) => (av = a)); kq('#geri').onclick = () => hesapAna();
  kq('#sf').onsubmit = async (e) => {
    e.preventDefault(); const eski = kq('#pwE').value, yeni = kq('#pwY').value, h = kq('#err2');
    if (yeni.length < 4) { h.textContent = 'Yeni şifre en az 4 karakter olmalı'; return; }
    try { await Veri.rpc('uye_sifre_degistir', { p_token: u.token, p_eski: eski, p_yeni: yeni }); hesapAna(null, 'Şifren değişti ✓'); }
    catch (er) { if (/Oturum/.test(er.message)) { uyeYaz(null); return yolSec(er.message); } h.textContent = er.message; }
  };
  kq('#fm').onsubmit = async (e) => {
    e.preventDefault(); const ad = kq('#ad').value.trim().replace(/\s+/g, ' ');
    if (ad.length < 2) return hataVer('İsmin en az 2 harf olmalı');
    try { const y = await Veri.rpc('uye_guncelle', { p_token: u.token, p_ad: ad, p_av: av }); uyeTazele({ ...u, ...y, token: u.token }); hesapAna(null, 'Profilin güncellendi ✓'); }
    catch (er) { if (/Oturum/.test(er.message)) { uyeYaz(null); return yolSec(er.message); } hataVer(er.message); }
  };
}
async function cikis() {
  if (!(await onay('Hesaptan çıkılsın mı? Sayfana tekrar bakmak için kullanıcı adı ve şifren gerekir.', 'Çıkış yap'))) return;
  const u = uyeOku(); if (u) { Veri.rpc('uye_cikis', { p_token: u.token }).catch(() => {}); Oyuncu.birak(u.kod); }
  uyeYaz(null); HS.dogrulandi = false; yolSec();
}

/* 6) Benim sayfam: ortak başlık ve dört bölüm */
const BOLUM = [['yarisma', '🎮', 'Yarışmalarım'], ['kitap', '📚', 'Kitaplarım'], ['ders', '🎓', 'Derslerim'], ['takil', '🔁', 'Takıldığım sorular']];
function sayfaUst(sec) { const u = uyeOku() || {}, n = Yanlislarim.sayilar().eksik;
  return `<div class="gBas"><span class="uyeAv">${esc(u.av)}</span><div class="gAd"><h2>Benim sayfam</h2><small>${esc(u.ad)}, @${esc(u.kadi)}</small></div><button class="lnk" id="geri">‹ Geri</button></div>
  <nav class="bolum" aria-label="Benim sayfam bölümleri">${BOLUM.map(([k, i, ad]) => `<button type="button" data-b="${k}" class="${k === sec ? 'on' : ''}" ${k === sec ? 'aria-current="page"' : ''}><span>${i}</span><b>${ad}</b>${k === 'takil' ? `<em ${n ? '' : 'hidden'}>${n}</em>` : ''}</button>`).join('')}</nav>`; }
function takilRozet() { const e = kq('.bolum em'), n = Yanlislarim.sayilar().eksik; if (e) { e.textContent = n; e.hidden = !n; } }
function sayfaBagla() { kq('#kart').insertAdjacentHTML('beforeend', '<div class="sCik"><button type="button" id="sCik"><span aria-hidden="true">⎋</span> Hesaptan çık</button></div>'); kq('#sCik').onclick = cikis; kq('#geri').onclick = () => hesapAna(); kq('.bolum').onclick = (e) => { const b = e.target.closest('button'); if (b) sayfaAc(b.dataset.b); }; }
function sayfaAc(b) { if (b === 'takil') return Yanlislarim.ac(bolumCtx(b)); if (b === 'kitap') return Kitaplarim.ac(bolumCtx(b)); if (b === 'yarisma') return gecmis(); if (b === 'ders') return dersler(); return bosBolum(b); }
/* Derslerim: yöneticinin Dersler sayfasında eklediği dersler; başlığa basınca ders açılır */
async function dersler() {
  const u = uyeOku(); if (!u) return yolSec();
  const no = kartAc(`${sayfaUst('ders')}<div class="bos">⏳ Derslerin yükleniyor...</div>`, true); sayfaBagla();
  let l; try { l = (await Veri.rpc('uye_dersler', { p_token: u.token })) || []; if (no !== kartNo) return; }
  catch (er) { if (no !== kartNo) return; if (/Oturum/.test(er.message)) { uyeYaz(null); return yolSec(er.message); } return hesapAna('Derslerin açılamadı: ' + er.message); }
  const metin = (t) => t.split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${esc(p.trim()).replace(/https?:\/\/(?:(?!&(?:quot|lt|gt|#39);)[^\s<])+/g, (a) => `<a href="${a}" target="_blank" rel="noopener noreferrer">${a}</a>`)}</p>`).join('');
  const liste = () => {
    if (!l.length) return bosBolum('ders');
    kartAc(`${sayfaUst('ders')}<div class="drL">${l.map((d, i) => { const ic = `<span class="n">${i + 1}</span><b>${esc(d.baslik)}</b>`; return d.metin.trim() ? `<button type="button" data-i="${i}">${ic}<span class="o" aria-hidden="true">›</span></button>` : `<div>${ic}</div>`; }).join('')}</div>`, true); sayfaBagla();
    kq('.drL').onclick = (e) => { const b = e.target.closest('button'); if (b) oku(+b.dataset.i); };
  };
  const oku = (i) => { kartAc(`${sayfaUst('ders')}<button type="button" class="drGeri" id="drGeri">‹ Bütün dersler</button><article class="drO"><h3>${esc(l[i].baslik)}</h3>${metin(l[i].metin)}</article>`, true); sayfaBagla(); kq('#drGeri').onclick = liste; };
  liste();
}
/* henüz içeriği olmayan bölüm */
function bosBolum(b) { if (!uyeOku()) return yolSec(); const [, i, ad] = BOLUM.find((x) => x[0] === b);
  kartAc(`${sayfaUst(b)}<div class="bos bosB"><span>${i}</span>${ad} çok yakında burada olacak</div>`, true); sayfaBagla(); }

const ayTarih = (t) => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) + ', saat ' + d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); };
const oranRenk = (o) => (o >= 70 ? '#22A06B' : o >= 40 ? '#CA8E0B' : '#E42E16');
async function gecmis() {
  const u = uyeOku(); if (!u) return yolSec();
  const no = kartAc(`${sayfaUst('yarisma')}<div class="bos">⏳ Yarışmaların yükleniyor...</div>`, true); sayfaBagla();
  let v;
  try { v = await Veri.rpc('uye_gecmis', { p_token: u.token }); if (no !== kartNo) return; }
  catch (er) { if (no !== kartNo) return; if (/Oturum/.test(er.message)) { uyeYaz(null); return yolSec(er.message); } return hesapAna('Sayfan açılamadı: ' + er.message); }
  const Y = (v && v.yarismalar) || [];
  const top = Y.reduce((t, y) => t + (y.puan || 0), 0), dog = Y.reduce((t, y) => t + (y.dogru || 0), 0), sor = Y.reduce((t, y) => t + (y.soru_sayisi || y.cevaplanan || 0), 0);
  const bir = Y.filter((y) => y.sira === 1).length, oran = sor ? Math.round((100 * dog) / sor) : 0;
  const rz = {}; Y.forEach((y) => (y.rozetler || []).forEach((r) => (rz[r] = (rz[r] || 0) + 1)));
  const kn = {}; Y.forEach((y) => (y.cevaplar || []).forEach((c) => { if (!c.konu) return; const o = (kn[c.konu] ||= { d: 0, t: 0 }); o.t++; if (c.dogru_mu) o.d++; }));
  const konular = Object.entries(kn).map(([k, o]) => ({ k, o: Math.round((100 * o.d) / o.t), t: o.t })).sort((a, b) => a.o - b.o);
  const soruSatir = (c) => `<li><span class="d" style="background:${c.dogru_mu ? '#22A06B' : c.cevap_verdi ? '#E42E16' : '#9AA8A9'}">${c.dogru_mu ? '✓' : c.cevap_verdi ? '✗' : '⏰'}</span><div><div>${esc(c.soru)}</div>${!c.dogru_mu && c.dogru_cevap ? `<div class="dc">Doğru cevap: ${esc(c.dogru_cevap)}</div>` : ''}</div></li>`;
  kartAc(`${sayfaUst('yarisma')}
  ${Y.length ? `
  <div class="kpi4"><div><b>${Y.length}</b><span>Yarışma</span></div><div><b>${top}</b><span>Toplam puan</span></div><div><b>%${oran}</b><span>Doğru</span></div><div><b>${bir}</b><span>👑 Birincilik</span></div></div>
  ${Object.keys(rz).length ? `<h3>🏅 Rozetlerim</h3><div class="rzs">${Object.entries(rz).map(([r, n]) => `<span class="rz">${esc(r)}${n > 1 ? ` ×${n}` : ''}</span>`).join('')}</div>` : ''}
  ${Y.map((y) => `<details class="yr"><summary><span class="sb${y.sira === 1 ? ' ilk' : ''}">${y.sira === 1 ? '👑' : (y.sira || '-') + '.'}<small>${y.katilimci || ''} kişi</small></span><span class="yi"><b>${esc((y.konular || []).join(', ') || 'Yarışma')}</b><small>${ayTarih(y.tarih)}</small>${(y.cevaplar || []).length ? '<span class="yGor"><i aria-hidden="true">▾</i><span class="kp">Soruları gör</span><span class="ac">Soruları gizle</span></span>' : ''}</span><span class="yp">${y.puan || 0} puan<small>${y.dogru || 0} / ${y.soru_sayisi || y.cevaplanan || 0} doğru</small></span></summary>
    <div class="ic">${(y.rozetler || []).length ? `<div class="rzs">${y.rozetler.map((r) => `<span class="rz">${esc(r)}</span>`).join('')}</div>` : ''}${(y.cevaplar || []).length ? `<ol>${y.cevaplar.map(soruSatir).join('')}</ol>` : '<p class="bos">Bu yarışmanın soru ayrıntısı yok.</p>'}</div></details>`).join('')}
  ${konular.length ? `<h3>📊 Konulara göre</h3>${konular.map((x) => `<div class="kbar"><span>${esc(x.k)}</span><i><b style="width:${x.o}%;background:${oranRenk(x.o)}"></b></i><span>%${x.o}</span></div>`).join('')}` : ''}`
  : `<div class="bos">🌱 Henüz kayıtlı yarışman yok.<br>Hesabınla katıldığın yarışmalar burada görünecek.</div><button class="gir" id="hKatil">Yarışmaya katıl</button>`}`, true);
  sayfaBagla(); Kitaplarim.esle(uyeOku()); /* okuma kaydı hesaba gönderilir */ const k = kq('#hKatil'); if (k) k.onclick = () => hesapAna();
}

window.Hesap = {
  ac(hata) { if (hata && HS.geri === 'misafir') return misafir(hata); if (uyeOku()) return hesapAna(hata); return yolSec(hata); },
  kayit, giris, gecmis, oku: uyeOku,
};

window.Oyuncu = {
  kayitliOku,
  /* hesaptan çıkan, açık yarışmadaki kaydını da bırakır; kimlik saklı kalır, aynı hesapla dönerse puanı durur */
  birak(uye) { const e = kayitliOku(); if (!e || (e.uye || null) !== (uye || null)) return; const k = kanal(e.kod, () => {}, (st) => { if (st === 'SUBSCRIBED') { k.gonder({ t: 'ayril', id: e.id }); setTimeout(() => k.kapat(), 500); } }); },
  ayril() { try { Kamera.tel.bitir(); if (ch && ben) { const c = ch; ch = null; c.gonder({ t: 'ayril', id: ben.id }); setTimeout(() => c.kapat(), 100); } localStorage.removeItem(BEN_KEY); } catch (e) {} },
  basla(b) {
    Duyuru.birak();
    APP.className = 'O';
    APP.innerHTML = `<div class="conn" id="conn" hidden>Bağlantı kuruluyor...</div><div class="top" id="top" hidden><div class="me" id="me"></div><div class="pt" id="pt">0 puan</div></div><main id="ekran"></main><div class="foot"><img src="${KOK}logo.png" alt="" style="width:22px;height:22px;background:var(--bz);border-radius:6px;padding:2px;vertical-align:middle;margin-right:6px">Dersevim Bilgi Yarışması</div>`;
    const e = kayitliOku(); yeniMi = { eski: e && e.kod === b.kod && e.id !== b.id ? e.id : undefined };
    E = $('#ekran'); ben = b; toplam = 0; sonDurum = null; bekDe = false; kayitliYaz(); baglan();
  },
};

})();
