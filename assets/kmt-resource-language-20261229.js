(function(){
"use strict";const box=document.getElementById("kmt-lang"),bar=document.querySelector(".read26 .tools26");if(!box||!bar)return;
const roots=[bar.querySelector("select"),bar.querySelector("output")].filter(Boolean),original=new WeakMap(),norm=s=>s.replace(/\s+/g," ").trim();let dict,rev=0,pending=false;
async function apply(){const id=++rev,lang=document.documentElement.lang,i={en:0,fr:1,de:2}[lang];if(i!==undefined){try{dict=await import("/assets/kmt-language-dictionary-20261206.mjs?v=20261229n").then(m=>m.default)}catch{return}}if(id!==rev)return;
for(const root of roots){let w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(!norm(n.nodeValue))continue;if(!original.has(n))original.set(n,n.nodeValue);const s=original.get(n),k=norm(s);let t=i===undefined?s:dict[k]?.[i];if(t===undefined){let m=k.match(/^(\d+) sonuç$/);if(m)t=[m[1]+" results",m[1]+" résultats",m[1]+" Ergebnisse"][i];else if(k==="Sonuç bulunamadı. Filtreleri temizleyin.")t=["No results. Clear the filters.","Aucun résultat. Effacez les filtres.","Keine Ergebnisse. Filter zurücksetzen."][i];else t=s}const out=t===s?s:s.match(/^\s*/)[0]+t+s.match(/\s*$/)[0];if(n.nodeValue!==out)n.nodeValue=out}}
}
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;apply()})}
new MutationObserver(schedule).observe(box,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});for(const root of roots)new MutationObserver(schedule).observe(root,{subtree:true,childList:true});schedule();
})();