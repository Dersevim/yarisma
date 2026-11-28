/* Katılımcı ekranı */
(function () {
const BEN_KEY = 'yarisma-ben' + (new URLSearchParams(location.search).get('tel') || '');

const $ = (s) => document.querySelector(s); let E = null;
let ben = null;          // {kod,id,ad,av}
let ch = null, sonDurum = null, secim = null, qiAktif = -1, gonderTimer = null, bitis = 0, sayac = null, toplam = 0, hostGordu = false;

function kayitliOku() { try { return JSON.parse(localStorage.getItem(BEN_KEY) || 'null'); } catch (e) { return null; } }
function kayitliYaz() { try { localStorage.setItem(BEN_KEY, JSON.stringify(ben)); } catch (e) {} }
function arkaplan(c) { APP.className = 'O ' + (c || ''); }

/* 2) Kanala bağlan ve katıl */
function baglan() {
  if (ch) ch.kapat();
  hostGordu = false;
  bekle('Yarışmaya bağlanılıyor...');
  ch = kanal(ben.kod, mesaj, (st) => {
    $('#conn').hidden = st === 'SUBSCRIBED';
    if (st === 'SUBSCRIBED') katil();
  });
  setTimeout(() => { if (!hostGordu) { if (ch) ch.kapat(); ch = null; Giris.goster('Bu kodla açık bir yarışma bulunamadı. Kodu kontrol et.'); }; }, 7000);
}
function katil() { ch.gonder({ t: 'katil', id: ben.id, ad: ben.ad, av: ben.av, ogr: ben.ogr || null }); }

function ustBar() {
  $('#top').hidden = false;
  $('#me').innerHTML = `<span style="font-size:22px">${ben.av}</span>${esc(ben.ad)}`;
  $('#pt').textContent = toplam + ' puan';
}
function bekle(m, alt) { arkaplan(); E.innerHTML = `<div class="spin"></div><h2>${esc(m)}</h2>${alt ? `<p>${esc(alt)}</p>` : ''}`; }

/* 3) Sunucudan gelen mesajlar */
function mesaj(m) {
  if (!ch) return;
  if (m.t === 'adin' && m.id === ben.id) { hostGordu = true; ben.ad = m.ad; if (m.ogr) ben.ogr = m.ogr; kayitliYaz(); ustBar(); if (m.sec) adSec(m.sec); else if (secimde) { secimde = false; sonDurum = null; bekle('Hazırsın!', 'Yarışma birazdan başlıyor.'); } return; }
  if (m.t === 'red' && m.id === ben.id) { hostGordu = true; ch.kapat(); ch = null; Giris.goster(m.neden); return; }
  if (m.t === 'al' && m.id === ben.id && m.qi === qiAktif) { clearInterval(gonderTimer); gonderTimer = null; return; }
  if (m.t === 'kim') { katil(); return; } // sunucu yeniden açıldı
  if (m.t !== 'st') return;
  const oyuncu = m.oy && m.oy.some((o) => o[0] === ben.id);
  if (m.oy && !oyuncu) { katil(); return; } // listede yoksak yeniden katıl
  hostGordu = true;
  const anahtar = m.ph + ':' + (m.qi ?? '');
  if (sonDurum === anahtar && m.ph !== 'soru') return;
  const yeni = sonDurum !== anahtar; sonDurum = anahtar;
  if (m.sonuc && m.sonuc[ben.id]) toplam = m.sonuc[ben.id][2];
  ustBar();
  if (m.ph === 'lobi') { if (!secimde) lobi(m); }
  else if (m.ph === 'hazir') hazir(m);
  else if (m.ph === 'oku') { if (yeni) oku(m); }
  else if (m.ph === 'soru') { if (yeni) soru(m); else bitis = Date.now() + m.kalan; }
  else if (m.ph === 'cevap') cevap(m);
  else if (m.ph === 'sira') sira(m);
  else if (m.ph === 'son') son(m);
}

function lobi(m) {
  arkaplan();
  E.innerHTML = `<div class="big">${ben.av}</div><h1 class="pop">Hazırsın!</h1>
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
  E.innerHTML = `<span class="pill">Soru ${m.qi + 1} / ${m.qn}</span>${m.konu ? `<p>${esc(m.konu)}</p>` : ''}${m.cift ? '<div class="cift pop">Son soru! Puanlar ×2</div>' : ''}<div class="geri nab" id="geri">3</div><h2>Hazır ol!</h2>`;
  let n = 3; sayac = setInterval(() => { n--; const g = $('#geri'); if (!g || n <= 0) return clearInterval(sayac); g.textContent = n; g.classList.remove('nab'); void g.offsetWidth; g.classList.add('nab'); }, 1000);
}
function oku(m) {
  arkaplan(); clearInterval(sayac);
  E.innerHTML = `<span class="pill">Soru ${m.qi + 1} / ${m.qn}${m.cift ? ' · ×2' : ''}</span><div class="q big pop">${esc(m.soru)}</div>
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
  if (!r || r[0] === null) {
    arkaplan('bad');
    E.innerHTML = `<div class="res pop">⏰</div><h1>Süre yetmedi</h1><p>Doğru cevap:</p><div class="pill">${SIK[m.dogru].s} ${esc(m.dogruMetin)}</div>${aciklama(m)}`;
    Ses.yanlis(); return;
  }
  if (r[0]) {
    arkaplan('ok'); Ses.dogru(); titret([60]); konfetiPatlat(r[5] >= 3 ? 160 : 110);
    E.innerHTML = `<div class="res pop">✓</div><h1>Doğru!</h1><div class="pill pop">+${r[1]} puan</div>${r[5] >= 2 ? `<p>🔥 ${r[5]} doğru üst üste</p>` : ''}${aciklama(m)}`;
  } else {
    arkaplan('bad'); Ses.yanlis(); titret([120, 80, 120]);
    E.innerHTML = `<div class="res pop">✗</div><h1>Bu sefer olmadı</h1><p>Doğru cevap:</p><div class="pill">${SIK[m.dogru].s} ${esc(m.dogruMetin)}</div>${aciklama(m)}<p>Bir sonrakinde yaparsın!</p>`;
  }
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
  return `<div class="isl"><div class="isl-b">👥 Sıralama · ${l.length} kişi</div><ol>${l.map((o) => `<li class="${o.id === ben.id ? 'ben' : ''}${o.r[3] <= 3 ? ' ust' : ''}"><span class="isl-no">${o.r[3] === 1 ? '👑' : o.r[3]}</span><span class="isl-av">${esc(o.av)}</span><span class="isl-ad">${esc(o.ad)}${o.id === ben.id ? ' <small>(sen)</small>' : ''}</span><b class="isl-p">${o.r[2]}</b></li>`).join('')}</ol></div>`;
}
function benGoster() { const b = E.querySelector('.isl li.ben'); if (b) b.scrollIntoView({ block: 'nearest' }); }
function sira(m) {
  arkaplan(); const r = m.sonuc[ben.id];
  if (!r) return;
  E.innerHTML = `<p>Sıralaman</p><div class="rank pop">${r[3]}.</div>${hareket(r)}<div class="pill">${r[2]} puan</div>
  <p>${r[3] === 1 ? 'Zirvedesin! 👑' : r[7] ? (r[8] > 0 ? `${esc(r[7])} ile arandaki fark ${r[8]} puan. Yetişebilirsin!` : `${esc(r[7])} ile başa baş gidiyorsunuz!`) : ''}</p>${liste(m)}`;
  benGoster();
}
function son(m) {
  const r = m.sonuc[ben.id]; arkaplan(r && r[3] <= 3 ? 'ok' : '');
  if (r && r[3] <= 3) { konfeti(140); Ses.fanfar(); }
  const madalya = r ? ['🥇', '🥈', '🥉'][r[3] - 1] || '🎉' : '🎉';
  const rz = (m.rozet && m.rozet[ben.id]) || [];
  if (rz.length && !(r && r[3] <= 3)) { konfeti(80); Ses.dogru(); }
  E.innerHTML = `<div class="res pop">${madalya}</div><h1>Yarışma bitti!</h1>${rz.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${rz.map((x) => `<span class="pill pop">${esc(x)}</span>`).join('')}</div>` : ''}
  ${r ? `<div class="rank">${r[3]}.</div><div class="pill">${r[2]} puan · ${r[6] || 0} doğru</div>` : ''}
  <p>Katıldığın için teşekkürler!</p>${liste(m)}`;
}


window.Oyuncu = {
  kayitliOku,
  ayril() { try { if (ch && ben) { const c = ch; ch = null; c.gonder({ t: 'ayril', id: ben.id }); setTimeout(() => c.kapat(), 100); } localStorage.removeItem(BEN_KEY); } catch (e) {} },
  basla(b) {
    APP.className = 'O';
    APP.innerHTML = `<div class="conn" id="conn" hidden>Bağlantı kuruluyor...</div><div class="top" id="top" hidden><div class="me" id="me"></div><div class="pt" id="pt">0 puan</div></div><main id="ekran"></main><div class="foot"><img src="${KOK}logo.png" alt="" style="width:22px;height:22px;background:#fff;border-radius:6px;padding:2px;vertical-align:middle;margin-right:6px">Dersevim · Bilgi Yarışması</div>`;
    E = $('#ekran'); ben = b; toplam = 0; sonDurum = null; kayitliYaz(); baglan();
  },
};

})();
