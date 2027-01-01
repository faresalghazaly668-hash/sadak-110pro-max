/* اللوجو + افتتاحية هادئة + حركة مريحة وطويلة للوجو والكلمة والخلفية */
(()=>{
const p=(d,c,cls='')=>`<path class="${cls}" stroke="${c}" d="${d}"/>`;
const mark=`<svg class="mk-logo" viewBox="0 0 64 64" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;opacity:1;visibility:visible"><rect x="4" y="4" width="56" height="56" rx="17" fill="#000000" stroke="#168bff" stroke-width="2.5"/><path d="M17 18h30a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H31L20 53v-9h-3a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6Z" stroke="#168bff" stroke-width="2.8"/><path class="bar-s" d="M23 31v5" stroke="#8fd8f5"/><path class="bar-s" d="M32 25v17" stroke="#168bff"/><path class="bar-s" d="M41 29v9" stroke="#8fd8f5"/><circle cx="49" cy="14" r="3" fill="#8fd8f5"/></svg>`;

function applyLogos(){
 document.querySelectorAll('.logo,.alogo').forEach(e=>{
  if(!e.querySelector('.mk-logo')){
   e.innerHTML=mark+'<span>صَدَاك</span>';
  }
 });
}
window.applySadakLogos=applyLogos;

/* لوجو متحرك في الخلفية */
if(!document.getElementById('bgLogo')){
 const bg=document.createElement('div');
 bg.id='bgLogo';bg.setAttribute('aria-hidden','true');
 bg.innerHTML='<div><i></i><i></i><i></i>'+mark+'</div>';
 document.body.prepend(bg);
}

let burstTimer=null,burstHideTimer=null;
function sadakBurst(label='صَدَاك'){
 clearTimeout(burstTimer);clearTimeout(burstHideTimer);
 document.getElementById('sadakBurst')?.remove();
 const en=document.documentElement.lang==='en';
 const el=document.createElement('div');
 el.id='sadakBurst';
 el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="burst-bg"></div><div class="burst-stage"><span class="burst-ring"></span><span class="burst-ring"></span>${mark}</div><div class="burst-title">${en?'Sadak':'صَدَاك'}</div><div class="burst-sub"></div>`;
 el.querySelector('.burst-sub').textContent=label;
 document.body.append(el);
 requestAnimationFrame(()=>el.classList.add('show'));
 burstHideTimer=setTimeout(()=>el.classList.remove('show'),2950);
 burstTimer=setTimeout(()=>el.remove(),3450);
}
window.sadakBurst=sadakBurst;

let timer;
function intro(){
 document.getElementById('splash')?.remove();clearTimeout(timer);
 const s=document.createElement('div');s.id='splash';s.innerHTML=mark+'<b>صَدَاك</b><span>صوتك يترك أثرًا</span>';document.body.append(s);
 const end=()=>{s.classList.add('out');setTimeout(()=>s.remove(),450)};
 s.onclick=end;timer=setTimeout(end,2400);
}

let firstBoot=true;
document.addEventListener('sd:login',()=>{
 applyLogos();
 if(firstBoot){
  firstBoot=false;
  intro();
  return;
 }
 document.getElementById('splash')?.remove();
 sadakBurst(document.documentElement.lang==='en'?'Welcome back':'أهلاً بك في صَدَاك');
});
document.addEventListener('sd:evalSaved',e=>{
 const d=e&&e.detail||{};
 const msg=d.title?`تم إتمام المهمة: ${d.title}${d.sc!=null?' ('+d.sc+'/100)':''}`:'تم إتمام المهمة بنجاح ✓';
 const hasCert=(d.sc==null || d.sc>=60);
 clearTimeout(burstTimer);clearTimeout(burstHideTimer);
 document.getElementById('sadakBurst')?.remove();
 const en=document.documentElement.lang==='en';
 const el=document.createElement('div');
 el.id='sadakBurst';
 el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="burst-bg"></div><div class="burst-stage"><span class="burst-ring"></span><span class="burst-ring"></span>${mark}</div><div class="burst-title">${en?'Sadak':'صَدَاك'}</div><div class="burst-sub"></div>`;
 el.querySelector('.burst-sub').textContent=d.title?`إتمام تمرين: ${d.title}`:'أحسنت! إنجاز جديد';
 // Show the result immediately in a persistent, high-contrast toast with the animated logo.
 if(typeof window.toast==='function') window.toast(d.sc!=null?`نتيجتك ظهرت: ${d.sc}/100 — ${d.title||'أحسنت!'} 🏆`:(d.title?`تم إتمام ${d.title} بنجاح ✓`:'تم حفظ إنجازك بنجاح ✓'),'ok');
 document.body.append(el);
 requestAnimationFrame(()=>el.classList.add('show'));
 burstHideTimer=setTimeout(()=>el.classList.remove('show'),2600);
 burstTimer=setTimeout(()=>{
  el.remove();
  if(hasCert){
   document.dispatchEvent(new CustomEvent('sd:afterLogoCert',{detail:{...d,msg}}));
  }else{
   document.dispatchEvent(new CustomEvent('sd:afterLogoDoneMsg',{detail:{...d,msg,alreadyShown:true}}));
  }
 }, 3050);
});
document.addEventListener('sd:camDone',e=>{if(!(e.detail&&e.detail.away))sadakBurst('إتمام جلسة الكاميرا')});
document.addEventListener('sd:aiDone',e=>{
 const d=e&&e.detail||{};
 if(!d.silent)sadakBurst('اكتمال تحليل الخطاب');
});
document.addEventListener('sd:graded',()=>sadakBurst('اكتمال التقييم'));

if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',()=>{applyLogos();intro()});
}else{
 applyLogos();intro();
}
})();

/* خلفية تفاعلية: موجات صوت + نقاط مضيئة + تتبّع الماوس واللمس */
(()=>{
 const bg=document.getElementById('bgLogo');
 if(!bg||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const c=document.createElement('canvas');bg.prepend(c);
 const x=c.getContext('2d'),logo=bg.querySelector('div');
 let W,H,dots=[],rings=[],energy=0,px=-999,py=-999,lx=0,ly=0;
 function size(){
  const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);
  dots=Array.from({length:Math.min(70,Math.round(W*H/18000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}));
 }
 size();addEventListener('resize',size);
 addEventListener('pointermove',e=>{
  if(px>-999)energy=Math.min(1,energy+Math.hypot(e.clientX-px,e.clientY-py)/600);
  px=e.clientX;py=e.clientY;
 },{passive:true});
 addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;energy=1;rings.push({x:px,y:py,r:8,a:.7});if(rings.length>6)rings.shift()},{passive:true});
 function frame(ms){
  const t=ms/1000;x.clearRect(0,0,W,H);energy*=.96;
  /* موجات صوت تعلو مع حركتك */
  ['#168bff','#35dcff','#5aa9ff'].forEach((col,i)=>{
   x.beginPath();x.strokeStyle=col;x.globalAlpha=.22;x.lineWidth=2;
   for(let X=0;X<=W+8;X+=8){
    const near=Math.exp(-(((X-px)/170)**2));
    const Y=H*.78+i*22+Math.sin(X*.011+t*(1.3+i*.4)+i*2)*(18+energy*30+near*55*(.3+energy));
    X?x.lineTo(X,Y):x.moveTo(X,Y);
   }
   x.stroke();
  });
  /* نقاط تتصل ببعضها وبمؤشرك */
  x.lineWidth=1;x.fillStyle='#35dcff';x.strokeStyle='#168bff';
  dots.forEach((d,i)=>{
   d.x=(d.x+d.vx*(1+energy*3)+W)%W;d.y=(d.y+d.vy*(1+energy*3)+H)%H;
   x.globalAlpha=.5;x.beginPath();x.arc(d.x,d.y,1.7,0,7);x.fill();
   const link=(ox,oy,max)=>{const q=Math.hypot(d.x-ox,d.y-oy);if(q<max){x.globalAlpha=.3*(1-q/max);x.beginPath();x.moveTo(d.x,d.y);x.lineTo(ox,oy);x.stroke()}};
   for(let j=i+1;j<dots.length;j++)link(dots[j].x,dots[j].y,110);
   link(px,py,180);
  });
  /* صدى عند الضغط */
  x.strokeStyle='#35dcff';x.lineWidth=2;
  rings=rings.filter(o=>o.a>.02);
  rings.forEach(o=>{o.r+=5;o.a*=.95;x.globalAlpha=o.a;x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.stroke()});
  /* اللوجو يميل ناحية المؤشر */
  lx+=((px>-999?(px/W-.5)*70:0)-lx)*.05;ly+=((py>-999?(py/H-.5)*70:0)-ly)*.05;
  logo.style.translate=lx+'px '+ly+'px';
  logo.style.scale=1+energy*.08;
  x.globalAlpha=1;
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
})();
