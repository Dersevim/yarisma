/* Kitaplarım: yöneticinin öğrencilere açtığı kitaplar. Metin arşivden (Supabase kaynak) olduğu gibi gelir, hiçbir yeri değiştirilmez;
   yalnız kitabın kendi "İçindekiler" listesine göre bölümlere ayrılarak gösterilir. Okunan bölümler, kalınan yer ve notlar cihazda ve yarışmacının hesabında tutulur.
   Basılı kitabın sayfa numaraları sayfalar.js'ten gelir; metne yazılmaz. Okuma ekranında her basılı sayfa bir yapraktır; sayfa bilgisi olmayan kitapta her bölüm bir yapraktır. */
window.Kitaplarim = (function () {
const CSS = `
/* Kitaplık: oymalı ahşap dolap. --sut yivli direk, --yan sağ dış yüz, --duv içeride görünen sol duvar, --thk raf kalınlığı */
.G .kRaf{--sut:36px;--yan:14px;--duv:20px;--thk:17px;--yv:6px;--ah:#A05540;position:relative;isolation:isolate;box-sizing:border-box;margin:8px 0 26px;padding:0 calc(var(--sut) + var(--yan)) 0 var(--sut);container-type:inline-size}
.G .kRaf.dar{--sut:17px;--yan:6px;--duv:9px;--thk:13px;--yv:3px;margin-inline:-10px}
.G .kart:has(.kRaf){background:rgba(250,236,208,.93)}
.G .kDol{position:absolute;z-index:-1;inset:20px 0 14px}.G .kDol>*{position:absolute;top:0;bottom:0}
.G .kDol .ic{left:var(--sut);right:calc(var(--sut) + var(--yan));background:linear-gradient(90deg,#4A2018,#6B3225 calc(var(--duv) - 1px),#3E1A12 var(--duv),rgba(62,26,18,0) calc(var(--duv) + 26px)),linear-gradient(270deg,rgba(50,18,10,.6),rgba(50,18,10,0) 30px),#874537;box-shadow:inset 0 0 0 1px #3E1A12}
.G .kDol .dir{width:var(--sut);background:linear-gradient(90deg,#C27A63 0 1px,rgba(255,255,255,0) 2px calc(100% - 3px),#5E2A1E calc(100% - 1px)),repeating-linear-gradient(90deg,#6E3426 0 1px,#7F3E2E calc(var(--yv)*.45),#B96E57 calc(var(--yv)*.85),#C88570 var(--yv),#A05540 calc(var(--yv) + 1px) calc(var(--yv)*1.5)) calc(var(--yv)*.8) 0/calc(100% - var(--yv)*1.6) 100% no-repeat,var(--ah)}
.G .kDol .sol{left:0}.G .kDol .sag{right:var(--yan)}
.G .kDol .yn{right:0;width:var(--yan);background:linear-gradient(90deg,#5A281C,#7A3B2B 30%,#66301F)}
.G .kDol .yer{top:auto;bottom:-34px;left:3%;right:-2%;height:44px;border-radius:50%;background:radial-gradient(closest-side,rgba(60,30,18,.42),rgba(60,30,18,0));z-index:-1}
.G .kTac,.G .kTab{position:relative;z-index:2;pointer-events:none;margin:0 calc(-1*var(--sut) - var(--yan)) 0 calc(-1*var(--sut));filter:drop-shadow(0 7px 6px rgba(40,14,6,.42))}
.G .kTac i,.G .kTab i,.G .kSira::after,.G .kAc::after{display:block;clip-path:polygon(0 0,calc(100% - var(--yan)) 0,100% 2px,100% calc(100% - 2px),calc(100% - var(--yan)) 100%,0 100%);background:linear-gradient(90deg,rgba(0,0,0,0) calc(100% - var(--yan)),#3A140B calc(100% - var(--yan)),rgba(50,18,8,.42) calc(100% - var(--yan) + 2px)),linear-gradient(#DDA18C 0 1px,#BC735C 2px,#A85C46 45%,#8C4735 88%,#5E2A1D)}
.G .kTac i:nth-child(1){height:22px;margin:0 -9px;border-radius:3px 3px 0 0}.G .kTac i:nth-child(2){height:7px;margin:0 -5px;filter:brightness(.86)}.G .kTac i:nth-child(3){height:6px;margin:0 -2px;filter:brightness(.95)}
.G .kRaf.dar .kTac i:nth-child(1){height:15px;margin:0 -5px}.G .kRaf.dar .kTac i:nth-child(2){height:5px;margin:0 -3px}.G .kRaf.dar .kTac i:nth-child(3){height:4px;margin:0 -1px}
.G .kKem{position:relative;z-index:2;height:0;pointer-events:none}.G .kKem::before{content:"";position:absolute;inset:0 0 auto;height:var(--km,46px);filter:drop-shadow(0 3px 4px rgba(30,8,2,.6));--e:rgba(94,42,29,0) calc(100% - 3px),#6E3426 calc(100% - 1.6px),#A05540 calc(100% + .5px);background:linear-gradient(#8C4735,#A05540) 0 0/100% 9px no-repeat,radial-gradient(ellipse 72px calc(var(--km,46px) - 9px) at 100% 100%,var(--e)) 0 9px/72px calc(100% - 9px) no-repeat,radial-gradient(ellipse 72px calc(var(--km,46px) - 9px) at 0 100%,var(--e)) 100% 9px/72px calc(100% - 9px) no-repeat}
.G .kRaf.dar .kKem{--km:26px}
.G .kTab{margin-top:-1px}.G .kTab i:nth-child(1){height:8px;margin:0 -4px}.G .kTab i:nth-child(2){height:26px;margin:0 -9px;border-radius:0 0 2px 2px}
.G .kTab::before,.G .kTab::after{content:"";position:absolute;z-index:1;bottom:-3px;height:33px;width:calc(var(--sut) + 12px);left:-12px;border-radius:2px;background:linear-gradient(90deg,#CD8A74 0 1px,rgba(255,255,255,0) 2px calc(100% - 2px),#4E2015),linear-gradient(#DDA18C 0 1px,#BC735C 2px 7px,#7E3E2D 8px,#A85C46 10px,#8C4735 90%,#5E2A1D)}
.G .kTab::after{left:auto;right:calc(var(--yan) - 6px)}.G .kRaf.dar .kTab i:nth-child(1){height:6px;margin:0 -2px}.G .kRaf.dar .kTab i:nth-child(2){height:18px;margin:0 -5px}.G .kRaf.dar .kTab::before,.G .kRaf.dar .kTab::after{height:24px;width:calc(var(--sut) + 7px);left:-7px}.G .kRaf.dar .kTab::after{left:auto;right:calc(var(--yan) - 3px)}
.G .kSira{position:relative;display:flex;align-items:flex-end;gap:var(--ar,12px);padding:26px 12px 7px calc(var(--duv) + 4px);margin-bottom:var(--thk);background:linear-gradient(rgba(36,10,4,.62),rgba(36,10,4,.2) 22px,rgba(36,10,4,0) 58px)}
.G .kKem+.kSira{padding-top:52px}.G .kRaf.dar .kSira{padding:17px 8px 5px calc(var(--duv) + 2px)}.G .kRaf.dar .kKem+.kSira{padding-top:31px}
.G .kSira::before,.G .kAc::before{content:"";position:absolute;left:0;right:0;bottom:0;height:18px;clip-path:polygon(0 100%,var(--duv) 0,100% 0,100% 100%);background:linear-gradient(#7A3D2D,#B87059)}
.G .kRaf.dar .kSira::before,.G .kRaf.dar .kAc::before{height:12px}
.G .kSira::after,.G .kAc::after{content:"";position:absolute;z-index:1;left:calc(-1*var(--sut) - 4px);right:calc(-1*var(--sut) - var(--yan) - 4px);top:100%;height:var(--thk);background:linear-gradient(90deg,rgba(0,0,0,0) calc(100% - var(--yan)),#3A140B calc(100% - var(--yan)),rgba(50,18,8,.42) calc(100% - var(--yan) + 2px)),linear-gradient(#E3AC98 0 1px,#C07860 2px,#AD614B 48%,#5E2A1D 52%,#B06650 58%,#954E3B 82%,#4E2015)}
.G .kKit{position:relative;flex:none;width:calc((100% - (var(--n) - 1)*var(--ar,12px))/var(--n));aspect-ratio:5/7;box-sizing:border-box;border:0;padding:0;background:none;cursor:pointer;transition:transform .2s}
.G .kKit:hover{transform:translateY(-6px)}.G .kKit:focus-visible{outline:3px solid #F4C24E;outline-offset:3px;border-radius:6px}
.G .kKit.yok{visibility:hidden}
.G .kKap{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;border-radius:3px 9px 9px 3px;background:linear-gradient(90deg,rgba(0,0,0,.34),rgba(0,0,0,.1) 7%,rgba(255,255,255,.2) 9%,rgba(255,255,255,0) 14%),var(--kr);box-shadow:inset -1px 0 0 rgba(255,255,255,.2),1px 0 0 #F3EAD2,2px 1px 0 #D9CBA6,3px 1px 0 #F3EAD2,4px 2px 0 #B5A47C,7px 5px 9px rgba(20,4,0,.55);color:var(--bz);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7%;padding:8% 7% 20% 14%;text-align:center;font:800 var(--ky,16px)/1.18 var(--disp);overflow-wrap:break-word}
.G .kKap img{width:46%;height:auto;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,.3)}@media(max-width:374px){.G .kKap{font-size:11px;gap:4%;padding:6% 5% 20% 12%}.G .kKap img{width:38%}}
.G .kKap em{position:absolute;left:14%;right:7%;bottom:6%;font:800 12px/1 var(--body);text-align:right}
.G .kKap em i{display:block;height:5px;margin-top:4px;border-radius:9px;background:rgba(0,0,0,.35);overflow:hidden}.G .kKap em u{display:block;height:100%;background:#8FE3B4}
.G .kUc{position:absolute;z-index:6;transform-origin:0 0;pointer-events:none}
.G .kAc{position:relative;margin-bottom:var(--thk);padding:26px 0 9px;scroll-margin:24px;background:linear-gradient(rgba(36,10,4,.62),rgba(36,10,4,.2) 22px,rgba(36,10,4,0) 58px)}
.G .kAci{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;width:min(500px,100%);margin:0 auto;perspective:1500px;filter:drop-shadow(0 12px 12px rgba(20,4,0,.5))}.G .kRaf.dar .kAci{width:calc(100% + 2*var(--sut) + var(--yan) - 4px);margin-left:calc(2px - var(--sut))}
.G .kAci>*{grid-row:1;box-sizing:border-box;min-width:0;min-height:320px}
.G .kSl,.G .kSg{border:6px solid var(--kr);background:#FFFBF0;color:#2B2620;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;gap:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.G .kSl{grid-column:1;border-right:0;border-radius:10px 0 0 10px;transform-origin:100% 50%;background:linear-gradient(270deg,rgba(94,66,24,.24),rgba(94,66,24,.07) 16px,rgba(94,66,24,0) 40px),#FFFBF0}
.G .kSg{grid-column:2;border-left:0;border-radius:0 10px 10px 0;background:linear-gradient(90deg,rgba(94,66,24,.24),rgba(94,66,24,.07) 16px,rgba(94,66,24,0) 40px),#FFFBF0}
.G .kKpk{grid-column:2;transform-origin:0 50%;backface-visibility:hidden;-webkit-backface-visibility:hidden;visibility:hidden;pointer-events:none}
.G .kSl h3{font:800 clamp(18px,5vw,24px)/1.15 var(--disp);margin:0;text-wrap:balance;overflow-wrap:break-word}
.G .kSl small,.G .kIl{display:block;font-weight:800;font-size:14px;color:var(--muted)}.G .kSl small{color:#6B5E44}
.G .kSl .kCb{display:block;height:10px;border-radius:99px;background:#E9DFC8;overflow:hidden;margin:4px 0 0}.G .kSl .kCb u{display:block;height:100%;background:#22A06B;border-radius:99px}
.G .kSl .kKoy{align-self:flex-start;margin-top:8px;border:0;background:none;padding:8px 0;min-height:40px;font:800 14.5px var(--body);color:var(--bg1);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.G .kSg .yBtn{width:100%;margin:0;padding:11px 8px;min-height:48px;font-size:16px;line-height:1.2}
@media (max-width:520px){.G .kAci>*{min-height:216px}.G .kSl,.G .kSg{padding:12px 9px;border-width:5px}.G .kSl{border-right:0}.G .kSg{border-left:0}.G .kSg .yBtn{font-size:15px;padding:10px 5px}}
.G .yBtn.not{background:var(--bz);color:var(--bg1);box-shadow:inset 0 0 0 3px var(--bg1)}
.G .yBtn.sari{background:#F4C24E;color:#3A2A00}
.G .kUst i{display:block;height:10px;border-radius:99px;background:#E6F1F2;overflow:hidden;margin:8px 0 0}
.G .kUst i u{display:block;height:100%;background:#22A06B;border-radius:99px}
.G .kCb u{transform-origin:0 50%;animation:kDol 1.4s .25s cubic-bezier(.2,.7,.2,1) both}
@keyframes kDol{from{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.G .kCb u{animation:none}}
.G .kOz{display:block;width:100%;margin:0 0 12px;padding:13px 16px;border:3px solid #D4E7E8;border-radius:18px;background:var(--bz);color:var(--ink);text-align:left;cursor:pointer}
.G .gir.kDv{font-size:19px;line-height:1.2;margin:4px 0 14px}
.G .kOz.fi{box-sizing:border-box;cursor:default;margin:0 0 8px}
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
.G .kAr{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--bz);padding:8px 0;border-bottom:2px solid #E6F1F2;margin-bottom:10px}
.G .kAr div{display:flex;align-items:center;gap:8px}
.G .kAr .kIl{white-space:nowrap}
.G .kAr button.yz{border:2px solid #CFE3E4;background:var(--bz);border-radius:12px;min-width:44px;min-height:40px;font:800 16px var(--body);color:var(--ink);cursor:pointer}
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
.G .kOk{position:fixed;top:50%;z-index:20;width:48px;height:48px;margin-top:-24px;padding:0;display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:var(--bg1);color:var(--bz);cursor:pointer;box-shadow:0 4px 12px rgba(10,40,44,.3)}
.G .kOk svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.G .kOk.sol{left:calc(50% - 376px)}
.G .kOk.sag{right:calc(50% - 380px)}
.G .kOk:hover{filter:brightness(1.15)}
.G .kOk:focus-visible{outline:3px solid #F4C24E;outline-offset:2px}
@media (max-width:790px){.G .kOk{width:30px;height:76px;margin-top:-38px}.G .kOk svg{width:18px;height:18px}.G .kOk.sol{left:0;border-left:0;border-radius:0 14px 14px 0}.G .kOk.sag{right:0;border-right:0;border-radius:14px 0 0 14px}}
.G .kAl{display:grid;grid-template-columns:auto 1fr;gap:10px;margin-top:16px}
.G .kAl .gir{font-size:19px;padding:12px 16px}
.G .kAra{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;min-height:52px;margin:0 0 12px;padding:0 8px 0 14px;border:3px solid #D4E7E8;border-radius:16px;background:var(--bz);color:var(--ink);cursor:text}
.G .kAra:focus-within{border-color:var(--bg1)}
.G .kAra svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--bg1);stroke-width:2.6;stroke-linecap:round}
.G .kAra input{flex:1;min-width:0;border:0;outline:0;background:none;padding:10px 0;font:700 17px var(--body);color:var(--ink)}
.G .kAra input::-webkit-search-cancel-button{display:none}
.G .kAra button{flex:none;border:0;border-radius:10px;background:#E6F1F2;color:var(--ink);width:40px;height:40px;font:800 15px var(--body);cursor:pointer}
.G .kAra [hidden],.G .kFi [hidden],.G #kGvd[hidden]{display:none}
.G .kSo{font-weight:800;font-size:15px;color:var(--muted);margin:14px 0 6px}
.G .kSb{margin:14px 0 0}.G .kSb h3{font:800 20px/1.2 var(--disp);margin:0 0 4px;display:flex;justify-content:space-between;align-items:baseline;gap:10px}.G .kSb h3 small{flex:none;font:800 14px var(--body);color:var(--muted)}
.G .kSb .kSy{display:block;width:100%;box-sizing:border-box;border:0;border-top:1px solid #E3EEEF;background:none;padding:11px 2px;text-align:left;font:600 16px/1.5 var(--body);color:var(--ink);cursor:pointer;overflow-wrap:anywhere}
.G .kSb .kSy:hover,.G .kSb .kSy:focus-visible{background:#F3F9F9}
.G .kSb .kSy small{display:block;font-weight:800;font-size:14px;color:var(--bg1)}
.G .kSb mark,.G .kOku .bul{background:#FFE27A;color:inherit;border-radius:3px}
.G .kSb .kDh{margin-top:4px}`;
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
    if (/^\S+ bölüm$/i.test(x.t) && !(par.length && x.t === x.t.toLocaleUpperCase('tr'))) { gruplar.push({ ad: x.t, alt: x.alt, bol: [] }); if (par.length) { bolumler.push({ ad: x.alt || x.t, par }); gruplar[gruplar.length - 1].bol.push(bolumler.length - 1); } return; }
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
function yaprakla(kt) {
  const sayfali = kt.bolumler.some((b) => b.sy && b.sy.length), Y = [{ n: null, par: [] }], biten = [];
  kt.bolumler.forEach((b, i) => {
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
  kt.yaprak = Y; kt.biten = biten;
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
function gonderSonra(id) { const u = K && K.uyeOku(); if (!u || K.veri) return; // yöneticinin kaydı yalnız kendi cihazında durur
  bekleyen.set(id, u); clearTimeout(gonT); gonT = setTimeout(gonder, 1500); }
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

/* K.veri: kitapları başka yerden alan ekran (yönetici paneli). K.kutu: sayfa yerine kayan kutu */
const kitaplariAl = async (u) => (K.veri ? K.veri.liste() : (await Promise.all([Veri.rpc('uye_kitaplar', { p_token: u.token }), esle(u)]))[0]);
const kayan = () => (K.kutu && K.kutu()) || document.scrollingElement;
const hataEkran = (e) => (/Oturum/.test(e.message) ? K.oturumBitti(e.message) : K.geri('Kitap açılamadı: ' + e.message));
async function ac(ctx, donen) { // donen: arama sonucundan geri gelindi, yazılan ve sonuçlar yerinde dursun
  K = ctx; aramada = false; if (!donen) araQ = ''; const u = K.uyeOku(); if (!u) return K.geri();
  const no = K.kartAc(`${K.ust()}<div class="bos">⏳ Kitapların yükleniyor...</div>`, true); K.bagla();
  try { liste = (await kitaplariAl(u)) || []; if (no !== K.no()) return; } catch (e) { if (no === K.no()) hataEkran(e); return; }
  K.kartAc(`${K.ust()}${liste.length ? `${araKutusu()}<div class="kRaf"></div><div id="kSonuc" aria-live="polite"></div>` : '<div class="bos bosB"><span>📚</span>Henüz kitap eklenmedi</div>'}`, true);
  K.bagla();
  if (liste.length) rafKur(liste);
  if (liste.length) araBagla(donen);
}
/* Raf: kitaplar kapaklarıyla rafta durur. Basılan kitap raftan aşağı iner, kapağı açılır; sol sayfada ne kadar okunduğu, sağ sayfada düğmeler */
const RENK = ['#0E6B75', '#8F2D20', '#2A4A7F', '#1F6B45', '#6B4423', '#5B3A78'];
let rafL = [], acik = null; // acik: raftan inen kitap {id, el, dugme}
const tireli = (t) => esc(t).replace(/\S*-\S*/g, (w) => (w.length < 10 ? `<span style="white-space:nowrap">${w}</span>` : w)); // kısa tireli kelime (Menakıb-ı) satır sonunda bölünmez
const kapak = (k) => { const o = oran(kd(k.id)); return `<span class="kKap"><img src="${KOK}hakikat.webp" alt=""><span>${tireli(k.baslik)}</span>${o ? `<em>%${o}<i><u style="width:${o}%"></u></i></em>` : ''}</span>`; };
const renk = (k) => RENK[Math.max(0, liste.findIndex((x) => x.id === k.id)) % RENK.length];
const rafEn = (raf) => { raf.classList.toggle('dar', raf.parentElement.clientWidth < 560); const c = getComputedStyle(raf); return raf.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); }; // dolabın iç eni
const rafSutun = (w) => Math.max(3, Math.floor(w / (w < 480 ? 100 : 118)));
function rafKur(l) {
  const raf = K.kq('.kRaf'), n = rafSutun(rafEn(raf)), dar = raf.classList.contains('dar'); rafL = l; acik = null;
  raf.style.setProperty('--n', n); raf.style.setProperty('--ar', dar ? '9px' : '16px'); raf.style.setProperty('--ky', dar ? '12px' : '15px'); raf.dataset.n = n;
  raf.innerHTML = '<div class="kDol" aria-hidden="true"><b class="yer"></b><b class="ic"></b><b class="dir sol"></b><b class="dir sag"></b><b class="yn"></b></div><div class="kTac" aria-hidden="true"><i></i><i></i><i></i></div><div class="kKem" aria-hidden="true"></div>';
  for (let i = 0; i < l.length; i += n) { const s = document.createElement('div'); s.className = 'kSira'; s.innerHTML = l.slice(i, i + n).map((k) => `<button type="button" class="kKit" data-k="${k.id}" style="--kr:${renk(k)}" aria-label="${esc(k.baslik)}, ${okundu(kd(k.id))}" aria-expanded="false">${kapak(k)}</button>`).join(''); raf.append(s); }
  const tb = document.createElement('div'); tb.className = 'kTab'; tb.setAttribute('aria-hidden', 'true'); tb.innerHTML = '<i></i><i></i>'; raf.append(tb);
  raf.onclick = (e) => { const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('kKit')) return raftanAl(b); if (b.classList.contains('kKoy')) return rafaKoy();
    if (b.classList.contains('yBtn')) kitapAc(+b.dataset.k, !!b.dataset.ac, !!b.dataset.not); };
}
addEventListener('resize', () => { const raf = K && K.kq('.kRaf'); if (raf && raf.clientWidth && rafL.length && rafSutun(rafEn(raf)) !== +raf.dataset.n) rafKur(rafL); });
const ucus = (raf, b, hedef) => { // kitabın raftaki yeri ile açılacağı yer arasındaki yol
  const o = raf.getBoundingClientRect(), r = b.getBoundingClientRect(), h = hedef.getBoundingClientRect(), u = document.createElement('div'); u.className = 'kUc'; u.setAttribute('aria-hidden', 'true'); u.style.cssText = `--kr:${b.style.getPropertyValue('--kr')};left:${r.left - o.left}px;top:${r.top - o.top}px;width:${r.width}px;height:${r.height}px`; u.innerHTML = b.innerHTML;
  const git = `translate(${h.left - r.left}px,${h.top - r.top}px) scale(${h.width / r.width},${h.height / r.height})`; raf.append(u);
  return { u, yol: [{ transform: 'none' }, { transform: `translate(0,-16px) scale(1.05)`, offset: 0.22, easing: 'cubic-bezier(.45,.05,.3,1)' }, { transform: git }] };
};
async function raftanAl(b) {
  const id = +b.dataset.k, k = liste.find((x) => x.id === id), raf = K.kq('.kRaf'), d = kd(id); if (!k || (acik && acik.id === id)) return;
  if (acik) { acik.el.remove(); acik.dugme.classList.remove('yok'); acik.dugme.setAttribute('aria-expanded', 'false'); }
  const el = document.createElement('div'); el.className = 'kAc'; el.style.setProperty('--kr', renk(k));
  el.innerHTML = `<div class="kAci"><div class="kSl"><h3>${tireli(k.baslik)}</h3><small>${okundu(d)}</small>${cubuk(d)}<button type="button" class="kKoy">Rafa koy</button></div>
    <div class="kSg"><button type="button" class="yBtn" data-k="${id}">${d.son != null ? '▶ Kaldığın yerden devam et' : '📖 Okumaya başla'}</button>${d.son != null ? `<button type="button" class="yBtn sari" data-k="${id}" data-ac="1">📖 Kitabı aç</button><button type="button" class="yBtn not" data-k="${id}" data-not="1">🖍 Notlarıma git</button>` : ''}</div><div class="kKpk" aria-hidden="true">${kapak(k)}</div></div>`;
  const sira = b.closest('.kSira'); sira.after(el); const bu = (acik = { id, el, dugme: b }); b.setAttribute('aria-expanded', 'true');
  const odak = () => el.querySelector('.kSg .yBtn').focus({ preventScroll: true });
  if (azHareket()) { b.classList.add('yok'); el.scrollIntoView({ block: 'nearest' }); return odak(); }
  const [sol, sag, kp] = ['.kSl', '.kSg', '.kKpk'].map((s) => el.querySelector(s)), H = el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom);
  const { u, yol } = ucus(raf, b, kp); b.classList.add('yok'); el.style.visibility = 'hidden';
  for (let s = el.nextElementSibling; s; s = s.nextElementSibling) if (s !== u) s.animate([{ transform: `translateY(${-H}px)` }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); // alttaki raflar yer açar
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  await u.animate(yol, { duration: 720, fill: 'forwards' }).finished.catch(() => {}); u.remove(); if (acik !== bu || !el.isConnected) return;
  el.style.visibility = ''; kp.style.visibility = 'visible'; const o = { duration: 760, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' };
  sol.animate([{ transform: 'rotateY(180deg)' }, { transform: 'none' }], o); const an = kp.animate([{ transform: 'none' }, { transform: 'rotateY(-180deg)' }], o);
  await an.finished.catch(() => {}); if (acik !== bu || !el.isConnected) return; kp.style.visibility = ''; sol.getAnimations().forEach((x) => x.cancel()); odak();
}
async function rafaKoy() {
  if (!acik) return; const { el, dugme: b } = acik, raf = K.kq('.kRaf'); acik = null; b.setAttribute('aria-expanded', 'false');
  const bitir = () => { el.remove(); b.classList.remove('yok'); if (raf.isConnected) b.focus({ preventScroll: true }); }; if (azHareket()) return bitir();
  const kp = el.querySelector('.kKpk'), sol = el.querySelector('.kSl'), o = { duration: 420, easing: 'ease-in-out', fill: 'both' }; kp.style.visibility = 'visible';
  sol.animate([{ transform: 'none' }, { transform: 'rotateY(180deg)' }], o); await kp.animate([{ transform: 'rotateY(-180deg)' }, { transform: 'none' }], o).finished.catch(() => {}); if (!el.isConnected) return;
  const { u, yol } = ucus(raf, b, kp); el.style.visibility = 'hidden'; await u.animate(yol, { duration: 480, direction: 'reverse', fill: 'both' }).finished.catch(() => {}); u.remove(); bitir();
}
/* Kitaplarda arama: kitap adında ve kitapların metninde. Büyük küçük harf, şapka ve kesme işareti fark etmez. Metinler ilk aramada bir kez yüklenir */
let araQ = '', araNo = 0, araYer = 0, aramada = false; const araCok = new Map(); // araCok: kitapta gösterilen sonuç sayısı
const SADE = { ı: 'i', â: 'a', î: 'i', û: 'u', ô: 'o', ê: 'e', ç: 'c', ğ: 'g', ö: 'o', ş: 's', ü: 'u', '’': "'", '‘': "'", '`': "'", '´': "'" };
const sade = (t) => t.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().replace(/[ıâîûôêçğöşü’‘`´]/g, (c) => SADE[c]); // harf sayısı değişmez
const araDuzen = (q) => { const h = sade(q.normalize('NFC')).replace(/['-]/g, ' ').replace(/\s+/g, ' ').trim(); return h && new RegExp(h.split(/\s+/).map((w) => [...w].map((c) => c.replace(/[^a-z0-9]/g, '\\$&')).join("['-]?")).join("['-]? ?['(]?"), 'g'); };
const araKutusu = (q = araQ, yazi = 'Kitaplarda ara', et = 'Kitaplarda ara: kitap adı ya da kitabın içinde geçen bir yazı') => `<label class="kAra"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><input id="kAra" type="search" value="${esc(q)}" placeholder="${yazi}" aria-label="${et}" autocomplete="off" maxlength="80"><button type="button" id="kAraS" aria-label="Aramayı temizle" ${q ? '' : 'hidden'}>✕</button></label>`;
const yuklu = new Map();
function kitapYukle(id) {
  if (!yuklu.has(id)) { const s = (async () => {
    const v = await (K.veri ? K.veri.kitap(id) : Veri.rpc('uye_kitap', { p_token: K.uyeOku().token, p_id: id })); let metin = v && v.metin; if (!metin && v && v.dosya) { const r = await fetch(`${KOK}arsiv/${v.dosya}`); if (r.ok) metin = await r.text(); } // sitede kitap metni arsiv/ klasöründe
    if (!metin) throw new Error('metin bulunamadı'); const k = { id, baslik: v.baslik, ...bolumle(metin) }; sayfala(id, k.bolumler); yaprakla(k); return k; })();
    yuklu.set(id, s); s.catch(() => yuklu.delete(id)); }
  return yuklu.get(id);
}
function metindeBul(k, D) { // kitabın her yerinde: {i: bölüm, p: paragraf (-1 başlık), a: harf yeri, u: uzunluk}
  k.sade ||= k.bolumler.map((b) => [b.ad, ...b.par].map((t) => (/^\[\[s\d+-\d+[b-f]?\]\]$/.test(t) ? '' : sade(t)))); const R = [];
  k.sade.forEach((P, i) => P.forEach((t, p) => { for (const m of t.matchAll(D)) R.push({ i, p: p - 1, a: m.index, u: m[0].length }); })); return R;
}
const araMetin = (kt, r) => (r.p < 0 ? kt.bolumler[r.i].ad : kt.bolumler[r.i].par[r.p]);
const araSatir = (kt, r, j) => { // bulunan yer: sayfa, bölüm ve aranan yazının geçtiği cümle
  const t = araMetin(kt, r), y = kt.yaprak[araYaprak(kt, r, t)];
  let a = Math.max(0, r.a - 60), b = Math.min(t.length, r.a + r.u + 80); if (a) a = t.indexOf(' ', a) + 1 || a; if (a > r.a) a = r.a; if (b < t.length) b = Math.max(r.a + r.u, t.lastIndexOf(' ', b));
          
  return `<button type="button" class="kSy" data-k="${kt.id}" data-j="${j}"><small>${y && y.n ? `Sayfa ${y.n}, ` : ''}${esc(kt.bolumler[r.i].ad)}</small>${a ? '…' : ''}${esc(t.slice(a, r.a))}<mark>${esc(t.slice(r.a, r.a + r.u))}</mark>${esc(t.slice(r.a + r.u, b))}${b < t.length ? '…' : ''}</button>`;
};
function araAc(kt, r, nereden) { // sonucun sayfasını açar, aranan yazıyı işaretler; nereden: geri dönülecek arama (true raf, 'kitap' fihrist)
  const t = araMetin(kt, r), w = t.slice(0, r.a).split(' ').length - 1; araYer = kayan().scrollTop; aramada = nereden; kitap = kt; hazirla();
  oku(araYaprak(kt, r, t), { i: r.i, p: r.p, w, ws: w + t.slice(r.a, r.a + r.u).split(' ').length - 1 });
}
function araBagla(donen) {
  const g = K.kq('#kAra'), yer = K.kq('#kSonuc'); let bekle = null;
  const ara = async (hemen) => {
    const no = ++araNo, q = araQ.trim(), D = araDuzen(q), harf = q.replace(/[^\p{L}\p{N}]/gu, '').length, sayfaNo = K.no(), burada = () => no === araNo && sayfaNo === K.no(); clearTimeout(bekle);
    K.kq('#kAraS').hidden = !araQ;
    const adR = D && new RegExp(D.source), uyan = D ? liste.filter((k) => sade(k.baslik).search(adR) >= 0) : liste, ad = uyan.length; if (uyan.length !== rafL.length || uyan.some((k, i) => k !== rafL[i])) rafKur(uyan);
    if (!D) { yer.innerHTML = ''; return; }
    if (harf < 3) { yer.innerHTML = `<p class="kSo">${ad ? '' : 'Bu adla kitap yok. '}Kitapların içinde aramak için en az 3 harf yaz.</p>`; return; }
    if (!hemen) { await new Promise((r) => (bekle = setTimeout(r, 300))); if (!burada()) return; }
    const S = new Map(), hata = []; let biten = 0;
    const ciz = () => {
      const top = [...S.values()].reduce((t, x) => t + x.R.length, 0);
      yer.innerHTML = `<p class="kSo">${biten < liste.length ? `⏳ Kitapların içinde aranıyor (${biten} / ${liste.length})` : top ? `Kitapların içinde ${top.toLocaleString('tr-TR')} yerde geçiyor. Birine basınca o sayfa açılır.` : 'Kitapların içinde geçmiyor.'}${hata.length ? ` Açılamayan kitap: ${esc(hata.join(', '))}.` : ''}</p>${liste.filter((k) => S.get(k.id)?.R.length).map((k) => { const { kt, R } = S.get(k.id), n = araCok.get(k.id) || 3;
        return `<section class="kSb"><h3>${esc(k.baslik)}<small>${R.length.toLocaleString('tr-TR')} yerde</small></h3>${R.slice(0, n).map((r, j) => araSatir(kt, r, j)).join('')}${R.length > n ? `<button type="button" class="yBtn sade kDh" data-k="${k.id}">Daha fazla göster</button>` : ''}</section>`; }).join('')}`;
    };
    yer.onclick = (e) => {
      const b = e.target.closest('button'); if (!b || no !== araNo) return; const id = +b.dataset.k;
      if (b.classList.contains('kDh')) { const n = araCok.get(id) || 3; araCok.set(id, n + 10); ciz(); const y = yer.querySelector(`.kSy[data-k="${id}"][data-j="${n}"]`); if (y) y.focus({ preventScroll: true }); return; }
      const { kt, R } = S.get(id); araAc(kt, R[+b.dataset.j], true);
    };
    ciz();
    await Promise.all(liste.map(async (k) => { try { const kt = await kitapYukle(k.id); if (!burada()) return; S.set(k.id, { kt, R: metindeBul(kt, D) }); } catch (e) { hata.push(k.baslik); } biten++; if (burada()) ciz(); }));
    if (donen && burada()) { kayan().scrollTop = araYer; donen = false; }
  };
  g.oninput = () => { araQ = g.value; araCok.clear(); donen = false; ara(); };
  g.onkeydown = (e) => { if (e.key === 'Enter') { g.blur(); ara(true); } };
  K.kq('#kAraS').onclick = () => { g.value = araQ = ''; araCok.clear(); ara(); g.focus(); };
  if (araQ) ara(true);
}
const araYaprak = (kt, r, t) => { const w = t.slice(0, r.a).split(' ').length - 1; return Math.max(0, kt.yaprak.findIndex((s) => s.par.some((x) => x.i === r.i && x.p === r.p && w >= x.w0 && w < x.w0 + x.t.split(' ').length))); };
/* Kitapta ara: fihristin üstündeki arama yalnız açık kitapta arar. Yazınca fihristte uyan başlıklar kalır, altına kitabın içinde geçtiği yerler gelir */
let kitQ = '', kitCok = 5; const BAS = 6; // BAS: ilk gösterilen fihrist başlığı
function kitaptaAra(donen) {
  const g = K.kq('#kAra'), yer = K.kq('#kSonuc'), govde = K.kq('#kGvd'), fi = K.kq('.kFi'), kt = kitap, satir = [...fi.children]; let no = 0, bekle = null, tum = false, R = [];
  const adlar = satir.map((e) => { const b = e.querySelector('.b'); return b ? sade(b.textContent) : null; });
  const ara = async (hemen) => {
    const bu = ++no, q = kitQ.trim(), D = araDuzen(q), harf = q.replace(/[^\p{L}\p{N}]/gu, '').length; clearTimeout(bekle); K.kq('#kAraS').hidden = !kitQ;
    govde.hidden = !!D; const ust = K.kq('#kBas');
    if (!D) { satir.forEach((e) => (e.hidden = false)); ust.innerHTML = yer.innerHTML = ''; return; }
    const adR = new RegExp(D.source); let n = 0; satir.forEach((e, k) => { const u = adlar[k] !== null && adR.test(adlar[k]); if (u) n++; e.hidden = !u || (!tum && n > BAS); });
    ust.innerHTML = `<p class="kSo">${n ? `Fihristte ${n.toLocaleString('tr-TR')} başlıkta geçiyor.` : 'Fihristte bu adla başlık yok.'}</p>`;
    const dahaB = !tum && n > BAS ? '<button type="button" class="yBtn sade kBh">Bütün başlıkları göster</button>' : '';
    if (harf < 3) { yer.innerHTML = `${dahaB}<p class="kSo">Kitabın içinde aramak için en az 3 harf yaz.</p>`; return; }
    if (!hemen) { yer.innerHTML = `${dahaB}<p class="kSo">⏳ Kitabın içinde aranıyor...</p>`; await new Promise((r) => (bekle = setTimeout(r, 300))); if (bu !== no || !yer.isConnected) return; }
    R = metindeBul(kt, D);
    yer.innerHTML = `${dahaB}<section class="kSb"><h3>Kitabın içinde<small>${R.length ? R.length.toLocaleString('tr-TR') + ' yerde' : 'geçmiyor'}</small></h3>${R.slice(0, kitCok).map((r, j) => araSatir(kt, r, j)).join('')}${R.length > kitCok ? '<button type="button" class="yBtn sade kDh">Daha fazla göster</button>' : ''}</section>`;
  };
  yer.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('kBh')) { tum = true; return void ara(true); }
    if (b.classList.contains('kDh')) { const n = kitCok; kitCok += 10; ara(true); const y = yer.querySelector(`.kSy[data-j="${n}"]`); if (y) y.focus({ preventScroll: true }); return; }
    araAc(kt, R[+b.dataset.j], 'kitap');
  };
  g.oninput = () => { kitQ = g.value; kitCok = 5; tum = false; ara(); };
  g.onkeydown = (e) => { if (e.key === 'Enter') { g.blur(); ara(true); } };
  K.kq('#kAraS').onclick = () => { g.value = kitQ = ''; kitCok = 5; ara(); g.focus(); };
  if (kitQ) { ara(true); if (donen) kayan().scrollTop = araYer; }
}
async function kitapAc(id, bastan, not) { // bastan: kalınan yere gitmeden fihristi açar; not: Notlarım sayfasını açar
  aramada = false;
  if (!kitap || kitap.id !== id) {
    const no = K.kartAc(`${K.ust()}<div class="bos">⏳ Kitap açılıyor...</div>`, true); K.bagla();
    try { const k = await kitapYukle(id); if (no !== K.no()) return; kitap = k; }
    catch (e) { if (no === K.no()) hataEkran(e); return; }
  }
  hazirla();
  if (not) return notlar();
  const { son: s, yp } = kd(id); if (!bastan && kitap.yaprak[yp]) return oku(yp); if (!bastan && s != null && kitap.bolumler[s]) return oku(yaprakNo({ i: s, p: -1 })); icindekiler();
}
function hazirla() { // açılan kitabın kaydını tamamlar
  kdYaz(kitap.id, (x) => { x.n = kitap.bolumler.length; x.yn = kitap.yaprak.length;
    if (!x.oy) x.oy = kitap.yaprak.map((s, k) => (s.par.every((p) => x.ok.includes(p.i)) ? k : -1)).filter((k) => k >= 0); // eski kayıt bölüm bölümdü
    (x.not || []).forEach(notEtiket); });
}
/* Kitabın ana sayfası: basılı kitaptaki fihrist. Başlığa ya da sayfa numarasına basınca o yer açılır. Sayfa bilgisi olmayan kitapta liste bölümlerden kurulur */
function icindekiler(donus) { // donus: 'ara' ise açılan sonuçtan aramaya dönülür
  aramada = false; if (donus !== 'ara') { kitQ = ''; kitCok = 5; }
  const d = kd(kitap.id), ok = new Set(d.ok), F = kitap.bolumler.some((b) => b.sy && b.sy.length) && (window.KITAP_FIHRIST || {})[kitap.id];
  const L = F ? F.map(([ad, a, s]) => { if (!s) return { ad }; const y = s.map((x) => yerBul(x, ad)), h = y.find((x) => x && !x.n) || y.find(Boolean); return { ad, a, s, h }; })
    : kitap.gruplar.flatMap((g) => [...(g.alt ? [{ ad: g.ad + ': ' + g.alt }] : []), ...g.bol.map((i) => ({ ad: kitap.bolumler[i].ad, a: 0, s: [], h: { i, p: -1 } }))]);
  const son = L.findIndex((x) => x.h && x.h.i === d.son);
  K.kartAc(`${K.ust()}${araKutusu(kitQ, 'Bu kitapta ara', 'Bu kitapta ara: başlık ya da kitabın içinde geçen bir yazı')}<div id="kGvd"><div class="kOz fi"><span><b>📖 ${esc(kitap.baslik)}</b><em>%${oran(d)}</em></span>${cubuk(d)}<small>${okundu(d)}</small></div><button class="gir genis kDv" id="kDv">${d.yp != null ? '▶ Kaldığım yerden okumaya devam et' : '📖 Okumaya başla'}</button><button type="button" class="gir ikinci genis kNg" id="kNg">🖍 Notlarım${(d.not || []).length ? ` (${d.not.length})` : ''}</button><div class="kUst fi"><h2>FİHRİST</h2></div></div><div id="kBas" aria-live="polite"></div>
  <div class="kFi">${F ? '<span class="kNo">Sahîfe No:</span>' : ''}${L.map((x, k) => (!x.s ? `<h3>${esc(x.ad)}</h3>` : `<div class="kSt a${x.a}${k === son ? ' son' : ''}"><button class="b${x.h && x.h.p < 0 && ok.has(x.h.i) ? ' ok' : ''}" data-k="${k}">${esc(x.ad)}</button><i></i>${x.s.length ? `<span class="${x.s.length > 1 ? 'cok' : ''}">${x.s.map((s, j) => `<button class="n" data-s="${s}" data-k="${k}" aria-label="${esc(x.ad)}, sayfa ${s}">${s}${j + 1 < x.s.length ? ',' : ''}</button>`).join('')}</span>` : ''}</div>`)).join('')}</div><div id="kSonuc" aria-live="polite"></div>`, true);
  kitaptaAra(donus === 'ara');
  K.kq('#kNg').onclick = notlar;
  K.bagla();
  K.kq('#kDv').onclick = () => oku(kitap.yaprak[d.yp] ? d.yp : 0);
  K.kq('.kFi').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const x = L[+b.dataset.k], y = b.dataset.s && x.s.length > 1 ? yerBul(+b.dataset.s, x.ad) : x.h; if (y) oku(yaprakNo(y), y); };
  const r = donus === true && K.kq('.kSt.son'); if (r) r.scrollIntoView({ block: 'center' });
}
/* Yaprak çevirme: yaprağın bütünü sağ kenardan kıvrılıp cilde doğru akar (yon 1 ileri, -1 geri: aynı hareketin tersi).
   Kıvrım çizgisi her karede hesaplanır: solunda yaprağın ön yüzü, üstüne katlanan kısımda arkası, sağında alttaki yaprak görünür. Gerçek sayfa altta hazırdır */
const azHareket = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function kopya(a) { const r = a.getBoundingClientRect(), c = a.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('.vur').forEach((e) => e.classList.remove('vur')); return { c, ust: r.top, alt: r.bottom }; }
function cevir(yon, eski) {
  const a = K.kq('#kOku'), r = a.getBoundingClientRect(), yeni = kopya(a), W = r.width, alt = K.kutu ? K.kutu().getBoundingClientRect().bottom : innerHeight, H = Math.max(120, Math.min(alt, Math.max(r.bottom, eski.alt)) - r.top);
  const kur = (ad, ...ic) => { const d = document.createElement(ad === 'u' ? 'u' : 'div'); return d.append(...ic), d; };
  const s = kur('div'); s.className = 'kCev'; s.setAttribute('aria-hidden', 'true'); s.style.cssText = `left:${r.left}px;top:${r.top}px;width:${W}px;height:${H}px`;
  const yuz = (g, sinif) => { const c = g.c.cloneNode(true), d = kur('div', c); c.style.marginTop = Math.min(0, g.ust - r.top) + 'px'; d.className = 'kYz' + sinif; return d; }; // yazı, basıldığı andaki yerinde kalır
  const golge = (ad) => { const u = kur('u'); u.className = ad; return u; };
  const g = yon > 0 ? eski : yeni, on = yuz(g, ''), sirt = yuz(g, ' kSrt'), gA = golge('gA'), gB = golge('gB'), gK = golge('gK'); sirt.append(gK);
  if (r.top + H >= alt - 1) sirt.style.height = H + 500 + 'px'; // yaprak ekranın altında da sürüyor, alt kenarı görünmesin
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
const resim = (x) => { const m = /^\[\[(s\d+-(\d+)[b-f]?)\]\]$/.exec(x.t); return m && `<div class="kRs" data-y="${x.i}:${x.p}"><img src="${KOK}arsiv/${m[1]}.webp" alt="Sayfa ${m[2]}: basılı kitaptaki şekil, tablo ya da formül"></div>`; }; // [[s5-383]]: yazıya dökülemeyen yer, basılı sayfanın resmi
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
  <section class="kNt" id="kNot"><h2>🖍 Notlarım</h2><span class="kIl">${esc(kitap.baslik)}</span><p class="kGr">${K.veri ? 'Notların ve kaldığın yer yalnız bu cihazda durur.' : 'Notlarını ve okuma durumunu yöneticin de görebilir.'}</p>${N.length ? N.map(({ o, k }) => `<div class="kN" data-z="${o.z}"><button type="button" class="git"><small>${kitap.yaprak[k].n ? `Sayfa ${kitap.yaprak[k].n}, ` : ''}${esc(kitap.bolumler[o.c[0].i].ad)}</small><span class="cz">${esc(o.t)}</span></button><button type="button" class="sil" aria-label="Bu notu sil">Sil</button></div>`).join('') : '<p class="bosN">Henüz not almadın. Okurken üstteki kaleme bas, beğendiğin yazının üstünü çiz; burada görünür.</p>'}</section>`, true);
  K.bagla(); K.kq('#kIc').onclick = () => icindekiler();
  K.kq('#kNot').onclick = (e) => {
    const s = e.target.closest('.kN'), x = s && N.find((v) => String(v.o.z) === s.dataset.z), b = e.target.closest('button'); if (!x || !b) return;
    if (b.classList.contains('git')) return oku(x.k, { i: x.o.c[0].i, p: x.o.c[0].p, w: x.o.c[0].a });
    if (b.classList.contains('sil')) { kdYaz(kitap.id, (d) => { d.not = (d.not || []).filter((v) => v.z !== x.o.z); }); s.className = 'kN sd'; s.innerHTML = '<span>Not silindi</span><button type="button" class="lnk">Geri al</button>'; }
    else { kdYaz(kitap.id, (d) => { (d.not ||= []).push(x.o); }); const y = kayan().scrollTop; notlar(); kayan().scrollTop = y; }
  };
}
function oku(k, y0, yon) { // k: yaprak; y0: açılınca gidilecek yer (yerBul); yon: 1 ileri, -1 geri çevirerek açar
  const Y = kitap.yaprak, s = Y[k], ilk = s.par[0], n = Y.length; let y = kayit().yazi ?? 1;
  const ea = yon && !azHareket() && K.kq('#kOku'), eski = ea && kopya(ea), kay = kayan().scrollTop;
  if (!(y0 && y0.ws != null)) kdYaz(kitap.id, (x) => { x.son = y0 ? y0.i : ilk.i; x.yp = k; x.sn = s.n; }); // aramadan açılan sayfa kalınan yeri değiştirmez
  const yazi = (x) => { const e = `data-y="${x.i}:${x.p}"`; const h = x.p < 0 ? 'h2' : buyuk(kitap.bolumler[x.i].par[x.p]) ? 'h4' : 'p'; return resim(x) || `<${h} ${e}${h === 'p' && /^\[\d\] /.test(x.t) ? ' class="kDn"' : ''}>${kelimeli(x)}</${h}>`; };
  const ok = (c, ad, yol, var_) => (var_ ? `<button type="button" class="kOk ${c}" aria-label="${ad}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${yol}"/></svg></button>` : ''); // yanlardaki oklar
  K.kartAc(`<div class="kAr"><button class="lnk" id="kIc">${aramada ? '‹ Arama' : '‹ Fihrist'}</button><div><span class="kIl">${s.n ? `Sayfa ${s.n}` : `${k + 1} / ${n}`}</span><button class="yz" id="kK" aria-label="Yazıyı küçült">A−</button><button class="yz" id="kB" aria-label="Yazıyı büyüt" style="font-size:20px">A+</button><button class="yz kKl" id="kKl" aria-label="Fosforlu kalem" title="Fosforlu kalem" aria-pressed="${kalem}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9.5 11.5 17 4l3.5 3.5-7.5 7.5z" fill="#FFDD4D"/><path d="M9.5 11.5 8 16l.5.5L13 15M8 16l-2.5 2.5H9L10 17"/><path d="M4 21.5h16" stroke="#E0B400" stroke-width="3"/></svg></button></div></div>
  <div class="kIp" id="kIp" ${kalem ? '' : 'hidden'}>Yazının üstünden geçerek çiz. Silmek için çizdiğin yere dokun.</div>
  <article class="kOku" id="kOku" style="font-size:${YAZI[y]}px">${!ilk.dv && (ilk.p < 0 || buyuk(ilk.t)) ? '' : `<span class="kUs">${esc(kitap.bolumler[ilk.i].ad)}</span>`}${s.par.map(yazi).join('')}${s.n ? `<span class="kSn">– ${s.n} –</span>` : ''}</article>
  <div class="kAl"><button class="gir ikinci" id="kOn" ${k ? '' : 'disabled'}>‹ Önceki</button><button class="gir" id="kSo">✓ ${k + 1 < n ? 'Okudum, sonraki' : 'Kitabı bitirdim'}</button></div>${ok('sol', 'Önceki sayfa', 'M15 5l-7 7 7 7', k > 0)}${ok('sag', 'Sonraki sayfa', 'M9 5l7 7-7 7', k + 1 < n)}`, true);
  K.kq('#kIc').onclick = () => (aramada === 'kitap' ? icindekiler('ara') : aramada ? ac(K, true) : icindekiler(true));
  boya(); kalemBagla();
  const kl = (v) => { kalem = v; K.kq('#kKl').setAttribute('aria-pressed', v); K.kq('#kIp').hidden = !v; K.kq('#kOku').classList.toggle('cizer', v); }; kl(kalem); K.kq('#kKl').onclick = () => kl(!kalem);
  if (yon) { const kt = kayan(); kt.scrollTop = Math.min(kay, K.kq('.kAr').getBoundingClientRect().top + kt.scrollTop - (K.kutu ? kt.getBoundingClientRect().top : 0)); if (eski) cevir(yon, eski); }
  const w0 = y0 && y0.w != null && K.kq(`#kOku [data-y="${y0.i}:${y0.p}"] [data-w="${y0.w}"]`); if (w0) w0.scrollIntoView({ block: 'center' });
  if (y0 && y0.ws != null) K.kq('#kOku').querySelectorAll(`[data-y="${y0.i}:${y0.p}"] [data-w]`).forEach((e) => e.classList.toggle('bul', +e.dataset.w >= y0.w && +e.dataset.w <= y0.ws)); // aranan yazı
  const e0 = y0 && !w0 && !y0.n && (y0.i !== ilk.i || y0.p !== ilk.p) && K.kq(`#kOku [data-y="${y0.i}:${y0.p}"]`);
  if (e0) { e0.scrollIntoView({ block: 'start' }); e0.classList.add('vur'); setTimeout(() => e0.classList.remove('vur'), 1800); }
  const bz = (f) => { y = Math.min(YAZI.length - 1, Math.max(0, y + f)); K.kq('#kOku').style.fontSize = YAZI[y] + 'px'; yaz((d) => { d.yazi = y; }); };
  K.kq('#kK').onclick = () => bz(-1); K.kq('#kB').onclick = () => bz(1);
  K.kq('#kOn').onclick = () => oku(k - 1, null, -1);
  K.kq('#kSo').onclick = () => { kdYaz(kitap.id, (x) => { if (!(x.oy ||= []).includes(k)) x.oy.push(k); kitap.biten.forEach((b, i) => { if (b === k && !x.ok.includes(i)) x.ok.push(i); }); }); if (k + 1 < n) return oku(k + 1, null, 1); konfetiPatlat(130); icindekiler(); };
  [['sol', '#kOn'], ['sag', '#kSo']].forEach(([c, d]) => { const b = K.kq('.kOk.' + c); if (b) b.onclick = () => K.kq(d).click(); }); // ok, alttaki düğmeyle aynı işi yapar
}
return { ac: (ctx) => ac(ctx), bolumle, sayfala, esle, birlestir };
})();
