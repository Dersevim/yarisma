/* Yönetici: oyunun beyni. Soru bankası şifreli. */
(function () {

/* Şifreli soru bankası: cevaplar bu sayfada açık durmaz, şifreyle çözülür */
const BANKA = {"s":"1zb0JzAr79nMm++SZStxYQ==","i":"GboTdm1ZGjFoM5tX","c":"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"};

const $ = (s) => document.querySelector(s); let E = null, AKTIF = false;
let BANK = null;           // çözülmüş soru bankası
let G = null;              // oyun durumu
let ch = null, tick = null, yayinT = null;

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

/* ---------- 1) Kurulum ---------- */
function kurulum() {
  const say = (k) => BANK.q.filter((q) => q.s === k).length;
  E.innerHTML = `<div class="center"><div class="card setup pop">
    <h1 style="font-size:40px;color:var(--bg1)">Yarışmayı hazırla</h1>
    <div class="lbl">Konular</div>
    <div class="sets" id="sets">${Object.entries(BANK.sets).map(([k, ad]) => `<label><input type="checkbox" value="${k}" checked> ${esc(ad)} <span style="margin-left:auto;color:var(--muted)">${say(k)}</span></label>`).join('')}</div>
    <details id="liste"><summary class="lbl" style="cursor:pointer;font-size:16px;color:var(--bg1)">📋 Soruları gör ve seç (<span id="secsay"></span> soru seçili)</summary>
      <div class="sl">${Object.entries(BANK.sets).map(([k, ad]) => `<div class="sg"><b>${esc(ad)}</b>${BANK.q.map((q, i) => q.s === k ? `<label class="si"><input type="checkbox" data-i="${i}" data-s="${k}" checked><span><span class="st">${esc(q.t)}</span><span class="sa">✓ ${esc(q.o[0])}</span><span class="sw">✗ ${q.o.slice(1).map(esc).join(' · ')}</span></span></label>` : '').join('')}</div>`).join('')}</div>
    </details>
    <div class="row">
      <div><div class="lbl">Soru sayısı</div><input id="adet" type="number" min="1" value="10" style="width:110px"></div>
      <div><div class="lbl">Süre (saniye)</div><select id="sure"><option>10</option><option>15</option><option selected>20</option><option>30</option><option>45</option></select></div>
      <label style="display:flex;gap:8px;align-items:center;font-weight:800;margin-top:18px"><input type="checkbox" id="kar" checked style="width:22px;height:22px"> Soruları karıştır</label>
    </div>
    <div class="row">
      <div><div class="lbl">Puanlama</div><select id="pmod"><option value="dogru" selected>Doğruluk: her doğru 1000 puan (önerilen)</option><option value="hiz">Hız: erken bilen daha çok puan alır</option></select></div>
      <label style="display:flex;gap:8px;align-items:center;font-weight:800;margin-top:18px"><input type="checkbox" id="cift" checked style="width:22px;height:22px"> Son soru çift puan</label>
    </div>
    <p style="color:var(--muted);font-weight:700;margin:0;font-size:14px">Her sorudan önce soru birkaç saniye tek başına okunur, sonra şıklar açılır. Cevaptan sonra açıklama herkesin telefonuna da gider.</p>
    <details><summary class="lbl" style="cursor:pointer">Kendi sorularımı ekle</summary>
      <p style="color:var(--muted);font-weight:700;margin:8px 0">Her satıra bir soru: <b>Soru | Doğru cevap | Yanlış | Yanlış | Yanlış</b> (2 ile 4 şık)</p>
      <textarea id="ek" rows="5" style="width:100%" placeholder="Kur'an kaç sureden oluşur? | 114 | 110 | 120"></textarea>
      <label style="display:flex;gap:8px;align-items:center;font-weight:800;margin-top:6px"><input type="checkbox" id="yalnizek"> Yalnız kendi sorularımı kullan</label>
    </details>
    <div class="err" id="err"></div>
    <button class="btn ana" id="ac" style="background:var(--bg1);color:#fff">Yarışmayı aç ›</button>
  </div></div>`;
  const sayGuncelle = () => { const n = document.querySelectorAll('.si input:checked').length; $('#secsay').textContent = n; $('#adet').value = Math.min(10, n) || 1; };
  $('#sets').onchange = (e) => { const k = e.target.value; document.querySelectorAll(`.si input[data-s="${k}"]`).forEach((x) => (x.checked = e.target.checked)); sayGuncelle(); };
  $('#liste').onchange = (e) => { const k = e.target.dataset.s; const hepsi = [...document.querySelectorAll(`.si input[data-s="${k}"]`)]; document.querySelector(`#sets input[value="${k}"]`).checked = hepsi.some((x) => x.checked); sayGuncelle(); };
  sayGuncelle();
  $('#ac').onclick = () => {
    const seciliSoru = new Set([...document.querySelectorAll('.si input:checked')].map((x) => +x.dataset.i));
    const ek = $('#ek').value.split('\n').map((l) => l.split('|').map((x) => x.trim()).filter(Boolean)).filter((p) => p.length >= 3 && p.length <= 5).map((p) => ({ s: 'ek', t: p[0], o: p.slice(1), why: '' }));
    let havuz = $('#yalnizek').checked ? ek : BANK.q.filter((q, i) => seciliSoru.has(i)).concat(ek);
    if (!havuz.length) return ($('#err').textContent = 'En az bir konu seç ya da soru ekle');
    if ($('#kar').checked) havuz = karistir(havuz);
    const adet = Math.max(1, Math.min(havuz.length, +$('#adet').value || 10));
    const sorular = havuz.slice(0, adet).map((q) => {
      const sira = karistir(q.o.map((_, i) => i)); // şıkların yerini karıştır, doğru cevap 0. sıradan gelir
      return { t: q.t, o: sira.map((i) => q.o[i]), c: sira.indexOf(0), why: q.why, konu: BANK.sets[q.s] || '' };
    });
    yeniOyun(sorular, +$('#sure').value, $('#pmod').value, $('#cift').checked);
  };
}

/* ---------- oyun ---------- */
function yeniOyun(sorular, sure, pmod, cift) {
  G = { kod: String(1000 + Math.floor(Math.random() * 9000)), olusma: Date.now(), sorular, sure, pmod, cift, ist: [], ph: 'lobi', qi: -1, qBas: 0, okuBitis: 0, oy: {}, cv: {}, sonuc: {} };
  kaydet(); baglan(); goster();
}
function baglan() {
  if (ch) ch.kapat();
  ch = kanal(G.kod, mesaj, (st) => { $('#durum').textContent = st === 'SUBSCRIBED' ? '🟢 Bağlı · Kod ' + G.kod : '🟠 Bağlanıyor...'; if (st === 'SUBSCRIBED') { ch.gonder({ t: 'kim' }); yayinla(); } });
  clearInterval(yayinT); yayinT = setInterval(yayinla, 3000); // geç gelenler ve kopanlar için
}
function oyuncuListesi() { return Object.entries(G.oy).map(([id, o]) => [id, o.ad, o.av]); }

function mesaj(m) {
  if (!G) return;
  if (m.t === 'katil') {
    const ad = String(m.ad || '').slice(0, 16).trim(); if (!ad) return;
    if (G.oy[m.id]) { ch.gonder({ t: 'adin', id: m.id, ad: G.oy[m.id].ad }); yayinla(); return; }
    if (G.atilan && G.atilan.includes(m.id)) { ch.gonder({ t: 'red', id: m.id, neden: 'Yarışma yöneticisi seni çıkardı.' }); return; }
    let son = ad, n = 2; const adlar = new Set(Object.values(G.oy).map((o) => o.ad.toLowerCase()));
    while (adlar.has(son.toLowerCase())) son = ad.slice(0, 13) + ' ' + n++;
    G.oy[m.id] = { ad: son, av: AVATAR.includes(m.av) ? m.av : '🐱', top: 0, seri: 0, dogru: 0, sira: 0 };
    kaydet(); ch.gonder({ t: 'adin', id: m.id, ad: son }); Ses.giris();
    if (G.ph === 'lobi') goster(); yayinla();
    return;
  }
  if (m.t === 'cvp' && G.ph === 'soru' && m.qi === G.qi && G.oy[m.id]) {
    ch.gonder({ t: 'al', id: m.id, qi: m.qi });
    if (G.cv[m.id]) return;
    const q = G.sorular[G.qi]; if (!(m.c >= 0 && m.c < q.o.length)) return;
    G.cv[m.id] = { c: m.c, ms: Math.max(0, Date.now() - G.qBas) }; kaydet();
    const n = Object.keys(G.cv).length, el = $('#cvs'); if (el) el.textContent = n;
    Ses.ton(500 + n * 20, 0.05, 'sine', 0.08);
    if (n >= Object.keys(G.oy).length) setTimeout(() => G.ph === 'soru' && cevapla(), 600); // herkes cevapladı
  }
}

/* yayın: oyunculara yalnız gerekeni gönder (doğru cevap soru bitmeden gitmez) */
function yayinla() {
  if (!ch || !G) return;
  const m = { t: 'st', ph: G.ph, qi: G.qi, qn: G.sorular.length };
  if (G.ph === 'lobi') m.oy = oyuncuListesi();
  if (G.ph === 'hazir') { m.cift = ciftMi(); m.konu = G.sorular[G.qi].konu; }
  if (G.ph === 'oku') { m.soru = G.sorular[G.qi].t; m.kalan = Math.max(0, G.okuBitis - Date.now()); m.cift = ciftMi(); }
  if (G.ph === 'soru') { const q = G.sorular[G.qi]; m.soru = q.t; m.sik = q.o; m.kalan = Math.max(0, G.qBas + G.sure * 1000 - Date.now()); m.cift = ciftMi(); }
  if (G.ph === 'cevap' || G.ph === 'sira' || G.ph === 'son') { m.sonuc = G.sonuc; if (G.ph === 'cevap') { const q = G.sorular[G.qi]; m.dogru = q.c; m.dogruMetin = q.o[q.c]; m.why = q.why; } }
  ch.gonder(m);
}

function siraHesapla() {
  const l = Object.entries(G.oy).sort((a, b) => b[1].top - a[1].top || a[1].ad.localeCompare(b[1].ad, 'tr'));
  l.forEach(([id, o], i) => { o.onceki = o.sira || 0; o.sira = i + 1; });
  return l;
}
function ciftMi() { return !!G.cift && G.qi === G.sorular.length - 1 && G.sorular.length > 1; }
function okumaSuresi(t) { return Math.max(3000, Math.min(7000, t.length * 70)); } // uzun soruya daha çok okuma süresi
let akisT = null;
function soruBaslat() {
  clearTimeout(akisT); clearInterval(tick);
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
  G.ph = 'soru'; G.qBas = Date.now() + 300; kaydet();
  goster(); yayinla(); Ses.ton(880, 0.15, 'triangle', 0.15); Muzik.cal('soru');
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
function cevapla() {
  if (G.ph !== 'soru') return; clearInterval(tick);
  const q = G.sorular[G.qi];
  G.sonuc = {};
  for (const [id, o] of Object.entries(G.oy)) {
    const c = G.cv[id];
    let ok = null, p = 0;
    if (c) {
      ok = c.c === q.c;
      if (ok) { o.seri++; o.dogru++; p = (G.pmod === 'hiz' ? Math.round(1000 * (1 - Math.min(1, c.ms / (G.sure * 1000)) / 2)) : 1000) + Math.min(300, (o.seri - 1) * 100); if (ciftMi()) p *= 2; }
      else o.seri = 0;
    } else o.seri = 0;
    o.top += p; o.son = { ok, p };
  }
  const l = siraHesapla();
  l.forEach(([id, o], i) => { const ust = l[i - 1]; G.sonuc[id] = [o.son.ok, o.son.p, o.top, o.sira, o.onceki, o.seri, o.dogru, ust ? ust[1].ad : '', ust ? ust[1].top - o.top : 0]; });
  const bilen = Object.values(G.cv).filter((c) => c.c === q.c).length;
  G.ist[G.qi] = { bilen, cevap: Object.keys(G.cv).length, kisi: Object.keys(G.oy).length };
  G.ph = 'cevap'; kaydet(); Muzik.dur(); Ses.gong(); goster(); yayinla();
}
function ileri() {
  if (!G) return;
  if (G.ph === 'lobi') { if (!Object.keys(G.oy).length) { if (!confirm('Henüz katılan yok. Yarışmayı prova olarak baştan sona görmek ister misin?')) return; G.prova = true; } soruBaslat(); }
  else if (G.ph === 'hazir' || G.ph === 'oku') { clearTimeout(akisT); sikBaslat(); }
  else if (G.ph === 'soru') cevapla();
  else if (G.ph === 'cevap') { G.ph = 'sira'; kaydet(); goster(); yayinla(); }
  else if (G.ph === 'sira') { if (G.qi + 1 < G.sorular.length) soruBaslat(); else { G.ph = 'son'; kaydet(); goster(); yayinla(); } }
  else if (G.ph === 'son') { G.ph = 'tekrar'; kaydet(); goster(); }
}

/* ---------- ekranlar ---------- */
function goster() {
  if (G.ph === 'lobi') lobi();
  else if (G.ph === 'soru') soruEkrani();
  else if (G.ph === 'cevap') cevapEkrani();
  else if (G.ph === 'sira') siraEkrani();
  else if (G.ph === 'son') sonEkrani();
  else if (G.ph === 'hazir') hazirEkrani();
  else if (G.ph === 'oku') okuEkrani();
  else if (G.ph === 'tekrar') tekrarEkrani();
}
function katilmaLinki() { const u = new URL(KOK, location.href); u.search = ''; u.hash = ''; if (YEREL) u.searchParams.set('yerel', '1'); u.searchParams.set('kod', G.kod); return u.toString(); }
function qrSvg(t) { try { const q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { return ''; } }

function lobi() {
  Muzik.cal('lobi');
  const l = oyuncuListesi(), link = katilmaLinki(), kisa = link.replace(/^https?:\/\//, '').replace(/\?.*$/, '');
  E.innerHTML = `<div class="lobi">
    <div style="display:flex;flex-direction:column;gap:3vh;min-height:0">
      <div class="join"><div><div class="u">Telefondan ya da bilgisayardan gir:<b>${esc(kisa)}</b></div><div class="u" style="margin-top:2vh">Yarışma kodu</div></div></div>
      <div class="join"><div class="k pop">${G.kod}</div><div class="qr pop" title="Büyütmek için tıkla">${qrSvg(link)}</div></div>
      <div class="oy" id="oy">${l.map(([id, ad, av]) => `<span data-id="${id}" title="Çıkarmak için tıkla"><i>${av}</i>${esc(ad)}</span>`).join('')}</div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2vh">
      <div class="say">${l.length} kişi</div>
      <button class="btn ana" id="bas">${l.length ? 'Başlat ›' : 'Prova yap ›'}</button>
      <div style="font-weight:700;opacity:.8;font-size:14px">${G.sorular.length} soru · ${G.sure} sn</div>
    </div></div>`;
  $('#bas').onclick = ileri;
  $('.qr').onclick = () => { const d = document.createElement('div'); d.className = 'qrbuyuk'; d.innerHTML = `<div class="qr">${qrSvg(link)}</div><div class="k">${G.kod}</div><p>Kapatmak için dokun</p>`; d.onclick = () => d.remove(); document.body.appendChild(d); };
  $('#oy').onclick = (e) => { const s = e.target.closest('span'); if (!s) return; const id = s.dataset.id; if (!confirmCik(G.oy[id].ad)) return; delete G.oy[id]; (G.atilan ||= []).push(id); ch.gonder({ t: 'red', id, neden: 'Yarışma yöneticisi seni çıkardı.' }); kaydet(); lobi(); yayinla(); };
}
function confirmCik(ad) { return window.confirm ? confirm(ad + ' yarışmadan çıkarılsın mı?') : true; }

function sikHtml(q, cevapModu) {
  const say = q.o.map(() => 0); Object.values(G.cv).forEach((c) => say[c.c]++);
  const top = Math.max(1, Object.values(G.cv).length);
  return `<div class="opts n${q.o.length}">${q.o.map((s, i) => `<div class="o up ${cevapModu ? (i === q.c ? 'ok' : 'dim') : ''}" style="--i:${i};background:${SIK[i].r}">
    ${cevapModu ? `<div class="fill" data-w="${(say[i] / top) * 100}"></div>` : ''}<span class="s">${SIK[i].s}</span><span class="t">${esc(s)}</span>${cevapModu ? `<span class="n">${say[i]}</span>` : ''}</div>`).join('')}</div>`;
}
function hazirEkrani() {
  const q = G.sorular[G.qi];
  E.innerHTML = `<div class="center"><div class="pill pop">Soru ${G.qi + 1} / ${G.sorular.length}${q.konu ? ' · ' + esc(q.konu) : ''}</div>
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
  $('#yeni').onclick = () => $('#sifirla').click();
}
function soruEkrani() {
  const q = G.sorular[G.qi];
  E.innerHTML = `<div class="qh"><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length}</span><span class="pill">Kod ${G.kod}</span></div>
  <div class="qt pop">${esc(q.t)}</div>
  <div class="mid">
    <div class="ring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="50" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="10"/><circle id="rc" cx="55" cy="55" r="50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="0"/></svg><b id="rk">${G.sure}</b></div>
    <div class="cnt"><b id="cvs">${Object.keys(G.cv).length}</b>cevap / ${Object.keys(G.oy).length}</div>
  </div>
  ${sikHtml(q, false)}
  <div style="display:flex;justify-content:flex-end"><button class="btn" id="atla">Süreyi bitir ›</button></div>`;
  $('#atla').onclick = cevapla;
}
function cevapEkrani() {
  const q = G.sorular[G.qi];
  const bilen = Object.entries(G.cv).filter(([, c]) => c.c === q.c).sort((a, b) => a[1].ms - b[1].ms).map(([id]) => G.oy[id]).filter(Boolean);
  E.innerHTML = `<div class="qh"><span class="pill">Soru ${G.qi + 1} / ${G.sorular.length}</span><span class="pill">${bilen.length} kişi bildi</span></div>
  <div class="qt" style="font-size:clamp(24px,2.8vw,46px)">${esc(q.t)}</div>
  ${sikHtml(q, true)}
  ${q.why ? `<div class="why up" style="--i:4">💡 ${esc(q.why)}</div>` : ''}
  <div class="bil">${bilen.slice(0, 12).map((o, i) => `<span class="up" style="--i:${i + 5}">${i === 0 ? '⚡ ' : ''}${o.av} ${esc(o.ad)}</span>`).join('')}${bilen.length > 12 ? `<span>+${bilen.length - 12}</span>` : ''}</div>
  <div style="display:flex;justify-content:flex-end;margin-top:auto"><button class="btn ana" id="il">Sıralama ›</button></div>`;
  setTimeout(() => document.querySelectorAll('.fill').forEach((f) => (f.style.width = f.dataset.w + '%')), 300);
  $('#il').onclick = ileri;
}
function siraEkrani() {
  const l = Object.values(G.oy).sort((a, b) => a.sira - b.sira).slice(0, 8);
  const son = G.qi + 1 >= G.sorular.length;
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(40px,4.4vw,72px)">Sıralama</h1>
  <div class="lb" id="lb">${l.map((o) => {
    const mv = o.onceki && o.onceki !== o.sira ? (o.onceki > o.sira ? `<span class="mv u">▲${o.onceki - o.sira}</span>` : `<span class="mv d">▼${o.sira - o.onceki}</span>`) : '<span class="mv"></span>';
    return `<div class="r" data-o="${o.onceki || o.sira}" data-s="${o.sira}"><span class="no">${o.sira}.</span><span>${o.av}</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(o.ad)}${o.seri >= 3 ? ' 🔥' : ''}</span>${mv}<span class="p">${o.top}</span></div>`;
  }).join('')}</div>
  <div style="display:flex;justify-content:flex-end;margin-top:auto"><button class="btn ana" id="il">${son ? 'Sonuçlar 🏆' : 'Sonraki soru ›'}</button></div>`;
  // önceki sıradan yeni sıraya kayma animasyonu
  const rows = [...document.querySelectorAll('#lb .r')];
  if (rows.length) {
    const h = rows[0].getBoundingClientRect().height + 8;
    rows.forEach((r) => { const d = (+r.dataset.o - +r.dataset.s) * h; r.style.transition = 'none'; r.style.transform = `translateY(${Math.max(-8 * h, Math.min(8 * h, d))}px)`; });
    requestAnimationFrame(() => requestAnimationFrame(() => rows.forEach((r) => { r.style.transition = ''; r.style.transform = ''; })));
  }
  $('#il').onclick = ileri;
}
function sonEkrani() {
  Muzik.dur();
  const l = Object.values(G.oy).sort((a, b) => a.sira - b.sira);
  const p = [l[1], l[0], l[2]]; const h = ['32vh', '44vh', '24vh'], bg = ['#EEF0F5', '#FFD54F', '#F6B88E'], no = [2, 1, 3], gec = [3.2, 6, 0.8];
  E.innerHTML = `<h1 class="pop" style="text-align:center;font-size:clamp(44px,5vw,84px)">🏆 Kazananlar</h1>
  <div class="pod">${p.map((o, i) => o ? `<div class="c"><div class="a pop" style="animation-delay:${gec[i] + .4}s">${o.av}</div><div class="nm up" style="animation-delay:${gec[i] + .4}s">${esc(o.ad)}</div>
    <div class="st" style="height:${h[i]};background:${bg[i]};animation-delay:${gec[i]}s">${no[i]}<small>${o.top} puan · ${o.dogru} doğru</small></div></div>` : '<div class="c"></div>').join('')}</div>
  ${l.length > 3 ? `<div class="rest up" style="animation-delay:7s">${l.slice(3, 40).map((o) => `<span>${o.av} ${esc(o.ad)} · ${o.dogru} doğru</span>`).join('')}</div>` : ''}
  <div style="display:flex;justify-content:flex-end"><button class="btn ana up" id="tk" style="animation-delay:7.5s">Zorlanılan soruları tekrar et ›</button></div>`;
  $('#tk').onclick = ileri;
  Ses.davul(5.6); setTimeout(() => { if (G && G.ph === 'son') { Ses.fanfar(); konfeti(220); } }, 6000);
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

/* ---------- başlat / kapat ---------- */
function iskelet() {
  APP.className = 'Y';
  APP.innerHTML = `<div class="bg" aria-hidden="true"><i style="width:40vw;height:40vw;left:-10vw;top:-10vw"></i><i style="width:30vw;height:30vw;right:-8vw;bottom:-8vw;animation-delay:-5s"></i><i style="width:14vw;height:14vw;right:20vw;top:6vh;animation-delay:-9s"></i></div>
  <main id="ekran"></main>
  <div class="bar"><button id="ses" title="Ses (M)">${Ses.ac ? '🔊 Ses' : '🔇 Sessiz'}</button><button id="muz" title="Müzik">${Muzik.ac ? '🎵 Müzik' : '🎵 Kapalı'}</button><button id="tam" title="Tam ekran (F)">⛶ Tam ekran</button><span class="sp"></span><span id="durum" style="font-weight:800;opacity:.8"></span><button id="sifirla" title="Yarışmayı kapat">✕ Yeni yarışma</button><button id="cikis" title="Oturumu kapat">⎋ Çıkış</button></div>`;
  E = $('#ekran');
  $('#ses').onclick = () => { Ses.ac = !Ses.ac; $('#ses').textContent = Ses.ac ? '🔊 Ses' : '🔇 Sessiz'; };
  $('#muz').onclick = () => { Muzik.ac = !Muzik.ac; $('#muz').textContent = Muzik.ac ? '🎵 Müzik' : '🎵 Kapalı'; if (!Muzik.ac) Muzik.dur(); else if (G && G.ph === 'lobi') Muzik.cal('lobi'); else if (G && G.ph === 'soru') Muzik.cal('soru'); };
  $('#tam').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
  $('#sifirla').onclick = () => { if (G && !confirm('Bu yarışma kapatılsın mı? Puanlar silinir.')) return; durdur(); try { localStorage.removeItem('yarisma-sunucu'); } catch (e) {} kurulum(); };
  $('#cikis').onclick = () => { if (G && !confirm('Çıkış yapılsın mı? Açık yarışma kapanır.')) return; durdur(); BANK = null; sirSil(); try { localStorage.removeItem('yarisma-sunucu'); } catch (e) {} AKTIF = false; Giris.goster(); };
}
function durdur() { clearTimeout(akisT); Muzik.dur(); clearInterval(tick); clearInterval(yayinT); if (ch) ch.kapat(); ch = null; G = null; const d = $('#durum'); if (d) d.textContent = ''; }
addEventListener('keydown', (e) => {
  if (!AKTIF || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); ileri(); }
  if (e.key === 'm' || e.key === 'M') $('#ses').click();
  if (e.key === 'f' || e.key === 'F') $('#tam').click();
});
window.Yonetici = {
  coz, sirOku, sirSil,
  sirYaz(sir, hatirla) { try { (hatirla ? localStorage : sessionStorage).setItem('yarisma-pw', sir); } catch (e) {} },
  basla(bank) {
    BANK = bank; AKTIF = true; iskelet();
    const g = yukle();
    if (g) { G = g; baglan(); if (['hazir', 'oku', 'soru'].includes(G.ph)) { G.qi--; soruBaslat(); } else goster(); }
    else kurulum();
  },
};

})();
