/* Yanlışlarım: yarışmacının bugüne kadarki bütün yanlışları, konu süzgeci, "Öğrendim" takibi ve tek tek üstünden geçme.
   Kendi hızında, süresiz ve puansız: lider tablosuna yazmaz. Bir soru sonraki yarışmada yine yanlış yapılırsa Eksiklerim'e geri döner (sunucu hesaplar). */
window.Yanlislarim = (function () {
const CSS = `
.G .yKatil{width:100%;border:0;border-radius:18px;padding:16px 14px;background:#C42812;color:var(--bz);font:800 24px/1.1 var(--disp);cursor:pointer;box-shadow:0 7px 0 #8E1B0B;animation:yNab 1.4s ease-in-out infinite;margin:4px 0 8px}
.G .yKatil small{display:block;font:800 14px var(--body);margin-top:5px}
.G .yKatil:active{transform:translateY(4px);box-shadow:0 3px 0 #8E1B0B}
@keyframes yNab{50%{transform:scale(1.03)}}
.G .yBekle{width:100%;background:#EEF6F6;border-radius:14px;padding:9px 12px;font-weight:800;font-size:14px;color:var(--muted);text-align:center}
.G .yIler{background:#EEF6F6;border-radius:18px;padding:14px 16px}
.G .yIler b{font:800 20px/1.2 var(--disp);color:var(--ink)}
.G .yIler i{display:block;height:14px;border-radius:99px;background:var(--bz);overflow:hidden;margin-top:8px}
.G .yIler i u{display:block;height:100%;border-radius:99px;background:#22A06B;transition:width .5s}
.G .ySek{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#E6F1F2;border-radius:16px;padding:5px;margin:12px 0 8px}
.G .ySek button{border:0;border-radius:12px;padding:11px 4px;background:none;font:800 15px var(--body);white-space:nowrap;color:var(--ink);cursor:pointer}
.G .ySek button.on{background:var(--bz);box-shadow:0 2px 6px rgba(10,40,44,.18)}
.G .yKon{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.G .yKon button{border:2px solid #CFE3E4;border-radius:99px;background:var(--bz);padding:7px 13px;font:800 14px var(--body);color:var(--ink);cursor:pointer}
.G .yKon button.on{background:var(--bg1);border-color:var(--bg1);color:var(--bz)}
.G details.yS{border:2px solid #E6F1F2;border-radius:16px;margin:6px 0;overflow:hidden}
.G details.yS summary{list-style:none;cursor:pointer;padding:12px 14px;display:flex;gap:10px;align-items:flex-start}
.G details.yS summary::-webkit-details-marker{display:none}
.G details.yS summary::after{content:"▾";margin-left:auto;color:var(--bg1);font-size:18px;transition:transform .2s}
.G details.yS[open] summary::after{transform:rotate(180deg)}
.G .yS .ys{font-weight:800;font-size:17px;line-height:1.35}
.G .yS small{display:block;font-weight:700;font-size:13.5px;color:var(--muted);margin-top:3px}
.G .yS .yi{padding:0 14px 14px}
.G .yDog{background:#E3F4EC;color:#14593A;border-radius:12px;padding:10px 12px;font-weight:800}
.G .yAc{color:#45595A;font-weight:700;font-size:15.5px;line-height:1.45;margin-top:8px}
.G .yBtn{border:0;border-radius:14px;padding:12px 16px;font:800 17px var(--body);cursor:pointer;background:#1B7F52;color:var(--bz);margin-top:10px}
.G .yBtn.sade{background:#E6F1F2;color:var(--ink)}
.G .yUst{display:flex;align-items:center;gap:12px;margin:8px 0 10px}
.G .yUst span{font-weight:800;color:var(--muted);white-space:nowrap}
.G .yUst i{flex:1;height:10px;background:#E6F1F2;border-radius:99px;overflow:hidden}
.G .yUst i u{display:block;height:100%;background:var(--bg1);border-radius:99px;transition:width .4s}
.G .ySoru{font:800 23px/1.3 var(--body);text-align:center;margin:4px 0 14px;text-wrap:balance}
.G .ySik{display:grid;gap:10px}
.G .ySik button{display:flex;align-items:center;gap:12px;border:0;border-radius:18px;padding:15px 16px;color:var(--bz);font:800 18px/1.25 var(--body);text-align:left;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.2)}
.G .ySik button span{font-size:22px;flex:none}
.G .ySik button:disabled{cursor:default}
.G .ySik button.sol{opacity:.35;box-shadow:none}
.G .ySik button.dg{background:#1B7F52!important}
.G .ySik button.yn{background:#C42812!important;box-shadow:inset 0 0 0 4px #8E1B0B}
.G .yAlt{text-align:center;margin-top:14px}
.G .yAlt .kar{--kb:104px}
.G .yAlt .kBalon{background:#FFF1CC;font-size:17px}
.G .yAlt .kBalon::after{border-top-color:#FFF1CC}
.G .yIki{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:6px}
@media (min-width:600px){.G .ySik{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.G .yKatil{animation:none}}`;
{ const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }

let K = null;                       // oyuncu.js yardımcıları: kartAc, kq, uyeOku, oturumBitti, geri
let L = [], sekme = 'eksik', konu = '';
const eksik = () => L.filter((x) => !x.ogrendi), bilinen = () => L.filter((x) => x.ogrendi);
const suz = (l) => (konu ? l.filter((x) => x.konu === konu) : l);
const kar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let kimin = null;
async function yukle(token) { if (kimin !== token) { kimin = token; L = []; } L = (await Veri.rpc('uye_yanlislar', { p_token: token })) || []; return L; }
/* Öğrendim / geri al: ekranda hemen değişir, kayıt olmazsa eski hâline döner */
async function isaretle(x, deger) {
  const eski = x.ogrendi; x.ogrendi = deger;
  try { await Veri.rpc('uye_ogrendi', { p_token: K.uyeOku().token, p_soru: x.soru, p_ogrendi: deger }); return true; }
  catch (e) { x.ogrendi = eski; if (/Oturum/.test(e.message)) K.oturumBitti(e.message); else K.hata('Kaydedilemedi. İnternetini kontrol edip tekrar dene.'); return false; }
}

async function ac(ctx) {
  K = ctx; sekme = 'eksik'; konu = '';
  const u = K.uyeOku(); if (!u) return K.geri();
  const no = K.kartAc(`${K.ust()}<div class="bos">⏳ Soruların yükleniyor...</div>`, true); K.bagla();
  try { await yukle(u.token); if (no !== K.no()) return; } catch (e) { if (no !== K.no()) return; return /Oturum/.test(e.message) ? K.oturumBitti(e.message) : K.geri('Takıldığın sorular açılamadı: ' + e.message); }
  ciz();
}

function ciz() {
  const e = eksik(), b = bilinen(), n = L.length, kn = {};
  (sekme === 'eksik' ? e : b).forEach((x) => (kn[x.konu] = (kn[x.konu] || 0) + 1));
  if (konu && !kn[konu]) konu = '';
  const l = suz(sekme === 'eksik' ? e : b), cozulur = l.filter((x) => (x.yanlislar || []).length).length;
  const satir = (x) => `<details class="yS" data-i="${L.indexOf(x)}"><summary><div><div class="ys">${esc(x.soru)}</div><small>${esc(x.konu || 'Diğer')}, ${x.kez} kez takıldın${!x.ogrendi && x.son_dogru && x.son_dogru > x.son_yanlis ? '. Son yarışmada doğru bildin!' : ''}</small></div></summary>
    <div class="yi">${x.dogru ? `<div class="yDog">✓ ${esc(x.dogru)}</div>` : '<div class="yAc">Bu soru artık soru bankasında yok.</div>'}${x.aciklama ? `<div class="yAc">💡 ${esc(x.aciklama)}</div>` : ''}<button class="yBtn${x.ogrendi ? ' sade' : ''}" data-o="${x.ogrendi ? 0 : 1}">${x.ogrendi ? '↩ Eksiklerime geri al' : '✓ Öğrendim'}</button></div></details>`;
  K.kartAc(`${K.ust()}
  ${n ? `<div class="yIler"><b>${e.length ? (b.length ? `Takıldığın ${n} sorudan ${b.length} tanesini öğrendin` : `Takıldığın ${n} soru var, haydi çözelim`) : 'Hepsini öğrendin, harikasın! 🌷'}</b><i><u style="width:${Math.round((100 * b.length) / n)}%"></u></i></div>
  <div class="ySek" role="tablist"><button role="tab" data-t="eksik" aria-selected="${sekme === 'eksik'}" class="${sekme === 'eksik' ? 'on' : ''}">Eksiklerim (${e.length})</button><button role="tab" data-t="tamam" aria-selected="${sekme === 'tamam'}" class="${sekme === 'tamam' ? 'on' : ''}">Öğrendiklerim (${b.length})</button></div>
  ${Object.keys(kn).length > 1 ? `<div class="yKon"><button data-k="" class="${konu ? '' : 'on'}">Tümü</button>${Object.entries(kn).sort((a, c) => c[1] - a[1]).map(([k, s]) => `<button data-k="${esc(k)}" class="${konu === k ? 'on' : ''}">${esc(k || 'Diğer')} (${s})</button>`).join('')}</div>` : ''}
  ${sekme === 'eksik' && cozulur ? `<button class="gir" id="yBasla">▶ Başla, ${cozulur} soru</button>` : ''}
  <div class="err" id="err" role="alert"></div>
  ${l.length ? l.map(satir).join('') : `<div class="bos">${sekme === 'eksik' ? '🎉 Eksiğin kalmadı. Yeni yarışmada görüşürüz!' : '🌱 Öğrendiğin sorular burada birikecek.'}</div>`}`
  : '<div class="bos">🌷 Takıldığın soru yok!<br>Hesabınla katıldığın yarışmalarda bilemediğin sorular burada görünecek.</div>'}`, true);
  K.bagla();
  const kart = K.kq('#kart');
  kart.querySelectorAll('.ySek button').forEach((x) => (x.onclick = () => { sekme = x.dataset.t; konu = ''; ciz(); }));
  kart.querySelectorAll('.yKon button').forEach((x) => (x.onclick = () => { konu = x.dataset.k; ciz(); }));
  kart.querySelectorAll('.yS .yBtn').forEach((x) => (x.onclick = async () => { const s = L[+x.closest('.yS').dataset.i], y = scrollY; x.disabled = true; if (await isaretle(s, x.dataset.o === '1')) { ciz(); scrollTo(0, y); } else x.disabled = false; }));
  const bs = K.kq('#yBasla'); if (bs) bs.onclick = () => calis(l.filter((x) => (x.yanlislar || []).length).sort((a, c) => c.kez - a.kez));
}

/* Üstünden geçme: tek tek, süresiz. Doğru bilince çocuk kendisi karar verir: öğrendim mi, yine sorulsun mu */
function calis(sorular) {
  let i = 0, bildi = 0, ogrendi = 0; const yine = [];
  const soru = () => {
    const x = sorular[i], sik = kar([x.dogru, ...x.yanlislar]);
    K.kartAc(`<div class="yUst"><span>${i + 1} / ${sorular.length}</span><i><u style="width:${(100 * i) / sorular.length}%"></u></i><button class="lnk" id="geri">Bitir</button></div>
    <div class="ySoru">${esc(x.soru)}</div>
    <div class="ySik">${sik.map((s, n) => `<button data-n="${n}" style="background:${SIK[n % 4].r}"><span>${SIK[n % 4].s}</span>${esc(s)}</button>`).join('')}</div>
    <div class="err" id="err" role="alert"></div><div class="yAlt" id="yAlt" aria-live="polite"></div>`, true);
    K.kq('#geri').onclick = () => (i || bildi ? sonuc() : ciz());
    const bt = [...K.kq('#kart').querySelectorAll('.ySik button')];
    bt.forEach((b) => (b.onclick = () => {
      const ok = sik[+b.dataset.n] === x.dogru;
      bt.forEach((z, n) => { z.disabled = true; const s = z.querySelector('span'); if (sik[n] === x.dogru) { z.classList.add('dg'); s.textContent = '✓'; } else if (z === b) { z.classList.add('yn'); s.textContent = '✗'; } else z.classList.add('sol'); });
      if (ok) { bildi++; Ses.dogru(); konfetiPatlat(70); } else { Ses.yanlis(); yine.push(x); }
      K.kq('#yAlt').innerHTML = `${ok ? karakter('kirmizi', 'sevinc', 'Aferin, bildin!') : karakter('sari', 'uzgun', 'Olsun, şimdi öğrendin')}
        ${ok ? '' : `<div class="yDog">✓ ${esc(x.dogru)}</div>`}${x.aciklama ? `<div class="yAc">💡 ${esc(x.aciklama)}</div>` : ''}
        <div class="yIki">${ok ? '<button class="yBtn" id="yO">✓ Öğrendim</button><button class="yBtn sade" id="yS">Sonra yine sor</button>' : '<button class="yBtn" id="yS">Sıradaki soru</button>'}</div>`;
      const o = K.kq('#yO'), s = K.kq('#yS');
      if (o) o.onclick = async () => { o.disabled = s.disabled = true; if (await isaretle(x, true)) { ogrendi++; ileri(); } else if (K.kq('#yO')) o.disabled = s.disabled = false; };
      s.onclick = ileri;
      K.kq('#yAlt').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }));
  };
  const ileri = () => { i++; if (i < sorular.length) soru(); else sonuc(); };
  const sonuc = () => {
    const kalan = eksik().length, cevap = bildi + yine.length;
    if (cevap && !yine.length) konfetiPatlat(130);
    K.kartAc(`<div class="yAlt">${karakter('kirmizi', 'dans', yine.length ? 'Güzel çalıştın!' : 'Hepsini bildin!')}
      <h1>${cevap} sorudan ${bildi} doğru</h1><p class="alt">${ogrendi ? `${ogrendi} soru Öğrendiklerim'e geçti. ` : ''}${kalan ? `Eksiklerimde ${kalan} soru kaldı.` : 'Hiç eksiğin kalmadı!'}</p>
      <div class="yIki">${yine.length ? `<button class="yBtn" id="yT">Bilemediğim ${yine.length} soruyu tekrar çöz</button>` : ''}<button class="yBtn sade" id="yL">Listeme dön</button></div></div>`, true);
    const t = K.kq('#yT'); if (t) t.onclick = () => calis(yine.slice()); K.kq('#yL').onclick = () => { sekme = 'eksik'; ciz(); };
  };
  soru();
}
return { ac, yukle, sayilar: () => ({ eksik: eksik().length, toplam: L.length }) };
})();
