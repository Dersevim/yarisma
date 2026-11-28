/* Ortak: mesaj kanalı, renkler, ses, konfeti. Sunucu ve katılımcı sayfaları kullanır. */
const SB_URL = 'https://qgrjokujuckklcyksddm.supabase.co';
const SB_KEY = 'sb_publishable_UoaIDc7q7bICqzLvEk9deg_FxqGVH0F';
const YEREL = new URLSearchParams(location.search).has('yerel'); // test: aynı tarayıcıda sekmeler arası

/* Şık renkleri ve simgeleri */
const SIK = [
  { r: '#E42E16', s: '★' },
  { r: '#2C5AA0', s: '♥' },
  { r: '#CA8E0B', s: '●' },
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
  const sb = supabase.createClient(SB_URL, SB_KEY, { realtime: { params: { eventsPerSecond: 40 } } });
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
  ac: true, ctx: null,
  _c() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  ton(f, sure = 0.15, tip = 'sine', vol = 0.18, gecikme = 0) {
    if (!this.ac) return;
    try {
      const c = this._c(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + gecikme;
      o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + sure);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + sure + 0.02);
    } catch (e) {}
  },
  tik() { this.ton(880, 0.06, 'square', 0.06); },
  basla() { [523, 659, 784].forEach((f, i) => this.ton(f, 0.18, 'triangle', 0.2, i * 0.1)); },
  dogru() { [659, 784, 1047].forEach((f, i) => this.ton(f, 0.22, 'triangle', 0.22, i * 0.09)); },
  yanlis() { [330, 247].forEach((f, i) => this.ton(f, 0.28, 'sawtooth', 0.12, i * 0.16)); },
  gong() { this.ton(196, 0.9, 'sine', 0.3); this.ton(392, 0.6, 'sine', 0.12); },
  giris() { this.ton(1200, 0.08, 'sine', 0.12); this.ton(1600, 0.1, 'sine', 0.1, 0.07); },
  davul(sure) { // podyum öncesi davul
    if (!this.ac) return;
    try {
      const c = this._c(), t0 = c.currentTime, buf = c.createBuffer(1, c.sampleRate * 0.08, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length / 4));
      let t = 0, ara = 0.18;
      while (t < sure) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; g.gain.value = 0.25 + 0.35 * (t / sure); s.connect(g); g.connect(c.destination); s.start(t0 + t); t += ara; ara = Math.max(0.05, ara * 0.965); }
    } catch (e) {}
  },
  fanfar() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.ton(f, 0.25, 'triangle', 0.22, i * 0.14)); },
};

/* Konfeti */
function konfeti(n = 120) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AVATAR = ['🐱', '🐶', '🦊', '🐼', '🐸', '🦁', '🐯', '🐨', '🐵', '🐰', '🦄', '🐧', '🐢', '🐙', '🦉', '🐝'];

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
    d.innerHTML = `<div style="background:#fff;color:#12302F;border-radius:22px;padding:24px;max-width:420px;width:100%;font:700 18px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)"><p style="margin:0 0 18px">${esc(metin)}</p><div style="display:flex;gap:10px;justify-content:flex-end"><button data-v="0" style="font:800 16px Nunito,system-ui;border:0;border-radius:12px;padding:11px 16px;background:#E6F1F2;color:#12302F;cursor:pointer">Vazgeç</button><button data-v="1" style="font:800 16px Nunito,system-ui;border:0;border-radius:12px;padding:11px 18px;background:#0E6B75;color:#fff;cursor:pointer">${esc(evet)}</button></div></div>`;
    d.onclick = (e) => { const b = e.target.closest('button'); if (!b && e.target !== d) return; d.remove(); coz(!!b && b.dataset.v === '1'); };
    document.body.appendChild(d); d.querySelector('[data-v="1"]').focus();
  });
}
