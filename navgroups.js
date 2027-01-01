/* تجميع التبويبات في أقسام — كل الصفحات موجودة */
(()=>{
const G=[['🏠 الرئيسية',['home']],['🎯 التدريب',['mytrain','exer','cam','plan']],['🧠 التقييم',['aieval','assess']],['🏆 إنجازاتي',['certs','track']],['⚔️ ماتش',['match']]];
const tabs=[...document.querySelectorAll('.nv[data-view]')];if(!tabs.length)return;
const sub=tabs[0].parentElement,main=sub.cloneNode(false);
main.removeAttribute('id');main.classList.add('gmain');sub.before(main);sub.classList.add('subnav');
const btns=G.map(([name,views])=>{
 const b=document.createElement('button');b.type='button';b.className='nv';b.textContent=name;
 b.onclick=()=>tabs.find(t=>t.dataset.view===views[0]).click();
 main.append(b);return b;
});
function sync(){
 const on=document.querySelector('.view.on');if(!on)return;
 const v=on.id.slice(5),i=G.findIndex(g=>g[1].includes(v));if(i<0)return;
 btns.forEach((b,j)=>b.classList.toggle('act',i===j));
 tabs.forEach(t=>t.style.display=G[i][1].includes(t.dataset.view)?'':'none');
 sub.style.display=G[i][1].length>1?'':'none';
}
const mo=new MutationObserver(sync);
document.querySelectorAll('.view').forEach(x=>mo.observe(x,{attributes:true,attributeFilter:['class']}));
sync();
})();
