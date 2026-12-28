/* Ortak: mesaj kanalı, renkler, ses, konfeti. Sunucu ve katılımcı sayfaları kullanır. */
const SB_URL = 'https://qgrjokujuckklcyksddm.supabase.co';
const SB_KEY = 'sb_publishable_UoaIDc7q7bICqzLvEk9deg_FxqGVH0F';
const YEREL = new URLSearchParams(location.search).has('yerel'); // test: aynı tarayıcıda sekmeler arası

/* Şık renkleri ve simgeleri */
const SIK = [
  { r: '#C42812', s: '★' }, // lale kırmızısı (beyaz yazıyla 5.7:1)
  { r: '#2C5AA0', s: '♥' },
  { r: '#9C6600', s: '●' }, // koyu hardal (4.9:1)
  { r: '#7A3E8E', s: '▲' },
];

/* Kanal: kod başına bir yayın kanalı. onMsg(m) her gelen mesajda çağrılır. */
function kanal(kod, onMsg, onDurum) {
  const ad = 'yarisma-' + kod;
  if (YEREL) {
    const bc = new BroadcastChannel(ad);
    bc.onmessage = (e) => onMsg(e.data);
    setTimeout(() => onDurum && onDurum('SUBSCRIBED'), 50);
    return { gonder: (m) => bc.postMessage(m), kapat: () => bc.close() };
  }
  const sb = sbIstemci();
  const ch = sb.channel(ad, { config: { broadcast: { self: false, ack: false } } });
  ch.on('broadcast', { event: 'm' }, ({ payload }) => onMsg(payload));
  ch.subscribe((st) => onDurum && onDurum(st));
  return {
    gonder: (m) => ch.send({ type: 'broadcast', event: 'm', payload: m }),
    kapat: () => sb.removeChannel(ch),
  };
}

/* Ses: WebAudio ile basit tonlar, dosya yok */
const Ses = {
  ac: true, ctx: null, ana: null, // ana: bütün sesler buradan geçer, kapatınca çalmakta olan da susar
  _c() {
    if (!this.ctx) { this.tur(false); this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.ana = this.ctx.createGain(); this.ana.gain.value = this.ac ? 1 : 0; this.ana.connect(this.ctx.destination); }
    if (this.ctx.state !== 'running') { try { const p = this.ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
    return this.ctx;
  },
  sustur(kapali) { this.ac = !kapali; if (this.ana) this.ana.gain.value = kapali ? 0 : 1; },
  // iPhone ses oturumu: 'playback' sessiz tuşu kapalıyken de çalar ama mikrofonu yasaklar (getUserMedia hata verir); kamera ya da mikrofon açılmadan önce tur(true) çağrılır
  tur(kayit) { try { if (navigator.audioSession) navigator.audioSession.type = kayit ? 'play-and-record' : 'playback'; } catch (e) {} },
  // dokunuşta sesi aç: iPhone ve Chrome ses çalmak için kullanıcı dokunuşu ister; uykudan/arka plandan dönünce yine kapanabilir
  kilitAc() { try { const c = this._c(), b = c.createBuffer(1, 1, 22050), k = c.createBufferSource(); k.buffer = b; k.connect(Ses.ana); k.start(0); } catch (e) {} },
  ton(f, sure = 0.15, tip = 'sine', vol = 0.18, gecikme = 0) {
    if (!this.ac) return;
    try {
      const c = this._c(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + gecikme;
      o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + sure);
      o.connect(g); g.connect(Ses.ana); o.start(t); o.stop(t + sure + 0.02);
    } catch (e) {}
  },
  tik() { this.ton(880, 0.06, 'square', 0.06); },
  basla() { [523, 659, 784].forEach((f, i) => this.ton(f, 0.18, 'triangle', 0.2, i * 0.1)); },
  dogru() { [659, 784, 1047].forEach((f, i) => this.ton(f, 0.22, 'triangle', 0.22, i * 0.09)); },
  yanlis() { [330, 247].forEach((f, i) => this.ton(f, 0.28, 'sawtooth', 0.12, i * 0.16)); },
  gong() { this.ton(196, 0.9, 'sine', 0.3); this.ton(392, 0.6, 'sine', 0.12); },
  giris() { this.ton(1200, 0.08, 'sine', 0.12); this.ton(1600, 0.1, 'sine', 0.1, 0.07); },
  yumusak(f, gecikme, vol = 0.07, sure = 1.1) { // yavaş açılıp sönen çan: sert vuruş yok
    if (!this.ac) return;
    try {
      const c = this._c(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + gecikme;
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g); g.connect(Ses.ana); o.start(t); o.stop(t + sure + 0.02);
    } catch (e) {}
  },
  podyum([ikinci, , ucuncu]) { // üçüncü ve ikinci çıkarken kısa çan, birinciden hemen önce hafif yükselen notalar
    [392, 523].forEach((f, i) => this.yumusak(f, ucuncu + i * 0.16)); [440, 587].forEach((f, i) => this.yumusak(f, ikinci + i * 0.16));
    [392, 440, 523, 587].forEach((f, i) => this.yumusak(f, 4.9 + i * 0.24, 0.045 + i * 0.008, 0.7));
  },
  fanfar() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.ton(f, 0.25, 'triangle', 0.22, i * 0.14)); },
};

/* Konfeti */
// Cihazda "hareketi azalt" açıksa efektler kapanmaz, sadeleşir (çocuklar için kutlama önemli; ayar çoğu cihazda pil tasarrufuyla farkında olmadan açılıyor)
const AZ_HAREKET = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function konfeti(n = 120) {
  if (AZ_HAREKET()) n = Math.round(n * 0.4);
  const renk = ['#E42E16', '#117884', '#CA8E0B', '#FFFFFF', '#F4C24E', '#F08A6B'];
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i');
    const s = 6 + Math.random() * 9;
    e.style.cssText = `position:fixed;z-index:99;pointer-events:none;top:-20px;left:${Math.random() * 100}vw;width:${s}px;height:${s * 0.6}px;background:${renk[i % 6]};border-radius:2px`;
    document.body.appendChild(e);
    const dx = (Math.random() - 0.5) * 300, d = 2200 + Math.random() * 1800;
    e.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${dx}px,${innerHeight + 60}px) rotate(${720 + Math.random() * 720}deg)` }], { duration: d, delay: Math.random() * 600, easing: 'cubic-bezier(.25,.6,.4,1)' }).onfinish = () => e.remove();
  }
}
/* doğru cevapta ortadan patlayan konfeti: önce dışa saçılır, sonra yerçekimiyle düşer */
function konfetiPatlat(n = 110, x = innerWidth / 2, y = innerHeight * 0.38) {
  if (AZ_HAREKET()) n = Math.round(n * 0.4);
  const renk = ['#E42E16', '#117884', '#CA8E0B', '#FFFFFF', '#F4C24E', '#F08A6B'];
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'), s = 6 + Math.random() * 9;
    e.style.cssText = `position:fixed;z-index:99;pointer-events:none;left:${x}px;top:${y}px;width:${s}px;height:${s * 0.6}px;background:${renk[i % 6]};border-radius:2px`;
    document.body.appendChild(e);
    const a = Math.random() * Math.PI * 2, h = 120 + Math.random() * Math.min(innerWidth, 520) * 0.55;
    const px = Math.cos(a) * h, py = Math.sin(a) * h * 0.8 - 60, r = 360 + Math.random() * 720;
    e.animate([{ transform: 'translate(-50%,-50%) scale(.4) rotate(0)', opacity: 1 },
      { transform: `translate(${px}px,${py}px) rotate(${r / 2}deg)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${px * 1.3}px,${py + innerHeight}px) rotate(${r}deg)`, opacity: 1 }],
      { duration: 2000 + Math.random() * 1000, easing: 'cubic-bezier(.15,.7,.35,1)' }).onfinish = () => e.remove();
  }
}

/* Havai fişek: yarışma sonu gösterisi. Roketler kıvılcım saçarak yükselir, küre biçiminde patlar; ışıklar renk değiştirip iz bırakarak süzülür.
   Tipler: krizantem, şakayık (çift renk), halka, söğüt ve palmiye (altın), çıtır (yıldızlanan), saçılan (parçalar yeniden patlar), kalp, lale. Sonda altın final. */
let _fisek = null;
function havaiFisek({ sure = 8000, yogun = 1 } = {}) {
  if (AZ_HAREKET()) yogun *= 0.5;
  if (_fisek) _fisek.dur(true);
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:95;pointer-events:none';
  document.body.appendChild(cv);
  let W = 0, H = 0, dpr = 1;
  const boyut = () => { dpr = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  boyut(); addEventListener('resize', boyut);
  const RENK = ['#FF5A3C', '#3FD8E8', '#FFC94D', '#B97BFF', '#FF7FB0', '#6BEB94', '#FF9A3D', '#6FA8FF'];
  const ALTIN = '#FFC24A', KEHRIBAR = '#FF8A2B', rnd = (a, b) => a + Math.random() * (b - a), sec = (l) => l[Math.floor(Math.random() * l.length)];
  const TIP = ['krizantem', 'krizantem', 'sakayik', 'sakayik', 'halka', 'sogut', 'palmiye', 'citir', 'sacilan', 'kalp', 'lale'];
  const roket = [], kivilcim = [], EN_COK = 2600, olcek = Math.min(1.3, Math.max(0.55, Math.min(W, H) / 700));
  const isikR = new Map(); // her renk için bir kez çizilen ışık topu: beyaz öz, renkli hâle
  const isik = (renk) => {
    if (!isikR.has(renk)) {
      const c = document.createElement('canvas'), y = c.getContext('2d'), g = y.createRadialGradient(32, 32, 0, 32, 32, 32); c.width = c.height = 64;
      g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.08, '#FFFFFF'); g.addColorStop(0.26, renk); g.addColorStop(0.4, renk + '77'); g.addColorStop(1, renk + '00'); y.fillStyle = g; y.fillRect(0, 0, 64, 64); isikR.set(renk, c);
    }
    return isikR.get(renk);
  };
  const ses = (tur) => { if (!Ses.ac) return; try {
    const c = Ses._c(), t = c.currentTime;
    if (tur === 'fiss') { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1500, t + 0.7); g.gain.setValueAtTime(0.025, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.75); o.connect(g); g.connect(Ses.ana); o.start(t); o.stop(t + 0.8); return; }
    const n = c.sampleRate * (tur === 'cit' ? 0.5 : 0.9), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = tur === 'cit' ? (Math.random() < 0.012 ? Math.random() * 2 - 1 : 0) * Math.exp(-i / n * 2) : (Math.random() * 2 - 1) * Math.exp(-i / (n / 7));
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = tur === 'cit' ? 6000 : rnd(500, 900); g.gain.value = tur === 'cit' ? 0.22 : 0.3;
    s.connect(f); f.connect(g); g.connect(Ses.ana); s.start(t);
  } catch (e) {} };
  let sonTip = '';
  const firlat = (tip, hx = rnd(W * 0.12, W * 0.88), hy = rnd(H * 0.12, H * 0.4)) => {
    if (!tip) { do tip = sec(TIP); while (tip === sonTip); sonTip = tip; }
    const vy = -Math.sqrt(2 * 0.16 * (H + 10 - hy)), bx = hx + rnd(-W * 0.08, W * 0.08);
    roket.push({ x: bx, y: H + 10, hy, vy, vx: (hx - bx) / (-vy / 0.16), tip, renk: sec(RENK) });
    ses('fiss');
  };
  const parca = (px, py, vx, vy, renk, o = {}) => { if (kivilcim.length < EN_COK) kivilcim.push({ x: px, y: py, vx, vy, renk, renk2: null, omur: rnd(60, 90), yas: 0, g: 0.04, surt: 0.965, r: rnd(1.5, 2.3), citir: false, iz: 0, bol: 0, ...o }); };
  const kure = (n, f) => { // yönler küre yüzeyine eşit dağılır; patlama düz bir daire değil, dolgun bir top görünür
    const d = rnd(0, 7); for (let i = 0; i < n; i++) { const z = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - z * z), a = i * 2.39996 + d, s = rnd(0.94, 1.04); f(Math.cos(a) * q * s, Math.sin(a) * q * s, i); }
  };
  const sekil = (r, noktalar, k) => noktalar.forEach(([a, b, renk]) => parca(r.x, r.y, a * k, b * k, renk, { g: 0.01, surt: 0.95, omur: rnd(82, 98), r: 2.4 }));
  const patlat = (r) => {
    const v = rnd(5, 6.6) * olcek, cok = Math.min(1.15, 0.45 + yogun * 0.5), n = Math.round(rnd(110, 150) * cok), r2 = sec(RENK.filter((c) => c !== r.renk)), { x: X, y: Y } = r;
    kivilcim.push({ x: X, y: Y, vx: 0, vy: 0, renk: r.renk, omur: 16, yas: 0, g: 0, surt: 1, r: 150 * olcek, flas: true });
    if (r.tip === 'krizantem') { kure(n, (a, b) => parca(X, Y, a * v, b * v, r.renk, { renk2: r2, iz: 1.6, omur: rnd(70, 95) })); kure(Math.round(n / 4), (a, b) => parca(X, Y, a * v * 0.38, b * v * 0.38, '#FFFFFF', { renk2: ALTIN, omur: rnd(50, 70) })); }
    else if (r.tip === 'sakayik') { kure(n, (a, b) => parca(X, Y, a * v, b * v, r.renk, { r: rnd(2, 2.8) })); kure(Math.round(n / 2), (a, b) => parca(X, Y, a * v * 0.56, b * v * 0.56, r2, { r: rnd(1.8, 2.5) })); }
    else if (r.tip === 'halka') {
      const cember = (h, egim, d, renk) => { for (let i = 0; i < 54; i++) { const a = (i / 54) * Math.PI * 2, p = Math.cos(a) * h, q = Math.sin(a) * h * egim; parca(X, Y, p * Math.cos(d) - q * Math.sin(d), p * Math.sin(d) + q * Math.cos(d), renk, { omur: rnd(72, 84), iz: 1.2, r: 2.1 }); } }, d = rnd(-0.6, 0.6);
      cember(v * 1.05, rnd(0.25, 0.45), d, r2); kure(Math.round(n / 2), (a, b) => parca(X, Y, a * v * 0.5, b * v * 0.5, r.renk));
    }
    else if (r.tip === 'sogut') kure(Math.round(n * 0.8), (a, b) => { const h = v * rnd(0.55, 1); parca(X, Y, a * h, b * h - 0.5, ALTIN, { renk2: KEHRIBAR, omur: rnd(130, 190), g: 0.05, surt: 0.968, iz: 1.7, r: rnd(1, 1.5), sac: 0.04 }); });
    else if (r.tip === 'palmiye') for (let i = 0; i < 15; i++) { const a = (i / 15) * Math.PI * 2 + rnd(-0.1, 0.1), h = v * rnd(0.85, 1.1); parca(X, Y, Math.cos(a) * h, Math.sin(a) * h - 0.8, ALTIN, { renk2: KEHRIBAR, omur: rnd(105, 130), g: 0.045, surt: 0.965, iz: 3, r: 2.8, sac: 0.5 }); }
    else if (r.tip === 'citir') { kure(n, (a, b, i) => parca(X, Y, a * v * rnd(0.6, 1), b * v * rnd(0.6, 1), i % 3 ? '#FFFFFF' : r.renk, { citir: true, omur: rnd(75, 115) })); setTimeout(() => ses('cit'), 700); }
    else if (r.tip === 'sacilan') kure(16, (a, b) => parca(X, Y, a * v * 1.1, b * v * 1.1, r.renk, { omur: 34, iz: 2.4, r: 2.6, bol: r2 }));
    else if (r.tip === 'kalp') { const c = sec(['#FF4D6D', '#FF7FB0', '#FF5A3C']); sekil(r, Array.from({ length: 84 }, (_, i) => { const t = (i / 84) * Math.PI * 2, h = i % 4 ? 1 : 0.6; return [(16 * Math.sin(t) ** 3 * h) / 16, (-(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * h) / 16, c]; }), v * 0.95); }
    else { // lale: üç dilimli çanak, sap ve iki yaprak
      const c = sec(['#FF4D3A', '#FFC24A']), p = [], cizgi = (l, m, renk) => { for (let i = 1; i < l.length; i++) for (let q = 0; q < m; q++) { const t = q / m; p.push([l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t, renk]); } };
      cizgi([[-0.55, -1], [-0.6, -0.5], [-0.5, -0.12], [-0.25, 0.1], [0, 0.16], [0.25, 0.1], [0.5, -0.12], [0.6, -0.5], [0.55, -1], [0.27, -0.6], [0, -1.05], [-0.27, -0.6], [-0.55, -1]], 5, c);
      cizgi([[0, 0.2], [0, 1.1]], 12, '#6BEB94'); cizgi([[0, 1], [-0.4, 0.75], [-0.6, 0.35], [-0.25, 0.6], [0, 1]], 5, '#6BEB94'); cizgi([[0, 1], [0.4, 0.75], [0.6, 0.35], [0.25, 0.6], [0, 1]], 5, '#6BEB94'); sekil(r, p, v);
    }
    ses('pat');
  };
  let son = performance.now(), sonraki = 0, final = false, kare = 0, durdu = false; const bitis = son + sure;
  const adim = (t) => {
    if (durdu) return;
    const dt = Math.min(2.5, Math.max(0, (t - son) / 16.67)); son = t;
    if (t < bitis - 1500 && t >= sonraki) { const salvo = Math.random() < 0.25 * yogun ? 3 : 1; for (let i = 0; i < salvo; i++) setTimeout(() => durdu || firlat(), i * 160); sonraki = t + rnd(480, 900) / Math.max(0.4, yogun); }
    if (!final && t >= bitis - 1300) { final = true; const m = W < 600 ? 3 : 5; for (let i = 0; i < m; i++) setTimeout(() => durdu || firlat(i % 2 ? 'krizantem' : 'sogut', W * (0.18 + (0.64 * i) / (m - 1)), H * (i % 2 ? 0.16 : 0.27)), i * 130); } // final: gökyüzünü kaplayan altın söğütler
    x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; x.fillStyle = `rgba(0,0,0,${1 - 0.87 ** dt})`; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    for (let i = roket.length - 1; i >= 0; i--) { const r = roket[i];
      r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.16 * dt;
      x.globalAlpha = 1; x.drawImage(isik(ALTIN), r.x - 9, r.y - 9, 18, 18);
      if (kare % 2 === 0) for (let q = 0; q < 2; q++) parca(r.x + rnd(-1, 1), r.y + 5, rnd(-0.5, 0.5), rnd(0.4, 1.8), ALTIN, { renk2: KEHRIBAR, omur: rnd(14, 30), g: 0.03, r: rnd(0.7, 1.2) });
      if (r.vy >= -0.6 || r.y <= r.hy) { patlat(r); roket.splice(i, 1); } }
    x.globalCompositeOperation = 'source-over'; // üst üste binen ışıklar beyazlaşmasın, rengi kalsın
    for (let i = kivilcim.length - 1; i >= 0; i--) { const p = kivilcim[i], ox = p.x, oy = p.y;
      p.yas += dt; if (p.yas >= p.omur) { kivilcim.splice(i, 1); if (p.bol) for (let q = 0; q < 7; q++) { const a = (q / 7) * Math.PI * 2 + p.x; parca(p.x, p.y, Math.cos(a) * 1.9 * olcek + p.vx * 0.3, Math.sin(a) * 1.9 * olcek + p.vy * 0.3, p.bol, { omur: rnd(38, 52), iz: 1 }); } continue; }
      const f = p.surt ** dt, y = p.yas / p.omur; p.vx *= f; p.vy = p.vy * f + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.flas) { x.globalAlpha = 0.5 * (1 - y) ** 2; const R = p.r * (0.6 + 0.4 * y); x.drawImage(isik(p.renk), p.x - R, p.y - R, R * 2, R * 2); continue; }
      let a = y < 0.5 ? 1 : 1 - ((y - 0.5) / 0.5) ** 1.6; if (p.citir && y > 0.35) a *= Math.random() < 0.45 ? 1 : 0.08; else if (y > 0.6) a *= rnd(0.65, 1); // sönerken titreşir
      const renk = p.renk2 && y > 0.45 ? p.renk2 : p.renk;
      if (p.iz) { x.globalAlpha = a * 0.75; x.strokeStyle = renk; x.lineWidth = p.iz * (1 - 0.5 * y); x.beginPath(); x.moveTo(ox, oy); x.lineTo(p.x, p.y); x.stroke(); }
      if (p.sac && Math.random() < p.sac * dt) parca(p.x, p.y, rnd(-0.3, 0.3), rnd(0, 0.4), ALTIN, { omur: rnd(18, 36), g: 0.02, r: rnd(0.7, 1.1), citir: true });
      const R = p.r * (y < 0.08 ? 5 : 3.6 - 1.2 * y); x.globalAlpha = a; x.drawImage(isik(renk), p.x - R, p.y - R, R * 2, R * 2);
    }
    x.globalAlpha = 1; kare++;
    if (t >= bitis && !roket.length && !kivilcim.length) return api.dur();
    requestAnimationFrame(adim);
  };
  const api = { dur(hemen) { durdu = true; removeEventListener('resize', boyut); if (hemen) cv.remove(); else cv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400 }).onfinish = () => cv.remove(); if (_fisek === api) _fisek = null; } };
  _fisek = api; requestAnimationFrame(adim);
  return api;
}
function havaiFisekDur() { if (_fisek) _fisek.dur(); }

/* Lale kuklaları. Kırmızı: lale-kukla.webp içindeki parçalar (baş, yüz, kollar, sap, bacaklar) ayrı ayrı oynar.
   Lale yerinde bir tur döner (yüz başın arkasına dolanır), çömelir, zıplar. Hareket burada hesaplanıp CSS'e çevrilir. */
const Kukla = (() => {
  const W = 407, H = 520, N = 56, SURE = 2.9, PARCA = ['bas', 'yL', 'yM', 'yR', 'isik', 'kolL', 'kolR', 'sap', 'bacL', 'bacR'];
  let hazir = false;
  const yum = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }; // a..b arası 0 → 1
  const tepe = (a, o, b, t) => yum(a, o, t) * (1 - yum(o, b, t)); // a'da 0, o'da 1, b'de 0
  const yay = (a, b, t) => (t <= a || t >= b ? 0 : 1 - (2 * (t - a) / (b - a) - 1) ** 2); // havada geçen süre
  const an = (t) => {
    const don = 2 * Math.PI * yum(0.08, 0.44, t), donus = tepe(0.08, 0.26, 0.44, t), zip = yay(0.54, 0.8, t), hop = yay(0.86, 0.97, t);
    const comel = tepe(0.43, 0.51, 0.56, t) + 0.8 * tepe(0.78, 0.83, 0.89, t), uza = tepe(0.52, 0.58, 0.68, t), sal = Math.sin(2 * Math.PI * t * 2);
    return { don, donus, zip, hop, comel, uza, sal, y: 21 * zip + 5 * hop + 2.5 * donus };
  };
  const r = (x) => +x.toFixed(2);
  function kareler(ad, f, an_ = an) {
    let s = '', onceki = null;
    for (let i = 0; i <= N; i++) { const v = f(an_(i / N)), p = (100 * i) / N; if (onceki && v.yon !== onceki.yon) s += `${r(p - 0.02)}%{${onceki.css}}`; s += `${r(p)}%{${v.css}}`; onceki = v; } // yön değişince ara değer çizilmez
    return `@keyframes kk-${ad}{${s}}`;
  }
  function stil() {
    const on = (x, y) => `transform-origin:${r((100 * x) / W)}% ${r((100 * y) / H)}%`, CX = 213, R = 150;
    const yuz = (x) => { const f = Math.asin((x - CX) / R); return (a) => { const g = f + a.don, c = Math.cos(g); return { css: `transform:translateX(${r((100 * (CX + R * Math.sin(g) - x)) / W)}%) scaleX(${r(Math.max(0.02, c / Math.cos(f)))});opacity:${c > 0.04 ? 1 : 0}` }; }; };
    const don = (d) => (a) => ({ css: `transform:rotate(${r(d(a))}deg)` });
    const don2 = (enAz) => (a) => { const c = Math.cos(a.don), yon = c < 0 ? -1 : 1; return { yon, css: `transform:scaleX(${r(yon * Math.max(enAz, Math.abs(c)))})` }; };
    const K = {
      tum: (a) => ({ css: `transform:translateY(${r(-a.y)}%) scale(${r(1 + 0.07 * a.comel - 0.04 * a.uza)},${r(1 - 0.11 * a.comel + 0.06 * a.uza + 0.012 * a.sal)})` }),
      govde: don2(0.62), kollar: don2(0.3), // yandan bakışta sap incelip kaybolmasın
      kafa: (a) => ({ css: `transform:rotate(${r(2.5 * a.sal * (1 - a.donus) - 5 * a.donus - 4 * a.zip)}deg) translateY(${r(1.6 * a.comel - 0.8 * a.uza)}%) scaleX(${r(1 - 0.14 * Math.abs(Math.sin(a.don)))})` }),
      arka: (a) => ({ css: `opacity:${r(Math.min(1, Math.max(0, 0.5 - 3 * Math.cos(a.don))))}` }),
      yL: yuz(172), yM: yuz(238), yR: yuz(300),
      kolL: don((a) => 5 * a.sal - 16 * a.donus - 24 * a.comel + 13 * a.zip), kolR: don((a) => 5 * a.sal + 16 * a.donus + 24 * a.comel - 13 * a.zip),
      bacL: don((a) => 3 * a.sal * (1 - a.donus) + 6 * a.donus - 14 * a.comel + 24 * a.zip + 8 * a.hop), bacR: don((a) => -34 * a.zip - 8 * a.hop),
      isik: (a) => ({ css: `transform:scale(${r(0.75 + 0.3 * a.zip + 0.05 * a.sal)});opacity:${r(Math.min(1, 2.2 * a.zip + 0.9 * a.hop))}` }),
      golge: (a) => ({ css: `transform:scale(${r(1 - 0.02 * a.y + 0.1 * a.comel)});opacity:${r(1 - 0.028 * a.y)}` }),
    };
    const hucre = (ad) => { const i = PARCA.indexOf(ad); return `${(i % 5) * 25}% ${i < 5 ? 0 : 100}%`; }, url = `url("${new URL(KOK + 'karakter/lale-kukla.webp', location.href)}")`;
    return Object.entries(K).map(([ad, f]) => kareler(ad, f)).join('\n')
      + `\n.kar .kGovde.kukla{animation:none;aspect-ratio:${W}/${H}}.kukla *{position:absolute;inset:0;display:block;animation:0s linear infinite}.kukla i{background:${url} 0 0/500% 200% no-repeat}`
      + `\n.kukla .kk-tum{${on(230, 518)};filter:drop-shadow(0 0 2px rgba(255,255,255,.6))}.kukla .kk-govde,.kukla .kk-kollar{${on(226, 400)}}.kukla .kk-kafa{${on(234, 268)}}.kukla .kk-kolL{${on(213, 356)}}.kukla .kk-kolR{${on(240, 344)}}.kukla .kk-bacL{${on(206, 397)}}.kukla .kk-bacR{${on(208, 402)}}.kukla .kk-isik{${on(120, 120)}}.kukla .kk-yL{${on(172, 0)}}.kukla .kk-yM{${on(238, 0)}}.kukla .kk-yR{${on(300, 0)}}`
      + PARCA.map((ad) => `.kukla i.p-${ad}{background-position:${hucre(ad)}}`).join('')
      + `\n.kukla .ters{${on(CX, 0)};transform:scaleX(-1)}.kukla .kk-yuz{-webkit-mask:${url} 0 0/500% 200% no-repeat;mask:${url} 0 0/500% 200% no-repeat}.kukla .kk-golge{inset:auto 22% -2% 34%;height:5%;border-radius:50%;background:rgba(4,30,34,.3)}`
      + `\n${Object.keys(K).map((ad) => `.kukla .kk-${ad}{animation-name:kk-${ad};animation-duration:${SURE}s}`).join('')}`
      + '\n@media (prefers-reduced-motion:reduce){.kukla *{animation:none!important}.kukla .kk-arka,.kukla .ters .kk-isik{opacity:0}.kar .kGovde.kukla{animation:kNazikZipla 1.4s ease-in-out infinite}}';
  }
  /* Sarı lale: gözleri açık (arada kırpar), dönmez; iki kez zıplar, kollarını inip kalkan kanat gibi çırpar */
  const SW = 373, SSURE = 2.6, SPARCA = ['bas', 'gozL', 'gozR', 'isik', 'kolL', 'kolR', 'sap', 'bacL', 'bacR'];
  const KOL = [[0, 0], [0.09, 1], [0.15, 1], [0.25, -0.12], [0.38, 0.85], [0.5, 1], [0.6, -0.12], [0.7, 0.85], [0.79, -0.12], [0.9, 0.35], [1, 0]]; // zaman, kol (0 yukarıda, 1 aşağıda)
  const anS = (t) => {
    const i = Math.max(1, KOL.findIndex((k) => k[0] >= t)), [a, x] = KOL[i - 1], [b, y] = KOL[i], kol = x + (y - x) * yum(a, b, t);
    const zip = 0.72 * yay(0.17, 0.41, t) + yay(0.54, 0.86, t), comel = tepe(0.03, 0.12, 0.18, t) + tepe(0.4, 0.47, 0.55, t) + 0.8 * tepe(0.84, 0.89, 0.97, t);
    return { kol, zip, comel, uza: tepe(0.16, 0.21, 0.3, t) + tepe(0.53, 0.59, 0.69, t), sal: Math.sin(4 * Math.PI * t), yana: Math.sin(2 * Math.PI * t), kirp: tepe(0.42, 0.45, 0.48, t) + tepe(0.93, 0.955, 0.985, t), y: 19 * zip };
  };
  function stilSari() {
    const on = (x, y) => `transform-origin:${r((100 * x) / SW)}% ${r((100 * y) / H)}%`, don = (d) => (a) => ({ css: `transform:rotate(${r(d(a))}deg)` });
    const goz = (a) => ({ css: `transform:scaleY(${r(Math.max(0.1, 1 - 0.92 * a.kirp + 0.06 * a.zip))})` });
    const K = {
      tum: (a) => ({ css: `transform:translateY(${r(-a.y)}%) rotate(${r(2.5 * a.yana)}deg) scale(${r(1 + 0.07 * a.comel - 0.04 * a.uza)},${r(1 - 0.11 * a.comel + 0.06 * a.uza)})` }),
      kafa: (a) => ({ css: `transform:rotate(${r(4 * a.yana + 3 * a.zip)}deg) translateY(${r(1.6 * a.comel - 0.8 * a.uza)}%)` }),
      gozL: goz, gozR: goz,
      kolL: don((a) => -66 * a.kol + 3 * a.sal), kolR: don((a) => 66 * a.kol + 3 * a.sal),
      bacL: don((a) => 30 * a.zip + 5 * a.comel), bacR: don((a) => 2 * a.sal + 20 * a.zip - 6 * a.comel),
      isik: (a) => ({ css: `transform:scale(${r(0.75 + 0.3 * a.zip)});opacity:${r(Math.min(1, 2.2 * a.zip))}` }),
      golge: (a) => ({ css: `transform:scale(${r(1 - 0.02 * a.y + 0.1 * a.comel)});opacity:${r(1 - 0.028 * a.y)}` }),
    }, ORTA = { tum: [165, 518], kafa: [186, 268], gozL: [129, 160], gozR: [241, 182], kolL: [184, 350], kolR: [206, 358], bacL: [193, 385], bacR: [198, 382], isik: [300, 90] };
    return Object.entries(K).map(([ad, f]) => kareler('s-' + ad, f, anS)).join('\n')
      + `\n.kar .kGovde.kukla.sari{aspect-ratio:${SW}/${H}}.kukla.sari i{background-image:url("${new URL(KOK + 'karakter/lale-sari-kukla.webp', location.href)}")}`
      + SPARCA.map((ad, i) => `.kukla.sari i.p-${ad}{background-position:${(i % 5) * 25}% ${i < 5 ? 0 : 100}%}`).join('') + '.kukla.sari .kk-golge{inset:auto 38% -2% 26%}'
      + Object.keys(K).map((ad) => `.kukla.sari .kk-${ad}{${ORTA[ad] ? on(...ORTA[ad]) + ';' : ''}animation-name:kk-s-${ad};animation-duration:${SSURE}s}`).join('')
      + '\n@media (prefers-reduced-motion:reduce){.kukla.sari *{animation:none!important}}';
  }
  function hazirla() { if (hazir) return; hazir = true; const s = document.createElement('style'); s.textContent = stil() + stilSari(); new Image().src = KOK + 'karakter/lale-sari-kukla.webp'; document.head.append(s); new Image().src = KOK + 'karakter/lale-kukla.webp'; }
  addEventListener('load', () => setTimeout(hazirla, 1500)); // ilk doğru cevapta parçalar inmiş olsun
  const p = (ad) => `<i class="kk-${ad} p-${ad}"></i>`;
  return { sari() { hazirla(); return `<div class="kGovde kukla sari" aria-hidden="true"><b class="kk-golge"></b><div class="kk-tum">${p('kolL')}${p('kolR')}${p('bacL')}${p('bacR')}<i class="p-sap"></i><div class="kk-kafa"><i class="p-bas"></i>${p('gozL')}${p('gozR')}</div>${p('isik')}</div></div>`; },
    html() { hazirla(); return `<div class="kGovde kukla" aria-hidden="true"><b class="kk-golge"></b><div class="kk-tum"><div class="kk-kollar">${p('kolL')}${p('kolR')}</div><div class="kk-govde">${p('bacR')}${p('bacL')}<i class="p-sap"></i></div><div class="kk-kafa"><i class="p-bas"></i><div class="kk-arka"><i class="p-bas ters"></i></div><div class="kk-yuz">${p('yL')}${p('yM')}${p('yR')}</div></div>${p('isik')}<div class="ters">${p('isik')}</div></div></div>`; } };
})();

/* ---------- Hareketli karakterler (Dersevim logosundan, kullanıcının çizimleri): kırmızı ve sarı lale.
   durum: selam | sevinc (kendi etrafında dönüp zıplar) | uzgun (sarı, gözleri dolar, yaş süzülür) | dans ---------- */
function karakter(ad, durum = 'selam', balon = '', ek = '') {
  const dosya = ad === 'sari' ? (durum === 'uzgun' ? 'lale-sari-uzgun.png' : 'lale-sari-acik.webp') : 'lale-kirmizi.png';
  if (durum === 'sevinc' || durum === 'dans') return `<div class="kar k-kirmizi k-${durum} ${ek}">${balon ? `<div class="kBalon">${esc(balon)}</div>` : ''}${ad === 'sari' ? Kukla.sari() : Kukla.html()}</div>`;
  return `<div class="kar k-${ad} k-${durum} ${ek}">${balon ? `<div class="kBalon">${esc(balon)}</div>` : ''}<div class="kGovde"><img src="${KOK}karakter/${dosya}" alt="" draggable="false">${durum === 'uzgun' ? '<i class="yas y1"></i><i class="yas y2"></i><i class="yas y3"></i>' : ''}</div></div>`;
}

/* uzunluğu koruyan arama biçimi: Türkçe küçük harf, şapkasız (nemâz = nemaz) */
const harfDuz = (t) => String(t || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr').replace(/[âàá]/g, 'a').replace(/[îìí]/g, 'i').replace(/[ûùú]/g, 'u');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AVATAR = ['🐱', '🐶', '🦊', '🐼', '🦁', '🐯', '🐰', '🐧', '💎', '🐝', '🌸', '🌷', '🌻', '🌹', '🌼', '🌺', '💐', '🏵️', '🎀', '⭐', '🌟', '❤️', '💖', '💜'];

/* Arka plan müziği: dosyasız, kısık sesli döngü. Okuma ve açıklama anlarında susar. */
const Muzik = {
  ac: true, tip: null, zaman: null, adim: 0,
  NOTA: { lobi: [523, 659, 784, 659, 587, 698, 880, 698], soru: [392, 392, 523, 392, 440, 440, 587, 440] },
  cal(tip) {
    if (!this.ac || this.tip === tip) return;
    this.dur(); this.tip = tip; this.adim = 0;
    const ms = tip === 'soru' ? 230 : 380;
    this.zaman = setInterval(() => {
      if (!Ses.ac) return;
      const n = this.NOTA[tip], f = n[this.adim % n.length];
      Ses.ton(f, tip === 'soru' ? 0.12 : 0.3, 'triangle', 0.035);
      if (this.adim % 4 === 0) Ses.ton(f / 2, 0.25, 'sine', 0.05);
      this.adim++;
    }, ms);
  },
  dur() { clearInterval(this.zaman); this.zaman = null; this.tip = null; },
};

/* Onay kutusu: tarayıcının confirm() penceresi bazı yerlerde (Claude artifact) çalışmadığı için sayfa içi */
function onay(metin, evet = 'Evet') {
  return new Promise((coz) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:90;background:rgba(10,40,44,.6);display:grid;place-items:center;padding:16px';
    d.innerHTML = `<div style="background:var(--bz);color:#12302F;border-radius:22px;padding:24px;max-width:420px;width:100%;font:700 18px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)"><p style="margin:0 0 18px">${esc(metin)}</p><div style="display:flex;gap:10px;justify-content:flex-end"><button data-v="0" style="font:800 16px Nunito,system-ui;border:0;border-radius:12px;padding:11px 16px;background:#E6F1F2;color:#12302F;cursor:pointer">Vazgeç</button><button data-v="1" style="font:800 16px Nunito,system-ui;border:0;border-radius:12px;padding:11px 18px;background:#0E6B75;color:var(--bz);cursor:pointer">${esc(evet)}</button></div></div>`;
    d.onclick = (e) => { const b = e.target.closest('button'); if (!b && e.target !== d) return; d.remove(); coz(!!b && b.dataset.v === '1'); };
    document.body.appendChild(d); d.querySelector('[data-v="1"]').focus();
  });
}

/* ---------- Veri: geçmiş kaydı. Gerçekte Supabase fonksiyonları (şifreli), denemede (?yerel=1) tarayıcı hafızası ---------- */
let _sb = null;
function sbIstemci() { if (!_sb) _sb = supabase.createClient(SB_URL, SB_KEY, { realtime: { params: { eventsPerSecond: 40 } } }); return _sb; }
const YerelDB = {
  _o() { try { return JSON.parse(localStorage.getItem('yarisma-db') || '{"ogr":[],"yar":[],"cev":[],"son":[]}'); } catch (e) { return { ogr: [], yar: [], cev: [], son: [] }; } },
  _y(d) { try { localStorage.setItem('yarisma-db', JSON.stringify(d)); } catch (e) {} },
  sinif_listesi() { return this._o().ogr.filter((o) => o.aktif).map(({ id, ad, sinif }) => ({ id, ad, sinif })); },
  sinif_kaydet({ p_sinif, adlar }) {
    const d = this._o(); d.ogr.forEach((o) => { if (o.sinif === p_sinif) o.aktif = adlar.includes(o.ad); });
    adlar.map((a) => a.trim()).filter(Boolean).forEach((a) => { if (!d.ogr.some((o) => o.sinif === p_sinif && o.ad === a)) d.ogr.push({ id: d.ogr.length + 1, sinif: p_sinif, ad: a, aktif: true }); });
    this._y(d); return this.sinif_listesi();
  },
  sonuc_kaydet({ veri }) {
    const d = this._o(), id = Math.max(0, ...d.yar.map((y) => +y.id || 0)) + 1, tarih = new Date().toISOString(), uy = this._u().uyeler; // birleşen hesabın koduyla gelen sonuç kalan hesaba yazılır
    const kod = (x) => { const u = x.uye && uy.find((v) => v.kod === x.uye), h = u && u.birlesti && uy.find((v) => v.id === u.birlesti); return h ? { ...x, uye: h.kod } : x; };
    d.yar.push({ id, tarih, kod: veri.kod, sinif: veri.sinif, konular: veri.konular, soru_sayisi: veri.soru_sayisi });
    veri.sonuclar.forEach((x) => d.son.push({ ...kod(x), yarisma_id: id }));
    veri.cevaplar.forEach((x) => d.cev.push({ ...kod(x), yarisma_id: id, tarih }));
    this._y(d); return id;
  },
  lider_tablosu() {
    const d = this._o(), uy = this._u().uyeler;
    return this._kisiSonuc().map((x) => { const y = d.yar.find((v) => v.id === x.yarisma_id) || {}, g = d.ogr.find((o) => String(o.id) === String(x.ogrenci_id)), u = uy.find((v) => v.kod === x.uye), ad = u && !g ? u.ad : x.rumuz;
      return { ogrenci_id: x.ogrenci_id || null, uye_id: x.uye || null, ad: g ? g.ad : ad, rumuz: ad, puan: x.puan, dogru: x.dogru, cevaplanan: x.cevaplanan, sira: x.sira, rozetler: x.rozetler || [], tarih: y.tarih, soru_sayisi: y.soru_sayisi, katilimci: d.son.filter((z) => z.yarisma_id === x.yarisma_id).length }; });
  },
  /* Kişi başına yarışma sonucu: aynı yarışmaya iki isimle girmiş (birleştirilmiş) kişi tek satır olur, iki isimle de bildiği soru bir kez sayılır (Supabase'de _kisi_sonuc) */
  _kisiSonuc() {
    const d = this._o(), g = new Map();
    d.son.forEach((x) => { const k = x.yarisma_id + '|' + (x.uye ? 'u' + x.uye : x.ogrenci_id ? 'o' + x.ogrenci_id : 'r' + (x.kisi || x.rumuz)); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
    return [...g.values()].map((l) => { l.sort((a, b) => a.sira - b.sira); const x = { ...l[0], rumuz: l[0].kisi || l[0].rumuz, idler: l.map((v) => v.yarisma_id + '|' + v.rumuz) }; if (l.length < 2) return x;
      const t = (f) => l.reduce((n, v) => n + (v[f] || 0), 0), s = {}; Object.assign(x, { puan: t('puan'), dogru: t('dogru'), cevaplanan: t('cevaplanan'), rozetler: [...new Set(l.flatMap((v) => v.rozetler || []))] });
      l.forEach((v) => d.cev.filter((c) => c.yarisma_id === v.yarisma_id && c.rumuz === v.rumuz).forEach((c) => { const q = (s[c.soru_no] ||= { p: 0 }); if (c.dogru_mu) { q.d = 1; q.p = Math.max(q.p, v.puan / (v.dogru || 1)); } if (c.cevap_verdi) q.v = 1; }));
      const q = Object.values(s); if (q.length) Object.assign(x, { puan: Math.round(q.reduce((n, v) => n + v.p, 0)), dogru: q.filter((v) => v.d).length, cevaplanan: q.filter((v) => v.v).length }); return x; });
  },
  gecmis() {
    const d = this._o(), oran = (l) => (l.length ? Math.round((100 * l.filter((c) => c.dogru_mu).length) / l.length) : null);
    const grup = (l, k) => l.reduce((m, x) => ((m[k(x)] ||= []).push(x), m), {});
    const ogrenciler = d.ogr.filter((o) => o.aktif).map((o) => {
      const l = d.cev.filter((c) => String(c.ogrenci_id) === String(o.id));
      const yg = grup(l, (c) => c.yarisma_id), kg = grup(l.filter((c) => c.konu), (c) => c.konu);
      return { id: o.id, ad: o.ad, yarisma: Object.keys(yg).length, dogru: l.filter((c) => c.dogru_mu).length, toplam: l.length,
        son: Object.values(yg).slice(-8).map(oran), konular: Object.fromEntries(Object.entries(kg).map(([k, v]) => [k, oran(v)])) };
    }).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    const yarismalar = d.yar.slice().reverse().map((y) => ({ ...y, katilimci: d.son.filter((s) => s.yarisma_id === y.id).length,
      kazanan: (d.son.filter((s) => s.yarisma_id === y.id).sort((a, b) => a.sira - b.sira)[0] || {}).rumuz, oran: oran(d.cev.filter((c) => c.yarisma_id === y.id)) }));
    const konular = Object.entries(grup(d.cev.filter((c) => c.konu), (c) => c.konu)).map(([konu, l]) => ({ konu, kez: l.length, bilen: l.filter((c) => c.dogru_mu).length, oran: oran(l) })).sort((a, b) => a.oran - b.oran);
    const sorular = Object.values(grup(d.cev, (c) => c.soru + '|' + c.konu)).map((l) => ({ soru: l[0].soru, konu: l[0].konu, kez: l.length, bilen: l.filter((c) => c.dogru_mu).length, oran: oran(l), son_tarih: l[l.length - 1].tarih })).sort((a, b) => a.oran - b.oran || b.kez - a.kez);
    const yanlislar = Object.values(grup(d.cev.filter((c) => c.yazilan), (c) => c.soru + '|' + c.yazilan)).map((l) => ({ soru: l[0].soru, yazilan: l[0].yazilan, kez: l.length, kisiler: [...new Set(l.map((c) => c.rumuz))], son: l[l.length - 1].tarih }));
    return { ogrenciler, yarismalar, konular, sorular, yanlislar };
  },
};
/* Soru bankası (deneme modu): ilk açılışta gömülü bankadan doldurulur */
Object.assign(YerelDB, {
  _b() { const E = window._esitleme;
    try { const b = JSON.parse(localStorage.getItem('yarisma-banka') || 'null'); if (b && (!E || b.esitleme === E.surum)) return b; } catch (e) {}
    if (E) { const b = { esitleme: E.surum, konular: E.konular, sorular: E.sorular, kaynaklar: E.kaynaklar, sonId: Math.max(0, ...E.sorular.map((q) => q.id)) }; this._bk(b); return b; }
    const t = window._tohum || { sets: {}, q: [] }, ids = Object.keys(t.sets), b = { konular: ids.map((k, i) => ({ id: i + 1, ad: t.sets[k], sira: i })), sorular: [], sonId: 0 };
    t.q.forEach((q) => b.sorular.push({ id: ++b.sonId, konu_id: ids.indexOf(q.s) + 1, metin: q.t, dogru: q.o[0], yanlislar: q.o.slice(1), aciklama: q.why || '' }));
    this._bk(b); return b; },
  _bk(b) { try { localStorage.setItem('yarisma-banka', JSON.stringify(b)); } catch (e) {} },
  banka_getir() { const b = this._b(); return { konular: b.konular, sorular: b.sorular, kaynaklar: (b.kaynaklar || []).map(({ id, baslik }) => ({ id, baslik })) }; },
  konu_kaydet({ p_id, p_ad }) { const b = this._b(); if (!String(p_ad || '').trim()) throw new Error('Konu adı boş olamaz'); let id = p_id;
    if (id) b.konular.find((k) => k.id === id).ad = p_ad.trim(); else { id = Math.max(0, ...b.konular.map((k) => k.id)) + 1; b.konular.push({ id, ad: p_ad.trim(), sira: b.konular.length }); } this._bk(b); return id; },
  beklet({ p_tur, p_idler, p_bekle }) { const b = this._b(); (p_tur === 'konu' ? b.konular : b.sorular).forEach((x) => { if (p_idler.includes(x.id)) x.beklet = !!p_bekle; }); this._bk(b); },
  konu_sil({ p_id }) { const b = this._b(); b.konular = b.konular.filter((k) => k.id !== p_id); b.sorular = b.sorular.filter((q) => q.konu_id !== p_id); this._bk(b); },
  soru_kaydet({ p }) { const b = this._b(); if (!String(p.metin || '').trim() || !String(p.dogru || '').trim()) throw new Error('Soru ve doğru cevap boş olamaz');
    const r = { konu_id: +p.konu_id, metin: p.metin.trim(), dogru: p.dogru.trim(), yanlislar: p.yanlislar.map((x) => x.trim()).filter(Boolean), aciklama: (p.aciklama || '').trim(), kaynak_id: p.kaynak_id ? +p.kaynak_id : null, kaynak_yeri: p.kaynak_yeri || '', durum: p.durum || (p.id ? (b.sorular.find((q) => q.id === +p.id) || {}).durum : '') || 'onayli' };
    if (p.id) { Object.assign(b.sorular.find((q) => q.id === +p.id), r); this._bk(b); return +p.id; }
    r.id = ++b.sonId; b.sorular.push(r); this._bk(b); return r.id; },
  kaynak_listele() { const b = this._b(); return (b.kaynaklar || []).slice().reverse().map((k) => ({ id: k.id, baslik: k.baslik, tur: k.tur, aciklama: k.aciklama, uzunluk: k.metin != null ? k.metin.length : k.uzunluk || 0, olusma: k.olusma, soru: b.sorular.filter((q) => q.kaynak_id === k.id).length, taslak: b.sorular.filter((q) => q.kaynak_id === k.id && q.durum === 'taslak').length })); },
  _metin: {},
  async kaynak_getir({ p_id }) { const k = (this._b().kaynaklar || []).find((x) => x.id === p_id); if (!k) return null;
    if (k.metin != null) return k;
    let metin = this._metin[k.id];
    if (metin == null) { if (k.dosya) { try { metin = await (await fetch(new URL(k.dosya, window._esitlemeKok || location.href))).text(); } catch (e) { metin = ''; } } else metin = 'Bu kaynağın metni yalnız GitHub sitesindeki veritabanında duruyor. Çalışma ekranına eklemek için kitabın EPUB dosyasını Dersevim projesine yükle.'; this._metin[k.id] = metin; }
    return { ...k, metin, eksik: !k.dosya }; },
  kaynak_kaydet({ p }) { const b = this._b(); b.kaynaklar ||= []; if (!String(p.baslik || '').trim()) throw new Error('Kaynak başlığı boş olamaz');
    if (p.id) { const k = b.kaynaklar.find((x) => x.id === +p.id); Object.assign(k, { baslik: p.baslik.trim(), tur: p.tur, aciklama: p.aciklama || '' });
      if (k.metin != null || p.metin !== this._metin[k.id]) { k.metin = p.metin ?? ''; delete k.dosya; } this._bk(b); return +p.id; }
    const id = Math.max(0, ...b.kaynaklar.map((k) => k.id)) + 1; b.kaynaklar.push({ id, baslik: p.baslik.trim(), tur: p.tur || 'Kitap', aciklama: p.aciklama || '', metin: p.metin || '', olusma: new Date().toISOString() }); this._bk(b); return id; },
  async kaynak_ara({ p_q }) {
    const tr = harfDuz;
    const q = tr(String(p_q || '').trim()); if (q.length < 3) return [];
    const out = [];
    for (const k of this._b().kaynaklar || []) {
      const m = (await this.kaynak_getir({ p_id: k.id }))?.metin || ''; if (k.dosya == null && k.metin == null) continue;
      const L = tr(m); let pos = L.indexOf(q), adet = 0; const parcalar = [];
      while (pos >= 0) { adet++; if (parcalar.length < 3 && (!parcalar.length || pos > parcalar.son + 400)) { parcalar.push({ on: m.slice(Math.max(0, pos - 120), pos), esl: m.slice(pos, pos + q.length), son: m.slice(pos + q.length, pos + q.length + 120) }); parcalar.son = pos; } pos = L.indexOf(q, pos + q.length); }
      if (adet) out.push({ id: k.id, baslik: k.baslik, tur: k.tur, adet, parcalar: parcalar.slice(0, 3) });
    }
    return out;
  },
  kaynak_sil({ p_id }) { const b = this._b(); b.kaynaklar = (b.kaynaklar || []).filter((k) => k.id !== p_id); this._bk(b); },
  soru_sil({ p_id }) { const b = this._b(); b.sorular = b.sorular.filter((q) => q.id !== p_id); this._bk(b); },
});
/* Yarışmacı hesapları (deneme modu): tarayıcı hafızasında, gerçekte Supabase uye_* fonksiyonları */
Object.assign(YerelDB, {
  _u() { try { return JSON.parse(localStorage.getItem('yarisma-uyeler') || 'null') || { uyeler: [], oturum: {} }; } catch (e) { return { uyeler: [], oturum: {} }; } },
  _uy(d) { try { localStorage.setItem('yarisma-uyeler', JSON.stringify(d)); } catch (e) {} },
  _uj(u, token) { return { token, ad: u.ad, av: u.av, kadi: u.kadi, kod: u.kod, olusma: u.olusma }; },
  _ua(d, u, hat) { const t = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); d.oturum[t] = { id: u.id, bitis: Date.now() + (hat ? 180 * 864e5 : 12 * 36e5) }; this._uy(d); return t; },
  _ub(d, t) { const o = d.oturum[t]; const u = o && o.bitis > Date.now() && this._uh(d, d.uyeler.find((x) => x.id === o.id)); if (!u) throw new Error('Oturum süresi doldu, tekrar giriş yap'); return u; },
  _uh(d, u) { return (u && u.birlesti && d.uyeler.find((x) => x.id === u.birlesti)) || u; }, // birleşen hesap kalan hesabı açar
  uye_kayit({ p_kadi, p_sifre, p_ad, p_av, p_hatirla }) {
    const d = this._u(), k = String(p_kadi || '').trim().toLocaleLowerCase('tr'), a = String(p_ad || '').trim().replace(/\s+/g, ' ');
    if (!/^[a-z0-9çğıöşü._]{3,20}$/.test(k)) throw new Error('Kullanıcı adı 3-20 harf olmalı (harf, rakam, nokta)');
    if (String(p_sifre || '').length < 4) throw new Error('Şifre en az 4 karakter olmalı');
    if (a.length < 2 || a.length > 16) throw new Error('İsmin 2-16 harf olmalı');
    if (d.uyeler.some((u) => u.kadi === k)) throw new Error('Bu kullanıcı adı alınmış, başka bir tane dene');
    const u = { id: Math.max(0, ...d.uyeler.map((x) => x.id)) + 1, kadi: k, ad: a, av: p_av || '🐱', sifre: p_sifre, kod: (crypto.randomUUID ? crypto.randomUUID() : '00000000-0000-4000-8000-' + String(Date.now()).padStart(12, '0').slice(-12)), olusma: new Date().toISOString() };
    d.uyeler.push(u); return this._uj(u, this._ua(d, u, p_hatirla)); },
  uye_giris({ p_kadi, p_sifre, p_hatirla }) {
    const d = this._u(), u = d.uyeler.find((x) => x.kadi === String(p_kadi || '').trim().toLocaleLowerCase('tr'));
    const h = this._uh(d, u); if (!u || (u.sifre !== p_sifre && h.sifre !== p_sifre)) throw new Error('Kullanıcı adı ya da şifre yanlış');
    h.son_giris = new Date().toISOString(); delete h.sifre_talep; return this._uj(h, this._ua(d, u, p_hatirla)); },
  uye_ben({ p_token }) { return this._uj(this._ub(this._u(), p_token), p_token); },
  uye_guncelle({ p_token, p_ad, p_av }) { const d = this._u(), u = this._ub(d, p_token), a = String(p_ad || '').trim().replace(/\s+/g, ' ');
    if (a.length < 2 || a.length > 16) throw new Error('İsmin 2-16 harf olmalı'); u.ad = a; if (p_av) u.av = p_av; this._uy(d); return this._uj(u, p_token); },
  uye_listesi() { const d = this._u(), o = this._o(); return d.uyeler.filter((u) => !u.birlesti).map((u) => ({ id: u.id, kadi: u.kadi, ad: u.ad, av: u.av, olusma: u.olusma, son_giris: u.son_giris || null, sifre_talep: u.sifre_talep || null, yarisma: new Set(o.son.filter((x) => x.uye === u.kod).map((x) => x.yarisma_id)).size, birlesen: d.uyeler.filter((b) => b.birlesti === u.id).map((b) => b.kadi) })).sort((a, b) => (!a.sifre_talep - !b.sifre_talep) || a.ad.localeCompare(b.ad, 'tr')); },
  uye_sifreleri() { const r = {}; this._u().uyeler.forEach((u) => { r[u.id] = u.sifre || null; }); return r; },
  uye_sifre_talep({ p_kadi }) { const d = this._u(), u = this._uh(d, d.uyeler.find((x) => x.kadi === String(p_kadi || '').trim().toLocaleLowerCase('tr'))); if (u) { u.sifre_talep = new Date().toISOString(); this._uy(d); } },
  uye_sifre_sifirla({ p_id, p_yeni }) { const d = this._u(), u = d.uyeler.find((x) => x.id === p_id); if (!u) throw new Error('Yarışmacı bulunamadı'); if (String(p_yeni || '').length < 4) throw new Error('Şifre en az 4 karakter olmalı');
    u.sifre = p_yeni; delete u.sifre_talep; Object.keys(d.oturum).forEach((t) => { if (d.oturum[t].id === u.id) delete d.oturum[t]; }); this._uy(d); },
  /* yönetici hesabı ve yardımcılar (deneme modu) */
  _yy() { const ilk = { kadi: 'merve', sifre: 'merve', ad: 'Merve', yard: {} }; try { const y = JSON.parse(localStorage.getItem('yarisma-yerel-yon') || 'null') || ilk; if (y.ad === 'Yönetici') y.ad = 'Merve'; return y; } catch (e) { return ilk; } },
  _yyz(y) { try { localStorage.setItem('yarisma-yerel-yon', JSON.stringify(y)); } catch (e) {} },
  yonetici_ben({ s }) { const y = this._yy(); if (s === y.kadi + ':' + y.sifre) return { rol: 'yonetici', ad: y.ad, kadi: y.kadi };
    if (String(s || '').startsWith('y:')) { const d = this._u(), o = d.oturum[s.slice(2)], u = o && o.bitis > Date.now() && d.uyeler.find((x) => x.id === o.id), iz = u && y.yard[u.id];
      if (iz) return { rol: 'yardimci', id: u.id, ad: u.ad, kadi: u.kadi, av: u.av, izinler: iz }; }
    throw new Error('yetkisiz'); },
  yonetici_guncelle({ s, p_kadi, p_sifre, p_ad }) { if (this.yonetici_ben({ s }).rol !== 'yonetici') throw new Error('yetkisiz'); const k = String(p_kadi || '').trim();
    if (k.length < 3 || /[:\s]/.test(k)) throw new Error('Kullanıcı adı en az 3 harf olmalı, boşluk ve iki nokta içermemeli'); if (String(p_sifre || '').length < 4) throw new Error('Parola en az 4 karakter olmalı');
    if (String(p_ad || '').trim().length < 2) throw new Error('Görünen ad en az 2 harf olmalı');
    const y = this._yy(); Object.assign(y, { kadi: k, sifre: p_sifre, ad: p_ad.trim() }); this._yyz(y); return { rol: 'yonetici', ad: y.ad, kadi: y.kadi }; },
  yardimci_listesi() { const y = this._yy(); return this._u().uyeler.filter((u) => y.yard[u.id]).map((u) => ({ id: u.id, ad: u.ad, kadi: u.kadi, av: u.av, izinler: y.yard[u.id] })).sort((a, b) => a.ad.localeCompare(b.ad, 'tr')); },
  yardimci_kaydet({ p_uye, p_izinler }) { if (!this._u().uyeler.some((u) => u.id === p_uye)) throw new Error('Yarışmacı bulunamadı'); const y = this._yy();
    y.yard[p_uye] = [...new Set((p_izinler || []).filter((x) => ['banka_gor', 'banka_duzenle', 'arsiv', 'yarisma', 'lider'].includes(x)))]; this._yyz(y); },
  yardimci_sil({ p_uye }) { const y = this._yy(); delete y.yard[p_uye]; this._yyz(y); },
  uye_sil({ p_id }) { const d = this._u(), i = d.uyeler.findIndex((x) => x.id === p_id); if (i < 0) throw new Error('Yarışmacı bulunamadı'); if (d.ogrNot) delete d.ogrNot[p_id];
    d.uyeler.splice(i, 1); d.uyeler = d.uyeler.filter((x) => x.birlesti !== p_id); const od = this._o(); od.birlesme = (od.birlesme || []).filter((b) => b.kaynak_uye !== p_id && b.hedef_uye !== p_id); this._y(od); const yy = this._yy(); delete yy.yard[p_id]; this._yyz(yy); Object.keys(d.oturum).forEach((t) => { if (d.oturum[t].id === p_id) delete d.oturum[t]; }); this._uy(d); },
  uye_sifre_degistir({ p_token, p_eski, p_yeni }) { const d = this._u(), u = this._ub(d, p_token); if (!d.uyeler.some((x) => (x === u || x.birlesti === u.id) && x.sifre === p_eski)) throw new Error('Şu anki şifren yanlış'); if (String(p_yeni || '').length < 4) throw new Error('Yeni şifre en az 4 karakter olmalı');
    u.sifre = p_yeni; Object.keys(d.oturum).forEach((t) => { if (d.oturum[t].id === u.id && t !== p_token) delete d.oturum[t]; }); this._uy(d); },
  /* Yanlışlarım: yarışmacının bütün yanlışları; "öğrendim" işareti son yanlıştan yeniyse geçerli */
  uye_yanlislar({ p_token }) { const db = this._u(), u = this._ub(db, p_token), d = this._o(), b = this._b(), isr = (db.ogrendi || {})[u.id] || {}, g = {};
    d.cev.filter((c) => c.uye === u.kod).forEach((c) => { const x = (g[c.soru] ||= { soru: c.soru, konu: c.konu, kez: 0, son_yanlis: null, son_dogru: null }); if (c.dogru_mu) { if (!x.son_dogru || c.tarih > x.son_dogru) x.son_dogru = c.tarih; } else { x.kez++; if (!x.son_yanlis || c.tarih > x.son_yanlis) x.son_yanlis = c.tarih; } });
    return Object.values(g).filter((x) => x.kez).map((x) => { const q = b.sorular.find((s) => s.metin === x.soru), k = q && b.konular.find((z) => z.id === q.konu_id);
      return { ...x, konu: k ? k.ad : x.konu, dogru: q ? q.dogru : null, yanlislar: q ? q.yanlislar : [], aciklama: q ? q.aciklama : null, ogrendi: !!isr[x.soru] && isr[x.soru] > x.son_yanlis }; }).sort((a, z) => String(z.son_yanlis).localeCompare(String(a.son_yanlis)) || z.kez - a.kez); },
  /* Kitaplarım: öğrenciye açılan kaynaklar (deneme modunda eşitleme dosyasındaki ogrenci işareti) */
  yonetici_kitaplar() { return this._kit().map(({ id, baslik, aciklama }) => ({ id, baslik, aciklama })); },
  async yonetici_kitap({ p_id }) { if (!this._kit().some((k) => k.id === p_id)) throw new Error('Kitap bulunamadı'); const k = await this.kaynak_getir({ p_id }); return k && { id: k.id, baslik: k.baslik, metin: k.metin }; },
  _kit() { return ((window._esitleme || {}).kaynaklar || []).filter((k) => k.ogrenci); },
  uye_kitaplar({ p_token }) { this._ub(this._u(), p_token); return this._kit().map(({ id, baslik, aciklama }) => ({ id, baslik, aciklama })); },
  async uye_kitap({ p_token, p_id }) { this._ub(this._u(), p_token); if (!this._kit().some((k) => k.id === p_id)) throw new Error('Kitap bulunamadı'); const k = await this.kaynak_getir({ p_id }); return k && { id: k.id, baslik: k.baslik, metin: k.metin }; },
  /* Kitap okuma kaydı: yarışmacının okuduğu yapraklar ve notları; yönetici hepsini görür */
  _ok() { try { return JSON.parse(localStorage.getItem('yarisma-okuma') || '{}'); } catch (e) { return {}; } },
  uye_okuma({ p_token }) { return this._ok()[this._ub(this._u(), p_token).id] || {}; },
  uye_okuma_kaydet({ p_token, p_id, p_kayit }) { const u = this._ub(this._u(), p_token), d = this._ok(); if (!this._kit().some((k) => k.id === p_id)) throw new Error('Kitap bulunamadı'); (d[u.id] ||= {})[p_id] = { ...p_kayit, zaman: new Date().toISOString() }; try { localStorage.setItem('yarisma-okuma', JSON.stringify(d)); } catch (e) {} },
  okuma_durumu() { const d = this._ok(), kit = this._kit(); return { kitaplar: kit.map(({ id, baslik }) => ({ id, baslik })), uyeler: this._u().uyeler.filter((u) => !u.birlesti).map((u) => ({ id: u.id, ad: u.ad, kadi: u.kadi, av: u.av,
    kitaplar: kit.filter((k) => (d[u.id] || {})[k.id]).map((k) => { const x = d[u.id][k.id]; return { id: k.id, okunan: (x.oy || []).length, toplam: x.yn || 0, sayfa: x.sn ?? null, zaman: x.zaman, notlar: (x.not || []).map(({ z, t, s, b }) => ({ z, t, s, b })) }; }) })) }; },
  uye_ogrendi({ p_token, p_soru, p_ogrendi }) { const db = this._u(), u = this._ub(db, p_token), m = ((db.ogrendi ||= {})[u.id] ||= {}); if (p_ogrendi) m[p_soru] = new Date().toISOString(); else delete m[p_soru]; this._uy(db); },
  /* Pasaparola oyna: onaylı tesbih sorularından her harfe en çok 5 rastgele aday; cevaplar: yazım denetiminde karışmasın diye bütün cevaplar */
  tesbih_bireysel() { return localStorage.getItem('yarisma-bireysel') === '1'; },
  tesbih_bireysel_ayarla({ p_acik }) { localStorage.setItem('yarisma-bireysel', p_acik ? '1' : '0'); return !!p_acik; },
  uye_tesbih({ p_token }) { this._ub(this._u(), p_token); if (!this.tesbih_bireysel()) throw new Error('Pasaparola şu an kapalı'); const b = this._b(), kn = new Set(b.konular.filter((k) => Tesbih.mu(k.ad) && !k.beklet).map((k) => k.id)), l = b.sorular.filter((q) => kn.has(q.konu_id) && q.durum !== 'taslak' && !q.beklet), g = {}, ky = Object.fromEntries((b.kaynaklar || []).map((k) => [k.id, k.baslik]));
    l.map((q) => [Math.random(), q]).sort((a, z) => a[0] - z[0]).forEach(([, q]) => { const x = (g[Tesbih.harf(q.dogru)] ||= []); if (x.length < 5) x.push({ id: q.id, konu: q.konu_id, metin: q.metin, dogru: q.dogru, aciklama: q.aciklama || '', kaynak: ky[q.kaynak_id] || null, yer: q.kaynak_yeri || '' }); });
    return { sorular: Object.values(g).flat(), cevaplar: [...new Set(l.map((q) => q.dogru))] }; },
  uye_cikis({ p_token }) { const d = this._u(); delete d.oturum[p_token]; this._uy(d); },
  uye_gecmis({ p_token }) { const u = this._ub(this._u(), p_token); return { uye: this._uj(u, null), yarismalar: this._gec(u) }; },
  uye_yarismalari({ p_id }) { const u = this._u().uyeler.find((x) => x.id === p_id); if (!u) throw new Error('Kullanıcı bulunamadı'); return this._gec(u); },
  /* Geçmiş yarışmalardan silme: sonuçları ve cevapları da gider */
  yarisma_sil({ p_id }) { const d = this._o(); if (!d.yar.some((y) => y.id === p_id)) throw new Error('Yarışma bulunamadı, sayfayı yenile'); ['son', 'cev'].forEach((k) => (d[k] = d[k].filter((x) => x.yarisma_id !== p_id))); d.yar = d.yar.filter((y) => y.id !== p_id); this._y(d); },
  /* Aynı kişinin farklı isimlerle kalmış kayıtlarını birleştirme (Supabase'de kayit_listesi, kayit_birlestir, kayit_ayir) */
  kayit_listesi() {
    const u = this._u(), d = this._o(), no = Object.fromEntries(u.uyeler.map((x) => [x.kod, x.id])), ad = (id) => u.uyeler.find((x) => x.id === id) || {};
    return { uyeler: u.uyeler.filter((x) => !x.birlesti).map((x) => ({ id: x.id, ad: x.ad, kadi: x.kadi, av: x.av, olusma: x.olusma, son_giris: x.son_giris || null, birlesen: u.uyeler.filter((b) => b.birlesti === x.id).map((b) => b.kadi) })),
      sonuclar: this._kisiSonuc().filter((x) => !x.ogrenci_id).map((x) => ({ idler: x.idler, y: x.yarisma_id, uye: no[x.uye] || null, ad: x.rumuz, puan: x.puan, dogru: x.dogru, tarih: (d.yar.find((y) => y.id === x.yarisma_id) || {}).tarih })),
      birlesmeler: (d.birlesme || []).slice().reverse().map((b) => ({ id: b.id, zaman: b.zaman, kaynak_uye: b.kaynak_uye, kaynak_ad: b.kaynak_ad, kaynak_kadi: ad(b.kaynak_uye).kadi || null, hedef_uye: b.hedef_uye, hedef_ad: ad(b.hedef_uye).ad || b.hedef_ad, n: b.satirlar.length })) }; },
  kayit_birlestir({ p }) {
    const u = this._u(), d = this._o(), ok = this._ok(), bul = (id) => u.uyeler.find((x) => x.id === id && !x.birlesti), h = p.hedef_uye ? bul(p.hedef_uye) : null, ha = h ? h.ad : String(p.hedef_ad || '').trim(), yenile = () => new Error('Kayıt bulunamadı, listeyi yenile');
    if (p.hedef_uye && !h) throw yenile(); if (!ha) throw new Error('Hangi isimde kalacağını seç'); if (!(p.kaynaklar || []).length) throw new Error('Birleştirilecek isim seçilmedi');
    d.birlesme ||= [];
    p.kaynaklar.forEach((k) => { let s, l; const id = (x) => x.yarisma_id + '|' + x.rumuz;
      if (k.uye) { s = bul(k.uye); if (!h) throw new Error('Hesabı olan kayıt, hesapsız bir isme eklenemez'); if (s === h) throw new Error('Kayıt kendisiyle birleştirilemez'); if (!s) throw yenile(); if (this._yy().yard[s.id]) throw new Error(s.ad + ' yardımcı olarak kayıtlı, onu kalacak isim olarak seç'); l = d.son.filter((x) => x.uye === s.kod); }
      else { l = d.son.filter((x) => (k.idler || []).includes(id(x)) && !x.ogrenci_id && !u.uyeler.some((v) => v.kod === x.uye)); if (!l.length) throw yenile(); }
      d.birlesme.push({ id: Math.max(0, ...d.birlesme.map((b) => b.id)) + 1, zaman: new Date().toISOString(), kaynak_uye: s ? s.id : null, kaynak_ad: s ? s.ad : k.ad, hedef_uye: h ? h.id : null, hedef_ad: ha, satirlar: l.map((x) => ({ id: id(x), uye: x.uye || '', kisi: x.kisi || '' })) });
      l.forEach((x) => { if (h) { x.uye = h.kod; d.cev.forEach((c) => { if (id(c) === id(x)) c.uye = h.kod; }); } else x.kisi = ha; });
      if (!s) return; u.uyeler.forEach((x) => { if (x === s || x.birlesti === s.id) x.birlesti = h.id; }); delete s.sifre_talep;
      const a = (ok[h.id] ||= {}), og = ((u.ogrendi ||= {})[h.id] ||= {}); Object.entries(ok[s.id] || {}).forEach(([n, x]) => { a[n] = a[n] && window.Kitaplarim ? { ...Kitaplarim.birlestir(a[n], x), zaman: a[n].zaman > x.zaman ? a[n].zaman : x.zaman } : x; });
      Object.entries(u.ogrendi[s.id] || {}).forEach(([n, x]) => { if (!og[n] || og[n] < x) og[n] = x; });
      const nt = (u.ogrNot ||= {}), z = nt[s.id]; if (z) nt[h.id] = nt[h.id] ? { metin: (nt[h.id].metin + '\n\n' + z.metin).slice(0, 5000), zaman: z.zaman > nt[h.id].zaman ? z.zaman : nt[h.id].zaman } : z; });
    this._uy(u); this._y(d); try { localStorage.setItem('yarisma-okuma', JSON.stringify(ok)); } catch (e) {} },
  kayit_ayir({ p_id }) {
    const u = this._u(), d = this._o(), l = d.birlesme || [], b = l.find((x) => x.id === p_id); if (!b) throw new Error('Birleştirme bulunamadı, listeyi yenile');
    const o = l.filter((x) => x.id > b.id && ((b.hedef_uye && x.kaynak_uye === b.hedef_uye) || x.satirlar.some((v) => b.satirlar.some((w) => w.id === v.id)))).pop(); if (o) throw new Error(`Önce daha sonra yapılan "${o.kaynak_ad}, ${o.hedef_ad}" birleştirmesini geri al`);
    b.satirlar.forEach((v) => { d.son.concat(d.cev).forEach((x) => { if (x.yarisma_id + '|' + x.rumuz !== v.id) return; x.uye = v.uye; if ('puan' in x) { if (v.kisi) x.kisi = v.kisi; else delete x.kisi; } }); });
    if (b.kaynak_uye) { const cocuk = l.filter((x) => x.hedef_uye === b.kaynak_uye && x.id < b.id).map((x) => x.kaynak_uye); u.uyeler.forEach((x) => { if (x.id === b.kaynak_uye) delete x.birlesti; else if (x.birlesti === b.hedef_uye && cocuk.includes(x.id)) x.birlesti = b.kaynak_uye; }); }
    d.birlesme = l.filter((x) => x !== b); this._uy(u); this._y(d); },
  _ders() { const d = this._u(); return d.dersler || []; },
  _dersYaz(l) { const d = this._u(); d.dersler = l; this._uy(d); },
  ders_listele() { return this._ders(); },
  ders_kaydet({ p }) { const l = this._ders(), b = String(p.baslik || '').trim(); if (!b) throw new Error('Ders başlığı boş olamaz'); const y = { id: p.id || Math.max(0, ...l.map((x) => x.id)) + 1, baslik: b, metin: p.metin || '', gorunur: p.gorunur !== false }, i = l.findIndex((x) => x.id === y.id); if (i < 0) l.push(y); else l[i] = y; this._dersYaz(l); return y.id; },
  ders_sil({ p_id }) { this._dersYaz(this._ders().filter((x) => x.id !== p_id)); },
  ders_sirala({ p_idler }) { this._dersYaz(this._ders().sort((a, b) => p_idler.indexOf(a.id) - p_idler.indexOf(b.id))); },
  uye_dersler({ p_token }) { this._ub(this._u(), p_token); return this._ders().filter((x) => x.gorunur).map(({ id, baslik, metin }) => ({ id, baslik, metin })); },
  ogretmen_notu({ p_id }) { return (this._u().ogrNot || {})[p_id] || { metin: '', zaman: null }; },
  ogretmen_notu_kaydet({ p_id, p_metin }) { const d = this._u(), n = (d.ogrNot ||= {}); if (String(p_metin || '').trim()) n[p_id] = { metin: p_metin, zaman: new Date().toISOString() }; else delete n[p_id]; this._uy(d); return this.ogretmen_notu({ p_id }); },
  _gec(u) {
    const d = this._o(), sorular = (this._b().sorular || []);
    const tek = (l) => { const m = new Map(), g = (c) => (c.dogru_mu ? 2 : c.cevap_verdi ? 1 : 0); l.forEach((c) => { const e = m.get(c.soru_no); if (!e || g(c) > g(e)) m.set(c.soru_no, c); }); return [...m.values()]; }; // aynı yarışmaya iki isimle girdiyse soru bir kez
    return this._kisiSonuc().filter((x) => x.uye === u.kod).map((x) => { const y = d.yar.find((v) => v.id === x.yarisma_id) || {};
      return { id: y.id, tarih: y.tarih, konular: y.konular || [], soru_sayisi: y.soru_sayisi, puan: x.puan, dogru: x.dogru, cevaplanan: x.cevaplanan, sira: x.sira, rozetler: x.rozetler || [],
        katilimci: d.son.filter((z) => z.yarisma_id === x.yarisma_id).length,
        cevaplar: tek(d.cev.filter((c) => c.yarisma_id === x.yarisma_id && c.uye === u.kod)).sort((a, b) => a.soru_no - b.soru_no).map((c) => { const q = sorular.find((s) => s.metin === c.soru) || {};
          return { no: c.soru_no, konu: c.konu, soru: c.soru, dogru_mu: c.dogru_mu, cevap_verdi: c.cevap_verdi, dogru_cevap: q.dogru || null, aciklama: q.aciklama || null }; }) }; })
      .sort((a, b) => String(b.tarih).localeCompare(String(a.tarih))); },
});
const Veri = {
  async rpc(fn, args) {
    if (YEREL) return YerelDB[fn](args);
    const { data, error } = await sbIstemci().rpc(fn, args);
    if (error) throw new Error(error.message);
    return data;
  },
};

/* Ses kilidi: her dokunuşta ses kapalıysa açılır */
['pointerdown', 'touchend', 'keydown'].forEach((t) => addEventListener(t, () => { if (!Ses.ctx || Ses.ctx.state !== 'running') Ses.kilitAc(); }, { capture: true, passive: true }));
