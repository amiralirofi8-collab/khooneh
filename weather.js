K.mods.push(K=>{
const h=K.h,furn=document.getElementById('furn');if(!furn)return;
const CITY={tehran:{n:'تهران',la:35.6892,lo:51.389},sanandaj:{n:'سنندج',la:35.3219,lo:46.9862}};
const kind=c=>c===0?['☀️','آفتابی','clear']:c<=2?['⛅','کمی ابری','pcloud']:c===3?['☁️','ابری','cloud']:c<=48?['🌫️','مه‌آلود','fog']:c<=57?['🌦️','نم‌نم باران','rain']:c<=67?['🌧️','بارانی','rain']:c<=77?['❄️','برفی','snow']:c<=82?['🌧️','بارش باران','rain']:c<=86?['🌨️','بارش برف','snow']:['⛈️','رعد و برق','storm'];
const S=()=>{try{return JSON.parse(localStorage.getItem('kset')||'{}')}catch(e){return{}}};
const mine=()=>K.role==='boy'?'tehran':'sanandaj',other=()=>K.role==='boy'?'sanandaj':'tehran';
let D=null;
async function get(force){let c=null;try{c=JSON.parse(localStorage.getItem('wx')||'null')}catch(e){}
 if(c&&!force&&Date.now()-c.t<6e5)return c.d;
 try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=35.6892,35.3219&longitude=51.389,46.9862&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FTehran&forecast_days=4');const j=await r.json();const d={tehran:j[0],sanandaj:j[1]};if(!d.tehran.current)throw 0;try{localStorage.setItem('wx',JSON.stringify({t:Date.now(),d}))}catch(e){}return d}catch(e){return c?c.d:null}}
// ----- window overlay
const ov=h('div','wxo');ov.innerHTML='<i class="wxs"></i><i class="wxc c1"></i><i class="wxc c2"></i><i class="wxr r1"></i><i class="wxr r2"></i><i class="wxf"></i><i class="wxl"></i><i class="wxv"></i><i class="wxh"></i>';furn.appendChild(ov);
const bd=h('div','wxb');furn.appendChild(bd);
const hit=h('div','hit');hit.style.cssText='left:232px;top:96px;width:154px;height:190px;z-index:1500';hit.onclick=e=>{e.stopPropagation();open()};furn.appendChild(hit);
function paint(){const s=S();const on=s.wx!==false;const city=s.wxwho==='other'?other():mine();
 if(!D||!on){ov.style.display='none';bd.style.display='none';return}
 const c=D[city].current,k=kind(c.weather_code);ov.style.display=['clear','pcloud'].includes(k[2])?'none':'block';ov.className='wxo t-'+k[2]+(document.body.classList.contains('night')?' nt':'');
 bd.style.display='';bd.textContent=k[0]+' '+CITY[city].n+' '+K.fa(Math.round(c.temperature_2m))+'°'}
async function refresh(f){D=await get(f);paint();return D}
new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['class']});
K.wxPaint=paint;refresh();setInterval(()=>refresh(),6e5);
// ----- panel
function card(id,me){const c=D[id].current,d=D[id].daily,k=kind(c.weather_code);
 const x=h('div','wxk'+(me?' me':''));
 x.innerHTML='<div class="wxt"><div><b>'+CITY[id].n+'</b><span>'+(me?'تو اینجایی':'اونجاست')+'</span></div><div class="wxe">'+k[0]+'</div></div><div class="wxn">'+K.fa(Math.round(c.temperature_2m))+'°</div><div class="wxd">'+k[1]+' · حس‌شده '+K.fa(Math.round(c.apparent_temperature))+'°</div><div class="wxm"><span>💧 '+K.fa(Math.round(c.relative_humidity_2m))+'٪</span><span>🍃 '+K.fa(Math.round(c.wind_speed_10m))+' km/h</span><span>↑'+K.fa(Math.round(d.temperature_2m_max[0]))+'° ↓'+K.fa(Math.round(d.temperature_2m_min[0]))+'°</span></div>';
 const f=h('div','wxy');const nm=['امروز','فردا','پس‌فردا','۳ روز دیگه'];for(let i=1;i<4;i++){const kk=kind(d.weather_code[i]);f.appendChild(h('div','wxz','<small>'+nm[i]+'</small><i>'+kk[0]+'</i><b>'+K.fa(Math.round(d.temperature_2m_max[i]))+'°</b><em>'+K.fa(Math.round(d.temperature_2m_min[i]))+'°</em>'))}
 x.appendChild(f);return x}
function open(){K.panel('هوا',api=>{const b=api.el;b.style.overflow='auto';const w=h('div','wxw');b.appendChild(w);
 const draw=()=>{w.innerHTML='';if(!D){w.appendChild(h('div','lock sub','هوا لود نشد. اینترنت یا VPN رو چک کن و دوباره بزن.'));return}w.append(card(mine(),true),card(other(),false));const r=h('button','btn g','🔄 به‌روزرسانی');r.onclick=async()=>{r.textContent='…';await refresh(true);draw()};w.appendChild(r)};
 draw();if(!D)refresh(true).then(draw)})}
K.open.weather=open;
});
