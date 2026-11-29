/* Drappr AI v7: real-speed navigation + Live GPS, named pickup/drop points, accept-load flow, return trip with stops */
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const nearIdx=(co,p)=>{let bi=0,bd=1e18;co.forEach((c,i)=>{const d=(c[0]-p[0])**2+(c[1]-p[1])**2;if(d<bd){bd=d;bi=i}});return bi};

/* Escrow, then navigation */
startNav=function(price){clearInterval(S.rt);S.price=price;$('#pn2').classList.add('hidden');const fee=Math.round(price*.06);
 pe.innerHTML=`<h2 class="text-3xl font-bold">Secure the payment</h2>
  <div class="space-y-1 rounded-lg bg-white p-4 text-sm"><div class="flex justify-between"><span>Agreed price</span><b>${fmt(price)}</b></div>
  <div class="flex justify-between"><span>Platform fee (6%)</span><b>${fmt(fee)}</b></div>
  ${S.role==='shipper'?'':`<div class="flex justify-between border-t pt-1"><span>You receive</span><b class="text-teal">${fmt(price-fee)}</b></div>`}</div>
  <p class="text-sm text-slate-600">The shipper deposits the full amount. It stays locked until delivery is confirmed, so the carrier is sure of payment and the shipper pays only for completed work.</p>
  <p class="text-xs text-slate-500">Prototype: no real money moves.</p><button id="escGo" class="btn w-full">Deposit to escrow</button>`;
 pe.classList.remove('hidden');
 $('#escGo').onclick=()=>{$('#escGo').disabled=true;$('#escGo').textContent='Held in escrow ✔';
  setTimeout(()=>{pe.classList.add('hidden');$('#pn3').classList.remove('hidden');
   runNav({co:S.coords,steps:S.steps,label:'Offer accepted at '+fmt(price)+'. Your driver is on the way.',done:()=>arrival()})},900)}};

/* Navigation engine: real speed by default, x10 / x40 + skip for demos, Live GPS from the phone */
S.mul=S.mul||1;
function runNav(o){
 const co=o.co,cum=[0];for(let i=1;i<co.length;i++)cum.push(cum[i-1]+hav(co[i-1],co[i]));const total=cum[cum.length-1]||1;
 const st=o.steps.map(s=>({t:s.t,i:nearIdx(co,s.loc),stop:s.stop}));
 if(S.watch!=null){navigator.geolocation.clearWatch(S.watch);S.watch=null}S.stopSim=false;
 if(S.tm)S.tm.remove();
 const el=document.createElement('div');el.className='truck-pin';el.textContent='🚚';
 const tm=S.tm=new maplibregl.Marker({element:el}).setLngLat(co[0]).addTo(map);
 S.lineR=line(co);S.lineD=line([]);map.getSource('route').setData(S.lineR);map.getSource('done').setData(S.lineD);
 map.setPaintProperty('rd','line-color','#9fb3c0');
 const real=S.sec||total/15,mps0=total/real,cl=Math.cos(co[0][1]*Math.PI/180),avg=mps0*3.6;
 const zt=()=>clamp(Math.log2(156543*cl*90/(mps0*S.mul)),10.5,16.8),pt=()=>S.z>14?60:S.z>12.5?45:30;
 S.z=zt();S.hd=null;S.skipD=0;$('#nStat').textContent=o.label;
 let x=$('#nX');if(!x){x=document.createElement('p');x.id='nX';x.className='text-xs text-slate-500';$('#nStat').after(x)}
 const note=()=>{x.textContent=S.mul===1?`Real speed. This ${(total/1000).toFixed(0)} km trip takes about ${Math.floor(real/3600)} h ${Math.round(real%3600/60)} min. Use ×10, ×40 or Skip to move faster.`:`Demo ×${S.mul}. Real trip time: ${Math.floor(real/3600)} h ${Math.round(real%3600/60)} min.`};note();
 const row=(id,after)=>{let r=$('#'+id);if(!r){r=document.createElement('div');r.id=id;r.className='flex gap-2';after.after(r)}return r};
 const sb=row('spdBtns',x),kb=row('skipBtns',sb);
 if(!sb.children.length){[['Real speed',1],['×10',10],['×40',40]].forEach(([t,v])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.v=v;b.className='btn2 flex-1 !py-1.5 text-sm';
  b.onclick=()=>{S.mul=v;note();sb.querySelectorAll('button').forEach(q=>q.style.background=+q.dataset.v===v?'#F5A524':'')};sb.appendChild(b)})}
 sb.querySelectorAll('button').forEach(q=>q.style.background=+q.dataset.v===S.mul?'#F5A524':'');
 if(!kb.children.length){[['Skip 5 km',()=>S.skipD=5000],['Skip to end',()=>S.skipD=1e9],['📍 Live GPS',null]].forEach(([t,f],i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className='btn2 flex-1 !py-1.5 text-sm';if(f)b.onclick=f;kb.appendChild(b)})}
 const gb=kb.lastChild;gb.textContent='📍 Live GPS';
 const bn=$('#nDist').parentElement;bn.style.position='relative';let lv=$('#nLive');if(!lv){bn.insertAdjacentHTML('beforeend','<span id="nLive" style="position:absolute;right:12px;top:10px;font-size:11px;font-weight:700;letter-spacing:.08em;color:#fff;border-radius:999px;padding:2px 8px"></span>');lv=$('#nLive')}
 const badge=g=>{lv.textContent=g?'● LIVE GPS':'▶ DEMO';lv.style.background=g?'#d6262c':'#64748b'};badge(false);
 const live=()=>{if(!navigator.geolocation)return T('GPS is not available on this device.');
  if(S.watch!=null){navigator.geolocation.clearWatch(S.watch);S.watch=null;gb.textContent='📍 Live GPS';badge(false);return T('Live GPS stopped.')}
  S.stopSim=true;gb.textContent='■ Stop GPS';badge(true);T('Allow location access and keep this screen on.',4000);let prev=null;
  S.watch=navigator.geolocation.watchPosition(g=>{const c=[g.coords.longitude,g.coords.latitude];
   let hd=g.coords.heading;if((hd==null||isNaN(hd))&&prev&&hav(prev,c)>4)hd=bearing(prev,c);if(hd==null||isNaN(hd))hd=S.hd||0;if(!prev||hav(prev,c)>4)prev=c;
   S.hd=S.hd==null?hd:S.hd+((((hd-S.hd+540)%360)-180)*.35);
   tm.setLngLat(c);map.easeTo({center:c,bearing:S.hd,pitch:60,zoom:17,padding:camPad(),duration:900,easing:t=>t});
   const i=nearIdx(co,c),off=hav(co[i],c),dd=cum[i];
   $('#nSpd').textContent=g.coords.speed!=null?Math.round(g.coords.speed*3.6)+' km/h':'—';
   $('#nPct').textContent=Math.round(dd/total*100)+'%';$('#nRem').textContent=((total-dd)/1000).toFixed(1)+' km';$('#nBar').style.width=dd/total*100+'%';
   if(off>80){$('#nTxt').textContent='Off route ('+Math.round(off)+' m). Head back to the line.';$('#nDist').textContent='⚠'}
   else{const k=st.findIndex(s=>s.i>i),s=st[k<0?st.length-1:k],dn=Math.max(0,cum[s.i]-dd);$('#nTxt').textContent=s.t;$('#nDist').textContent=dn>=1000?(dn/1000).toFixed(1)+' km':Math.round(dn/10)*10+' m'}
  },()=>T('Allow location access for live GPS.'),{enableHighAccuracy:true,maximumAge:1000,timeout:20000})};
 gb.onclick=live;
 map.jumpTo({center:co[0],zoom:S.z,pitch:pt(),padding:camPad()});
 let D=0,last=performance.now(),hold=0,f=0;const startAt=last+1200,seen=new Set();
 (function frame(now){
  if(S.stopSim)return;
  const dt=now-last;last=now;if(S.skipD){D=clamp(D+S.skipD,0,total);S.skipD=0}
  if(now>=startAt&&now>=hold)D=clamp(D+dt/1000*mps0*S.mul,0,total);
  const p=D/total,d=D;let lo=0,hi=cum.length-1;while(lo<hi-1){const m=(lo+hi)>>1;cum[m]<=d?lo=m:hi=m}
  const sl=(cum[hi]-cum[lo])||1,fr=(d-cum[lo])/sl,pos=[co[lo][0]+(co[hi][0]-co[lo][0])*fr,co[lo][1]+(co[hi][1]-co[lo][1])*fr],tb=bearing(co[lo],co[hi]);
  S.hd=S.hd==null?tb:S.hd+((((tb-S.hd+540)%360)-180)*.06);S.z+=(zt()-S.z)*.05;
  tm.setLngLat(pos);map.jumpTo({center:pos,bearing:S.hd,pitch:pt(),zoom:S.z,padding:camPad()});
  if(f++%5===0){S.lineD=line(co.slice(0,lo+1).concat([pos]));map.getSource('done').setData(S.lineD)}
  const hit=st.findIndex((s,i)=>s.stop&&s.i<=lo&&!seen.has(i));
  if(hit>=0&&p<1){seen.add(hit);hold=now+1800;$('#nTxt').textContent='Now: '+st[hit].t;$('#nDist').textContent='Stop'}
  else{let k=0;st.forEach((s,i)=>{if(s.i<=lo)k=i});const nx=Math.min(k+1,st.length-1),dn=Math.max(0,cum[st[nx].i]-d);
   if(now>=hold){$('#nTxt').textContent=p>=1?'You have arrived':st[nx].t;$('#nDist').textContent=p>=1?'Arrived':(dn>=1000?(dn/1000).toFixed(1)+' km':Math.round(dn/10)*10+' m')}}
  $('#nBar').style.width=p*100+'%';$('#nPct').textContent=Math.round(p*100)+'%';$('#nRem').textContent=((total-d)/1000).toFixed(1)+' km';
  $('#nSpd').textContent=p>=1?'0 km/h':Math.round(avg*(.9+.2*Math.sin(now/900)))+' km/h';
  if(p>=1){lv.remove();map.easeTo({pitch:0,zoom:Math.min(S.z,11),duration:1500});if(o.done)o.done();return}
  requestAnimationFrame(frame)})(performance.now());
}

/* HD vector map (OpenFreeMap) + style switcher: Map / Satellite / Classic */
const RASTER=(t,a)=>({version:8,sources:{r:{type:'raster',tiles:[t],tileSize:256,maxzoom:19,attribution:a}},layers:[{id:'r',type:'raster',source:'r'}]});
const STYLES={vector:'https://tiles.openfreemap.org/styles/liberty',sat:RASTER('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}','Imagery © Esri'),classic:RASTER('https://tile.openstreetmap.org/{z}/{x}/{y}.png','© OpenStreetMap contributors')};
const STYLE_LABEL={vector:'🗺 Map',sat:'🛰 Satellite',classic:'🧭 Classic'};
function addRouteLayers(){
 if(!map.getSource('route')){map.addSource('route',{type:'geojson',data:S.lineR||line([])});map.addSource('done',{type:'geojson',data:S.lineD||line([])});
  const sym=(map.getStyle().layers.find(l=>l.type==='symbol')||{}).id;
  [['rc','route',{'line-color':'#0b1a24','line-width':10,'line-opacity':.85}],['rl','route',{'line-color':'#12A594','line-width':6}],['rd','done',{'line-color':'#9fb3c0','line-width':6}]]
   .forEach(([id,src,paint])=>map.addLayer({id,source:src,type:'line',layout:{'line-cap':'round','line-join':'round'},paint},sym))}}
function englishLabels(){map.getStyle().layers.forEach(l=>{if(l.layout&&l.layout['text-field'])map.setLayoutProperty(l.id,'text-field',['coalesce',['get','name:en'],['get','name:latin'],['get','name']])})}
const _imv=initMap;
initMap=async function(){await _imv();
 document.querySelectorAll('.maplibregl-ctrl-group button[title="Satellite"]').forEach(b=>b.parentElement.remove());
 const box=document.createElement('div');box.className='maplibregl-ctrl maplibregl-ctrl-group';const b=document.createElement('button');b.type='button';b.style.cssText='width:auto;padding:0 10px;font-size:13px;font-weight:600';box.appendChild(b);
 const apply=n=>{S.styleName=n;b.textContent=STYLE_LABEL[n];map.once('style.load',()=>{addRouteLayers();if(n==='vector'){S.vecOK=true;englishLabels()}});map.setStyle(STYLES[n],{diff:false})};
 b.onclick=()=>{const o=['vector','sat','classic'];apply(o[(o.indexOf(S.styleName)+1)%3])};
 map.addControl({onAdd:()=>box,onRemove:()=>box.remove()},'top-right');
 b.textContent=STYLE_LABEL.vector;S.styleName='vector';
 map.on('load',()=>{apply('vector');setTimeout(()=>{if(!S.vecOK&&S.styleName==='vector'){T('HD map unavailable, using the classic map.');apply('classic')}},9000)})};

/* Return trip: named loads, accept, then drive with stops */
const _ar5=arrival;
arrival=function(){_ar5();buildPool()};
async function buildPool(){
 const go=$('#pn3'),btn=go.lastElementChild,rev=S.coords.slice().reverse(),n=rev.length-1,cap=VEH[$('#veh').value].cap,run=S.q.fuel+S.q.toll;
 go.querySelectorAll('.border-amber').forEach(e=>e.remove());
 const card=document.createElement('div');card.className='space-y-2 rounded-lg border-2 border-amber bg-white p-4';go.insertBefore(card,btn);
 if(S.role==='shipper'){card.innerHTML=`<b class="head text-xl">Delivery receipt</b><div class="mt-1 space-y-1 text-sm"><div class="flex justify-between"><span>Paid</span><b>${fmt(S.price)}</b></div><div class="flex justify-between"><span>Distance</span><b>${S.km.toFixed(1)} km</b></div></div><p class="text-xs text-slate-500">Carrier earnings and return-trip loads are private to the carrier.</p>`;return}
 card.innerHTML='<b class="head text-xl">Return trip: loads along your way back</b><p class="text-sm text-slate-500">Finding pickup and drop places…</p>';
 const L=[[.1,.02,.45],[.16,.15,.7],[.22,.3,.95]].map(([f,p,d],i)=>{const w=Math.max(10,Math.round(cap*f*(.7+Math.random()*.6)/10)*10),dk=S.km*(d-p),solo=soloPrice(w,dk),share=w/cap*S.q.total*(dk/S.km)*1.4;
  return{i,w,dk,p,d,price:Math.min(solo*.55,share),solo,pu:rev[Math.floor(p*n)],dr:rev[Math.floor(d*n)],st:'open'}});
 const nm=async c=>{try{const r=await(await fetch(`https://photon.komoot.io/api/reverse?lon=${c[0]}&lat=${c[1]}`)).json(),q=r.features[0].properties;return[q.name||q.street,q.district||q.city].filter(Boolean).join(', ')||null}catch(e){return null}};
 await Promise.all(L.flatMap(l=>[nm(l.pu).then(v=>l.pn=v),nm(l.dr).then(v=>l.dn=v)]));
 L.forEach(l=>{l.pn=l.pn||`Roadside point, ${Math.round(l.p*S.km)} km after drop-off`;l.dn=l.dn||`Roadside point, ${Math.round(l.d*S.km)} km after drop-off`;
  const e=document.createElement('div');e.className='truck-pin';e.style.cssText='width:30px;height:30px;font-size:14px;font-weight:700';e.textContent=l.i+1;l.me=e;new maplibregl.Marker({element:e}).setLngLat(l.pu).addTo(map)});
 const draw=()=>{const ok=L.filter(l=>l.st==='ok'),w=ok.reduce((a,l)=>a+l.w,0),net=ok.reduce((a,l)=>a+l.price,0)*.92;
  card.innerHTML=`<b class="head text-xl">Return trip: loads along your way back</b><p class="text-sm text-slate-600">Tap Accept on a load. The shipper confirms, then the load joins your trip. No new search needed.</p>
  ${L.map(l=>`<div class="rounded-md bg-fog p-3 text-sm"><div class="flex justify-between"><b>Load ${l.i+1} · ${l.w.toLocaleString()} KG</b><b>${fmt(l.price)}</b></div>
   <p class="mt-1">📍 <b>Pickup:</b> ${l.pn}</p><p>🏁 <b>Drop:</b> ${l.dn}</p>
   ${l.st==='open'?`<button data-a="${l.i}" class="btn2 mt-2 w-full !py-1.5">Accept load</button>`:l.st==='req'?'<p class="mt-2 font-semibold text-amber">Request sent. Waiting for the shipper…</p>':'<p class="mt-2 font-semibold text-teal">✔ Confirmed by shipper</p>'}</div>`).join('')}
  <div class="h-2 overflow-hidden rounded-full bg-slate-300"><div class="h-full bg-teal" style="width:${Math.min(100,w/cap*100)}%"></div></div>
  <div class="space-y-1 text-sm"><div class="flex justify-between"><span>Truck filled</span><b>${(w/cap*100).toFixed(0)}%</b></div><div class="flex justify-between"><span>You earn after 8% fee</span><b class="text-teal">${fmt(net)}</b></div><div class="flex justify-between"><span>Fuel and tolls of the return leg</span><b>${fmt(run)}</b></div></div>
  <button id="goRet" class="btn w-full" ${ok.length?'':'disabled'}>Start return trip${ok.length?' with '+ok.length+' load'+(ok.length>1?'s':''):''}</button>
  <p class="text-xs text-slate-500">Prototype with sample loads and prices.</p>`};
 card.onclick=e=>{const b=e.target.closest('button[data-a]');if(b){const l=L[+b.dataset.a];l.st='req';draw();setTimeout(()=>{l.st='ok';l.me.style.background='#12A594';draw()},1500)}
  if(e.target.closest('#goRet')&&!e.target.closest('#goRet').disabled){const ok=L.filter(l=>l.st==='ok');
   const sp=[{t:'Head back along the same route',loc:rev[0]}];ok.forEach(l=>{sp.push({t:`Pick up Load ${l.i+1} (${l.w.toLocaleString()} KG) at ${l.pn}`,loc:l.pu,stop:1});sp.push({t:`Deliver Load ${l.i+1} at ${l.dn}`,loc:l.dr,stop:1})});
   sp.sort((a,b)=>nearIdx(rev,a.loc)-nearIdx(rev,b.loc));sp.push({t:'Arrive back at your start',loc:rev[n]});
   const net=ok.reduce((a,l)=>a+l.price,0)*.92;card.style.display='none';
   runNav({co:rev,steps:sp,label:`Return trip started with ${ok.length} load${ok.length>1?'s':''}.`,done:()=>{$('#nStat').textContent=`Return trip complete. ${ok.length} load${ok.length>1?'s':''} delivered. You earned ${fmt(net)} on the way back.`}})}};
 draw()}
