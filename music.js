K.mods.push(K=>{
const sb=K.sb,h=K.h;let songs=[],cur=-1,shuffle=false,pl=null;const au=new Audio();au.preload='auto';K.audio=au;
K.pauseMusic=()=>{if(!au.paused)au.pause()};
const nm={};const who=s=>s.added_by===K.uid?K.myName:K.name;
async function load(){const{data}=await sb.from('songs').select('*').order('position',{ascending:true});songs=data||[]}
async function play(i){if(i<0||i>=songs.length)return;cur=i;try{au.src=await K.signed(songs[i].media_path);await au.play()}catch(e){K.toast('پخش نشد')}sync()}
const next=()=>{if(!songs.length)return;play(shuffle?Math.floor(Math.random()*songs.length):(cur+1)%songs.length)};
au.onended=next;au.onplay=()=>{K.gram&&K.gram(true);sync()};au.onpause=()=>{K.gram&&K.gram(false);sync()};
function sync(){if(pl&&pl.draw)pl.draw()}
K.open.music=async()=>{await load();K.panel('♪ Music',api=>{
 const top=h('div','pad'),lst=h('div','pad');api.el.append(top,lst);pl=api;
 const draw=()=>{top.innerHTML='';const np=h('div','card');const s=songs[cur];
  np.innerHTML='<div class="row2"><div style="font-size:34px">'+(au.paused?'📀':'🎶')+'</div><div class="fill"><div style="font-weight:700">'+(s?s.title:'یه آهنگ انتخاب کن')+'</div><div class="sub">'+(s?'اضافه‌کرده: '+who(s)+' ♥':'پلی‌لیست دونفره')+'</div></div></div><div class="bar2" style="margin:10px 0"><i style="width:0"></i></div>';
  const ct=h('div','row2');ct.style.justifyContent='center';
  const b=(t,f,c)=>{const x=h('button',c||'btn g',t);x.onclick=f;ct.appendChild(x)};
  b('⏮',()=>play((cur-1+songs.length)%songs.length));b(au.paused?'▶':'❚❚',()=>{if(cur<0)play(0);else au.paused?au.play():au.pause()},'btn');b('⏭',next);b(shuffle?'🔀 روشن':'🔀',()=>{shuffle=!shuffle;draw()});
  np.appendChild(ct);top.appendChild(np);
  const up=h('label','btn');up.style.cssText='display:block;text-align:center;margin-bottom:10px';up.textContent='＋ اضافه‌کردن آهنگ (mp3)';const inp=h('input');inp.type='file';inp.multiple=true;inp.style.display='none';up.appendChild(inp);top.appendChild(up);
  inp.onchange=async()=>{const rel=await K.keepAwake();const pr=K.prog(top);try{for(const f of inp.files){if(f.size>50*1048576){K.toast(f.name+' بیشتر از ۵۰ مگابایته');continue}
    const e=(f.name.split('.').pop()||'mp3').toLowerCase().replace(/[^a-z0-9]/g,'');const p=`songs/${Date.now()}_${Math.random().toString(36).slice(2,6)}.${e}`;
    try{await K.upload(p,f,f.type||'audio/mpeg',o=>pr.set(o.loaded,o.total,o.speed,f.name));const pos=songs.length?Math.max(...songs.map(s=>s.position||0))+1:0;const{error:ie}=await sb.from('songs').insert({title:f.name.replace(/\.[^.]+$/,''),media_path:p,position:pos});if(ie)throw ie}catch(x){K.toast('آپلود نشد: '+((x&&x.message)||'').slice(0,100))}}}finally{rel();pr.rm()}
   await load();K.toast('اضافه شد ✓');draw()};
  lst.innerHTML='';songs.forEach((s,i)=>{const r=h('div','card row2');r.style.background=i===cur?'#2a3566':'';r.innerHTML='<div class="fill"><div>'+s.title+'</div><div class="sub">'+who(s)+' ♥</div></div>';
   const bt=(t,f)=>{const x=h('button','ib',t);x.onclick=e=>{e.stopPropagation();f()};r.appendChild(x)};
   bt('▲',async()=>{if(i>0)await swap(i,i-1)});bt('▼',async()=>{if(i<songs.length-1)await swap(i,i+1)});bt('🗑',async()=>{await sb.storage.from('media').remove([s.media_path]);await sb.from('songs').delete().eq('id',s.id);if(i===cur){au.pause();cur=-1}await load();draw()});
   r.onclick=()=>play(i);lst.appendChild(r)});
  if(!songs.length)lst.innerHTML='<div class="lock sub">هنوز آهنگی نیست. آهنگ‌های مورد علاقه‌تون رو اضافه کنید ♥</div>'};
 async function swap(a,b){const A=songs[a],B=songs[b];const pa=A.position,pb=B.position;await sb.from('songs').update({position:pb===pa?pb+1:pb}).eq('id',A.id);await sb.from('songs').update({position:pa}).eq('id',B.id);await load();draw()}
 api.draw=draw;draw();
 au.ontimeupdate=()=>{const i=api.el.querySelector('.bar2 i');if(i&&au.duration)i.style.width=au.currentTime/au.duration*100+'%'};
 },{onclose:()=>{pl=null;try{K.gram&&K.gram(false)}catch(e){}}})};
});
