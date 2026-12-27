K.mods.push(K=>{
const sb=K.sb,h=K.h,A=K.A;
let msgs=[],ids=new Set(),pan=null,list=null,status=null,pst='idle',unread=0;
const DAY=864e5;
const isMiss=m=>m.kind==='text'&&/^⟦miss\|⟧/.test(m.body||'');
K.missFx=(inc)=>{const o=document.createElement('div');o.className='missfx';for(let i=0;i<22;i++){const s=document.createElement('i');s.textContent=['💗','💖','💕','❤️'][i%4];s.style.left=(5+Math.random()*90)+'%';s.style.animationDelay=(Math.random()*1.4)+'s';s.style.fontSize=(18+Math.random()*26)+'px';o.appendChild(s)}document.body.appendChild(o);setTimeout(()=>o.remove(),4200);if(inc){try{navigator.vibrate&&navigator.vibrate([200,100,200,100,400])}catch(e){}K.toast('💗 '+K.name+' دلش برات تنگ شده')}};
let lastMiss=0;K.sendMiss=async()=>{if(Date.now()-lastMiss<8000){K.toast('یه کم صبر کن 😅');return}lastMiss=Date.now();const ok=await ins({kind:'text',body:'⟦miss|⟧💗 دلم برات تنگ شده'});if(ok){K.missFx(false);K.toast('فرستاده شد 💗')}};
{const b=document.createElement('button');b.className='pill';b.textContent='💗 دلم تنگ شده';b.onclick=()=>K.sendMiss();const cs=document.getElementById('chips');cs&&cs.appendChild(b)}
const lastRead=()=>+(localStorage.getItem('lr')||0);
let bnT=0;function banner(m){let b=document.getElementById('kbn');if(!b){b=h('div');b.id='kbn';b.className='kbn';document.body.appendChild(b)}
 b.innerHTML='';const av=K.avatar(K.other);const tx=h('div','kbt');tx.append(h('b',null,K.name),h('span',null,isMiss(m)?'💗 دلم برات تنگ شده':snip(m)));b.append(av,tx);b.onclick=()=>{b.classList.remove('on');K.open.chat&&K.open.chat()};
 requestAnimationFrame(()=>b.classList.add('on'));clearTimeout(bnT);bnT=setTimeout(()=>b.classList.remove('on'),4500)}
function addMsg(m,live){if(m.sender===K.uid){for(const[tid,t]of pend){if(t.kind===m.kind&&t.body===m.body){pend.delete(tid);document.querySelectorAll('[data-mid="'+tid+'"]').forEach(e=>e.remove());break}}}if(ids.has(m.id))return;ids.add(m.id);msgs.push(m);K.emit('chatmsg',{m,live});
 if(pan&&list){render(m);scroll()}
 if(live&&m.sender!==K.uid&&isMiss(m)){K.missFx(true)}
 if(live&&m.sender!==K.uid){ if(pan){setRead()}else{unread++;badge();banner(m);notify()} }}
function markRead(){if(!list||document.visibilityState!=='visible')return;const ids=msgs.filter(m=>m.sender!==K.uid&&!m.read_at&&m.id!=null).map(m=>m.id);if(!ids.length)return;const t=new Date().toISOString();ids.forEach(id=>{const m=msgs.find(x=>x.id===id);if(m)m.read_at=t});sb.from('messages').update({read_at:t}).in('id',ids).then(()=>{},()=>{})}
document.addEventListener('visibilitychange',()=>{try{markRead()}catch(e){}});
function setRead(){markRead();const l=msgs.length?msgs[msgs.length-1].id:0;try{localStorage.setItem('lr',l)}catch(e){}unread=0;badge()}
function badge(){const b=document.getElementById('chip_chat');if(b)b.innerHTML='💬 Chat'+(unread?` <b>(${K.fa(unread)})</b>`:'')}
function notify(){try{if(document.hidden&&window.Notification&&Notification.permission==='granted'){navigator.serviceWorker.ready.then(r=>r.showNotification('خونه',{body:K.name+' پیام فرستاد',icon:'icon-192.png',tag:'msg'}))}}catch(e){}}
let loadErr=null;
async function load(){const{data,error}=await sb.from('messages').select('*').order('created_at',{ascending:false}).limit(300);loadErr=error;
 (data||[]).reverse().forEach(m=>addMsg(m,false));
 const lr=lastRead();unread=msgs.filter(m=>m.sender!==K.uid&&m.id>lr).length;badge();cleanup()}
async function cleanup(){const old=msgs.filter(m=>m.sender===K.uid&&(m.kind==='voice'||m.kind==='video')&&Date.now()-new Date(m.created_at)>7*DAY);
 if(!old.length)return;try{await sb.storage.from('media').remove(old.map(m=>m.media_path));await sb.from('messages').delete().in('id',old.map(m=>m.id))}catch(e){}}
sb.channel('db-msgs').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},p=>addMsg(p.new,true)).on('postgres_changes',{event:'DELETE',schema:'public',table:'messages'},p=>{const id=p.old&&p.old.id;if(id==null)return;msgs=msgs.filter(x=>x.id!==id);document.querySelectorAll('[data-mid="'+id+'"]').forEach(e=>e.remove());updatePins()}).on('postgres_changes',{event:'UPDATE',schema:'public',table:'messages'},p=>{const x=msgs.find(y=>y.id===p.new.id);if(x){Object.assign(x,p.new);redraw(x)}}).subscribe();
load();
async function poll(){try{const last=msgs.length?msgs[msgs.length-1].id:0;const{data}=await sb.from('messages').select('*').gt('id',last).order('id',{ascending:true});(data||[]).forEach(m=>addMsg(m,true))}catch(e){}}
setInterval(()=>poll(),pan?3000:8000);
// status
K.on('presence',()=>upd());K.on('typing',p=>{pst=p.s;upd();clearTimeout(K._tt);if(p.s!=='idle')K._tt=setTimeout(()=>{pst='idle';upd()},4000)});
function upd(){if(!status)return;const on=K.partnerOnline();
 status.textContent=pst==='typing'&&on?'در حال نوشتن…':pst==='rec'&&on?'در حال ضبط ویس…':on?'آنلاین ●':(()=>{const t=+localStorage.getItem('ls');return t?'آخرین بازدید '+K.hm(t):'آفلاین'})()}
let tTimer=0;const typing=s=>K.bc('typing',{s});
// ----- bubbles
function attachMenu(btn){closeMenu();if(!boxRef)return;const o=h('div','mov');o.onclick=e=>{if(e.target===o)o.remove()};const card=h('div','mcard2 am');o.appendChild(card);
 const it=(t,f)=>{const b=h('button','btn g',t);b.onclick=()=>{o.remove();f()};card.appendChild(b)};
 it('🎮 بازی‌ها',()=>K.open.games&&K.open.games());
 const cam=(()=>{try{return localStorage.getItem('vcam')||'user'}catch(e){return'user'}})();
 it('🔷 شکل ویدیو مسیج: '+SHL[vshape].slice(2)+' (بزن تا عوض شه)',()=>{vshape=SHP[(SHP.indexOf(vshape)+1)%3];try{localStorage.setItem('vshape',vshape)}catch(e){}K.toast('شکل: '+SHL[vshape])});
 it('🔄 دوربین ویدیو مسیج: '+(cam==='user'?'جلو':'عقب')+' (بزن تا عوض شه)',()=>{const n=cam==='user'?'environment':'user';try{localStorage.setItem('vcam',n)}catch(e){}K.toast('دوربین '+(n==='user'?'جلو':'عقب'))});
 boxRef.appendChild(o)}
function showRbar(){if(!rbar)return;const on=replyTo||editing;rbar.style.display=on?'flex':'none';rbar.innerHTML='';if(!on)return;const t=h('div','fill');if(editing)t.append(h('b',null,'✏ ویرایش پیام'),h('span',null,' '+snip(editing)));else t.append(h('b',null,'↩ '+replyTo.who),h('span',null,' '+replyTo.t));const x=h('button','rb','✕');x.onclick=()=>{if(editing&&taRef){taRef.value='';taRef.oninput&&taRef.oninput()}replyTo=null;editing=null;showRbar()};rbar.append(t,x)}
function expiry(m){const d=7-Math.floor((Date.now()-new Date(m.created_at))/DAY);return d>0?`${K.fa(d)} روز مانده`:'منقضی'}
const RQ=/^⟦([^|⟧]*)\|([^⟧]*)⟧/;K.msgText=b=>(b||'').replace(RQ,'');let replyTo=null,rbar=null,miniMode=false;
const snip=m=>m.kind==='text'?K.msgText(m.body).slice(0,60):m.kind==='sticker'?'🙂 استیکر':m.kind==='voice'?'🎤 ویس':'🎞 ویدیو';
async function delMsg(m,w){try{if(m.media_path)await sb.storage.from('media').remove([m.media_path]);const{error}=await sb.from('messages').delete().eq('id',m.id);if(error)throw error;msgs=msgs.filter(x=>x.id!==m.id);w.remove();updatePins();K.toast('پاک شد')}catch(e){K.toast('پاک نشد: '+(e.message||''))}}

let editing=null,pinbar=null,pinIdx=0,taRef=null,redrawing=null,boxRef=null;
const EMO=['❤️','😂','😍','🥺','👍','🔥','😢','😡'],STK=['s1_1','s1_5','s1_8','s3_1','s3_3','s3_6'];
async function patchMsg(m,p){Object.assign(m,p);redraw(m);const{error}=await sb.from('messages').update(p).eq('id',m.id);if(error)K.toast('ذخیره نشد: '+(error.message||'')+' — فایل SQL جدید رو اجرا کردی؟')}
function redraw(m){if(list){const old=list.querySelector('[data-mid="'+m.id+'"]');if(old){const k=list.scrollTop;redrawing=old;render(m);list.scrollTop=k}}updatePins()}
function react(m,val){const r={...(m.reactions||{})};if(r[K.uid]===val)delete r[K.uid];else r[K.uid]=val;patchMsg(m,{reactions:r})}
function updatePins(){if(!pinbar)return;const ps=msgs.filter(x=>x.pinned);if(!ps.length){pinbar.style.display='none';return}const m=ps[pinIdx%ps.length];pinbar.style.display='flex';pinbar.innerHTML='';const t=h('div','fill');t.append(h('b',null,'📌 '+(ps.length>1?K.fa((pinIdx%ps.length)+1)+'/'+K.fa(ps.length)+' ':'')),h('span',null,snip(m)));pinbar.appendChild(t);pinbar.onclick=()=>{const e=list&&list.querySelector('[data-mid="'+m.id+'"]');if(e){e.scrollIntoView({block:'center',behavior:'smooth'});e.classList.add('flash');setTimeout(()=>e.classList.remove('flash'),1400)}pinIdx++;updatePins()}}
function startReply(m){replyTo={who:m.sender===K.uid?K.myName:K.name,t:snip(m)};editing=null;showRbar();taRef&&taRef.focus()}
function startEdit(m){editing=m;replyTo=null;showRbar();if(taRef){taRef.value=K.msgText(m.body);taRef.oninput&&taRef.oninput();taRef.focus()}}
function closeMenu(){const o=boxRef&&boxRef.querySelector('.mov');o&&o.remove()}
function openMenu(m){if(!boxRef)return;closeMenu();const mine=m.sender===K.uid;const o=h('div','mov');o.onclick=e=>{if(e.target===o)closeMenu()};const card=h('div','mcard2');o.appendChild(card);
 const pv=h('div','mpv');pv.textContent=snip(m);card.appendChild(pv);
 const er=h('div','mer');EMO.forEach(e=>{const b=h('button',null,e);b.onclick=()=>{closeMenu();react(m,'e:'+e)};er.appendChild(b)});card.appendChild(er);
 const sr=h('div','mer');STK.forEach(s=>{const b=h('button');const i=new Image();i.src=A(s);b.appendChild(i);b.onclick=()=>{closeMenu();react(m,'s:'+s)};sr.appendChild(b)});card.appendChild(sr);
 const act=(t,f)=>{const b=h('button','btn g',t);b.onclick=f;card.appendChild(b);return b};
 act('↩ ریپلای',()=>{closeMenu();startReply(m)});
 if(m.kind==='text')act('📋 کپی',()=>{closeMenu();const t=K.msgText(m.body);try{navigator.clipboard.writeText(t).then(()=>K.toast('کپی شد')).catch(()=>K.toast('کپی نشد'))}catch(e){K.toast('کپی نشد')}});
 if(mine&&m.kind==='text')act('✏ ویرایش',()=>{closeMenu();startEdit(m)});
 act(m.pinned?'📌 برداشتن پین':'📌 پین‌کردن',()=>{closeMenu();patchMsg(m,{pinned:!m.pinned})});
 if(mine){const d=act('🗑 پاک‌کردن',()=>{if(d.dataset.s){closeMenu();const w=list.querySelector('[data-mid="'+m.id+'"]');delMsg(m,w||document.createElement('div'));return}d.dataset.s=1;d.textContent='مطمئنی؟ دوباره بزن'});}
 boxRef.appendChild(o)}
function gestures(m,w){let sx=0,sy=0,lp=null,sw=false,dx=0;const ic=h('div','swi','↩');w.appendChild(ic);
 w.addEventListener('contextmenu',e=>{e.preventDefault()});
 w.addEventListener('pointerdown',e=>{if(e.target.closest('video,.rx'))return;sx=e.clientX;sy=e.clientY;sw=false;dx=0;clearTimeout(lp);lp=setTimeout(()=>{lp=null;sw=false;openMenu(m)},480)});
 w.addEventListener('pointermove',e=>{if(!sx&&!sy)return;dx=e.clientX-sx;const dy=e.clientY-sy;if(lp&&(Math.abs(dx)>8||Math.abs(dy)>8)){clearTimeout(lp);lp=null}if(!sw&&Math.abs(dx)>14&&Math.abs(dy)<Math.abs(dx)/2){sw=true;try{w.setPointerCapture(e.pointerId)}catch(x){}}
  if(sw){const v=Math.max(-80,Math.min(80,dx));w.style.transition='none';w.style.transform='translateX('+v+'px)';ic.style.opacity=Math.min(1,Math.abs(v)/55);ic.style.left=v<0?'auto':'-34px';ic.style.right=v<0?'-34px':'auto'}});
 const end=()=>{clearTimeout(lp);lp=null;if(sw&&Math.abs(dx)>=55)startReply(m);sw=false;sx=sy=0;w.style.transition='transform .2s';w.style.transform='';ic.style.opacity=0};
 w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end)}
function reactRow(m,w){const r=m.reactions||{};const g={};Object.entries(r).forEach(([u,v])=>{(g[v]=g[v]||[]).push(u)});const ks=Object.keys(g);if(!ks.length)return;const row=h('div','rx');ks.forEach(v=>{const ch=h('button','rxc'+(g[v].includes(K.uid)?' me':''));if(v[0]==='s'){const i=new Image();i.src=A(v.slice(2));ch.appendChild(i)}else ch.appendChild(document.createTextNode(v.slice(2)));if(g[v].length>1)ch.appendChild(h('small',null,K.fa(g[v].length)));ch.onclick=e=>{e.stopPropagation();react(m,v)};row.appendChild(ch)});w.appendChild(row)}
function render(m){const mine=m.sender===K.uid;const w=h('div','m '+(mine?'mine':'theirs'));w.dataset.mid=m.id;let c;
 if(m.kind==='text'){c=h('div','bb'+(isMiss(m)?' miss':''));const q=RQ.exec(m.body||'');if(q&&q[1]!=='miss'){const qb=h('div','rq');qb.append(h('b',null,q[1]),h('span',null,q[2]));c.appendChild(qb)}c.appendChild(document.createTextNode(q?m.body.slice(q[0].length):m.body))}
 else if(m.kind==='sticker'){c=h('div','stk');const i=new Image();i.src=A(m.body);c.appendChild(i)}
 else if(m.kind==='voice'){c=h('div','bb');c.appendChild(voice(m))}
 else if(m.kind==='video'){c=videoEl(m)}
 w.appendChild(c);
 const meta=h('div','meta',K.hm(m.created_at)+((m.kind==='voice'||m.kind==='video')?' · '+expiry(m):'')+(m.edited?' · ویرایش‌شده':'')+(m.pinned?' · 📌':''));if(m.kind==='text'||m.kind==='sticker'&&0){c.appendChild(meta);meta.classList.add('in')}else w.appendChild(meta);if(mine&&!miniMode){const st=m._f?'fail':m._p?'pend':m.read_at?'seen':'sent';const tk=h('span','tick '+st);tk.innerHTML=m._f?TK.fail:m._p?TK.clock:m.read_at?TK.two:TK.one;if(m._f){tk.title='دوباره';meta.appendChild(h('span','rtry',' تلاش دوباره'));w.onclick=()=>trySend(m)}meta.appendChild(tk)}
 if(!miniMode&&!m._p&&!m._f){reactRow(m,w);gestures(m,w)}
 if(redrawing){redrawing.replaceWith(w);redrawing=null}else list.appendChild(w)}
const mmss=s=>{s=Math.round(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function voice(m){const d=h('div','vp','<button>▶</button><div class="bar"><i></i></div><span>'+mmss(m.video_time)+'</span>');
 const b=d.querySelector('button'),bar=d.querySelector('i');let a=null,url=null;
 K.signed(m.media_path).then(u=>url=u).catch(()=>{});
 const play=u=>{if(!a){a=new Audio(u);a.ontimeupdate=()=>bar.style.width=(a.currentTime/(a.duration||m.video_time||1)*100)+'%';a.onended=()=>{b.textContent='▶';bar.style.width='0'};a.onpause=()=>b.textContent='▶';a.onplay=()=>b.textContent='❚❚'}
  if(a.paused){K.pauseMusic&&K.pauseMusic();a.play().catch(()=>K.toast('پخش نشد؛ شاید فرمت صدا روی این گوشی پشتیبانی نمی‌شه'))}else a.pause()};
 b.onclick=async()=>{try{play(url||await K.signed(m.media_path))}catch(e){K.toast('صدا لود نشد')}};return d}
function vShape(m){const x=/^shape:(\w+)/.exec(m.body||'');return m.heart?'heart':(x?x[1]:'square')}
function videoEl(m){const c=h('div','vv '+vShape(m));const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';c.appendChild(v);
 K.signed(m.media_path).then(u=>v.src=u+'#t=0.1').catch(()=>c.innerHTML='<div class="pad">ویدیو لود نشد</div>');return c}
const scroll=()=>setTimeout(()=>list.scrollTop=list.scrollHeight,30);
// ----- sending
const pend=new Map();let tmpN=0;
const TK={clock:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.4"/></svg>',
 one:'<svg viewBox="0 0 18 12" width="15" height="11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l3.2 3.2L12.5 2.5"/></svg>',
 two:'<svg viewBox="0 0 18 12" width="17" height="11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 6.5l3.2 3.2L11 2.5M7 8.6l1.1 1.1L15.5 2.5"/></svg>',
 fail:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.7v3.9M8 11.2h.01"/></svg>'};
async function ins(o){
 if(o.kind==='text'||o.kind==='sticker'){const tid='t'+(++tmpN);const m=Object.assign({id:tid,sender:K.uid,created_at:new Date().toISOString(),_p:1},o);pend.set(tid,m);if(list&&!miniMode){render(m);scroll()}return trySend(m)}
 const{data,error}=await sb.from('messages').insert(o).select().single();if(error){K.toast('ارسال نشد: '+(error.message||'خطای نامشخص'));console.error(error);return false}if(data)addMsg(data,false);return true}
async function trySend(m){m._p=1;m._f=0;redraw(m);
 if(navigator.onLine===false){m._p=0;m._f=1;redraw(m);return false}
 let r;try{r=await sb.from('messages').insert({kind:m.kind,body:m.body}).select().single()}catch(e){r={error:e}}
 if(r.error){m._p=0;m._f=1;redraw(m);if(!m._t){m._t=1;K.toast('پیام نرفت. وقتی اینترنت وصل شد دوباره می‌فرستم')}console.error(r.error);return false}
 pend.delete(m.id);document.querySelectorAll('[data-mid="'+m.id+'"]').forEach(e=>e.remove());if(r.data)addMsg(r.data,false);return true}
const retryAll=()=>{pend.forEach(m=>{if(m._f)trySend(m)})};
addEventListener('online',retryAll);setInterval(()=>{if(navigator.onLine!==false)retryAll()},8000);
const pick=l=>window.MediaRecorder&&l.find(t=>MediaRecorder.isTypeSupported(t))||'';
const ext=t=>t.includes('mp4')?'mp4':t.includes('ogg')?'ogg':'webm';
async function sendMedia(kind,blob,dur,heart,shape){const mt=(blob.type||'').split(';')[0]||'application/octet-stream';const p=`${kind}/${Date.now()}_${K.uid.slice(0,6)}.${ext(mt)}`;
 try{K.toast('در حال ارسال…');await K.upload(p,blob,mt);await ins(Object.assign({kind,media_path:p,video_time:dur,heart:!!heart||shape==='heart'},kind==='video'?{body:'shape:'+(shape||'circle')}:{}))}catch(e){K.toast('آپلود نشد: '+(e.message||e.error||JSON.stringify(e)).slice(0,120))}}
// ----- chat panel
const IC={clip:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 01-7.8-7.8l9.2-9.2a3.7 3.7 0 115.2 5.2l-9.2 9.2a1.8 1.8 0 01-2.6-2.6l8.5-8.5"/></svg>',
 mic:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
 video:'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="6"/><circle cx="12" cy="12" r="4.2"/></svg>',
 plane:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M3.4 11.3l16.5-7.2c.8-.3 1.5.4 1.2 1.2l-5.2 15.2c-.3.9-1.5 1-2 .2l-3.2-4.8-4.4-1.6c-1-.4-1-1.7.1-2z"/></svg>',
 face:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 14.5c1 1.3 2.4 2 4 2s3-.7 4-2M9 9.5h.01M15 9.5h.01"/></svg>'};
K.IC=IC;
let vmode=(()=>{try{return localStorage.getItem('vmode')||'voice'}catch(e){return'voice'}})();
const SHP=['circle','square','heart'],SHL={circle:'⚪ دایره',square:'⬜ مربع',heart:'❤ قلب'};
let vshape=(()=>{try{const s=localStorage.getItem('vshape');return SHP.includes(s)?s:'circle'}catch(e){return'circle'}})();
const WP=['w0','w1','w2','w3'];
K.open.chat=()=>{try{window.Notification&&Notification.permission==='default'&&Notification.requestPermission()}catch(e){}
 const hd=h('div','row2');hd.appendChild(K.avatar(K.other));const tt=h('div','tt','<div class="n">'+K.name+'</div><div class="s"></div>');hd.appendChild(tt);status=tt.querySelector('.s');
 pan=K.panel(hd,api=>{
  const bt=(t,f)=>{const b=h('button','ib',t);b.onclick=f;api.acts.appendChild(b)};
  bt('🃏',()=>K.open.games&&K.open.games('cards'));bt('🩺',K.diag);bt('⬇',downloads);bt('🎨',()=>{const i=(WP.indexOf(localStorage.getItem('wp')||'w0')+1)%WP.length;localStorage.setItem('wp',WP[i]);list.className='msgs '+WP[i]});
  const box=h('div','chat');boxRef=box;api.el.style.overflow='hidden';api.el.appendChild(box);
  pinbar=h('div','pinb');pinbar.style.display='none';box.appendChild(pinbar);list=h('div','msgs '+(localStorage.getItem('wp')||'w0'));box.appendChild(list);
  const comp=h('div','comp');box.appendChild(comp);
  const rec=h('div','rec');comp.appendChild(rec);const sheet=h('div','sheet');comp.appendChild(sheet);
  {const R=(p,a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(p+'_'+i);return o};
  const SC=[['💗 عاشقانه',['s1_1','s1_2','s1_7','s1_9','s1_12','s2_7','s2_10','s2_11','s7_12','s5_5','s5_8','s8_1','s8_2','s8_3','s8_4','s8_5','s8_6']],
   ['🌙 صبح و شب‌بخیر',['s1_4','s1_10','s2_12','s1_8','s2_5','s6_11','s3_5']],
   ['📱 دوری و دلتنگی',['s1_11',...R('s6',1,12)]],
   ['😄 شاد و واکنش',['s2_1','s2_2','s1_6','s2_4','s2_6',...R('s7',1,11)]],
   ['😤 قهر و عصبانی',['s1_5','s2_9','s3_4','s7_2']],
   ['😢 ناراحت',['s1_3','s2_3','s2_8','s7_7']],
   ['🐱 گربه',[...R('s3',1,8),...R('s5',1,4)]],
   ['🍉 خوراکی و فصل‌ها',R('s5',5,12)]];
  const stabs=h('div','stabs'),sgrid=h('div','sgrid');sheet.appendChild(stabs);sheet.appendChild(sgrid);
  const rcl=()=>{try{return JSON.parse(localStorage.getItem('stk_rec')||'[]')}catch(e){return[]}};
  const pick=id=>{try{const l=[id,...rcl().filter(x=>x!==id)].slice(0,12);localStorage.setItem('stk_rec',JSON.stringify(l))}catch(e){}sheet.classList.remove('on');ins({kind:'sticker',body:id})};
  const show=i=>{[...stabs.children].forEach((b,j)=>b.classList.toggle('on',j===i));sgrid.innerHTML='';const l=i===0?rcl():SC[i-1][1];if(!l.length){sgrid.appendChild(h('p','sempty','هنوز استیکری نفرستادی'))}l.forEach(id=>{const im=new Image();im.src=A(id);im.loading='lazy';im.onclick=()=>pick(id);sgrid.appendChild(im)});sgrid.scrollTop=0;try{localStorage.setItem('stk_tab',i)}catch(e){}};
  [['🕘 اخیر'],...SC].forEach((c,i)=>{const b=h('button',null,c[0]);b.onclick=()=>show(i);stabs.appendChild(b)});
  sheet.show=()=>{let t=1;try{t=+localStorage.getItem('stk_tab')||1}catch(e){}if(t===0&&!rcl().length)t=1;show(Math.min(t,SC.length))};sheet.show()}
  const bs=h('button','cin-b');bs.innerHTML=IC.face;bs.onclick=()=>{sheet.classList.toggle('on');if(sheet.classList.contains('on'))sheet.show()};
  const att=h('button','cb');att.innerHTML=IC.clip;att.onclick=()=>attachMenu(att);
  const ta=h('textarea');taRef=ta;ta.rows=1;ta.placeholder='Message';
  const cin=h('div','cin');cin.append(ta,bs);
  const send=h('button','cb snd');send.innerHTML=IC.plane;send.style.display='none';['pointerdown','mousedown','touchstart'].forEach(ev=>send.addEventListener(ev,e=>{e.preventDefault()},{passive:false}));send.addEventListener('touchend',e=>{e.preventDefault();send.onclick&&send.onclick()},{passive:false});
  const mic=h('button','cb');mic.innerHTML=IC[vmode==='video'?'video':'mic'];
  comp.append(att,cin,send,mic);
  ta.oninput=()=>{const e=!ta.value.trim();send.style.display=e?'none':'';mic.style.display=e?'':'none';ta.style.height='auto';ta.style.height=Math.min(110,ta.scrollHeight)+'px';typing('typing');clearTimeout(tTimer);tTimer=setTimeout(()=>typing('idle'),2500)};
  rbar=h('div','rpb');rbar.style.display='none';comp.parentNode.insertBefore(rbar,comp);
  send.onclick=async()=>{const t=ta.value.trim();if(!t)return;if(editing){const m=editing,q=RQ.exec(m.body||'');editing=null;ta.value='';ta.oninput();ta.style.height='auto';ta.focus({preventScroll:true});showRbar();await patchMsg(m,{body:(q?q[0]:'')+t,edited:true});return}const pre=replyTo?'⟦'+replyTo.who+'|'+replyTo.t.replace(/[|⟦⟧]/g,' ')+'⟧':'';ta.value='';ta.oninput();ta.style.height='auto';ta.focus({preventScroll:true});typing('idle');replyTo=null;showRbar();await ins({kind:'text',body:pre+t})};
  // hold-to-record voice
  let mr=null,chunks=[],t0=0,stream=null,iv=0,cancel=false,down=false,sy=0;
  let hold=null,vs=null,sx0=0;
  const toggleMode=()=>{vmode=vmode==='video'?'voice':'video';try{localStorage.setItem('vmode',vmode)}catch(e){}mic.innerHTML=IC[vmode==='video'?'video':'mic'];K.toast(vmode==='video'?'برای ضبط ویدیو مسیج نگه دار. برای برگشت به ویس، یک بار بزن':'برای ضبط ویس نگه دار. برای ویدیو مسیج، یک بار بزن')};
  mic.addEventListener('pointerdown',e=>{e.preventDefault();down=true;cancel=false;sy=e.clientY;sx0=e.clientX;try{mic.setPointerCapture(e.pointerId)}catch(x){}
   hold=setTimeout(()=>{hold=null;vmode==='video'?startVideo():startVoice()},230)});
  const startVoice=async()=>{
   try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(x){K.toast('اجازه‌ی میکروفون داده نشده');down=false;return}
   if(!down){stream.getTracks().forEach(t=>t.stop());return}
   const mime=pick(['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg']);mr=new MediaRecorder(stream,mime?{mimeType:mime}:{});chunks=[];
   mr.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);
   mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(iv);rec.classList.remove('on');typing('idle');const dur=(Date.now()-t0)/1000;if(!cancel&&dur>=.8)sendMedia('voice',new Blob(chunks,{type:mr.mimeType||mime||'audio/webm'}),dur);else if(!cancel)K.toast('خیلی کوتاه بود')};
   t0=Date.now();mr.start();typing('rec');rec.classList.add('on');iv=setInterval(()=>{const s=(Date.now()-t0)/1000;rec.textContent='🔴 '+mmss(s)+(cancel?' — رها کن تا لغو شه':' — برای لغو بکش بالا');if(s>180)stopRec()},250)};
  const stopRec=()=>{down=false;if(mr&&mr.state==='recording')mr.stop()};
  mic.addEventListener('pointermove',e=>{if(!down)return;if(vs){const dy=sy-e.clientY,dx=sx0-e.clientX;if(!vs.locked&&dy>70){vs.locked=true;vs.upd()}vs.cancel=!vs.locked&&dx>90;vs.upd()}else cancel=sy-e.clientY>70});
  mic.addEventListener('pointerup',()=>{if(hold){clearTimeout(hold);hold=null;down=false;toggleMode();return}if(vs){down=false;if(!vs.locked)vs.finish(!vs.cancel);return}stopRec()});
  mic.addEventListener('pointercancel',()=>{if(hold){clearTimeout(hold);hold=null;down=false;return}if(vs){down=false;if(!vs.locked)vs.finish(false);return}cancel=true;stopRec()});
  async function startVideo(){let cam=(()=>{try{return localStorage.getItem('vcam')||'user'}catch(e){return'user'}})();let stream;
   const gum=(c,a)=>navigator.mediaDevices.getUserMedia({video:{facingMode:c,width:{ideal:480},height:{ideal:480}},audio:a});
   try{stream=await gum(cam,true)}catch(x){K.toast('اجازه‌ی دوربین/میکروفون داده نشده');down=false;return}
   if(!down){stream.getTracks().forEach(t=>t.stop());return}
   const ov=h('div','vho');ov.innerHTML='<div class="vhc '+vshape+'"><video playsinline muted autoplay></video></div><div class="vht">🔴 0:00</div><div class="vhh"></div><div class="vhb"></div>';boxRef.appendChild(ov);
   const v=ov.querySelector('video');const mir=()=>{v.style.transform=cam==='user'?'scaleX(-1)':'none'};mir();v.srcObject=stream;v.play().catch(()=>{});const tt=ov.querySelector('.vht'),hh=ov.querySelector('.vhh'),bb=ov.querySelector('.vhb');
   let rs=stream,raf=0,sv=null,flipOK=false;
   if(window.HTMLCanvasElement&&HTMLCanvasElement.prototype.captureStream){try{sv=document.createElement('video');sv.muted=true;sv.playsInline=true;sv.style.cssText='position:absolute;width:2px;height:2px;opacity:0;pointer-events:none';sv.srcObject=new MediaStream([stream.getVideoTracks()[0]]);ov.appendChild(sv);sv.play().catch(()=>{});const cv=document.createElement('canvas');cv.width=cv.height=480;const cx=cv.getContext('2d');const dr=()=>{raf=requestAnimationFrame(dr);const w=sv.videoWidth,q=sv.videoHeight;if(!w)return;const z=Math.min(w,q);cx.drawImage(sv,(w-z)/2,(q-z)/2,z,z,0,0,480,480)};dr();const ct=cv.captureStream(30).getVideoTracks()[0];if(ct){rs=new MediaStream([ct,...stream.getAudioTracks()]);flipOK=true}}catch(e){rs=stream;flipOK=false}}
   const mime=pick(['video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']);const mr2=new MediaRecorder(rs,Object.assign({videoBitsPerSecond:900000,audioBitsPerSecond:64000},mime?{mimeType:mime}:{}));const ch2=[];let t1=Date.now(),send2=false;
   mr2.ondataavailable=ev=>ev.data.size&&ch2.push(ev.data);
   mr2.onstop=()=>{clearInterval(tv);cancelAnimationFrame(raf);stream.getTracks().forEach(t=>t.stop());ov.remove();vs=null;typing('idle');const dur=(Date.now()-t1)/1000;if(send2&&dur>=.8)sendMedia('video',new Blob(ch2,{type:mr2.mimeType||mime||'video/webm'}),Math.min(30,dur),false,vshape);else if(send2)K.toast('خیلی کوتاه بود')};
   const S={locked:false,cancel:false,finish(ok){send2=ok;if(mr2.state==='recording')mr2.stop();else{cancelAnimationFrame(raf);stream.getTracks().forEach(t=>t.stop());ov.remove()}},upd(){hh.textContent=S.locked?'':(S.cancel?'رها کن تا لغو شه':'← بکش چپ: لغو   ↑ بکش بالا: قفل');ov.classList.toggle('cx',S.cancel);if(S.locked&&!bb.children.length){const x=h('button','btn g','✕ لغو');x.onclick=()=>{vs&&vs.finish(false)};const s=h('button','btn','➤ ارسال');s.onclick=()=>{vs&&vs.finish(true)};bb.append(x,s)}}};
   const tb=h('button','vhf','🔦');tb.onclick=async()=>{const tr=stream.getVideoTracks()[0];try{const on=!tb.classList.contains('on');await tr.applyConstraints({advanced:[{torch:on}]});tb.classList.toggle('on',on)}catch(e){K.toast('فلش فقط با دوربین عقب (اندروید) کار می‌کنه')}};ov.appendChild(tb);const sb2=h('button','vhs',SHL[vshape]);sb2.onclick=()=>{vshape=SHP[(SHP.indexOf(vshape)+1)%3];try{localStorage.setItem('vshape',vshape)}catch(e){}sb2.textContent=SHL[vshape];ov.querySelector('.vhc').className='vhc '+vshape};ov.appendChild(sb2);
   if(flipOK){const fl=h('button','vhx');fl.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-3l-1.5-2h-7L7 7H4a1 1 0 00-1 1v10a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1z"/><path d="M9.5 12.5a2.7 2.7 0 014.6-1.7M14.5 13.5a2.7 2.7 0 01-4.6 1.7M14.2 9.7v1.4h-1.4M9.8 16.3v-1.4h1.4"/></svg>';
    fl.onclick=async()=>{if(fl.dataset.b)return;fl.dataset.b=1;const n=cam==='user'?'environment':'user';const ot=stream.getVideoTracks()[0];ot.stop();stream.removeTrack(ot);tb.classList.remove('on');let ns=null;
     try{ns=await gum(n,false);cam=n}catch(e){try{ns=await gum(cam,false)}catch(e2){}K.toast('دوربین عوض نشد')}
     if(ns){const nt=ns.getVideoTracks()[0];stream.addTrack(nt);try{localStorage.setItem('vcam',cam)}catch(e){}v.srcObject=new MediaStream([nt]);mir();v.play().catch(()=>{});if(sv){sv.srcObject=new MediaStream([nt]);sv.play().catch(()=>{})}}
     delete fl.dataset.b};ov.appendChild(fl)}
   vs=S;S.upd();mr2.start();typing('rec');const tv=setInterval(()=>{const s=(Date.now()-t1)/1000;tt.textContent='🔴 '+mmss(s);if(s>=30)S.finish(true)},200)}
  upd();if(loadErr){list.appendChild(h('div','lock','⚠ پیام‌ها لود نشدن:<br><span class="sub">'+(loadErr.message||'')+'</span><br><span class="sub">دکمه‌ی 🩺 بالا رو بزن</span>'))}msgs.forEach(render);pend.forEach(render);updatePins();scroll();setRead();
 },{onclose:()=>{pan=null;list=null;status=null;pinbar=null;boxRef=null;taRef=null;editing=null;replyTo=null;typing('idle')}});
 pan.el.addEventListener('click',()=>{});
};
// ----- video message recorder
function videoRec(){let stream,mr,chunks=[],t0=0,iv,blob=null,heart=false,mime='';
 K.panel('🎥 Video message',api=>{
  const el=api.el;el.innerHTML='<div class="pad" style="text-align:center"><div class="vv" id="vrv" style="margin:0 auto"><video playsinline muted autoplay></video></div><div class="st" id="vrs">حداکثر ۳۰ ثانیه</div><div class="row2" style="justify-content:center;flex-wrap:wrap"><button class="btn g" id="vh">♥ قاب قلب: خاموش</button><button class="btn r" id="vr">● ضبط</button><button class="btn" id="vs" style="display:none">ارسال</button><button class="btn g" id="vt" style="display:none">دوباره</button></div></div>';
  const v=el.querySelector('video'),box=el.querySelector('#vrv'),st=el.querySelector('#vrs'),br=el.querySelector('#vr'),bsd=el.querySelector('#vs'),bt=el.querySelector('#vt'),bh=el.querySelector('#vh');
  const open=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:480},height:{ideal:480}},audio:true});v.srcObject=stream;v.muted=true;v.play().catch(()=>{})}catch(e){st.textContent='اجازه‌ی دوربین/میکروفون داده نشده';}};
  open();
  bh.onclick=()=>{heart=!heart;box.classList.toggle('heart',heart);bh.textContent='♥ قاب قلب: '+(heart?'روشن':'خاموش')};
  const stop=()=>{if(mr&&mr.state==='recording')mr.stop()};
  br.onclick=()=>{if(mr&&mr.state==='recording'){stop();return}
   if(!stream)return;mime=pick(['video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']);
   mr=new MediaRecorder(stream,Object.assign({videoBitsPerSecond:900000,audioBitsPerSecond:64000},mime?{mimeType:mime}:{}));chunks=[];
   mr.ondataavailable=e=>e.data.size&&chunks.push(e.data);
   mr.onstop=()=>{clearInterval(iv);br.textContent='● ضبط';blob=new Blob(chunks,{type:mr.mimeType||mime||'video/webm'});v.srcObject=null;v.muted=false;v.controls=true;v.src=URL.createObjectURL(blob);bsd.style.display='';bt.style.display='';br.style.display='none';bh.style.display='none';st.textContent='پیش‌نمایش'};
   t0=Date.now();mr.start();br.textContent='■ توقف';iv=setInterval(()=>{const s=(Date.now()-t0)/1000;st.textContent='🔴 '+mmss(s)+' / 0:30';if(s>=30)stop()},200)};
  bt.onclick=()=>{blob=null;v.controls=false;v.removeAttribute('src');bsd.style.display=bt.style.display='none';br.style.display=bh.style.display='';st.textContent='حداکثر ۳۰ ثانیه';open()};
  bsd.onclick=async()=>{bsd.disabled=true;const dur=Math.min(30,(Date.now()-t0)/1000);api.close();await sendMedia('video',blob,dur,heart)};
 },{onclose:()=>{clearInterval(iv);try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}}})}
// ----- downloads
async function saveFile(m){try{const u=await K.signed(m.media_path);const r=await fetch(u);const b=await r.blob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(m.kind==='voice'?'voice':'video')+'_'+m.id+'.'+m.media_path.split('.').pop();document.body.appendChild(a);a.click();a.remove();K.toast('ذخیره شد ✓')}catch(e){K.toast('ذخیره نشد')}}
function downloads(){K.panel('⬇ Downloads',api=>{let f='all';const tabs=h('div','tabs'),body=h('div','pad');api.el.append(tabs,body);
 const draw=()=>{tabs.innerHTML='';[['all','All'],['video','Videos'],['voice','Voice']].forEach(([k,l])=>{const b=h('button','ib'+(f===k?' on':''),l);b.onclick=()=>{f=k;draw()};tabs.appendChild(b)});
  body.innerHTML='';const l=msgs.filter(m=>(m.kind==='voice'||m.kind==='video')&&(f==='all'||m.kind===f)&&Date.now()-new Date(m.created_at)<7*DAY).reverse();
  if(!l.length)body.innerHTML='<div class="lock sub">چیزی برای دانلود نیست</div>';
  l.forEach(m=>{const c=h('div','card row2','<div style="font-size:24px">'+(m.kind==='video'?'🎞':'🎤')+'</div><div class="fill"><div>'+(m.sender===K.uid?K.myName:K.name)+' · '+new Date(m.created_at).toLocaleDateString('fa-IR')+'</div><div class="sub">'+expiry(m)+'</div></div>');const b=h('button','btn','Save');b.onclick=()=>saveFile(m);c.appendChild(b);body.appendChild(c)});
  const ex=h('button','btn g','Export full chat');ex.style.width='100%';ex.onclick=()=>{const t=msgs.map(m=>`[${new Date(m.created_at).toLocaleString('fa-IR')}] ${m.sender===K.uid?K.myName:K.name}: ${m.kind==='text'?m.body:'<'+m.kind+'>'}`).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='khooneh-chat.txt';document.body.appendChild(a);a.click();a.remove()};body.appendChild(ex)};draw()})}
K.diag=()=>K.panel('🩺 عیب‌یابی',api=>{const box=h('div','pad');api.el.appendChild(box);const add=t=>{const r=h('div','card','⏳ '+t);box.appendChild(r);return(ok,msg)=>{r.innerHTML=(ok?'✅ ':'❌ ')+t+(msg?'<div class="sub" style="direction:ltr;text-align:left;margin-top:4px;word-break:break-all">'+msg+'</div>':'')}};
 (async()=>{let d=add('ورود (session)');d(true,K.uid+' / '+K.role);
  d=add('عضو بودن در سیستم (is_member)');try{const{data,error}=await sb.rpc('is_member');d(!error&&data===true,error?error.message:'result: '+data)}catch(e){d(false,String(e))}
  d=add('جدول members');try{const{data,error}=await sb.from('members').select('*');d(!error&&data.length>0,error?error.message:data.length+' عضو')}catch(e){d(false,String(e))}
  d=add('خواندن پیام‌ها');try{const{error}=await sb.from('messages').select('id').limit(1);d(!error,error&&error.message)}catch(e){d(false,String(e))}
  d=add('فرستادن پیام (تست و حذف)');try{const{data,error}=await sb.from('messages').insert({kind:'text',body:'__diag__'}).select().single();if(error)d(false,error.message);else{await sb.from('messages').delete().eq('id',data.id);d(true)}}catch(e){d(false,String(e))}
  d=add('نوشتن در دفتر');try{const{data,error}=await sb.from('diary_entries').insert({body:'__diag__'}).select().single();if(!error&&data)await sb.from('diary_entries').delete().eq('id',data.id);d(!error,error&&error.message)}catch(e){d(false,String(e))}
  d=add('آپلود فایل');const p='diag/t'+Date.now()+'.txt';try{const{error}=await sb.storage.from('media').upload(p,new Blob(['hi'],{type:'text/plain'}),{contentType:'text/plain'});if(error)d(false,error.message);else{const{error:e2}=await sb.storage.from('media').createSignedUrl(p,60);d(!e2,e2?e2.message:'آپلود و لینک موقت اوکی');await sb.storage.from('media').remove([p])}}catch(e){d(false,String(e))}
  d=add('سرعت آپلود (۱ مگابایت)');try{const buf=new Uint8Array(1048576);for(let i=0;i<buf.length;i+=65536)crypto.getRandomValues(buf.subarray(i,i+65536));const p='diag/s'+Date.now()+'.bin';const t0=Date.now();let sp=0;await K.upload(p,new Blob([buf]),'application/octet-stream',o=>sp=o.speed);const sec=(Date.now()-t0)/1000;await sb.storage.from('media').remove([p]);d(true,'۱ مگابایت در '+sec.toFixed(1)+' ثانیه ≈ '+(1/sec).toFixed(2)+' MB/s'+(sec>8?' — اینترنت خیلی کنده':''))}catch(e){d(false,(e&&e.message)||String(e))}
  d=add('ارتباط زنده (Realtime)');try{const ch=sb.channel('diag'+Date.now());let ok=false;ch.subscribe(s=>{if(s==='SUBSCRIBED'){ok=true;d(true)}});setTimeout(()=>{if(!ok)d(false,'وصل نشد (شاید فیلتر)');try{sb.removeChannel(ch)}catch(e){}},6000)}catch(e){d(false,String(e))}
 })()});
K.chatMsgs=()=>msgs;K.chatOnMsg=f=>K.on('chatmsg',f);
const _add=addMsg;

// ----- mini chat (used under games / movies)
K.miniChat=host=>{let alive=true;const box=h('div','mchat');const lst=h('div','msgs mini');const row=h('div','comp mcc');const ta=h('input');ta.placeholder='Message';const cin=h('div','cin');cin.appendChild(ta);const send=h('button','cb snd');send.innerHTML=IC.plane;send.style.display='none';const mic=h('button','cb');mic.innerHTML=IC.mic;row.append(cin,send,mic);['pointerdown','mousedown','touchstart'].forEach(ev=>send.addEventListener(ev,e=>{e.preventDefault()},{passive:false}));box.append(lst,row);host.appendChild(box);
 const seen=new Set();const add=m=>{if(!alive||seen.has(m.id))return;seen.add(m.id);const pl=list;list=lst;miniMode=true;try{render(m)}finally{list=pl;miniMode=false}lst.scrollTop=lst.scrollHeight;while(lst.children.length>14)lst.firstChild.remove()};
 const tmin=Date.now()-5*60*1000;msgs.filter(m=>new Date(m.created_at)>tmin).slice(-5).forEach(add);
 K.on('chatmsg',({m})=>add(m));
 const tg=()=>{const e=!ta.value.trim();send.style.display=e?'none':'';mic.style.display=e?'':'none'};ta.oninput=tg;const go=async()=>{const t=ta.value.trim();if(!t)return;ta.value='';tg();ta.focus({preventScroll:true});await ins({kind:'text',body:t})};send.onclick=go;send.addEventListener('touchend',e=>{e.preventDefault();go()},{passive:false});ta.onkeydown=e=>{if(e.key==='Enter')go()};
 let mr=null,chunks=[],t0=0,stream=null,down=false;
 mic.addEventListener('pointerdown',async e=>{e.preventDefault();down=true;try{mic.setPointerCapture(e.pointerId)}catch(x){}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(x){K.toast('اجازه‌ی میکروفون داده نشده');down=false;return}
  if(!down){stream.getTracks().forEach(t=>t.stop());return}
  const mime=pick(['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg']);mr=new MediaRecorder(stream,mime?{mimeType:mime}:{});chunks=[];
  mr.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());mic.innerHTML=IC.mic;mic.style.background='';const dur=(Date.now()-t0)/1000;if(dur>=.8)sendMedia('voice',new Blob(chunks,{type:mr.mimeType||mime||'audio/webm'}),dur);else K.toast('خیلی کوتاه بود')};
  t0=Date.now();mr.start();mic.style.background='#e8303a'});
 const stop=()=>{down=false;if(mr&&mr.state==='recording')mr.stop()};mic.addEventListener('pointerup',stop);mic.addEventListener('pointercancel',stop);
 return{destroy(){alive=false;stop()}}};
});

