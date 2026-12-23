K.mods.push(K=>{
const sb=K.sb,h=K.h,A=K.A;const LIM=1073741824,PART=50*1048576,CH=45*1048576,MAXF=450*1048576;
const FAST=location.hash.includes('fast');
async function usage(){const d={songs:0,voice:0,video:0,movies:0,other:0};
 for(const p of ['songs','voice','video']){const{data}=await sb.storage.from('media').list(p,{limit:1000});(data||[]).forEach(f=>d[p]+=(f.metadata&&f.metadata.size)||0)}
 const{data:fl}=await sb.storage.from('media').list('movies',{limit:1000});for(const f of fl||[]){if(f.metadata){d.movies+=f.metadata.size||0;continue}const{data}=await sb.storage.from('media').list('movies/'+f.name,{limit:1000});(data||[]).forEach(x=>d.movies+=(x.metadata&&x.metadata.size)||0)}
 d.t=d.songs+d.voice+d.video+d.movies;return d}
const mb=n=>(n/1048576).toFixed(n>1e8?0:1);
const hash=s=>{let x=5381;for(const c of s)x=((x<<5)+x+c.charCodeAt(0))>>>0;return x.toString(36)};
K.open.movies=()=>{K.panel('🎬 Movie night',async api=>{
 const body=h('div','pad');api.el.appendChild(body);
 async function draw(){body.innerHTML='';
  const U=await usage().catch(()=>({t:0,songs:0,voice:0,video:0,movies:0})),u=U.t,pc=Math.min(100,u/LIM*100);
  const sc=h('div','card','<div class="row2"><div class="fill">فضای ذخیره‌سازی</div><div class="sub">'+mb(u)+' از ۱۰۲۴ مگابایت</div></div><div class="bar2'+(pc>=80?' warn':'')+'" style="margin-top:8px"><i style="width:'+pc+'%"></i></div>'+(pc>=80?'<div style="color:#f0b3ad;margin-top:6px;font-size:13px">⚠ فضا داره پر می‌شه؛ فیلم‌های دیده‌شده رو حذف کنید</div>':''));sc.appendChild(h('div','sub','🎵 آهنگ‌ها '+mb(U.songs)+' · 🎤 ویس‌های چت '+mb(U.voice)+' · 🎞 ویدیوی چت '+mb(U.video)+' · 🍿 فیلم‌ها '+mb(U.movies)+' (مگابایت)')).style.cssText='margin-top:8px;line-height:1.9';body.appendChild(sc);
  const info=h('div','card','<div style="font-weight:700">آماده‌کردن فیلم (روی کامپیوتر)</div><div class="sub" style="line-height:1.9;margin-top:4px">فایل‌های بالای ۵۰ مگابایت هم آپلود می‌شن (خودکار تکه‌تکه می‌شن، تا ۴۵۰ مگابایت برای هر فایل). برای فیلم کامل این دستور فیلم رو فشرده و به تکه‌های ~۱۴ دقیقه‌ای تقسیم می‌کنه (ffmpeg لازمه):</div><div dir="ltr" style="user-select:text;-webkit-user-select:text;font-size:11px;background:#10162c;border-radius:10px;padding:8px;margin-top:6px;word-break:break-all">ffmpeg -i film.mkv -vf scale=-2:480 -c:v libx264 -b:v 330k -c:a aac -b:a 64k -f segment -segment_time 840 -reset_timestamps 1 part%02d.mp4</div>');body.appendChild(info);
  const up=h('div','card');up.innerHTML='<div style="font-weight:700;margin-bottom:6px">＋ فیلم جدید</div>';const ti=h('input');ti.placeholder='اسم فیلم';ti.style.cssText='width:100%;padding:10px;border-radius:12px;border:1px solid #fff3;background:#10162c;color:#f4e9d3;font:inherit;font-size:16px;margin-bottom:8px';
  const fi=h('input');fi.type='file';fi.accept='video/*';fi.multiple=true;fi.style.cssText='width:100%;margin-bottom:8px;color:#f4e9d3';const bt=h('button','btn','آپلود');const stt=h('div','sub');stt.style.marginTop='6px';
  up.append(ti,fi,bt,stt);body.appendChild(up);
  bt.onclick=async()=>{const fs=[...fi.files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));if(!fs.length||!ti.value.trim()){K.toast('اسم و فایل‌ها رو بده');return}
   if(fs.some(f=>f.size>MAXF)){K.toast('هر فایل باید کمتر از ۴۵۰ مگابایت باشه (دستور بالا رو روی کامپیوتر بزن)');return}
   if(u+fs.reduce((a,f)=>a+f.size,0)>LIM){K.toast('جا کافی نیست');return}
   bt.disabled=true;const rel=await K.keepAwake();const pr=K.prog(up);stt.textContent='صفحه رو خاموش نکن و از سایت بیرون نرو تا آپلود تموم بشه';
   const slug=hash(fs.map(f=>f.name+f.size).join('|'));const{data:ex}=await sb.storage.from('media').list('movies/'+slug,{limit:1000});const have={};(ex||[]).forEach(x=>have[x.name]=x.metadata&&x.metadata.size);
   const total=fs.reduce((a,f)=>a+f.size,0);
   const plan=fs.map((f,i)=>{const e=(f.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'');const nc=Math.ceil(f.size/CH);return Array.from({length:nc},(_,j)=>({n:String(i).padStart(3,'0')+(nc>1?'_'+String(j).padStart(2,'0'):'')+'.'+e,a:j*CH,b:Math.min(f.size,(j+1)*CH)}))});
   let base=0;plan.forEach(pl=>pl.forEach(c=>{if(have[c.n]===c.b-c.a)base+=c.b-c.a}));
   const parts=[];try{for(let i=0;i<fs.length;i++){const f=fs[i],paths=[];
     for(let j=0;j<plan[i].length;j++){const c=plan[i][j],p='movies/'+slug+'/'+c.n,sz=c.b-c.a;paths.push(p);
      const lb='تکه '+K.fa(i+1)+' از '+K.fa(fs.length)+(plan[i].length>1?' ('+K.fa(j+1)+'/'+K.fa(plan[i].length)+')':'');
      if(have[c.n]!==sz){await K.upload(p,plan[i].length>1?f.slice(c.a,c.b):f,f.type||'video/mp4',o=>pr.set(base+o.loaded,total,o.speed,lb));base+=sz}else pr.set(base,total,0,lb+' از قبل هست ✓')}
     parts.push(paths.length>1?{path:paths[0],paths,size:f.size}:{path:paths[0],size:f.size})}
    const{error:ie}=await sb.from('movies').insert({title:ti.value.trim(),parts});if(ie)throw ie;pr.done('فیلم آپلود شد ✓');rel();K.toast('فیلم آماده‌ست 🍿');setTimeout(draw,1200)}catch(x){rel();pr.msg('قطع شد: '+(x.message||'')+'\nدوباره «آپلود» رو بزن؛ از تکه‌ای که مونده ادامه می‌ده');bt.disabled=false}};
  const{data}=await sb.from('movies').select('*').order('created_at',{ascending:false});
  (data||[]).forEach(m=>{const c=h('div','card');const sz=(m.parts||[]).reduce((a,p)=>a+(p.size||0),0);c.innerHTML='<div style="font-weight:700">🍿 '+m.title+'</div><div class="sub">'+K.fa((m.parts||[]).length)+' تکه · '+mb(sz)+' MB · '+(m.uploader===K.uid?K.myName:K.name)+'</div>';
   const r=h('div','row2');r.style.marginTop='8px';const w=h('button','btn','▶ تماشا');w.onclick=()=>player(m);const d=h('button','btn g','🗑 حذف');d.onclick=async()=>{await del(m);draw()};r.append(w,d);c.appendChild(r);body.appendChild(c)});
  if(!(data||[]).length)body.appendChild(h('div','lock sub','هنوز فیلمی نیست. جمعه‌شب فیلم بذارید 🍿'));
  const used=new Set();(data||[]).forEach(m=>(m.parts||[]).forEach(p=>(p.paths||[p.path]).forEach(x=>used.add(x))));
  if(U.movies>0){const oc=h('div','card');oc.innerHTML='<div style="font-weight:700">🧹 فایل‌های نیمه‌کاره</div><div class="sub" style="line-height:1.9;margin-top:4px">فایل‌هایی که از آپلودهای ناتمام مونده و توی هیچ فیلمی نیستن، جا می‌گیرن. این دکمه فقط همین‌ها رو پاک می‌کنه، فیلم‌های سالم دست نمی‌خورن.</div>';
   const cb=h('button','btn g','پاک‌کردن فایل‌های بی‌صاحب');cb.style.marginTop='8px';
   cb.onclick=async()=>{cb.disabled=true;cb.textContent='در حال پاک‌کردن…';let n=0,sz=0;try{const{data:fl}=await sb.storage.from('media').list('movies',{limit:1000});const del=[];
     for(const f of fl||[]){if(f.metadata){const p='movies/'+f.name;if(!used.has(p)){del.push(p);sz+=f.metadata.size||0}continue}
      const{data:ch}=await sb.storage.from('media').list('movies/'+f.name,{limit:1000});(ch||[]).forEach(x=>{const p='movies/'+f.name+'/'+x.name;if(!used.has(p)){del.push(p);sz+=(x.metadata&&x.metadata.size)||0}})}
     for(let i=0;i<del.length;i+=50){const{error}=await sb.storage.from('media').remove(del.slice(i,i+50));if(error)throw error;n+=Math.min(50,del.length-i)}
     K.toast(n?n+' فایل پاک شد ('+mb(sz)+' مگابایت)':'فایل بی‌صاحبی پیدا نشد');draw()}catch(e){cb.disabled=false;cb.textContent='پاک‌کردن فایل‌های بی‌صاحب';K.toast('پاک نشد: '+(e.message||''))}};
   oc.appendChild(cb);body.appendChild(oc)}}
 draw()})};
async function del(m){try{await sb.storage.from('media').remove((m.parts||[]).flatMap(p=>p.paths||[p.path]));await sb.from('movies').delete().eq('id',m.id);K.toast('حذف شد')}catch(e){K.toast('حذف نشد')}}
function player(m){let pi=0,applying=false,kt=null,fs=false;
 const hd=document.createTextNode('🍿 '+m.title);
 const pan=K.panel(hd,api=>{
  const el=api.el;const vig=h('div','vig');const sofa=new Image();sofa.src=A('sofa');sofa.style.cssText='left:50%;margin-left:-100px;top:34px;width:200px';vig.appendChild(sofa);const cp=new Image();cp.style.cssText='left:50%;margin-left:-62px;top:4px;height:96px;display:none';vig.appendChild(cp);const sg=new Image();sg.style.cssText='left:calc(50% + 80px);top:24px;height:100px';vig.appendChild(sg);
  const box=h('div','mv');const v=document.createElement('video');v.controls=true;v.playsInline=true;v.setAttribute('webkit-playsinline','');box.appendChild(v);
  const ov=h('div','ov');box.appendChild(ov);const inp=h('div','comp');inp.style.cssText='position:absolute;left:0;right:0;bottom:0;display:none;z-index:4700;padding:6px 8px';const ti=h('input');ti.placeholder='Message…';ti.style.cssText='flex:1;border-radius:18px;border:1px solid #fff3;background:#10162cdd;color:#f4e9d3;padding:8px 12px;font:inherit;font-size:16px';const sd=h('button','rb','➤');inp.append(ti,sd);box.appendChild(inp);
  const bar=h('div','pad');const st=h('div','sub');st.style.textAlign='center';
  const r=h('div','row2');r.style.cssText='justify-content:center;flex-wrap:wrap';const bf=h('button','btn g','⛶ تمام‌صفحه');const bc=h('button','btn g','💬 چت');r.append(bf,bc);bar.append(r,st);
  el.append(vig,box,bar);
  const loadPart=async(i,t,play)=>{pi=i;const pp=m.parts[i];if(pp.paths){st.textContent='در حال آماده‌سازی تکه…';const bs=[];for(const x of pp.paths){bs.push(await(await fetch(await K.signed(x))).blob())}if(v._u)URL.revokeObjectURL(v._u);v._u=URL.createObjectURL(new Blob(bs,{type:'video/mp4'}));v.src=v._u}else v.src=await K.signed(pp.path);v.addEventListener('loadedmetadata',function f(){v.removeEventListener('loadedmetadata',f);if(t)v.currentTime=t;if(play)v.play().catch(()=>{})});st.textContent='تکه '+K.fa(i+1)+' از '+K.fa(m.parts.length)};
  loadPart(0);
  const send=(a,extra)=>K.bc('mv',Object.assign({id:m.id,a,t:v.currentTime,part:pi},extra));
  const guard=f=>{applying=true;try{f()}catch(e){}setTimeout(()=>applying=false,500)};
  v.onplay=()=>!applying&&send('play');v.onpause=()=>!applying&&!v.ended&&send('pause');v.onseeked=()=>!applying&&send('seek');
  v.onended=async()=>{if(pi<m.parts.length-1){await loadPart(pi+1,0,true);send('part',{t:0})}else{const c=h('div','card');c.innerHTML='<div>تماشا تموم شد 🎬 فیلم رو حذف کنم تا جا باز بشه؟</div>';const rr=h('div','row2');rr.style.marginTop='8px';const d=h('button','btn r','حذف');d.onclick=async()=>{await del(m);api.close()};const k=h('button','btn g','نگه دار');k.onclick=()=>c.remove();rr.append(d,k);c.appendChild(rr);bar.appendChild(c)}};
  K.on('mv',p=>{if(p.id!==m.id||api.closed)return;
   if(p.a==='kiss'){kiss();return}
   guard(async()=>{if(p.part!==pi)await loadPart(p.part,p.t,p.a==='play');else{if(Math.abs(v.currentTime-p.t)>1.5)v.currentTime=p.t;if(p.a==='play')v.play().catch(()=>{});if(p.a==='pause')v.pause()}})});
  // overlay chat
  const oc=h('div');
  K.on('chatmsg',({m:x,live})=>{if(!fs||!live||api.closed)return;const b=h('div','bb');b.style.cssText=x.sender===K.uid?'background:#c8453b;color:#fff;align-self:flex-end':'';b.textContent=x.kind==='text'?(K.msgText?K.msgText(x.body):x.body):x.kind==='sticker'?'🙂':'🎤';ov.appendChild(b);setTimeout(()=>{b.style.transition='opacity 1s';b.style.opacity=0;setTimeout(()=>b.remove(),1000)},6000)});
  const doSend=async()=>{const t=ti.value.trim();if(!t)return;ti.value='';await sb.from('messages').insert({kind:'text',body:t})};sd.onclick=doSend;ti.onkeydown=e=>{if(e.key==='Enter')doSend()};
  bc.onclick=()=>{inp.style.display=inp.style.display==='none'?'flex':'none'};
  bf.onclick=()=>{fs=!fs;box.classList.toggle('fs',fs);bf.textContent=fs?'⛶ خروج':'⛶ تمام‌صفحه';if(!fs)inp.style.display='none';else inp.style.display='none';if(fs){const rq=box.requestFullscreen||box.webkitRequestFullscreen;try{rq&&rq.call(box)}catch(e){}}else{try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}}};
  // sofa vignette + kiss
  const vis=()=>{const both=K.partnerOnline()&&K.partnerPres()&&K.partnerPres().w===m.id;
   if(both){cp.src=A('cp1');cp.style.display='';sg.style.display='none'}else{cp.style.display='none';sg.src=A(K.role==='boy'?'bw1':'gw1');sg.style.display=''}
   if(both&&K.role==='boy'&&!kt)kt=setTimeout(()=>{K.bc('mv',{id:m.id,a:'kiss'});kiss()},FAST?8000:(5+Math.random()*5)*60000);
   if(!both&&kt){clearTimeout(kt);kt=null}st.textContent=(both?'هر دو دارید فیلم می‌بینید 💞 · ':'')+st.textContent.replace(/^.*· /,'')};
  K.on('presence',()=>{if(!api.closed)vis()});
  function kiss(){cp.src=A('cp5');for(let i=0;i<6;i++)setTimeout(()=>{const x=h('div','hp','♥');x.style.left=(48+Math.random()*10)+'%';x.style.top='70px';x.style.color='#c8453b';vig.appendChild(x);setTimeout(()=>x.remove(),2600)},i*350);setTimeout(()=>{cp.src=A('cp1');kt=null;vis()},5500)}
  K.goTo(150,610);K.track({w:m.id});vis();
  api.stop=()=>{};
 },{onclose:()=>{K.track({w:null});clearTimeout(kt);try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}}})}
});
