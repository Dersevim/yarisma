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
/* doğru cevapta ortadan patlayan konfeti: önce dışa saçılır, sonra yerçekimiyle düşer */
function konfetiPatlat(n = 110, x = innerWidth / 2, y = innerHeight * 0.38) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

/* uzunluğu koruyan arama biçimi: Türkçe küçük harf, şapkasız (nemâz = nemaz) */
const harfDuz = (t) => String(t || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr').replace(/[âàá]/g, 'a').replace(/[îìí]/g, 'i').replace(/[ûùú]/g, 'u');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AVATAR = ['🐱', '🐶', '🦊', '🐼', '🦁', '🐯', '🐰', '🐧', '💎', '🐝', '🌸', '🌷', '🌻', '🌹', '🌼', '🌺'];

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
    const d = this._o(), id = d.yar.length + 1, tarih = new Date().toISOString();
    d.yar.push({ id, tarih, kod: veri.kod, sinif: veri.sinif, konular: veri.konular, soru_sayisi: veri.soru_sayisi });
    veri.sonuclar.forEach((x) => d.son.push({ ...x, yarisma_id: id }));
    veri.cevaplar.forEach((x) => d.cev.push({ ...x, yarisma_id: id, tarih }));
    this._y(d); return id;
  },
  lider_tablosu() {
    const d = this._o();
    return d.son.map((x) => { const y = d.yar.find((v) => v.id === x.yarisma_id) || {}, g = d.ogr.find((o) => String(o.id) === String(x.ogrenci_id));
      return { ogrenci_id: x.ogrenci_id || null, uye_id: x.uye || null, ad: g ? g.ad : x.rumuz, rumuz: x.rumuz, puan: x.puan, dogru: x.dogru, cevaplanan: x.cevaplanan, sira: x.sira, rozetler: x.rozetler || [], tarih: y.tarih, soru_sayisi: y.soru_sayisi, katilimci: d.son.filter((z) => z.yarisma_id === x.yarisma_id).length }; });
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
    const konular = Object.entries(grup(d.cev.filter((c) => c.konu), (c) => c.konu)).map(([konu, l]) => ({ konu, kez: l.length, oran: oran(l) })).sort((a, b) => a.oran - b.oran);
    const sorular = Object.values(grup(d.cev, (c) => c.soru + '|' + c.konu)).map((l) => ({ soru: l[0].soru, konu: l[0].konu, kez: l.length, bilen: l.filter((c) => c.dogru_mu).length, oran: oran(l), son_tarih: l[l.length - 1].tarih })).sort((a, b) => a.oran - b.oran || b.kez - a.kez);
    return { ogrenciler, yarismalar, konular, sorular };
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
  _ub(d, t) { const o = d.oturum[t]; const u = o && o.bitis > Date.now() && d.uyeler.find((x) => x.id === o.id); if (!u) throw new Error('Oturum süresi doldu, tekrar giriş yap'); return u; },
  uye_kayit({ p_kadi, p_sifre, p_ad, p_av, p_hatirla }) {
    const d = this._u(), k = String(p_kadi || '').trim().toLocaleLowerCase('tr'), a = String(p_ad || '').trim().replace(/\s+/g, ' ');
    if (!/^[a-z0-9çğıöşü._]{3,20}$/.test(k)) throw new Error('Kullanıcı adı 3-20 harf olmalı (harf, rakam, nokta)');
    if (String(p_sifre || '').length < 4) throw new Error('Şifre en az 4 karakter olmalı');
    if (a.length < 2 || a.length > 16) throw new Error('İsmin 2-16 harf olmalı');
    if (d.uyeler.some((u) => u.kadi === k)) throw new Error('Bu kullanıcı adı alınmış, başka bir tane dene');
    const u = { id: d.uyeler.length + 1, kadi: k, ad: a, av: p_av || '🐱', sifre: p_sifre, kod: (crypto.randomUUID ? crypto.randomUUID() : '00000000-0000-4000-8000-' + String(Date.now()).padStart(12, '0').slice(-12)), olusma: new Date().toISOString() };
    d.uyeler.push(u); return this._uj(u, this._ua(d, u, p_hatirla)); },
  uye_giris({ p_kadi, p_sifre, p_hatirla }) {
    const d = this._u(), u = d.uyeler.find((x) => x.kadi === String(p_kadi || '').trim().toLocaleLowerCase('tr'));
    if (!u || u.sifre !== p_sifre) throw new Error('Kullanıcı adı ya da şifre yanlış');
    return this._uj(u, this._ua(d, u, p_hatirla)); },
  uye_ben({ p_token }) { return this._uj(this._ub(this._u(), p_token), p_token); },
  uye_guncelle({ p_token, p_ad, p_av }) { const d = this._u(), u = this._ub(d, p_token), a = String(p_ad || '').trim().replace(/\s+/g, ' ');
    if (a.length < 2 || a.length > 16) throw new Error('İsmin 2-16 harf olmalı'); u.ad = a; if (p_av) u.av = p_av; this._uy(d); return this._uj(u, p_token); },
  uye_cikis({ p_token }) { const d = this._u(); delete d.oturum[p_token]; this._uy(d); },
  uye_gecmis({ p_token }) {
    const u = this._ub(this._u(), p_token), d = this._o(), sorular = (this._b().sorular || []);
    const yarismalar = d.son.filter((x) => x.uye === u.kod).map((x) => { const y = d.yar.find((v) => v.id === x.yarisma_id) || {};
      return { id: y.id, tarih: y.tarih, konular: y.konular || [], soru_sayisi: y.soru_sayisi, puan: x.puan, dogru: x.dogru, cevaplanan: x.cevaplanan, sira: x.sira, rozetler: x.rozetler || [],
        katilimci: d.son.filter((z) => z.yarisma_id === x.yarisma_id).length,
        cevaplar: d.cev.filter((c) => c.yarisma_id === x.yarisma_id && c.uye === u.kod).sort((a, b) => a.soru_no - b.soru_no).map((c) => { const q = sorular.find((s) => s.metin === c.soru) || {};
          return { no: c.soru_no, konu: c.konu, soru: c.soru, dogru_mu: c.dogru_mu, cevap_verdi: c.cevap_verdi, dogru_cevap: q.dogru || null, aciklama: q.aciklama || null }; }) }; })
      .sort((a, b) => String(b.tarih).localeCompare(String(a.tarih)));
    return { uye: this._uj(u, null), yarismalar }; },
});
const Veri = {
  async rpc(fn, args) {
    if (YEREL) return YerelDB[fn](args);
    const { data, error } = await sbIstemci().rpc(fn, args);
    if (error) throw new Error(error.message);
    return data;
  },
};
