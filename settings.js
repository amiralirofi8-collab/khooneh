K.mods.push(K=>{
const h=K.h;
const DEF={cute:false,float:false,spark:false,wx:true,wxwho:'mine',cs:1};
const load=()=>{try{return Object.assign({},DEF,JSON.parse(localStorage.getItem('kset')||'{}'))}catch(e){return{...DEF}}};
const save=s=>{try{localStorage.setItem('kset',JSON.stringify(s))}catch(e){}};
let fx=null;
function apply(){const s=load();document.body.classList.toggle('cute',!!s.cute);document.documentElement.style.setProperty('--cs',s.cs);
 if(fx){fx.remove();fx=null}
 if(s.float||s.cute){fx=h('div','fxl');const sy=s.cute?['♥','✦','♡','✿','✧']:['♥','✦','♡'];for(let i=0;i<9;i++){const e=h('span',null,sy[i%sy.length]);e.style.cssText='left:'+(5+i*11)+'%;animation-duration:'+(9+(i*7%6))+'s;animation-delay:-'+(i*1.7)+'s;font-size:'+(12+(i*5%10))+'px';fx.appendChild(e)}document.body.appendChild(fx)}
 K.wxPaint&&K.wxPaint()}
document.addEventListener('pointerdown',e=>{if(!load().spark&&!load().cute)return;const s=h('span','fxs',['✨','💗','✦'][Math.random()*3|0]);s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),800)},true);
function open(){K.panel('تنظیمات',api=>{const b=api.el;b.style.overflow='auto';const w=h('div','stw');b.appendChild(w);let s=load();
 const sw=(t,d,key)=>{const r=h('div','str');r.innerHTML='<div><b>'+t+'</b><small>'+d+'</small></div>';const k=h('button','kswt'+(s[key]?' on':''));k.onclick=()=>{s[key]=!s[key];save(s);k.classList.toggle('on',s[key]);apply()};r.appendChild(k);w.appendChild(r)};
 const seg=(t,d,key,opts)=>{const r=h('div','str col');r.innerHTML='<div><b>'+t+'</b><small>'+d+'</small></div>';const g=h('div','sgg');opts.forEach(([v,l])=>{const x=h('button','sgb'+(s[key]===v?' on':''),l);x.onclick=()=>{s[key]=v;save(s);[...g.children].forEach(c=>c.classList.remove('on'));x.classList.add('on');apply()};g.appendChild(x)});r.appendChild(g);w.appendChild(r)};
 sw('🎀 حالت کیوت','رنگ‌های صورتی و بنفش، قلب‌های شناور و افکت لمس','cute');
 sw('✨ قلب و ستاره‌ی شناور','روی صفحه‌ی اصلی آروم بالا میان','float');
 sw('💗 جرقه‌ی لمس','هر جا بزنی یه برق کوچیک درمیاد','spark');
 sw('🌦 هوای پنجره','پنجره‌ی خونه هوای واقعی رو نشون بده','wx');
 seg('پنجره هوای کجا رو نشون بده؟','هوای شهر خودت یا شهر اون','wxwho',[['mine','شهر من'],['other','شهر اون']]);
 seg('اندازه‌ی نوشته‌ی چت','','cs',[[.9,'کوچیک'],[1,'معمولی'],[1.15,'بزرگ'],[1.3,'خیلی بزرگ']]);
 w.appendChild(h('div','sub','این تنظیمات فقط روی همین گوشی ذخیره می‌شن.'))})}
K.open.settings=open;apply();
const b=document.createElement('button');b.className='pill';b.textContent='⚙ تنظیمات';b.onclick=open;const c=document.getElementById('chips');c&&c.insertBefore(b,c.firstChild);
});
