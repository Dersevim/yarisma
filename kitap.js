/* Kitaplarım: yöneticinin öğrencilere açtığı kitaplar. Metin arşivden (Supabase kaynak) olduğu gibi gelir, hiçbir yeri değiştirilmez;
   yalnız kitabın kendi "İçindekiler" listesine göre bölümlere ayrılarak gösterilir. Okunan bölümler, kalınan yer ve notlar cihazda ve yarışmacının hesabında tutulur.
   Basılı kitabın sayfa numaraları sayfalar.js'ten gelir; metne yazılmaz. Okuma ekranında her basılı sayfa bir yapraktır; sayfa bilgisi olmayan kitapta her bölüm bir yapraktır. */
window.Kitaplarim = (function () {
const CSS = `
.G .kRaf{display:grid;gap:12px}
.G .kKit{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;border:3px solid #D4E7E8;border-radius:20px;padding:14px;background:#fff}
.G .kKap{flex:none;width:92px;height:124px;border-radius:6px 12px 12px 6px;background:#0E6B75;box-shadow:inset 7px 0 0 #0A4F57,0 6px 14px rgba(10,40,44,.28);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px 8px 8px 14px;text-align:center;font:800 14px/1.15 var(--disp)}
.G .kKap img{width:34px;height:34px;background:#fff;border-radius:9px;padding:3px}
.G .kBil{flex:1;min-width:0}
.G .kDg{flex:0 0 100%;display:flex;gap:10px}
.G .kDg .yBtn{flex:1;margin:0;line-height:1.2}
.G .yBtn.not{background:#fff;color:var(--bg1);box-shadow:inset 0 0 0 3px var(--bg1)}
@media (max-width:599px){.G .kDg{flex-wrap:wrap}.G .kDg .yBtn{flex:1 1 40%;padding:13px 4px;font-size:16px}.G .kDg .yBtn:first-child{flex-basis:100%}}
.G .yBtn.sari{background:#F4C24E;color:#3A2A00}
.G .kBil h3{font:800 22px/1.15 var(--disp);margin:0 0 4px}
.G .kBil small,.G .kIl{display:block;font-weight:800;font-size:14px;color:var(--muted)}
.G .kBil i,.G .kUst i{display:block;height:10px;border-radius:99px;background:#E6F1F2;overflow:hidden;margin:8px 0 0}
.G .kBil i u,.G .kUst i u{display:block;height:100%;background:#22A06B;border-radius:99px}
.G .kCb u{transform-origin:0 50%;animation:kDol 1.4s .25s cubic-bezier(.2,.7,.2,1) both}
@keyframes kDol{from{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.G .kCb u{animation:none}}
.G .kOz{display:block;width:100%;margin:0 0 12px;padding:13px 16px;border:3px solid #D4E7E8;border-radius:18px;background:#fff;color:var(--ink);text-align:left;cursor:pointer}
.G .gir.kDv{font-size:19px;line-height:1.2;margin:4px 0 14px}
.G .kOz.fi{box-sizing:border-box;cursor:default;margin:0 0 8px}
.G button.kOz:hover{border-color:var(--bg1)}
.G .kOz span{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.G .kOz b{font:800 18px/1.2 var(--disp)}
.G .kOz em{font:800 20px/1.2 var(--disp);color:#1B7F52;font-variant-numeric:tabular-nums}
.G .kOz .kCb{display:block;height:14px;border-radius:99px;background:#E6F1F2;overflow:hidden;margin:8px 0 6px}
.G .kOz .kCb u{display:block;height:100%;background:#22A06B;border-radius:99px}
.G .kOz small{font:800 14px/1.3 var(--body);color:var(--muted)}
.G .kUst{background:#EEF6F6;border-radius:18px;padding:12px 16px;margin-bottom:8px}
.G .kUst b{font:800 22px/1.2 var(--disp)}
.G .kUst.fi{background:none;padding:4px 0 0;text-align:center}
.G .kUst.fi h2{font:800 30px/1.15 var(--disp);letter-spacing:.06em;margin:0}
.G .kNo{display:block;text-align:right;font-weight:800;font-size:14px;margin:12px 0 2px}
.G .kFi{width:100%;max-width:640px;margin:0 auto;text-align:left}
.G .kFi h3{font:800 20px/1.2 var(--disp);text-align:center;margin:20px 0 6px}
.G .kSt{display:flex;align-items:flex-end;border-radius:10px;scroll-margin:120px}
.G .kSt.a1{padding-left:26px}
.G .kSt.a2{padding-left:40px}
.G .kSt button{border:0;background:none;padding:9px 0;font:700 16.5px/1.3 var(--body);color:var(--ink);cursor:pointer;text-align:left}
.G .kSt .b{flex:0 1 auto}
.G .kSt .b.ok::after{content:" ✓";color:#1B7F52;font-weight:800}
.G .kSt i{flex:1 0 14px;border-bottom:2px dotted #9DB9BB;margin:0 4px 15px}
.G .kSt .n{flex:none;font-weight:800;min-width:30px;text-align:right;font-variant-numeric:tabular-nums}
.G .kSt .cok{display:flex;flex-wrap:wrap;justify-content:flex-end;flex:0 1 auto;max-width:46%;column-gap:5px}
.G .kSt .cok .n{min-width:0}
.G .kSt button:hover,.G .kSt button:focus-visible{color:var(--bg1);text-decoration:underline}
.G .kOku [data-y]{scroll-margin-top:72px}
.G .kOku .vur{background:#FFF1C2;border-radius:8px;box-shadow:0 0 0 5px #FFF1C2}
.G .kAr{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:8px 0;border-bottom:2px solid #E6F1F2;margin-bottom:10px}
.G .kAr div{display:flex;align-items:center;gap:8px}
.G .kAr .kIl{white-space:nowrap}
.G .kAr button.yz{border:2px solid #CFE3E4;background:#fff;border-radius:12px;min-width:44px;min-height:40px;font:800 16px var(--body);color:var(--ink);cursor:pointer}
.G .kOku{position:relative;box-sizing:border-box;width:100%;max-width:640px;margin:6px auto 0;padding:22px 26px 14px 34px;color:#2B2620;background:linear-gradient(90deg,rgba(94,66,24,.26),rgba(94,66,24,.09) 14px,rgba(94,66,24,0) 40px),#FFFBF0;border-radius:4px 12px 12px 4px}
.G #kOku{min-height:56vh;display:flex;flex-direction:column;box-shadow:inset 0 0 0 1px #EADFC6,3px 2px 0 -1px #FBF4E2,4px 3px 0 -1px #DCCFB2,7px 5px 0 -2px #FBF4E2,8px 6px 0 -2px #DCCFB2,0 14px 26px rgba(60,42,12,.16)}
@media (max-width:520px){.G .kAr{margin:0 -14px 10px;padding:8px 14px}.G #kOku{width:calc(100% + 24px);margin-left:-12px}.G .kOku{padding:18px 18px 12px 28px}}
.G .kOku h2{font:800 27px/1.2 var(--disp);margin:14px 0 12px;text-wrap:balance}
.G .kOku h2:first-child{margin-top:2px}
.G .kOku h4{font:800 1.08em/1.3 var(--body);color:var(--bg1);margin:1.3em 0 .4em}
.G .kOku p{margin:0 0 .85em;font-weight:600;line-height:1.65;overflow-wrap:break-word}
.G .kOku .kRs{margin:4px 0 14px;text-align:center}.kOku .kRs img{display:block;width:100%;height:auto;mix-blend-mode:multiply}.kOku .kDn{font-size:.86em;color:#75684C}
.kOku .kUs{display:block;text-align:center;font:800 13px/1.3 var(--body);color:#75684C;border-bottom:1px solid #E4D8BC;padding-bottom:8px;margin-bottom:12px}
.G .kOku .kSn{display:block;margin-top:auto;padding-top:10px;text-align:center;font:800 15px/1.4 var(--body);color:#75684C;font-variant-numeric:tabular-nums}
.G .kCev{position:fixed;z-index:30;overflow:hidden;pointer-events:none;border-radius:4px 12px 12px 4px}
.G .kCev>*{position:absolute;left:0;top:0}
.G .kCev .kYz{width:100%;height:100%;overflow:hidden;background:linear-gradient(90deg,rgba(94,66,24,.26),rgba(94,66,24,.09) 14px,rgba(94,66,24,0) 40px),#FFFBF0;will-change:clip-path,transform}
.G .kCev .kYz .kOku{margin:0;max-width:none;width:100%;background:none}
.G .kCev .kSrt{transform-origin:0 0;background:#F6EDD6}
.G .kCev .kSrt .kOku{opacity:.1}
.G .kCev u{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;will-change:transform}
.G .kCev u::before{content:"";position:absolute;top:-3000px;height:6000px}
.G .kCev .gA::before{left:-2px;width:90px;background:linear-gradient(90deg,rgba(50,34,8,.42),rgba(50,34,8,.14) 35%,rgba(50,34,8,0))}
.G .kCev .gB::before{right:-2px;width:46px;background:linear-gradient(270deg,rgba(50,34,8,.3),rgba(50,34,8,.09) 40%,rgba(50,34,8,0))}
.G .kCev .gK::before{left:0;width:1400px;background:linear-gradient(90deg,rgba(60,42,12,.5),rgba(60,42,12,.2) 12px,rgba(255,255,255,.75) 38px,rgba(255,255,255,.25) 72px,rgba(60,42,12,.1) 130px,rgba(60,42,12,.03) 260px)}
.G .kAr button.yz.kKl{display:grid;place-items:center;padding:0 8px}
.G .kKl svg{width:24px;height:24px}
.G .kAr button.yz.kKl[aria-pressed="true"]{background:#FFE36E;border-color:#C99A12;color:#3A2A00}
.G .kIp{position:sticky;top:57px;z-index:2;margin:-10px 0 10px;padding:8px 12px;background:#FFF6DC;color:#4A3A0C;border-radius:0 0 12px 12px;font:800 14px/1.35 var(--body);text-align:center}
.G .kOku.cizer{cursor:crosshair;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.G .cz{background:linear-gradient(180deg,rgba(255,221,77,0) 6%,rgba(255,221,77,.85) 14%,rgba(255,221,77,.85) 90%,rgba(255,221,77,0) 97%)}
.G .kNt{width:100%;max-width:640px;margin:8px auto 0}
.G .kNt>.kIl{text-align:center;margin:0 0 16px}
.G .kNt .kGr{margin:-10px 0 16px;text-align:center;font-weight:700;font-size:14px;color:var(--muted)}
.G .kNt h2{font:800 26px/1.2 var(--disp);text-align:center;margin:0 0 4px}
.G .kNt .bosN{margin:0;padding:16px;border:2px dashed #CFE3E4;border-radius:16px;text-align:center;font-weight:700;color:var(--muted)}
.G .kN{display:flex;align-items:flex-start;gap:8px;border:2px solid #E6F1F2;border-radius:16px;margin:0 0 10px;padding:4px 6px 4px 4px}
.G .kN .git{flex:1;border:0;background:none;padding:10px;text-align:left;cursor:pointer;color:var(--ink);font:600 16.5px/1.6 var(--body);overflow-wrap:anywhere}
.G .kN .git small{display:block;margin-bottom:4px;font:800 13.5px/1.3 var(--body);color:var(--muted)}
.G .kN .git:hover small{color:var(--bg1);text-decoration:underline}
.G .kN .sil{flex:none;border:0;background:none;min-width:44px;min-height:44px;font:800 14px var(--body);color:#B3261E;cursor:pointer}
.G .kN.sd{align-items:center;justify-content:space-between;padding:4px 6px 4px 14px;font-weight:700;color:var(--muted)}
.G .kN.sd .lnk{min-height:44px;padding:4px 10px}
.G .gir.kNg{font-size:19px;line-height:1.2;margin:0 0 16px}
.G .kOk{position:fixed;top:50%;z-index:20;width:48px;height:48px;margin-top:-24px;padding:0;display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:var(--bg1);color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(10,40,44,.3)}
.G .kOk svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.G .kOk.sol{left:calc(50% - 376px)}
.G .kOk.sag{right:calc(50% - 380px)}
.G .kOk:hover{filter:brightness(1.15)}
.G .kOk:focus-visible{outline:3px solid #F4C24E;outline-offset:2px}
@media (max-width:790px){.G .kOk{width:30px;height:76px;margin-top:-38px}.G .kOk svg{width:18px;height:18px}.G .kOk.sol{left:0;border-left:0;border-radius:0 14px 14px 0}.G .kOk.sag{right:0;border-right:0;border-radius:14px 0 0 14px}}
.G .kAl{display:grid;grid-template-columns:auto 1fr;gap:10px;margin-top:16px}
.G .kAl .gir{font-size:19px;padding:12px 16px}`;
{ const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }

const YAZI = [16, 18, 20, 23, 26];
let K = null, liste = [], kitap = null; // kitap: {id, baslik, gruplar:[{ad, alt, bol:[i]}], bolumler:[{ad, par:[]}]}
const duz = (t) => harfDuz(t).replace(/ı/g, 'i').replace(/[^a-z0-9çğöşü]/g, '');
const ozu = (t) => duz(t.replace(/^\d+\s*[-–.]\s*/, '').replace(/\(.*?\)/g, ''));
const buyuk = (p) => p.length < 90 && /[A-ZÇĞİÖŞÜÂÎÛ]{3}/.test(p) && p === p.toLocaleUpperCase('tr');

/* Kitabı kendi içindekiler listesine göre böler. Başlık bulunamazsa o kısım bir önceki bölümde kalır; metin atlanmaz */
function bolumle(metin) {
  const P = String(metin || '').replace(/\r/g, '').split(/\n[ \t\u00a0]*\n/).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const ic = P.findIndex((p) => duz(p) === 'içindekiler');
  if (ic < 0) return { gruplar: [{ ad: '', alt: '', bol: [0] }], bolumler: [{ ad: 'Metnin tamamı', par: P }] };
  const sayfaAdi = duz(P[ic - 1] || ''); let son = ic + 1; while (son < P.length && P[son].length < 130 && duz(P[son]) !== sayfaAdi) son++;
  const T = P.slice(ic + 1, son), yer = new Array(T.length).fill(-1); let c = son;
  T.forEach((t, k) => { const n = duz(t); for (let j = c; j < P.length; j++) if (P[j].length < 200 && duz(P[j]) === n) { yer[k] = j; c = j + 1; break; } });
  T.forEach((t, k) => { if (yer[k] >= 0) return; const n = ozu(t); if (n.length < 5) return; // biçimi biraz farklı başlıklar: komşu iki başlığın arasında aranır
    let a = son, b = P.length; for (let j = k - 1; j >= 0; j--) if (yer[j] >= 0) { a = yer[j] + 1; break; } for (let j = k + 1; j < T.length; j++) if (yer[j] >= 0) { b = yer[j]; break; }
    for (let j = a; j < b; j++) if (P[j].length < 90 && ozu(P[j]).endsWith(n)) { yer[k] = j; break; } });
  const bas = T.map((t, k) => ({ t, j: yer[k], alt: T[k + 1] || '' })).filter((x) => x.j >= 0);
  const bolumler = [{ ad: 'Kitap hakkında', par: P.slice(0, ic).concat(P.slice(son, bas.length ? bas[0].j : P.length)) }], gruplar = [{ ad: 'Başlangıç', alt: '', bol: [0] }];
  let on = [];
  bas.forEach((x, i) => {
    const par = P.slice(x.j + 1, i + 1 < bas.length ? bas[i + 1].j : P.length), g = gruplar[gruplar.length - 1];
    if (/^\S+ bölüm$/i.test(x.t)) { gruplar.push({ ad: x.t, alt: x.alt, bol: [] }); if (par.length) { bolumler.push({ ad: x.alt || x.t, par }); gruplar[gruplar.length - 1].bol.push(bolumler.length - 1); } return; }
    if (!par.length) { if (g.alt !== x.t) on.push(x.t); return; }
    bolumler.push({ ad: x.t, par: on.concat(par) }); on = []; g.bol.push(bolumler.length - 1);
  });
  if (on.length) bolumler[bolumler.length - 1].par.push(...on);
  bolumler.forEach((b) => (b.par = b.par.filter((p) => duz(p) !== sayfaAdi || b === bolumler[0]))); // her sayfanın başında tekrar eden kitap adı
  return { gruplar: gruplar.filter((g) => g.bol.length), bolumler };
}

/* Basılı sayfaların başladığı yerler: her bölüme sy: [{n: sayfa, p: paragraf (-1 başlık), k: kaçıncı kelime}] eklenir. Metinle uyuşmayan sayfa atlanır */
function sayfala(id, bolumler) {
  const isaret = Object.entries((window.KITAP_SAYFA || {})[id] || {}); if (!isaret.length) return;
  let S = ''; const yer = new Map();
  bolumler.forEach((b, i) => [b.ad, ...b.par].forEach((t, p) => t.split(' ').forEach((w, k) => { const d = duz(w); if (d) { yer.set(S.length, { i, p: p - 1, k }); S += d; } })));
  let c = 0; bolumler.forEach((b) => (b.sy = []));
  isaret.forEach(([n, a]) => { let j = S.indexOf(a, c); while (j >= 0 && !yer.has(j)) j = S.indexOf(a, j + 1); if (j < 0) return; c = j + 1; const { i, p, k } = yer.get(j); bolumler[i].sy.push({ n: +n, p, k }); });
}
/* n. sayfada başlayan yer; o sayfada bu adla bir başlık varsa başlığın yeri: {i: bölüm, p: paragraf (-1 bölüm başlığı), n} */
function yerBul(n, ad) {
  const B = kitap.bolumler; let i = B.findIndex((b) => (b.sy || []).some((x) => x.n === n)); if (i < 0) return null;
  const bas = B[i].sy.find((x) => x.n === n), sayfa = { i, p: bas.p, n }; if (!ad) return sayfa;
  const adlar = [duz(ad), ozu(ad), duz(ad.split(',')[0]), ozu(ad.split(',')[0])], aday = [];
  for (let p = bas.p, dur = false; i < B.length && !dur; i++, p = -1) for (; p < B[i].par.length; p++) {
    if (B[i].sy.some((x) => x.n > n && (x.p < p || (x.p === p && !x.k)))) { dur = true; break; }
    const t = p < 0 ? B[i].ad : B[i].par[p]; if (t.length < 200) aday.push({ i, p, t });
  }
  for (const f of [(t) => duz(t) === adlar[0], (t) => ozu(t) === adlar[1], (t) => ozu(t) === adlar[3], (t) => adlar[3].length > 4 && t.length < 90 && ozu(t).startsWith(adlar[3])]) { const x = aday.find((y) => f(y.t)); if (x) return { i: x.i, p: x.p }; }
  return sayfa;
}
/* Kitabı yapraklara ayırır: [{n: basılı sayfa (yoksa null), par: [{i, p, t, dv: önceki yapraktan devam, w0: ilk kelimenin paragraftaki sırası}]}]; biten: her bölümün bittiği yaprak */
function yaprakla() {
  const sayfali = kitap.bolumler.some((b) => b.sy && b.sy.length), Y = [{ n: null, par: [] }], biten = [];
  kitap.bolumler.forEach((b, i) => {
    if (!sayfali && i) Y.push({ n: null, par: [] });
    for (let p = -1; p < b.par.length; p++) {
      const w = (p < 0 ? b.ad : b.par[p]).split(' '); let c = 0;
      const koy = (z) => { if (z > c) Y[Y.length - 1].par.push({ i, p, t: w.slice(c, z).join(' '), dv: c > 0, w0: c }); c = z; };
      (b.sy || []).filter((x) => x.p === p).forEach((x) => { koy(x.k); Y.push({ n: x.n, par: [] }); });
      koy(w.length);
    }
    biten[i] = Y.length - 1;
  });
  if (Y.length > 1 && Y[0].par.length === 1 && Y[0].par[0].p < 0) { Y.shift(); biten.forEach((k, i) => (biten[i] = Math.max(0, k - 1))); } // yalnız ad kalan ilk yaprak
  kitap.yaprak = Y; kitap.biten = biten;
}
const yaprakNo = (y) => Math.max(0, kitap.yaprak.findIndex((s) => (y.n ? s.n === y.n : s.par.some((x) => x.i === y.i && x.p === y.p))));

/* Okuma kaydı: bu cihazda, yarışmacıya göre; ayrıca hesabına gönderilir (aşağıda esle) */
const anahtar = () => 'yarisma-kitap:' + ((K.uyeOku() || {}).kadi || '');
function kayit() { try { return JSON.parse(localStorage.getItem(anahtar()) || '{}'); } catch (e) { return {}; } }
function yaz(f) { const d = kayit(); f(d); try { localStorage.setItem(anahtar(), JSON.stringify(d)); } catch (e) {} }
const kd = (id) => kayit()[id] || { ok: [], son: null, n: 0 };
const oran = (d) => { const o = (d.oy || []).length; return o && d.yn ? Math.min(100, Math.max(1, Math.floor((100 * o) / d.yn))) : 0; }; // okunan yaprakların yüzdesi
const cubuk = (d) => `<i class="kCb" role="progressbar" aria-label="Kitabın okunan kısmı" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${oran(d)}"><u style="width:${oran(d)}%"></u></i>`;
const okundu = (d) => (oran(d) ? `${d.yn} sayfadan ${d.oy.length} tanesini okudun` : d.son != null ? 'Okumaya başladın' : 'Henüz başlamadın');
function kdYaz(id, f) {
  yaz((d) => { const x = d[id] || { ok: [], son: null, n: 0 }, once = (x.not || []).map((o) => o.z); f(x); const N = new Set((x.not || []).map((o) => o.z));
    const sl = [...new Set([...(x.sl || []), ...once])].filter((z) => !N.has(z)); if (sl.length) x.sl = sl; else delete x.sl; // silinen notların kimlikleri: öteki cihazdan geri gelmesin
    x.g = Date.now(); d[id] = x; });
  gonderSonra(id);
}
/* Hesapla eşitleme: okuma durumu ve notlar hesapta da saklanır; başka cihazda sürer, yönetici panelinde görünür. İnternet yoksa cihazdaki kayıt sonraki açılışta gönderilir */
const bekleyen = new Map(); let gonT = null;
const uyeAnahtar = (u) => 'yarisma-kitap:' + (u.kadi || '');
const oz = (x) => JSON.stringify([[...(x.oy || [])].sort((a, b) => a - b), [...(x.ok || [])].sort((a, b) => a - b), x.yp ?? null, x.son ?? null, x.n || 0, x.yn || 0, x.sn ?? null, (x.not || []).map((o) => [o.z, o.s ?? null, o.b || '']).sort((a, b) => a[0] - b[0]), [...(x.sl || [])].sort((a, b) => a - b)]);
function birlestir(a, b) { // iki kaydın birleşimi: okunanlar ve notlar toplanır, kalınan yer yeni olandan alınır
  const [y, e] = (a.g || 0) >= (b.g || 0) ? [a, b] : [b, a], top = (k) => [...new Set([...(y[k] || []), ...(e[k] || [])])], sl = top('sl'), N = new Map();
  [...(e.not || []), ...(y.not || [])].forEach((o) => { if (!sl.includes(o.z)) N.set(o.z, { ...N.get(o.z), ...o }); });
  const x = { ...e, ...y, ok: top('ok'), not: [...N.values()], n: y.n || e.n || 0, son: y.son ?? e.son ?? null }; if (a.oy || b.oy) x.oy = top('oy'); if (sl.length) x.sl = sl; else delete x.sl; return x;
}
function gonderSonra(id) { const u = K && K.uyeOku(); if (!u) return; bekleyen.set(id, u); clearTimeout(gonT); gonT = setTimeout(gonder, 1500); }
function gonder() {
  clearTimeout(gonT); const l = [...bekleyen]; bekleyen.clear();
  return Promise.all(l.map(async ([id, u]) => { try { const x = JSON.parse(localStorage.getItem(uyeAnahtar(u)) || '{}')[id]; if (x) await Veri.rpc('uye_okuma_kaydet', { p_token: u.token, p_id: +id, p_kayit: x }); } catch (e) {} }));
}
addEventListener('pagehide', gonder); document.addEventListener('visibilitychange', () => { if (document.hidden) gonder(); });
async function esle(u) {
  let s; try { s = (await Veri.rpc('uye_okuma', { p_token: u.token })) || {}; } catch (e) { return; }
  let d; try { d = JSON.parse(localStorage.getItem(uyeAnahtar(u)) || '{}'); } catch (e) { d = {}; }
  const ids = new Set([...Object.keys(s), ...Object.keys(d)].filter((k) => /^\d+$/.test(k)));
  ids.forEach((id) => { if (s[id]) d[id] = d[id] ? birlestir(d[id], s[id]) : s[id]; if (!s[id] || oz(s[id]) !== oz(d[id])) bekleyen.set(+id, u); });
  try { localStorage.setItem(uyeAnahtar(u), JSON.stringify(d)); } catch (e) { return; }
  if (bekleyen.size) gonder();
}

const hataEkran = (e) => (/Oturum/.test(e.message) ? K.oturumBitti(e.message) : K.geri('Kitap açılamadı: ' + e.message));
async function ac(ctx) {
  K = ctx; const u = K.uyeOku(); if (!u) return K.geri();
  const no = K.kartAc(`${K.ust()}<div class="bos">⏳ Kitapların yükleniyor...</div>`, true); K.bagla();
  try { [liste] = await Promise.all([Veri.rpc('uye_kitaplar', { p_token: u.token }), esle(u)]); liste ||= []; if (no !== K.no()) return; } catch (e) { if (no === K.no()) hataEkran(e); return; }
  K.kartAc(`${K.ust()}${liste.length ? `<div class="kRaf">${liste.map((k) => { const d = kd(k.id);
    return `<div class="kKit"><div class="kKap" aria-hidden="true"><img src="${KOK}logo.png" alt="">${esc(k.baslik)}</div><div class="kBil"><h3>${esc(k.baslik)}</h3><small>${okundu(d)}</small>${cubuk(d)}</div><div class="kDg"><button class="yBtn" data-k="${k.id}">${d.son != null ? '▶ Kaldığın yerden devam et' : '📖 Okumaya başla'}</button>${d.son != null ? `<button class="yBtn sari" data-k="${k.id}" data-ac="1">📖 Kitabı aç</button><button class="yBtn not" data-k="${k.id}" data-not="1">🖍 Notlarıma git</button>` : ''}</div></div>`; }).join('')}</div>` : '<div class="bos bosB"><span>📚</span>Henüz kitap eklenmedi</div>'}`, true);
  K.bagla();
  K.kq('#kart').querySelectorAll('.kKit .yBtn').forEach((b) => (b.onclick = () => kitapAc(+b.dataset.k, !!b.dataset.ac, !!b.dataset.not)));
}
/* Benim sayfam ekranı: her kitabın ne kadarı okundu; yeşil çubuk soldan dolarak gelir. Basınca kitap açılır */
async function ozet(ctx, yer) {
  const u = ctx.uyeOku(); if (!u || !yer) return; let l;
  try { [l] = await Promise.all([Veri.rpc('uye_kitaplar', { p_token: u.token }), esle(u)]); l ||= []; } catch (e) { return; } // kitaplar alınamazsa çubuk gösterilmez
  if (!yer.isConnected) return; K = ctx;
  yer.innerHTML = l.map((k) => { const d = kd(k.id); return `<button type="button" class="kOz" data-k="${k.id}"><span><b>📖 ${esc(k.baslik)}</b><em>%${oran(d)}</em></span>${cubuk(d)}<small>${okundu(d)}</small></button>`; }).join('');
  yer.onclick = (e) => { const b = e.target.closest('.kOz'); if (b) kitapAc(+b.dataset.k); };
}
async function kitapAc(id, bastan, not) { // bastan: kalınan yere gitmeden fihristi açar; not: Notlarım sayfasını açar
  if (!kitap || kitap.id !== id) {
    const no = K.kartAc(`${K.ust()}<div class="bos">⏳ Kitap açılıyor...</div>`, true); K.bagla();
    try { const v = await Veri.rpc('uye_kitap', { p_token: K.uyeOku().token, p_id: id }); let metin = v && v.metin; if (!metin && v && v.dosya) { const r = await fetch(`${KOK}arsiv/${v.dosya}`); if (r.ok) metin = await r.text(); } // sitede kitap metni arsiv/ klasöründe
      if (!metin) throw new Error('metin bulunamadı'); kitap = { id, baslik: v.baslik, ...bolumle(metin) }; sayfala(id, kitap.bolumler); yaprakla(); if (no !== K.no()) return; }
    catch (e) { if (no === K.no()) hataEkran(e); return; }
  }
  kdYaz(id, (x) => { x.n = kitap.bolumler.length; x.yn = kitap.yaprak.length;
    if (!x.oy) x.oy = kitap.yaprak.map((s, k) => (s.par.every((p) => x.ok.includes(p.i)) ? k : -1)).filter((k) => k >= 0); // eski kayıt bölüm bölümdü
    (x.not || []).forEach(notEtiket); });
  if (not) return notlar();
  const { son: s, yp } = kd(id); if (!bastan && kitap.yaprak[yp]) return oku(yp); if (!bastan && s != null && kitap.bolumler[s]) return oku(yaprakNo({ i: s, p: -1 })); icindekiler();
}
/* Kitabın ana sayfası: basılı kitaptaki fihrist. Başlığa ya da sayfa numarasına basınca o yer açılır. Sayfa bilgisi olmayan kitapta liste bölümlerden kurulur */
function icindekiler(donus) {
  const d = kd(kitap.id), ok = new Set(d.ok), F = kitap.bolumler.some((b) => b.sy && b.sy.length) && (window.KITAP_FIHRIST || {})[kitap.id];
  const L = F ? F.map(([ad, a, s]) => { if (!s) return { ad }; const y = s.map((x) => yerBul(x, ad)), h = y.find((x) => x && !x.n) || y.find(Boolean); return { ad, a, s, h }; })
    : kitap.gruplar.flatMap((g) => [...(g.alt ? [{ ad: g.ad + ': ' + g.alt }] : []), ...g.bol.map((i) => ({ ad: kitap.bolumler[i].ad, a: 0, s: [], h: { i, p: -1 } }))]);
  const son = L.findIndex((x) => x.h && x.h.i === d.son);
  K.kartAc(`${K.ust()}<div class="kOz fi"><span><b>📖 ${esc(kitap.baslik)}</b><em>%${oran(d)}</em></span>${cubuk(d)}<small>${okundu(d)}</small></div><button class="gir genis kDv" id="kDv">${d.yp != null ? '▶ Kaldığım yerden okumaya devam et' : '📖 Okumaya başla'}</button><button type="button" class="gir ikinci genis kNg" id="kNg">🖍 Notlarım${(d.not || []).length ? ` (${d.not.length})` : ''}</button><div class="kUst fi"><h2>FİHRİST</h2></div>
  <div class="kFi">${F ? '<span class="kNo">Sahîfe No:</span>' : ''}${L.map((x, k) => (!x.s ? `<h3>${esc(x.ad)}</h3>` : `<div class="kSt a${x.a}${k === son ? ' son' : ''}"><button class="b${x.h && x.h.p < 0 && ok.has(x.h.i) ? ' ok' : ''}" data-k="${k}">${esc(x.ad)}</button><i></i>${x.s.length ? `<span class="${x.s.length > 1 ? 'cok' : ''}">${x.s.map((s, j) => `<button class="n" data-s="${s}" data-k="${k}" aria-label="${esc(x.ad)}, sayfa ${s}">${s}${j + 1 < x.s.length ? ',' : ''}</button>`).join('')}</span>` : ''}</div>`)).join('')}</div>`, true);
  K.kq('#kNg').onclick = notlar;
  K.bagla();
  K.kq('#kDv').onclick = () => oku(kitap.yaprak[d.yp] ? d.yp : 0);
  K.kq('.kFi').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const x = L[+b.dataset.k], y = b.dataset.s && x.s.length > 1 ? yerBul(+b.dataset.s, x.ad) : x.h; if (y) oku(yaprakNo(y), y); };
  const r = donus && K.kq('.kSt.son'); if (r) r.scrollIntoView({ block: 'center' });
}
/* Yaprak çevirme: yaprağın bütünü sağ kenardan kıvrılıp cilde doğru akar (yon 1 ileri, -1 geri: aynı hareketin tersi).
   Kıvrım çizgisi her karede hesaplanır: solunda yaprağın ön yüzü, üstüne katlanan kısımda arkası, sağında alttaki yaprak görünür. Gerçek sayfa altta hazırdır */
const azHareket = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function kopya(a) { const r = a.getBoundingClientRect(), c = a.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('.vur').forEach((e) => e.classList.remove('vur')); return { c, ust: r.top, alt: r.bottom }; }
function cevir(yon, eski) {
  const a = K.kq('#kOku'), r = a.getBoundingClientRect(), yeni = kopya(a), W = r.width, H = Math.max(120, Math.min(innerHeight, Math.max(r.bottom, eski.alt)) - r.top);
  const kur = (ad, ...ic) => { const d = document.createElement(ad === 'u' ? 'u' : 'div'); return d.append(...ic), d; };
  const s = kur('div'); s.className = 'kCev'; s.setAttribute('aria-hidden', 'true'); s.style.cssText = `left:${r.left}px;top:${r.top}px;width:${W}px;height:${H}px`;
  const yuz = (g, sinif) => { const c = g.c.cloneNode(true), d = kur('div', c); c.style.marginTop = Math.min(0, g.ust - r.top) + 'px'; d.className = 'kYz' + sinif; return d; }; // yazı, basıldığı andaki yerinde kalır
  const golge = (ad) => { const u = kur('u'); u.className = ad; return u; };
  const g = yon > 0 ? eski : yeni, on = yuz(g, ''), sirt = yuz(g, ' kSrt'), gA = golge('gA'), gB = golge('gB'), gK = golge('gK'); sirt.append(gK);
  if (r.top + H >= innerHeight - 1) sirt.style.height = H + 500 + 'px'; // yaprak ekranın altında da sürüyor, alt kenarı görünmesin
  if (yon < 0) s.append(yuz(eski, ''));
  s.append(gA, on, gB, sirt); a.closest('.G').append(s);
  const N = 48, k = { on: [], sirt: [], gA: [], gB: [], gK: [] }, U = 4000, px = (x) => x.toFixed(2) + 'px';
  for (let i = 0; i <= N; i++) {
    const z = i / N, e = z < 0.5 ? 2 * z * z : 1 - 2 * (1 - z) * (1 - z), f = W * (1 - e), q = 0.13 * Math.pow(1 - e, 1.2), c = Math.cos(q), n = Math.sin(q); // f: kıvrımın alt kenardaki yeri, q: eğimi
    const ux = f + U * n, uy = H - U * c, ax = f - U * n, ay = H + U * c, cok = (d) => `polygon(${px(ux)} ${px(uy)},${px(ax)} ${px(ay)},${px(ax + d * U * c)} ${px(ay + d * U * n)},${px(ux + d * U * c)} ${px(uy + d * U * n)})`;
    const uz = (W - f) * c, bx = W - 2 * uz * c, by = H - 2 * uz * n, son = Math.min(1, z * 8, (1 - z) * 8); // (bx,by): katlanan yaprağın öndeki köşesi
    k.on.push({ clipPath: cok(-1) });
    k.sirt.push({ clipPath: cok(1), transform: `translate(${px(f)},${px(H)}) rotate(${2 * q}rad) scaleX(-1) translate(${px(-f)},${px(-H)})` });
    k.gA.push({ transform: `translate(${px(f)},${px(H)}) rotate(${q}rad)`, opacity: son }); k.gK.push({ transform: `translate(${px(f)},${px(H)}) rotate(${q}rad)` });
    k.gB.push({ transform: `translate(${px(bx)},${px(by)}) rotate(${2 * q}rad)`, opacity: son });
  }
  const o = { duration: 1000, easing: 'linear', fill: 'both', direction: yon > 0 ? 'normal' : 'reverse' };
  gA.animate(k.gA, o); gB.animate(k.gB, o); gK.animate(k.gK, o); sirt.animate(k.sirt, o);
  const an = on.animate(k.on, o), bit = () => s.remove(); an.onfinish = bit; an.oncancel = bit; setTimeout(bit, 1600);
}
/* Fosforlu kalem: çizilen yer kelime kelime tutulur. not: [{z: kimlik, c: [{i, p, a, b}] (paragraf ve kelime aralığı, b dahil), t: yazı}]. Kitap metni değişmez */
let kalem = false;
const resim = (x) => { const m = /^\[\[(s\d+-(\d+))\]\]$/.exec(x.t); return m && `<div class="kRs" data-y="${x.i}:${x.p}"><img src="${KOK}arsiv/${m[1]}.webp" alt="Sayfa ${m[2]}: basılı kitaptaki şekil, tablo ya da formül"></div>`; }; // [[s5-383]]: yazıya dökülemeyen yer, basılı sayfanın resmi
const kelimeli = (x) => x.t.split(' ').map((w, j, d) => `<span data-w="${x.w0 + j}">${esc(w)}${j + 1 < d.length ? ' ' : ''}</span>`).join('');
const notYeri = (o) => { const c = o.c[0]; return kitap.yaprak.findIndex((s) => s.par.some((x) => x.i === c.i && x.p === c.p && c.a >= x.w0 && c.a < x.w0 + x.t.split(' ').length)); };
const yerW = (e) => { const [i, p] = e.parentNode.dataset.y.split(':'); return { i: +i, p: +p, w: +e.dataset.w }; };
const icinde = (o, y) => o.c.some((c) => c.i === y.i && c.p === y.p && y.w >= c.a && y.w <= c.b);
const notEtiket = (o) => { const y = kitap.yaprak[notYeri(o)]; if (!y) return; o.s = y.n; o.b = kitap.bolumler[o.c[0].i].ad; }; // sayfa ve bölüm adı: yönetici panelinde kitabı açmadan görünsün
function boya() { const N = kd(kitap.id).not || []; K.kq('#kOku').querySelectorAll('[data-w]').forEach((e) => { const y = yerW(e); e.classList.toggle('cz', N.some((o) => icinde(o, y))); }); }
function kalemBagla() {
  const a = K.kq('#kOku'), E = [...a.querySelectorAll('[data-w]')]; let R = null, bas = -1, son = -1, oynadi = false;
  const bul = (e) => { let en = -1, m = 1e9; R.forEach((q, j) => { const dy = Math.max(q.top - e.clientY, e.clientY - q.bottom, 0), dx = Math.max(q.left - e.clientX, e.clientX - q.right, 0), u = dy * 50 + dx; if (u < m) { m = u; en = j; } }); return m > 1500 ? -1 : en; }; // en yakın satırdaki en yakın kelime
  const goster = () => E.forEach((x, j) => x.classList.toggle('cz', j >= Math.min(bas, son) && j <= Math.max(bas, son) || x.dataset.v === '1'));
  a.onpointerdown = (e) => { if (!kalem || e.button) return; R = E.map((x) => x.getBoundingClientRect()); bas = son = bul(e); oynadi = false; if (bas < 0) return; E.forEach((x) => (x.dataset.v = x.classList.contains('cz') ? '1' : '')); a.setPointerCapture(e.pointerId); };
  a.onpointermove = (e) => { if (bas < 0) return; const j = bul(e); if (j < 0 || j === son) return; son = j; oynadi = true; goster(); };
  a.onpointercancel = () => { bas = -1; boya(); }; // parmak sayfayı kaydırdı
  a.onpointerup = () => {
    if (bas < 0) return; let x = Math.min(bas, son), y = Math.max(bas, son); bas = -1;
    kdYaz(kitap.id, (d) => {
      const N = (d.not ||= []), Y = E.map(yerW);
      if (!oynadi) { const v = N.findIndex((o) => icinde(o, Y[x])); if (v >= 0) { N.splice(v, 1); return; } } // çizili yere dokununca siler
      d.not = N.filter((o) => { const u = Y.map((q, j) => (icinde(o, q) ? j : -1)).filter((j) => j >= 0); if (!u.length || u[0] > y + 1 || u[u.length - 1] < x - 1) return true; x = Math.min(x, u[0]); y = Math.max(y, u[u.length - 1]); return false; }); // üst üste ya da bitişik çizilenler tek not olur
      const c = []; Y.slice(x, y + 1).forEach((q) => { const z = c[c.length - 1]; if (z && z.i === q.i && z.p === q.p) z.b = q.w; else c.push({ i: q.i, p: q.p, a: q.w, b: q.w }); });
      const o = { z: Date.now(), c, t: E.slice(x, y + 1).map((s) => s.textContent.trim()).join(' ') }; notEtiket(o); d.not.push(o);
    }); boya();
  };
}
/* Notlarım sayfası: çizilen yazılar, kitaptaki sırayla. Fihristteki düğmeden açılır */
function notlar() {
  const N = (kd(kitap.id).not || []).map((o) => ({ o, k: notYeri(o) })).filter((x) => x.k >= 0).sort((a, b) => a.k - b.k || a.o.c[0].i - b.o.c[0].i || a.o.c[0].p - b.o.c[0].p || a.o.c[0].a - b.o.c[0].a);
  K.kartAc(`${K.ust()}<div class="kAr"><button class="lnk" id="kIc">‹ Fihrist</button><span class="kIl">${N.length ? `${N.length} not` : ''}</span></div>
  <section class="kNt" id="kNot"><h2>🖍 Notlarım</h2><span class="kIl">${esc(kitap.baslik)}</span><p class="kGr">Notlarını ve okuma durumunu yöneticin de görebilir.</p>${N.length ? N.map(({ o, k }) => `<div class="kN" data-z="${o.z}"><button type="button" class="git"><small>${kitap.yaprak[k].n ? `Sayfa ${kitap.yaprak[k].n}, ` : ''}${esc(kitap.bolumler[o.c[0].i].ad)}</small><span class="cz">${esc(o.t)}</span></button><button type="button" class="sil" aria-label="Bu notu sil">Sil</button></div>`).join('') : '<p class="bosN">Henüz not almadın. Okurken üstteki kaleme bas, beğendiğin yazının üstünü çiz; burada görünür.</p>'}</section>`, true);
  K.bagla(); K.kq('#kIc').onclick = () => icindekiler();
  K.kq('#kNot').onclick = (e) => {
    const s = e.target.closest('.kN'), x = s && N.find((v) => String(v.o.z) === s.dataset.z), b = e.target.closest('button'); if (!x || !b) return;
    if (b.classList.contains('git')) return oku(x.k, { i: x.o.c[0].i, p: x.o.c[0].p, w: x.o.c[0].a });
    if (b.classList.contains('sil')) { kdYaz(kitap.id, (d) => { d.not = (d.not || []).filter((v) => v.z !== x.o.z); }); s.className = 'kN sd'; s.innerHTML = '<span>Not silindi</span><button type="button" class="lnk">Geri al</button>'; }
    else { kdYaz(kitap.id, (d) => { (d.not ||= []).push(x.o); }); const y = scrollY; notlar(); scrollTo(0, y); }
  };
}
function oku(k, y0, yon) { // k: yaprak; y0: açılınca gidilecek yer (yerBul); yon: 1 ileri, -1 geri çevirerek açar
  const Y = kitap.yaprak, s = Y[k], ilk = s.par[0], n = Y.length; let y = kayit().yazi ?? 1;
  const ea = yon && !azHareket() && K.kq('#kOku'), eski = ea && kopya(ea), kay = scrollY;
  kdYaz(kitap.id, (x) => { x.son = y0 ? y0.i : ilk.i; x.yp = k; x.sn = s.n; });
  const yazi = (x) => { const e = `data-y="${x.i}:${x.p}"`; const h = x.p < 0 ? 'h2' : buyuk(kitap.bolumler[x.i].par[x.p]) ? 'h4' : 'p'; return resim(x) || `<${h} ${e}${h === 'p' && /^\[\d\] /.test(x.t) ? ' class="kDn"' : ''}>${kelimeli(x)}</${h}>`; };
  const ok = (c, ad, yol, var_) => (var_ ? `<button type="button" class="kOk ${c}" aria-label="${ad}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${yol}"/></svg></button>` : ''); // yanlardaki oklar
  K.kartAc(`<div class="kAr"><button class="lnk" id="kIc">‹ Fihrist</button><div><span class="kIl">${s.n ? `Sayfa ${s.n}` : `${k + 1} / ${n}`}</span><button class="yz" id="kK" aria-label="Yazıyı küçült">A−</button><button class="yz" id="kB" aria-label="Yazıyı büyüt" style="font-size:20px">A+</button><button class="yz kKl" id="kKl" aria-label="Fosforlu kalem" title="Fosforlu kalem" aria-pressed="${kalem}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9.5 11.5 17 4l3.5 3.5-7.5 7.5z" fill="#FFDD4D"/><path d="M9.5 11.5 8 16l.5.5L13 15M8 16l-2.5 2.5H9L10 17"/><path d="M4 21.5h16" stroke="#E0B400" stroke-width="3"/></svg></button></div></div>
  <div class="kIp" id="kIp" ${kalem ? '' : 'hidden'}>Yazının üstünden geçerek çiz. Silmek için çizdiğin yere dokun.</div>
  <article class="kOku" id="kOku" style="font-size:${YAZI[y]}px">${!ilk.dv && (ilk.p < 0 || buyuk(ilk.t)) ? '' : `<span class="kUs">${esc(kitap.bolumler[ilk.i].ad)}</span>`}${s.par.map(yazi).join('')}${s.n ? `<span class="kSn">– ${s.n} –</span>` : ''}</article>
  <div class="kAl"><button class="gir ikinci" id="kOn" ${k ? '' : 'disabled'}>‹ Önceki</button><button class="gir" id="kSo">✓ ${k + 1 < n ? 'Okudum, sonraki' : 'Kitabı bitirdim'}</button></div>${ok('sol', 'Önceki sayfa', 'M15 5l-7 7 7 7', k > 0)}${ok('sag', 'Sonraki sayfa', 'M9 5l7 7-7 7', k + 1 < n)}`, true);
  K.kq('#kIc').onclick = () => icindekiler(true);
  boya(); kalemBagla();
  const kl = (v) => { kalem = v; K.kq('#kKl').setAttribute('aria-pressed', v); K.kq('#kIp').hidden = !v; K.kq('#kOku').classList.toggle('cizer', v); }; kl(kalem); K.kq('#kKl').onclick = () => kl(!kalem);
  if (yon) { scrollTo(0, Math.min(kay, K.kq('.kAr').getBoundingClientRect().top + scrollY)); if (eski) cevir(yon, eski); }
  const w0 = y0 && y0.w != null && K.kq(`#kOku [data-y="${y0.i}:${y0.p}"] [data-w="${y0.w}"]`); if (w0) w0.scrollIntoView({ block: 'center' });
  const e0 = y0 && !w0 && !y0.n && (y0.i !== ilk.i || y0.p !== ilk.p) && K.kq(`#kOku [data-y="${y0.i}:${y0.p}"]`);
  if (e0) { e0.scrollIntoView({ block: 'start' }); e0.classList.add('vur'); setTimeout(() => e0.classList.remove('vur'), 1800); }
  const bz = (f) => { y = Math.min(YAZI.length - 1, Math.max(0, y + f)); K.kq('#kOku').style.fontSize = YAZI[y] + 'px'; yaz((d) => { d.yazi = y; }); };
  K.kq('#kK').onclick = () => bz(-1); K.kq('#kB').onclick = () => bz(1);
  K.kq('#kOn').onclick = () => oku(k - 1, null, -1);
  K.kq('#kSo').onclick = () => { kdYaz(kitap.id, (x) => { if (!(x.oy ||= []).includes(k)) x.oy.push(k); kitap.biten.forEach((b, i) => { if (b === k && !x.ok.includes(i)) x.ok.push(i); }); }); if (k + 1 < n) return oku(k + 1, null, 1); konfetiPatlat(130); icindekiler(); };
  [['sol', '#kOn'], ['sag', '#kSo']].forEach(([c, d]) => { const b = K.kq('.kOk.' + c); if (b) b.onclick = () => K.kq(d).click(); }); // ok, alttaki düğmeyle aynı işi yapar
}
return { ac, bolumle, sayfala, ozet, birlestir };
})();
