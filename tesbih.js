/* Pasaparola: harf çemberi (tesbih). Büyük ekran ve telefonun ortak parçaları: çemberin çizimi ve yazılan cevabın denetimi.
   Hazır tesbih, soru bankasında adı 📿 ile başlayan konudur; soruları şıksızdır ve harfi cevabın ilk harfidir.
   Cevapta "/" ile başka kabul edilen yazılışlar verilebilir: "Öşür / Uşr". */
window.Tesbih = (function () {
const CSS = `
.ts{position:relative;container-type:inline-size;width:var(--ts,min(100%,520px));aspect-ratio:400/462;flex:none;margin:0 auto;font-family:var(--body)}
.ts svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ts .ip{fill:none;stroke:#F4C24E;stroke-width:3}
.ts .bn circle{fill:#FFFDF7;stroke:#C99A3B;stroke-width:1.5}
.ts .bn text{font:800 17px var(--disp);fill:#4A3410;text-anchor:middle;dominant-baseline:central}
.ts .bn.d circle{fill:#1E9560;stroke:#0E6B41}.ts .bn.y circle{fill:#C42812;stroke:#8E1B0B}.ts .bn.p circle{fill:#F4C24E;stroke:#B07C10}.ts .bn.b circle{fill:#6E8081;stroke:#4B5B5C}
.ts .bn.d text,.ts .bn.y text,.ts .bn.b text{fill:#FEFDFA}
.ts .bn.on circle{stroke:#fff;stroke-width:5}
.ts .bn.on{transform-box:fill-box;transform-origin:center;animation:tsNab 1.1s ease-in-out infinite}
.ts .sac{transform-box:fill-box;transform-origin:50% 0;animation:tsSal 3.6s ease-in-out infinite}
@keyframes tsSal{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes tsNab{50%{transform:scale(1.22)}}
.ts .yer{fill:none;stroke:rgba(255,255,255,.2);stroke-width:7}
.ts .yay{fill:none;stroke:#FFD54F;stroke-width:7;stroke-linecap:round;stroke-dasharray:100;transform:rotate(-90deg);transform-origin:200px 196px}
.ts .yay.az{stroke:#FF8A73}
.ts .ic{position:absolute;left:19.5%;top:14.2%;width:61%;height:56.6%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6cqw;text-align:center;color:var(--bz)}
.ts .ic .h{font:800 11cqw/1 var(--disp);color:#FFD54F}
.ts .ic .s{font-weight:800;font-size:var(--f,5.4cqw);line-height:1.24;max-width:55cqw;text-wrap:balance;overflow-wrap:anywhere}
.ts .ic .c{font:800 9cqw/1.05 var(--disp);overflow-wrap:anywhere}
.ts .ic .c.uz{font-size:7cqw}
.ts .ic small{font-weight:800;font-size:max(13px,3.6cqw);line-height:1.25;opacity:.95}
/* Pasaparola zemini: krem kâğıt */
.Y.tsZ,.O.tsZ{color:#3B2A12;background:radial-gradient(120% 90% at 50% 35%,#FBF3E0,#F1E2C0 70%,#E6D2A6)}
/* telefonda tarayıcı çubuğu kapanınca sayfanın altında kalan şerit de sayfanın renginde olsun */
.O.tsZ{background:linear-gradient(#EAD8AF00 55%,#EAD8AF),radial-gradient(120% 90% at 50% 35%,#FBF3E0,#F1E2C0 70%,#E6D2A6)}
.O{min-height:max(100dvh,var(--gy,0px))}body:has(>.O.tsZ),body:has(.O.tsZ){background:#EAD8AF}body:has(.O.ok){background:#1B7A4F}body:has(.O.bad){background:#B02F38}
.tsZ .bg{display:none}
.tsZ .ts .ic{color:#3B2A12}.tsZ .ts .ic .h{color:#B02A1C}.tsZ .ts .ip{stroke:#B98A2F}
.tsZ .ts .yer{stroke:rgba(90,60,20,.16)}.tsZ .ts .yay{stroke:#C42812}.tsZ .ts .yay.az{stroke:#E42E16}
.tsZ .ts .bn.on circle{stroke:#C42812}
.tsZ .pill,.tsZ .top .me,.tsZ .top .pt,.tsZ .timer{background:rgba(110,72,20,.14);color:#3B2A12}
.Y.tsZ .btn:not(.ana),.Y.tsZ .bar button{background:rgba(110,72,20,.14);color:#3B2A12}
.Y.tsZ .btn.ana{background:#B02A1C;color:#FEFDFA}
.O.tsZ .tsG{background:rgba(110,72,20,.14);color:#3B2A12}.O.tsZ .tsF .gon{background:#B02A1C;color:#FEFDFA}
.O.tsZ .tsF input{border-color:#C9A562}
.O.tsZ .spin{border-color:rgba(110,72,20,.2);border-top-color:#B02A1C}
/* telefon */
.O main:has(.tsF){justify-content:flex-start;gap:10px;padding:4px 12px 12px}
.O .tsU{display:flex;gap:10px;align-items:center;justify-content:center}
.O .tsF{display:grid;grid-template-columns:auto 1fr auto;gap:8px;width:100%;max-width:560px}
.O .tsF input{min-width:0;font-size:20px;padding:12px 10px}
.O .tsF button{font:800 18px var(--body);border:0;border-radius:16px;padding:12px 16px;cursor:pointer;min-height:52px}
.O .tsF .pas{background:#F4C24E;color:#3B2A06}.O .tsF .gon{background:#FEFDFA;color:var(--ink)}
.O .tsF.pasYok{grid-template-columns:1fr auto}
.O .tkUst{display:flex;gap:10px;align-items:center}.O .top .cik{font:800 16px var(--body);border:0;cursor:pointer;color:inherit;min-height:40px;padding:6px 14px}
.O .gbtn.buyuk{font-size:24px;padding:14px 34px}.O.tsZ .gbtn.ana{background:#B02A1C;color:#FEFDFA}
.O .tkD{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.O .tkL{width:100%;max-width:560px;text-align:left}.O .tkL h2{font-size:22px;margin:4px 2px 8px}
.O .tkL ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.O .tkL li{display:grid;grid-template-columns:36px 1fr;gap:10px;background:#FFFDF7;color:#3B2A12;border-radius:14px;padding:10px 12px;font-weight:700;font-size:16px;line-height:1.35}
.O .tkL i{font-style:normal;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#FBEFD2;border:2px solid #C99A3B;font:800 16px var(--disp)}
.O .tkL b{display:block;font:800 19px/1.2 var(--disp);color:#14683F;margin-top:3px}.O .tkL small{display:block;font-size:13px;opacity:.8;margin-top:2px}
.O .tsG{background:rgba(0,0,0,.24);border-radius:16px;padding:12px 18px;font-weight:800;font-size:18px;max-width:560px}
.dar .O .top,.dar .O .foot{display:none}.dar .O main:has(.tsF){gap:6px;padding-top:8px}
.klv .O main:has(.tsF){position:fixed;z-index:5;left:0;right:0;top:var(--gt,0px);height:var(--gy,100dvh);box-sizing:border-box;overflow:auto;gap:8px}
/* tesbihe yer kalmayınca yalnız harf ve soru, büyük yazıyla */
.alcak .O .tsU{position:absolute;top:8px;left:8px;width:auto;padding:0}.alcak .O .tsU .pill{display:none}
.alcak.byk .O main:has(.tsF) .ts{max-width:min(560px,calc(100% - 190px))}
.byk .O main:has(.tsF) .ts{width:100%;max-width:560px;aspect-ratio:auto;box-sizing:border-box;background:#FFFDF7;border:2px solid #C99A3B;border-radius:18px;padding:10px 14px;flex:0 1 auto;min-height:0;overflow:auto;container-type:normal}
.byk .O main:has(.tsF) .ts svg{display:none}.byk .O main:has(.tsF) .ts .ic{position:static;width:auto;height:auto;flex-direction:row;gap:14px;color:#3B2A12;text-align:left}
.byk .O main:has(.tsF) .ts .ic .h{font-size:40px;color:#B02A1C;flex:none}.byk .O main:has(.tsF) .ts .ic .s{font-size:var(--ys,19px);max-width:none}
/* büyük ekran */
.Y .tsE{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(210px,24vw);gap:2vw;align-items:center}
.Y .tsE .ts{--ts:min(100%,calc((100dvh - 118px)*.866))}
.Y .tsY{display:flex;flex-direction:column;gap:14px;align-items:stretch;text-align:center;min-width:0}
.Y .tsY .pill{align-self:center}
.Y .tsY .sn{font:800 clamp(60px,8vw,130px)/1 var(--disp);font-variant-numeric:tabular-nums}
.Y .tsY .cnt{font-weight:800;font-size:clamp(16px,1.4vw,24px)}
.Y .tsY .dusen{max-height:22vh;overflow:hidden;justify-content:center}
.Y .tsY .bil{justify-content:center;flex:none;max-height:34vh;overflow:auto;padding:4px 0}
.Y .ts .ic .tsA{flex:none;margin-top:1.4cqw;padding:max(7px,1.7cqw) max(14px,4cqw);font-size:max(14px,3.5cqw);line-height:1.2}
.Y .tsN{font-weight:800;font-size:clamp(16px,1.4vw,23px);line-height:1.35}
.Y .tsP{display:flex;gap:8px}.Y .tsP input{min-width:0;flex:1}
/* podyumdan önce cevaplar tesbihin çevresinde, harfinin yanında (yan) */
.ts .ozE{cursor:pointer;animation:ozG .4s both;animation-delay:calc(var(--i)*70ms)}.ts .ozE:focus{outline:none}
.ts .ozE path{fill:none;stroke:#C99A3B;stroke-width:1.6}.ts .ozE text{font:800 20px var(--disp);fill:#3B2A12;dominant-baseline:central}.ts .ozE tspan{fill:#B02A1C}
.ts .ozE rect{fill:transparent}.ts .ozE:hover rect,.ts .ozE:focus-visible rect{fill:rgba(255,253,247,.8)}.ts .ozE[aria-pressed=true] rect{fill:#FFFDF7;stroke:#C99A3B;stroke-width:1.5}
@keyframes ozG{from{opacity:0}}
.Y .tsE.tsOz{position:relative;grid-template-columns:minmax(0,1fr)}.Y .tsOz .ts{--ts:min(50vw,calc((100dvh - 118px)*.866))}
.Y .tsOz #il{position:absolute;right:0;bottom:0}
.Y.kam.kOrt .tsOz .ts .ic.sec{display:flex;left:18%;width:64%;box-sizing:border-box;top:42.4%;transform:translateY(-50%);height:auto;max-height:46%;overflow:auto;padding:2.5cqw 3cqw;background:rgba(255,253,247,.95);border-radius:18px}
.Y .ozL{display:none}
/* yer yoksa (telefon, dik ekran) çevrede değil altta liste; kamera görüntüsü o adımda gizlenir */
@media (max-width:820px),(max-aspect-ratio:1/1),(max-height:480px){.Y .tsE.tsOz,.Y.kam.kOrt .tsE.tsOz{grid-template:none;grid-template-columns:minmax(0,1fr);overflow:auto;align-content:start;gap:14px}.Y .tsOz .ozE,.Y.kam.kOrt:has(.tsOz) .kamV{display:none}.Y .tsOz .ts,.Y.kam.kOrt .tsE.tsOz .ts{--ts:min(100%,56dvh);grid-area:auto}.Y.kam.kOrt .tsE.tsOz .ts .ic{display:flex}
.Y .tsOz #il{position:static}
.Y .ozL{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.Y .ozL button{display:flex;align-items:center;gap:10px;min-height:44px;border:0;border-radius:12px;padding:6px 10px;background:#FFFDF7;color:#3B2A12;font:800 16px var(--body);text-align:left;cursor:pointer;overflow-wrap:anywhere}.Y .ozL button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #C99A3B}}
@media (max-width:820px){.Y .tsE{grid-template-columns:1fr;overflow:auto;align-content:start}.Y .tsE .ts{--ts:min(100%,56dvh)}.Y .tsY .sn{font-size:44px}}
/* Yarışma başlat: iki tür */
.Y .turS{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.Y .turS button{display:flex;align-items:center;gap:14px;text-align:left;border:4px solid transparent;border-radius:20px;padding:14px 18px;background:rgba(255,255,255,.16);color:var(--bz);cursor:pointer;font:700 15px/1.3 var(--body)}
.Y .turS button>span{font-size:38px;line-height:1}.Y .turS b{display:block;font:800 23px/1.15 var(--disp)}
.Y .turS button[aria-pressed=true]{background:var(--bz);color:var(--ink);border-color:#F4C24E}
.Y .turS button:focus-visible{outline:4px solid #F2B632;outline-offset:2px}
.Y .tsH{font-style:normal;display:inline-grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:#FBEFD2;border:2px solid #C99A3B;color:#4A3410;font:800 16px var(--disp)}
.Y .pkart .klist .kSec input[type=radio]{width:22px;height:22px;flex:none;margin:0;padding:0;accent-color:var(--bg1)}
.Y .tsRk .btn.ana{background:var(--bg1);color:var(--bz);font-size:18px;padding:11px 20px}.Y .cb:has(#yrmH:disabled){opacity:.5;cursor:default}.Y .tsRk.acik{box-shadow:inset 0 0 0 4px #F4C24E}
.Y .tsQ .kSoru em{font-style:normal;opacity:.75;font-size:.9em}
.Y.tsZ .bil span{background:#FFFDF7;color:#3B2A12}
.Y .tsQ .kSoru{align-items:flex-start}.Y .tsQ .kSoru b{color:#14683F}
@media (max-width:599px){.Y .turS button{flex-direction:column;align-items:flex-start;gap:6px;padding:12px}.Y .turS b{font-size:19px}.Y .turS:not(.bnk) small{display:none}}
.Y .bosH{color:var(--bz);font-weight:700}.Y .bosH b{letter-spacing:.12em}
@media (prefers-reduced-motion:reduce){.ts .bn.on,.ts .sac,.ts .ozE{animation:none}}`;
{ const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }

const HARF = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const DUZ = { 'Â': 'A', 'Î': 'İ', 'Û': 'U' };
const harf = (cevap) => { const h = (cevaplar(cevap)[0] || '').charAt(0).toLocaleUpperCase('tr'); return DUZ[h] || h; };
/* "/" ile ayrılan yazılışlar. İlki tesbihte görünen cevaptır ve harfi verir; "el kerim / Kerîm", "hazreti Ali / Ali" gibi ekli yazılış başa yazılmışsa eksiz olan öne alınır */
function cevaplar(d) {
  const l = String(d || '').split('/').map((x) => x.trim()).filter(Boolean); if (l.length < 2) return l;
  const k = yalin(l[0]).replace(/^(?:e[lrsntzd]|es) /, ''), i = ham(l[0]) === k ? 0 : l.findIndex((x) => ham(x) === k);
  if (i > 0) l.unshift(l.splice(i, 1)[0]); return l;
}
/* yazılanı sadeleştir: büyük küçük harf, şapka, kesme ve Türkçe harf farkı önemsiz */
const ham = (v) => String(v || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’‘`´ʿʾ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const duz = (v) => ham(v).replace(/\s+(suresi|sure|sure i)$/, '');
/* saygı ekleri: başta Hz., H.Z., Hazreti; sonda radıyallahü anh, r.a., aleyhisselâm, a.s., sallallahü aleyhi ve sellem, s.a.v., kerremallahü vecheh, celle celâlüh, hazretleri... */
const SAYGI_BAS = /^(?:ha?z\s?i?r[ae]i?t(?:\s?[iu])?(?:\s+|$)|hazreti|h\s?z(?:\s+|(?=[a-z])|$))/;
const SAYGI_SON = new RegExp('(?:^|\\s*)(?:' + ['ra[dz][iy]{0,3}al+ah?[a-z]*(?: teala| taala)?(?: an[a-z]*)?(?: ecmain)?', 'al[ae]y?h[iu][a-z]*(?: (?:s|ve|es|ves|(?:ve|es|ves)?s[ae]l+[a-z]*))*',
  's[ae]l+(?:al+)?ah[a-z]*(?: teala| taala)?(?: al[ae]y?h[a-z]*)?(?: ve)?(?: (?:ve)?s[ae]l+[a-z]*)?', 'ker+emal+ah[a-z]*(?: ve[a-z]*)?', 'rahmetul+ah[a-z]*(?: al[ae]y?h[a-z]*)?', 'cel+e celal[a-z]*'].join('|')
  + ')$|(?:^|\\s+)(?:r ?a|r ?anh[a-z]*|a ?s|s ?a ?v|s ?a ?s|k ?v|c ?c|hazretleri|efendimiz|validemiz|annemiz)$');
const yalin = (v) => { let y = duz(v), o; do { o = y; y = y.replace(SAYGI_BAS, '').replace(SAYGI_SON, '').trim(); } while (y !== o); return y; };
function uzak(a, b) { // iki yazılış arasındaki harf farkı
  let s = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(s[j] + 1, y[j - 1] + 1, s[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); s = y; }
  return s[b.length];
}
function yakin(a, b) {
  if (a === b) return true;
  if (!a || a[0] !== b[0]) return false;
  const n = b.length; return uzak(a, b) <= (n >= 8 ? 2 : n >= 4 ? 1 : 0);
}
/* doğru mu: küçük yazım yanlışı kabul, saygı ekleri sayılmaz (yalnız ek yazılmışsa yanlış); "Osman bin Affan" gibi fazlası yazılmışsa ilk kelime yeter */
const sesli = (v) => v.replace(/d/g, 't').replace(/b/g, 'p').replace(/([a-z])\1+/g, '$1'), ses = (v) => sesli(yalin(v)); // şehid / şehit, Rab / Rap, hac / hacc aynı sayılır
/* yasak: küçük yazım farkıyla karışabilecek başka cevaplar (Fâtiha sorulurken Fâtıma) */
function uyar(yazilan, kabul, yasak = []) {
  const ek = String(yazilan || '').trim().match(/^(?:e[lrsntzdş]|a[lrsntzdş])[-\s]+(\S.*)$/i); // er-Rahmân, el Kerîm: baştaki ek sayılmaz
  if (ek && uyar(ek[1], kabul, yasak)) return true;
  const w = yalin(yazilan), y = sesli(w), ayni = (l, v) => l.some((k) => ses(k) === v); if (!y) return false;
  const uyuyor = (v, tek) => ayni(kabul, sesli(v)) || (!ayni(yasak, sesli(v)) && kabul.some((k) => { const d = yalin(k); return !(tek && d.includes(' ')) && yakin(v.replace(/ /g, ''), d.replace(/ /g, '')); }));
  return uyuyor(w) || (!ayni(yasak, y) && w.includes(' ') && uyuyor(w.split(' ')[0], true));
}
/* imame ve püskül: uzun imame, küçük boncuk, altın bağ ve tel tel saçak */
const PUSKUL = `<path class="ip" d="M200 364V408"/>
    <g stroke="#8A5A10" stroke-width="1.3" stroke-linejoin="round"><path d="M196 349h8l1.5 5c5 4 7 10 6.5 16c-.5 7-4 12-6 17h-12c-2-5-5.5-10-6-17c-.5-6 1.5-12 6.5-16z" fill="#F4C24E"/><path d="M192.5 356.5h15M193 385h14" fill="none"/><path d="M194 387h12v4h-12z" fill="#FFFDF7"/><circle cx="200" cy="397" r="5" fill="#FFFDF7"/></g>
    <path d="M195.5 366c-.8 5 .4 10 2.3 14" fill="none" stroke="#FFF3CC" stroke-width="2.2" stroke-linecap="round"/>
    <g class="sac"><path d="M191.9 416C188.0 428 180.8 440 181.2 451.5Q184.2 454.1 187.3 451.5C186.9 440 192.5 428 195.3 416zM196.2 416C194.5 428 191.2 440 191.7 453.5Q194.8 456.1 197.8 453.5C197.4 440 199.0 428 199.6 416zM200.4 416C201.0 428 201.8 440 202.2 453.5Q205.2 456.1 208.3 453.5C207.9 440 205.5 428 203.8 416zM204.7 416C207.5 428 212.2 440 212.7 451.5Q215.8 454.1 218.8 451.5C218.4 440 212.0 428 208.1 416z" fill="#8E1B0B"/><path d="M189.8 416C184.7 428 175.5 440 175.9 453.0Q179.0 455.6 182.1 453.0C181.7 440 189.3 428 193.2 416zM194.1 416C191.2 428 186.0 440 186.4 455.0Q189.5 457.6 192.6 455.0C192.2 440 195.8 428 197.4 416zM198.3 416C197.7 428 196.5 440 196.9 457.0Q200.0 459.6 203.1 457.0C202.7 440 202.3 428 201.7 416zM202.6 416C204.2 428 207.0 440 207.4 455.0Q210.5 457.6 213.6 455.0C213.2 440 208.8 428 205.9 416zM206.8 416C210.7 428 217.5 440 217.9 453.0Q221.0 455.6 224.1 453.0C223.7 440 215.3 428 210.2 416z" fill="#D33A22"/><path d="M189 416c-1-9 4-14 11-14s12 5 11 14z" fill="#C42812"/><rect x="187.5" y="411.5" width="25" height="7" rx="3.5" fill="#F4C24E" stroke="#8A5A10" stroke-width="1.2"/></g>`;
/* çember: h harfler, d durum harfleri (d doğru, y yanlış, p pas, b boş, - sorulmadı), on sıradaki, yan: harf başına çemberin dışına yazılacak cevap ya da boş */
function halka(h, d, on, ic, kalan, yan = []) {
  const n = h.length, bos = 30, R = 168, X = 200, Y = 196, ac = (i) => ((90 + bos / 2 + (n > 1 ? (i * (360 - bos)) / (n - 1) : 165)) * Math.PI) / 180;
  const r = Math.min(19, n > 1 ? R * Math.sin((((360 - bos) / (n - 1)) * Math.PI) / 360) * 0.95 : 19);
  const disi = yan.length ? yanlar(h, yan, h.map((_, i) => [X + R * Math.cos(ac(i)), Y + R * Math.sin(ac(i))]), r) : '';
  return `<div class="ts"><svg viewBox="0 0 400 462" ${yan.length ? '' : 'aria-hidden="true"'}><circle class="ip" cx="${X}" cy="${Y}" r="${R}"/>
    ${PUSKUL}
    ${kalan == null ? '' : `<circle class="yer" cx="${X}" cy="${Y}" r="137"/><circle class="yay" pathLength="100" cx="${X}" cy="${Y}" r="137" style="stroke-dashoffset:${100 - kalan}"/>`}
    ${disi}${h.map((x, i) => `<g class="bn ${'dypb'.includes(d[i]) ? d[i] : ''} ${i === on ? 'on' : ''}"><circle cx="${(X + R * Math.cos(ac(i))).toFixed(1)}" cy="${(Y + R * Math.sin(ac(i))).toFixed(1)}" r="${r.toFixed(1)}"/><text x="${(X + R * Math.cos(ac(i))).toFixed(1)}" y="${(Y + R * Math.sin(ac(i)) + 1).toFixed(1)}">${esc(x)}</text></g>`).join('')}</svg><div class="ic">${ic || ''}</div></div>`;
}
/* çemberin dışındaki cevaplar: sağda ve solda alt alta, harfinden çizgiyle; yazılar birbirine değmesin diye aralarında en az bir satır kalır */
function yanlar(h, yan, yer, r) {
  const sira = {}; let no = 0; const UST = 8; yan.forEach((c, i) => { if (c) sira[i] = no++; });
  return [-1, 1].map((yon) => {
    const l = Object.keys(sira).map(Number).filter((i) => (yer[i][0] < 200 ? -1 : 1) === yon).sort((a, b) => yer[a][1] - yer[b][1] || a - b);
    const ALT = yon > 0 && l.length && String(yan[l[l.length - 1]]).length > 9 ? 402 : 446; // sağ altta "Sonuçlar" düğmesi var, uzun cevap ona değmesin
    const son = l.length - 1, ara = Math.min(34, (ALT - UST) / Math.max(1, son)), kume = [];
    l.forEach((i, k) => { const b = yer[i][1], a = Math.max(0, (b - 196) / 162); kume.push([b + (ALT - 358) * a ** 1.6 - k * ara, 1]); // sıkışan satırlar bir küme olur, kümenin ortası harflerinin ortasında kalır
      while (kume.length > 1 && kume[kume.length - 2][0] > kume[kume.length - 1][0]) { const [v, n] = kume.pop(), c = kume[kume.length - 1]; c[0] = (c[0] * c[1] + v * n) / (c[1] + n); c[1] += n; } });
    const y = kume.flatMap(([v, n]) => Array(n).fill(Math.min(ALT - son * ara, Math.max(UST, v)))).map((v, k) => v + k * ara);
    const x = yon < 0 ? -14 : 414;
    return l.map((i, k) => { const c = String(yan[i]), [bx, by] = yer[i], f = Math.min(20, ara * 0.8, 360 / c.length), g = c.length * f * 0.56 + 14, u = Math.hypot(x - bx, y[k] - by) || 1, p = [...c].findIndex((z) => z.toLocaleUpperCase('tr').normalize('NFD')[0] === h[i].normalize('NFD')[0]), n = [...c];
      return `<g class="ozE" data-i="${i}" style="--i:${sira[i]}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(h[i])}: ${esc(c)}"><path d="M${(bx + ((x - bx) / u) * (r + 2)).toFixed(1)} ${(by + ((y[k] - by) / u) * (r + 2)).toFixed(1)}L${x - yon * 5} ${y[k].toFixed(1)}"/><rect x="${(yon < 0 ? x - g + 5 : x - 5).toFixed(1)}" y="${(y[k] - ara / 2 + 1).toFixed(1)}" width="${g.toFixed(1)}" height="${(ara - 2).toFixed(1)}" rx="8"/><text x="${x}" y="${(y[k] + 1).toFixed(1)}" style="font-size:${f.toFixed(1)}px" text-anchor="${yon < 0 ? 'end' : 'start'}">${p < 0 ? esc(c) : `${esc(n.slice(0, p).join(''))}<tspan>${esc(n[p])}</tspan>${esc(n.slice(p + 1).join(''))}`}</text></g>`; }).join('');
  }).join('');
}
const soruIc = (h, s) => { const n = String(s).length; return `<div class="h">${esc(h)}</div><div class="s" style="--f:${n <= 60 ? 5.8 : n <= 95 ? 5.1 : n <= 130 ? 4.6 : 4.1}cqw">${esc(s)}</div>`; };
const cevapIc = (c, alt) => `<div class="c ${String(c).length > 9 ? 'uz' : ''}">${esc(c)}</div>${alt ? `<small>${esc(alt)}</small>` : ''}`;
function yay(oran) { const e = document.querySelector('.ts .yay'); if (e) { e.style.strokeDashoffset = 100 - 100 * Math.max(0, oran); e.classList.toggle('az', oran < 0.25); } }
/* Rastgele tesbih: her harfe bütün konulardan bir soru. havuz: {id, t: soru, o: [cevap], s: konu}. Harf sırayla en az kullanılan konudan alır ki
   her konudan soru gelsin; başka bir harfin cevabını söyleyen soru, o harfte başka soru varsa seçilmez. once: bir önceki tesbihin soruları,
   harfte başkası varsa tekrar gelmez. Soru kimliklerini verir */
function rastgele(havuz, once = []) {
  const kar = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), sade = (v) => ` ${duz(v)} `, kel = (q) => cevaplar(q.o[0]).map((c) => sade(yalin(c)));
  const g = new Map(), kez = {}, sec = []; havuz.forEach((q) => { const h = harf(q.o[0]); if (!g.has(h)) g.set(h, []); g.get(h).push(q); });
  const acik = (q) => sec.some((z) => kel(z).some((k) => sade(q.t).includes(k)) || kel(q).some((k) => sade(z.t).includes(k)));
  kar([...g.values()]).sort((a, b) => a.length - b.length).forEach((l) => {
    const yeni = l.filter((q) => !once.includes(q.id)), x = yeni.length ? yeni : l, y = x.filter((q) => !acik(q)), q = kar(y.length ? y : x).sort((a, b) => (kez[a.s] || 0) - (kez[b.s] || 0))[0];
    kez[q.s] = (kez[q.s] || 0) + 1; sec.push(q);
  });
  return sec.map((q) => q.id);
}
const mu = (ad) => String(ad || '').startsWith('📿');
const adi = (ad) => String(ad || '').replace(/^📿\s*/, '');
const TUR2 = 15; // pas geçilen harflere 2. turda verilen en uzun süre, saniye
return { TUR2, HARF, harf, cevaplar, uyar, rastgele, halka, soruIc, cevapIc, yay, mu, adi };
})();
