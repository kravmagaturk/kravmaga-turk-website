(function(){
"use strict";
const roots=[document.getElementById("kmtRole"),document.getElementById("kmtActive"),document.getElementById("kmtStatus"),document.getElementById("kmtResults")].filter(Boolean);
const languageBox=document.getElementById("kmt-lang");if(!languageBox||roots.length!==4)return;
const original=new WeakMap(),norm=s=>s.replace(/\s+/g," ").trim();let dictionary,revision=0,scheduled=false;
function value(s,lang){
 const i={en:0,fr:1,de:2}[lang];if(i===undefined)return s;
 const key=norm(s), found=dictionary[key]?.[i];if(found!==undefined)return found;
 let m=key.match(/^(\d+) kayıt bulundu\. (\d+)–(\d+) gösteriliyor\.$/);
 if(m)return [`${m[1]} records found. Showing ${m[2]}–${m[3]}.`,`${m[1]} résultats. Affichage de ${m[2]} à ${m[3]}.`,`${m[1]} Einträge gefunden. ${m[2]}–${m[3]} werden angezeigt.`][i];
 m=key.match(/^(\d+) kayıt bulundu\. İlk 20 sonuç gösteriliyor; daha kesin sonuç için adı veya soyadı tamamlayın\.$/);
 if(m)return [`${m[1]} records found. The first 20 results are shown; enter more of the name for a more precise search.`,`${m[1]} résultats. Les 20 premiers sont affichés ; précisez le nom pour affiner la recherche.`,`${m[1]} Einträge gefunden. Die ersten 20 werden angezeigt; geben Sie mehr vom Namen ein, um die Suche einzugrenzen.`][i];
 m=key.match(/^(?:(\d+) yıl\s*)?(?:(\d+) ay\s*)?(?:(\d+) gün)?$/);
 if(m&&m.slice(1).some(Boolean)){const words=[["year","month","day"],["an","mois","jour"],["Jahr","Monat","Tag"]][i];return m.slice(1).map((n,j)=>n?(i===0?`${n} ${words[j]}${n==="1"?"":"s"}`:i===1?`${n} ${words[j]}${j===1||n==="1"?"":"s"}`:`${n} ${words[j]}${n==="1"?"":j===0?"e":j===1?"e":"e"}`):"").filter(Boolean).join(" ");}
 return s;
}
async function translate(){
 const rev=++revision,lang=document.documentElement.lang;
 if(lang!=="tr"){try{dictionary=await import("/assets/kmt-language-dictionary-20261206.mjs?v=20261229f").then(m=>m.default)}catch{return}}
 if(rev!==revision)return;
 for(const root of roots){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){
   if(!norm(node.nodeValue))continue;
   if(!original.has(node))original.set(node,node.nodeValue);
   const s=original.get(node), t=lang==="tr"?s:value(s,lang);
   const out=t===s?s:(s.match(/^\s*/)[0]+t+s.match(/\s*$/)[0]);
   if(node.nodeValue!==out)node.nodeValue=out;
  }
 }
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;translate()})}
new MutationObserver(schedule).observe(languageBox,{attributes:true,subtree:true,attributeFilter:["aria-pressed"]});
for(const root of roots.slice(2))new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
schedule();
})();