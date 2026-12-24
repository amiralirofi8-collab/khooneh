K.mods.push(K=>{
const sb=K.sb,h=K.h;
const Q=['اولین چیزی که از من دیدی و توی ذهنت موند چی بود؟','بهترین خاطره‌ی بچگیت چیه؟','اگه فردا می‌تونستیم یک روز کامل با هم باشیم، چیکار می‌کردیم؟','یه عادت من که دوستش داری؟','یه چیزی که ازش می‌ترسی و تا حالا به کسی نگفتی؟','آرزوی ده سال دیگه‌ت چیه؟','بهترین هدیه‌ای که تا حالا گرفتی چی بود؟','یه آهنگ که منو یاد تو می‌ندازه؟','امروز چی باعث شد لبخند بزنی؟','اگه می‌تونستی یه جای دنیا با من بری، کجا؟','یه خاطره‌ی خنده‌دار از دوران مدرسه‌ت؟','چی توی من بیشتر از همه آرومت می‌کنه؟','اگه یه ابرقدرت داشتی، چی بود؟','غذای مورد علاقه‌ت که دوست داری با هم بخوریم؟','یه چیزی که تو رابطه‌مون بیشتر می‌خوای؟','اولین باری که فهمیدی دوستم داری یادته؟','بدترین روز زندگیت چی بود و چی کمکت کرد؟','یه کتاب یا فیلم که دوست داری با هم ببینیم؟','تو چه چیزی از خودت خوشت میاد؟','اگه بتونی یه چیز توی گذشته‌ت عوض کنی، چی؟','یه چیز کوچیک که حال منو خوب می‌کنه؟','خونه‌ی رویایی‌مون چه شکلیه؟','یه ترس بچگی که هنوز باهاته؟','چه چیزی تو رو از ته دل می‌خندونه؟','اگه یه روز مخفیانه بیام دم در خونه‌ت، چی می‌شه؟','بهترین توصیه‌ای که تا حالا شنیدی؟','یه چیزی که دوست داری یاد بگیری؟','کدوم لحظه‌ی با هم بودنمون رو بیشتر دوست داری؟','اسم بچه‌ی رویایی‌مون؟ 😄','یه چیزی که ازم یاد گرفتی؟','وقتی دلت می‌گیره، چی آرومت می‌کنه؟','یه سورپرایز که دوست داری برات بسازم؟','اگه می‌تونستی یه شب رو دوباره زنده کنی، کدوم؟','کدوم فصل رو بیشتر دوست داری و چرا؟','یه رازِ کوچیک که تا حالا نگفتی؟','چه چیزی از دوری ما سخت‌ترینه؟','چه چیزی از دوری ما رو قشنگ کرده؟','اولین چیزی که وقتی همدیگه رو ببینیم می‌خوای بگی؟','یه لباس که دوست داری من بپوشم؟','یه جای شهرتون که می‌خوای با هم بریم؟','اگه یه روز به من اجازه بدی همه‌چی رو انتخاب کنم، چه برنامه‌ای می‌چینم؟','یه شعر یا جمله که برات خاصه؟','چه عادتی از خودت می‌خوای ترک کنی؟','بهترین جای دنیا برای تو کجاست؟','یه شوخی داخلی که فقط خودمون می‌فهمیم؟','وقتی من نیستم چی بیشتر از همه دلت می‌خواد؟','اگه فردا آخر دنیا بود، امشب چی می‌گفتی؟','یه رنگ که منو یاد تو می‌ندازه؟','اگه یه حیوون بودی، کدوم؟','چه چیزی تو زندگی بهت آرامش می‌ده؟','ده سال دیگه توی عکس‌مون چی می‌خوای ببینی؟','یه قولی که دوست داری بهم بدی؟'];
const day=()=>new Date(Date.now()+3.5*3600e3).toISOString().slice(0,10);
const dn=()=>Math.floor((Date.now()+3.5*3600e3)/864e5);
const qOf=d=>Q[((Math.floor(Date.parse(d)/864e5))%Q.length+Q.length)%Q.length];
const fd=d=>{try{return new Date(d+'T12:00:00Z').toLocaleDateString('fa-IR',{month:'long',day:'numeric'})}catch(e){return d}};
let rows=[],box=null,chip=null;
async function load(){const{data,error}=await sb.from('dq').select('*').order('day',{ascending:false}).limit(400);if(error){K.toast('سؤال امروز لود نشد: '+(error.message||''));return}rows=data||[];badge();draw()}
const mine=d=>rows.find(r=>r.day===d&&r.author===K.uid),theirs=d=>rows.find(r=>r.day===d&&r.author!==K.uid);
function badge(){if(chip)chip.textContent=mine(day())?'❓ سؤال امروز':'❓ سؤال امروز •'}
async function save(a){const d=day(),m=mine(d);let r;if(m)r=await sb.from('dq').update({answer:a}).eq('day',d).eq('author',K.uid);else r=await sb.from('dq').insert({day:d,answer:a});if(r.error){K.toast('ذخیره نشد: '+(r.error.message||''));return}K.toast('ثبت شد ✅');await load()}
function draw(){if(!box)return;box.innerHTML='';const d=day(),m=mine(d),t=theirs(d);
 box.appendChild(h('div','dqh','سؤال امروز · '+fd(d)));box.appendChild(h('div','dqq',qOf(d)));
 const ta=h('textarea');ta.rows=3;ta.id='dqa';ta.placeholder='جوابت…';ta.value=m?m.answer:'';box.appendChild(ta);
 const b=h('button','btn',m?'✏ ویرایش جواب':'ثبت جواب');b.onclick=()=>{const v=ta.value.trim();if(!v){K.toast('اول یه چیزی بنویس');return}b.disabled=true;save(v).finally(()=>b.disabled=false)};box.appendChild(b);
 if(!m)box.appendChild(h('div','sub','جواب فرفری بعد از اینکه جواب خودت رو بنویسی باز می‌شه.'.replace('فرفری',K.name)));
 else if(!t)box.appendChild(h('div','dqw','⏳ منتظر جواب '+K.name+'…'));
 else{const cc=h('div','dqb');cc.append(h('div','dqa me','<b>'+K.myName+'</b><span></span>'),h('div','dqa th','<b>'+K.name+'</b><span></span>'));cc.children[0].lastChild.textContent=m.answer;cc.children[1].lastChild.textContent=t.answer;box.appendChild(cc)}
 const days=[...new Set(rows.map(r=>r.day))].filter(x=>x!==d&&mine(x)&&theirs(x));
 if(days.length){box.appendChild(h('div','dqh','قبلی‌ها'));days.forEach(x=>{const e=h('div','dqo');e.append(h('div','dqq2',fd(x)+' — '+qOf(x)));const a1=h('div','dqa me','<b>'+K.myName+'</b><span></span>'),a2=h('div','dqa th','<b>'+K.name+'</b><span></span>');a1.lastChild.textContent=mine(x).answer;a2.lastChild.textContent=theirs(x).answer;e.append(a1,a2);box.appendChild(e)})}}
K.open.daily=()=>K.panel('❓ سؤال امروز',api=>{const b=api.el;b.style.overflow='auto';box=h('div','dq');b.appendChild(box);load();
 sb.channel('dq-live').on('postgres_changes',{event:'*',schema:'public',table:'dq'},()=>{load()}).subscribe()},{onclose:()=>{box=null}});
chip=document.createElement('button');chip.className='pill';chip.textContent='❓ سؤال امروز';chip.onclick=()=>K.open.daily();const c=document.getElementById('chips');c&&c.appendChild(chip);
load().catch(()=>{});
});
