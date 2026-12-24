K.mods.push(K=>{
const sb=K.sb,VAPID="BMvdhj3Oy4J2ozcErpF1uD1re0rh8kvdolZW6j1fQqgBF2XxP6P2NUMRKwDCEpunSpr3BG_SkYRpAbgpU-k87hw";
const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
const ok=()=>('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
async function sub(){const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});
 const j=s.toJSON();const{error}=await sb.from('push_subs').upsert({user_id:K.uid,endpoint:j.endpoint,sub:j,ua:navigator.userAgent.slice(0,120)},{onConflict:'endpoint'});if(error)throw error}
async function test(){const{data}=await sb.auth.getSession();const r=await fetch(sb.supabaseUrl+'/functions/v1/smooth-task',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+data.session.access_token,apikey:sb.supabaseKey},body:JSON.stringify({test:true})});const t=await r.text();if(!r.ok)throw new Error(r.status+' '+t.slice(0,120));return t}
K.open.push=()=>K.panel('🔔 اعلان‌ها',api=>{const b=api.el;const st=K.h('div','lock sub');st.style.cssText='line-height:2;padding:12px;white-space:pre-line';b.appendChild(st);
 const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;const ios=/iPhone|iPad/.test(navigator.userAgent);
 const refresh=()=>{st.textContent=!ok()?(ios&&!standalone?'روی آیفون باید اول سایت رو نصب کنی:\nدکمه‌ی اشتراک‌گذاری (Share) ← Add to Home Screen\nبعد از آیکن خونه روی صفحه‌ی اصلی باز کن و دوباره این‌جا بیا.':'این مرورگر اعلان رو پشتیبانی نمی‌کنه.'):Notification.permission==='granted'?'✅ اعلان روشنه.\nاگه پیام نیومد «تست» رو بزن.':Notification.permission==='denied'?'⛔ اعلان توی تنظیمات گوشی بسته شده.\nSettings ← Notifications ← خونه رو روشن کن.':'هنوز روشن نکردی.'};refresh();
 const mk=(t,f)=>{const x=K.h('button','btn',t);x.style.margin='6px';x.onclick=async()=>{x.disabled=true;try{await f()}catch(e){K.toast('نشد: '+(e.message||e));st.textContent+='\n⚠ '+(e.message||e)}x.disabled=false;refresh()};b.appendChild(x)};
 mk('🔔 روشن‌کردن',async()=>{if(!ok())return;const p=await Notification.requestPermission();if(p!=='granted')throw new Error('اجازه داده نشد');await sub();K.toast('روشن شد ✅')});
 mk('📨 تست',async()=>{await test();K.toast('تست فرستاده شد؛ چند ثانیه صبر کن')})});
const chip=document.createElement('button');chip.className='pill';chip.textContent='🔔 اعلان';chip.onclick=()=>K.open.push();const c=document.getElementById('chips');c&&c.appendChild(chip);
if(ok()&&Notification.permission==='granted')sub().catch(()=>{});
});
