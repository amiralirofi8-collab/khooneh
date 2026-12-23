K.mods.push(K=>{
const sb=K.sb,h=K.h;let rows=[],pan=null,grid=null,thumbs={};
const nm=u=>u===K.uid?K.myName:K.name;
const fd=s=>{try{return new Date(s).toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'})}catch(e){return ''}};
async function load(){const{data,error}=await sb.from('album').select('*').order('created_at',{ascending:false}).limit(500);if(error){K.toast('آلبوم لود نشد: '+(error.message||''));return}rows=data||[];draw()}
async function img(file,max,q){const bm=await createImageBitmap(file,{imageOrientation:'from-image'}).catch(()=>null);let w,hh,src;
 if(bm){w=bm.width;hh=bm.height;src=bm}else{src=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)});w=src.naturalWidth;hh=src.naturalHeight}
 const k=Math.min(1,max/Math.max(w,hh));const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(hh*k);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 return new Promise(r=>c.toBlob(r,'image/jpeg',q))}
async function up(files,cap,box){const pr=K.prog(box);const rel=await K.keepAwake();let ok=0;
 try{for(let i=0;i<files.length;i++){const f=files[i];pr.msg('آماده‌سازی عکس '+K.fa(i+1)+' از '+K.fa(files.length)+'…');
   const full=await img(f,1800,.82),th=await img(f,420,.7);const id=Date.now().toString(36)+i,base='album/'+K.uid+'/'+id;
   await K.upload(base+'.jpg',full,'image/jpeg',o=>pr.set(o.loaded,full.size+th.size,o.speed,'عکس '+K.fa(i+1)+' از '+K.fa(files.length)));
   await K.upload(base+'_t.jpg',th,'image/jpeg');
   const{error}=await sb.from('album').insert({path:base+'.jpg',caption:cap||null});if(error)throw error;ok++}
  pr.done('✅ '+K.fa(ok)+' عکس گذاشته شد')}catch(e){pr.msg('⚠ '+(e.message||e)+' — دوباره امتحان کن')}
 rel&&rel();setTimeout(()=>pr.rm&&pr.rm(),4000);await load()}
async function turl(p){const t=p.replace('.jpg','_t.jpg');return thumbs[t]||(thumbs[t]=await K.signed(t))}
function draw(){if(!grid)return;grid.innerHTML='';if(!rows.length){grid.appendChild(h('div','lock sub','هنوز عکسی نیست. اولین عکس‌تون رو بذارید 📸'));return}
 let last='';rows.forEach((r,i)=>{const d=fd(r.created_at);if(d!==last){last=d;const t=h('div','alh',d);grid.appendChild(t)}
  const c=h('div','alc');const im=new Image();im.loading='lazy';im.alt='';c.appendChild(im);turl(r.path).then(u=>im.src=u).catch(()=>{});
  const hc=Object.keys(r.hearts||{}).length;if(hc)c.appendChild(h('span','alh2','❤ '+K.fa(hc)));c.onclick=()=>view(i);grid.appendChild(c)})}
function view(i){const o=h('div','alv');let idx=i;const top=h('div','alvt'),im=new Image(),cap=h('div','alvc'),bar=h('div','alvb');im.className='alvi';
 const cl=h('button','btn g','✕');cl.onclick=()=>o.remove();const pv=h('button','btn g','›'),nx=h('button','btn g','‹');
 const hb=h('button','btn g','🤍'),dl=h('button','btn g','🗑');
 const show=async()=>{const r=rows[idx];if(!r){o.remove();return}im.src='';cap.textContent=(r.caption?r.caption+' — ':'')+nm(r.uploader)+' · '+fd(r.created_at);const mine=(r.hearts||{})[K.uid];hb.textContent=(mine?'❤️':'🤍')+' '+K.fa(Object.keys(r.hearts||{}).length);dl.style.display=r.uploader===K.uid?'':'none';dl.textContent='🗑';dl.dataset.s='';
  pv.style.visibility=idx>0?'':'hidden';nx.style.visibility=idx<rows.length-1?'':'hidden';try{im.src=await turl(r.path);im.src=await K.signed(r.path)}catch(e){}};
 pv.onclick=()=>{idx--;show()};nx.onclick=()=>{idx++;show()};
 hb.onclick=async()=>{const r=rows[idx];const hs={...(r.hearts||{})};if(hs[K.uid])delete hs[K.uid];else hs[K.uid]=1;r.hearts=hs;show();draw();await sb.from('album').update({hearts:hs}).eq('id',r.id)};
 dl.onclick=async()=>{const r=rows[idx];if(!dl.dataset.s){dl.dataset.s=1;dl.textContent='مطمئنی؟';return}
  try{await sb.storage.from('media').remove([r.path,r.path.replace('.jpg','_t.jpg')]);const{error}=await sb.from('album').delete().eq('id',r.id);if(error)throw error;rows.splice(idx,1);draw();if(idx>=rows.length)idx=rows.length-1;show();K.toast('پاک شد')}catch(e){K.toast('پاک نشد')}};
 let sx=0;o.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});o.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60){if(d>0&&idx<rows.length-1){idx++;show()}else if(d<0&&idx>0){idx--;show()}}});
 top.append(cl);bar.append(pv,hb,dl,nx);o.append(top,im,cap,bar);document.body.appendChild(o);show()}
K.open.album=()=>{K.panel('📸 آلبوم',api=>{const b=api.el;b.style.overflow='auto';
  const box=h('div','alup');const cap=h('input');cap.placeholder='توضیح (اختیاری)، مثلاً «اولین روز برف»';cap.id='alcap';const fi=h('input');fi.type='file';fi.accept='image/*';fi.multiple=true;fi.style.display='none';
  const bt=h('button','btn','＋ عکس جدید');bt.onclick=()=>fi.click();fi.onchange=()=>{const fs=[...fi.files];fi.value='';if(fs.length)up(fs,cap.value.trim(),box).then(()=>{cap.value=''})};
  box.append(cap,bt,fi);b.appendChild(box);grid=h('div','algrid');b.appendChild(grid);pan=1;load();
  const ch=sb.channel('album-live').on('postgres_changes',{event:'*',schema:'public',table:'album'},()=>{if(grid)load()}).subscribe();api.ch=ch},
 {onclose:()=>{grid=null;pan=null}})};
const chip=document.createElement('button');chip.className='pill';chip.textContent='📸 آلبوم';chip.onclick=()=>K.open.album();const c=document.getElementById('chips');c&&c.appendChild(chip);
});
