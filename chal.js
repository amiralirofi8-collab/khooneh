K.mods.push(K=>{
const sb=K.sb,h=K.h,fa=K.fa,R=K.role,O=R==='boy'?'girl':'boy';
const DN=()=>Math.floor((Date.now()+3.5*36e5)/864e5);
const ON={boy:{m:{}},girl:{m:{}}},CH={boy:{},girl:{}};let POOL={dis:[],custom:[]};
const GOALS=[[30,'نیم ساعت'],[60,'۱ ساعت'],[120,'۲ ساعت'],[180,'۳ ساعت'],[240,'۴ ساعت'],[300,'۵ ساعت'],[360,'۶ ساعت']];
const PACTS=['فردا یه ویس عاشقانه‌ی ۱ دقیقه‌ای برای هم بفرستید','هر کدوم یه شعر عاشقانه (از خودتون) بنویسید و برای هم بخونید','یه سلفی با قیافه‌ی خیلی خنده‌دار برای هم بفرستید','تا آخر امروز به هم فقط با لقب خنده‌دار بگید (لقب رو اون یکی انتخاب می‌کنه)','هر کدوم ۱۰ تا دلیل بنویسه که چرا اون یکی رو دوست داره','یه ویس آواز بخونید (حتی اگه صدا ندارید 😄)','یه نقاشی از چهره‌ی هم بکشید و بفرستید','یه خاطره‌ی خجالت‌آور تعریف کنید','هر کدوم یه کار خوب برای یه آدم دیگه انجام بده و بگه','تا ۲۴ ساعت قاب پروفایل خنده‌دار بذارید','اون یکی یه بازی انتخاب می‌کنه و ۳ دست باهاش بازی کنید','هر کدوم یه آهنگ بفرسته که یاد اون یکی میندازتش','یه تماس ویدیویی ۱۰ دقیقه‌ای با هم داشته باشید','هر کدوم ۵ تا عکس از امروزش بفرسته','یه لیست ۱۰تایی از جاهایی که با هم می‌خواید برید بنویسید','فردا صبح اولین پیام رو با «صبح بخیر عشقم» شروع کنید','هر کدوم یه جوک بگه، اگه اون یکی نخندید دوباره','یه طرح (نقشه) برای اولین دیدار بعدیتون بکشید','یه ویس بفرسته و ۳ تا چیز که تو اون یکی دوست داره بگه','یه چالش رقص یا ادا بفرستید (ویدیو کوتاه)'];
const WD=()=>DN();
let dirty=0,saveT=null,live=null;
// ---------- data
const mins=(r,d)=>Math.floor(((ON[r].m||{})[d]||0)/60);
const acc=r=>CH[r].acc||0;
const active=()=>acc(R)&&acc(R)===acc(O)&&!CH[R].pause&&!CH[O].pause;
const goal=()=>acc(R);
const startDay=()=>Math.max(CH[R].at||0,CH[O].at||0);
const doneDay=()=>Math.max(CH[R].done||0,CH[O].done||0);
const excused=(r,d)=>{const o=r===R?O:R;return!!((CH[r].req||{})[d])&&(CH[o].ok||{})[d]!==0};
const okDay=(r,d)=>mins(r,d)>=goal()||excused(r,d);
function judged(){const from=Math.max(startDay(),doneDay())+1,to=DN()-1,l=[];for(let d=Math.max(from,to-13);d<=to;d++)l.push([d,okDay(R,d)&&okDay(O,d)]);return l}
const paired=()=>!!acc(R)&&acc(R)===acc(O);
const failed=()=>paired()?judged().filter(x=>!x[1]).length:0;
const lives=()=>Math.max(0,3-failed());
const poolList=()=>{const l=PACTS.map((t,i)=>({id:'p'+i,t})).concat((POOL.custom||[]).map((t,i)=>({id:'c'+i,t:t.t||t,by:t.by})));return l.filter(x=>!(POOL.dis||[]).includes(x.id))};
const fate=()=>{const l=poolList();if(!l.length)return'یه بلای دلخواه که هر دو قبول دارید';const s=(startDay()*31+doneDay()*7+failed())>>>0;return l[(s*2654435761>>>0)%l.length].t};
const today=()=>(ON[R].m||{})[DN()]||0;
// ---------- persistence
async function load(){try{const{data}=await sb.from('home').select('k,v');(data||[]).forEach(r=>{const[a,b]=String(r.k).split(':');if(a==='on'&&(b==='boy'||b==='girl')){if(b!==R||!ON[R].loaded){const m=Object.assign({},r.v&&r.v.m||{});if(b===R){const mine=ON[R].m||{};for(const d in mine)m[d]=Math.max(m[d]||0,mine[d]);ON[R]={m,loaded:1}}else ON[b]={m}}}else if(a==='chal'&&(b==='boy'||b==='girl')){if(b!==R||!CH[R].loaded)CH[b]=Object.assign({loaded:b===R?1:0},r.v||{})}else if(r.k==='chal:pool')POOL=Object.assign({dis:[],custom:[]},r.v||{})})}catch(e){}refresh()}
const upsert=(k,v)=>sb.from('home').upsert({k,v},{onConflict:'k'});
const saveOn=()=>{dirty=0;const m={},cut=DN()-14;for(const d in ON[R].m)if(+d>=cut)m[d]=ON[R].m[d];upsert('on:'+R,{m}).then(()=>{},()=>{dirty=1})};
const saveCh=()=>{const v=Object.assign({},CH[R]);delete v.loaded;upsert('chal:'+R,v).then(()=>{},()=>{});refresh()};
const savePool=()=>{upsert('chal:pool',POOL).then(()=>{},()=>{});refresh()};
// ---------- timer
setInterval(()=>{if(document.visibilityState!=='visible')return;const d=DN();ON[R].m=ON[R].m||{};ON[R].m[d]=(ON[R].m[d]||0)+5;dirty=1;if(live)live()},5000);
setInterval(()=>{if(dirty)saveOn()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&dirty)saveOn();else load()});
window.addEventListener('pagehide',()=>{if(dirty)saveOn()});
try{sb.channel('chal-live').on('postgres_changes',{event:'*',schema:'public',table:'home'},p=>{const r=p.new;if(r&&(String(r.k).startsWith('chal:')||r.k==='on:'+O))load()}).subscribe()}catch(e){}
setInterval(load,90000);
// ---------- chip
const chip=h('button','pill','⏱ قرار آنلاین');chip.id='chip_chal';chip.onclick=()=>open();const cs=document.getElementById('chips');cs.insertBefore(chip,cs.firstChild);
const fm=s=>{s=Math.floor(s);const a=Math.floor(s/3600),b=Math.floor(s%3600/60),c=s%60;return((a?a+':':'')+String(b).padStart(a?2:1,'0')+':'+String(c).padStart(2,'0')).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])};
let api=null,nudged=0;
function refresh(){const a=active();const left=a?Math.max(0,goal()-mins(R,DN())):0;chip.textContent=a?(left?'⏱ '+fa(left)+' دقیقه مونده':'✅ ساعت امروز کامله'):'⏱ قرار آنلاین';chip.classList.toggle('kpulse',a&&left>0&&new Date(Date.now()+3.5*36e5).getUTCHours()>=20);
 if(a&&!nudged&&left>0&&new Date(Date.now()+3.5*36e5).getUTCHours()>=20){nudged=1;setTimeout(()=>K.toast('⏱ هنوز '+fa(left)+' دقیقه از ساعت امروزتون مونده'),1500)}
 if(paired()&&!CH[R].pause&&!CH[O].pause&&lives()<=0&&!fateOpen)setTimeout(showFate,1200);
 if(api&&api.redraw)api.redraw()}
// ---------- fate
let fateOpen=0;
function showFate(){if(fateOpen||!active()||lives()>0)return;fateOpen=1;const o=h('div','gfo'),c=h('div','gfc kfate');o.appendChild(c);document.body.appendChild(o);
 c.innerHTML='<div class="gfe kspin">🎡</div><b>جان‌هاتون تموم شد!</b><p class="kmut">بلایی که انتخاب شد:</p><p class="kfp"></p>';c.querySelector('.kfp').textContent=fate();
 const shut=()=>{fateOpen=0;o.remove()};
 const r=h('div','kfb'),a=h('button','gfs','✅ انجامش دادیم'),b=h('button','gfx','🙏 همدیگه رو بخشیدیم'),cc=h('button','gfx','💸 با ۳۰ سکه ردش کن'),l=h('button','gfx','بعداً');
 const reset=t=>{CH[R].done=DN();saveCh();K.toast(t);shut();refresh()};
 a.onclick=()=>reset('آفرین! سه جان تازه گرفتید ❤️❤️❤️');b.onclick=()=>reset('بخشیده شد 🙏 سه جان تازه ❤️❤️❤️');
 cc.onclick=()=>{if(K.shop&&K.shop.spend&&K.shop.spend(30))reset('۳۰ سکه رفت، بلا لغو شد 💸');else K.toast('سکه‌ی مشترک کافی نیست')};l.onclick=shut;
 r.append(a,b,cc,l);c.appendChild(r)}
// ---------- panel
const HEARTS=n=>'❤️'.repeat(n)+'🖤'.repeat(3-n);
function open(){K.panel('⏱ قرار آنلاین',ap=>{api=ap;const b=ap.el;b.style.overflow='auto';const w=h('div','kshop');b.appendChild(w);
 ap.redraw=()=>{if(ap.closed)return;const sc=b.scrollTop;w.innerHTML='';draw(w);b.scrollTop=sc};
 live=()=>{const e=w.querySelector('.kclk');if(e)e.textContent=fm(today());const f=w.querySelector('.kfill');if(f&&goal())f.style.width=Math.min(100,today()/60/goal()*100)+'%'};
 ap.redraw()},{onclose:()=>{api=null;live=null}})}
function draw(w){
 const a=active(),me_=acc(R),ot=acc(O);
 w.appendChild(h('p','kmut','یه چالش دوطرفه: هر دو نفرتون هر روز یه مقدار مشخص تو «خونه» باشید. سه جان مشترک دارید و هر وقت خواستید می‌تونید مکثش کنید یا تمومش کنید.'));
 if(!paired()){drawSetup(w,me_,ot);drawPool(w);return}
 if(CH[R].pause||CH[O].pause){const mine=!!CH[R].pause;const p=h('div','kms','<div class="kmt"><b>⏸ چالش مکث شده</b><small>'+(mine?'تو مکثش کردی':K.name+' مکثش کرده، منتظر ادامه‌ی او')+'</small></div>');if(mine){const bt=h('button','kmb go','ادامه');bt.onclick=()=>{CH[R].pause=0;CH[R].at=DN();saveCh()};p.appendChild(bt)}w.appendChild(p);drawPool(w);return}
 const g=goal(),tm=mins(R,DN()),pm=mins(O,DN());
 const hd=h('div','kbal','<div><small>هدف روزانه‌ی هر دو نفر</small><b>⏱ '+(GOALS.find(x=>x[0]===g)||[0,fa(g)+' دقیقه'])[1]+'</b></div><div class="kbs"><span>جان‌ها</span><span class="khe">'+HEARTS(lives())+'</span></div>');w.appendChild(hd);
 const me=h('div','kmt2');me.innerHTML='<b>'+K.myName+' (تو)</b><div class="kclk">'+fm(today())+'</div><div class="kbar"><i class="kfill" style="width:'+Math.min(100,today()/60/g*100)+'%"></i></div><small>'+fa(tm)+' از '+fa(g)+' دقیقه'+(tm>=g?' ✅':'')+'</small>';
 const ot_=h('div','kmt2');ot_.innerHTML='<b>'+K.name+'</b><div class="kclk2">'+fm(((ON[O].m||{})[DN()]||0))+'</div><div class="kbar"><i style="width:'+Math.min(100,pm/g*100)+'%"></i></div><small>'+fa(pm)+' از '+fa(g)+' دقیقه'+(pm>=g?' ✅':'')+'</small>';
 const row=h('div','kcols');row.append(me,ot_);w.appendChild(row);
 w.appendChild(h('p','kmut','زمان فقط وقتی حساب می‌شه که صفحه‌ی «خونه» باز و جلوی چشمت باشه.'));
 // history
 const hist=judged().slice(-7);if(hist.length){const hs=h('div','khist');hs.innerHTML='<small>روزهای اخیر</small><div>'+hist.map(x=>'<span class="'+(x[1]?'ok':'bad')+'">'+(x[1]?'✓':'✗')+'</span>').join('')+'</div>';w.appendChild(hs)}
 // excuse
 const d=DN(),rq=(CH[R].req||{})[d],oq=(CH[O].req||{})[d],ook=(CH[R].ok||{})[d],mok=(CH[O].ok||{})[d];
 if(oq){const bx=h('div','kms','<div class="kmt"><b>🙏 '+K.name+' می‌گه امروز نمی‌تونه ساعتش رو کامل کنه</b><small>'+(ook===1?'قبول کردی ✓':ook===0?'رد کردی':'جواب بده')+'</small></div>');
  if(ook===undefined){const y=h('button','kmb go','قبول'),n=h('button','kmb','رد');y.onclick=()=>{CH[R].ok=Object.assign({},CH[R].ok,{[d]:1});saveCh();K.toast('قبول شد 💗')};n.onclick=()=>{CH[R].ok=Object.assign({},CH[R].ok,{[d]:0});saveCh()};bx.append(y,n)}w.appendChild(bx)}
 if(!rq&&tm<g){const bt=h('button','knud','🙏 امروز نمی‌تونم ساعتم رو کامل کنم');bt.onclick=async()=>{CH[R].req=Object.assign({},CH[R].req,{[d]:1});saveCh();await sb.from('messages').insert({kind:'text',body:'🙏 امروز نمی‌تونم ساعت آنلاینم رو کامل کنم، تو قرار آنلاین قبولش کن 💗'});K.toast('درخواستت رفت')};w.appendChild(bt)}
 else if(rq)w.appendChild(h('p','kmut','درخواست امروزت: '+(mok===1?'قبول شد ✓':mok===0?'رد شد':'منتظر جواب '+K.name)));
 const nb=h('button','knud','🔔 به '+K.name+' یادآوری کن');nb.onclick=async()=>{nb.disabled=true;await sb.from('messages').insert({kind:'text',body:'⏱ ساعت امروزمون رو یادت نره، یه سر بیا خونه 💗'});K.toast('خبرش کردم 🔔');setTimeout(()=>nb.disabled=false,5000)};w.appendChild(nb);
 const row2=h('div','kcols'),ps=h('button','knud','⏸ مکث'),en=h('button','knud','❌ تمومش کن');
 ps.onclick=()=>{CH[R].pause=1;saveCh()};en.onclick=()=>{if(!en.dataset.s){en.dataset.s=1;en.textContent='مطمئنی؟ دوباره بزن';setTimeout(()=>{en.dataset.s='';en.textContent='❌ تمومش کن'},4000);return}CH[R].acc=0;CH[R].pause=0;saveCh();K.toast('چالش تموم شد')};
 row2.append(ps,en);w.appendChild(row2);
 if(lives()<=0){const f=h('button','klucky','<span>🎡</span><div><b>جان‌ها تموم شد</b><small>بلا رو ببین</small></div>');f.onclick=showFate;w.appendChild(f)}
 drawPool(w)}
function drawSetup(w,me_,ot){
 if(ot&&!me_){const bx=h('div','kms','<div class="kmt"><b>💌 '+K.name+' یه چالش پیشنهاد داده</b><small>هر روز '+((GOALS.find(x=>x[0]===ot)||[0,fa(ot)+' دقیقه'])[1])+' هر دو نفر تو خونه باشید</small></div>');const y=h('button','kmb go','قبول');y.onclick=()=>{CH[R].acc=ot;CH[R].at=DN();CH[R].pause=0;saveCh();K.toast('چالش شروع شد ⏱')};bx.appendChild(y);w.appendChild(bx);w.appendChild(h('p','kmut','یا یه هدف دیگه پیشنهاد بده:'))}
 else if(me_&&!ot){w.appendChild(h('div','kms','<div class="kmt"><b>⏳ منتظر قبول '+K.name+'</b><small>پیشنهادت: '+((GOALS.find(x=>x[0]===me_)||[0,fa(me_)+' دقیقه'])[1])+' در روز</small></div>'));const c=h('button','knud','لغو پیشنهاد');c.onclick=()=>{CH[R].acc=0;saveCh()};w.appendChild(c);w.appendChild(h('p','kmut','می‌خوای عوضش کنی؟'))}
 else w.appendChild(h('p','kmut','هدف روزانه رو انتخاب کن (برای هر دو نفرتون یکسانه):'));
 const g=h('div','kgrid');GOALS.forEach(([m,n])=>{const c=h('button','kc'+(me_===m?' on':''),'<b>'+n+'</b><small>در روز</small>');c.onclick=()=>{CH[R].acc=m;CH[R].at=DN();CH[R].pause=0;saveCh();K.toast(ot===m?'چالش شروع شد ⏱':'پیشنهادت رفت 💌')};g.appendChild(c)});w.appendChild(g)}
function drawPool(w){w.appendChild(h('h4','kh','🎲 بلاهایی که ممکنه سرتون بیاد'));w.appendChild(h('p','kmut','وقتی جان‌ها تموم شد، یکی از این‌ها قرعه‌کشی می‌شه (برای هر دو یکسان). هرکدوم رو نمی‌خواید خاموش کنید یا خودتون یکی اضافه کنید.'));
 const l=h('div','kpool');const all=PACTS.map((t,i)=>({id:'p'+i,t})).concat((POOL.custom||[]).map((t,i)=>({id:'c'+i,t:t.t||t,by:t.by})));
 all.forEach(x=>{const off=(POOL.dis||[]).includes(x.id);const r=h('label','kpr'+(off?' off':''));const cb=h('input');cb.type='checkbox';cb.checked=!off;cb.onchange=()=>{POOL.dis=off?POOL.dis.filter(y=>y!==x.id):[...(POOL.dis||[]),x.id];savePool()};r.appendChild(cb);r.appendChild(h('span',null,x.t));if(x.by===R){const d=h('button',null,'🗑');d.onclick=e=>{e.preventDefault();const i=+x.id.slice(1);POOL.custom=POOL.custom.filter((_,j)=>j!==i);POOL.dis=(POOL.dis||[]).filter(y=>y!==x.id);savePool()};r.appendChild(d)}l.appendChild(r)});w.appendChild(l);
 const add=h('div','kadd'),inp=h('input');inp.placeholder='یه بلای خودت بنویس…';inp.maxLength=120;const ab=h('button',null,'اضافه');ab.onclick=()=>{const t=inp.value.trim();if(!t)return;POOL.custom=[...(POOL.custom||[]),{t,by:R}];savePool();inp.value=''};add.append(inp,ab);w.appendChild(add)}
K.open.chal=open;
K.chal={active,lives,fate,mins,goal,CH,ON,load,refresh};
load();
});
