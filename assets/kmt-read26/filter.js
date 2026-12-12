(()=>{
const root=document.querySelector('.read26'),bar=root.querySelector('.tools26'),q=bar.querySelector('input'),select=bar.querySelector('select'),count=bar.querySelector('output'),cards=[...root.querySelectorAll('.edu-card,.kmt-archive-grid .kmt-post')],sections=[...root.querySelectorAll('.edu-section')];
const clean=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim()
for(const c of cards){
let group=c.closest('.edu-section')?.querySelector('h2').textContent.trim()||c.querySelector('small')?.textContent.split(/[•·]/)[0].trim()||'Diğer';
c.dataset.group=group;
if(![...select.options].some(o=>o.value===group))select.add(new Option(group,group))
}
function filter(){
let total=0,query=clean(q.value)
for(let c of cards){c.hidden=!!((select.value&&c.dataset.group!==select.value)||!clean(c.textContent+' '+c.dataset.group).includes(query));if(!c.hidden)total++}
for(let s of sections)s.hidden=!s.querySelector('.edu-card:not([hidden])')
count.textContent=total?total+' sonuç':'Sonuç bulunamadı. Filtreleri temizleyin.'
}
bar.hidden=false;q.oninput=select.onchange=filter;bar.querySelector('button').onclick=()=>{q.value=select.value='';filter();q.focus()};filter()
const box=document.getElementById('eduLightbox')
if(box){let last;root.addEventListener('click',e=>{let b=e.target.closest('.edu-open');if(b)last=b},true)
box.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();box.querySelector('button').focus()}})
new MutationObserver(()=>{if(!box.classList.contains('open'))last?.focus({preventScroll:true})}).observe(box,{attributes:true,attributeFilter:['class']})}
})()