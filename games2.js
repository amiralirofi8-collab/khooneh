K.mods.push(K=>{
const h=K.h,{rng,shuf,nameOf}=K.games,reg=K.games.reg;
/* ===== Five in a Row ===== */
reg({id:'gomoku',name:'Five in a Row',fa:'پنج‌تایی',two:1,col:['#2f7d6d','#1b4f6e'],make(el,net,seed){const R=rng(seed),N=9;let turn=R()<.5?0:1,over=false,last=null;const B=Array.from({length:N},()=>Array(N).fill(-1));
 el.innerHTML='<div class="gst"></div><div class="gmk"></div>';const st=el.querySelector('.gst'),bd=el.querySelector('.gmk');bd.style.gridTemplateColumns='repeat('+N+',1fr)';const cs=[];
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=h('button','gmc');x.onclick=()=>play(r,c,net.idx,true);bd.appendChild(x);cs.push(x)}
 const info=()=>{st.innerHTML=over?'':(turn===net.idx?'<b>نوبت توئه</b> ':'نوبت '+nameOf(turn)+' ')+'<small>('+(net.idx===0?'⚫ مشکی':'⚪ سفید')+' هستی · ۵ تا پشت‌سرهم)</small>'};
 const win=(r,c,p)=>{for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){const L=[[r,c]];for(const s of[1,-1]){let i=r+dr*s,j=c+dc*s;while(i>=0&&j>=0&&i<N&&j<N&&B[i][j]===p){L.push([i,j]);i+=dr*s;j+=dc*s}}if(L.length>=5)return L}return null};
 function play(r,c,p,mine){if(over||B[r][c]>=0||turn!==p)return;if(mine&&p!==net.idx)return;B[r][c]=p;if(mine)net.send('p',{r,c});const x=cs[r*N+c];x.className='gmc '+(p===0?'b':'w')+' last';if(last)cs[last].classList.remove('last');last=r*N+c;
  const w=win(r,c,p);if(w){over=true;w.forEach(([i,j])=>cs[i*N+j].classList.add('win'));info();st.innerHTML='🎉 '+nameOf(p)+' برد';net.end(p,900);return}
  if(B.every(row=>row.every(v=>v>=0))){over=true;net.end(-1,500);return}turn=1-turn;info()}
 info();return{recv(t,d){if(t==='p')play(d.r,d.c,1-net.idx,false)}}}});
/* ===== Tug of war ===== */
reg({id:'tug',name:'Tug of War',fa:'طناب‌کشی',two:1,col:['#e8803a','#c8453b'],make(el,net,seed){const SEC=8;let round=0,wins=[0,0],cnt=[0,0],run=false,fin=[null,null],left=SEC,iv=null,lastS=0,done=false,gone=false;
 el.innerHTML='<div class="gst"></div><div class="tgb"><div class="tgr"><i></i></div></div><div class="tgn"></div><button class="tgbtn" disabled>…</button><div class="sub tgm" style="text-align:center"></div>';
 const st=el.querySelector('.gst'),rope=el.querySelector('.tgr i'),num=el.querySelector('.tgn'),btn=el.querySelector('.tgbtn'),msg=el.querySelector('.tgm');
 const me=net.idx,op=1-net.idx;const draw=()=>{const d=Math.max(-1,Math.min(1,(cnt[me]-cnt[op])/Math.max(10,cnt[me]+cnt[op]+4)));rope.style.transform='translateX('+(d*-40)+'%)';num.innerHTML='<b>'+K.fa(cnt[me])+'</b> : '+K.fa(cnt[op]);st.innerHTML='<b>'+wins[me]+'</b> : <b>'+wins[op]+'</b> <small>(اول به ۲ برد · هر دور '+K.fa(SEC)+' ثانیه)</small>'};draw();
 btn.onpointerdown=e=>{e.preventDefault();if(!run)return;cnt[me]++;draw();const n=Date.now();if(n-lastS>110){lastS=n;net.send('c',{r:round,n:cnt[me]})}};
 function begin(r){if(gone||done)return;round=r;cnt=[0,0];fin=[null,null];left=SEC;run=false;draw();let c=3;btn.disabled=true;btn.textContent='آماده…';msg.textContent='';const cd=setInterval(()=>{if(gone){clearInterval(cd);return}if(c>0){btn.textContent=K.fa(c);c--;return}clearInterval(cd);run=true;btn.disabled=false;btn.textContent='بزن بزن بزن! 👆';iv=setInterval(()=>{left--;msg.textContent='⏱ '+K.fa(left);if(left<=0){clearInterval(iv);run=false;btn.disabled=true;btn.textContent='تموم شد';fin[me]=cnt[me];net.send('f',{r:round,n:cnt[me]});chk()}},1000)},800)}
 function chk(){if(fin[0]==null||fin[1]==null)return;const a=fin[me],b=fin[op];cnt[me]=a;cnt[op]=b;draw();let w=-1;if(a>b){wins[me]++;w=me}else if(b>a){wins[op]++;w=op}msg.textContent=(w<0?'مساوی شد':nameOf(w)+' این دور رو برد')+' ('+K.fa(a)+' به '+K.fa(b)+')';draw();
  if(wins[0]>=2||wins[1]>=2){done=true;net.end(wins[0]>=2?0:1,900)}else if(me===0)setTimeout(()=>{net.send('go',{r:round+1});begin(round+1)},2600)}
 if(me===0)setTimeout(()=>{net.send('go',{r:0});begin(0)},2200);else msg.textContent='منتظر شروع…';
 return{recv(t,d){if(t==='go')begin(d.r);else if(t==='c'&&d.r===round){cnt[op]=d.n;draw()}else if(t==='f'&&d.r===round){fin[op]=d.n;chk()}},destroy(){gone=true;clearInterval(iv)}}}});
/* ===== Math duel ===== */
reg({id:'math',name:'Math Duel',fa:'ریاضی سریع',two:1,col:['#3a8fe8','#5a3ad0'],make(el,net,seed){const R=rng(seed),NQ=7,WIN=4;const Q=[];for(let i=0;i<NQ;i++){const op=['+','-','×'][Math.floor(R()*3)];let a,b;if(op==='×'){a=2+Math.floor(R()*9);b=2+Math.floor(R()*9)}else{a=10+Math.floor(R()*60);b=5+Math.floor(R()*40)}if(op==='-'&&b>a)[a,b]=[b,a];const ans=op==='+'?a+b:op==='-'?a-b:a*b;const set=new Set([ans]);while(set.size<4){const d=(1+Math.floor(R()*9))*(R()<.5?1:-1);if(ans+d>=0)set.add(ans+d)}Q.push({t:a+' '+op+' '+b,ans,ch:shuf([...set],R)})}
 let qi=0,sc=[0,0],res=[],lock=0,done=false,gone=false;el.innerHTML='<div class="gst"></div><div class="mq"></div><div class="mch"></div><div class="sub mmsg" style="text-align:center;min-height:20px"></div>';
 const st=el.querySelector('.gst'),qq=el.querySelector('.mq'),ch=el.querySelector('.mch'),mm=el.querySelector('.mmsg'),me=net.idx;
 const up=()=>st.innerHTML='<b>'+sc[me]+'</b> : <b>'+sc[1-me]+'</b> <small>(اول به '+K.fa(WIN)+' · سؤال '+K.fa(qi+1)+' از '+K.fa(NQ)+')</small>';
 function show(){if(gone)return;up();const q=Q[qi];qq.textContent=q.t+' = ؟';ch.innerHTML='';mm.textContent='';q.ch.forEach(v=>{const b=h('button','mc',K.fa(v));b.onclick=()=>pick(v,b);ch.appendChild(b)})}
 function pick(v,b){if(done||res[qi]!=null||Date.now()<lock)return;if(v!==Q[qi].ans){lock=Date.now()+1200;b.classList.add('bad');mm.textContent='اشتباه! ۱ ثانیه صبر کن';return}
  if(me===0)resolve(qi,0,true);else{net.send('cl',{q:qi});mm.textContent='…'}}
 function resolve(q,w,own){if(res[q]!=null||q!==qi)return;res[q]=w;sc[w]++;if(me===0)net.send('res',{q,w});mm.textContent=w===me?'🎉 تو زودتر جواب دادی':'⚡ '+nameOf(w)+' زودتر بود';up();[...ch.children].forEach(b=>{b.disabled=true;if(b.textContent===K.fa(Q[q].ans))b.classList.add('ok')});
  if(sc[w]>=WIN||q>=NQ-1){done=true;net.end(sc[0]>sc[1]?0:sc[1]>sc[0]?1:-1,900)}else setTimeout(()=>{qi++;show()},1100)}
 show();return{recv(t,d){if(t==='cl'&&me===0)resolve(d.q,1);else if(t==='res')resolve(d.q,d.w)},destroy(){gone=true}}}});
/* ===== Know me ===== */
const KQ=[['رنگ مورد علاقه‌ی $',['آبی','قرمز','بنفش','مشکی']],['فصل مورد علاقه‌ی $',['بهار','تابستان','پاییز','زمستان']],['جای مورد علاقه‌ی $',['دریا','کوه','جنگل','کویر']],['نوشیدنی مورد علاقه‌ی $',['چای','قهوه','شیر','آبمیوه']],['ژانر فیلم مورد علاقه‌ی $',['کمدی','عاشقانه','ترسناک','اکشن']],['خوراکی مورد علاقه‌ی $',['شکلات','چیپس','میوه','بستنی']],['حیوان مورد علاقه‌ی $',['گربه','سگ','خرگوش','پرنده']],['ابرقدرت دلخواه $',['پرواز','نامرئی شدن','خوندن ذهن','انتقال آنی']],['زمان پرانرژی $',['صبح','ظهر','عصر','شب']],['بزرگ‌ترین ترس $',['تاریکی','ارتفاع','تنهایی','حشرات']],['هدیه‌ی دلخواه $',['گل','شکلات','نامه','یه وسیله']],['سرگرمی اصلی $',['گوشی','کتاب','سریال','موسیقی']],['آب‌وهوای مورد علاقه‌ی $',['بارون','برف','آفتاب','باد']],['غذای مورد علاقه‌ی $',['پیتزا','کباب','قورمه‌سبزی','ماکارونی']]];
reg({id:'know',name:'How Well Do You Know Me',fa:'منو چقدر می‌شناسی؟',two:1,col:['#ff7eb8','#8d45f6'],make(el,net,seed){const R=rng(seed),NR=10;const Q=shuf(KQ.slice(),R).slice(0,NR);const me=net.idx;let r=0,A=[],Gs=[],pts=[0,0],shown=false,done=false,gone=false;
 el.innerHTML='<div class="gst"></div><div class="kq"></div><div class="kch"></div><div class="sub kmsg" style="text-align:center;min-height:22px;margin-top:8px"></div>';const st=el.querySelector('.gst'),qq=el.querySelector('.kq'),ch=el.querySelector('.kch'),mm=el.querySelector('.kmsg');
 const ans=()=>r%2,gue=()=>1-(r%2);const up=()=>st.innerHTML='<b>'+pts[me]+'</b> : <b>'+pts[1-me]+'</b> <small>(سؤال '+K.fa(r+1)+' از '+K.fa(NR)+' · هر کس وقتی درست حدس بزنه امتیاز می‌گیره)</small>';
 function show(){if(gone)return;shown=false;up();const q=Q[r],a=ans()===me;qq.textContent=q[0].replace('$',a?'خودت':nameOf(ans()))+'؟';ch.innerHTML='';q[1].forEach((o,i)=>{const b=h('button','mc',o);b.onclick=()=>pick(i);ch.appendChild(b)});mm.textContent=a?'جواب واقعی خودت رو انتخاب کن 🤫':'حدس بزن '+nameOf(ans())+' چی انتخاب کرده 🤔'}
 function pick(i){if(shown)return;if(ans()===me){if(A[r]!=null)return;A[r]=i;net.send('a',{r,i});mm.textContent='منتظر حدس '+nameOf(gue())+'…'}else{if(Gs[r]!=null)return;Gs[r]=i;net.send('g',{r,i});mm.textContent='منتظر جواب '+nameOf(ans())+'…'}mark();chk()}
 const mark=()=>{[...ch.children].forEach((b,i)=>{const mine=ans()===me?A[r]:Gs[r];b.disabled=mine!=null;b.classList.toggle('sel',mine===i)})};
 function chk(){if(shown||A[r]==null||Gs[r]==null)return;shown=true;const ok=A[r]===Gs[r];if(ok)pts[gue()]++;[...ch.children].forEach((b,i)=>{b.disabled=true;b.classList.toggle('ok',i===A[r]);b.classList.toggle('bad',i===Gs[r]&&!ok)});mm.textContent=ok?'🎯 درست حدس زد! '+nameOf(gue())+' امتیاز گرفت':'😅 اشتباه بود — جواب واقعی: '+Q[r][1][A[r]];up();
  if(r>=NR-1){done=true;setTimeout(()=>{qq.textContent='نتیجه: '+nameOf(0)+' '+K.fa(pts[0])+' — '+K.fa(pts[1])+' '+nameOf(1);net.end(pts[0]>pts[1]?0:pts[1]>pts[0]?1:-1,300)},1800)}else setTimeout(()=>{r++;show()},2200)}
 show();return{recv(t,d){if(d.r!==r)return;if(t==='a'){A[r]=d.i}else if(t==='g'){Gs[r]=d.i}chk()},destroy(){gone=true}}}});
});
