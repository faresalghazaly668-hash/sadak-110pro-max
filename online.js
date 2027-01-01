/* الماتش أونلاين ولوحة المتصدرين (Firebase) */
(()=>{
const CFG={apiKey:"AIzaSyBC_qD4OaM3X8bjNo2r3YKO6w26z5vq_e4",authDomain:"sadak-pro-20.firebaseapp.com",projectId:"sadak-pro-20",storageBucket:"sadak-pro-20.firebasestorage.app",messagingSenderId:"233147272358",appId:"1:233147272358:web:e3b353373c416467dff867"};
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const $=id=>document.getElementById(id);
let F,A,auth,db,code='',match=null,unsub=null,unsubM=null,busy=false;
/* كل حدث: ظهور اللوجو المتحرك + رسالة ثابتة باللوجو */
let seen={};
const say=t=>{
 const box=$('mMsg');box.textContent='';if(!t)return;
 const mark=document.querySelector('.logo .mk-logo');
 if(mark){const m=mark.cloneNode(true);m.style.cssText='width:34px;height:34px;flex:none';box.append(m)}
 box.append(Object.assign(document.createElement('span'),{textContent:t}));
 window.sadakBurst&&sadakBurst(t);
};
/* حدث لا يتكرر لنفس الماتش */
const once=(k,t)=>{if(!seen[k]){seen[k]=1;say(t)}};
async function load(){
 if(F)return;
 const [a,au,fs]=await Promise.all(['app','auth','firestore'].map(n=>import(V+n+'.js')));
 const app=a.initializeApp(CFG);A=au;auth=au.getAuth(app);db=fs.getFirestore(app);F=fs;
 au.onAuthStateChanged(auth,u=>{
  $('mLogin').style.display=u?'none':'';$('mApp').style.display=u?'':'none';
  if(u){$('mName').value=$('mName').value||(u.displayName||'متدرب').split(' ')[0].slice(0,20);board()}
 });
 // استكمال تسجيل الدخول لو Google رجّع المستخدم من صفحة التحويل.
 try{await au.getRedirectResult(auth)}catch(e){fail(e)}
}
const fail=e=>{
 console.warn('Match/Firebase error:',e);
 const c=e&&e.code||'';
 const msg=/unauthorized-domain/.test(c)?'رابط الموقع غير مسموح في Firebase. أضف الدومين إلى Authentication → Settings → Authorized domains.':
 /popup-blocked/.test(c)?'المتصفح منع نافذة Google. اسمح بالنوافذ المنبثقة أو جرّب تسجيل الدخول مرة أخرى.':
 /popup-closed-by-user/.test(c)?'تم إغلاق نافذة تسجيل الدخول قبل إكمال العملية.':
 /operation-not-supported-in-this-environment/.test(c)?'طريقة النافذة المنبثقة غير مدعومة هنا؛ افتح الموقع على رابط HTTPS.':
 /network-request-failed/.test(c)?'الاتصال بـ Google تعذّر. افحص الإنترنت أو جرّب تعطيل مانع التتبع مؤقتًا.':
 /permission-denied|permission/i.test(c)?'تم تسجيل الدخول، لكن Firestore رفض العملية. راجع قواعد Firestore المنشورة.':
 'تعذّر إكمال العملية ('+(c||'خطأ غير محدد')+'). افتح Console لمعرفة التفاصيل.';
 say(msg);
};
const BAD=/(^|\s)(حمار|غبي|كلب|حيوان|زباله|fuck\w*|shit)(\s|$)/i;
const clean=n=>BAD.test(normA(String(n||'')).replace(/ة/g,'ه'))?'متدرب':String(n||'متدرب').slice(0,20);
const myName=()=>clean($('mName').value.trim());
async function login(){
 if(/; wv\)|FBAN|FBAV|Instagram|Line\//.test(navigator.userAgent))return say('Google بيمنع تسجيل الدخول جوه التطبيقات — افتح الموقع في Chrome أو Safari');
 try{
  await load();
  const provider=new A.GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  try{await A.signInWithPopup(auth,provider)}
  catch(e){
   // بعض المتصفحات تمنع popup؛ التحويل بديل رسمي لنفس تسجيل Google.
   if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(e.code)){
    await A.signInWithRedirect(auth,provider);return;
   }
   throw e;
  }
 }catch(e){fail(e)}
}
async function create(){
 try{
  const id=Math.random().toString(36).slice(2,8).toUpperCase();
  await F.setDoc(F.doc(db,'matches',id),{topic:TOPICS[Math.floor(Math.random()*TOPICS.length)],p1:auth.currentUser.uid,p2:''});
  open(id);
 }catch(e){fail(e)}
}
async function open(id){
 try{
  id=(id||$('mCode').value).trim().toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(id))return say('اكتب كود الماتش');
  const ref=F.doc(db,'matches',id),snap=await F.getDoc(ref),uid=auth.currentUser.uid;
  if(!snap.exists())return say('الكود غير موجود');
  match=snap.data();
  if(match.p1!==uid&&match.p2!==uid){
   if(match.p2)return say('الماتش مكتمل');
   await F.updateDoc(ref,{p2:uid});match.p2=uid;seen['in'+id]=1;var joined=true;
  }
  code=id;try{localStorage.setItem('sd_match',id)}catch(e){}
  $('mRoom').style.display='';$('matchTitle').textContent='كود الماتش: '+id;$('mTopic').textContent='الموضوع: '+match.topic;
  say(joined?'دخلت الماتش — جاهز للتحدي؟':match.p1===uid&&!match.p2?'الماتش جاهز — ادعُ صاحبك':'فتحت الماتش');
  seen={};
  unsubM&&unsubM();
  if(match.p1===uid&&!match.p2)unsubM=F.onSnapshot(ref,d=>{if(d.data()&&d.data().p2){match.p2=d.data().p2;once('in','المنافس دخل الماتش! ⚔️')}},fail);
  unsub&&unsub();
  unsub=F.onSnapshot(F.collection(db,'matches',id,'scores'),show,fail);
 }catch(e){fail(e)}
}
async function show(qs){
 const uid=auth.currentUser.uid,all=qs.docs.map(d=>({uid:d.id,...d.data()})),me=all.find(x=>x.uid===uid);
 $('mGo').style.display=me?'none':'';
 if(all.length===1&&!me)once('other','المنافس خلّص دقيقته — دورك!');
 let html=all.map(x=>`<div class="srow"><b>${esc(clean(x.name))}</b><span class="tag pri">${+x.score}/100</span></div>`).join('');
 if(all.length<2)html+=`<p class="mut">${me?'مستنيين المنافس… ابعتله الكود':'ابدأ دقيقتك وقت ما تكون جاهز'}</p>`;
 else{
  const other=all.find(x=>x.uid!==uid),win=me&&me.score>other.score;
  if(me)once('end',win?'🏆 مبروك، كسبت الماتش!':me.score===other.score?'🤝 الماتش انتهى بالتعادل':'انتهى الماتش — حاول تاني 💪');
  html+=`<h3>${!me?'':win?'🏆 كسبت الماتش!':me.score===other.score?'🤝 تعادل':'المرة دي للمنافس — حاول تاني'}</h3>`;
  if(win){
   const c=code,tp=match.topic;setTimeout(()=>awardWin(c,tp),3300); /* بعد ظهور اللوجو */
   const ref=F.doc(db,'wins',code);
   try{if(!(await F.getDoc(ref)).exists()){await F.setDoc(ref,{uid,name:me.name,at:F.serverTimestamp()});board()}}catch(e){fail(e)}
  }
 }
 $('mScores').innerHTML=html;
}
function rate(text){
 const t=normA(text).toLowerCase(),w=t.split(/[^\p{L}\p{M}\p{N}']+/u).filter(Boolean),n=w.length;
 if(n<20)return 0;
 const c=v=>Math.max(0,Math.min(100,v));
 const pace=c(100-Math.abs(n-120)*.8),link=c(40+SEQ_N.filter(s=>t.includes(s)).length*15),clean=c(100-countFill(t)/n*600),vary=c(new Set(w).size/n*140);
 const why=c(40+(t.match(/لان|بسبب|مثلا|علي سبيل المثال|because|for example/g)||[]).length*20);
 return Math.round(pace*.3+link*.2+why*.15+clean*.2+vary*.15);
}
function speak(solo){
 const T=$(solo?'bTime':'mTime'),Lv=$(solo?'bLive':'mLive');
 if(busy)return;
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!R)return say('المتصفح ده مش بيدعم التعرف على الكلام — استخدم Chrome');
 const id=code,rec=new R();let done='',cur='',part='',left=60,over=false,err='';
 rec.lang='ar-EG';rec.continuous=true;rec.interimResults=true;
 rec.onresult=e=>{
  const fin=[];part='';
  for(const r of Array.from(e.results)){
   const t=r[0].transcript.trim();
   if(!r.isFinal){part+=t;continue}
   /* أندرويد قد يعيد الجملة كاملة أطول: نستبدل بدل ما نكرر */
   if(fin.length&&t.startsWith(fin[fin.length-1]))fin[fin.length-1]=t;else fin.push(t);
  }
  cur=fin.join(' ');Lv.textContent=done+cur+' '+part;
 };
 rec.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)){err=srError(e.error)||'تعذّر تشغيل المايك';over=true}};
 rec.onend=async()=>{
  done+=cur+' ';cur='';
  if(!over){part='';try{rec.start()}catch(e){}return}
  clearInterval(timer);busy=false;T.textContent='';
  if(err)return say(err);
  if(!$('view-match').classList.contains('on'))return say('المحاولة اتلغت لأنك خرجت من الصفحة — ابدأ من جديد');
  const score=rate(done+part);
  if(!score)return say('الكلام المسموع قليل (أقل من 20 كلمة) — جرّب تاني');
  if(solo)return solo(score);
  try{await F.setDoc(F.doc(db,'matches',id,'scores',auth.currentUser.uid),{name:myName(),score});say('اتسجلت درجتك')}catch(e){fail(e)}
 };
 busy=true;say('اتكلم دلوقتي…');Lv.textContent='';
 try{rec.start()}catch(e){busy=false;return say('تعذّر تشغيل المايك')}
 const timer=setInterval(()=>{
  T.textContent=--left+' ثانية';
  if(left<=0||!$('view-match').classList.contains('on')){over=true;clearInterval(timer);rec.stop()}
 },1000);
}
async function board(){
 try{
  const q=F.query(F.collection(db,'wins'),F.where('at','>',new Date(Date.now()-7*864e5)),F.orderBy('at','desc'),F.limit(500));
  const m={};(await F.getDocs(q)).forEach(d=>{const x=d.data(),p=m[x.uid]||(m[x.uid]={name:x.name,n:0,days:{}}),k=x.at&&x.at.toDate().toDateString();if((p.days[k]=(p.days[k]||0)+1)<=3)p.n++});
  const top=Object.values(m).sort((a,b)=>b.n-a.n).slice(0,10);
  $('mBoard').innerHTML=top.map((p,i)=>`<div class="srow"><b>${['🥇','🥈','🥉'][i]||i+1} ${esc(clean(p.name))}</b><span class="tag ok">${p.n*100} نقطة · ${p.n} فوز</span></div>`).join('')||'<p class="mut">لسه مفيش فايزين الأسبوع ده</p>';
 }catch(e){fail(e)}
}
const logout=()=>A.signOut(auth).then(()=>{unsub&&unsub();unsub=null;$('mRoom').style.display='none';$('mName').value='';try{localStorage.removeItem('sd_match');localStorage.removeItem('sd_sync')}catch(e){}}).catch(fail);
/* ماتش ضد منافس آلي: يعمل بدون تسجيل دخول */
function bot(){
 if(busy)return;
 const lv=$('bLevel').value,[lo,hi]={easy:[45,60],mid:[60,74],hard:[75,88]}[lv];
 const topic=TOPICS[Math.floor(Math.random()*TOPICS.length)],target=lo+Math.floor(Math.random()*(hi-lo+1));
 $('bTopic').textContent='الموضوع: '+topic;$('bScores').textContent='';
 speak(score=>{
  const win=score>target;
  $('bScores').innerHTML=`<div class="srow"><b>إنت</b><span class="tag pri">${score}/100</span></div><div class="srow"><b>🤖 المنافس الآلي</b><span class="tag">${target}/100</span></div>`;
  say(win?'🏆 كسبت المنافس الآلي!':score===target?'🤝 تعادل مع المنافس الآلي':'المنافس الآلي كسب — جرّب تاني 💪');
  if(win)setTimeout(()=>awardBot(lv,topic),3300);
 });
}
const mine=()=>F.doc(db,'users',auth.currentUser.uid);
let last='';
const tag=()=>auth.currentUser.uid+':'+CUR;
const setSync=()=>{try{localStorage.setItem('sd_sync',tag())}catch(e){}};
async function push(){const data=JSON.stringify(S);await F.setDoc(mine(),{data,at:F.serverTimestamp()});last=data}
/* تحديث تلقائي فقط لنفس الحسابين اللي حفظت أو استرجعت بيهم */
setInterval(()=>{
 let on=null;try{on=localStorage.getItem('sd_sync')}catch(e){}
 if(auth&&auth.currentUser&&S&&on===tag()&&JSON.stringify(S)!==last)push().catch(e=>console.warn(e));
},60000);
async function wipe(){
 if(!confirm('هيتم مسح نسخة تقدمك وانتصاراتك من السيرفر. بيانات الجهاز مش هتتأثر. متأكد؟'))return;
 try{
  const uid=auth.currentUser.uid;
  try{localStorage.removeItem('sd_sync')}catch(e){}
  const w=await F.getDocs(F.query(F.collection(db,'wins'),F.where('uid','==',uid)));
  await Promise.all(w.docs.map(d=>F.deleteDoc(d.ref)));
  await F.deleteDoc(mine());
  say('اتمسحت بياناتك من السيرفر ✓');board();
 }catch(e){fail(e)}
}
async function backup(){
 try{await push();setSync();say('تقدمك اتحفظ على حسابك ✓ وهيتحدّث تلقائيًا وإنت فاتح صفحة الماتش أو بعدها')}catch(e){fail(e)}
}
async function restore(){
 try{
  const d=await F.getDoc(mine());if(!d.exists())return say('مفيش نسخة محفوظة على الحساب ده');
  if(!confirm('هيتم استبدال تقدمك الحالي على الجهاز بالنسخة المحفوظة. متأكد؟'))return;
  S=JSON.parse(d.data().data);normalize();save();updateHome();setSync();last=JSON.stringify(S);say('تم استرجاع تقدمك ✓');
 }catch(e){fail(e)}
}
async function invite(){
 const url=location.origin+location.pathname+'?m='+code,text='تحدّاني في ماتش خطابة على صَدَاك';
 try{
  if(navigator.share)await navigator.share({text,url});
  else{await navigator.clipboard.writeText(url);say('اتنسخ رابط الدعوة ✓')}
 }catch(e){if(e.name!=='AbortError')say('ابعت الرابط ده: '+url)}
}
/* رابط الدعوة يملأ الكود تلقائيًا */
const inv=new URLSearchParams(location.search).get('m');
if(inv&&/^[A-Za-z0-9]{4,8}$/.test(inv)){$('mCode').value=inv.toUpperCase();try{localStorage.setItem('sd_match',inv.toUpperCase())}catch(e){}}
window.Match={wipe,bot,invite,backup,restore,logout,start(){load().then(()=>{try{$('mCode').value=$('mCode').value||localStorage.getItem('sd_match')||''}catch(e){}if(auth.currentUser)board()}).catch(fail)},login,create,open,speak};
})();
