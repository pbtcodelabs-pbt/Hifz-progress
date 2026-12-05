/* MD2611TH120 (مالک کا حکم): طالب علم کی تصویر ہر جگہ چورس (گول نہیں) */
function rr9(c, x, y, w, h, r){ c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
/* 🎴 MD2511WE092 (مالک کا حکم — تین پسندیدہ ڈیزائن ملا کر ایک «پروفائل پوسٹر»):
   اوپر گہری سبز پٹی + بیچ میں گول تصویر + نام (ڈیزائن 3)، سبق / سبقی / منزل کی لمبی چلتی پٹیاں — فیصد صرف ایک جگہ، کمزور نارنجی + «… پر محنت کی ضرورت» (ڈیزائن 2)،
   نیچے کھلنے والے خانے (ڈیزائن 1)؛ پس منظر مونگیا سبز۔ واٹس ایپ = رنگین تصویر (Canvas — نستعلیق کے جوڑ درست، ہندسے Arial)، PDF = کالا سفید (`.bw`)۔
   ایک ہی ڈیٹا (والدین کے لنک والا `build()` — jma091) سے ایپ اور والدین کا صفحہ `p.html` دونوں۔ ریکارڈ صرف پڑھتا ہے۔ */
(function(){
  'use strict';
  if(window.MDPoster) return;
  var BASE = (function(){ try{ var s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^\/]*$/, '') : ''; }catch(e){ return ''; } })();
  var MN = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'], DY = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  var SES = ['فجر سے پہلے', 'فجر کے بعد', 'ناشتے کے بعد', 'ظہر کے بعد', 'مغرب کے بعد', 'عشاء کے بعد'], KN = { sabaq: ['سبق', 'k1'], sabqi: ['سبقی', 'k2'], manzil: ['منزل', 'k3'] }, ORD = ['سبق', 'سبقی', 'منزل'];
  /* MD2911SU140 (مالک کا حکم): پٹیاں 100% نہیں — 10 میں سے نمبر؛ 8–10 سبز، 5–7 پیلا، 1–4 سرخ */
  function T10(p){ return Math.max(0, Math.min(10, Math.round((+p || 0) / 5) / 2)); }
  function C10(n){ return n >= 9 ? 'g' : n >= 6 ? 'y' : 'r'; }   /* MD2911SU143: 1–5 سرخ (5 سمیت) */
  function E(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function N(x){ return '<span class="n">' + E(x) + '</span>'; }
  function dt(ds){ var d = new Date(ds + 'T12:00:00'); return DY[d.getDay()] + '، ' + N(d.getDate()) + ' ' + MN[d.getMonth()]; }
  function ymN(ym){ var p = String(ym || '').split('-'); return p.length === 2 ? MN[+p[1] - 1] + ' ' + p[0] : ''; }
  /* 🎴 MD0512SA196 (مالک کا حکم): نیا سرخ و سنہری پوسٹر — اوپر مسجد والی سرخ پٹی، سنہری فریم میں تصویر، تین خانے (حاضری / پارے / ختم)، سبق سبقی منزل کی پٹیاں، نیچے سرخ پٹی */
  var GOLD = '#d9a53a', GOLD2 = '#f6dc8c', RED = '#7a0c18', RED2 = '#a3141f';
  function orn(){
    var p = '';
    for(var a = 0; a < 360; a += 30) p += '<ellipse cx="50" cy="27" rx="8" ry="19" transform="rotate(' + a + ' 50 50)"/>';
    for(var b = 15; b < 360; b += 30) p += '<ellipse cx="50" cy="35" rx="4" ry="9" transform="rotate(' + b + ' 50 50)"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g fill="none" stroke="' + GOLD2 + '" stroke-width="1.6">' + p + '<circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="9" fill="' + GOLD + '"/></g></svg>';
  }
  function mosque(){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" width="240" height="150"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#e8b94a"/><stop offset="1" stop-color="#b8841f"/></linearGradient></defs>'
      + '<g fill="url(#mg)">'
      + '<path d="M62 128V94Q62 48 120 48Q178 48 178 94V128Z"/><rect x="118.8" y="26" width="2.4" height="24"/><circle cx="120" cy="21" r="6"/><circle cx="122.6" cy="19.6" r="5" fill="' + RED + '"/>'
      + '<rect x="18" y="54" width="18" height="74"/><path d="M15 54L27 26L39 54Z"/><circle cx="27" cy="22" r="3.5"/><rect x="14" y="80" width="26" height="4"/>'
      + '<rect x="204" y="54" width="18" height="74"/><path d="M201 54L213 26L225 54Z"/><circle cx="213" cy="22" r="3.5"/><rect x="200" y="80" width="26" height="4"/>'
      + '<path d="M40 128V108Q40 90 56 90Q62 90 62 100V128Z"/><path d="M200 128V108Q200 90 184 90Q178 90 178 100V128Z"/>'
      + '<rect x="6" y="128" width="228" height="12"/></g>'
      + '<g fill="' + RED + '"><path d="M104 128V108Q104 94 120 94Q136 94 136 108V128Z"/><rect x="76" y="100" width="10" height="20" rx="5"/><rect x="154" y="100" width="10" height="20" rx="5"/><rect x="23" y="94" width="8" height="14" rx="4"/><rect x="209" y="94" width="8" height="14" rx="4"/></g></svg>';
  }
  function css(){
    if(document.getElementById('mdpCss')) return;
    var st = document.createElement('style'); st.id = 'mdpCss';
    st.textContent = "@font-face{font-family:MDPN;src:url(" + BASE + "fonts/Jameel_Noori_Nastaleeq.woff)}@font-face{font-family:MDPK;src:url(" + BASE + "fonts/Jameel_Noori_Nastaleeq_Kasheeda.ttf)}"
      + ".mdp{direction:rtl;font-family:MDPN,'Jameel Noori Nastaleeq',serif;color:#3b1d12;background:linear-gradient(180deg,#f7e9c8,#efd9a4);padding:14px 10px;border-radius:0}"
      + ".mdp *{box-sizing:border-box}.mdp .n{font-family:Arial,sans-serif;font-weight:700;direction:ltr;unicode-bidi:isolate;display:inline-block}"
      + ".mdp .cd{max-width:430px;margin:0 auto;background:#fff8e6;border-radius:26px;overflow:hidden;border:3px solid " + GOLD + ";box-shadow:0 0 0 2px " + RED + ",0 8px 24px rgba(90,10,20,.3);position:relative}"
      + ".mdp .top{position:relative;background:radial-gradient(ellipse at 30% 0,#b3121f,#7a0c18 70%);text-align:center;padding:16px 10px 62px;overflow:hidden;min-height:156px;border-bottom:4px solid " + GOLD + ";border-radius:0 0 50% 50%/0 0 26px 26px}"
      + ".mdp .orn{position:absolute;width:92px;height:92px;opacity:.9;pointer-events:none}.mdp .o1{top:-28px;right:-28px}.mdp .o2{top:-28px;left:-28px}.mdp .o3{bottom:-30px;right:-30px}.mdp .o4{bottom:-30px;left:-30px}"
      + ".mdp .mq{position:absolute;left:10px;bottom:0;width:120px;opacity:.95;pointer-events:none}"
      + ".mdp .t1{position:relative;font-family:MDPK,MDPN,serif;font-size:30px;line-height:1.75;color:" + GOLD2 + ";text-shadow:0 2px 4px rgba(0,0,0,.45);padding:0 36px}"
      + ".mdp .t2{position:relative;font-size:15px;color:#fff;line-height:1.8}"
      + ".mdp .id{display:flex;gap:12px;align-items:flex-start;padding:0 14px;margin-top:-44px;position:relative}"
      + ".mdp .ph{width:112px;height:132px;flex:none;border-radius:18px;border:4px solid " + GOLD + ";box-shadow:0 0 0 2px " + RED + ",0 4px 10px rgba(0,0,0,.3);background:#8fc4ec center/100% 100% no-repeat;display:flex;align-items:center;justify-content:center;font-size:44px}"
      + ".mdp .who{flex:1;min-width:0;padding-top:50px}"
      + ".mdp .nm{font-family:MDPK,MDPN,serif;font-size:32px;color:#6b0f1a;line-height:1.5}.mdp .fa{font-family:MDPK,MDPN,serif;font-size:21px;color:#8b1a24;line-height:1.5}"
      + ".mdp .mt{font-size:14px;color:#4a2c20;line-height:1.9}"
      + ".mdp .stats{display:flex;gap:8px;padding:14px 12px 4px}"
      + ".mdp .stats div{flex:1;background:linear-gradient(#fffdf5,#fbeec8);border:2px solid " + GOLD + ";border-radius:16px;text-align:center;padding:5px 2px 6px;font-size:14px;color:#6b0f1a;line-height:1.5}"
      + ".mdp .stats .ic{font-size:20px;display:block;line-height:1.4}.mdp .stats b{display:block;font:800 22px Arial,sans-serif;color:#2b1a14;line-height:1.3}"
      + ".mdp .rk{margin:10px 12px;border:2px solid " + GOLD + ";border-radius:18px;overflow:hidden;background:#fffdf5}"
      + ".mdp .rk .t{background:linear-gradient(" + RED2 + ",#6f0914);color:#fff;padding:5px 14px;font-size:16px}.mdp .rk .t small{color:" + GOLD2 + ";font-size:13px}.mdp .rk .bd{padding:6px 12px 10px}"
      + ".mdp .ln{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:17px}.mdp .ln .k{width:48px}"
      + ".mdp .ln u{flex:1;height:14px;background:#e4dccb;border-radius:8px;text-decoration:none;position:relative;overflow:hidden}"
      + ".mdp .ln u i{position:absolute;right:0;top:0;bottom:0;width:var(--w);border-radius:8px;background:linear-gradient(90deg,#4ade80,#16a34a,#4ade80);background-size:200% 100%;animation:mdpG 1.4s ease-out both,mdpL 2.2s linear infinite}"
      + ".mdp .ln.cy u i{background-image:linear-gradient(90deg,#fde047,#eab308,#fde047)}.mdp .ln.cr u i{background-image:linear-gradient(90deg,#f87171,#dc2626,#f87171)}.mdp .ln.x{opacity:.55}"
      + ".mdp .ln b{font:800 15px Arial,sans-serif;width:54px;text-align:left;direction:ltr}"
      + "@keyframes mdpG{from{width:0}}@keyframes mdpL{from{background-position:0 0}to{background-position:200% 0}}"
      + ".mdp .tip{margin-top:6px;padding:5px 10px;border-radius:12px;background:#fff3cf;color:#6b3a0a;font-size:14.5px;line-height:1.9;border:1.5px solid #e8c36a}.mdp .tip.ok{background:#e9f7e6;color:#14532d;border-color:#9fd89a}"
      + ".mdp .pf{position:relative;overflow:hidden;background:linear-gradient(" + RED2 + ",#6f0914);color:" + GOLD2 + ";text-align:center;font-size:14px;line-height:1.9;padding:8px 40px;border-top:3px solid " + GOLD + "}"
      + ".mdp details{border-top:1px solid #ecd9a6;background:#fffdf5}"
      + ".mdp summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:8px 14px;font-size:16px}.mdp summary::-webkit-details-marker{display:none}"
      + ".mdp summary em{font-style:normal;font:700 13px Arial,sans-serif;color:" + RED + ";direction:ltr}.mdp summary i{margin-right:auto;font-style:normal;color:#b08a3a;font-size:13px;transition:transform .2s}.mdp details[open] summary i{transform:rotate(180deg)}"
      + ".mdp .in{padding:2px 14px 10px;font-size:14.5px;line-height:1.95;color:#4a2c20}"
      + ".mdp .day{border:1px solid #ecd9a6;border-radius:12px;padding:4px 8px;margin:5px 0;background:#fffaf0}.mdp .day h5{margin:0;font-size:14px;font-weight:400;color:" + RED + ";display:flex;gap:6px;align-items:center}"
      + ".mdp .six{display:inline-flex;gap:2px;margin-right:auto}.mdp .six u{text-decoration:none;width:18px;height:18px;border-radius:5px;font:700 11px/18px Arial;text-align:center;background:#f1ece0;color:#a8977a}"
      + ".mdp .six .p{background:#dcfce7;color:#166534}.mdp .six .h{background:#fef3c7;color:#92400e}.mdp .six .a{background:#fee2e2;color:#991b1b}"
      + ".mdp .e{font-size:14px;line-height:1.8}.mdp .k1{color:#16a34a}.mdp .k2{color:#2563eb}.mdp .k3{color:#9333ea}"
      + ".mdp .sh{display:flex;gap:6px;padding:10px 12px;background:#fff8e6;flex-wrap:wrap}.mdp .sh button{flex:1;min-width:30%;border:1.5px solid " + GOLD + ";border-radius:12px;padding:6px 4px;font:inherit;font-size:14px;background:#fff;color:" + RED + ";cursor:pointer}"
      + ".mdp .sh .wa{background:#16a34a;color:#fff;border-color:#16a34a}.mdp .ft{text-align:center;font-size:12px;color:#7a6a50;padding:6px;background:#fff8e6}"
      /* کالا سفید — PDF / پرنٹ */
      + ".mdp.bw{background:#fff;padding:0}.mdp.bw .cd{box-shadow:none;border:1.5px solid #000;background:#fff;max-width:none}.mdp.bw .top,.mdp.bw .rk .t,.mdp.bw .pf{background:#fff;color:#000;border-color:#000;text-shadow:none}.mdp.bw .t1,.mdp.bw .t2,.mdp.bw .rk .t small{color:#000;text-shadow:none}.mdp.bw .orn,.mdp.bw .mq{display:none}"
      + ".mdp.bw .ph{filter:grayscale(1);border-color:#000;box-shadow:none}.mdp.bw .nm,.mdp.bw .fa,.mdp.bw .mt,.mdp.bw .stats div,.mdp.bw .stats b,.mdp.bw summary em,.mdp.bw .day h5,.mdp.bw .k1,.mdp.bw .k2,.mdp.bw .k3,.mdp.bw .in{color:#000}"
      + ".mdp.bw .stats div,.mdp.bw .rk,.mdp.bw .day{border-color:#000;box-shadow:none;background:#fff}.mdp.bw .ln u{background:#fff;border:1px solid #000}.mdp.bw .ln u i,.mdp.bw .ln.cy u i,.mdp.bw .ln.cr u i{background:#555!important;animation:none;width:var(--w)}"
      + ".mdp.bw .tip,.mdp.bw .tip.ok{background:#fff;color:#000;border-color:#000}.mdp.bw details{border-color:#000;break-inside:avoid;background:#fff}.mdp.bw .six u{background:#fff!important;color:#000!important;border:1px solid #000}.mdp.bw .sh,.mdp.bw summary i{display:none}.mdp.bw .day{break-inside:avoid}";
    document.head.appendChild(st);
  }
  /* ڈیٹا کا خلاصہ (ایپ، والدین، تصویر — تینوں ایک جیسا) */
  function sum(D){
    var rk = (D.rk && D.rk.l) || [], by = {}; rk.forEach(function(x){ by[x.k] = x; });
    var w = rk.length > 1 ? rk[rk.length - 1] : null, b = rk.length ? rk[0] : null, weak = !!(w && (w.p < 85 || b.p - w.p >= 10));
    var avg = rk.length ? Math.round(rk.reduce(function(t, x){ return t + x.p; }, 0) / rk.length) : null;
    var m = (D.at && D.at.m) || {}, h = D.h || {}, kh = D.kh;
    var khT = kh ? (kh.done ? 'حفظ مکمل' : (function(){ var x = new Date(kh.d + 'T12:00:00'); return MN[x.getMonth()] + ' ' + x.getFullYear(); })()) : '';
    var tip = !rk.length ? '' : rk.length < 2 ? '' : weak
      ? '⚠️ ' + w.k + ' کمزور جا رہی ہے' + (w.m ? ' — روزانہ اوسط' + (w.m ? ' غلطی ' + w.m : '') : '') + ' · ' + w.k + ' پر مزید محنت کی ضرورت ہے۔ ✅ سب سے مضبوط: ' + b.k + '۔'
      : '✅ ماشاء اللہ، تینوں اچھے جا رہے ہیں — سب سے مضبوط: ' + b.k + '۔';
    var paras = h.pct != null ? String(Math.round(h.pct * 30 / 10) / 10) : null;   /* قرآن کا % → پارے (6.4) */
    return { rk: rk, by: by, w: weak ? w : null, b: b, avg: avg, m: m, h: h, khT: khT, tip: tip, weak: weak, paras: paras };
  }
  function bars(S){
    return ORD.map(function(k){ var x = S.by[k];
      if(!x) return '<div class="ln x"><span class="k">' + k + '</span><u></u><b style="font:13px MDPN,serif;width:auto">کم ریکارڈ</b></div>';
      var isW = S.w && S.w.k === k, n = T10(x.p); return '<div class="ln c' + C10(n) + '"><span class="k">' + k + '</span><u><i style="--w:' + (n * 10) + '%"></i></u><b>' + n + '/10' + (isW ? ' ↓' : S.b && S.b.k === k ? ' ↑' : '') + '</b></div>'; }).join('');
  }
  function khParts(D){ var kh = D.kh; if(!kh) return null; if(kh.done) return { big: '✔', lbl: 'حفظ مکمل' }; var x = new Date(kh.d + 'T12:00:00'); return { big: String(x.getFullYear()), lbl: MN[x.getMonth()] + ' ختم' }; }
  function ddmm(){ var d = new Date(); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function infoLine(s){ return (s.roll ? 'رول ' + N(s.roll) : '') + (s.cls ? (s.roll ? ' - ' : '') + E(s.cls) : '') + (s.ust ? ' · ' + E(s.ust) : ''); }
  function html(D, o){
    css(); o = o || {};
    var s = D.s || {}, A = D.at || {}, S = sum(D), pm = A.pm || {}, op = o.open ? ' open' : '', K = khParts(D), O = 'data:image/svg+xml;utf8,';
    var H = '<div class="mdp' + (o.bw ? ' bw' : '') + '"><div class="cd">'
      + '<div class="top"><img class="orn o1" alt="" src="' + O + encodeURIComponent(orn()) + '"><img class="orn o2" alt="" src="' + O + encodeURIComponent(orn()) + '"><img class="mq" alt="" src="' + O + encodeURIComponent(mosque()) + '">'
      + '<div class="t1">' + E(D.mad || 'مدرسہ') + '</div><div class="t2">کارکردگی رپورٹ · ' + E((A.lbl || ymN(A.ym))) + '</div></div>'
      + '<div class="id"><div class="ph"' + (s.ph ? ' style="background-image:url(' + E(s.ph) + ')"' : '') + '>' + (s.ph ? '<img alt="" style="display:none" src="' + E(s.ph) + '" onload="MDPoster.fit(this)">' : '👤') + '</div>'
      + '<div class="who"><div class="nm">' + E(s.n) + '</div>' + (s.w ? '<div class="fa">ولد ' + E(s.w) + '</div>' : '') + '<div class="mt">' + infoLine(s) + '</div></div></div>'
      + '<div class="stats"><div><span class="ic">🏆</span><b>' + (S.m.pct != null ? N(S.m.pct + '%') : '—') + '</b>حاضری</div>'
      + (S.paras != null ? '<div><span class="ic">📖</span><b>' + N(S.paras) + '</b>پارے یاد</div>' : '')
      + (K ? '<div><span class="ic">🏁</span><b>' + (K.big === '✔' ? '✔' : N(K.big)) + '</b>' + E(K.lbl) + '</div>' : '') + '</div>'
      + '<div class="rk"><div class="t">📈 سبق · سبقی · منزل <small>(' + (D.rk && D.rk.lbl ? E(D.rk.lbl) : 'پچھلے ' + N((D.rk && D.rk.d) || 10) + ' دن') + ')</small></div><div class="bd">' + bars(S)
      + (S.tip ? '<div class="tip' + (S.weak ? '' : ' ok') + '">' + E(S.tip).replace(/(\d+(\.\d+)?)/g, '<span class="n">$1</span>') + '</div>' : !S.rk.length ? '<div class="tip ok">چند دن کے اندراج کے بعد یہاں سبق / سبقی / منزل کا موازنہ آئے گا۔</div>' : '') + '</div></div>'
      + '<div class="pf"><img class="orn o3" alt="" src="' + O + encodeURIComponent(orn()) + '"><img class="orn o4" alt="" src="' + O + encodeURIComponent(orn()) + '">آخری اپڈیٹ: ' + N(ddmm()) + ' · رپورٹ صرف آپ کے بچے کے لیے۔</div>';
    H += '<details' + op + '><summary>📊 <b>کارکردگی کی تفصیل</b>' + (S.avg != null ? '<em>اوسط ' + S.avg + '/100</em>' : '') + '<i>▾</i></summary><div class="in">'
      + (S.rk.length ? ORD.filter(function(k){ return S.by[k]; }).map(function(k){ var x = S.by[k]; return '• ' + k + ': ' + (x.m ? 'روزانہ غلطی ' + N(x.m) : 'غلطی نہیں') + (x.tr >= 5 ? ' · پچھلے دنوں سے بہتر ↑' : x.tr <= -5 ? ' · پچھلے دنوں سے کمزور ↓' : ''); }).join('<br>') : 'ابھی کم ریکارڈ') + '</div></details>';
    H += '<details' + op + '><summary>🕌 <b>حاضری</b>' + (S.m.pct != null ? '<em>' + S.m.pct + '%</em>' : '') + '<i>▾</i></summary><div class="in">'
      + E((A.lbl || ymN(A.ym))) + ': ' + (S.m.n ? 'حاضر ' + N(S.m.p) + ' · آدھی ' + N(S.m.h) + ' · غیر حاضر ' + N(S.m.a) + ' نشستیں' : 'ابھی درج نہیں')
      + (A.lbl ? '' : '<br>' + E(ymN(A.pym)) + ': ' + (pm.n ? N(pm.pct + '%') + ' (حاضر ' + N(pm.p) + ' · غیر حاضر ' + N(pm.a) + ')' : '—'))
      + (function(){ var ab = (D.days || []).filter(function(x){ var r = x.a.filter(function(v){ return v && v !== 'c'; }); return r.length && r.every(function(v){ return v === 'a'; }); }); return ab.length ? '<br>❌ پورے دن غیر حاضر: ' + ab.map(function(x){ return dt(x.d) + (x.w ? ' (' + E(x.w) + ')' : ''); }).join('، ') : ''; })() + '</div></details>';
    H += '<details' + op + '><summary>📖 <b>حفظ کی ترقی</b>' + (S.h.pct != null ? '<em>' + S.h.pct + '%</em>' : '') + '<i>▾</i></summary><div class="in">'
      + (S.h.pct != null ? 'قرآن مجید کا ' + N(S.h.pct + '%') + ' یاد' + (S.h.full ? ' · مکمل پارے ' + N(S.h.full) : '') + (S.h.part ? ' · ادھورے ' + N(S.h.part) : '') : '—')
      + (D.kh ? '<br>🏁 ' + (D.kh.done ? 'الحمدللہ حفظ مکمل' : 'موجودہ رفتار سے ختم کی متوقع تاریخ: ' + dt(D.kh.d) + ' ' + N(D.kh.d.slice(0, 4))) : '') + '</div></details>';
    H += '<details' + op + '><summary>📝 <b>روزانہ ریکارڈ</b><em>' + N((D.days || []).length) + '</em><i>▾</i></summary><div class="in">' + ((D.days || []).map(function(x){
      var six = '<span class="six">' + x.a.map(function(v, i){ return v === 'c' ? '' : '<u class="' + (v || '') + '" title="' + SES[i] + '">' + (v === 'p' ? 'ح' : v === 'h' ? '½' : v === 'a' ? 'غ' : '·') + '</u>'; }).join('') + '</span>';
      return '<div class="day"><h5>' + dt(x.d) + six + '</h5>' + (x.e.length ? x.e.map(function(e){ var k = KN[e.k] || [e.k, '']; return '<div class="e"><b class="' + k[1] + '" style="font-weight:400">' + k[0] + ':</b> ' + E(e.q).replace(/(\d+)/g, '<span class="n">$1</span>') + (e.m ? ' · غلطی ' + N(e.m) : '') + (e.p ? ' · ' + E(e.p) : '') + (e.l ? ' · سنا: ' + E(e.l) : '') + '</div>'; }).join('') : '<div class="e" style="color:#94a3b8">اندراج نہیں</div>') + '</div>';
    }).join('') || 'ابھی ریکارڈ نہیں') + '<div style="font-size:12px;color:#7a6a50">ح = حاضر · ½ = آدھی · غ = غیر حاضر (ہر خانہ ایک نشست)</div></div></details>';
    if(o.btns) H += '<div class="sh">' + o.btns + '</div>';
    if(o.foot) H += '<div class="ft">' + o.foot + '</div>';
    return H + '</div></div>';
  }
  /* ---------------- 🖼️ رنگین تصویر (Canvas) ---------------- */
  var RUN = /([0-9][0-9.,%\/+\-]*%?|[↑↓])/;
  function runs(t){ return String(t).split(RUN).filter(function(x){ return x !== ''; }); }
  function fnt(r, sz, f){ return RUN.test(r) && /^[0-9↑↓]/.test(r) ? '700 ' + Math.round(sz * 0.86) + 'px Arial' : sz + 'px ' + f; }
  function mw(c, t, sz, f){ return runs(t).reduce(function(w, r){ c.font = fnt(r, sz, f); return w + c.measureText(r).width; }, 0); }
  function tx(c, t, xr, y, sz, f, col){   /* دائیں سے بائیں — اردو نستعلیق، ہندسے Arial */
    c.fillStyle = col; c.textBaseline = 'middle'; var x = xr;
    runs(t).forEach(function(r){ c.font = fnt(r, sz, f); var w = c.measureText(r).width, dg = /^[0-9↑↓]/.test(r); c.direction = dg ? 'ltr' : 'rtl'; c.textAlign = dg ? 'left' : 'right'; c.fillText(r, dg ? x - w : x, y); x -= w; });
    return xr - x;
  }
  function txC(c, t, cx, y, sz, f, col){ var w = mw(c, t, sz, f); tx(c, t, cx + w / 2, y, sz, f, col); return w; }
  function wrap(c, t, maxW, sz, f){ var ws = String(t).split(' '), L = [], cur = ''; ws.forEach(function(w){ var n = cur ? cur + ' ' + w : w; if(mw(c, n, sz, f) > maxW && cur){ L.push(cur); cur = w; } else cur = n; }); if(cur) L.push(cur); return L; }
  function rr(c, x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function img(src){ return new Promise(function(res){ if(!src) return res(null); var i = new Image(); i.onload = function(){ res(i); }; i.onerror = function(){ res(null); }; i.src = src; }); }
  /* MD0512SA201 (مالک کا حکم): تصویر کا اور فریم کا پس منظر ایک ہی — فریم کا خالی حصہ تصویر کے اپنے کنارے کے رنگ سے بھرتا ہے (قطار بہ قطار)، الگ گریڈیئنٹ نہیں */
  function frame(im, W, H){
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    var k = Math.min(W / im.width, H / im.height), dw = im.width * k, dh = im.height * k, dx = (W - dw) / 2;
    var NR = 100, NC = 40, sc = document.createElement('canvas'); sc.width = NC; sc.height = NR; var sx = sc.getContext('2d'); sx.drawImage(im, 0, 0, NC, NR);
    var d = sx.getImageData(0, 0, NC, NR).data, rows = [], r, i, j, t, e;
    function px(x, y){ var o = (y * NC + x) * 4; return [d[o], d[o + 1], d[o + 2]]; }
    for(r = 0; r < NR; r++){ var L = [0, 0, 0], R = [0, 0, 0];
      for(i = 0; i < 3; i++){ for(j = 0; j < 3; j++){ L[j] += px(i, r)[j] / 3; R[j] += px(NC - 1 - i, r)[j] / 3; } }
      rows.push([(L[0] + R[0]) / 2, (L[1] + R[1]) / 2, (L[2] + R[2]) / 2]); }
    var LIM = Math.floor(NR * 0.6);   /* نیچے کندھے / کپڑے آ جاتے ہیں — وہاں آخری صاف رنگ ہی جاری رکھیں */
    for(r = LIM; r < NR; r++) rows[r] = rows[LIM - 1];
    var sm = rows.map(function(v, y){ var a = [0, 0, 0], n = 0; for(t = -3; t <= 3; t++){ e = rows[Math.max(0, Math.min(NR - 1, y + t))]; a[0] += e[0]; a[1] += e[1]; a[2] += e[2]; n++; } return [a[0] / n, a[1] / n, a[2] / n]; });
    for(var y = 0; y < H; y++){ var ri = Math.max(0, Math.min(NR - 1, Math.floor(y / dh * NR))), v = sm[ri]; c.fillStyle = 'rgb(' + Math.round(v[0]) + ',' + Math.round(v[1]) + ',' + Math.round(v[2]) + ')'; c.fillRect(0, y, W, 1.5); }
    c.drawImage(im, dx, 0, dw, dh);
    return cv;
  }
  function fit(el){   /* poster HTML کی تصویر: وہی فریم والا عمل */
    try{ var p = el.parentNode, W = (p.offsetWidth || 112) * 2, H = (p.offsetHeight || 132) * 2; var cv = frame(el, W, H);
      p.style.backgroundImage = 'url(' + cv.toDataURL('image/jpeg', 0.92) + ')'; p.style.backgroundSize = '100% 100%'; p.style.backgroundRepeat = 'no-repeat'; el.remove(); }catch(x){}
  }
  async function png(D, scale){
    css(); scale = scale || 1;
    try{ await Promise.all([document.fonts.load('40px MDPN'), document.fonts.load('40px MDPK')]); }catch(e){}
    var O = 'data:image/svg+xml;utf8,', IO = await img(O + encodeURIComponent(orn())), IM = await img(O + encodeURIComponent(mosque()));
    var s = D.s || {}, A = D.at || {}, S = sum(D), PH = await img(s.ph), K = khParts(D), W = 1080, M = 36, CW = W - 2 * M, F = 'MDPN', FK = 'MDPK';
    var c0 = document.createElement('canvas').getContext('2d'), tipL = S.tip ? wrap(c0, S.tip, CW - 150, 36, F) : [];
    var HH = 350, PW = 250, PHh = 250, px = W - M - 36 - PW, areaR = px - 34, areaL = M + 40, areaW = areaR - areaL;
    var info = [s.roll ? 'رول ' + s.roll : '', s.cls || ''].filter(Boolean).join(' - ') + (s.ust ? ' · ' + s.ust : ''), infoL = wrap(c0, info, areaW, 36, F).slice(0, 2);
    var rkH = 92 + 3 * 92 + 30 + (tipL.length ? tipL.length * 54 + 40 : 0), FH = 130;
    var H = M + HH + 235 + 30 + 220 + 30 + rkH + 30 + FH + M;
    var cv = document.createElement('canvas'); cv.width = W * scale; cv.height = H * scale; var c = cv.getContext('2d'); c.scale(scale, scale);
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f7e9c8'); g.addColorStop(1, '#efd9a4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.shadowColor = 'rgba(90,10,20,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, M, M, CW, H - 2 * M, 48); c.fillStyle = '#fff8e6'; c.fill(); c.restore();
    c.save(); rr(c, M, M, CW, H - 2 * M, 48); c.clip();
    /* سرخ پٹی (نیچے سے خمدار) */
    var hg = c.createRadialGradient(M + CW * .3, M, 20, M + CW * .3, M, CW); hg.addColorStop(0, '#b3121f'); hg.addColorStop(1, RED);
    c.beginPath(); c.moveTo(M, M); c.lineTo(W - M, M); c.lineTo(W - M, M + HH - 50); c.quadraticCurveTo(W / 2, M + HH + 20, M, M + HH - 50); c.closePath(); c.fillStyle = hg; c.fill();
    c.beginPath(); c.moveTo(W - M, M + HH - 50); c.quadraticCurveTo(W / 2, M + HH + 20, M, M + HH - 50); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke();
    if(IO){ c.globalAlpha = .9; c.drawImage(IO, W - M - 150, M - 60, 210, 210); c.drawImage(IO, M - 60, M - 60, 210, 210); c.globalAlpha = 1; }
    if(IM) c.drawImage(IM, M + 24, M + HH - 60 - 150, 240, 150);
    /* نیچے کی سرخ پٹی */
    var fy = H - M - FH; c.fillStyle = RED2; c.fillRect(M, fy, CW, FH); c.fillStyle = GOLD; c.fillRect(M, fy, CW, 6);
    if(IO){ c.globalAlpha = .9; c.drawImage(IO, W - M - 150, fy + FH - 150, 210, 210); c.drawImage(IO, M - 60, fy + FH - 150, 210, 210); c.globalAlpha = 1; }
    c.restore();
    c.lineWidth = 8; c.strokeStyle = GOLD; rr(c, M, M, CW, H - 2 * M, 48); c.stroke(); c.lineWidth = 3; c.strokeStyle = RED; rr(c, M + 6, M + 6, CW - 12, H - 2 * M - 12, 42); c.stroke();
    var tw = mw(c, D.mad || 'مدرسہ', 70, FK); txC(c, D.mad || 'مدرسہ', W / 2, M + 92, tw > CW - 460 ? 56 : 70, FK, GOLD2);
    txC(c, 'کارکردگی رپورٹ · ' + (A.lbl || ymN(A.ym)), W / 2, M + 175, 38, F, '#fff');
    /* تصویر — سنہری فریم، پوری تصویر (کٹتی نہیں) */
    var py = M + HH - 70;
    c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 18; rr(c, px - 10, py - 10, PW + 20, PHh + 20, 36); c.fillStyle = GOLD; c.fill(); c.restore();
    rr(c, px - 4, py - 4, PW + 8, PHh + 8, 32); c.fillStyle = RED; c.fill();
    c.save(); rr(c, px, py, PW, PHh, 28); c.clip(); var pg = c.createLinearGradient(0, py, 0, py + PHh); pg.addColorStop(0, '#5aa9e6'); pg.addColorStop(1, '#e8f4fd'); c.fillStyle = pg; c.fillRect(px, py, PW, PHh);
    if(PH){ c.drawImage(frame(PH, PW * 2, PHh * 2), px, py, PW, PHh); }
    else { c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(px + PW / 2, py + 120, 50, 0, 7); c.fill(); c.beginPath(); c.ellipse(px + PW / 2, py + 270, 95, 80, 0, Math.PI, 0); c.fill(); }
    c.restore();
    /* نام + ولدیت + رول */
    var y = M + HH + 55, nsz = 92; while(nsz > 44 && mw(c, s.n || '', nsz, FK) > areaW) nsz -= 4;
    tx(c, s.n || '', areaR, y, nsz, FK, '#6b0f1a');
    y += 84; if(s.w) tx(c, 'ولد ' + s.w, areaR, y, 54, FK, '#8b1a24');
    y += 66; infoL.forEach(function(l){ tx(c, l, areaR, y, 36, F, '#4a2c20'); y += 50; });
    /* تین خانے */
    var ty = M + HH + 235 + 30, th = 220, gap = 18, tiles = [['🏆', S.m.pct != null ? S.m.pct + '%' : '—', 'حاضری']];
    if(S.paras != null) tiles.push(['📖', S.paras, 'پارے یاد']); if(K) tiles.push(['🏁', K.big, K.lbl]);
    var tl = (CW - 80 - gap * (tiles.length - 1)) / tiles.length, tx0 = W - M - 40;
    tiles.forEach(function(t, i){ var x = tx0 - tl - i * (tl + gap); rr(c, x, ty, tl, th, 30); var tg = c.createLinearGradient(0, ty, 0, ty + th); tg.addColorStop(0, '#fffdf5'); tg.addColorStop(1, '#fbeec8'); c.fillStyle = tg; c.fill(); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke();
      c.font = '60px Arial'; c.textAlign = 'center'; c.direction = 'ltr'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(t[0], x + tl / 2, ty + 48);
      c.font = '800 66px Arial'; c.fillStyle = '#2b1a14'; c.fillText(t[1], x + tl / 2, ty + 120);
      txC(c, t[2], x + tl / 2, ty + 183, 36, F, '#6b0f1a'); });
    /* سبق / سبقی / منزل */
    var ry = ty + th + 30, bx = M + 36, bw = CW - 72;
    c.save(); rr(c, bx, ry, bw, rkH, 34); c.fillStyle = '#fffdf5'; c.fill(); c.clip(); var rg = c.createLinearGradient(0, ry, 0, ry + 92); rg.addColorStop(0, RED2); rg.addColorStop(1, '#6f0914'); c.fillStyle = rg; c.fillRect(bx, ry, bw, 92); c.restore();
    c.lineWidth = 5; c.strokeStyle = GOLD; rr(c, bx, ry, bw, rkH, 34); c.stroke();
    var tw2 = tx(c, '📈 سبق · سبقی · منزل', bx + bw - 34, ry + 48, 42, FK, '#fff');
    tx(c, '(' + (D.rk && D.rk.lbl ? D.rk.lbl : 'پچھلے ' + ((D.rk && D.rk.d) || 10) + ' دن') + ')', bx + bw - 34 - tw2 - 14, ry + 50, 32, F, GOLD2);
    var by = ry + 92 + 54;
    ORD.forEach(function(k){ var r = S.by[k], isW = S.w && S.w.k === k, tr0 = bx + bw - 34 - 120, tl2 = bx + 190;
      tx(c, k, bx + bw - 34, by, 46, F, '#2b1a14');
      rr(c, tl2, by - 15, tr0 - tl2, 30, 15); c.fillStyle = '#e4dccb'; c.fill();
      if(r){ var n10 = T10(r.p), cc = { g: ['#4ade80', '#16a34a'], y: ['#fde047', '#ca8a04'], r: ['#f87171', '#dc2626'] }[C10(n10)], L = (tr0 - tl2) * n10 / 10, gg = c.createLinearGradient(tr0 - L, 0, tr0, 0); gg.addColorStop(0, cc[0]); gg.addColorStop(1, cc[1]);
        rr(c, tr0 - L, by - 15, L, 30, 15); c.fillStyle = gg; c.fill();
        c.font = '800 38px Arial'; c.fillStyle = '#2b1a14'; c.textAlign = 'left'; c.direction = 'ltr'; c.textBaseline = 'middle'; c.fillText(n10 + '/10' + (isW ? ' ↓' : S.b && S.b.k === k ? ' ↑' : ''), bx + 30, by + 2); }
      else tx(c, 'کم ریکارڈ', tl2 + 150, by, 30, F, '#94a3b8');
      by += 92; });
    if(tipL.length){ var tp = by - 40, th2 = tipL.length * 54 + 26; rr(c, bx + 26, tp, bw - 52, th2, 22); c.fillStyle = S.weak ? '#fff3cf' : '#e9f7e6'; c.fill(); c.lineWidth = 3; c.strokeStyle = S.weak ? '#e8c36a' : '#9fd89a'; c.stroke();
      tipL.forEach(function(l, i){ tx(c, l, bx + bw - 52, tp + 42 + i * 54, 36, F, S.weak ? '#6b3a0a' : '#14532d'); }); }
    var ft = 'آخری اپڈیٹ: ' + ddmm() + ' · رپورٹ صرف آپ کے بچے کے لیے۔', fsz = 38; while(fsz > 26 && mw(c, ft, fsz, F) > CW - 330) fsz -= 2;
    txC(c, ft, W / 2, fy + FH / 2 + 6, fsz, F, GOLD2);
    return new Promise(function(res){ cv.toBlob(function(b){ res(b); }, 'image/png'); });
  }
  async function share(D, fname){
    var b = await png(D, 1), f = new File([b], (fname || 'report') + '.png', { type: 'image/png' });
    try{ if(navigator.canShare && navigator.canShare({ files: [f] })){ await navigator.share({ files: [f], title: (D.s && D.s.n) || '' }); return 'shared'; } }catch(e){ if(e && e.name === 'AbortError') return 'cancel'; }
    var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); URL.revokeObjectURL(a.href); }, 4000); return 'saved';
  }

  /* 📣 MD0512SA191 (مالک کا حکم): والدین کو «پہلی اطلاع» کا پوسٹر — مدرسے کا نام، «محترم <والد> صاحب»، بیٹے کا نام، تین فائدے، «کوئی ایپ انسٹال نہیں»، جی ہاں / جی نہیں۔ صرف تصویر (لنک اور پن پیغام میں جاتے ہیں، پوسٹر پر نہیں) */
  async function invite(o){
    css(); try{ await Promise.all([document.fonts.load('40px MDPN'), document.fonts.load('40px MDPK')]); }catch(e){}
    var W = 1080, M = 44, CW = W - 2 * M, F = 'MDPN', FK = 'MDPK', c0 = document.createElement('canvas').getContext('2d');
    var father = String(o.father || '').trim(), kid = String(o.name || '');
    var intro = 'آپ کا بیٹا ' + kid + ' ہمارے مدرسے میں زیر تعلیم ہے۔ ہم نے بچوں کے حفظ اور ان کی کارکردگی ہر وقت آپ کے سامنے پیش کرنے کے لیے ایک سافٹ ویئر بنوایا ہے۔';
    var iL = wrap(c0, intro, CW - 130, 38, F);
    var pts = ['📖 حفظ، سبق، سبقی اور منزل کی تازہ رپورٹ', '🕌 روزانہ کی حاضری — گھر بیٹھے', '📲 کوئی ایپ انسٹال نہیں، کوئی ڈاؤن لوڈ نہیں — صرف لنک دبائیں'];
    var H = M + 250 + 120 + 90 + iL.length * 62 + 40 + pts.length * 84 + 50 + 230 + 70 + M;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d9f2df'); g.addColorStop(1, '#bfe6c9'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.shadowColor = 'rgba(6,95,70,.22)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, M, M, CW, H - 2 * M, 48); c.fillStyle = '#f7fcf8'; c.fill(); c.restore();
    c.save(); rr(c, M, M, CW, H - 2 * M, 48); c.clip(); var bg = c.createLinearGradient(M, M, W - M, M + 250); bg.addColorStop(0, '#065f46'); bg.addColorStop(1, '#0f8a5f'); c.fillStyle = bg; c.fillRect(M, M, CW, 250); c.restore();
    c.lineWidth = 3; c.strokeStyle = '#a7d8b5'; rr(c, M, M, CW, H - 2 * M, 48); c.stroke();
    var mw0 = mw(c, o.mad || 'مدرسہ', 64, FK), sz = mw0 > CW - 80 ? 50 : 64;
    txC(c, o.mad || 'مدرسہ', W / 2, M + 100, sz, FK, '#fff');
    txC(c, '🌟 والدین کے لیے خوشخبری', W / 2, M + 190, 40, F, 'rgba(255,255,255,.95)');
    var y = M + 250 + 110;
    txC(c, 'محترم ' + (father ? father + ' صاحب' : 'والد صاحب'), W / 2, y, 56, FK, '#065f46');
    y += 40;
    iL.forEach(function(l){ y += 62; txC(c, l, W / 2, y, 38, F, '#334155'); });
    y += 40;
    pts.forEach(function(t){ y += 20; rr(c, M + 40, y, CW - 80, 66, 33); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#bfe3c9'; c.stroke(); var f2 = mw(c, t, 32, F) > CW - 160 ? 27 : 32; txC(c, t, W / 2, y + 40, f2, F, '#065f46'); y += 64; });
    y += 60;
    txC(c, 'کیا آپ یہ سہولت استعمال کرنا چاہتے ہیں؟', W / 2, y, 40, FK, '#065f46');
    y += 40; var bw = (CW - 120) / 2;
    rr(c, W - M - 40 - bw, y, bw, 96, 48); c.fillStyle = '#16a34a'; c.fill(); txC(c, '✅ جی ہاں', W - M - 40 - bw / 2, y + 58, 44, FK, '#fff');
    rr(c, M + 40, y, bw, 96, 48); c.fillStyle = '#dc2626'; c.fill(); txC(c, '❌ جی نہیں', M + 40 + bw / 2, y + 58, 44, FK, '#fff');
    y += 150; txC(c, '👇 لنک اور پن نیچے پیغام میں ہے — لنک کھول کر «جی ہاں / جی نہیں» دبائیں', W / 2, y, 28, F, '#475569');
    return new Promise(function(res){ cv.toBlob(function(b){ res(b); }, 'image/png'); });
  }
  window.MDPoster = { fit: fit, css: css, html: html, png: png, share: share, sum: sum, invite: invite };
})();
