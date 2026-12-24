K.mods.push(K=>{
const sb=K.sb,h=K.h;let rows=[],pan=null,grid=null,cnt=null,thumbs={};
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
function draw(){if(!grid)return;grid.innerHTML='';if(cnt)cnt.textContent=rows.length?K.fa(rows.length)+' عکس':'';
 if(!rows.length){grid.appendChild(h('div','al2e','<div>📷</div><p>هنوز عکسی نیست</p><span>اولین عکس رو با دکمه‌ی + بذارید</span>'));return}
 let last='',g=null;rows.forEach((r,i)=>{const d=fd(r.created_at);if(d!==last){last=d;grid.appendChild(h('div','al2d',d));g=h('div','al2g');grid.appendChild(g)}
  const c=h('button','al2c');const im=new Image();im.alt='';im.decoding='async';im.onload=()=>c.classList.add('ok');c.appendChild(im);turl(r.path).then(u=>im.src=u).catch(()=>{});
  const hc=Object.keys(r.hearts||{}).length;if(hc)c.appendChild(h('span','al2h','♥ '+K.fa(hc)));c.onclick=()=>view(i);g.appendChild(c)})}
function compose(files){const o=h('div','al2o'),card=h('div','al2s'),pv=h('div','al2p'),im=new Image();im.src=URL.createObjectURL(files[0]);pv.appendChild(im);if(files.length>1)pv.appendChild(h('span','al2n','+'+K.fa(files.length-1)));
 const ta=h('textarea');ta.rows=2;ta.placeholder='یه متن بنویس… (اختیاری)';const pr=h('div','al2pr'),row=h('div','al2b'),x=h('button','al2x','لغو'),ok=h('button','al2ok','گذاشتن در آلبوم');row.append(x,ok);card.append(pv,ta,pr,row);o.appendChild(card);document.body.appendChild(o);
 let un=K.pushBack?K.pushBack(()=>{URL.revokeObjectURL(im.src);o.remove()}):()=>{};const shut=()=>{un();URL.revokeObjectURL(im.src);o.remove()};
 x.onclick=shut;ok.onclick=async()=>{ok.disabled=x.disabled=ta.disabled=true;await up(files,ta.value.trim(),pr);shut()};setTimeout(()=>ta.focus(),250)}
function view(i){const o=h('div','al2v');let idx=i;const top=h('div','al2vt'),im=new Image(),cap=h('div','al2vc'),bar=h('div','al2vb'),who=h('span');im.className='al2vi';
 const un=K.pushBack?K.pushBack(()=>o.remove()):()=>{};const shut=()=>{un();o.remove()};
 const cl=h('button',null,'✕');cl.onclick=shut;const hb=h('button'),dl=h('button');
 const show=async()=>{const r=rows[idx];if(!r){shut();return}im.style.opacity=.4;cap.textContent=r.caption||'';who.textContent=nm(r.uploader)+' · '+fd(r.created_at);const mine=(r.hearts||{})[K.uid],n=Object.keys(r.hearts||{}).length;hb.textContent=(mine?'♥ ':'♡ ')+(n?K.fa(n):'');hb.style.color=mine?'#ff6b8a':'';dl.style.display=r.uploader===K.uid?'':'none';dl.textContent='حذف';dl.dataset.s='';
  try{im.src=await turl(r.path);im.style.opacity=1;im.src=await K.signed(r.path)}catch(e){}};
 hb.onclick=async()=>{const r=rows[idx];const hs={...(r.hearts||{})};if(hs[K.uid])delete hs[K.uid];else hs[K.uid]=1;r.hearts=hs;show();draw();await sb.from('album').update({hearts:hs}).eq('id',r.id)};
 dl.onclick=async()=>{const r=rows[idx];if(!dl.dataset.s){dl.dataset.s=1;dl.textContent='مطمئنی؟';return}
  try{await sb.storage.from('media').remove([r.path,r.path.replace('.jpg','_t.jpg')]);const{error}=await sb.from('album').delete().eq('id',r.id);if(error)throw error;rows.splice(idx,1);draw();if(idx>=rows.length)idx=rows.length-1;show();K.toast('پاک شد')}catch(e){K.toast('پاک نشد')}};
 let sx=0;o.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});o.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60){if(d>0&&idx<rows.length-1){idx++;show()}else if(d<0&&idx>0){idx--;show()}}});
 top.append(who,cl);bar.append(hb,dl);o.append(top,im,cap,bar);document.body.appendChild(o);show()}
K.open.album=()=>{K.panel('آلبوم',api=>{const b=api.el;b.style.overflow='auto';
  const fi=h('input');fi.type='file';fi.accept='image/*';fi.multiple=true;fi.style.display='none';
  const tp=h('div','al2t');cnt=h('b');const bt=h('button','al2a','+');bt.onclick=()=>fi.click();fi.onchange=()=>{const fs=[...fi.files];fi.value='';if(fs.length)compose(fs)};tp.append(cnt,bt,fi);b.appendChild(tp);
  grid=h('div');b.appendChild(grid);pan=1;load();
  const ch=sb.channel('album-live').on('postgres_changes',{event:'*',schema:'public',table:'album'},()=>{if(grid)load()}).subscribe();api.ch=ch},
 {onclose:()=>{grid=null;cnt=null;pan=null}})};
const chip=document.createElement('button');chip.className='pill';chip.textContent='📸 آلبوم';chip.onclick=()=>K.open.album();const c=document.getElementById('chips');c&&c.appendChild(chip);
});
