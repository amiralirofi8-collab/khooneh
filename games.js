K.mods.push(K=>{
const h=K.h;const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,R)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const G=[];let cur=null;const tally={};const NAMES=['امیرعلی','فرفری'];
const nameOf=i=>NAMES[i];
const COL={ttt:['#f6a33a','#e8503a'],c4:['#3a6fe8','#2b49b8'],mem:['#9a6cf5','#5a3ad0'],rps:['#e8503a','#f6a33a'],hang:['#1fb5c5','#1c6f9e'],tod:['#f6c343','#e8803a'],cards:['#3aa0e8','#9a6cf5'],kitty:['#f08a2b','#e8503a'],g2048:['#f6c343','#f08a2b'],hearts:['#e8503a','#b02a3a'],type:['#3aa0e8','#2b6fe8'],dots:['#3a6fe8','#9a6cf5'],ship:['#1c6f9e','#1fb5c5'],draw:['#e8503a','#f6c343'],back:['#a8693a','#f6a33a'],ludo:['#e8503a','#3a6fe8'],chess:['#f6c343','#a8693a']};
const ICN={ttt:'ttt',c4:'c4',mem:'mem',rps:'rps',hang:'hang',tod:'tod',cards:'cards',kitty:'kit',g2048:'g2048',hearts:'hrt',type:'typ',dots:'dots',ship:'ship',draw:'draw',back:'back',ludo:'ludo',chess:'chess'};
function confetti(host){const w=h('div','cf');const E=['🎉','✨','⭐','❤️','🎊','💛'];for(let i=0;i<26;i++){const s=h('span',null,E[i%E.length]);s.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()*.5}s;font-size:${16+Math.random()*16}px`;w.appendChild(s)}host.appendChild(w);setTimeout(()=>w.remove(),2600)}
/* ===== Hearts & Stars ===== */
const lines3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
G.push({id:'ttt',name:'Hearts & Stars',two:1,make(el,net,seed){const R=rng(seed);let turn=R()<.5?0:1,b=Array(9).fill(null),over=false;
 el.innerHTML='<div class="gst"></div><div class="tt3"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.tt3');
 const S=['<i class="hr">♥</i>','<i class="sr">★</i>'];
 const cells=[...Array(9)].map((_,i)=>{const c=h('div','tc');c.onclick=()=>{if(!over&&turn===net.idx&&b[i]==null){net.send('m',{i});mv(i)}};bd.appendChild(c);return c});
 const draw=()=>{b.forEach((v,i)=>{if(v!=null&&!cells[i].innerHTML){cells[i].innerHTML=S[v];cells[i].classList.add('pop')}});if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+S[turn]};
 function mv(i){b[i]=turn;const w=lines3.find(l=>l.every(k=>b[k]===turn));draw();if(w){over=true;w.forEach(k=>cells[k].classList.add('win'));net.end(turn)}else if(b.every(x=>x!=null)){over=true;net.end(-1)}else{turn=1-turn;draw()}}
 draw();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)mv(d.i)}}}});
/* ===== Connect 4 ===== */
G.push({id:'c4',name:'Connect 4',two:1,make(el,net,seed){const R=rng(seed);let turn=R()<.5?0:1,b=Array.from({length:6},()=>Array(7).fill(null)),over=false;
 el.innerHTML='<div class="gst"></div><div class="c4b"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.c4b');const cs=[];
 for(let r=0;r<6;r++)for(let c=0;c<7;c++){const i=h('i');i.onclick=()=>{if(!over&&turn===net.idx&&b[0][c]==null){net.send('m',{c});drop(c)}};bd.appendChild(i);cs.push(i)}
 const disc=t=>'<b class="dc d'+t+'"></b>';
 const info=()=>{if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+disc(turn)};
 function win(r,c){const p=b[r][c];for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let cl=[[r,c]];for(const s of[1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<6&&cc>=0&&cc<7&&b[rr][cc]===p){cl.push([rr,cc]);rr+=dr*s;cc+=dc*s}}if(cl.length>=4)return cl}return null}
 function drop(c){let r=5;while(r>=0&&b[r][c]!=null)r--;if(r<0)return;b[r][c]=turn;const e=cs[r*7+c];e.innerHTML=disc(turn);e.firstChild.style.setProperty('--d',r+1);e.firstChild.classList.add('fall');const w=win(r,c);
  if(w){over=true;setTimeout(()=>w.forEach(([a,d])=>cs[a*7+d].classList.add('w')),400);net.end(turn,700)}else if(b[0].every(x=>x!=null)){over=true;net.end(-1,500)}else{turn=1-turn;info()}}
 info();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)drop(d.c)}}}});
/* ===== Memory ===== */
G.push({id:'mem',name:'Memory Match',two:1,make(el,net,seed){const R=rng(seed);const E=['❤️','⭐','🌙','🐱','🎵','🎁','🌸','☕'];const deck=shuf([...E,...E],R);let turn=R()<.5?0:1,open=[],matched=new Set(),sc=[0,0],lock=false;
 el.innerHTML='<div class="gst"></div><div class="mmg"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.mmg');
 const cs=deck.map((e,i)=>{const c=h('div','mcard','<div class="in"><div class="bk">✦</div><div class="fr">'+e+'</div></div>');c.onclick=()=>{if(!lock&&turn===net.idx&&!open.includes(i)&&!matched.has(i)){net.send('m',{i});flip(i)}};bd.appendChild(c);return c});
 const draw=()=>{cs.forEach((c,i)=>c.className='mcard'+(matched.has(i)?' d o':open.includes(i)?' o':''));st.innerHTML='<b>'+sc[net.idx]+'</b> : <b>'+sc[1-net.idx]+'</b> &nbsp; '+(turn===net.idx?'نوبت توئه':'نوبت '+nameOf(turn))};
 function flip(i){open.push(i);draw();if(open.length===2){lock=true;setTimeout(()=>{const[a,b]=open;if(deck[a]===deck[b]){matched.add(a);matched.add(b);sc[turn]++}else turn=1-turn;open=[];lock=false;draw();if(matched.size===16)net.end(sc[0]>sc[1]?0:sc[1]>sc[0]?1:-1)},900)}}
 draw();return{recv(t,d){if(t==='m'&&!lock&&turn!==net.idx)flip(d.i)}}}});
/* ===== Rock Paper Scissors (best of 5) ===== */
G.push({id:'rps',name:'Rock Paper Scissors',two:1,make(el,net,seed){const E=['✊','✋','✌️'],NM=['سنگ','کاغذ','قیچی'];const R={};let round=0,sc=[0,0],done=false,shown=false;
 el.innerHTML='<div class="gst"></div><div class="rdots"></div><div class="rarena"></div><div class="rhands"></div><div class="rlog"></div>';const st=el.querySelector('.gst'),dots=el.querySelector('.rdots'),ar=el.querySelector('.rarena'),hs=el.querySelector('.rhands'),lg=el.querySelector('.rlog');
 const hb=E.map((e,i)=>{const b=h('button','rh','<span>'+e+'</span><small>'+NM[i]+'</small>');b.onclick=()=>{const r=R[round]=R[round]||[null,null];if(r[net.idx]!=null||done||shown)return;r[net.idx]=i;net.send('m',{r:round,c:i});hbDraw();chk()};hs.appendChild(b);return b});
 const hbDraw=()=>{const r=R[round]||[null,null];hb.forEach((b,i)=>{b.classList.toggle('sel',r[net.idx]===i);b.disabled=r[net.idx]!=null||done||shown})};
 const draw=()=>{st.innerHTML='<b>'+sc[net.idx]+'</b> : <b>'+sc[1-net.idx]+'</b> <small>(اول به ۳ برد)</small>';dots.innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<round?'dn':i===round?'cu':'')+'"></i>').join('');
  if(!shown){const r=R[round]||[null,null];ar.innerHTML='<div class="rw">راند '+K.fa(round+1)+'</div><div class="rs">'+(r[net.idx]==null?'انتخاب کن 👇':'منتظر '+nameOf(1-net.idx)+'…')+'</div>'}hbDraw()};
 function chk(){const r=R[round];if(!r||r[0]==null||r[1]==null||shown)return;shown=true;const a=r[net.idx],b=r[1-net.idx],x=(a-b+3)%3;let w=-1;if(x===1){sc[net.idx]++;w=net.idx}else if(x===2){sc[1-net.idx]++;w=1-net.idx}
  ar.innerHTML='<div class="shake"><span>✊</span><span>✊</span></div>';hbDraw();
  setTimeout(()=>{ar.innerHTML='<div class="rv"><div class="'+(w===net.idx?'rwin':'')+'"><span>'+E[a]+'</span><small>تو</small></div><div class="vsx">VS</div><div class="'+(w===1-net.idx?'rwin':'')+'"><span>'+E[b]+'</span><small>'+nameOf(1-net.idx)+'</small></div></div><div class="rs">'+(w<0?'مساوی':nameOf(w)+' این راند رو برد')+'</div>';lg.insertAdjacentHTML('beforeend','<span class="rl '+(w<0?'e':w===net.idx?'m':'o')+'">'+E[a]+E[b]+'</span>');st.innerHTML='<b>'+sc[net.idx]+'</b> : <b>'+sc[1-net.idx]+'</b> <small>(اول به ۳ برد)</small>';
   if(sc[0]===3||sc[1]===3){done=true;hbDraw();net.end(sc[0]===3?0:1,900)}else setTimeout(()=>{round++;shown=false;draw()},2000)},900)}
 draw();return{recv(t,d){if(t==='m'){const r=R[d.r]=R[d.r]||[null,null];r[1-net.idx]=d.c;chk()}}}}});
/* ===== Hangman ===== */
const HW=['گربه','ستاره','دریا','عشق','پنجره','باران','شکلات','ماه','گل','آسمان','قهوه','موزیک','سفر','دوچرخه','کتاب','ابر','پروانه','آینه','بستنی','خورشید','فرفری','معلم','قلب','بوسه'];
G.push({id:'hang',name:'Hangman',two:1,make(el,net,seed){let round=0,word='',gs=new Set(),wrong=0,done=false,scored=false;const L='ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی'.split('');
 const norm=w=>w.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[^ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی]/g,'');
 const svg=n=>{const p=['<path d="M10 150h90M30 150V10h70M30 40l25-30"/>','<path d="M100 10v22"/>','<circle cx="100" cy="44" r="13"/>','<path d="M100 57v45"/>','<path d="M100 66l-22 18"/>','<path d="M100 66l22 18"/>','<path d="M100 102l-20 34M100 102l20 34"/>'];return '<svg viewBox="0 0 150 160" class="gal">'+p.slice(0,n).join('')+'</svg>'};
 const draw=()=>{el.innerHTML='';const setter=round%2===net.idx;const st=h('div','gst');el.appendChild(st);
  if(!word){if(setter){st.textContent='یه کلمه‌ی فارسی انتخاب کن (بدون فاصله)';const i=h('input','gin');const rd=h('button','btn g','🎲 کلمه‌ی تصادفی');rd.onclick=()=>{i.value=HW[Math.floor(Math.random()*HW.length)]};const b=h('button','btn','تایید');b.onclick=()=>{const w=norm(i.value);if(w.length<2){K.toast('حداقل ۲ حرف');return}net.send('w',{w});word=w;draw()};const r=h('div','row2');r.style.cssText='justify-content:center;margin-top:8px';r.append(rd,b);el.append(i,r)}else st.textContent=nameOf(1-net.idx)+' داره کلمه رو انتخاب می‌کنه…';return}
  const lose=wrong>=7,win=[...word].every(c=>gs.has(c));done=lose||win;
  const shown=[...word].map(c=>gs.has(c)||done?'<u class="'+(gs.has(c)?'':'miss')+'">'+c+'</u>':'<u>&nbsp;</u>').join('');
  st.innerHTML=svg(wrong)+'<div class="hw">'+shown+'</div><div class="sub">اشتباه: '+K.fa(wrong)+' از ۷</div>';
  if(done){if(!scored){scored=true;net.point(win?1-(round%2):round%2);if(win)confetti(el)}const m=h('div','gst',win?'🎉 پیدا شد!':'کلمه این بود');const b=h('button','btn','دور بعد');b.style.cssText='display:block;margin:10px auto';b.onclick=()=>{net.send('n',{});next()};el.append(m,b);return}
  if(setter)el.appendChild(h('div','gst sub','منتظر حدس '+nameOf(1-net.idx)+'…'));else{const kb=h('div','kb');L.forEach(l=>{const b=h('button',gs.has(l)?(word.includes(l)?'ok':'x'):'',l);b.onclick=()=>{if(gs.has(l))return;net.send('g',{l});guess(l)};kb.appendChild(b)});el.appendChild(kb)}};
 function guess(l){gs.add(l);if(!word.includes(l))wrong++;draw()}function next(){round++;word='';gs=new Set();wrong=0;done=false;scored=false;draw()}
 draw();return{recv(t,d){if(t==='w'){word=d.w;draw()}else if(t==='g')guess(d.l);else if(t==='n')next()}}}});
/* ===== Truth / Dare / Would you rather ===== */
const TR=['بزرگ‌ترین دلتنگی‌ای که برای من داشتی چی بود؟','اولین باری که فهمیدی دوستم داری کِی بود؟','چیزی که ازم خجالت می‌کشی بگی چیه؟','از چه عادت من بیشتر از همه خوشت میاد؟','یه خاطره‌ی خنده‌دار از ما بگو','چه چیزی از من هنوز نمی‌دونی و دوست داری بدونی؟','اگه فردا همدیگه رو ببینیم، اولین کاری که می‌کنی چیه؟','بزرگ‌ترین ترست از رابطه‌ی ما چیه؟','کدوم لحظه‌ی با هم بودنمون رو هیچ‌وقت فراموش نمی‌کنی؟','اگه یه آرزو داشتی برای ما، چی می‌خواستی؟','اولین چیزی که توی من دیدی چی بود؟','کدوم آهنگ منو یاد تو می‌ندازه؟'];
const DR=['یه ویس ۱۰ ثانیه‌ای با صدای خنده بفرست','یه جمله‌ی عاشقانه به لهجه‌ی دلخواه بگو','یه عکس از چیزی که الان کنارته بفرست','اسمم رو با ۳ صفت قشنگ بگو','یه آهنگ بخون (ویس بفرست!)','با یه استیکر بگو الان چه حالی داری','۳ دلیل بگو که چرا دوستم داری','یه شعر کوتاه برام بگو','یه ویس بفرست و فقط بگو «دوستت دارم» با ۳ لحن مختلف','تا یه دقیقه فقط با ایموجی چت کن'];
const WY=['سفر به کوه یا دریا؟','فیلم ترسناک یا کمدی؟','شب‌بیداری یا صبح‌زود؟','یه روز کامل با هم یا هر روز یه ساعت؟','سورپرایز بگیری یا بدی؟','پیتزا یا کباب؟','بارون یا برف؟','گربه یا سگ؟','نامه‌ی دست‌نویس یا ویس؟','قدم‌زدن شبانه یا فیلم توی خونه؟'];
G.push({id:'tod',name:'Truth or Dare',two:1,make(el,net){el.innerHTML='<div class="todc"><div class="tk">؟</div><div class="tq">یکی رو انتخاب کن</div></div><div class="todb"></div>';const q=el.querySelector('.tq'),k=el.querySelector('.tk'),cd=el.querySelector('.todc'),r=el.querySelector('.todb');
 const show=(kd,i)=>{const L={t:TR,d:DR,w:WY}[kd];cd.className='todc k'+kd;cd.classList.remove('flip');void cd.offsetWidth;cd.classList.add('flip');k.textContent={t:'حقیقت',d:'جرئت',w:'ترجیح می‌دی؟'}[kd];q.textContent=L[i]};
 [['t','🔍 حقیقت'],['d','🔥 جرئت'],['w','⚖️ ترجیح می‌دی']].forEach(([kd,l])=>{const b=h('button','btn t'+kd,l);b.onclick=()=>{const L={t:TR,d:DR,w:WY}[kd],i=Math.floor(Math.random()*L.length);net.send('m',{k:kd,i});show(kd,i)};r.appendChild(b)});
 return{recv(t,d){if(t==='m')show(d.k,d.i)}}}});
/* ===== Ferferi Cards ===== */
G.push({id:'cards',name:'Ferferi Cards',two:1,make(el,net,seed){const R=rng(seed);const CO=['R','B','Y','W'];let d=[];
 for(const c of CO){d.push({c,v:'0'});for(let n=1;n<=9;n++)d.push({c,v:''+n},{c,v:''+n});for(const s of['skip','+2'])d.push({c,v:s},{c,v:s})}for(let i=0;i<4;i++)d.push({c:'K',v:'wild'},{c:'K',v:'+4'});shuf(d,R);
 const hands=[[],[]];for(let i=0;i<7;i++){hands[0].push(d.pop());hands[1].push(d.pop())}let top;do{top=d.pop();if(top.c==='K'||isNaN(+top.v)){d.unshift(top);top=null}}while(!top);
 const disc=[top];let col=top.c,turn=R()<.5?0:1,win=-1,pick=null;
 const lab=c=>({skip:'⊘','+2':'+2',wild:'★','+4':'+4'})[c.v]||c.v;
 const drawOne=p=>{if(!d.length){const t=disc.pop();d=shuf(disc.splice(0),R);disc.push(t)}if(d.length)hands[p].push(d.pop())};
 const ok=c=>c.c==='K'||c.c===col||c.v===disc[disc.length-1].v;
 const card=(c,cls)=>h('div','uc c'+c.c+(cls?' '+cls:''),'<span>'+lab(c)+'</span>');
 const draw=()=>{el.innerHTML='';const me=net.idx,op=1-me;if(win>=0)return;
  const top=h('div','ophand');for(let i=0;i<Math.min(hands[op].length,12);i++)top.appendChild(h('div','uc cK sm','<span>✦</span>'));const ol=h('div','gst',nameOf(op)+': <b>'+hands[op].length+'</b> کارت'+(hands[op].length===1?' — یک کارت! ☝':''));el.append(ol,top);
  const mid=h('div','row2');mid.style.cssText='justify-content:center;gap:22px;margin:10px';const tc=card(disc[disc.length-1],'big');mid.appendChild(tc);
  const cb=h('div','uc big cK','<span>✦</span>');cb.onclick=()=>{if(turn===me&&pick==null){net.send('d',{});doDraw(me)}};mid.appendChild(cb);el.appendChild(mid);
  el.appendChild(h('div','gst',(turn===me?'نوبت توئه':'نوبت '+nameOf(op))+' · رنگ: <span class="uc c'+col+'" style="display:inline-flex;width:20px;height:20px;border-radius:50%;vertical-align:middle"></span>'));
  if(pick!=null){const pk=h('div','row2');pk.style.cssText='justify-content:center;padding:8px';CO.forEach(c=>{const x=h('div','uc c'+c);x.style.cssText='width:48px;height:48px;border-radius:50%';x.onclick=()=>{const i=pick;pick=null;net.send('p',{i,col:c});doPlay(me,i,c)};pk.appendChild(x)});el.appendChild(pk)}
  const hd=h('div','hand');hands[me].forEach((c,i)=>{const x=card(c,turn===me&&ok(c)?'':'no');x.onclick=()=>{if(turn!==me||!ok(c)||pick!=null)return;if(c.c==='K'){pick=i;draw()}else{net.send('p',{i});doPlay(me,i)}};hd.appendChild(x)});el.appendChild(hd)};
 function doPlay(p,i,ch){const c=hands[p].splice(i,1)[0];disc.push(c);col=c.c==='K'?ch:c.c;const o=1-p;if(!hands[p].length){win=p;el.innerHTML='';net.end(p);return}
  if(c.v==='+2'){drawOne(o);drawOne(o)}else if(c.v==='+4'){for(let k=0;k<4;k++)drawOne(o)}if(c.v==='skip'||c.v==='+2'||c.v==='+4')turn=p;else turn=o;draw()}
 function doDraw(p){drawOne(p);turn=1-p;draw()}
 draw();return{recv(t,x){if(t==='p')doPlay(1-net.idx,x.i,x.col);else if(t==='d')doDraw(1-net.idx)}}}});
/* ===== single player ===== */
const finish=(id,sc,el)=>{let b=+(localStorage.getItem('b_'+id)||0);const nb=sc>b;if(nb){b=sc;localStorage.setItem('b_'+id,b)}K.bc('g',{g:id,t:'best',d:sc});
 const pb=localStorage.getItem('pb_'+id);el.appendChild(h('div','gst','امتیاز: <b>'+K.fa(sc)+'</b>'+(nb?' 🏆 رکورد جدید!':'')+'<br><span class="sub">رکورد تو: '+K.fa(b)+(pb?' · رکورد '+K.name+': '+K.fa(pb):'')+'</span>'));if(nb)confetti(el)};
G.push({id:'kitty',name:'Feed the Kitty',make(el,net,seed,again){const c=h('canvas','gm');c.width=320;c.height=420;el.appendChild(c);const x=c.getContext('2d');let px=160,fish=[],sc=0,lives=3,t=0,raf,dead=false;
 const mv=e=>{const r=c.getBoundingClientRect();px=((e.touches?e.touches[0].clientX:e.clientX)-r.left)/r.width*320;e.preventDefault()};c.addEventListener('pointermove',mv);c.addEventListener('touchmove',mv,{passive:false});c.addEventListener('pointerdown',mv);
 const loop=()=>{t++;const gr=x.createLinearGradient(0,0,0,420);gr.addColorStop(0,'#2a3b7a');gr.addColorStop(1,'#d98a4a');x.fillStyle=gr;x.fillRect(0,0,320,420);
  if(t%Math.max(18,45-sc)===0)fish.push({x:20+Math.random()*280,y:-20,b:Math.random()<.18});
  x.font='40px serif';x.textAlign='center';x.fillText('🐱',px,412);x.font='26px serif';
  fish.forEach(f=>{f.y+=2.4+sc*.06;x.fillText(f.b?'💣':'🐟',f.x,f.y);if(f.y>370&&f.y<420&&Math.abs(f.x-px)<30&&!f.g){f.g=1;if(f.b)lives--;else sc++}else if(f.y>430&&!f.g&&!f.b){f.g=1;lives--}});fish=fish.filter(f=>f.y<440&&!f.g);
  x.fillStyle='#fff';x.font='bold 18px sans-serif';x.textAlign='left';x.fillText('❤️'.repeat(Math.max(0,lives))+'   🐟 '+sc,10,26);
  if(lives<=0&&!dead){dead=true;finish('kitty',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b);return}raf=requestAnimationFrame(loop)};loop();return{destroy(){cancelAnimationFrame(raf)}}}});
G.push({id:'g2048',name:'2048',make(el,net,seed,again){let g=Array.from({length:4},()=>Array(4).fill(0)),sc=0,over=false;const add=()=>{const e=[];g.forEach((r,i)=>r.forEach((v,j)=>!v&&e.push([i,j])));if(!e.length)return;const[i,j]=e[Math.floor(Math.random()*e.length)];g[i][j]=Math.random()<.9?2:4;return[i,j]};add();add();
 el.innerHTML='<div class="gst"></div><div class="g48"></div><div class="sub" style="text-align:center;margin-top:6px">انگشتت رو روی صفحه بکش</div>';const st=el.querySelector('.gst'),bd=el.querySelector('.g48');bd.style.touchAction='none';const cs=[...Array(16)].map(()=>{const c=h('div','t48');bd.appendChild(c);return c});
 const draw=(nw)=>{g.flat().forEach((v,i)=>{cs[i].textContent=v||'';cs[i].className='t48'+(v?' v'+Math.min(v,4096):'')+(nw&&nw[0]*4+nw[1]===i?' pop':'')});st.innerHTML='امتیاز: <b>'+K.fa(sc)+'</b>'};
 const slide=r=>{r=r.filter(v=>v);for(let i=0;i<r.length-1;i++)if(r[i]===r[i+1]){r[i]*=2;sc+=r[i];r.splice(i+1,1)}while(r.length<4)r.push(0);return r};
 const mv=d=>{if(over)return;const o=JSON.stringify(g);if(d==='L')g=g.map(slide);if(d==='R')g=g.map(r=>slide([...r].reverse()).reverse());
  if(d==='U'||d==='D'){for(let j=0;j<4;j++){let c=g.map(r=>r[j]);c=d==='U'?slide(c):slide(c.reverse()).reverse();c.forEach((v,i)=>g[i][j]=v)}}
  if(JSON.stringify(g)!==o){const n=add();draw(n);if(!g.flat().includes(0)&&!can()){over=true;finish('g2048',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}}};
 const can=()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(j<3&&g[i][j]===g[i][j+1])return true;if(i<3&&g[i][j]===g[i+1][j])return true}return false};
 let sx,sy;bd.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});bd.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))},{passive:true});
 const kf=e=>{const m={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(m){mv(m);e.preventDefault()}};addEventListener('keydown',kf);draw();return{destroy(){removeEventListener('keydown',kf)}}}});
G.push({id:'hearts',name:'Heart Catch',make(el,net,seed,again){let sc=0,t=30,iv,sp;el.innerHTML='<div class="gst"></div><div class="gm hc"></div>';const st=el.querySelector('.gst'),a=el.querySelector('.gm');
 const up=()=>st.innerHTML='⏱ <b>'+K.fa(t)+'</b> &nbsp;·&nbsp; امتیاز <b>'+K.fa(sc)+'</b>';up();
 const spawn=()=>{const bad=Math.random()<.2;const x=h('div','hh',bad?'💔':Math.random()<.12?'💛':'❤️');x.style.cssText='left:'+Math.random()*270+'px;top:'+Math.random()*340+'px';const gold=x.textContent==='💛';x.onpointerdown=()=>{sc+=bad?-2:gold?3:1;x.classList.add('gone');setTimeout(()=>x.remove(),150);up()};a.appendChild(x);setTimeout(()=>x.remove(),900)};
 sp=setInterval(spawn,420);iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);clearInterval(sp);a.innerHTML='';finish('hearts',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}},1000);return{destroy(){clearInterval(iv);clearInterval(sp)}}}});
const SEN=['دلم برات تنگ شده فرفری','امشب فیلم میبینیم','قربونت برم خانوم معلم','تو خونه‌ی منی','شب بخیر ستاره‌ی من','فردا میام پیشت','دوستت دارم تا ماه و برگشت'];
G.push({id:'type',name:'Typing Race',make(el,net,seed,again){let t=45,sc=0,s='',iv;el.innerHTML='<div class="gst"></div><div class="tq2"></div><input class="gin" autocomplete="off">';const st=el.querySelector('.gst'),q=el.querySelector('.tq2'),i=el.querySelector('input');
 const nx=()=>{s=SEN[Math.floor(Math.random()*SEN.length)];q.textContent=s;i.value=''};nx();const up=()=>st.innerHTML='⏱ <b>'+K.fa(t)+'</b> &nbsp;·&nbsp; حرف: <b>'+K.fa(sc)+'</b>';up();
 i.oninput=()=>{q.classList.toggle('bad',!s.startsWith(i.value));if(i.value.trim()===s){sc+=s.length;nx();up()}};i.focus();
 iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);i.disabled=true;finish('type',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}},1000);return{destroy(){clearInterval(iv)}}}});
/* ===== launcher / shell ===== */
function launch(g){let iv=null,inst=null,mc=null;
 K.panel(g.name,api=>{
  const col=COL[g.id]||['#3a6fe8','#2b49b8'];const idx=K.role==='boy'?0:1;const T=tally[g.id]=tally[g.id]||[0,0];
  const shell=h('div','gshell');shell.style.cssText='--g1:'+col[0]+';--g2:'+col[1];api.el.appendChild(shell);
  const hd=h('div','ghead','<img src="assets/ic_'+(ICN[g.id]||g.id)+'.webp" alt=""><div><b>'+g.name+'</b><span>'+(g.two?'دو نفره':'تک‌نفره')+'</span></div>');shell.appendChild(hd);
  let sb=null;if(g.two){sb=h('div','gscore');shell.appendChild(sb)}
  const drawScore=()=>{if(!sb)return;sb.innerHTML='';[0,1].forEach(i=>{const p=h('div','gp'+(i===idx?' me':''));const av=K.avatar(i===0?'boy':'girl');p.append(av,h('b',null,nameOf(i)),h('em',null,K.fa(T[i])));sb.appendChild(p);if(i===0)sb.appendChild(h('div','vs','VS'))})};drawScore();
  const box=h('div','gbody');shell.appendChild(box);const cw=h('div','gchat');shell.appendChild(cw);
  const net={idx,name:nameOf,send:(t,d)=>K.bc('g',{g:g.id,t,d}),point(i){if(i>=0)T[i]++;drawScore()},
   end(w,delay){setTimeout(()=>{if(w>=0)T[w]++;drawScore();const b=h('div','gbanner '+(w<0?'dr':w===idx?'wn':'ls'),(w<0?'🤝 مساوی شد':'🎉 '+nameOf(w)+' برد')+'');const bt=h('button','btn','بازی دوباره');bt.onclick=again;b.appendChild(bt);box.appendChild(b);if(w>=0)confetti(box)},delay||0)}};
  const start=sd=>{inst&&inst.destroy&&inst.destroy();box.innerHTML='';inst=g.make(box,net,sd,again)};
  const restart=()=>{const sd=Math.floor(Math.random()*1e9);net.send('init',{seed:sd});start(sd)};
  const again=()=>{if(!g.two)start(Date.now());else if(idx===0)restart();else net.send('again')};
  cur={id:g.id,recv:(t,d)=>{if(t==='best'){try{localStorage.setItem('pb_'+g.id,d)}catch(e){}}else if(t==='hello'&&idx===0)restart();else if(t==='init')start(d.seed);else if(t==='again'&&idx===0)restart();else inst&&inst.recv&&inst.recv(t,d)}};
  if(K.miniChat)mc=K.miniChat(cw);
  if(!g.two)start(Date.now());else{box.innerHTML='<div class="lock">منتظر '+K.name+'…<br><span class="sub">'+K.name+' هم باید همین بازی رو باز کنه</span></div>';if(idx===1){net.send('hello');iv=setInterval(()=>{if(!inst)net.send('hello')},1500)}}
 },{onclose:()=>{cur=null;clearInterval(iv);inst&&inst.destroy&&inst.destroy();mc&&mc.destroy()}})}
K.on('g',p=>{if(cur&&p.g===cur.id)cur.recv(p.t,p.d);else if(p.t==='hello'||p.t==='init'){const g=G.find(x=>x.id===p.g);if(g&&!cur)K.toast('🎮 '+K.name+' می‌خواد «'+g.name+'» بازی کنه')}});
K.games={reg:g=>G.push(g),launch,rng,shuf,confetti,nameOf};
K.open.games=id=>{if(id){launch(G.find(x=>x.id===id));return}
 const SOON=[['dots','نقطه‌بازی'],['ship','کشتی‌جنگی'],['draw','نقاشی و حدس'],['back','تخته‌نرد'],['ludo','منچ'],['chess','شطرنج']].filter(([i])=>!G.some(g=>g.id===i));
 const card=(g,i,name,sub,fn,soon)=>{const c=h('div','gc'+(soon?' soon':''),'<div class="e"><img src="assets/ic_'+(ICN[i]||i)+'.webp" alt=""></div><div class="n">'+name+'</div><div class="t">'+sub+'</div>');const cl=COL[i]||['#3a6fe8','#2b49b8'];c.style.setProperty('--g1',cl[0]);c.style.setProperty('--g2',cl[1]);c.onclick=fn;return c};
 K.panel('🎮 Games',api=>{const gg=h('div','gg');api.el.appendChild(gg);
  G.forEach(g=>gg.appendChild(card(g,g.id,g.name,g.two?'دو نفره':'تک‌نفره',()=>launch(g))));
  SOON.forEach(([i,n])=>gg.appendChild(card(null,i,n,'به‌زودی ✦',()=>K.toast(n+' — به‌زودی ✦'),1)))})};
});
