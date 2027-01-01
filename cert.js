const sdLogo=new Image();sdLogo.src='data:image/svg+xml,%3Csvg%20width%3D%22256%22%20height%3D%22256%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%20fill%3D%22none%22%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2217%22%20fill%3D%22%23000000%22%20stroke%3D%22%23168bff%22%20stroke-width%3D%222.5%22/%3E%3Cpath%20d%3D%22M17%2018h30a6%206%200%200%201%206%206v14a6%206%200%200%201-6%206H31L20%2053v-9h-3a6%206%200%200%201-6-6V24a6%206%200%200%201%206-6Z%22%20stroke%3D%22%23168bff%22%20stroke-width%3D%222.8%22%20stroke-linejoin%3D%22round%22/%3E%3Cpath%20d%3D%22M23%2031v5M32%2025v17M41%2029v9%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%224%22%20stroke%3D%22%238fd8f5%22/%3E%3Ccircle%20cx%3D%2249%22%20cy%3D%2214%22%20r%3D%223%22%20fill%3D%22%238fd8f5%22/%3E%3C/svg%3E';
/* شهادة تقدير محسّنة بتصميم راقٍ باسم المستخدم بعد كل إنجاز */
(()=>{
const TIERS={
 bronze:{n:'برونزية',pts:10,c:['#7a4a22','#e3a86b','#a9652f','#f0c49a','#7a4a22'],bg:'#2a1a14',stars:'★'},
 silver:{n:'فضية',pts:20,c:['#7d8797','#f4f7fb','#a8b2c1','#ffffff','#7d8797'],bg:'#1d2638',stars:'★★'},
 gold:{n:'ذهبية',pts:30,c:['#b5862c','#fae5a6','#d4a442','#fff2c2','#b5862c'],bg:'#1b2458',stars:'★★★'},
 diamond:{n:'ماسية',pts:50,c:['#36c8f4','#e8fbff','#b79cff','#ffffff','#36c8f4'],bg:'#2b1a63',stars:'◆★◆'},
 legend:{n:'أسطورية',pts:100,c:['#c8901e','#fff6c9','#ffcf4a','#ffffff','#c8901e'],bg:'#3a1030',stars:'♛'}
};
/* نغمة احتفال متولّدة في المتصفح (من غير ملفات صوت): كل ما النوع يعلى تطول وتفخم */
let sdAC=null;
const muted=()=>{try{return localStorage.getItem('sd_cert_mute')==='1'}catch(e){return false}};
function fanfare(L){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC||muted())return null;
 try{
  sdAC=sdAC||new AC();sdAC.resume();
  const out=sdAC.createGain(),t=sdAC.currentTime+.05;out.gain.value=.5;out.connect(sdAC.destination);
  const note=(f,at,dur,vol=.2,type='triangle')=>{
   const o=sdAC.createOscillator(),g=sdAC.createGain();o.type=type;o.frequency.value=f;
   g.gain.setValueAtTime(0,t+at);g.gain.linearRampToValueAtTime(vol,t+at+.02);g.gain.exponentialRampToValueAtTime(.001,t+at+dur);
   o.connect(g);g.connect(out);o.start(t+at);o.stop(t+at+dur+.05);
  };
  [523,659,784,1047,1319].slice(0,L<2?3:L<4?4:5).forEach((f,i)=>note(f,i*.16,.5));
  /* كورد الختم مع ظهوره */
  [523,659,784,1047].forEach(f=>note(f,3.4,1.6,.13));
  if(L>=2)[2093,2637,3136,2637,3520].forEach((f,i)=>note(f,3.55+i*.09,.35,.06,'sine'));
  if(L>=4){note(65,0,1.4,.5,'sine');note(65,3.4,1.8,.5,'sine');[262,392,523].forEach(f=>note(f,3.4,2.4,.07,'sawtooth'))}
  return out;
 }catch(e){return null}
}
function certificate(title, onAfterClose, tier='bronze', when=Date.now()){
 const T=TIERS[tier]||TIERS.bronze;
 const en=document.documentElement.lang==='en';
 const name=CUR==='guest'?(en?'Guest':'زائر'):((loadUsers()[CUR]||{}).n||CUR);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.getElementById('cert')?.remove();
 const m=document.createElement('div');m.id='cert';
 m.innerHTML=`<canvas width="1200" height="850" role="img"></canvas><div class="ctl"><button type="button" class="btn" disabled>${en?'Download':'تحميل الشهادة'}</button><button type="button" class="btn ghost">${en?'Close':'إغلاق'}</button></div>`;
 const c=m.querySelector('canvas'),x=c.getContext('2d'),[dl,cl]=m.querySelectorAll('button');
 c.setAttribute('aria-label',(en?'Certificate: ':'شهادة تقدير: ')+name+' — '+title);
 cl.onclick=()=>{hush();m.remove();if(typeof onAfterClose==='function')onAfterClose();};
 dl.onclick=()=>{draw(5.5);const a=document.createElement('a');a.download='sadak-certificate.png';a.href=c.toDataURL('image/png');a.click()};
 document.body.append(m);
 const level=Math.max(0,Object.keys(TIERS).indexOf(tier));
 let sound=fanfare(level);
 const hush=()=>{try{sound&&sound.disconnect()}catch(e){}sound=null};
 const snd=document.createElement('button');snd.type='button';snd.className='btn ghost';
 const label=()=>{snd.textContent=muted()?'🔇':'🔊';snd.setAttribute('aria-label',muted()?'تشغيل الصوت':'كتم الصوت')};
 snd.onclick=()=>{try{localStorage.setItem('sd_cert_mute',muted()?'0':'1')}catch(e){}hush();if(!muted())sound=fanfare(level);label()};
 label();m.querySelector('.ctl').append(snd);
 if(!still&&c.animate)c.animate([{transform:'scale(.6) rotate(-3deg)',opacity:0,filter:'brightness(2.5)'},{transform:'scale(1.04)',opacity:1,filter:'brightness(1.3)',offset:.7},{transform:'scale(1)',opacity:1,filter:'brightness(1)'}],{duration:900,easing:'cubic-bezier(.2,.8,.2,1)'});
 const ease=(t,s,d=.65)=>{const k=Math.max(0,Math.min(1,(t-s)/d));return 1-Math.pow(1-k,3)};
 const gold=x.createLinearGradient(160,80,1040,780);
 [0,.28,.52,.78,1].forEach((p,i)=>gold.addColorStop(p,T.c[i]));
 const cyan=x.createLinearGradient(300,0,900,0);
 [[0,'rgba(54,200,244,0)'],[.5,'rgba(54,200,244,.55)'],[1,'rgba(54,200,244,0)']].forEach(s=>cyan.addColorStop(...s));

 const F='"Amiri", "Traditional Arabic", Tahoma, serif', HF='"Aref Ruqaa", '+F;
 const L=Object.keys(TIERS).indexOf(T===TIERS.bronze?'bronze':tier); /* 0 برونزية ... 4 أسطورية */
 const ac=T.c[1];
 function text(t,y,size,color,k,w=400,f=F,px=600,max=900){
  x.globalAlpha=k;x.fillStyle=color;x.font=`${w} ${size}px ${f}`;x.textAlign='center';
  x.fillText(t,px,y+(1-k)*16,max);x.globalAlpha=1;
 }
 function line(x1,y1,x2,y2,w=1){x.strokeStyle=gold;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()}
 function diamond(px,py,r){x.fillStyle=gold;x.beginPath();x.moveTo(px,py-r);x.lineTo(px+r,py);x.lineTo(px,py+r);x.lineTo(px-r,py);x.fill()}
 function box(i,w,a=1){x.globalAlpha=a;x.strokeStyle=gold;x.lineWidth=w;x.strokeRect(i,i,1200-2*i,850-2*i);x.globalAlpha=1}
 /* كل نوع له إطار: كل ما النوع يعلى الإطار يزيد فخامة */
 function frame(k){
  x.globalAlpha=k;
  box(28,L>=2?3:1.5,k);
  if(L>=1)box(40,1,k*.6);
  if(L>=2)for(const [px,py,sx,sy] of [[40,40,1,1],[1160,40,-1,1],[40,810,1,-1],[1160,810,-1,-1]]){
   x.globalAlpha=k;line(px+sx*14,py+sy*76,px+sx*14,py+sy*14,2);line(px+sx*14,py+sy*14,px+sx*76,py+sy*14,2);
   diamond(px+sx*28,py+sy*28,7);
  }
  if(L>=3){x.globalAlpha=k;box(50,.7,k*.5);x.globalAlpha=k;for(const [px,py] of [[600,34],[600,816],[34,425],[1166,425]]){diamond(px,py,12)}}
  if(L>=4){box(14,2,k*.8);x.globalAlpha=k;for(let px=130;px<=1070;px+=47){if(Math.abs(px-600)>30){diamond(px,21,4);diamond(px,829,4)}}}
  x.globalAlpha=1;
 }
 function draw(t){
  x.direction=en?'ltr':'rtl';x.textBaseline='alphabetic';
  x.fillStyle='#04060a';x.fillRect(0,0,1200,850);
  const bg=x.createRadialGradient(600,0,0,600,0,900);
  bg.addColorStop(0,T.bg);bg.addColorStop(.55,'#080d18');bg.addColorStop(1,'#04060a');
  x.fillStyle=bg;x.fillRect(0,0,1200,850);
  /* دواير الصدى */
  x.strokeStyle=ac;x.lineWidth=1;
  [70,130,200,280,370,470].forEach((r,i)=>{x.globalAlpha=(.22-i*.035)*ease(t,i*.12,1);x.beginPath();x.arc(600,100,r,0,7);x.stroke()});
  /* موجات الصوت على الجنبين */
  x.fillStyle=ac;
  for(let i=0;i<13;i++){
   const h=(24+150*Math.abs(Math.sin(i*.9+.6))*(1-i/16))*ease(t,.4+i*.07)*(live(t)?.75+.35*Math.abs(Math.sin(t*5+i*.7)):1);
   x.globalAlpha=.65*(1-i*.07);x.fillRect(70+i*11,425-h/2,3,h);x.fillRect(1127-i*11,425-h/2,3,h);
  }
  x.globalAlpha=1;
  if(live(t)){
   /* موجة صدى بتتمدد، ونجوم بتلمع */
   for(let i=0;i<2;i++){const p=(t*.35+i*.5)%1;x.globalAlpha=.3*(1-p);x.strokeStyle=ac;x.beginPath();x.arc(600,100,60+p*440,0,7);x.stroke()}
   x.fillStyle=ac;
   for(let i=0;i<8+L*10;i++){const p=Math.max(0,Math.sin(t*2.2+i*1.7));x.globalAlpha=p*.8;diamond((i*263+90)%1080+60,(i*149+70)%730+60,2+p*3);x.fillStyle=ac}
   x.globalAlpha=1;
  }
  frame(ease(t,0,1.2));
  x.drawImage(sdLogo,558,58,84,84);
  text(en?'SADAK ACADEMY':'منصّة صَدَاك للتدريب الخطابي',178,22,'#b5c3da',ease(t,.3));
  text(en?'Certificate of Excellence':'شهادة تقدير '+T.n,262,62,ac,ease(t,.6),700,HF);
  const d=ease(t,.9);x.globalAlpha=d;line(420,292,570,292);line(630,292,780,292);diamond(600,292,8);x.globalAlpha=1;
  text(en?'Proudly awarded to':'تُمنح بكل فخر وتقدير إلى',340,23,'#b5c3da',ease(t,1.1));
  typeName(t);
  x.fillStyle=gold;const u=ease(t,2.6,.7)*210;x.fillRect(600-u,450,u*2,1.5);
  text(en?'For successfully completing':'تقديرًا لإتمامه بنجاح وتميّز',500,23,'#b5c3da',ease(t,2.85));
  text(title,562,36,'#e4f2ff',ease(t,3.05),700);
  /* الختم */
  const s=ease(t,3.4,.55);
  if(s){
   x.save();x.translate(600,690);x.scale(1.3-.3*s,1.3-.3*s);x.globalAlpha=s;x.fillStyle=gold;
   x.beginPath();for(let i=0;i<60;i++){const a=i*Math.PI/30,r=i%2?47:53;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();
   x.fillStyle='#080d18';x.beginPath();x.arc(0,0,39,0,7);x.fill();
   x.strokeStyle=gold;x.lineWidth=1.5;x.beginPath();x.arc(0,0,33,0,7);x.stroke();
   x.fillStyle=gold;x.textAlign='center';x.textBaseline='middle';x.font=(T.stars.length>1?22:40)+'px serif';x.fillText(T.stars,0,2);
   x.restore();
  }
  x.textBaseline='alphabetic';
  const date=new Date(when).toLocaleDateString(en?'en-GB':'ar-EG',{year:'numeric',month:'long',day:'numeric'}),k=ease(t,3.6);
  x.globalAlpha=k;line(130,705,360,705);line(840,705,1070,705);x.globalAlpha=1;
  text(en?'Sadak Training Team':'إدارة منصّة صَدَاك',740,23,'#b5c3da',k,400,F,955,230);
  text(date,740,23,'#b5c3da',k,400,F,245,230);
  /* لمعة بتعدّي على الشهادة */
  const q=t>3.9&&t!==5.5?((t-3.9)%4.5)/1.1:2;
  if(q<1){const px=-300+q*1600,g=x.createLinearGradient(px,0,px+220,120);
   [[0,0],[.5,.14],[1,0]].forEach(([o,a])=>g.addColorStop(o,`rgba(255,255,255,${a})`));x.fillStyle=g;x.fillRect(0,0,1200,850)}
 }
 const live=t=>!still&&t!==5.5;
 function typeName(t){
  const k=Math.max(0,Math.min(1,(t-1.4)/1.4));if(!k)return;
  x.save();x.font='700 66px '+F;x.textAlign='center';
  const w=Math.min(x.measureText(name).width,860),shown=(w+28)*k,left=en?600-w/2-14:600+w/2+14-shown;
  x.beginPath();x.rect(left,350,shown,100);x.clip();
  x.fillStyle='#ffffff';x.fillText(name,600,422,860);x.restore();
 }
 function confetti(){
  const colors=['#fae5a6','#8b5cf6','#36c8f4','#49ddb4'];
  for(let i=0;i<25+Object.keys(TIERS).indexOf(tier)*30;i++){
   const p=document.createElement('i');p.className='confetti-piece';
   p.style.left=Math.random()*100+'%';
   p.style.background=colors[i%colors.length];
   p.style.setProperty('--fall',1.7+Math.random()*1.3+'s');
   p.style.setProperty('--drift',((Math.random()-.5)*220)+'px');
   p.style.setProperty('--spin',(360+Math.random()*700)+'deg');
   m.append(p);setTimeout(()=>p.remove(),3200);
  }
 }
 const done=()=>{draw(5.5);dl.disabled=false};
 /* خط العنوان بيتحمّل من Google Fonts؛ لو اتأخر نعيد الرسم */
 document.fonts&&Promise.all(['700 62px "Aref Ruqaa"','400 23px "Amiri"','700 66px "Amiri"'].map(f=>document.fonts.load(f,'شهادة'))).then(()=>{if(!dl.disabled)draw(5.5)},()=>{});
 if(still){done();return}
 let t0,party=false;
 (function frame(now){
  if(!m.isConnected)return;
  t0??=now||performance.now();const t=((now||t0)-t0)/1000;
  draw(t);if(t>3.4&&!party){party=true;confetti()}
  if(t>3.9)dl.disabled=false;
  requestAnimationFrame(frame);
 })();
}
function award(key,title,tier){
 if(!S)return;
 S.certs=(S.certs&&typeof S.certs==='object'&&!Array.isArray(S.certs))?S.certs:{};
 const old=S.certs[key];
 /* شهادة واحدة لكل تمرين، وترتقي لو المستوى أعلى */
 if(!old||TIERS[tier].pts>(TIERS[old.tier]||TIERS.bronze).pts){S.certs[key]={title,tier,d:Date.now()};save()}
 certificate(title,null,tier);
}
const byScore=v=>v>=90?'diamond':v>=80?'gold':v>=70?'silver':'bronze';
const day=()=>new Date().toISOString().slice(0,10);
/* التمرين يمنح نجومًا؛ الشهادة تُمنح عند إنجاز كبير جديد فقط */
document.addEventListener('sd:exDone',({detail:d})=>{
 if(d.id==='imp'){award('ex:imp',d.title,SadakEx.tier(d.sc));return}
 S.certs=(S.certs&&typeof S.certs==='object'&&!Array.isArray(S.certs))?S.certs:{};
 const fresh=exMilestones().filter(m=>m.done&&!S.certs[m.key]);
 if(!fresh.length){emit('evalSaved',d);return}
 /* لو تحقق أكثر من إنجاز معًا تُحفظ كلها وتُعرض الأعلى */
 fresh.sort((a,b)=>TIERS[b.tier].pts-TIERS[a.tier].pts);
 fresh.slice(1).forEach(m=>{S.certs[m.key]={title:m.title,tier:m.tier,d:Date.now()}});
 award(fresh[0].key,fresh[0].title,fresh[0].tier);
 if(typeof renderEx==='function')renderEx();
});
document.addEventListener('sd:camDone',({detail:{bs,es,away}})=>{
 if(away||bs==null||es==null||(bs+es)/2<60)return;
 award('cam:'+day(),'تدريب الكاميرا',byScore((bs+es)/2));
});
document.addEventListener('sd:aiDone',({detail})=>{
 if(detail.silent||!S.ai||!S.ai.metrics)return;
 const m=S.ai.metrics;
 if(S.ai.overall<60||(!m.spoke&&m.src!=='تحليل نص مُدخل'))return;
 award('ai:'+day(),'تقييم الخطاب',byScore(S.ai.overall));
});
const list=()=>Object.values((S&&S.certs)||{}).filter(x=>x&&typeof x==='object'&&TIERS[x.tier]&&x.title).sort((a,b)=>(+b.d||0)-(+a.d||0));
window.awardWin=(code,topic)=>{
 if(S&&!(S.certs&&S.certs['win:'+code]))award('win:'+code,'الفوز في ماتش: '+topic,'legend');
};
window.awardBot=(lv,topic)=>award('bot:'+day()+lv,'الفوز على المنافس الآلي: '+topic,{easy:'bronze',mid:'silver',hard:'gold'}[lv]);
window.renderCerts=function(){
 const box=document.getElementById('certList');if(!box)return;
 const L=list(),total=L.reduce((a,x)=>a+TIERS[x.tier].pts,0);
 box.innerHTML=`<div class="card" style="margin-bottom:14px;text-align:center">
  <div class="mut">رصيد الشهادات</div><b style="font-size:42px">${total}</b><span class="mut"> نقطة</span>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px">${Object.entries(TIERS).map(([k,t])=>`<span class="tag" style="border-color:${t.c[1]}">${t.n} (${t.pts}ن): ${L.filter(x=>x.tier===k).length}</span>`).join('')}</div></div>
  ${(()=>{const up=(typeof exMilestones==='function'?exMilestones():[]).filter(m=>!(S.certs&&S.certs[m.key]));
   return up.length?`<div class="card" style="margin-bottom:14px"><h3>🎯 شهاداتك القادمة</h3>
   <p class="mut" style="margin:4px 0 10px">التمرين يمنحك نجومًا، والشهادة تأتي عند الإنجازات الكبيرة: إتمام مستوى، إتقان مهارة، جمع النجوم، الفوز في ماتش، وتقييم خطاب أو جلسة كاميرا بدرجة 60 أو أكثر.</p>
   ${up.map(m=>{const t=TIERS[m.tier],h=Math.min(m.have,m.need);return `<div class="srow" style="align-items:center"><div style="min-width:0;flex:1 1 220px"><b>${esc(m.title)}</b> <span class="tag" style="border-color:${t.c[1]}">${t.n} · ${t.pts}ن</span></div>
    <div style="display:flex;align-items:center;gap:10px;flex:1 1 180px"><div class="bar"><i style="width:${Math.round(h/m.need*100)}%"></i></div><span class="mut" style="white-space:nowrap">${h}/${m.need}</span></div></div>`}).join('')}</div>`:''})()}
  <h3 style="margin:0 0 10px">شهاداتي المكتسبة</h3>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px">${L.map((x,i)=>{const t=TIERS[x.tier];return `<div class="card" style="border:2px solid ${t.c[1]};background:linear-gradient(160deg,${t.bg},#0b1022)">
  <b style="color:${t.c[1]}">${t.stars} ${t.n}</b><h3 style="color:#fff;margin:8px 0">${esc(x.title)}</h3>
  <button type="button" class="btn sm" data-i="${i}">عرض الشهادة</button></div>`}).join('')||'<p class="mut">لسه مفيش شهادات — أول شهادة بتيجي لما تجتاز 6 تمارين من مستوى الأساسيات.</p>'}</div>`;
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=L[+b.dataset.i];certificate(x.title,null,x.tier,x.d)});
};
window.renderCertificates=window.renderCerts;
})();
