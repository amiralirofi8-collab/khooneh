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
G.push({id:'ttt',name:'Hearts & Stars',fa:'قلب و ستاره',two:1,make(el,net,seed){const R=rng(seed);let turn=R()<.5?0:1,b=Array(9).fill(null),over=false;
 el.innerHTML='<div class="gst"></div><div class="tt3"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.tt3');
 const S=['<i class="hr">♥</i>','<i class="sr">★</i>'];
 const cells=[...Array(9)].map((_,i)=>{const c=h('div','tc');c.onclick=()=>{if(!over&&turn===net.idx&&b[i]==null){net.send('m',{i});mv(i)}};bd.appendChild(c);return c});
 const draw=()=>{b.forEach((v,i)=>{if(v!=null&&!cells[i].innerHTML){cells[i].innerHTML=S[v];cells[i].classList.add('pop')}});if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+S[turn]};
 function mv(i){b[i]=turn;const w=lines3.find(l=>l.every(k=>b[k]===turn));draw();if(w){over=true;w.forEach(k=>cells[k].classList.add('win'));net.end(turn)}else if(b.every(x=>x!=null)){over=true;net.end(-1)}else{turn=1-turn;draw()}}
 draw();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)mv(d.i)}}}});
/* ===== Connect 4 ===== */
G.push({id:'c4',name:'Connect 4',fa:'چهارتایی',two:1,make(el,net,seed){const R=rng(seed);let turn=R()<.5?0:1,b=Array.from({length:6},()=>Array(7).fill(null)),over=false;
 el.innerHTML='<div class="gst"></div><div class="c4b"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.c4b');const cs=[];
 for(let r=0;r<6;r++)for(let c=0;c<7;c++){const i=h('i');i.onclick=()=>{if(!over&&turn===net.idx&&b[0][c]==null){net.send('m',{c});drop(c)}};bd.appendChild(i);cs.push(i)}
 const disc=t=>'<b class="dc d'+t+'"></b>';
 const info=()=>{if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+disc(turn)};
 function win(r,c){const p=b[r][c];for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let cl=[[r,c]];for(const s of[1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<6&&cc>=0&&cc<7&&b[rr][cc]===p){cl.push([rr,cc]);rr+=dr*s;cc+=dc*s}}if(cl.length>=4)return cl}return null}
 function drop(c){let r=5;while(r>=0&&b[r][c]!=null)r--;if(r<0)return;b[r][c]=turn;const e=cs[r*7+c];e.innerHTML=disc(turn);e.firstChild.style.setProperty('--d',r+1);e.firstChild.classList.add('fall');const w=win(r,c);
  if(w){over=true;setTimeout(()=>w.forEach(([a,d])=>cs[a*7+d].classList.add('w')),400);net.end(turn,700)}else if(b[0].every(x=>x!=null)){over=true;net.end(-1,500)}else{turn=1-turn;info()}}
 info();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)drop(d.c)}}}});
/* ===== Memory ===== */
G.push({id:'mem',name:'Memory Match',fa:'حافظه',two:1,make(el,net,seed){const R=rng(seed);const E=['❤️','⭐','🌙','🐱','🎵','🎁','🌸','☕'];const deck=shuf([...E,...E],R);let turn=R()<.5?0:1,open=[],matched=new Set(),sc=[0,0],lock=false;
 el.innerHTML='<div class="gst"></div><div class="mmg"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.mmg');
 const cs=deck.map((e,i)=>{const c=h('div','mcard','<div class="in"><div class="bk">✦</div><div class="fr">'+e+'</div></div>');c.onclick=()=>{if(!lock&&turn===net.idx&&!open.includes(i)&&!matched.has(i)){net.send('m',{i});flip(i)}};bd.appendChild(c);return c});
 const draw=()=>{cs.forEach((c,i)=>c.className='mcard'+(matched.has(i)?' d o':open.includes(i)?' o':''));st.innerHTML='<b>'+sc[net.idx]+'</b> : <b>'+sc[1-net.idx]+'</b> &nbsp; '+(turn===net.idx?'نوبت توئه':'نوبت '+nameOf(turn))};
 function flip(i){open.push(i);draw();if(open.length===2){lock=true;setTimeout(()=>{const[a,b]=open;if(deck[a]===deck[b]){matched.add(a);matched.add(b);sc[turn]++}else turn=1-turn;open=[];lock=false;draw();if(matched.size===16)net.end(sc[0]>sc[1]?0:sc[1]>sc[0]?1:-1)},900)}}
 draw();return{recv(t,d){if(t==='m'&&!lock&&turn!==net.idx)flip(d.i)}}}});
/* ===== Rock Paper Scissors (best of 5) ===== */
G.push({id:'rps',name:'Rock Paper Scissors',fa:'سنگ کاغذ قیچی',two:1,make(el,net,seed){const E=['✊','✋','✌️'],NM=['سنگ','کاغذ','قیچی'];const R={};let round=0,sc=[0,0],done=false,shown=false;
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
G.push({id:'hang',name:'Hangman',fa:'حدس کلمه',two:1,make(el,net,seed){let round=0,word='',gs=new Set(),wrong=0,done=false,scored=false;const L='ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی'.split('');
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
G.push({id:'tod',name:'Truth or Dare',fa:'جرئت یا حقیقت',two:1,make(el,net){el.innerHTML='<div class="todc"><div class="tk">؟</div><div class="tq">یکی رو انتخاب کن</div></div><div class="todb"></div>';const q=el.querySelector('.tq'),k=el.querySelector('.tk'),cd=el.querySelector('.todc'),r=el.querySelector('.todb');
 const show=(kd,i)=>{const L={t:TR,d:DR,w:WY}[kd];cd.className='todc k'+kd;cd.classList.remove('flip');void cd.offsetWidth;cd.classList.add('flip');k.textContent={t:'حقیقت',d:'جرئت',w:'ترجیح می‌دی؟'}[kd];q.textContent=L[i]};
 [['t','🔍 حقیقت'],['d','🔥 جرئت'],['w','⚖️ ترجیح می‌دی']].forEach(([kd,l])=>{const b=h('button','btn t'+kd,l);b.onclick=()=>{const L={t:TR,d:DR,w:WY}[kd],i=Math.floor(Math.random()*L.length);net.send('m',{k:kd,i});show(kd,i)};r.appendChild(b)});
 return{recv(t,d){if(t==='m')show(d.k,d.i)}}}});
/* ===== Ferferi Cards ===== */
G.push({id:'cards',name:'Ferferi Cards',fa:'کارت‌های فرفری',two:1,make(el,net,seed){const R=rng(seed);const CO=['R','B','Y','W'];let d=[];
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
G.push({id:'kitty',name:'Feed the Kitty',fa:'غذای گربه',make(el,net,seed,again){const c=h('canvas','gm');c.width=320;c.height=420;el.appendChild(c);const x=c.getContext('2d');let px=160,fish=[],sc=0,lives=3,t=0,raf,dead=false;
 const mv=e=>{const r=c.getBoundingClientRect();px=((e.touches?e.touches[0].clientX:e.clientX)-r.left)/r.width*320;e.preventDefault()};c.addEventListener('pointermove',mv);c.addEventListener('touchmove',mv,{passive:false});c.addEventListener('pointerdown',mv);
 const loop=()=>{t++;const gr=x.createLinearGradient(0,0,0,420);gr.addColorStop(0,'#2a3b7a');gr.addColorStop(1,'#d98a4a');x.fillStyle=gr;x.fillRect(0,0,320,420);
  if(t%Math.max(18,45-sc)===0)fish.push({x:20+Math.random()*280,y:-20,b:Math.random()<.18});
  x.font='40px serif';x.textAlign='center';x.fillText('🐱',px,412);x.font='26px serif';
  fish.forEach(f=>{f.y+=2.4+sc*.06;x.fillText(f.b?'💣':'🐟',f.x,f.y);if(f.y>370&&f.y<420&&Math.abs(f.x-px)<30&&!f.g){f.g=1;if(f.b)lives--;else sc++}else if(f.y>430&&!f.g&&!f.b){f.g=1;lives--}});fish=fish.filter(f=>f.y<440&&!f.g);
  x.fillStyle='#fff';x.font='bold 18px sans-serif';x.textAlign='left';x.fillText('❤️'.repeat(Math.max(0,lives))+'   🐟 '+sc,10,26);
  if(lives<=0&&!dead){dead=true;finish('kitty',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b);return}raf=requestAnimationFrame(loop)};loop();return{destroy(){cancelAnimationFrame(raf)}}}});
G.push({id:'g2048',name:'2048',fa:'۲۰۴۸',make(el,net,seed,again){let g=Array.from({length:4},()=>Array(4).fill(0)),sc=0,over=false;const add=()=>{const e=[];g.forEach((r,i)=>r.forEach((v,j)=>!v&&e.push([i,j])));if(!e.length)return;const[i,j]=e[Math.floor(Math.random()*e.length)];g[i][j]=Math.random()<.9?2:4;return[i,j]};add();add();
 el.innerHTML='<div class="gst"></div><div class="g48"></div><div class="sub" style="text-align:center;margin-top:6px">انگشتت رو روی صفحه بکش</div>';const st=el.querySelector('.gst'),bd=el.querySelector('.g48');bd.style.touchAction='none';const cs=[...Array(16)].map(()=>{const c=h('div','t48');bd.appendChild(c);return c});
 const draw=(nw)=>{g.flat().forEach((v,i)=>{cs[i].textContent=v||'';cs[i].className='t48'+(v?' v'+Math.min(v,4096):'')+(nw&&nw[0]*4+nw[1]===i?' pop':'')});st.innerHTML='امتیاز: <b>'+K.fa(sc)+'</b>'};
 const slide=r=>{r=r.filter(v=>v);for(let i=0;i<r.length-1;i++)if(r[i]===r[i+1]){r[i]*=2;sc+=r[i];r.splice(i+1,1)}while(r.length<4)r.push(0);return r};
 const mv=d=>{if(over)return;const o=JSON.stringify(g);if(d==='L')g=g.map(slide);if(d==='R')g=g.map(r=>slide([...r].reverse()).reverse());
  if(d==='U'||d==='D'){for(let j=0;j<4;j++){let c=g.map(r=>r[j]);c=d==='U'?slide(c):slide(c.reverse()).reverse();c.forEach((v,i)=>g[i][j]=v)}}
  if(JSON.stringify(g)!==o){const n=add();draw(n);if(!g.flat().includes(0)&&!can()){over=true;finish('g2048',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}}};
 const can=()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(j<3&&g[i][j]===g[i][j+1])return true;if(i<3&&g[i][j]===g[i+1][j])return true}return false};
 let sx,sy;bd.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});bd.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))},{passive:true});
 const kf=e=>{const m={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(m){mv(m);e.preventDefault()}};addEventListener('keydown',kf);draw();return{destroy(){removeEventListener('keydown',kf)}}}});
G.push({id:'hearts',name:'Heart Catch',fa:'گرفتن قلب',make(el,net,seed,again){let sc=0,t=30,iv,sp;el.innerHTML='<div class="gst"></div><div class="gm hc"></div>';const st=el.querySelector('.gst'),a=el.querySelector('.gm');
 const up=()=>st.innerHTML='⏱ <b>'+K.fa(t)+'</b> &nbsp;·&nbsp; امتیاز <b>'+K.fa(sc)+'</b>';up();
 const spawn=()=>{const bad=Math.random()<.2;const x=h('div','hh',bad?'💔':Math.random()<.12?'💛':'❤️');x.style.cssText='left:'+Math.random()*270+'px;top:'+Math.random()*340+'px';const gold=x.textContent==='💛';x.onpointerdown=()=>{sc+=bad?-2:gold?3:1;x.classList.add('gone');setTimeout(()=>x.remove(),150);up()};a.appendChild(x);setTimeout(()=>x.remove(),900)};
 sp=setInterval(spawn,420);iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);clearInterval(sp);a.innerHTML='';finish('hearts',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}},1000);return{destroy(){clearInterval(iv);clearInterval(sp)}}}});
const SEN=['دلم برات تنگ شده فرفری','امشب فیلم میبینیم','قربونت برم خانوم معلم','تو خونه‌ی منی','شب بخیر ستاره‌ی من','فردا میام پیشت','دوستت دارم تا ماه و برگشت'];
G.push({id:'type',name:'Typing Race',fa:'مسابقه‌ی تایپ',make(el,net,seed,again){let t=45,sc=0,s='',iv;el.innerHTML='<div class="gst"></div><div class="tq2"></div><input class="gin" autocomplete="off">';const st=el.querySelector('.gst'),q=el.querySelector('.tq2'),i=el.querySelector('input');
 const nx=()=>{s=SEN[Math.floor(Math.random()*SEN.length)];q.textContent=s;i.value=''};nx();const up=()=>st.innerHTML='⏱ <b>'+K.fa(t)+'</b> &nbsp;·&nbsp; حرف: <b>'+K.fa(sc)+'</b>';up();
 i.oninput=()=>{q.classList.toggle('bad',!s.startsWith(i.value));if(i.value.trim()===s){sc+=s.length;nx();up()}};i.focus();
 iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);i.disabled=true;finish('type',sc,el);const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:8px auto';b.onclick=again;el.appendChild(b)}},1000);return{destroy(){clearInterval(iv)}}}});
/* ===== launcher / shell ===== */
function launch(g){let iv=null,inst=null,mc=null;
 K.panel(g.fa||g.name,api=>{
  const col=g.col||COL[g.id]||['#3a6fe8','#2b49b8'];const idx=K.role==='boy'?0:1;const T=tally[g.id]=tally[g.id]||[0,0];
  const shell=h('div','gshell');shell.style.cssText='--g1:'+col[0]+';--g2:'+col[1];api.el.appendChild(shell);
  const hd=h('div','ghead',(g.emoji?'<span class="emj">'+g.emoji+'</span>':'<img src="assets/ic_'+(ICN[g.id]||g.id)+'.webp" alt="">')+'<div><b>'+(g.fa||g.name)+'</b><span>'+(g.two?'دو نفره':'تک‌نفره')+'</span></div>');shell.appendChild(hd);
  let sb=null;if(g.two){sb=h('div','gscore');shell.appendChild(sb)}
  const drawScore=()=>{if(!sb)return;sb.innerHTML='';[0,1].forEach(i=>{const p=h('div','gp'+(i===idx?' me':''));const av=K.avatar(i===0?'boy':'girl');p.append(av,h('b',null,nameOf(i)),h('em',null,K.fa(T[i])));sb.appendChild(p);if(i===0)sb.appendChild(h('div','vs','VS'))})};drawScore();
  const box=h('div','gbody');shell.appendChild(box);const cw=h('div','gchat');shell.appendChild(cw);
  const net={idx,name:nameOf,send:(t,d)=>K.bc('g',{g:g.id,t,d}),point(i){if(i>=0)T[i]++;drawScore()},
   end(w,delay){setTimeout(()=>{if(w>=0)T[w]++;drawScore();K.emit('gameend',{w,idx});if(TOUR&&!TOUR.done&&TOUR.list[TOUR.i]===g.id&&!(TOUR.fin&&TOUR.fin[TOUR.i])){tourEnd(w,box);return}const b=h('div','gbanner '+(w<0?'dr':w===idx?'wn':'ls'),(w<0?'🤝 مساوی شد':'🎉 '+nameOf(w)+' برد')+'');const bt=h('button','btn','بازی دوباره');bt.onclick=again;b.appendChild(bt);box.appendChild(b);if(w>=0)confetti(box)},delay||0)}};
  const start=sd=>{inst&&inst.destroy&&inst.destroy();box.innerHTML='';inst=g.make(box,net,sd,again)};
  const restart=()=>{const sd=Math.floor(Math.random()*1e9);net.send('init',{seed:sd});start(sd)};
  const again=()=>{if(!g.two)start(Date.now());else if(idx===0)restart();else net.send('again')};
  cur={id:g.id,api,recv:(t,d)=>{if(t==='best'){try{localStorage.setItem('pb_'+g.id,d)}catch(e){}}else if(t==='hello'&&idx===0)restart();else if(t==='init')start(d.seed);else if(t==='again'&&idx===0)restart();else inst&&inst.recv&&inst.recv(t,d)}};
  if(K.miniChat)mc=K.miniChat(cw);
  if(!g.two)start(Date.now());else{box.innerHTML='<div class="lock">منتظر '+K.name+'…<br><span class="sub">'+K.name+' هم باید همین بازی رو باز کنه</span></div>';if(idx===1){net.send('hello');iv=setInterval(()=>{if(!inst)net.send('hello')},1500)}}
 },{onclose:()=>{cur=null;clearInterval(iv);inst&&inst.destroy&&inst.destroy();mc&&mc.destroy()}})}
K.idx=K.role==='boy'?0:1;
/* ===== tournament ===== */
let TOUR=null;
const PR=['{L} باید یه ویس ۳۰ ثانیه‌ای آواز بخونه 🎤','{L} باید یه ویدیو مسیج بفرسته و ده بار بگه «{W} قهرمانه»','{W} امشب فیلم رو انتخاب می‌کنه 🎬','{L} باید یه نامه‌ی عاشقانه بنویسه 💌 (از بخش نامه‌ها)','{L} باید سه تا از چیزایی که توی {W} دوست داره رو بگه','{W} یه آرزوی کوچیک می‌کنه و {L} باید انجامش بده 🧞','{L} باید یه عکس خنده‌دار از خودش بفرسته 🤪','{L} باید یه شعر ۴ خطی برای {W} بسازه ✍️','{W} یه اسم بامزه برای {L} انتخاب می‌کنه و تا فردا باید با همون صداش کنه','{L} باید یه آهنگ انتخاب کنه و بگه چرا یاد {W} می‌افته 🎧','{W} یه «قول» می‌گیره: {L} یه کار خوب براش انجام بده ✨','{L} باید بدون خنده بگه «من بازنده‌ام و {W} بهترینه»','{L} باید یه استیکر قشنگ برای {W} بفرسته و بگه چرا','{W} یه سؤال دلخواه می‌پرسه و {L} باید کاملاً صادق جواب بده 💭','🎟 کوپن یه بغل خیلی طولانی از {L} برای {W} (قابل دریافت در دیدار بعدی)','{L} باید ۵ تا ویژگی خوب {W} رو توی یه ویس بگه','{W} یه جمله می‌گه و {L} باید همون رو با صدای کارتونی بگه 🐭','{L} باید فردا صبح اولین نفری باشه که «صبح بخیر» می‌گه ☀️'];
const TP=['هر دو یه سلفی با لبخند بفرستید 🤳','هر دو یه آهنگ بفرستید که یاد هم می‌افتید 🎵','هر دو یه چیز خوب از امروز بگید 🌟','مساوی شدید! هر دو برنده‌این: یه «دوستت دارم» بلند بگید 💗'];
const QUICK=['ttt','c4','mem','rps','dots','ship','gomoku','tug','math','know'];
const champ=()=>TOUR.wins[0]>TOUR.wins[1]?0:TOUR.wins[1]>TOUR.wins[0]?1:-1;
const prizeText=()=>{const R=rng(TOUR.seed+7),c=champ();if(c<0)return TP[Math.floor(R()*TP.length)];return PR[Math.floor(R()*PR.length)].replace(/\{W\}/g,nameOf(c)).replace(/\{L\}/g,nameOf(1-c))};
function startTour(){const seed=Math.floor(Math.random()*1e9);const ids=QUICK.filter(i=>G.some(g=>g.id===i));const list=shuf(ids.slice(),rng(seed)).slice(0,3);TOUR={list,i:0,wins:[0,0],seed,fin:{}};K.bc('g',{g:'*',t:'tour',d:TOUR});tourBegin()}
function tourBegin(){K.toast('🏆 مسابقه شروع شد! '+K.fa(TOUR.list.length)+' بازی');const a=cur&&cur.api;a&&a.close();setTimeout(()=>{const g=G.find(x=>x.id===TOUR.list[0]);g&&launch(g)},450)}
function tourAdvance(i){if(!TOUR||TOUR.done||TOUR.i!==i)return;TOUR.i++;const a=cur&&cur.api;a&&a.close();setTimeout(()=>{const g=G.find(x=>x.id===TOUR.list[TOUR.i]);g&&launch(g)},450)}
function tourEnd(w,box){TOUR.fin[TOUR.i]=1;if(w>=0)TOUR.wins[w]++;const last=TOUR.i>=TOUR.list.length-1;
 const b=h('div','gbanner '+(w<0?'dr':'wn'),(w<0?'🤝 این بازی مساوی شد':'🎉 '+nameOf(w)+' این بازی رو برد')+'<br><small>مسابقه: '+nameOf(0)+' '+K.fa(TOUR.wins[0])+' — '+K.fa(TOUR.wins[1])+' '+nameOf(1)+'</small>');
 const bt=h('button','btn',last?'🏆 نتیجه‌ی نهایی':'▶ بازی بعدی ('+K.fa(TOUR.i+2)+' از '+K.fa(TOUR.list.length)+')');const i0=TOUR.i;
 bt.onclick=()=>{if(last)tourFinal();else{K.bc('g',{g:'*',t:'tnext',d:{i:i0}});tourAdvance(i0)}};b.appendChild(bt);box.appendChild(b);if(w>=0)confetti(box);
 if(last){const c=champ();if(c===K.idx||(c<0&&K.idx===0)){const t=prizeText();sbm().from('messages').insert({kind:'text',body:'🏆 '+(c<0?'مسابقه مساوی شد':nameOf(c)+' قهرمان مسابقه شد')+' ('+TOUR.wins[0]+'—'+TOUR.wins[1]+')\n🎁 جایزه: '+t}).then(()=>{});if(c>=0)bump(c)}}}
const sbm=()=>K.sb;
async function bump(c){try{const{data}=await K.sb.from('home').select('v').eq('k','trophies').limit(1);const v=Object.assign({boy:0,girl:0},data&&data[0]&&data[0].v);const k=c===0?'boy':'girl';v[k]++;await K.sb.from('home').upsert({k:'trophies',v,at:new Date().toISOString()},{onConflict:'k'})}catch(e){}}
function tourFinal(){const c=champ(),t=prizeText();const o=h('div','gfo'),cd=h('div','gfc');cd.innerHTML='<div class="gfe">🏆</div><b>'+(c<0?'مسابقه مساوی شد!':nameOf(c)+' قهرمان شد!')+'</b><p>'+K.fa(TOUR.wins[0])+' — '+K.fa(TOUR.wins[1])+'<br><small>'+nameOf(0)+' · '+nameOf(1)+'</small></p><div class="prz">🎁 جایزه<br><b>'+t+'</b></div>';const x=h('button','gfs','عالیه 💗');x.style.cssText='width:100%;height:46px;border:0;border-radius:23px;font:inherit;font-weight:600;cursor:pointer;margin-top:14px';cd.appendChild(x);o.appendChild(cd);document.body.appendChild(o);confetti(cd);
 x.onclick=()=>{o.remove();TOUR.done=true;const a=cur&&cur.api;a&&a.close()}}
K.on('g',p=>{if(p.t==='tour'){TOUR=p.d;tourBegin();return}if(p.t==='tnext'){tourAdvance(p.d.i);return}if(cur&&p.g===cur.id)cur.recv(p.t,p.d);else if(p.t==='hello'||p.t==='init'){const g=G.find(x=>x.id===p.g);if(g&&!cur)K.toast('🎮 '+K.name+' می‌خواد «'+g.name+'» بازی کنه')}});
/* ===== Dots & Boxes ===== */
G.push({id:'dots',name:'Dots & Boxes',fa:'نقطه و جعبه',two:1,make(el,net,seed){const R=rng(seed);const N=4,P=['#e8503a','#3a8fe8'];let turn=R()<.5?0:1,over=false,sc=[0,0];
 const H=Array.from({length:N+1},()=>Array(N).fill(null)),V=Array.from({length:N},()=>Array(N+1).fill(null)),B=Array.from({length:N},()=>Array(N).fill(null));
 el.innerHTML='<div class="gst"></div><div class="dbw"></div>';const st=el.querySelector('.gst'),wr=el.querySelector('.dbw');
 const NS='http://www.w3.org/2000/svg',S=60,O=30;const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 300 300');wr.appendChild(sv);
 const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);sv.appendChild(e);return e};
 const bx=[];for(let r=0;r<N;r++){bx[r]=[];for(let c=0;c<N;c++)bx[r][c]=mk('rect',{x:O+c*S+4,y:O+r*S+4,width:S-8,height:S-8,rx:8,fill:'transparent'})}
 const ln={};const line=(k,x1,y1,x2,y2,f)=>{const v=mk('line',{x1,y1,x2,y2,stroke:'#ffffff22','stroke-width':8,'stroke-linecap':'round'});const hit=mk('line',{x1,y1,x2,y2,stroke:'transparent','stroke-width':30,'stroke-linecap':'round'});hit.style.cursor='pointer';hit.onclick=()=>{if(!over&&turn===net.idx&&!ln[k].d){net.send('m',{k});mv(k)}};ln[k]={v,d:false}};
 for(let r=0;r<=N;r++)for(let c=0;c<N;c++)line('h'+r+'_'+c,O+c*S,O+r*S,O+(c+1)*S,O+r*S);
 for(let r=0;r<N;r++)for(let c=0;c<=N;c++)line('v'+r+'_'+c,O+c*S,O+r*S,O+c*S,O+(r+1)*S);
 for(let r=0;r<=N;r++)for(let c=0;c<=N;c++)mk('circle',{cx:O+c*S,cy:O+r*S,r:6,fill:'#f4e9d3'});
 const info=()=>{st.innerHTML='<b style="color:'+P[net.idx]+'">'+sc[net.idx]+'</b> : <b style="color:'+P[1-net.idx]+'">'+sc[1-net.idx]+'</b> &nbsp; '+(over?'':turn===net.idx?'نوبت توئه':'نوبت '+nameOf(turn))};
 const full=(r,c)=>H[r][c]!=null&&H[r+1][c]!=null&&V[r][c]!=null&&V[r][c+1]!=null;
 function mv(k){const t=k[0],[r,c]=k.slice(1).split('_').map(Number);(t==='h'?H:V)[r][c]=turn;ln[k].d=true;ln[k].v.setAttribute('stroke',P[turn]);ln[k].v.setAttribute('stroke-width',10);let got=0;
  const chk=(rr,cc)=>{if(rr>=0&&rr<N&&cc>=0&&cc<N&&B[rr][cc]==null&&full(rr,cc)){B[rr][cc]=turn;sc[turn]++;got++;bx[rr][cc].setAttribute('fill',P[turn]+'66')}};
  if(t==='h'){chk(r-1,c);chk(r,c)}else{chk(r,c-1);chk(r,c)}
  if(sc[0]+sc[1]===N*N){over=true;info();net.end(sc[0]>sc[1]?0:sc[1]>sc[0]?1:-1,400)}else{if(!got)turn=1-turn;info()}}
 info();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx&&ln[d.k]&&!ln[d.k].d)mv(d.k)}}}});
/* ===== Battleship ===== */
G.push({id:'ship',name:'Battleship',fa:'نبرد دریایی',two:1,make(el,net,seed){const R=rng(seed+net.idx*7919+Date.now()%1000);const N=7,FL=[4,3,3,2,2];let mine,ships,rdy=[false,false],turn=0,over=false,shots=Array(N*N).fill(0),eshots=Array(N*N).fill(0),sunkE=0;
 const place=()=>{const occ=new Set();const sh=[];for(const L of FL){for(let tr=0;tr<500;tr++){const hz=R()<.5,r=Math.floor(R()*(hz?N:N-L+1)),c=Math.floor(R()*(hz?N-L+1:N));const cs=Array.from({length:L},(_,i)=>hz?r*N+c+i:(r+i)*N+c);if(cs.some(x=>occ.has(x)))continue;cs.forEach(x=>occ.add(x));sh.push(cs);break}}ships=sh;mine=Array(N*N).fill(0);sh.forEach((cs,i)=>cs.forEach(x=>mine[x]=i+1))};
 place();
 el.innerHTML='<div class="gst"></div><div class="sbl">دشمن</div><div class="sbd en"></div><div class="sbl">ناوگان تو</div><div class="sbd my"></div><div class="sact"></div>';
 const st=el.querySelector('.gst'),eb=el.querySelector('.en'),mb=el.querySelector('.my'),ac=el.querySelector('.sact');
 const ec=[],mc=[];for(let i=0;i<N*N;i++){const a=h('i');a.onclick=()=>fire(i);eb.appendChild(a);ec.push(a);mc.push(mb.appendChild(h('i')))}
 const dm=()=>mc.forEach((c,i)=>{c.className=(mine[i]?'sh ':'')+(eshots[i]===1?'ms':eshots[i]===2?'ht':'')});
 const de=()=>ec.forEach((c,i)=>{c.className=shots[i]===1?'ms':shots[i]===2?'ht':shots[i]===3?'sk':''});
 const info=()=>{if(over)return;st.textContent=!rdy[net.idx]?'ناوگانت رو بچین و آماده شو':!rdy[1-net.idx]?'منتظر '+K.name+'…':turn===net.idx?'نوبت توئه — یه خونه‌ی دشمن رو بزن':'نوبت '+nameOf(turn)};
 const btns=()=>{ac.innerHTML='';if(!rdy[net.idx]){const a=h('button','btn g','🔀 دوباره بچین');a.onclick=()=>{place();dm()};const b=h('button','btn','✔ آماده‌ام');b.onclick=()=>{rdy[net.idx]=true;net.send('rdy');btns();info();go()};ac.append(a,b)}};
 const go=()=>{if(rdy[0]&&rdy[1]&&!over){turn=0;info()}};
 function fire(i){if(over||!rdy[0]||!rdy[1]||turn!==net.idx||shots[i])return;shots[i]=-1;net.send('f',{i})}
 function recvFire(i){const hit=mine[i]>0;eshots[i]=hit?2:1;let sunk=null;if(hit){const sh=ships[mine[i]-1];if(sh.every(x=>eshots[x]===2))sunk=sh}const all=ships.every(sh=>sh.every(x=>eshots[x]===2));net.send('r',{i,hit,sunk,all});dm();
  if(all){over=true;st.textContent='💥 ناوگانت غرق شد';net.end(1-net.idx,400)}else if(!hit){turn=net.idx;info()}}
 function recvRes(d){shots[d.i]=d.hit?2:1;if(d.sunk)d.sunk.forEach(x=>shots[x]=3);de();if(d.all){over=true;st.textContent='🎯 همه‌ی کشتی‌ها رو زدی';net.end(net.idx,400)}else if(!d.hit){turn=1-net.idx;info()}else info()}
 dm();de();btns();info();
 return{recv(t,d){if(t==='rdy'){rdy[1-net.idx]=true;info();go()}else if(t==='f')recvFire(d.i);else if(t==='r')recvRes(d)}}}});
/* ===== Draw & Guess ===== */
const WB=[["گربه","حیوان"],["سگ","حیوان"],["اسب","حیوان"],["شیر","حیوان"],["فیل","حیوان"],["زرافه","حیوان"],["میمون","حیوان"],["خرس","حیوان"],["گرگ","حیوان"],["روباه","حیوان"],["خرگوش","حیوان"],["موش","حیوان"],["گاو","حیوان"],["گوسفند","حیوان"],["بز","حیوان"],["الاغ","حیوان"],["شتر","حیوان"],["مرغ","حیوان"],["خروس","حیوان"],["اردک","حیوان"],["غاز","حیوان"],["کبوتر","حیوان"],["عقاب","حیوان"],["جغد","حیوان"],["طوطی","حیوان"],["طاووس","حیوان"],["پنگوئن","حیوان"],["مرغ دریایی","حیوان"],["دلفین","حیوان"],["نهنگ","حیوان"],["کوسه","حیوان"],["ماهی","حیوان"],["اختاپوس","حیوان"],["خرچنگ","حیوان"],["لاک‌پشت","حیوان"],["مار","حیوان"],["مارمولک","حیوان"],["تمساح","حیوان"],["قورباغه","حیوان"],["پروانه","حیوان"],["زنبور","حیوان"],["مورچه","حیوان"],["عنکبوت","حیوان"],["کفشدوزک","حیوان"],["مگس","حیوان"],["پشه","حیوان"],["حلزون","حیوان"],["کرم","حیوان"],["خفاش","حیوان"],["سنجاب","حیوان"],["کانگورو","حیوان"],["پاندا","حیوان"],["گوزن","حیوان"],["پلنگ","حیوان"],["ببر","حیوان"],["کفتار","حیوان"],["بوقلمون","حیوان"],["گاومیش","حیوان"],["کوالا","حیوان"],["اسب آبی","حیوان"],["کرگدن","حیوان"],["بلبل","حیوان"],["قو","حیوان"],["شترمرغ","حیوان"],["ملخ","حیوان"],["عقرب","حیوان"],["چلپاسه","حیوان"],["پیتزا","غذا و خوراکی"],["همبرگر","غذا و خوراکی"],["سیب‌زمینی","غذا و خوراکی"],["کباب","غذا و خوراکی"],["قورمه‌سبزی","غذا و خوراکی"],["قیمه","غذا و خوراکی"],["آش","غذا و خوراکی"],["فلافل","غذا و خوراکی"],["سوسیس","غذا و خوراکی"],["تخم‌مرغ","غذا و خوراکی"],["نان","غذا و خوراکی"],["پنیر","غذا و خوراکی"],["کره","غذا و خوراکی"],["عسل","غذا و خوراکی"],["شیرینی","غذا و خوراکی"],["کیک","غذا و خوراکی"],["بستنی","غذا و خوراکی"],["شکلات","غذا و خوراکی"],["آدامس","غذا و خوراکی"],["چیپس","غذا و خوراکی"],["پفک","غذا و خوراکی"],["ساندویچ","غذا و خوراکی"],["ماکارونی","غذا و خوراکی"],["برنج","غذا و خوراکی"],["سوپ","غذا و خوراکی"],["سالاد","غذا و خوراکی"],["حلوا","غذا و خوراکی"],["زولبیا","غذا و خوراکی"],["باقلوا","غذا و خوراکی"],["گز","غذا و خوراکی"],["سمنو","غذا و خوراکی"],["چای","غذا و خوراکی"],["قهوه","غذا و خوراکی"],["آبمیوه","غذا و خوراکی"],["نوشابه","غذا و خوراکی"],["دوغ","غذا و خوراکی"],["موز","غذا و خوراکی"],["سیب","غذا و خوراکی"],["پرتقال","غذا و خوراکی"],["هندوانه","غذا و خوراکی"],["انگور","غذا و خوراکی"],["توت‌فرنگی","غذا و خوراکی"],["گیلاس","غذا و خوراکی"],["آناناس","غذا و خوراکی"],["هلو","غذا و خوراکی"],["انار","غذا و خوراکی"],["خیار","غذا و خوراکی"],["هویج","غذا و خوراکی"],["گوجه","غذا و خوراکی"],["ذرت","غذا و خوراکی"],["قارچ","غذا و خوراکی"],["فلفل","غذا و خوراکی"],["لیمو","غذا و خوراکی"],["کدو","غذا و خوراکی"],["بادمجان","غذا و خوراکی"],["پیاز","غذا و خوراکی"],["سیر","غذا و خوراکی"],["نارگیل","غذا و خوراکی"],["خرما","غذا و خوراکی"],["کلوچه","غذا و خوراکی"],["نان سنگک","غذا و خوراکی"],["چلوکباب","غذا و خوراکی"],["فسنجان","غذا و خوراکی"],["کاچی","غذا و خوراکی"],["لواشک","غذا و خوراکی"],["ساعت","وسیله"],["عینک","وسیله"],["چتر","وسیله"],["کلید","وسیله"],["قفل","وسیله"],["تلفن","وسیله"],["گوشی","وسیله"],["لپ‌تاپ","وسیله"],["تلویزیون","وسیله"],["یخچال","وسیله"],["اتو","وسیله"],["جارو","وسیله"],["مداد","وسیله"],["خودکار","وسیله"],["قیچی","وسیله"],["چسب","وسیله"],["کتاب","وسیله"],["دفتر","وسیله"],["کیف","وسیله"],["کفش","وسیله"],["کلاه","وسیله"],["دستکش","وسیله"],["شال","وسیله"],["جوراب","وسیله"],["پیراهن","وسیله"],["شلوار","وسیله"],["کراوات","وسیله"],["انگشتر","وسیله"],["گردنبند","وسیله"],["آینه","وسیله"],["شانه","وسیله"],["مسواک","وسیله"],["صابون","وسیله"],["حوله","وسیله"],["بالش","وسیله"],["تخت","وسیله"],["صندلی","وسیله"],["میز","وسیله"],["مبل","وسیله"],["لامپ","وسیله"],["شمع","وسیله"],["چراغ‌قوه","وسیله"],["باتری","وسیله"],["دوربین","وسیله"],["میکروفون","وسیله"],["هدفون","وسیله"],["ترازو","وسیله"],["چکش","وسیله"],["اره","وسیله"],["نردبان","وسیله"],["سطل","وسیله"],["قابلمه","وسیله"],["قاشق","وسیله"],["چنگال","وسیله"],["چاقو","وسیله"],["لیوان","وسیله"],["قوری","وسیله"],["سماور","وسیله"],["فنجان","وسیله"],["بشقاب","وسیله"],["سوزن","وسیله"],["توپ","وسیله"],["عروسک","وسیله"],["بادکنک","وسیله"],["گیتار","وسیله"],["پیانو","وسیله"],["طبل","وسیله"],["ویولن","وسیله"],["کولر","وسیله"],["بخاری","وسیله"],["فرش","وسیله"],["پرده","وسیله"],["پنکه","وسیله"],["ماشین لباسشویی","وسیله"],["چراغ راهنما","وسیله"],["کلاه ایمنی","وسیله"],["ماسک","وسیله"],["کوله‌پشتی","وسیله"],["چمدان","وسیله"],["تلسکوپ","وسیله"],["ذره‌بین","وسیله"],["قطب‌نما","وسیله"],["نقشه","وسیله"],["گنج","وسیله"],["خورشید","طبیعت و مکان"],["ماه","طبیعت و مکان"],["ستاره","طبیعت و مکان"],["ابر","طبیعت و مکان"],["باران","طبیعت و مکان"],["برف","طبیعت و مکان"],["رعد و برق","طبیعت و مکان"],["رنگین‌کمان","طبیعت و مکان"],["باد","طبیعت و مکان"],["آتش","طبیعت و مکان"],["کوه","طبیعت و مکان"],["رودخانه","طبیعت و مکان"],["دریا","طبیعت و مکان"],["ساحل","طبیعت و مکان"],["جزیره","طبیعت و مکان"],["جنگل","طبیعت و مکان"],["بیابان","طبیعت و مکان"],["غار","طبیعت و مکان"],["آتشفشان","طبیعت و مکان"],["آبشار","طبیعت و مکان"],["گل","طبیعت و مکان"],["درخت","طبیعت و مکان"],["کاکتوس","طبیعت و مکان"],["نخل","طبیعت و مکان"],["چمن","طبیعت و مکان"],["سنگ","طبیعت و مکان"],["صدف","طبیعت و مکان"],["خانه","طبیعت و مکان"],["قلعه","طبیعت و مکان"],["پل","طبیعت و مکان"],["برج","طبیعت و مکان"],["مسجد","طبیعت و مکان"],["مدرسه","طبیعت و مکان"],["بیمارستان","طبیعت و مکان"],["فرودگاه","طبیعت و مکان"],["ایستگاه","طبیعت و مکان"],["بازار","طبیعت و مکان"],["پارک","طبیعت و مکان"],["استخر","طبیعت و مکان"],["سینما","طبیعت و مکان"],["کافه","طبیعت و مکان"],["هتل","طبیعت و مکان"],["چادر","طبیعت و مکان"],["کلبه","طبیعت و مکان"],["فانوس دریایی","طبیعت و مکان"],["برج میلاد","طبیعت و مکان"],["تخت جمشید","طبیعت و مکان"],["آسمان‌خراش","طبیعت و مکان"],["چرخ و فلک","طبیعت و مکان"],["خیابان","طبیعت و مکان"],["تونل","طبیعت و مکان"],["کویر","طبیعت و مکان"],["دریاچه","طبیعت و مکان"],["زمین‌لرزه","طبیعت و مکان"],["گردباد","طبیعت و مکان"],["شهاب","طبیعت و مکان"],["سیاره","طبیعت و مکان"],["زحل","طبیعت و مکان"],["ماه‌گرفتگی","طبیعت و مکان"],["شب‌تاب","طبیعت و مکان"],["شبنم","طبیعت و مکان"],["یخچال طبیعی","طبیعت و مکان"],["ماشین","وسیله نقلیه"],["اتوبوس","وسیله نقلیه"],["قطار","وسیله نقلیه"],["هواپیما","وسیله نقلیه"],["هلیکوپتر","وسیله نقلیه"],["قایق","وسیله نقلیه"],["کشتی","وسیله نقلیه"],["زیردریایی","وسیله نقلیه"],["موتور","وسیله نقلیه"],["دوچرخه","وسیله نقلیه"],["اسکوتر","وسیله نقلیه"],["تاکسی","وسیله نقلیه"],["آمبولانس","وسیله نقلیه"],["کامیون","وسیله نقلیه"],["بالن","وسیله نقلیه"],["موشک","وسیله نقلیه"],["فضاپیما","وسیله نقلیه"],["تراکتور","وسیله نقلیه"],["کالسکه","وسیله نقلیه"],["تله‌کابین","وسیله نقلیه"],["قایق بادی","وسیله نقلیه"],["لکوموتیو","وسیله نقلیه"],["خوابیدن","کار و حالت"],["دویدن","کار و حالت"],["رقصیدن","کار و حالت"],["خندیدن","کار و حالت"],["گریه کردن","کار و حالت"],["غذا خوردن","کار و حالت"],["آواز خوندن","کار و حالت"],["شناکردن","کار و حالت"],["دوچرخه‌سواری","کار و حالت"],["ماهی‌گیری","کار و حالت"],["آشپزی","کار و حالت"],["نقاشی","کار و حالت"],["عکس گرفتن","کار و حالت"],["بوسیدن","کار و حالت"],["بغل کردن","کار و حالت"],["دست دادن","کار و حالت"],["پرواز کردن","کار و حالت"],["پریدن","کار و حالت"],["بالارفتن","کار و حالت"],["سرفه کردن","کار و حالت"],["عطسه کردن","کار و حالت"],["خمیازه کشیدن","کار و حالت"],["مسواک زدن","کار و حالت"],["دوش گرفتن","کار و حالت"],["تلفن زدن","کار و حالت"],["رانندگی","کار و حالت"],["خرید کردن","کار و حالت"],["کتاب خوندن","کار و حالت"],["درس خوندن","کار و حالت"],["ورزش کردن","کار و حالت"],["یوگا","کار و حالت"],["اسکی","کار و حالت"],["اسکیت","کار و حالت"],["قدم زدن","کار و حالت"],["سلام کردن","کار و حالت"],["فکر کردن","کار و حالت"],["دعوا کردن","کار و حالت"],["چرت زدن","کار و حالت"],["قایم باشک","کار و حالت"],["طناب بازی","کار و حالت"],["کوهنوردی","کار و حالت"],["فوتبال","کار و حالت"],["بسکتبال","کار و حالت"],["والیبال","کار و حالت"],["تنیس","کار و حالت"],["شطرنج","کار و حالت"],["وزنه‌برداری","کار و حالت"],["تیراندازی","کار و حالت"],["غواصی","کار و حالت"],["دکتر","شغل و آدم‌ها"],["پرستار","شغل و آدم‌ها"],["معلم","شغل و آدم‌ها"],["پلیس","شغل و آدم‌ها"],["آتش‌نشان","شغل و آدم‌ها"],["خلبان","شغل و آدم‌ها"],["آشپز","شغل و آدم‌ها"],["نقاش","شغل و آدم‌ها"],["راننده","شغل و آدم‌ها"],["نانوا","شغل و آدم‌ها"],["کشاورز","شغل و آدم‌ها"],["دندان‌پزشک","شغل و آدم‌ها"],["مهندس","شغل و آدم‌ها"],["فضانورد","شغل و آدم‌ها"],["دزد دریایی","شغل و آدم‌ها"],["جادوگر","شغل و آدم‌ها"],["شاه","شغل و آدم‌ها"],["ملکه","شغل و آدم‌ها"],["دلقک","شغل و آدم‌ها"],["نگهبان","شغل و آدم‌ها"],["قصاب","شغل و آدم‌ها"],["سلمانی","شغل و آدم‌ها"],["خیاط","شغل و آدم‌ها"],["نظافتچی","شغل و آدم‌ها"],["ورزشکار","شغل و آدم‌ها"],["خواننده","شغل و آدم‌ها"],["بازیگر","شغل و آدم‌ها"],["عکاس","شغل و آدم‌ها"],["نویسنده","شغل و آدم‌ها"],["دانشمند","شغل و آدم‌ها"],["کارآگاه","شغل و آدم‌ها"],["نینجا","شغل و آدم‌ها"],["پری","شغل و آدم‌ها"],["غول","شغل و آدم‌ها"],["اسکلت","شغل و آدم‌ها"],["روح","شغل و آدم‌ها"],["مومیایی","شغل و آدم‌ها"],["خون‌آشام","شغل و آدم‌ها"],["ربات","شغل و آدم‌ها"],["فضایی","شغل و آدم‌ها"],["بابانوئل","شغل و آدم‌ها"],["عروس","شغل و آدم‌ها"],["داماد","شغل و آدم‌ها"],["نوزاد","شغل و آدم‌ها"],["هفت‌سین","ایرانی و فرهنگ"],["حاجی فیروز","ایرانی و فرهنگ"],["عیدی","ایرانی و فرهنگ"],["چهارشنبه‌سوری","ایرانی و فرهنگ"],["یلدا","ایرانی و فرهنگ"],["فال حافظ","ایرانی و فرهنگ"],["گلیم","ایرانی و فرهنگ"],["قالی","ایرانی و فرهنگ"],["تنور","ایرانی و فرهنگ"],["کوچه","ایرانی و فرهنگ"],["بادگیر","ایرانی و فرهنگ"],["قلیان","ایرانی و فرهنگ"],["سه‌تار","ایرانی و فرهنگ"],["دف","ایرانی و فرهنگ"],["تنبک","ایرانی و فرهنگ"],["پرچم","ایرانی و فرهنگ"],["کوروش","ایرانی و فرهنگ"],["شاهنامه","ایرانی و فرهنگ"],["سیمرغ","ایرانی و فرهنگ"],["رستم","ایرانی و فرهنگ"],["لیلی و مجنون","ایرانی و فرهنگ"],["تخته‌نرد","ایرانی و فرهنگ"],["گل‌محمدی","ایرانی و فرهنگ"],["زعفران","ایرانی و فرهنگ"],["پسته","ایرانی و فرهنگ"],["چایخانه","ایرانی و فرهنگ"],["حمام سنتی","ایرانی و فرهنگ"],["سقاخانه","ایرانی و فرهنگ"],["میدان نقش جهان","ایرانی و فرهنگ"],["زورخانه","ایرانی و فرهنگ"],["سیزده‌بدر","ایرانی و فرهنگ"],["مسجد شیخ لطف الله","ایرانی و فرهنگ"],["ارگ‌بم","ایرانی و فرهنگ"],["دماوند","ایرانی و فرهنگ"],["کیش","ایرانی و فرهنگ"],["عشق","عشق و مفهوم"],["دلتنگی","عشق و مفهوم"],["تولد","عشق و مفهوم"],["عروسی","عشق و مفهوم"],["حلقه","عشق و مفهوم"],["گل رز","عشق و مفهوم"],["هدیه","عشق و مفهوم"],["نامه","عشق و مفهوم"],["قلب شکسته","عشق و مفهوم"],["آغوش","عشق و مفهوم"],["رویا","عشق و مفهوم"],["کابوس","عشق و مفهوم"],["شانس","عشق و مفهوم"],["جادو","عشق و مفهوم"],["دوستی","عشق و مفهوم"],["خنده","عشق و مفهوم"],["اشک","عشق و مفهوم"],["اینترنت","عشق و مفهوم"],["وای‌فای","عشق و مفهوم"],["شارژ","عشق و مفهوم"],["باتری خالی","عشق و مفهوم"],["پیام","عشق و مفهوم"],["ایموجی","عشق و مفهوم"],["شب بخیر","عشق و مفهوم"],["صبح بخیر","عشق و مفهوم"],["سفر","عشق و مفهوم"],["ماجراجویی","عشق و مفهوم"],["گنج پنهان","عشق و مفهوم"],["مسافرت","عشق و مفهوم"],["سورپرایز","عشق و مفهوم"],["کیک تولد","عشق و مفهوم"],["شمع تولد","عشق و مفهوم"],["چتر نجات","عشق و مفهوم"],["ساعت شنی","عشق و مفهوم"],["آینه جادو","عشق و مفهوم"]];const WORDS=WB.map(x=>x[0]),WCAT={};WB.forEach(x=>WCAT[x[0]]=x[1]);
G.push({id:'draw',name:'Draw & Guess',fa:'نقاشی و حدس',two:1,make(el,net,seed,again){const R=rng(seed);const order=shuf(WORDS.slice(),R).slice(0,8);const TOT=8,SEC=80;let round=0,sc=[0,0],tl=SEC,iv=null,col='#222',wd=4,lock=false,over=false,strokes=[],cur=null;
 el.innerHTML='<div class="gst"></div><div class="dgw"></div><div class="dgt"></div><canvas class="dgc" width="600" height="600"></canvas><div class="dgtools"></div><div class="dglog"></div><div class="dgin"></div>';
 const st=el.querySelector('.gst'),wdl=el.querySelector('.dgw'),tm=el.querySelector('.dgt'),cv=el.querySelector('canvas'),tools=el.querySelector('.dgtools'),lg=el.querySelector('.dglog'),inp=el.querySelector('.dgin'),cx=cv.getContext('2d');
 const drawer=()=>round%2,isD=()=>drawer()===net.idx;const word=()=>order[round];
 const clr=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,600,600)};
 const seg=(a,b,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w*2;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(a[0]*600,a[1]*600);cx.lineTo(b[0]*600,b[1]*600);cx.stroke();if(a[0]===b[0]&&a[1]===b[1]){cx.fillStyle=c;cx.beginPath();cx.arc(a[0]*600,a[1]*600,w,0,7);cx.fill()}};
 let last=null,buf=[],bt=0;const pos=e=>{const r=cv.getBoundingClientRect();return[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]};
 const redraw=()=>{clr();strokes.forEach(s=>{for(let i=0;i<s.p.length;i+=2)seg(s.p[i],s.p[i+1],s.c,s.w)})};const flush=()=>{if(buf.length&&cur){net.send('s',{p:buf,c:cur.c,w:cur.w,id:cur.id});buf=[]}};
 cv.onpointerdown=e=>{if(!isD()||lock||over)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}last=pos(e);cur={id:Date.now()+''+Math.random().toString(36).slice(2,5),c:col,w:wd,p:[]};strokes.push(cur);seg(last,last,col,wd);buf.push(last,last);cur.p.push(last,last);bt=Date.now()};
 cv.onpointermove=e=>{if(!last)return;e.preventDefault();const p=pos(e);seg(last,p,col,wd);buf.push(last,p);cur.p.push(last,p);last=p;if(Date.now()-bt>80){flush();bt=Date.now()}};
 const up=()=>{if(last){last=null;flush()}};cv.onpointerup=up;cv.onpointercancel=up;cv.style.touchAction='none';
 const pal=h('div','dgpal');tools.appendChild(pal);const mark=()=>{[...pal.children].forEach(b=>b.classList.toggle('on',b.dataset.c===col))};
 ['#222','#e8503a','#ff8a3d','#f6c343','#2fa84f','#3a8fe8','#8d45f6','#ff7eb8','#8a5a3a','#9aa0a6'].forEach(c=>{const b=h('button','dgc2');b.style.background=c;b.dataset.c=c;b.onclick=()=>{col=c;mark()};pal.appendChild(b)});mark();
 const row2=h('div','dgrow');tools.appendChild(row2);
 const er=h('button','btn g','🧽');er.onclick=()=>{col='#fff';mark()};const SZ=[3,7,14];const w1=h('button','btn g','●');const szl=()=>{w1.innerHTML='<span style="display:inline-block;border-radius:50%;background:currentColor;width:'+(wd+4)+'px;height:'+(wd+4)+'px"></span>'};szl();w1.onclick=()=>{wd=SZ[(SZ.indexOf(wd)+1)%3];szl()};wd=SZ[0];szl();
 const un=h('button','btn g','↩');un.onclick=()=>{if(isD()&&strokes.length){const s0=strokes.pop();redraw();net.send('u',{id:s0.id})}};
 const cl=h('button','btn g','🗑');cl.onclick=()=>{if(isD()){strokes=[];clr();net.send('c')}};const sk=h('button','btn g','⏭ رد');sk.onclick=()=>{if(isD()&&!lock)finish(-1)};row2.append(un,er,w1,cl,sk);
 const say=(t,c)=>{const d=h('div',c||'',t);lg.appendChild(d);lg.scrollTop=lg.scrollHeight};
 const gi=h('input');gi.placeholder='حدستو بنویس…';gi.style.cssText='flex:1;min-width:0;padding:10px;border-radius:12px;border:1px solid #fff3;background:#10162c;color:#f4e9d3;font:inherit;font-size:16px';const gb=h('button','btn','➤');inp.append(gi,gb);
 const norm=s=>s.replace(/[\u200c\s]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک');
 const guess=()=>{const t=gi.value.trim();if(!t||isD()||lock||over)return;gi.value='';net.send('g',{t});say(K.myName+': '+t,'me')};gb.onclick=guess;gi.onkeydown=e=>{if(e.key==='Enter')guess()};
 const hint=()=>{const w=[...word()].filter(c=>c!=='\u200c');const n=w.filter(c=>c!==' ').length;const show=new Set();if(tl<=SEC*.6)show.add(0);if(tl<=SEC*.3)show.add(Math.floor(w.length/2));return w.map((ch,i)=>ch===' '?'&nbsp;&nbsp;':show.has(i)?ch:'＿').join(' ')+' <small>('+K.fa(n)+' حرف)</small>'};const info=()=>{st.innerHTML='<b>'+sc[net.idx]+'</b> : <b>'+sc[1-net.idx]+'</b> <small>(دور '+K.fa(Math.min(round+1,TOT))+' از '+K.fa(TOT)+')</small>';wdl.innerHTML=isD()?'نقاش تویی! بکش: <b>'+word()+'</b> <small>('+WCAT[word()]+')</small>':nameOf(drawer())+' داره می‌کشه — حدس بزن!<br><small>دسته: '+WCAT[word()]+'</small> <b class="dgh">'+hint()+'</b>';tools.style.display=isD()?'flex':'none';inp.style.display=isD()?'none':'flex'};
 const tick=()=>{tm.textContent='⏱ '+K.fa(Math.max(0,tl));if(!isD()&&!lock&&(tl===Math.floor(SEC*.6)||tl===Math.floor(SEC*.3)))info();if(tl<=0){clearInterval(iv);if(isD()&&!lock)finish(-1)}};
 function startRound(){lock=false;strokes=[];cur=null;clr();lg.innerHTML='';tl=SEC;clearInterval(iv);iv=setInterval(()=>{tl--;tick()},1000);tick();info()}
 function finish(w){if(lock)return;lock=true;clearInterval(iv);net.send('nx',{w,word:word()});apply(w,word())}
 function apply(w,wd0){lock=true;clearInterval(iv);if(w>=0)sc[w]++;say(w>=0?'✅ درست بود: «'+wd0+'»':'⏭ کلمه «'+wd0+'» بود','ok');info();setTimeout(()=>{round++;if(round>=TOT){over=true;info();net.end(sc[0]>sc[1]?0:sc[1]>sc[0]?1:-1,300)}else startRound()},2200)}
 startRound();
 return{destroy(){clearInterval(iv)},recv(t,d){if(t==='s'){let s0=strokes.find(x=>x.id===d.id);if(!s0){s0={id:d.id,c:d.c,w:d.w,p:[]};strokes.push(s0)}for(let i=0;i<d.p.length;i+=2){seg(d.p[i],d.p[i+1],d.c,d.w);s0.p.push(d.p[i],d.p[i+1])}}else if(t==='u'){strokes=strokes.filter(x=>x.id!==d.id);redraw()}else if(t==='c'){strokes=[];clr()}else if(t==='g'){say(K.name+': '+d.t);if(isD()&&!lock&&norm(d.t)===norm(word()))finish(1-net.idx)}else if(t==='nx')apply(d.w,d.word)}}}});
/* ===== Chess ===== */
G.push({id:'chess',name:'Chess',fa:'شطرنج',two:1,make(el,net,seed){
 const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};const isW=c=>c&&c===c.toUpperCase();
 let b=('rnbqkbnr'+'pppppppp'+' '.repeat(32)+'PPPPPPPP'+'RNBQKBNR').split('').map(x=>x===' '?'':x);let turn=0,cs={K:1,Q:1,k:1,q:1},ep=-1,over=false,sel=-1,dst=[],lm=[-1,-1];
 el.innerHTML='<div class="gst"></div><div class="chb"></div><div class="sact"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.chb'),ac=el.querySelector('.sact');
 const flip=net.idx===1;const cells=[];for(let v=0;v<64;v++){const i=flip?63-v:v;const c=h('div','cc '+(((i>>3)+(i&7))%2?'d':'l'));c.onclick=()=>tap(i);bd.appendChild(c);cells[i]=c}
 const KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KG=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 const ok=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
 function att(B,sq,byW){const r=sq>>3,c=sq&7;const pr=byW?r+1:r-1;for(const dc of[-1,1])if(ok(pr,c+dc)){const x=B[pr*8+c+dc];if(x&&x.toLowerCase()==='p'&&isW(x)===byW)return true}
  for(const[a,d]of KN)if(ok(r+a,c+d)){const x=B[(r+a)*8+c+d];if(x&&x.toLowerCase()==='n'&&isW(x)===byW)return true}
  for(const[a,d]of KG)if(ok(r+a,c+d)){const x=B[(r+a)*8+c+d];if(x&&x.toLowerCase()==='k'&&isW(x)===byW)return true}
  for(const[a,d]of KG){let rr=r+a,cc=c+d;while(ok(rr,cc)){const x=B[rr*8+cc];if(x){if(isW(x)===byW){const t=x.toLowerCase();if(t==='q'||(t==='r'&&(a===0||d===0))||(t==='b'&&a!==0&&d!==0))return true}break}rr+=a;cc+=d}}return false}
 function pseudo(B,i,C,E){const x=B[i],w=isW(x),t=x.toLowerCase(),r=i>>3,c=i&7,o=[];const add=(rr,cc)=>{if(!ok(rr,cc))return false;const y=B[rr*8+cc];if(!y){o.push(rr*8+cc);return true}if(isW(y)!==w)o.push(rr*8+cc);return false};
  if(t==='p'){const d=w?-1:1;if(ok(r+d,c)&&!B[(r+d)*8+c]){o.push((r+d)*8+c);if(r===(w?6:1)&&!B[(r+2*d)*8+c])o.push((r+2*d)*8+c)}for(const dc of[-1,1])if(ok(r+d,c+dc)){const j=(r+d)*8+c+dc;if((B[j]&&isW(B[j])!==w)||j===E)o.push(j)}}
  else if(t==='n')KN.forEach(([a,d])=>add(r+a,c+d));
  else if(t==='k'){KG.forEach(([a,d])=>add(r+a,c+d));const hr=w?7:0;if(i===hr*8+4&&!att(B,i,!w)){if(C[w?'K':'k']&&!B[hr*8+5]&&!B[hr*8+6]&&B[hr*8+7]&&!att(B,hr*8+5,!w))o.push(hr*8+6);if(C[w?'Q':'q']&&!B[hr*8+3]&&!B[hr*8+2]&&!B[hr*8+1]&&B[hr*8]&&!att(B,hr*8+3,!w))o.push(hr*8+2)}}
  else{for(const[a,d]of KG){if(t==='r'&&a!==0&&d!==0)continue;if(t==='b'&&(a===0||d===0))continue;let rr=r+a,cc=c+d;while(add(rr,cc)){rr+=a;cc+=d}}}return o}
 function doMove(B,f,to,C,E){const x=B[f],w=isW(x),t=x.toLowerCase();const n=B.slice(),c2={...C};let e2=-1;
  if(t==='p'&&to===E&&!B[to])n[to+(w?8:-8)]='';
  n[to]=x;n[f]='';if(t==='p'&&(to>>3===0||to>>3===7))n[to]=w?'Q':'q';
  if(t==='p'&&Math.abs(to-f)===16)e2=(f+to)/2;
  if(t==='k'){if(to-f===2){n[to-1]=n[to+1];n[to+1]=''}if(f-to===2){n[to+1]=n[to-2];n[to-2]=''}if(w){c2.K=0;c2.Q=0}else{c2.k=0;c2.q=0}}
  if(f===63||to===63)c2.K=0;if(f===56||to===56)c2.Q=0;if(f===7||to===7)c2.k=0;if(f===0||to===0)c2.q=0;return{b:n,c:c2,e:e2}}
 const legal=i=>{const x=b[i];if(!x||isW(x)!==(turn===0))return[];const w=isW(x);return pseudo(b,i,cs,ep).filter(to=>{const r=doMove(b,i,to,cs,ep);return!att(r.b,r.b.indexOf(w?'K':'k'),!w)})};
 const anyMove=()=>b.some((x,i)=>x&&isW(x)===(turn===0)&&legal(i).length);
 const drawB=()=>{cells.forEach((c,i)=>{c.className='cc '+(((i>>3)+(i&7))%2?'d':'l')+(i===sel?' sel':'')+(dst.includes(i)?' dst':'')+(lm.includes(i)?' lm':'');c.innerHTML=b[i]?'<span class="'+(isW(b[i])?'pw':'pb')+'">'+GL[b[i].toLowerCase()]+'&#xFE0E;</span>':''});
  const kk=turn===0?'K':'k';const ki=b.indexOf(kk);if(att(b,ki,turn!==0))cells[ki].classList.add('chk');
  if(!over)st.textContent=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+(turn===0?'(سفید)':'(سیاه)')+(att(b,ki,turn!==0)?' — کیش!':'')};
 function tap(i){if(over||turn!==net.idx)return;if(dst.includes(i)){net.send('m',{f:sel,t:i});mv(sel,i);return}const L=legal(i);if(L.length){sel=i;dst=L}else{sel=-1;dst=[]}drawB()}
 function mv(f,to){const r=doMove(b,f,to,cs,ep);b=r.b;cs=r.c;ep=r.e;lm=[f,to];sel=-1;dst=[];turn=1-turn;drawB();if(!anyMove()){over=true;const ki=b.indexOf(turn===0?'K':'k');if(att(b,ki,turn!==0)){st.textContent='کیش‌مات!';net.end(1-turn,500)}else{st.textContent='پات (مساوی)';net.end(-1,500)}}}
 const rs=h('button','btn g','🏳 تسلیم');rs.onclick=()=>{if(over)return;net.send('rs');over=true;st.textContent='تسلیم شدی';net.end(1-net.idx,300)};ac.appendChild(rs);
 drawB();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)mv(d.f,d.t);else if(t==='rs'&&!over){over=true;st.textContent=nameOf(1-net.idx)+' تسلیم شد';net.end(net.idx,300)}}}}});
/* ===== Ludo ===== */
G.push({id:'ludo',name:'Ludo',fa:'منچ',two:1,make(el,net,seed){
 const ST=[0,20],PC=['#e8503a','#3a8fe8'],BASE=[[[7,2],[8,2],[7,3],[8,3]],[[2,7],[3,7],[2,8],[3,8]]];let tok=[[-1,-1,-1,-1],[-1,-1,-1,-1]],turn=0,roll=null,over=false,busy=false;
 const rc=k=>k<=10?[k,0]:k<=20?[10,k-10]:k<=30?[30-k,10]:[0,40-k];
 const pos=(p,s,t)=>{if(s===-1)return BASE[p][t];if(s<=39)return rc((ST[p]+s)%40);if(s<=43)return p===0?[s-39,s-39]:[10-(s-39),10-(s-39)];return[p===0?4.6:5.4,5]};
 el.innerHTML='<div class="gst"></div><div class="ldw"></div><div class="sact"></div>';const st=el.querySelector('.gst'),wr=el.querySelector('.ldw'),ac=el.querySelector('.sact');
 const NS='http://www.w3.org/2000/svg',U=28;const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 308 308');wr.appendChild(sv);
 const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e};
 for(let k=0;k<40;k++){const[x,y]=rc(k);mk('rect',{x:x*U+2,y:y*U+2,width:U-4,height:U-4,rx:6,fill:k===0?PC[0]+'aa':k===20?PC[1]+'aa':'#ffffff1c'})}
 for(let p=0;p<2;p++){for(let s=40;s<=43;s++){const[x,y]=pos(p,s,0);mk('rect',{x:x*U+2,y:y*U+2,width:U-4,height:U-4,rx:6,fill:PC[p]+'55'})}BASE[p].forEach(([x,y])=>mk('circle',{cx:x*U+U/2,cy:y*U+U/2,r:11,fill:PC[p]+'33',stroke:PC[p]+'88'}))}
 mk('circle',{cx:5*U+U/2,cy:5*U+U/2,r:20,fill:'#f6c34355'});mk('text',{x:5*U+U/2,y:5*U+U/2+6,'text-anchor':'middle','font-size':'18',fill:'#fff'}).textContent='🏁';
 const tg=document.createElementNS(NS,'g');sv.appendChild(tg);
 const die=h('button','btn','🎲 بنداز');die.onclick=()=>{if(over||turn!==net.idx||roll!=null||busy)return;const v=1+Math.floor(Math.random()*6);net.send('r',{v});doRoll(v)};ac.appendChild(die);
 const can=(p,t,v)=>{const s=tok[p][t];if(s===-1)return v===6;if(s===44)return false;return s+v<=44};
 const mvbl=()=>roll==null?[]:[0,1,2,3].filter(t=>can(turn,t,roll));
 function drawT(){tg.innerHTML='';const m=mvbl(),seen={};for(let p=0;p<2;p++)for(let t=0;t<4;t++){const[x,y]=pos(p,tok[p][t],t);const key=x+','+y;const n=seen[key]=(seen[key]||0)+1;const dx=(n-1)*4,dy=(n-1)*-4;const can2=p===turn&&m.includes(t)&&turn===net.idx&&!over;
   const c=mk('circle',{cx:x*U+U/2+dx,cy:y*U+U/2+dy,r:11,fill:PC[p],stroke:can2?'#fff':'#0008','stroke-width':can2?3:1.5},tg);if(can2){c.style.cursor='pointer';c.setAttribute('class','pulse');c.onclick=()=>{net.send('t',{t});move(t)}}
   mk('circle',{cx:x*U+U/2+dx-3,cy:y*U+U/2+dy-3,r:3,fill:'#ffffff88'},tg)}
  die.style.display=(turn===net.idx&&roll==null&&!over&&!busy)?'':'none';
  if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+'<i style="color:'+PC[turn]+'">●</i> '+(roll!=null?'🎲 '+K.fa(roll):'')+(roll!=null&&turn===net.idx?' — یه مهره انتخاب کن':'')}
 const Q=[];function next(six){roll=null;busy=false;if(!six)turn=1-turn;drawT();while(Q.length&&!busy){const[t,d]=Q.shift();handle(t,d)}}
 function doRoll(v){roll=v;drawT();if(!mvbl().length){busy=true;st.innerHTML+=' — حرکتی نداره';drawT();setTimeout(()=>next(false),1100)}}
 function move(t){const p=turn,v=roll;let s=tok[p][t];s=s===-1?0:s+v;tok[p][t]=s;if(s<=39){const a=(ST[p]+s)%40;if(a!==0&&a!==20)for(let u=0;u<4;u++){const o=tok[1-p][u];if(o>=0&&o<=39&&(ST[1-p]+o)%40===a)tok[1-p][u]=-1}}
  if(tok[p].every(x=>x===44)){over=true;drawT();st.textContent='🏁 همه‌ی مهره‌ها رسیدن';net.end(p,400);return}
  roll=null;busy=true;drawT();setTimeout(()=>next(v===6),350)}
 function handle(t,d){if(over)return;if(busy){Q.push([t,d]);return}if(t==='r'&&turn!==net.idx&&roll==null)doRoll(d.v);else if(t==='t'&&turn!==net.idx&&roll!=null)move(d.t)}
 drawT();return{recv:handle}}});
/* ===== Backgammon ===== */
G.push({id:'back',name:'Backgammon',fa:'تخته‌نرد',two:1,make(el,net,seed){
 const PC=['#e8503a','#3a8fe8'];const S={p:Array(24).fill(0),bar:[0,0],off:[0,0]};S.p[23]=2;S.p[12]=5;S.p[7]=3;S.p[5]=5;S.p[0]=-2;S.p[11]=-5;S.p[16]=-3;S.p[18]=-5;
 let turn=0,rem=[],rolled=false,over=false,sel=null,busy=false;const sg=p=>p===0?1:-1;
 el.innerHTML='<div class="gst"></div><div class="bgb"><div class="bgrow top"></div><div class="bgmid"></div><div class="bgrow bot"></div></div><div class="sact"></div>';
 const st=el.querySelector('.gst'),top=el.querySelector('.top'),bot=el.querySelector('.bot'),mid=el.querySelector('.bgmid'),ac=el.querySelector('.sact');
 const pts=[];for(let i=12;i<24;i++){const d=h('div','pt '+(i%2?'a':'b'));d.onclick=()=>tap(i);top.appendChild(d);pts[i]=d}for(let i=11;i>=0;i--){const d=h('div','pt '+(i%2?'a':'b'));d.onclick=()=>tap(i);bot.appendChild(d);pts[i]=d}
 const barEl=h('div','bgbar');barEl.onclick=()=>tap('bar');const offEl=h('div','bgoff');offEl.onclick=()=>tap('off');mid.append(barEl,offEl);
 const die=h('button','btn','🎲 بنداز');die.onclick=()=>{if(over||turn!==net.idx||rolled||busy)return;const a=1+Math.floor(Math.random()*6),c=1+Math.floor(Math.random()*6);net.send('r',{a,b:c});doRoll(a,c)};ac.appendChild(die);
 const cnt=(p,i)=>Math.max(0,S.p[i]*sg(p));const opp=(p,i)=>Math.max(0,-S.p[i]*sg(p));
 const allHome=p=>{if(S.bar[p])return false;for(let i=0;i<24;i++){if(cnt(p,i)&&!(p===0?i<=5:i>=18))return false}return true};
 function dest(p,f,d){let to;if(f==='bar'){to=p===0?24-d:d-1}else{if(S.bar[p])return null;if(!cnt(p,f))return null;to=f+(p===0?-d:d)}
  if(to>=0&&to<=23){return opp(p,to)>=2?null:{to,hit:opp(p,to)===1}}
  if(f==='bar'||!allHome(p))return null;
  if(p===0){if(to===-1)return{to:'off'};if(to<-1){for(let i=f+1;i<=5;i++)if(cnt(0,i))return null;return{to:'off'}}}else{if(to===24)return{to:'off'};if(to>24){for(let i=f-1;i>=18;i--)if(cnt(1,i))return null;return{to:'off'}}}return null}
 const froms=p=>S.bar[p]?['bar']:[...Array(24).keys()].filter(i=>cnt(p,i));
 const opts=(p,f)=>{const o=[];[...new Set(rem)].forEach(d=>{const r=dest(p,f,d);if(r)o.push({d,to:r.to,hit:r.hit})});return o};
 const anyLegal=p=>rem.length&&froms(p).some(f=>opts(p,f).length);
 function draw(){pts.forEach((d,i)=>{d.innerHTML='';const n=Math.abs(S.p[i]),p=S.p[i]>0?0:1;d.classList.toggle('sel',sel===i);d.classList.toggle('dst',!!(sel!=null&&opts(net.idx,sel).some(o=>o.to===i)));for(let k=0;k<Math.min(n,5);k++){const c=h('i','ck');c.style.background=PC[p];d.appendChild(c)}if(n>5){const b=h('b',null,K.fa(n));d.appendChild(b)}});
  barEl.innerHTML='';barEl.classList.toggle('sel',sel==='bar');for(let p=0;p<2;p++)for(let k=0;k<S.bar[p];k++){const c=h('i','ck');c.style.background=PC[p];barEl.appendChild(c)}
  offEl.innerHTML='<span style="color:'+PC[0]+'">'+K.fa(S.off[0])+'</span> / <span style="color:'+PC[1]+'">'+K.fa(S.off[1])+'</span> 🏁';offEl.classList.toggle('dst',!!(sel!=null&&opts(net.idx,sel).some(o=>o.to==='off')));
  die.style.display=(turn===net.idx&&!rolled&&!over&&!busy)?'':'none';
  if(!over)st.innerHTML=(turn===net.idx?'نوبت توئه ':'نوبت '+nameOf(turn)+' ')+'<i style="color:'+PC[turn]+'">●</i> '+(rem.length?'🎲 '+rem.map(K.fa).join(' '):'')+(turn===net.idx&&rem.length?(S.bar[turn]?' — اول از بار وارد شو':' — مهره‌ات رو انتخاب کن'):'')}
 function tap(t){if(over||turn!==net.idx||!rem.length||busy)return;const p=net.idx;
  if(sel!=null){const o=opts(p,sel).filter(x=>x.to===t).sort((a,b)=>a.d-b.d)[0];if(o){net.send('m',{f:sel,t:o.to,d:o.d});move(sel,o.d);return}}
  if(t==='off'){sel=null;draw();return}if(froms(p).includes(t)&&opts(p,t).length)sel=t;else sel=null;draw()}
 function move(f,d){const p=turn,r=dest(p,f,d);if(!r)return;if(f==='bar')S.bar[p]--;else S.p[f]-=sg(p);
  if(r.to==='off')S.off[p]++;else{if(r.hit){S.p[r.to]=0;S.bar[1-p]++}S.p[r.to]+=sg(p)}
  rem.splice(rem.indexOf(d),1);sel=null;if(S.off[p]===15){over=true;draw();st.textContent='🏁 همه‌ی مهره‌ها بیرون رفت';net.end(p,400);return}
  if(!anyLegal(p))endTurn();draw()}
 function endTurn(){rem=[];rolled=false;turn=1-turn;sel=null}
 function doRoll(a,b){rolled=true;rem=a===b?[a,a,a,a]:[a,b];draw();if(!anyLegal(turn)){busy=true;st.innerHTML+=' — حرکتی نداره';setTimeout(()=>{busy=false;endTurn();draw()},1300)}}
 draw();return{recv(t,d){if(over)return;if(t==='r'&&turn!==net.idx&&!rolled)doRoll(d.a,d.b);else if(t==='m'&&turn!==net.idx)move(d.f,d.d)}}}});
K.games={reg:g=>G.push(g),launch,rng,shuf,confetti,nameOf};
K.open.games=id=>{if(id){launch(G.find(x=>x.id===id));return}
 const SOON=[['dots','نقطه‌بازی'],['ship','کشتی‌جنگی'],['draw','نقاشی و حدس'],['back','تخته‌نرد'],['ludo','منچ'],['chess','شطرنج']].filter(([i])=>!G.some(g=>g.id===i));
 const card=(g,i,name,sub,fn,soon)=>{const c=h('div','gc'+(soon?' soon':''),'<div class="e">'+(g&&g.emoji?'<span class="emj">'+g.emoji+'</span>':'<img src="assets/ic_'+(ICN[i]||i)+'.webp" alt="">')+'</div><div class="n">'+name+'</div><div class="t">'+sub+'</div>');const cl=(g&&g.col)||COL[i]||['#3a6fe8','#2b49b8'];c.style.setProperty('--g1',cl[0]);c.style.setProperty('--g2',cl[1]);c.onclick=fn;return c};
 K.panel('بازی‌ها',api=>{const gg=h('div','gg');api.el.appendChild(gg);
  const tb=h('button','trb','<span>🏆</span><div><b>مسابقه‌ی سه‌تایی</b><small>چند بازی رندوم، آخرش قهرمان جایزه می‌گیره</small></div>');tb.onclick=startTour;api.el.insertBefore(tb,gg);const tl=h('div','trl');api.el.insertBefore(tl,gg);K.sb.from('home').select('v').eq('k','trophies').limit(1).then(r=>{const v=r.data&&r.data[0]&&r.data[0].v;if(v)tl.textContent='🏆 '+nameOf(0)+' '+K.fa(v.boy||0)+'  ·  '+K.fa(v.girl||0)+' '+nameOf(1)}).catch(()=>{});
  G.forEach(g=>gg.appendChild(card(g,g.id,g.fa||g.name,g.two?'دو نفره':'تک‌نفره',()=>launch(g))));
  SOON.forEach(([i,n])=>gg.appendChild(card(null,i,n,'به‌زودی ✦',()=>K.toast(n+' — به‌زودی ✦'),1)))})};
});
