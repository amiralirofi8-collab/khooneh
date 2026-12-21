K.mods.push(K=>{
const sb=K.sb,h=K.h;
const COV=[['#1b2440','#e3a72f'],['#c8453b','#f4e9d3'],['#e3a72f','#1b2440'],['#2a5db0','#f4e9d3'],['#6b3f24','#e3a72f'],['#3b3b44','#f4e9d3']];
const MOODS=['دلخورم','ناراحتم','خوشحالم','دلتنگم','خسته‌ام','عصبانی‌ام','آرومم','عاشقم'];
const DN=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'];
const tehranDow=()=>{const w=new Date().toLocaleString('en-US',{timeZone:'Asia/Tehran',weekday:'short'});return['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(w)};
K.open.diary=()=>K.panel('📖 Diary',api=>{
 let tab='mine',day=5,isOpen=false;const tabs=h('div','tabs'),body=h('div','pad');api.el.append(tabs,body);
 const entry=e=>{const c=COV[+e.cover||0]||COV[0];const d=h('div','card');d.style.borderRight='6px solid '+c[0];
  d.innerHTML='<div class="sub">'+new Date(e.created_at).toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})+' · '+K.hm(e.created_at)+(e.mood?' · '+e.mood:'')+'</div>';
  const b=h('div');b.style.cssText='white-space:pre-wrap;line-height:2;margin-top:6px';b.textContent=e.body;d.appendChild(b);return d};
 async function drawMine(){body.innerHTML='';let cov=0,mood='';
  const f=h('div','card');const cv=h('div','row2');COV.forEach((c,i)=>{const x=h('div','cov'+(i===0?' on':''));x.style.background=c[0];x.onclick=()=>{cov=i;cv.querySelectorAll('.cov').forEach((y,j)=>y.classList.toggle('on',j===i))};cv.appendChild(x)});
  const md=h('div','mood');MOODS.forEach(m=>{const b=h('button','ib',m);b.onclick=()=>{mood=mood===m?'':m;md.querySelectorAll('.ib').forEach(y=>y.classList.toggle('on',y.textContent===mood))};md.appendChild(b)});
  const ta=h('textarea','ta');ta.placeholder='امروز چی گذشت؟…';const sv=h('button','btn','ذخیره');sv.style.marginTop='8px';
  sv.onclick=async()=>{const t=ta.value.trim();if(!t)return;sv.disabled=true;const{error}=await sb.from('diary_entries').insert({body:t,mood:mood||null,cover:String(cov)});sv.disabled=false;if(error){K.toast('ذخیره نشد');return}K.toast('ذخیره شد ✓');drawMine()};
  f.append(cv,md,ta,sv);body.appendChild(f);
  const{data}=await sb.from('diary_entries').select('*').eq('author',K.uid).order('created_at',{ascending:false});
  (data||[]).forEach(e=>body.appendChild(entry(e)))}
 async function drawTheirs(){body.innerHTML='';
  const{data:o}=await sb.rpc('diary_open');isOpen=!!o;const{data:s}=await sb.from('settings').select('*').eq('key','diary_day').single();day=s?+s.value:5;
  if(!isOpen){const left=(day-tehranDow()+7)%7;body.innerHTML='<div class="lock">🔒<br>دفتر '+K.name+' فقط روز <b>'+DN[day]+'</b> باز می‌شه<br><span class="sub">'+K.fa(left)+' روز دیگه</span></div>'}
  else{const{data}=await sb.from('diary_entries').select('*').neq('author',K.uid).order('created_at',{ascending:false});body.innerHTML='<div class="sub" style="text-align:center;margin-bottom:8px">🔓 امروز دفتر '+K.name+' بازه</div>';(data||[]).forEach(e=>body.appendChild(entry(e)));if(!(data||[]).length)body.innerHTML+='<div class="lock sub">هنوز چیزی ننوشته</div>'}
  const c=h('div','card');c.innerHTML='<div class="sub">روز بازشدن دفتر هر کدوم (هر هفته یک روز، تمام روز)</div>';const sel=h('select');sel.style.cssText='margin-top:6px;padding:8px;border-radius:10px;background:#10162c;color:#f4e9d3;font:inherit;border:1px solid #fff3';DN.forEach((n,i)=>{const o=h('option',null,n);o.value=i;if(i===day)o.selected=true;sel.appendChild(o)});
  sel.onchange=async()=>{const{error}=await sb.from('settings').update({value:+sel.value}).eq('key','diary_day');K.toast(error?'تغییر نکرد':'روز عوض شد ✓');drawTheirs()};c.appendChild(sel);body.appendChild(c)}
 const draw=()=>{tabs.innerHTML='';[['mine','دفتر من'],['theirs','دفتر '+K.name]].forEach(([k,l])=>{const b=h('button','ib'+(tab===k?' on':''),l);b.onclick=()=>{tab=k;draw()};tabs.appendChild(b)});tab==='mine'?drawMine():drawTheirs()};draw()});
});
