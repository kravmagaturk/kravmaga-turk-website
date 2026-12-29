(()=>{
"use strict";
const root=document.querySelector(".kmt-blog .read26"),bar=root?.querySelector(".tools26"),library=root?.querySelector(".blog-mobile-library");if(!root||!bar||!library)return;
const query=bar.querySelector('input[type="search"]'),select=bar.querySelector("select"),output=bar.querySelector("output"),clear=bar.querySelector("button"),groups=[...library.querySelectorAll(":scope > details")],featured=root.querySelector(".kmt-latest-feature");
if(!query||!select||!output||!clear)return;
const style=document.createElement("style");style.textContent=".kmt-blog .read26 [hidden]{display:none!important}";document.head.appendChild(style);
const clean=s=>String(s||"").toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ı","i").trim();
const records=groups.map((group,index)=>{let summary=group.querySelector("summary"),label=[...summary.childNodes].find(n=>n.nodeType===Node.TEXT_NODE)?.nodeValue.trim()||summary.textContent.trim();let posts=[...group.querySelectorAll("a.kmt-post")];let data={group,index,posts,label,original:new Map(posts.map(p=>[p,p.textContent]))};select.add(new Option(label,String(index)));return data});
function filter(){let total=0,q=clean(query.value),chosen=select.value;for(const g of records){let visible=0;for(const p of g.posts){const show=(!chosen||chosen===String(g.index))&&(!q||clean(p.textContent+" "+g.original.get(p)+" "+g.label).includes(q));p.hidden=!show;if(show){visible++;total++}}g.group.hidden=!visible;if((q||chosen)&&visible)g.group.open=true}if(featured)featured.hidden=!!chosen||!!q&&!clean(featured.textContent).includes(q);output.textContent=total?total+" sonuç":"Sonuç bulunamadı. Filtreleri temizleyin."}
query.addEventListener("input",filter);select.addEventListener("change",filter);clear.addEventListener("click",()=>{query.value="";select.value="";filter();query.focus()});bar.hidden=false;filter();
})();