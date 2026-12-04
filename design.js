/* Drappr AI v8: professional design layer. Styles and icons only; the app logic is untouched. */
const _f=document.createElement('link');_f.rel='stylesheet';_f.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';document.head.appendChild(_f);
const LOGO='<svg class="dr-logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0F172A"/><circle cx="9" cy="23" r="2.6" fill="#fff"/><path d="M9 23c0-8 14-4 14-12" stroke="#2DD4BF" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="23" cy="9.5" r="3" fill="#2DD4BF"/></svg>';
const ICON={shipper:'<svg class="dr-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
 driver:'<svg class="dr-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5h11v10h-11zM13.5 10h4.2l3.3 3.3v3.2h-7.5z"/><circle cx="7" cy="17.8" r="1.9" fill="#fff"/><circle cx="17" cy="17.8" r="1.9" fill="#fff"/></svg>'};
const ART='<svg class="dr-art" viewBox="0 0 600 420" fill="none" aria-hidden="true"><g stroke="#ffffff" stroke-opacity=".06"><path d="M0 70H600M0 150H600M0 230H600M0 310H600M90 0V420M210 0V420M330 0V420M450 0V420"/></g><path d="M40 360C140 360 150 250 250 250S360 330 430 220 520 90 570 70" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 10"/><circle cx="40" cy="360" r="9" fill="#0B1220" stroke="#fff" stroke-width="3"/><circle cx="570" cy="70" r="11" fill="#2DD4BF"/><circle cx="570" cy="70" r="22" stroke="#2DD4BF" stroke-opacity=".35" stroke-width="2"/></svg>';
const LOAD=`<div class="dl"><div class="dl-brand">${LOGO}<span>Drappr AI</span></div>
<svg viewBox="0 0 400 200" fill="none"><g stroke="#ffffff" stroke-opacity=".05"><path d="M0 50H400M0 100H400M0 150H400M80 0V200M160 0V200M240 0V200M320 0V200"/></g>
<path id="dlp" d="M24 160C96 160 96 64 168 80S256 148 300 96 360 36 376 44" stroke="#223049" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"/>
<path class="dl-path" d="M24 160C96 160 96 64 168 80S256 148 300 96 360 36 376 44"/>
<circle cx="24" cy="160" r="7" fill="#0B1220" stroke="#fff" stroke-width="3"/><circle cx="376" cy="44" r="8" fill="#2DD4BF"/><circle class="dl-dot" r="6.5" fill="#fff" cx="24" cy="160"/></svg>
<p>Preparing your region</p></div>`;
function playLoad(){const d=$('#drive');d.innerHTML=LOAD;const p=d.querySelector('#dlp'),q=d.querySelector('.dl-path'),c=d.querySelector('.dl-dot'),L=p.getTotalLength(),t0=performance.now(),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 q.style.strokeDasharray=L;q.style.strokeDashoffset=L;
 (function f(now){const t=red?1:Math.min(1,(now-t0)/2300),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,pt=p.getPointAtLength(L*e);
  q.style.strokeDashoffset=L*(1-e);c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y);if(t<1)requestAnimationFrame(f)})(t0)}
const css=document.createElement('style');css.textContent=`
:root{--ink:#0F172A;--ink2:#1E293B;--mut:#64748B;--line:#E5E7EB;--bg:#F5F6F8;--teal:#0E9F8E;--soft:#F8FAFC}
body,button,input,select{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important}
h1,h2,h3,.head{font-family:Inter,system-ui,sans-serif!important;letter-spacing:-.02em;font-weight:700}
.dr-logo{width:30px;height:30px;flex:none}.dr-ic{width:26px;height:26px;display:block;margin-bottom:10px}
#p1>div:first-child{background:radial-gradient(900px 520px at 15% 0,#16344d 0,#0B1220 68%)!important}
#p1>div:first-child>div:first-child{display:none}
#p1>div:first-child h1{font-size:30px!important;display:flex;align-items:center;gap:12px;font-weight:700;letter-spacing:-.02em}
#p1>div:first-child h1 .text-amber,#sheet>header .text-amber{color:#2DD4BF!important}
#p1>div:first-child p.head{font-size:42px!important;line-height:1.08!important;font-weight:700;max-width:12em}
#p1>div:first-child p:not(.head){color:#94A3B8!important;font-size:16px;line-height:1.6;max-width:30em}
.dr-art{position:absolute;right:-20px;top:17%;width:min(500px,94%);opacity:.9;pointer-events:none}
#p1>div:first-child>*:not(.dr-art){position:relative;z-index:1}
#p1>.bg-fog{background:var(--bg)!important}
#f1{background:#fff;border-radius:20px;padding:26px;box-shadow:0 1px 2px rgba(16,24,40,.06),0 12px 32px rgba(16,24,40,.08)}
#f1>h2{display:flex;align-items:center;gap:10px;font-size:26px!important;font-weight:700}
#f1>h2 .text-amber{color:var(--teal)!important}
@media(min-width:1024px){#f1>h2{display:none!important}}
#veh{font-size:15px!important}
.lbl{font-size:13px!important;font-weight:600!important;color:#344054!important;margin-bottom:6px!important}
.in{height:48px;border-radius:12px!important;border:1px solid #D0D5DD!important;background:#fff!important;padding:0 14px!important;font-size:16px!important;color:var(--ink)!important;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.in:focus{outline:none!important;border-color:var(--teal)!important;box-shadow:0 0 0 4px rgba(14,159,142,.16)!important}
.btn{background:var(--ink)!important;color:#fff!important;height:52px;border-radius:12px!important;font-size:16px!important;font-weight:600!important;letter-spacing:0;padding:0 18px!important;transition:background .15s,transform .05s}
.btn:hover{background:var(--ink2)!important;filter:none!important}.btn:active{transform:scale(.99)}.btn:disabled{background:#CBD5E1!important;opacity:1!important}
.btn2{background:#fff;border:1px solid #D0D5DD!important;color:var(--ink)!important;border-radius:12px!important;font-weight:600;transition:background .15s}.btn2:hover{background:var(--soft)!important}
.role{background:#fff!important;border:1.5px solid #D0D5DD!important;border-radius:14px!important;padding:14px!important;position:relative;transition:border-color .15s,box-shadow .15s}
.role b.head{font-size:15px!important;font-weight:650;letter-spacing:-.01em;line-height:1.25}.role span{color:var(--mut)!important;font-size:12.5px!important}
.role.border-amber{border-color:var(--ink)!important;box-shadow:0 0 0 4px rgba(15,23,42,.07)}
.role.border-amber::after{content:"\\2713";position:absolute;top:10px;right:10px;width:20px;height:20px;border-radius:50%;background:var(--ink);color:#fff;font-size:12px;display:grid;place-items:center}
#drv{border-radius:14px!important;border-color:var(--line)!important}
#sheet{background:#fff!important;box-shadow:0 -10px 40px rgba(15,23,42,.2)!important}
@media(min-width:1024px){#sheet{border-radius:20px!important}}
#sheet>header{background:#fff!important;color:var(--ink)!important;border-bottom:1px solid #EEF0F3;padding:12px 16px!important}
#sheet>header>b{display:flex;align-items:center;gap:8px;font-size:18px!important;font-weight:700}
#sheet>header .dr-logo{width:26px;height:26px}
#ctry{background:#F2F4F7;border-radius:999px;padding:5px 11px;font-size:12px!important;font-weight:600;color:#344054}
@media(max-width:1023px){#sheet>header::before{content:"";position:absolute;top:5px;left:50%;width:38px;height:4px;border-radius:4px;background:#D0D5DD;transform:translateX(-50%)}}
#pn1>h2,#pn2>h2,#pe>h2{font-size:22px!important;line-height:28px!important}
#sheet .bg-white,#sheet .bg-fog{background:var(--soft)!important;border:1px solid #EEF0F3;border-radius:14px!important;box-shadow:none}
#sheet .bg-white.rounded-lg:not(.p-3):not(.p-2){border-radius:14px!important}
#bids>li{background:#fff!important;border-radius:14px!important;box-shadow:0 1px 2px rgba(16,24,40,.06)}
#pn3>div.bg-ink{background:linear-gradient(135deg,#0F172A,#1E293B)!important;border:0!important;border-radius:16px!important;padding:16px!important}
#nDist{color:#fff!important;font-weight:700}#nArrow{color:#2DD4BF!important}#nBar{background:var(--teal)!important}
#qTot,#bOffer{font-weight:700}
#toast{background:var(--ink)!important;border-radius:12px!important;font-size:14px;max-width:88vw;box-shadow:0 10px 30px rgba(15,23,42,.3)}
#drive{background:radial-gradient(1100px 600px at 70% 15%,#16344d 0,#0B1220 62%)!important;perspective:none!important}
.dl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;color:#fff}
.dl svg:not(.dr-logo){width:min(80vw,440px);height:auto;overflow:visible}
.dl-brand{display:flex;align-items:center;gap:10px;font-size:22px;font-weight:700;letter-spacing:-.02em}
.dl-path{stroke:#2DD4BF;stroke-width:3.2;stroke-linecap:round}
.dl p{font-size:14px;color:#94A3B8;font-weight:500;letter-spacing:.04em;text-transform:uppercase}
`;
document.head.appendChild(css);
document.querySelectorAll('.role').forEach(b=>b.insertAdjacentHTML('afterbegin',ICON[b.dataset.role]));
document.querySelectorAll('#p1>div:first-child h1,#sheet>header>b,#f1>h2').forEach(h=>h.insertAdjacentHTML('afterbegin',LOGO));
$('#p1>div:first-child').insertAdjacentHTML('beforeend',ART);
$('#phone').placeholder='300 1234567';
playLoad();
new MutationObserver(()=>{if(!$('#drive').classList.contains('hidden'))playLoad()}).observe($('#drive'),{attributes:true,attributeFilter:['class']});
