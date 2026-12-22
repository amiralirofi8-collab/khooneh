K.mods.push(K=>{
const h=K.h;const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,R)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const G=[];let cur=null;
const lines3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const nm=i=>i===K.role2?K.myName:K.name;
const who=(i,net)=>i===net.idx?'تو':K.name;
const btnAgain=(el,again)=>{const b=h('button','btn','بازی دوباره');b.style.cssText='display:block;margin:6px auto';b.onclick=again;el.appendChild(b);return b};
/* ---- Hearts & Stars (tic-tac-toe) */
G.push({id:'ttt',name:'Hearts & Stars',icon:'♥★',two:1,make(el,net,seed,again){const R=rng(seed);let turn=R()<.5?0:1,b=Array(9).fill(null),over=false;const S=['♥','★'];
 el.innerHTML='<div class="st"></div><div class="board" style="grid-template-columns:repeat(3,1fr);max-width:300px"></div>';const st=el.querySelector('.st'),bd=el.querySelector('.board');
 const cells=[...Array(9)].map((_,i)=>{const c=h('div','cell');c.onclick=()=>{if(!over&&turn===net.idx&&b[i]==null){net.send('m',{i});mv(i)}};bd.appendChild(c);return c});
 const draw=()=>{b.forEach((v,i)=>cells[i].textContent=v==null?'':S[v]);st.textContent=over?st.textContent:(turn===net.idx?'نوبت توئه '+S[net.idx]:'نوبت '+K.name+' '+S[turn])};
 function mv(i){b[i]=turn;const w=lines3.find(l=>l.every(k=>b[k]===turn));if(w){over=true;w.forEach(k=>cells[k].classList.add('win'));st.textContent=turn===net.idx?'🎉 بردی!':K.name+' برد'}else if(b.every(x=>x!=null)){over=true;st.textContent='مساوی 🤝'}else turn=1-turn;draw();if(over)btnAgain(el,again)}
 draw();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)mv(d.i)}}}});
/* ---- Connect 4 */
G.push({id:'c4',name:'Connect 4',icon:'🔴🟡',two:1,make(el,net,seed,again){const R=rng(seed);let turn=R()<.5?0:1,b=Array.from({length:6},()=>Array(7).fill(null)),over=false;
 el.innerHTML='<div class="st"></div><div class="c4"></div>';const st=el.querySelector('.st'),bd=el.querySelector('.c4');const cs=[];
 for(let r=0;r<6;r++)for(let c=0;c<7;c++){const i=h('i');i.onclick=()=>{if(!over&&turn===net.idx&&b[0][c]==null){net.send('m',{c});drop(c)}};bd.appendChild(i);cs.push(i)}
 const draw=()=>{b.forEach((row,r)=>row.forEach((v,c)=>{cs[r*7+c].className=v==null?'':v===0?'a':'b'}));if(!over)st.textContent=turn===net.idx?'نوبت توئه '+(net.idx?'🟡':'🔴'):'نوبت '+K.name};
 function win(r,c){const p=b[r][c];for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let cells=[[r,c]];for(const s of[1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<6&&cc>=0&&cc<7&&b[rr][cc]===p){cells.push([rr,cc]);rr+=dr*s;cc+=dc*s}}if(cells.length>=4)return cells}return null}
 function drop(c){let r=5;while(r>=0&&b[r][c]!=null)r--;if(r<0)return;b[r][c]=turn;const w=win(r,c);draw();if(w){over=true;w.forEach(([a,d])=>cs[a*7+d].classList.add('w'));st.textContent=turn===net.idx?'🎉 بردی!':K.name+' برد';btnAgain(el,again)}else if(b[0].every(x=>x!=null)){over=true;st.textContent='مساوی 🤝';btnAgain(el,again)}else{turn=1-turn;draw()}}
 draw();return{recv(t,d){if(t==='m'&&!over&&turn!==net.idx)drop(d.c)}}}});
/* ---- Memory */
G.push({id:'mem',name:'Memory Match',icon:'🃏',two:1,make(el,net,seed,again){const R=rng(seed);const E=['❤️','⭐','🌙','🐱','🎵','🎁','🌸','☕'];const deck=shuf([...E,...E],R);let turn=R()<.5?0:1,open=[],matched=new Set(),sc=[0,0],lock=false;
 el.innerHTML='<div class="st"></div><div class="mm"></div>';const st=el.querySelector('.st'),bd=el.querySelector('.mm');
 const cs=deck.map((e,i)=>{const c=h('div','mc',e);c.onclick=()=>{if(!lock&&turn===net.idx&&!open.includes(i)&&!matched.has(i)){net.send('m',{i});flip(i)}};bd.appendChild(c);return c});
 const draw=()=>{cs.forEach((c,i)=>c.className='mc'+(matched.has(i)?' d':open.includes(i)?' o':''));st.textContent=(sc[net.idx]+' - '+sc[1-net.idx]+'  (تو - '+K.name+')  ')+(turn===net.idx?'نوبت توئه':'نوبت '+K.name)};
 function flip(i){open.push(i);if(open.length===2){lock=true;draw();setTimeout(()=>{const[a,b]=open;if(deck[a]===deck[b]){matched.add(a);matched.add(b);sc[turn]++}else turn=1-turn;open=[];lock=false;draw();if(matched.size===16){st.textContent='تموم شد! '+(sc[net.idx]>sc[1-net.idx]?'🎉 بردی':sc[net.idx]<sc[1-net.idx]?K.name+' برد':'مساوی 🤝');btnAgain(el,again)}},900)}draw()}
 draw();return{recv(t,d){if(t==='m'&&!lock&&turn!==net.idx)flip(d.i)}}}});
/* ---- Rock Paper Scissors */
G.push({id:'rps',name:'Rock Paper Scissors',icon:'✊✋✌',two:1,make(el,net,seed){const P=[null,null],sc=[0,0],E=['✊','✋','✌️'];let busy=false;
 el.innerHTML='<div class="st"></div><div class="row2" style="justify-content:center;font-size:44px;gap:20px;margin:18px"></div><div class="st res"></div>';const st=el.querySelector('.st'),rw=el.querySelector('.row2'),res=el.querySelector('.res');
 E.forEach((e,i)=>{const b=h('button','cell',e);b.style.cssText='width:80px;font-size:40px';b.onclick=()=>{if(P[net.idx]!=null||busy)return;P[net.idx]=i;net.send('m',{c:i});chk();draw()};rw.appendChild(b)});
 const draw=()=>{st.textContent=(sc[net.idx]+' - '+sc[1-net.idx]+'  (تو - '+K.name+')');if(!busy)res.textContent=P[net.idx]!=null?'منتظر '+K.name+'…':'انتخاب کن'};
 function chk(){if(P[0]==null||P[1]==null)return;busy=true;const a=P[net.idx],b=P[1-net.idx];const r=(a-b+3)%3;if(r===1)sc[net.idx]++;else if(r===2)sc[1-net.idx]++;res.textContent=E[a]+'  vs  '+E[b]+'  →  '+(r===0?'مساوی':r===1?'🎉 بردی':K.name+' برد');draw();setTimeout(()=>{P[0]=P[1]=null;busy=false;draw()},2200)}
 draw();return{recv(t,d){if(t==='m'){P[1-net.idx]=d.c;chk()}}}}});
/* ---- Hangman (Persian) */
G.push({id:'hang',name:'Hangman',icon:'🔤',two:1,make(el,net,seed,again){let round=0,word='',gs=new Set(),wrong=0,done=false;const L='ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی'.split('');
 const norm=w=>w.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[^ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی]/g,'');
 const draw=()=>{el.innerHTML='';const setter=round%2===net.idx;const st=h('div','st');el.appendChild(st);
  if(!word){if(setter){st.textContent='یه کلمه‌ی فارسی انتخاب کن (بدون فاصله)';const i=h('input');i.style.cssText='display:block;margin:10px auto;padding:10px;border-radius:12px;font:inherit;font-size:18px;text-align:center;background:#10162c;color:#f4e9d3;border:1px solid #fff3';const b=h('button','btn','تایید');b.style.cssText='display:block;margin:auto';b.onclick=()=>{const w=norm(i.value);if(w.length<2){K.toast('حداقل ۲ حرف');return}net.send('w',{w});word=w;draw()};el.append(i,b)}else st.textContent=K.name+' داره کلمه رو انتخاب می‌کنه…';return}
  const shown=[...word].map(c=>gs.has(c)||done?c:'＿').join(' ');const lose=wrong>=7,win=[...word].every(c=>gs.has(c));done=lose||win;
  st.innerHTML='<div style="font-size:30px;letter-spacing:4px;direction:rtl">'+shown+'</div><div>اشتباه: '+wrong+' از ۷ '+'💀'.repeat(Math.min(wrong,7))+'</div>'+(done?'<div>'+(win?'🎉 پیدا شد!':'کلمه این بود')+'</div>':'');
  if(done){const b=h('button','btn','دور بعد');b.style.cssText='display:block;margin:10px auto';b.onclick=()=>{net.send('n',{});next()};el.appendChild(b);return}
  if(setter){const x=h('div','st sub','منتظر حدس '+K.name+'…');el.appendChild(x)}else{const kb=h('div','kb');L.forEach(l=>{const b=h('button',gs.has(l)?(word.includes(l)?'ok':'x'):'',l);b.onclick=()=>{if(gs.has(l))return;net.send('g',{l});guess(l)};kb.appendChild(b)});el.appendChild(kb)}};
 function guess(l){gs.add(l);if(!word.includes(l))wrong++;draw()}function next(){round++;word='';gs=new Set();wrong=0;done=false;draw()}
 draw();return{recv(t,d){if(t==='w'){word=d.w;draw()}else if(t==='g')guess(d.l);else if(t==='n')next()}}}});
/* ---- Truth / Dare / Would you rather */
const TR=['بزرگ‌ترین دلتنگی‌ای که برای من داشتی چی بود؟','اولین باری که فهمیدی دوستم داری کِی بود؟','چیزی که ازم خجالت می‌کشی بگی چیه؟','از چه عادت من بیشتر از همه خوشت میاد؟','یه خاطره‌ی خنده‌دار از ما بگو','چه چیزی از من هنوز نمی‌دونی و دوست داری بدونی؟','اگه فردا همدیگه رو ببینیم، اولین کاری که می‌کنی چیه؟','بزرگ‌ترین ترست از رابطه‌ی ما چیه؟'];
const DR=['یه ویس ۱۰ ثانیه‌ای با صدای خنده بفرست','یه جمله‌ی عاشقانه به لهجه‌ی دلخواه بگو','یه عکس از چیزی که الان کنارته بفرست','اسمم رو با ۳ صفت قشنگ بگو','یه آهنگ بخون (ویس بفرست!)','با یه استیکر بگو الان چه حالی داری','۳ دلیل بگو که چرا دوستم داری','یه شعر کوتاه برام بگو'];
const WY=['سفر به کوه یا دریا؟','فیلم ترسناک یا کمدی؟','شب‌بیداری یا صبح‌زود؟','یه روز کامل با هم یا هر روز یه ساعت؟','سورپرایز بگیری یا بدی؟','پیتزا یا کباب؟','بارون یا برف؟','گربه یا سگ؟'];
G.push({id:'tod',name:'Truth or Dare',icon:'🎲',two:1,make(el,net){el.innerHTML='<div class="q">یکی رو انتخاب کن</div><div class="row2" style="justify-content:center;flex-wrap:wrap;padding:10px"></div>';const q=el.querySelector('.q'),r=el.querySelector('.row2');
 const show=(k,i)=>{const L={t:TR,d:DR,w:WY}[k];q.innerHTML='<div class="sub">'+({t:'حقیقت',d:'جرئت',w:'ترجیح می‌دی؟'})[k]+'</div>'+L[i]};
 [['t','حقیقت'],['d','جرئت'],['w','ترجیح می‌دی']].forEach(([k,l])=>{const b=h('button','btn',l);b.onclick=()=>{const L={t:TR,d:DR,w:WY}[k],i=Math.floor(Math.random()*L.length);net.send('m',{k,i});show(k,i)};r.appendChild(b)});
 return{recv(t,d){if(t==='m')show(d.k,d.i)}}}});
/* ---- Ferferi Cards */
G.push({id:'cards',name:'Ferferi Cards',icon:'🂡',two:1,make(el,net,seed,again){const R=rng(seed);const CO=['R','B','Y','W'];let d=[];
 for(const c of CO){d.push({c,v:'0'});for(let n=1;n<=9;n++)d.push({c,v:''+n},{c,v:''+n});for(const s of['skip','+2'])d.push({c,v:s},{c,v:s})}for(let i=0;i<4;i++)d.push({c:'K',v:'wild'},{c:'K',v:'+4'});shuf(d,R);
 const hands=[[],[]];for(let i=0;i<7;i++){hands[0].push(d.pop());hands[1].push(d.pop())}let top;do{top=d.pop();if(top.c==='K'||isNaN(+top.v)){d.unshift(top);top=null}}while(!top);
 const disc=[top];let col=top.c,turn=R()<.5?0:1,win=-1,pick=null;
 const lab=c=>({skip:'⊘','+2':'+2',wild:'★','+4':'+4'})[c.v]||c.v;
 const drawOne=p=>{if(!d.length){const t=disc.pop();d=shuf(disc.splice(0),R);disc.push(t)}if(d.length)hands[p].push(d.pop())};
 const ok=c=>c.c==='K'||c.c===col||c.v===disc[disc.length-1].v;
 const card=(c,cls)=>{const x=h('div','uc c'+c.c+(cls?' '+cls:''),lab(c));return x};
 const draw=()=>{el.innerHTML='';const me=net.idx,op=1-me;const st=h('div','st');
  if(win>=0){st.innerHTML=win===me?'🎉 بردی!':K.name+' برد';el.appendChild(st);btnAgain(el,again);return}
  st.innerHTML=K.name+': <b>'+hands[op].length+'</b> کارت'+(hands[op].length===1?' — یک کارت! ☝':'')+'<br>'+(turn===me?'نوبت توئه':'نوبت '+K.name);el.appendChild(st);
  const mid=h('div','row2');mid.style.cssText='justify-content:center;gap:18px;margin:6px';const tc=card(disc[disc.length-1],'big');tc.style.margin='0';mid.appendChild(tc);
  const cb=h('div','uc big cK','🂠');cb.style.margin='0';cb.onclick=()=>{if(turn===me){net.send('d',{});doDraw(me)}};mid.appendChild(cb);el.appendChild(mid);
  const ci=h('div','st','رنگ فعلی: <span class="uc c'+col+'" style="display:inline-flex;width:22px;height:22px;border-radius:50%;vertical-align:middle"></span>');el.appendChild(ci);
  if(pick!=null){const pk=h('div','row2');pk.style.cssText='justify-content:center;padding:8px';CO.forEach(c=>{const x=h('div','uc c'+c);x.style.cssText='width:50px;height:50px;border-radius:50%';x.onclick=()=>{const i=pick;pick=null;net.send('p',{i,col:c});doPlay(me,i,c)};pk.appendChild(x)});el.appendChild(pk)}
  const hd=h('div','hand');hands[me].forEach((c,i)=>{const x=card(c,turn===me&&ok(c)?'':'no');x.onclick=()=>{if(turn!==me||!ok(c)||pick!=null)return;if(c.c==='K'){pick=i;draw()}else{net.send('p',{i});doPlay(me,i)}};hd.appendChild(x)});el.appendChild(hd)};
 function doPlay(p,i,ch){const c=hands[p].splice(i,1)[0];disc.push(c);col=c.c==='K'?ch:c.c;const o=1-p;if(!hands[p].length){win=p;draw();return}
  if(c.v==='+2'){drawOne(o);drawOne(o)}else if(c.v==='+4'){for(let k=0;k<4;k++)drawOne(o)}if(c.v==='skip'||c.v==='+2'||c.v==='+4')turn=p;else turn=o;draw()}
 function doDraw(p){drawOne(p);turn=1-p;draw()}
 draw();return{recv(t,x){if(t==='p')doPlay(1-net.idx,x.i,x.col);else if(t==='d')doDraw(1-net.idx)}}}});
/* ---- single player ---- */
const finish=(id,sc,el)=>{let b=+(localStorage.getItem('b_'+id)||0);if(sc>b){b=sc;localStorage.setItem('b_'+id,b)}K.bc('g',{g:id,t:'best',d:sc});
 const pb=localStorage.getItem('pb_'+id);const d=h('div','st','امتیاز: <b>'+sc+'</b> · رکورد تو: '+b+(pb?' · رکورد '+K.name+': '+pb:''));el.appendChild(d)};
G.push({id:'kitty',name:'Feed the Kitty',icon:'🐱',make(el,net,seed,again){const c=h('canvas','gm');c.width=320;c.height=420;el.appendChild(c);const x=c.getContext('2d');let px=160,fish=[],sc=0,lives=3,t=0,raf,dead=false;
 const mv=e=>{const r=c.getBoundingClientRect();px=((e.touches?e.touches[0].clientX:e.clientX)-r.left)/r.width*320;e.preventDefault()};c.addEventListener('pointermove',mv);c.addEventListener('touchmove',mv,{passive:false});c.addEventListener('pointerdown',mv);
 const loop=()=>{t++;x.clearRect(0,0,320,420);if(t%Math.max(18,45-sc)===0)fish.push({x:20+Math.random()*280,y:-20,b:Math.random()<.18});
  x.font='34px serif';x.textAlign='center';x.fillText('🐱',px,410);x.font='24px serif';
  fish.forEach(f=>{f.y+=2.4+sc*.06;x.fillText(f.b?'💣':'🐟',f.x,f.y);if(f.y>370&&f.y<420&&Math.abs(f.x-px)<28&&!f.g){f.g=1;if(f.b)lives--;else sc++}else if(f.y>430&&!f.g&&!f.b){f.g=1;lives--}});fish=fish.filter(f=>f.y<440&&!f.g);
  x.fillStyle='#f4e9d3';x.font='16px sans-serif';x.textAlign='left';x.fillText('♥'.repeat(Math.max(0,lives))+'   '+sc,10,22);
  if(lives<=0&&!dead){dead=true;finish('kitty',sc,el);btnAgain(el,again);return}raf=requestAnimationFrame(loop)};loop();return{destroy(){cancelAnimationFrame(raf)}}}});
G.push({id:'g2048',name:'2048',icon:'🔢',make(el,net,seed,again){let g=Array.from({length:4},()=>Array(4).fill(0)),sc=0,over=false;const add=()=>{const e=[];g.forEach((r,i)=>r.forEach((v,j)=>!v&&e.push([i,j])));if(!e.length)return;const[i,j]=e[Math.floor(Math.random()*e.length)];g[i][j]=Math.random()<.9?2:4};add();add();
 el.innerHTML='<div class="st"></div><div class="board" style="grid-template-columns:repeat(4,1fr);max-width:320px;touch-action:none"></div>';const st=el.querySelector('.st'),bd=el.querySelector('.board');const cs=[...Array(16)].map(()=>{const c=h('div','cell');c.style.fontSize='22px';bd.appendChild(c);return c});
 const col={0:'#1b2440',2:'#f4e9d3',4:'#ecd9a8',8:'#e3a72f',16:'#d98a2b',32:'#c8453b',64:'#a8322a',128:'#2a5db0',256:'#244a8f',512:'#1c3a73',1024:'#3b3b44',2048:'#fff'};
 const draw=()=>{g.flat().forEach((v,i)=>{cs[i].textContent=v||'';cs[i].style.background=col[v]||'#fff';cs[i].style.color=v<=4?'#1b2440':'#fff'});st.textContent='امتیاز: '+sc};
 const slide=r=>{r=r.filter(v=>v);for(let i=0;i<r.length-1;i++)if(r[i]===r[i+1]){r[i]*=2;sc+=r[i];r.splice(i+1,1)}while(r.length<4)r.push(0);return r};
 const mv=d=>{if(over)return;const o=JSON.stringify(g);if(d==='L')g=g.map(slide);if(d==='R')g=g.map(r=>slide([...r].reverse()).reverse());
  if(d==='U'||d==='D'){for(let j=0;j<4;j++){let c=g.map(r=>r[j]);c=d==='U'?slide(c):slide(c.reverse()).reverse();c.forEach((v,i)=>g[i][j]=v)}}
  if(JSON.stringify(g)!==o){add();draw();if(!g.flat().includes(0)&&!can()){over=true;finish('g2048',sc,el);btnAgain(el,again)}}};
 const can=()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(j<3&&g[i][j]===g[i][j+1])return true;if(i<3&&g[i][j]===g[i+1][j])return true}return false};
 let sx,sy;bd.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});bd.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))},{passive:true});
 const kf=e=>{const m={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(m){mv(m);e.preventDefault()}};addEventListener('keydown',kf);draw();return{destroy(){removeEventListener('keydown',kf)}}}});
G.push({id:'hearts',name:'Heart Catch',icon:'💘',make(el,net,seed,again){let sc=0,t=30,iv,sp;el.innerHTML='<div class="st"></div><div class="gm" style="position:relative;width:320px;height:400px;margin:8px auto;background:#1b2440;border-radius:14px;overflow:hidden;touch-action:manipulation"></div>';const st=el.querySelector('.st'),a=el.querySelector('.gm');
 const up=()=>st.textContent='⏱ '+t+'  ·  امتیاز '+sc;up();
 const spawn=()=>{const x=h('div',null,Math.random()<.2?'💔':'❤️');x.style.cssText='position:absolute;font-size:36px;left:'+Math.random()*270+'px;top:'+Math.random()*350+'px;cursor:pointer';const bad=x.textContent==='💔';x.onpointerdown=()=>{sc+=bad?-2:1;x.remove();up()};a.appendChild(x);setTimeout(()=>x.remove(),900)};
 sp=setInterval(spawn,420);iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);clearInterval(sp);a.innerHTML='';finish('hearts',sc,el);btnAgain(el,again)}},1000);return{destroy(){clearInterval(iv);clearInterval(sp)}}}});
const SEN=['دلم برات تنگ شده فرفری','امشب فیلم میبینیم','قربونت برم خانوم معلم','تو خونه‌ی منی','شب بخیر ستاره‌ی من','فردا میام پیشت','دوستت دارم تا ماه و برگشت'];
G.push({id:'type',name:'Typing Race',icon:'⌨️',make(el,net,seed,again){let t=45,sc=0,s='',iv;el.innerHTML='<div class="st"></div><div class="q" style="font-size:20px"></div><input style="display:block;margin:10px auto;width:90%;padding:12px;border-radius:12px;font:inherit;font-size:18px;text-align:center;background:#10162c;color:#f4e9d3;border:1px solid #fff3">';const st=el.querySelector('.st'),q=el.querySelector('.q'),i=el.querySelector('input');
 const nx=()=>{s=SEN[Math.floor(Math.random()*SEN.length)];q.textContent=s;i.value=''};nx();const up=()=>st.textContent='⏱ '+t+'  ·  حرف: '+sc;up();
 i.oninput=()=>{if(i.value.trim()===s){sc+=s.length;nx();up()}};i.focus();
 iv=setInterval(()=>{t--;up();if(t<=0){clearInterval(iv);i.disabled=true;finish('type',sc,el);btnAgain(el,again)}},1000);return{destroy(){clearInterval(iv)}}}});
/* ---- launcher ---- */
function launch(g){let iv=null,inst=null;
 K.panel(g.icon+' '+g.name,api=>{const box=h('div');api.el.appendChild(box);const idx=K.role==='boy'?0:1;const net={idx,send:(t,d)=>K.bc('g',{g:g.id,t,d})};
  const start=sd=>{inst&&inst.destroy&&inst.destroy();box.innerHTML='';inst=g.make(box,net,sd,again)};
  const restart=()=>{const sd=Math.floor(Math.random()*1e9);net.send('init',{seed:sd});start(sd)};
  const again=()=>{if(!g.two)start(Date.now());else if(idx===0)restart();else net.send('again')};
  cur={id:g.id,recv:(t,d)=>{if(t==='best'){try{localStorage.setItem('pb_'+g.id,d)}catch(e){}}else if(t==='hello'&&idx===0)restart();else if(t==='init')start(d.seed);else if(t==='again'&&idx===0)restart();else inst&&inst.recv&&inst.recv(t,d)}};
  if(!g.two)start(Date.now());else{box.innerHTML='<div class="lock">منتظر '+K.name+'…<br><span class="sub">'+K.name+' هم باید همین بازی رو باز کنه</span></div>';if(idx===1){net.send('hello');iv=setInterval(()=>{if(!inst)net.send('hello')},1500)}}
 },{onclose:()=>{cur=null;clearInterval(iv);inst&&inst.destroy&&inst.destroy()}})}
K.on('g',p=>{if(cur&&p.g===cur.id)cur.recv(p.t,p.d);else if(p.t==='hello'||p.t==='init'){const g=G.find(x=>x.id===p.g);if(g&&!cur)K.toast('🎮 '+K.name+' می‌خواد «'+g.name+'» بازی کنه')}});
K.open.games=id=>{if(id){launch(G.find(x=>x.id===id));return}
 const IC={ttt:'ttt',c4:'c4',mem:'mem',rps:'rps',hang:'hang',tod:'tod',cards:'cards',kitty:'kit',g2048:'g2048',hearts:'hrt',type:'typ'};
 const SOON=[['dots','نقطه‌بازی'],['ship','کشتی‌جنگی'],['draw','نقاشی و حدس'],['back','تخته‌نرد'],['ludo','منچ'],['chess','شطرنج']];
 const card=(ic,name,sub,fn,soon)=>{const c=h('div','gc'+(soon?' soon':''),'<div class="e"><img src="assets/ic_'+ic+'.webp" alt=""></div><div class="n">'+name+'</div><div class="t">'+sub+'</div>');c.onclick=fn;return c};
 K.panel('🎮 Games',api=>{const gg=h('div','gg');api.el.appendChild(gg);
  G.forEach(g=>gg.appendChild(card(IC[g.id]||g.id,g.name,g.two?'دو نفره':'تک‌نفره',()=>launch(g))));
  SOON.forEach(([i,n])=>gg.appendChild(card(i,n,'به‌زودی ✦',()=>K.toast(n+' — به‌زودی ✦'),1)))})};
});
