(function(){
"use strict";
const path=location.pathname.replace(/\.html$/,"").replace(/\/$/,"")||"/";
if(!["/","/index","/iletisim","/belgeler","/bulent-cetin","/temsilcilik","/legionnaire","/egitmen-and-seviye-sorgu","/basin","/referanslar","/krav-maga-kadikoy","/krav-maga","/ozel-dersler","/cocuk-krav-maga","/icerikler","/online-akademi","/ozel-guvenlik","/yakin-koruma","/blog","/blog-dim-mak-anatomik-farkindalik","/blog-program-amaclari-ve-kazanimlari","/blog-kulvarlama-ve-alan-kontrolu","/blog-boyun-kilitleri-ve-riskler","/blog-beyzbol-sopasi-tehdidinde-guvenlik"].includes(path))return;
const nav=document.querySelector(".kmt-nav-inner");if(!nav||document.getElementById("kmt-lang"))return;
const styles=document.createElement("style");
styles.textContent=".kmt-lang{flex:0 0 auto;display:flex;align-items:center;gap:3px;white-space:nowrap}.kmt-lang button,.kmt-lang select{font:700 11px Arial,sans-serif;color:#ddd;background:#151719;border:1px solid #37393c;border-radius:5px;min-height:30px;padding:4px 6px;cursor:pointer}.kmt-lang button[aria-pressed=true]{border-color:#e81822;color:#fff;background:#a51422}.kmt-lang button:focus-visible,.kmt-lang select:focus-visible{outline:2px solid #e81822;outline-offset:2px}.kmt-lang select{display:none}.kmt-lang-note{margin:0;padding:7px 14px;background:#19191b;color:#ddd;font:12px/1.4 Arial,sans-serif;text-align:right}.kmt-lang-note[hidden]{display:none}@media(min-width:901px) and (max-width:1200px){.kmt-nav-inner{gap:8px!important}.kmt-nav-item>a,.kmt-nav-item>button{padding-left:8px!important;padding-right:8px!important}.kmt-lang button{padding:4px}}@media(max-width:1050px){.kmt-lang button{display:none}.kmt-lang select{display:block}}@media(max-width:900px){.kmt-nav-inner{gap:8px!important}.kmt-lang select{min-height:36px}.kmt-lang{margin-left:0}}@media(max-width:360px){.kmt-nav-inner{gap:5px!important;padding:0 9px!important}.kmt-nav-brand{font-size:12px!important}.kmt-home-dark .kmt-nav-brand::before{width:27px!important;height:27px!important;flex-basis:27px!important}.kmt-nav-mobile{min-width:40px!important;padding:7px!important}.kmt-lang select{padding:3px}}";
document.head.append(styles);
const box=document.createElement("div");box.id="kmt-lang";box.className="kmt-lang";box.setAttribute("aria-label","Language / Dil");box.setAttribute("translate","no");
const select=document.createElement("select");select.setAttribute("aria-label","Language / Dil");
const codes=["tr","en","fr","de"],names=["Türkçe","English","Français","Deutsch"];
const buttons=codes.map((code,i)=>{const b=document.createElement("button");b.type="button";b.textContent=code.toUpperCase();b.title=names[i];b.setAttribute("aria-label",names[i]);b.setAttribute("aria-pressed",String(code==="tr"));b.addEventListener("click",()=>choose(code));box.append(b);const opt=document.createElement("option");opt.value=code;opt.textContent=code.toUpperCase();opt.label=code.toUpperCase();select.append(opt);return b;});
select.addEventListener("change",()=>choose(select.value));box.append(select);nav.append(box);
const note=document.createElement("p");note.className="kmt-lang-note";note.hidden=true;note.setAttribute("role","status");note.setAttribute("translate","no");nav.closest("header").after(note);
const messages={en:"Translations are being expanded; some content and other pages remain in Turkish.",fr:"Les traductions sont en cours de développement ; certains contenus et les autres pages restent en turc.",de:"Die Übersetzungen werden erweitert; einige Inhalte und andere Seiten bleiben auf Türkisch."};
const errors={en:"Translation could not be loaded.",fr:"La traduction n’a pas pu être chargée.",de:"Die Übersetzung konnte nicht geladen werden."};
const originalText=new Map(),originalAttrs=[],normalize=s=>s.replace(/\s+/g," ").trim();
let dictPromise,revision=0,active="tr";
function collect(){
 if(originalText.size)return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;while((n=walker.nextNode())){const p=n.parentElement;if(!p||p.closest("script,style,noscript,svg,textarea,option,#kmt-lang,.kmt-lang-note,[translate=no]")||!normalize(n.nodeValue))continue;originalText.set(n,n.nodeValue);}
 for(const node of document.querySelectorAll("[aria-label],[placeholder],[title],[alt]")){if(node.closest("#kmt-lang,[translate=no]"))continue;for(const attr of ["aria-label","placeholder","title","alt"]){if(node.hasAttribute(attr))originalAttrs.push([node,attr,node.getAttribute(attr)]);}}
}
function controls(lang){buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(codes[i]===lang)));select.value=lang;}
async function choose(lang){
 if(!codes.includes(lang))return;
 const rev=++revision;
 if(lang==="tr"){for(const [n,s] of originalText)n.nodeValue=s;for(const [n,k,s] of originalAttrs)n.setAttribute(k,s);document.documentElement.lang="tr";note.hidden=true;controls("tr");active="tr";try{sessionStorage.removeItem("kmt-language")}catch{}return;}
 try{
 const dict=await(dictPromise||(dictPromise=import("/assets/kmt-language-dictionary-20261206.mjs?v=20261229-bat").then(m=>m.default).catch(e=>{dictPromise=null;throw e})));
 if(rev!==revision)return;
 collect();const i=codes.indexOf(lang)-1;
 for(const [n,s] of originalText){const t=dict[normalize(s)]?.[i];n.nodeValue=t===undefined?s:s.match(/^\s*/)[0]+t+s.match(/\s*$/)[0];}
 for(const [n,k,s] of originalAttrs)n.setAttribute(k,dict[normalize(s)]?.[i]??s);
 document.documentElement.lang=lang;note.textContent='';note.hidden=true;controls(lang);active=lang;try{sessionStorage.setItem("kmt-language",lang)}catch{}
 }catch{if(rev!==revision)return;note.textContent=errors[lang];note.hidden=false;controls(active);}
}
try{const saved=sessionStorage.getItem("kmt-language");if(saved&&saved!=="tr")choose(saved)}catch{}
})();
