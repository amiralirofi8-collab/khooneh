K.mods.push(K=>{
const sb=K.sb,h=K.h,fa=K.fa,R=K.role,O=R==='boy'?'girl':'boy';
const DN=()=>Math.floor((Date.now()+3.5*36e5)/864e5),WK=()=>Math.floor((DN()-2)/7);
const blank=()=>({earn:0,spent:0,buy:[],claimed:{},prog:{},eq:{t:{}}});
const W={boy:blank(),girl:blank()};
const norm=v=>Object.assign(blank(),v||{},{eq:Object.assign({t:{}},(v&&v.eq)||{})});
// ---------- catalog
const S=(b,x)=>'<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">'+b+'</svg>';
const HAT={
 crown:S('<path d="M6 35 10 10 22 22 30 5 38 22 50 10 54 35Z" fill="#ffc83d" stroke="#b8860b" stroke-width="2" stroke-linejoin="round"/><circle cx="10" cy="10" r="3" fill="#ff5a7a"/><circle cx="30" cy="5" r="3" fill="#5ad0ff"/><circle cx="50" cy="10" r="3" fill="#ff5a7a"/>'),
 top:S('<rect x="17" y="3" width="26" height="26" rx="3" fill="#252530"/><rect x="17" y="21" width="26" height="5" fill="#c8453b"/><rect x="6" y="28" width="48" height="7" rx="3.5" fill="#252530"/>'),
 bow:S('<path d="M30 22 8 10v24Z M30 22 52 10v24Z" fill="#ff5a9a" stroke="#c42a6a" stroke-width="2" stroke-linejoin="round"/><circle cx="30" cy="22" r="6" fill="#ff8ab9" stroke="#c42a6a" stroke-width="2"/>'),
 party:S('<path d="M30 2 46 36H14Z" fill="#8d45f6" stroke="#5a2bb8" stroke-width="2" stroke-linejoin="round"/><path d="M23 20 40 20M19 28 42 28" stroke="#ffd466" stroke-width="3"/><circle cx="30" cy="3" r="4" fill="#ff5a9a"/>'),
 beanie:S('<path d="M10 34C10 14 20 6 30 6S50 14 50 34Z" fill="#e0453b" stroke="#9a2a24" stroke-width="2"/><rect x="8" y="28" width="44" height="9" rx="4" fill="#f4e9d3" stroke="#b9a88a" stroke-width="1.5"/><circle cx="30" cy="5" r="5" fill="#f4e9d3"/>'),
 flowers:S('<path d="M4 30C18 36 42 36 56 30" stroke="#3a9a5a" stroke-width="3" fill="none"/><g stroke="#fff" stroke-width="1"><circle cx="10" cy="30" r="5" fill="#ff7eb8"/><circle cx="22" cy="34" r="5" fill="#ffd466"/><circle cx="34" cy="34" r="5" fill="#9be7ff"/><circle cx="46" cy="31" r="5" fill="#ff7eb8"/><circle cx="54" cy="27" r="4" fill="#c9a4ff"/></g>'),
 ears:S('<path d="M8 36 12 6 28 26Z M52 36 48 6 32 26Z" fill="#2a2a34" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M13 28 14 14 22 25Z M47 28 46 14 38 25Z" fill="#ff8ab9"/>'),
 halo:S('<ellipse cx="30" cy="20" rx="20" ry="7" fill="none" stroke="#ffd466" stroke-width="5"/><ellipse cx="30" cy="20" rx="20" ry="7" fill="none" stroke="#fff6c8" stroke-width="1.5"/>')
};
const FR=[['gold','قاب طلایی','🟡',25],['neon','قاب نئون صورتی','💗',30],['rainbow','قاب رنگین‌کمان','🌈',40],['fire','قاب آتش','🔥',45],['ice','قاب یخی','❄️',45],['love','قاب عشق','❤️',50],['galaxy','قاب کهکشان','🌌',60],['royal','قاب سلطنتی','👑',70]];
const HT=[['bow','پاپیون',35],['flowers','تاج گل',45],['beanie','کلاه بافتنی',45],['party','کلاه تولد',50],['ears','گوش گربه',60],['top','کلاه شیک',70],['halo','هاله‌ی فرشته',80],['crown','تاج شاهی',120]];
const AU=[['pink','هاله‌ی قلبی','💗',70],['gold','هاله‌ی طلایی','✨',90],['blue','هاله‌ی ستاره‌ای','⭐',90],['rain','هاله‌ی رنگین‌کمان','🌈',130]];
const BB=[['sunset','حباب غروب','linear-gradient(135deg,#ff9a56,#ff4d79)',40],['ocean','حباب اقیانوس','linear-gradient(135deg,#2bb3ff,#2f5bff)',40],['candy','حباب آدامسی','linear-gradient(135deg,#ff7eb8,#a46bff)',45],['aurora','حباب شفق','linear-gradient(135deg,#31e5b0,#6a5cff)',55],['gold','حباب طلایی','linear-gradient(135deg,#ffd466,#e8923a)',65],['night','حباب شب‌تاب','linear-gradient(135deg,#1c1c3a,#4b2a8a)',60]];
const CW=[['stars','پس‌زمینه‌ی ستاره‌ها','linear-gradient(#1a1f4a,#0d1030)',50],['hearts','پس‌زمینه‌ی قلب‌ها','linear-gradient(#3a1230,#1c0b20)',50],['aurora','پس‌زمینه‌ی شفق','linear-gradient(160deg,#0b3a3f,#2a1b5a)',60],['sea','پس‌زمینه‌ی دریا','linear-gradient(#0a3558,#06182e)',60]];
const FX=[['sakura','بارش شکوفه','🌸',80],['snow','بارش برف','❄️',80],['stars','ستاره‌باران','✨',90],['fire','کرم شب‌تاب','🟡',100],['bubble','حباب‌های شناور','🫧',100]];
const RG=[['purple','قالیچه‌ی بنفش','🟣',60],['mint','قالیچه‌ی نعنایی','🟢',60],['sun','قالیچه‌ی آفتابی','🟠',60]];
const WP=[['stars','کاغذدیواری ستاره‌ای','🌟',70],['mint','کاغذدیواری راه‌راه','🟩',70],['pink','کاغذدیواری خالدار','🌸',70]];
const DC=[['bunt','ریسه‌ی پرچمی','🎏',40,'سقف اتاق'],['plant','گلدان','🪴',45,'گوشه‌ی اتاق'],['lamp','آباژور','💡',70,'کنار تخت'],['neon','تابلوی نئون «خونه‌ی ما»','🪧',90,'دیوار'],['disco','توپ دیسکو','🪩',120,'سقف اتاق'],['tele','تلسکوپ','🔭',110,'کنار پنجره'],['aq','آکواریوم','🐠',150,'دیوار'],['bean','پوف صورتی','🛋',80,'کنار فرش','assets/shop_bean.webp']];
const ITEMS=[];
FR.forEach(([id,n,ic,p])=>ITEMS.push({id:'fr_'+id,c:'fr',n,p,k:'fr',v:id,ic}));
HT.forEach(([id,n,p])=>ITEMS.push({id:'hat_'+id,c:'hat',n,p,k:'hat',v:id,hat:id}));
AU.forEach(([id,n,ic,p])=>ITEMS.push({id:'au_'+id,c:'au',n,p,k:'aura',v:id,ic}));
BB.forEach(([id,n,bg,p])=>ITEMS.push({id:'bb_'+id,c:'bb',n,p,k:'bub',v:id,bg}));
CW.forEach(([id,n,bg,p])=>ITEMS.push({id:'cw_'+id,c:'cw',n,p,k:'cw',v:id,bg}));
FX.forEach(([id,n,ic,p])=>ITEMS.push({id:'fx_'+id,c:'fx',n,p,k:'fx',v:id,ic}));
RG.forEach(([id,n,ic,p])=>ITEMS.push({id:'rg_'+id,c:'rg',n,p,k:'rug',v:id,ic,sh:1}));
WP.forEach(([id,n,ic,p])=>ITEMS.push({id:'wp_'+id,c:'wp',n,p,k:'wp',v:id,ic,sh:1}));
DC.forEach(([id,n,ic,p,d,img])=>ITEMS.push({id:'dc_'+id,c:'dc',n,p,ic,d,img,sh:1}));
const CATS=[['fr','قاب عکس پروفایل','روی عکس‌ها دور آواتارت می‌نشیند'],['hat','کلاه و تاج','روی سر آدمک تو در اتاق'],['au','هاله‌ی زیر پا','دور پای آدمک'],['dc','دکور اتاق','برای هر دو نفر نمایش داده می‌شود'],['rg','قالیچه','کف اتاق'],['wp','کاغذدیواری اتاق','دیوار اتاق'],['bb','حباب پیام','رنگ پیام‌های خودت (و برای او هم دیده می‌شود)'],['cw','پس‌زمینه‌ی چت','فقط در گوشی خودت'],['fx','افکت‌های خاص','فقط در گوشی خودت']];
const byId=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
// ---------- missions
const MS=[
 {id:'msg',t:'۳۰ پیام بفرست',n:30,r:10,g:p=>p.msg||0},
 {id:'miss',t:'۳ بار «دلم برات تنگ شده» بفرست',n:3,r:6,g:p=>p.miss||0},
 {id:'game',t:'۳ بازی با هم انجام بدید',n:3,r:10,g:p=>p.game||0},
 {id:'win',t:'۲ بازی ببر',n:2,r:15,g:p=>p.win||0},
 {id:'dq',t:'۳ روز به سؤال روز جواب بده',n:3,r:15,g:p=>(p.dqd||[]).length},
 {id:'alb',t:'۲ عکس تو آلبوم بذار',n:2,r:10,g:p=>p.alb||0},
 {id:'cat',t:'۳ بار به گربه غذا بده',n:3,r:8,g:p=>p.cat||0},
 {id:'ltr',t:'یه نامه برای او بنویس',n:1,r:12,g:p=>p.ltr||0},
 {id:'mood',t:'۳ روز حالت رو ثبت کن',n:3,r:6,g:p=>(p.mooded||[]).length},
 {id:'tog',t:'هر دو ۵ روز از هفته بیایید خونه',n:5,r:20,sh:1,g:(p,o)=>{const a=new Set(p.days||[]);return(o.days||[]).filter(d=>a.has(d)).length}}
];
const CHEST=40;
const DM=[{id:'d_msg',t:'۵ پیام برای او بفرست',n:5,r:3,g:d=>d.msg||0},{id:'d_game',t:'یه بازی با هم بکنید',n:1,r:4,g:d=>d.game||0},{id:'d_mood',t:'حال امروزت رو ثبت کن',n:1,r:3,g:d=>d.mooded||0}];const DBON=5;
const RW=[3,3,4,4,5,6,15];
// ---------- state helpers
const me=()=>W[R],ot=()=>W[O];
const bal=()=>['boy','girl'].reduce((s,r)=>s+W[r].earn-W[r].spent,0);
const owned=()=>new Set([...W.boy.buy,...W.girl.buy]);
const prog=(r,create)=>{const k=WK();const w=W[r];if(!w.prog[k]){if(!create)return{};w.prog[k]={}}return w.prog[k]};
const claimed=()=>me().claimed[WK()]||[];
let st=null;
function save(){clearTimeout(st);st=setTimeout(async()=>{try{await sb.from('home').upsert({k:'w:'+R,v:me()},{onConflict:'k'})}catch(e){}},500)}
function prune(){const k=WK();for(const o of['prog','claimed'])for(const x of Object.keys(me()[o]))if(+x<k-2)delete me()[o][x]}
const dly=()=>{const m=me(),d=DN();if(!m.daily||m.daily.d!==d)m.daily={d,cl:[]};return m.daily};
function track(key,n=1){const p=prog(R,1);p[key]=(p[key]||0)+n;const d=dly();d[key]=(d[key]||0)+n;save();refresh()}
function trackDay(key){const p=prog(R,1),d=DN();p[key]=p[key]||[];dly()[key]=1;if(!p[key].includes(d)){p[key].push(d)}save();refresh()}
function sh(key){let best=null,bt=-1;for(const r of['boy','girl']){const e=W[r].eq;if(e[key]!==undefined){const t=(e.t||{})[key]||0;if(t>bt){bt=t;best=e[key]}}}return best}
function setEq(k,v,shared){const e=me().eq;e[k]=v;if(shared)e.t[k]=Date.now();save();apply();refresh()}
// ---------- apply visuals
let fxT=null,fxEl=null;
function fxStart(t){clearInterval(fxT);fxT=null;if(fxEl)fxEl.innerHTML='';if(!t)return;fxEl=fxEl||document.body.appendChild(h('div','kfx'));
 const sy={sakura:'🌸',snow:'❄',stars:'✨',bubble:'',fire:''}[t];
 fxT=setInterval(()=>{if(document.hidden||fxEl.childElementCount>16)return;const s=h('span','kp kp-'+t,sy);s.style.left=(Math.random()*100)+'%';const z=8+Math.random()*14;s.style.fontSize=z+'px';if(t==='bubble'||t==='fire'){s.style.width=s.style.height=(z*.8)+'px'}if(t==='stars'||t==='fire')s.style.top=(10+Math.random()*80)+'%';s.style.animationDuration=(t==='stars'?2.2+Math.random()*2:6+Math.random()*6)+'s';s.onanimationend=()=>s.remove();fxEl.appendChild(s)},650)}
const decorMk={
 bunt:()=>{let f='';const c=['#ff5a7a','#ffd466','#5ad0ff','#8d45f6','#4cd98a'];for(let i=0;i<12;i++){const x=12+i*32,t=x/390,y=6+32*t*(1-t);f+='<path d="M'+x+' '+y.toFixed(1)+'l16 0-8 19Z" fill="'+c[i%5]+'"/>'}return'<svg viewBox="0 0 390 40" width="390" height="40"><path d="M0 6Q195 38 390 6" stroke="#f4e9d3" stroke-width="1.5" fill="none" opacity=".7"/>'+f+'</svg>'},
 plant:()=>'<svg viewBox="0 0 58 98" width="58" height="98"><path d="M29 62C14 54 6 36 10 16 24 24 30 40 29 62ZM29 62C40 48 52 40 52 18 38 24 29 42 29 62ZM29 62C26 44 24 24 30 4 37 22 34 44 29 62Z" fill="#3fa05a" stroke="#256e3a" stroke-width="1.5"/><path d="M12 62H46L42 94H16Z" fill="#c8693b" stroke="#8a431f" stroke-width="2"/><rect x="10" y="58" width="38" height="8" rx="3" fill="#d9794a" stroke="#8a431f" stroke-width="2"/></svg>',
 lamp:()=>'<svg viewBox="0 0 40 100" width="40" height="100"><path d="M7 30 12 4H28L33 30Z" fill="#ffd9a0" stroke="#c88a3a" stroke-width="2"/><rect x="18.5" y="30" width="3" height="58" fill="#6a4b3a"/><ellipse cx="20" cy="92" rx="13" ry="5" fill="#6a4b3a"/></svg><i class="glw"></i>',
 neon:()=>'خونه‌ی ما ♥',
 disco:()=>'<b class="dl"></b><i class="db"></i>',
 tele:()=>'<svg viewBox="0 0 62 96" width="62" height="96"><path d="M31 54 12 94M31 54 50 94M31 54V94" stroke="#6a4b3a" stroke-width="3.5" stroke-linecap="round"/><g transform="rotate(-32 31 46)"><rect x="8" y="38" width="48" height="15" rx="4" fill="#3a6fe8" stroke="#1f3f94" stroke-width="2"/><rect x="48" y="35" width="12" height="21" rx="3" fill="#ffd466" stroke="#b8860b" stroke-width="2"/></g></svg>',
 bean:()=>'<img src="assets/shop_bean.webp" style="width:100%;display:block" alt="">',
 aq:()=>'<div class="aqw"><i class="f f1">🐠</i><i class="f f2">🐟</i><i class="f f3">🐡</i><b class="bl"></b><b class="bl b2"></b><s>🌿</s><s class="s2">🪸</s></div>'
};
const decorPos={bunt:[0,34,390,40,40],plant:[152,690,56,96],lamp:[8,546,40,100],neon:[200,346,84,38,60],disco:[58,12,40,70,40],tele:[246,534,62,96],aq:[14,88,112,64,60],bean:[236,630,86,70]};
function decor(own){const furn=document.getElementById('furn');if(!furn)return;
 for(const[id,[l,t,w,hh,z]]of Object.entries(decorPos)){const key='dc_'+id,eid='kd_'+id;let e=document.getElementById(eid);
  if(own.has(key)){if(!e){e=h('div','kd kd-'+id);e.id=eid;e.innerHTML=decorMk[id]();furn.appendChild(e)}e.style.cssText='left:'+l+'px;top:'+t+'px;width:'+w+'px;height:'+hh+'px;z-index:'+(z||Math.round(t+hh))}else if(e)e.remove()}}
function apply(){const b=document.body,own=owned();
 const set=(n,v)=>v?b.setAttribute(n,v):b.removeAttribute(n);
 set('data-fr-boy',W.boy.eq.fr);set('data-fr-girl',W.girl.eq.fr);
 set('data-bm',me().eq.bub);set('data-bt',ot().eq.bub);set('data-cw',me().eq.cw);
 set('data-rug',sh('rug'));set('data-wp',sh('wp'));
 decor(own);
 const fx=me().eq.fx;if(apply.fx!==fx){apply.fx=fx;fxStart(fx)}
 K.dollsRefresh&&K.dollsRefresh()}
K.accDraw=(o,H)=>{const e=(W[o.role]&&W[o.role].eq)||{};const hat=e.hat||'',au=e.aura||'';
 if(o._h!==hat){o._h=hat;if(o.acc)o.acc.remove();o.acc=null;if(hat&&HAT[hat]){const d=h('div','kacc');d.innerHTML=HAT[hat];o.el.appendChild(d);o.acc=d}}
 if(o._a!==au){o._a=au;if(o.aur)o.aur.remove();o.aur=null;if(au){const d=h('div','kaur kaur-'+au,'<i></i><i></i><i></i>');o.el.insertBefore(d,o.el.firstChild);o.aur=d}}
 if(o.acc){const w=Math.round(H*.4),hh=Math.round(w*2/3),k=w+'|'+H;if(o._k!==k){o._k=k;o.acc.style.cssText='width:'+w+'px;height:'+hh+'px;left:'+(-w/2)+'px;top:'+Math.round(-H*.9-hh*.7)+'px'}}};
// ---------- tracking via patched client
(function(){const of=sb.from.bind(sb);
 sb.from=function(t){const q=of(t);
  const wrap=(m,cb)=>{const fn=q[m];if(typeof fn!=='function')return;q[m]=function(...a){const b=fn.apply(this,a);if(b&&typeof b.then==='function'){const o=b.then.bind(b);let d=0;b.then=(res,rej)=>o(r=>{if(!d&&r&&!r.error){d=1;try{cb(a)}catch(e){}}return res?res(r):r},rej)}return b}};
  if(t==='messages')wrap('insert',a=>{const x=Array.isArray(a[0])?a[0][0]:a[0];if(!x)return;track('msg');if(String(x.body||'').startsWith('⟦miss|'))track('miss')});
  else if(t==='album')wrap('insert',()=>track('alb'));
  else if(t==='letters')wrap('insert',()=>track('ltr'));
  else if(t==='dq'){['insert','update','upsert'].forEach(m=>wrap(m,()=>trackDay('dqd')))}
  else if(t==='home')wrap('upsert',a=>{const x=a[0];if(x&&x.k==='mood:'+R)trackDay('mooded')});
  return q}})();
K.on('catfed',()=>track('cat'));
K.on('gameend',p=>{if(!p)return;track('game');if(p.w>=0&&p.w===p.idx)track('win')});
// ---------- load / realtime
let panelApi=null,lastBuy=0;
async function load(first){try{const{data}=await sb.from('home').select('k,v');(data||[]).forEach(r=>{if(r.k==='w:boy'||r.k==='w:girl'){const role=r.k.slice(2);const nv=norm(r.v);if(role===O&&!first&&nv.buy.length>W[O].buy.length){const added=nv.buy.filter(x=>!W[O].buy.includes(x)).map(x=>byId[x]&&byId[x].n).filter(Boolean);if(added.length)K.toast('🛍 '+K.name+' خرید: '+added[0])}
  if(role===R&&!first)return;W[role]=nv}})}catch(e){}
 if(first){const m=me(),k=DN();let ch=0;if(!m.welcome){m.welcome=1;m.earn+=30;ch=1;setTimeout(()=>K.toast('🪙 ۳۰ سکه‌ی خوش‌آمدگویی گرفتی! فروشگاه رو ببین'),2500)}
  if(m.lastv!==k){m.vs=(m.lastv===k-1)?(m.vs||0)+1:1;m.lastv=k;const i=(m.vs-1)%7,c=RW[i];m.earn+=c;ch=1;setTimeout(()=>K.toast('🪙 +'+fa(c)+' سکه — روز '+fa(i+1)+' از ۷ حضور پشت‌سرهم'+(i===6?' 🎉':'')),1800)}
  prune();const p=prog(R,1);p.days=p.days||[];if(!p.days.includes(k)){p.days.push(k);ch=1}
  if(ch)save()}
 apply();refresh()}
try{sb.channel('shop-live').on('postgres_changes',{event:'*',schema:'public',table:'home'},p=>{const r=p.new;if(r&&r.k==='w:'+O)load(false)}).subscribe()}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')load(false)});
// ---------- UI
const chip=h('button','pill','🪙 ۰');chip.id='chip_shop';chip.onclick=()=>open();{const cs=document.getElementById('chips');cs.insertBefore(chip,cs.firstChild)}
const claimable=()=>{const c=claimed(),p=prog(R),o=prog(O),d=dly();const dd=DM.filter(m=>!d.cl.includes(m.id)&&m.g(d)>=m.n).length+((DM.every(m=>d.cl.includes(m.id))&&!d.cl.includes('d_all'))?1:0);return dd+MS.filter(m=>!c.includes(m.id)&&m.g(p,o)>=m.n).length+((c.filter(x=>x!=='chest').length>=MS.length&&!c.includes('chest'))?1:0)};
function refresh(){const n=claimable();chip.innerHTML='🪙 '+fa(bal())+(n?' <span class="kdot">'+fa(n)+'</span>':'');chip.classList.toggle('kpulse',!!n);if(panelApi&&panelApi.redraw)panelApi.redraw()}
function swatch(it,big){const d=h('div','ksw'+(big?' big':''));
 if(it.hat)d.innerHTML=HAT[it.hat];
 else if(it.img)d.innerHTML='<img src="'+it.img+'" alt="">';
 else if(it.c==='fr'){const a=K.avatar(R);a.removeAttribute('data-role');a.dataset.fr=it.v;d.appendChild(a)}
 else if(it.bg){d.style.background=it.bg;d.innerHTML=it.c==='bb'?'<i>سلام ♥</i>':''}
 else d.innerHTML='<span>'+(it.ic||'')+'</span>';return d}
function openSheet(it){const o=h('div','gfo'),c=h('div','gfc ksh');o.appendChild(c);document.body.appendChild(o);const un=K.pushBack?K.pushBack(()=>o.remove()):()=>{};const shut=()=>{un();o.remove()};o.onclick=e=>{if(e.target===o)shut()};
 const own=owned().has(it.id),eqv=it.k&&me().eq[it.k]===it.v&&(!it.sh||sh(it.k)===it.v);
 c.appendChild(swatch(it,1));c.appendChild(h('b',null,it.n));
 const sub=h('p',null,own?(it.c==='dc'?'در اتاق شماست ✓':(eqv?'الان فعاله':'داری‌اش')):'قیمت: 🪙 '+fa(it.p));c.appendChild(sub);
 if(!own&&owned().size>=0){const pb=h('p','kmut','سکه‌ی مشترک شما: 🪙 '+fa(bal())+' — بعد از خرید برای هر دو نفر می‌شود');c.appendChild(pb)}
 const r=h('div','gfb'),x=h('button','gfx','بستن'),a=h('button','gfs');r.append(x,a);c.appendChild(r);x.onclick=shut;
 if(!own){a.textContent='بخر 🪙 '+fa(it.p);a.onclick=()=>{if(bal()<it.p){K.toast('سکه‌ات کمه 🪙 — ماموریت‌ها رو انجام بده');return}me().spent+=it.p;me().buy.push(it.id);if(it.k&&!it.sh){}save();apply();K.toast('خریدی ✓');shut();refresh();if(it.k)setEq(it.k,it.v,it.sh)}}
 else if(it.c==='dc'){a.style.display='none'}
 else{a.textContent=eqv?'برش دار':'استفاده کن';a.onclick=()=>{setEq(it.k,eqv?null:it.v,it.sh);shut()}}}
function lucky(){const LP=25;if(bal()<LP){K.toast('سکه‌ات کمه 🪙');return}me().spent+=LP;const own=owned();const pool=ITEMS.filter(i=>!own.has(i.id)&&i.p<=150);let msg,ic;
 if(!pool.length||Math.random()<.3){const c=10+Math.floor(Math.random()*36);me().earn+=c;ic='🪙';msg=fa(c)+' سکه‌ی جایزه!'}else{const it=pool[Math.floor(Math.random()*pool.length)];me().buy.push(it.id);ic='🎁';msg='«'+it.n+'» برنده شدی!';}
 save();apply();refresh();const o=h('div','gfo'),c=h('div','gfc');c.innerHTML='<div class="gfe kspin">'+ic+'</div><b>جعبه‌ی شانسی</b><p></p>';c.querySelector('p').textContent=msg;const x=h('button','gfx','عالیه 💗');x.onclick=()=>o.remove();const r=h('div','gfb');r.appendChild(x);c.appendChild(r);o.appendChild(c);document.body.appendChild(o)}
function open(tab){tab=tab||'ms';K.panel('🪙 فروشگاه و ماموریت',api=>{panelApi=api;const b=api.el;b.style.overflow='auto';const w=h('div','kshop');b.appendChild(w);
 api.redraw=()=>{if(api.closed)return;const sc=b.scrollTop;w.innerHTML='';
  const hd=h('div','kbal','<div><small>سکه‌ی مشترک شما</small><b>🪙 '+fa(bal())+'</b></div><div class="kbs"><span>'+K.myName+': '+fa(Math.max(0,me().earn-me().spent))+'</span><span>'+K.name+': '+fa(Math.max(0,ot().earn-ot().spent))+'</span></div>');w.appendChild(hd);
  const tb=h('div','ktabs');[['ms','ماموریت‌های هفته'],['shop','فروشگاه'],['bag','دارایی‌ها']].forEach(([k,n])=>{const t=h('button',tab===k?'on':'',n);t.onclick=()=>{tab=k;api.redraw()};tb.appendChild(t)});w.appendChild(tb);
  if(tab==='ms')drawMs(w);else if(tab==='shop')drawShop(w);else drawBag(w);b.scrollTop=sc};api.redraw()},{onclose:()=>{panelApi=null}})}
K.open.shop=open;
function mrow(w,t,n,v,r,cl,fn,shr){v=Math.min(n,v);const done=v>=n;const row=h('div','kms'+(cl?' cl':''));row.innerHTML='<div class="kmt"><b>'+t+(shr?' 👫':'')+'</b><div class="kbar"><i style="width:'+(v/n*100)+'%"></i></div><small>'+fa(v)+' از '+fa(n)+'</small></div>';const bt=h('button','kmb'+(done&&!cl?' go':''),cl?'✓':'🪙 '+fa(r));bt.disabled=!done||cl;bt.onclick=fn;row.appendChild(bt);w.appendChild(row)}
function drawDaily(w){const d=dly();w.appendChild(h('h4','kh','🎯 ماموریت‌های امروز'));
 DM.forEach(m=>mrow(w,m.t,m.n,m.g(d),m.r,d.cl.includes(m.id),()=>{d.cl.push(m.id);me().earn+=m.r;save();K.toast('+'+fa(m.r)+' سکه 🪙');refresh()}));
 const all=DM.every(m=>d.cl.includes(m.id));mrow(w,'🎁 هر سه‌تا رو تموم کن',1,all?1:0,DBON,d.cl.includes('d_all'),()=>{d.cl.push('d_all');me().earn+=DBON;save();K.toast('+'+fa(DBON)+' سکه 🎉');refresh()});
 const nb=h('button','knud','🔔 به '+K.name+' خبر بده بیاد خونه');nb.onclick=async()=>{nb.disabled=true;const{error}=await sb.from('messages').insert({kind:'text',body:'🪙 ماموریت‌های امروز منتظرمونه، بیا خونه 💗'});K.toast(error?'نرفت':'خبرش کردم 🔔');setTimeout(()=>nb.disabled=false,4000)};w.appendChild(nb);
 const vs=me().vs||1,i=(vs-1)%7;const st=h('div','kstr');st.innerHTML='<b>حضور پشت‌سرهم: '+fa(vs)+' روز 🔥</b><div class="kdays">'+RW.map((x,j)=>'<span class="'+(j<=i?'on':'')+(j===6?' big':'')+'">'+fa(x)+'</span>').join('')+'</div><small>هر روز که سر بزنی پاداشت بیشتر میشه؛ روز هفتم ۱۵ سکه!</small>';w.appendChild(st);
 w.appendChild(h('h4','kh','📅 ماموریت‌های هفته'))}
function drawMs(w){drawDaily(w);const c=claimed(),p=prog(R,1),o=prog(O);
 const dl=7-((DN()-2)%7);w.appendChild(h('p','kmut','ماموریت‌ها هر شنبه تازه می‌شوند. '+fa(dl)+' روز تا پایان این هفته. سکه‌ها مشترک است.'));
 MS.forEach(m=>{const v=Math.min(m.n,m.g(p,o)),done=v>=m.n,cl=c.includes(m.id);const row=h('div','kms'+(cl?' cl':''));
  row.innerHTML='<div class="kmt"><b>'+m.t+(m.sh?' 👫':'')+'</b><div class="kbar"><i style="width:'+(v/m.n*100)+'%"></i></div><small>'+fa(v)+' از '+fa(m.n)+'</small></div>';
  const bt=h('button','kmb'+(done&&!cl?' go':''),cl?'✓':'🪙 '+fa(m.r));bt.disabled=!done||cl;bt.onclick=()=>{me().claimed[WK()]=[...c,m.id];me().earn+=m.r;save();K.toast('+'+fa(m.r)+' سکه 🪙');apply();refresh()};row.appendChild(bt);w.appendChild(row)});
 const all=c.filter(x=>x!=='chest').length>=MS.length,cc=c.includes('chest');const row=h('div','kms chest'+(cc?' cl':''));row.innerHTML='<div class="kmt"><b>🎁 جایزه‌ی کامل کردن همه‌ی ماموریت‌ها</b><small>'+fa(c.filter(x=>x!=='chest').length)+' از '+fa(MS.length)+'</small></div>';
 const bt=h('button','kmb'+(all&&!cc?' go':''),cc?'✓':'🪙 '+fa(CHEST));bt.disabled=!all||cc;bt.onclick=()=>{me().claimed[WK()]=[...c,'chest'];me().earn+=CHEST;save();K.toast('+'+fa(CHEST)+' سکه 🎉');if(K.games&&K.games.confetti)try{K.games.confetti(document.body)}catch(e){}refresh()};row.appendChild(bt);w.appendChild(row);
 }
function drawShop(w){const own=owned();
 const lb=h('button','klucky','<span>🎁</span><div><b>جعبه‌ی شانسی</b><small>۲۵ سکه — یه چیز تصادفی که نداری یا سکه‌ی جایزه</small></div>');lb.onclick=lucky;w.appendChild(lb);
 CATS.forEach(([c,n,d])=>{w.appendChild(h('h4','kh',n));w.appendChild(h('p','kmut',d));const g=h('div','kgrid');
  ITEMS.filter(i=>i.c===c).forEach(it=>{const has=own.has(it.id),on=it.k&&me().eq[it.k]===it.v;const cd=h('button','kc'+(has?' own':'')+(on?' on':''));cd.appendChild(swatch(it));cd.appendChild(h('b',null,it.n));cd.appendChild(h('small',null,has?(it.c==='dc'?'در اتاق ✓':on?'فعال ✓':'داری'):'🪙 '+fa(it.p)));cd.onclick=()=>openSheet(it);g.appendChild(cd)});w.appendChild(g)})}
function drawBag(w){const own=owned();const l=ITEMS.filter(i=>own.has(i.id));if(!l.length){w.appendChild(h('p','kmut','هنوز چیزی نخریدی. از فروشگاه شروع کن 🛍'));return}
 const g=h('div','kgrid');l.forEach(it=>{const on=it.k&&me().eq[it.k]===it.v;const cd=h('button','kc own'+(on?' on':''));cd.appendChild(swatch(it));cd.appendChild(h('b',null,it.n));cd.appendChild(h('small',null,it.c==='dc'?'در اتاق':on?'فعال ✓':'بزن تا فعال شه'));cd.onclick=()=>it.c==='dc'?openSheet(it):setEq(it.k,on?null:it.v,it.sh);g.appendChild(cd)});w.appendChild(g)}
const spend=n=>{if(bal()<n)return false;me().spent+=n;save();refresh();return true};
K.shop={spend,track,trackDay,bal,W,ITEMS,MS,open,lucky,apply,refresh};
load(true).then(()=>setTimeout(()=>{const n=claimable();if(n)K.toast('🪙 '+fa(n)+' ماموریت آماده‌ی دریافته!');else{const d=dly();if(!DM.every(m=>d.cl.includes(m.id)))K.toast('🎯 ماموریت‌های امروز منتظرته')}},5200));
});
