K.mods.push(K=>{
const sb=K.sb,h=K.h;
const tday=(o=0)=>new Date(Date.now()+3.5*36e5+o*864e5).toISOString().slice(0,10);
const HOUR=36e5,HUNGRY=5*HOUR;
// ---------- daily gift
const G=['امروز یه عکس از چیزی که دوست داری برای اون بفرست 📷','بهش بگو امروز چی باعث شد لبخند بزنی 🙂','یه آهنگ پیدا کن که یاد اون می‌افتی و بفرستش 🎵','سه چیزی که توی اون دوست داری رو بنویس ✍️','از اون بپرس امروز بهترین لحظه‌ش چی بود','یه ویس ۱۰ ثانیه‌ای بفرست و فقط بگو «دلم تنگ شده»','بپرس اگه همین الان کنارت بود اولین کاری که می‌کردید چی بود','یه خاطره‌ی قشنگ از اولین روزهای آشنایی‌تون رو یادش بنداز 💭','یه ویدیو مسیج کوتاه بفرست و فقط بخند 😄','ازش بپرس شام چی خورد و عکسش رو بخواه 🍽','برای فردا یه برنامه‌ی کوچیک با هم بریزید','یه بازی دو نفره‌ی کوتاه بزنید 🎮','بهش بگو الان چه حسی داره وقتی بهت فکر می‌کنه','یه جمله‌ی قشنگ از اون که هنوز یادته رو براش بنویس','ازش بپرس بزرگ‌ترین آرزوش برای امسال چیه ✨','امروز یه کار کوچیک و مهربون برای خودت انجام بده و بهش بگو','یه عکس از آسمون شهرت بفرست ☁️','اسم سه جایی که می‌خواید با هم برید رو بنویسید 🗺','بهش بگو چی توی اون باعث آرامشته','یه شوخی داخلی بین خودتون رو دوباره بگو 😂','ازش بپرس امروز چقدر آب خورده 💧 و یادش بنداز','یه جمله بنویس که با «ممنونم که…» شروع بشه','از اون بپرس دلش می‌خواد الان چی بشنوه','یه استیکر برای حال امروزت بفرست','تصور کن دیدار بعدی‌تون چطور می‌شه و براش تعریف کن 💞','ازش بپرس چه رنگی امروز بیشتر بهش میاد','یه آرزوی کوچیک برای اون بکن و برایش بنویس','عکسی از دست‌خط خودت بفرست ✏️','بپرس کدوم فیلم رو دوست داره دوباره با هم ببینید 🎬','یه «شب‌بخیر» خاص‌تر از همیشه بگو 🌙','ازش بپرس چه چیزی توی روزش سخت بود و گوش بده','بهش بگو امروز چه چیزی یادت اومد و خندیدی','یه لیست ۳ تایی از چیزهایی که دوست داری با هم امتحان کنید بساز','از اون بخواه یه آهنگ پیشنهاد بده و گوش بدی 🎧','یه عکس از چیزی بفرست که رنگش آبی/بنفشه 💜','بهش بگو دلت می‌خواد کجا با هم قدم بزنید 🚶','ازش بپرس دوست داره بچه‌گی‌هاش چیکار می‌کرد، یه خاطره تعریف کنه','برای امشب یه فیلم یا سریال انتخاب کنید و هم‌زمان ببینید','یه جمله‌ی انگیزشی برای فردای اون بنویس 💪','به اون بگو چقدر بهش افتخار می‌کنی'];
function gift(){const dn=Math.floor((Date.now()+3.5*HOUR)/864e5),k='gift_'+dn;try{if(localStorage.getItem('kgift')===k)return}catch(e){}
 if(document.querySelector('.panel'))return;try{localStorage.setItem('kgift',k)}catch(e){}
 const t=G[dn%G.length];const o=h('div','gfo');const c=h('div','gfc');c.innerHTML='<div class="gfe">🎁</div><b>هدیه‌ی امروز</b><p></p>';c.querySelector('p').textContent=t;
 const r=h('div','gfb');const s=h('button','gfs','بفرست برای '+K.name+' 💌'),x=h('button','gfx','باشه 💗');r.append(x,s);c.appendChild(r);o.appendChild(c);document.body.appendChild(o);
 const un=K.pushBack?K.pushBack(()=>o.remove()):()=>{};const shut=()=>{un();o.remove()};o.onclick=e=>{if(e.target===o)shut()};x.onclick=shut;
 s.onclick=async()=>{shut();const{error}=await sb.from('messages').insert({kind:'text',body:'🎁 '+t});K.toast(error?'نرفت':'فرستاده شد 💌')}}
setTimeout(gift,2500);
// ---------- streak
let vis={};
async function loadStreak(){try{await sb.from('visits').upsert({day:tday()},{onConflict:'day,uid',ignoreDuplicates:true});
 const{data}=await sb.from('visits').select('day,uid').gte('day',tday(-80));vis={};(data||[]).forEach(r=>{(vis[r.day]=vis[r.day]||new Set()).add(r.uid)});paint()}catch(e){}}
const both=d=>vis[d]&&vis[d].size>=2;
function streak(){let o=0;if(!both(tday()))o=-1;let n=0;while(both(tday(o))){n++;o--;if(n>90)break}return n}
function paint(){const dp=document.getElementById('dp');if(!dp)return;let e=document.getElementById('strk');if(!e){e=document.createElement('span');e.id='strk';e.style.cssText='margin-inline-start:8px;white-space:nowrap';dp.appendChild(e)}
 const n=streak(),today=both(tday());e.textContent=n?'🔥 '+K.fa(n):'';e.title=today?'امروز هر دو اومدید ♥':K.name+' هنوز امروز نیومده';
 const ms=[7,30,100,200,365];try{if(n&&today&&ms.includes(n)&&localStorage.getItem('kms')!==String(n)){localStorage.setItem('kms',String(n));K.toast('🎉 '+K.fa(n)+' روز پشت‌سرهم با هم اومدید!');K.missFx&&K.missFx(false)}}catch(x){}}
// ---------- shared cat
let fed=0;const hungry=()=>!fed||Date.now()-fed>HUNGRY;
async function loadCat(){try{const{data}=await sb.from('home').select('v,at').eq('k','cat').limit(1);const r=data&&data[0];if(r&&r.v&&r.v.fed)fed=Math.max(fed,r.v.fed);
 if(typeof cat!=='undefined'){if(!hungry()){cat.need=null;try{clearTimeout(catTimer)}catch(e){}}else if(!cat.need&&window.catAsk){setTimeout(()=>{if(!cat.need&&hungry())catAsk();K.toast('🐱 گربه گشنشه'+(fed?' (از '+K.fa(Math.round((Date.now()-fed)/HOUR))+' ساعت پیش)':''))},2500)}}}catch(e){}}
if(window.catAsk){const _a=window.catAsk;window.catAsk=function(){if(!hungry()){try{scheduleAsk()}catch(e){}return}_a()}}
K.on('catfed',async()=>{fed=Date.now();try{await sb.from('home').upsert({k:'cat',v:{fed,by:K.role}},{onConflict:'k'})}catch(e){}});
try{sb.channel('life-live').on('postgres_changes',{event:'*',schema:'public',table:'home'},p=>{const r=p.new;if(r&&r.k==='cat'&&r.v&&r.v.fed&&r.v.fed>fed+1000){fed=r.v.fed;if(r.v.by!==K.role){K.toast('🐱 '+K.name+' به گربه غذا داد');if(typeof cat!=='undefined'){cat.need=null;try{clearTimeout(catTimer);scheduleAsk()}catch(e){}}}}}).on('postgres_changes',{event:'*',schema:'public',table:'visits'},()=>loadStreak()).subscribe()}catch(e){}
loadStreak();setTimeout(loadCat,2500);
});
