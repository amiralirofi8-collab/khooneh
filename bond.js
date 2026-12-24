K.mods.push(K=>{
const sb=K.sb,h=K.h,fa=K.fa,DAY=864e5;
const MOODS=[['😊','خوشحالم'],['🥰','عاشقم'],['😴','خوابم میاد'],['😔','دلم گرفته'],['😤','کلافه‌م'],['🤒','حالم خوب نیست'],['😎','سرحالم'],['🥺','دلم تنگ شده'],['🤯','سرم شلوغه'],['🍕','گشنمه'],['🎧','تو حال خودمم'],['💪','پر انرژی']];
const me=K.role,ot=K.role==='boy'?'girl':'boy';
const ago=t=>{const m=Math.round((Date.now()-new Date(t))/6e4);if(m<2)return'الان';if(m<60)return fa(m)+' دقیقه پیش';const hh=Math.round(m/60);if(hh<24)return fa(hh)+' ساعت پیش';const d=Math.round(hh/24);return d===1?'دیروز':fa(d)+' روز پیش'};
const fd=d=>{try{return new Date(d).toLocaleDateString('fa-IR',{month:'long',day:'numeric'})}catch(e){return''}};
const tday=()=>new Date(Date.now()+3.5*36e5).toISOString().slice(0,10);
let H={};
async function loadHome(){try{const{data}=await sb.from('home').select('k,v,at').in('k',['mood:boy','mood:girl','meet']);H={};(data||[]).forEach(r=>H[r.k]=Object.assign({},r.v,{_at:r.at}));paint()}catch(e){}}
const setHome=(k,v)=>sb.from('home').upsert({k,v,at:new Date().toISOString()},{onConflict:'k'});
// ---------- bar
const bar=h('div','bnd');bar.innerHTML='<button id="bm"></button><button id="bo"></button><button id="bc"></button>';
const ch=document.getElementById('chips');ch&&ch.parentNode.insertBefore(bar,ch.nextSibling);
const bm=bar.querySelector('#bm'),bo=bar.querySelector('#bo'),bc=bar.querySelector('#bc');
function paint(){const m=H['mood:'+me],o=H['mood:'+ot],mt=H.meet;
 bm.innerHTML='<i>'+(m&&m.e?m.e:'💭')+'</i><span>'+(m&&m.e?(m.l||'حال من'):'حال من رو بگم')+'</span>';
 bo.innerHTML='<i>'+(o&&o.e?o.e:'❔')+'</i><span>'+(o&&o.e?(K.name+': '+(o.l||'')+'<small>'+ago(o._at)+'</small>'):'حال '+K.name+' هنوز نیومده')+'</span>';
 let t='<i>⏳</i><span>دیدار بعدی رو بذار</span>';if(mt&&mt.date){const d=Math.round((new Date(mt.date+'T00:00:00')-new Date(tday()+'T00:00:00'))/DAY);t=d>0?'<i>⏳</i><span>'+fa(d)+' روز تا دیدار<small>'+fd(mt.date)+'</small></span>':d===0?'<i>🎉</i><span>امروز همدیگه رو می‌بینیم!</span>':'<i>⏳</i><span>دیدار بعدی رو بذار</span>'}
 bc.innerHTML=t}
bm.onclick=()=>moodSheet();bo.onclick=()=>{const o=H['mood:'+ot];if(!o||!o.e){K.toast('هنوز حالش رو نذاشته. یه پیام بده 💬');return}reactSheet(o)};bc.onclick=()=>meetSheet();
function sheet(build){const o=h('div','bso');const c=h('div','bsc');o.appendChild(c);document.body.appendChild(o);const un=K.pushBack?K.pushBack(()=>o.remove()):()=>{};const shut=()=>{un();o.remove()};o.onclick=e=>{if(e.target===o)shut()};build(c,shut);return shut}
function moodSheet(){sheet((c,shut)=>{c.innerHTML='<b>الان حالت چطوره؟</b>';const g=h('div','bsg');let sel=null;MOODS.forEach(([e,l])=>{const x=h('button','bsm',e+'<small>'+l+'</small>');x.onclick=()=>{sel=[e,l];[...g.children].forEach(y=>y.classList.remove('on'));x.classList.add('on')};g.appendChild(x)});c.appendChild(g);
 const ok=h('button','bsok','ثبت حالم');ok.onclick=async()=>{if(!sel){K.toast('یکی رو انتخاب کن');return}shut();H['mood:'+me]={e:sel[0],l:sel[1],_at:new Date().toISOString()};paint();await setHome('mood:'+me,{e:sel[0],l:sel[1]});K.toast('حالت ثبت شد '+sel[0])};c.appendChild(ok)})}
function reactSheet(o){sheet((c,shut)=>{c.innerHTML='<div class="bse">'+o.e+'</div><b>'+K.name+' ('+ago(o._at)+')</b><p>'+o.l+'</p>';
 const send=async t=>{shut();const{error}=await sb.from('messages').insert({kind:'text',body:t});K.toast(error?'نرفت':'فرستاده شد 💌')};
 const a=h('button','bsok','🤗 بغلش کن');a.onclick=()=>send('🤗 دیدم گفتی «'+o.l+'» '+o.e+' … بغلت می‌کنم، محکم');const b=h('button','bsx','💬 بریم چت');b.onclick=()=>{shut();K.open.chat&&K.open.chat()};c.append(a,b)})}
function meetSheet(){sheet((c,shut)=>{const mt=H.meet;c.innerHTML='<b>دیدار بعدی کی‌ه؟</b><p>هر دو شمارش معکوسش رو می‌بینید</p>';const i=h('input');i.type='date';i.min=tday();if(mt&&mt.date)i.value=mt.date;c.appendChild(i);
 const ok=h('button','bsok','ثبت');ok.onclick=async()=>{if(!i.value){K.toast('تاریخ رو انتخاب کن');return}shut();H.meet={date:i.value};paint();await setHome('meet',{date:i.value,by:me});K.toast('ثبت شد ⏳')};c.appendChild(ok);
 if(mt&&mt.date){const d=h('button','bsx','پاک‌کردن');d.onclick=async()=>{shut();H.meet=null;paint();await sb.from('home').delete().eq('k','meet')};c.appendChild(d)}})}
sb.channel('bond-live').on('postgres_changes',{event:'*',schema:'public',table:'home'},()=>loadHome()).subscribe();
loadHome();setInterval(paint,6e4);
// ---------- letters
let L=[],unread=0;const chip=document.createElement('button');chip.className='pill';chip.id='chip_letters';chip.onclick=()=>openL();ch&&ch.appendChild(chip);
const setChip=()=>{chip.textContent='💌 نامه‌ها'+(unread?' •':'')};setChip();
async function loadL(){try{const[m,f]=await Promise.all([sb.rpc('letters_meta'),sb.from('letters').select('*')]);const full={};(f.data||[]).forEach(r=>full[r.id]=r);L=((m.data&&m.data.length!==undefined?m.data:[])).map(r=>Object.assign({},r,full[r.id]||{})).sort((a,b)=>new Date(b.unlock_at)-new Date(a.unlock_at));
 unread=L.filter(x=>x.author!==K.uid&&new Date(x.unlock_at)<=Date.now()&&!x.opened_at).length;setChip()}catch(e){}}
async function chkL(){const u0=unread;await loadL();if(unread>u0)K.toast('💌 یه نامه برات باز شده!')}
loadL().then(()=>{if(unread)setTimeout(()=>K.toast('💌 یه نامه‌ی بازشده داری'),3000)});setInterval(chkL,6e4);
try{sb.channel('letters-live').on('postgres_changes',{event:'*',schema:'public',table:'letters'},p=>{if(p.eventType==='UPDATE'&&p.new&&p.new.author===K.uid&&p.new.opened_at&&Date.now()-new Date(p.new.opened_at)<12e4)K.toast('💌 '+K.name+' نامه‌ات رو خوند');loadL()}).subscribe()}catch(e){}
function readLetter(r){sheet((c,shut)=>{c.className='bsc ltr';c.innerHTML='<div class="bse">💌</div>';const p=h('div','ltb');p.textContent=r.body;const s=h('div','lts');s.textContent='— '+(r.author===K.uid?K.myName:K.name)+' · '+fd(r.created_at);c.append(p,s);const x=h('button','bsok','💗 خوندم');x.onclick=shut;c.appendChild(x);
 if(r.author!==K.uid&&!r.opened_at){r.opened_at=new Date().toISOString();sb.from('letters').update({opened_at:r.opened_at}).eq('id',r.id).then(()=>loadL())}})}
function openL(){K.panel('نامه‌ها',api=>{const b=api.el;b.style.overflow='auto';const w=h('div','ltw');b.appendChild(w);
 const draw=()=>{w.innerHTML='';const nb=h('button','bsok','✍ نوشتن نامه‌ی جدید برای '+K.name);nb.onclick=()=>compose(()=>loadL().then(draw));w.appendChild(nb);
  if(!L.length)w.appendChild(h('div','lock sub','هنوز نامه‌ای نیست. یه نامه بنویس و تاریخی که باز می‌شه رو انتخاب کن؛ تا اون روز قفل می‌مونه 🔒'));
  L.forEach(r=>{const un=new Date(r.unlock_at)<=Date.now(),mine=r.author===K.uid,c=h('div','ltc'+(!mine&&un&&!r.opened_at?' new':''));const dl=Math.ceil((new Date(r.unlock_at)-Date.now())/DAY);
   let t=mine?'<b>برای '+K.name+'</b>':'<b>از '+K.name+'</b>';t+=un?'<small>باز شد · '+fd(r.unlock_at)+'</small>':'<small>🔒 باز می‌شه '+fd(r.unlock_at)+' ('+fa(dl)+' روز دیگه)</small>';if(mine)t+='<small>'+(r.opened_at?'✓ خونده شد '+ago(r.opened_at):'هنوز نخونده')+'</small>';c.innerHTML=t;
   if(un||mine){const o=h('button','ltk',un&&!mine?(r.opened_at?'دوباره بخون':'💌 باز کن'):'نگاه');o.onclick=()=>{readLetter(r);setTimeout(()=>loadL().then(draw),800)};c.appendChild(o)}
   if(mine&&!un){const d=h('button','ltd','حذف');d.onclick=async()=>{if(!d.dataset.s){d.dataset.s=1;d.textContent='مطمئنی؟';return}await sb.from('letters').delete().eq('id',r.id);await loadL();draw()};c.appendChild(d)}
   w.appendChild(c)})};
 draw();loadL().then(draw)})}
function compose(done){sheet((c,shut)=>{c.innerHTML='<b>نامه برای '+K.name+'</b><p>تا روزی که انتخاب می‌کنی قفل می‌مونه و حتی قابل دیدن نیست</p>';const ta=h('textarea');ta.rows=6;ta.placeholder='بنویس…';const i=h('input');i.type='date';const tm=new Date(Date.now()+3.5*36e5+DAY).toISOString().slice(0,10);i.min=tm;i.value=tm;
 const q=h('div','bsq');[['فردا',1],['۱ هفته‌ی دیگه',7],['۱ ماه دیگه',30],['۱۰۰ روز دیگه',100]].forEach(([l,n])=>{const x=h('button','bsx',l);x.onclick=()=>{i.value=new Date(Date.now()+3.5*36e5+n*DAY).toISOString().slice(0,10)};q.appendChild(x)});
 const ok=h('button','bsok','🔒 قفل کن و بفرست');ok.onclick=async()=>{const t=ta.value.trim();if(!t){K.toast('چیزی بنویس');return}if(!i.value)return;ok.disabled=true;const{error}=await sb.from('letters').insert({body:t,unlock_at:new Date(i.value+'T09:00:00+03:30').toISOString()});if(error){ok.disabled=false;K.toast('نرفت: '+(error.message||''));return}shut();K.toast('نامه قفل شد 🔒');done&&done()};c.append(ta,q,i,ok)})}
});
