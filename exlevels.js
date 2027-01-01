/* قواعد مسار التمارين: المستويات، الدرجة، النجوم وفتح المستوى التالي */
(function(root){
 const PASS=60;                 /* أقل درجة يُحتسب بها التمرين */
 const NEED={2:6,3:10};         /* عدد التمارين المجتازة في المستوى السابق لفتح المستوى */
 /* 1 الأساسيات · 2 التطبيق · 3 التحدي · 0 تمرين خاص أضافه المتدرب */
 const levelOf=id=>/^e\d+$/.test(id)?1:/^(gen|more)_/.test(id)?2:/^inf_/.test(id)?3:0;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 /* الدرجة = 70% تقييم المحاور (كل محور من 1 إلى 5) + 30% الالتزام بوقت التمرين */
 function score(ratings,ratio){
  if(!ratings||!ratings.length)return 0;
  const self=ratings.reduce((a,v)=>a+clamp(+v||0,1,5),0)/ratings.length*20;
  const time=clamp(+ratio||0,0,1)*100;
  return Math.round(self*.7+time*.3);
 }
 const stars=sc=>sc>=90?3:sc>=75?2:sc>=PASS?1:0;
 const tier=sc=>sc>=90?'gold':sc>=75?'silver':'bronze';
 /* passed: عدد التمارين المجتازة في كل مستوى {1:n,2:n} */
 const unlocked=(level,passed)=>level<=1||((passed&&passed[level-1])||0)>=NEED[level];
 const current=passed=>unlocked(3,passed)&&unlocked(2,passed)?3:unlocked(2,passed)?2:1;
 /* الشهادات للإنجازات الكبيرة فقط: إتمام مستوى، إتقان مهارة، وجمع النجوم.
    st={passed:{1,2,3},stars,strong:{مهارة:عدد التمارين بنجمتين أو أكثر}} · skills={مفتاح:اسم} */
 const STRONG=75,MASTER=5,CHAMP=10,STAR_GOALS=[[15,'bronze'],[40,'silver'],[80,'gold']];
 function milestones(st,skills){
  const p=(st&&st.passed)||{},L=[
   {key:'ms:lvl1',title:'إتمام مستوى الأساسيات',tier:'silver',have:p[1]||0,need:NEED[2]},
   {key:'ms:lvl2',title:'إتمام مستوى التطبيق',tier:'gold',have:p[2]||0,need:NEED[3]},
   {key:'ms:lvl3',title:'بطل مستوى التحدي',tier:'diamond',have:p[3]||0,need:CHAMP}
  ];
  for(const k in (skills||{}))L.push({key:'ms:skill:'+k,title:'إتقان مهارة: '+skills[k],tier:'gold',have:((st&&st.strong)||{})[k]||0,need:MASTER});
  STAR_GOALS.forEach(([n,t])=>L.push({key:'ms:stars'+n,title:'جامع النجوم — '+n+' نجمة',tier:t,have:(st&&st.stars)||0,need:n}));
  return L.map(m=>({...m,done:m.have>=m.need}));
 }
 const api={PASS,NEED,STRONG,MASTER,levelOf,score,stars,tier,unlocked,current,milestones};
 root.SadakEx=api;
})(typeof window!=='undefined'?window:globalThis);
