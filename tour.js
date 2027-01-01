/* شرح الموقع — خطوات واضحة ويمكن التنقل بينها يدويًا */
(()=>{
 const steps=[
  ['👋','أهلًا بيك في صَدَاك','منصة تدريبك على الكلام قدام الناس.'],
  ['🧠','ابدأ بالتقييم','من «التقييم» جاوب عن الأسئلة أو استخدم تقييم AI لمعرفة نقاط قوتك وما تحتاج تطويره.'],
  ['🎯','اختار تمرينك','افتح «التمارين»، وشاهد فيديو التطبيق الحقيقي، واقرأ الخطوات ثم ابدأ المؤقت.'],
  ['📷','تدرّب بالكاميرا','افتح استوديو الكاميرا، وخلي وشك ظاهر والنور قدامك، ثم راجع أداءك.'],
  ['⚔️','جرّب الماتش','اتحدى المنافس الآلي أو العب مع صاحبك.'],
  ['🏆','تابع شهاداتك','الشهادات تأتي عند الإنجازات الكبيرة، وتجد في صفحة «شهاداتي» تقدّمك نحو كل شهادة ويمكنك فتحها وتحميلها.']
 ];
 const home=document.getElementById('view-home');
 if(!home||document.getElementById('tourBtn'))return;
 const b=document.createElement('button');
 b.type='button';b.id='tourBtn';b.className='btn sm';b.textContent='▶ شرح الموقع';
 b.style.margin='8px 0';
 home.prepend(b);
 b.addEventListener('click',()=>{
  document.getElementById('tour')?.remove();
  let i=0;
  const m=document.createElement('div');m.id='tour';
  m.style.cssText='position:fixed;inset:0;z-index:10050;background:rgba(3,7,18,.86);backdrop-filter:blur(8px);display:grid;place-items:center;padding:18px';
  m.innerHTML=`<div role="dialog" aria-modal="true" aria-label="شرح الموقع" style="width:min(520px,100%);background:var(--card,#111827);color:var(--txt,#fff);border:1px solid rgba(143,216,245,.35);border-radius:22px;padding:24px;box-shadow:0 25px 90px #0009">
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span style="color:var(--a2,#8fd8f5);font-size:13px">دليل الاستخدام</span><button type="button" class="btn ghost sm" data-close>✕ إغلاق</button></div>
   <div data-emoji style="font-size:42px;margin:18px 0 8px"></div><h3 data-title style="margin:0 0 8px"></h3><p data-desc class="mut" style="line-height:1.9;min-height:58px"></p>
   <div data-dots style="display:flex;gap:6px;margin:18px 0"></div>
   <div style="display:flex;justify-content:space-between;gap:8px"><button type="button" class="btn ghost" data-prev>السابق</button><span data-count class="mut" style="align-self:center"></span><button type="button" class="btn" data-next>التالي ←</button></div>
  </div>`;
  document.body.append(m);
  const q=x=>m.querySelector(x);
  const render=()=>{
   const [emoji,title,desc]=steps[i];
   q('[data-emoji]').textContent=emoji;q('[data-title]').textContent=title;q('[data-desc]').textContent=desc;
   q('[data-count]').textContent=`${i+1} / ${steps.length}`;
   q('[data-dots]').innerHTML=steps.map((_,n)=>`<i style="height:5px;flex:1;border-radius:8px;background:${n<=i?'var(--a2,#8fd8f5)':'rgba(255,255,255,.16)'}"></i>`).join('');
   q('[data-prev]').disabled=i===0;
   q('[data-next]').textContent=i===steps.length-1?'إنهاء ✓':'التالي ←';
  };
  q('[data-close]').onclick=()=>m.remove();
  q('[data-prev]').onclick=()=>{if(i>0){i--;render()}};
  q('[data-next]').onclick=()=>{if(i<steps.length-1){i++;render()}else m.remove()};
  m.addEventListener('click',e=>{if(e.target===m)m.remove()});
  render();
 });
})();