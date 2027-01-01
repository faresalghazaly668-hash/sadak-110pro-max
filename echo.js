/* دائرة الصدى: موجة هادئة، وعند التشغيل تتحرك مع صوتك */
(()=>{
const ring=document.querySelector('.echo-ring');if(!ring)return;
const btn=ring.querySelector('button'),msg=document.querySelector('.echo p');
const bars=Array.from({length:40},(_,i)=>{const b=document.createElement('i');b.style.setProperty('--r',i*9+'deg');ring.append(b);return b});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let stream,ac,an,data,busy=false;
function stop(){stream?.getTracks().forEach(t=>t.stop());ac?.close();stream=ac=an=null;btn.setAttribute('aria-pressed','false');btn.textContent='جرّب صداك';msg.textContent='اضغط وتكلّم لترى صوتك'}
btn.onclick=async()=>{
 if(busy)return;if(stream)return stop();busy=true;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});
  ac=new AudioContext();an=ac.createAnalyser();an.fftSize=128;
  data=new Uint8Array(an.frequencyBinCount);ac.createMediaStreamSource(stream).connect(an);
  btn.setAttribute('aria-pressed','true');btn.textContent='إيقاف';msg.textContent='تكلّم الآن، الصوت لا يُسجَّل';
 }catch(e){stop();msg.textContent='تعذّر تشغيل الميكروفون. اسمح به من إعدادات المتصفح.'}
 busy=false;
};
function frame(ms){
 const on=ring.offsetParent!==null;
 if(!on&&stream)stop();
 if(on){
  an?.getByteFrequencyData(data);
  bars.forEach((b,i)=>b.style.setProperty('--s',an?.25+data[2+(i<20?i:39-i)]/150:calm?.5:.45+.3*Math.sin(ms/450+i*.6)));
 }
 if(!calm||an)requestAnimationFrame(frame);else setTimeout(()=>requestAnimationFrame(frame),250);
}
requestAnimationFrame(frame);
})();
