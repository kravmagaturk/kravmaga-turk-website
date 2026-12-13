"""Read-only public site audit; no private records or credentials."""
import json, re, sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
HOST="kravmaga.com.tr"
NS={"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
issues=[]
def issue(page,kind,value):
    issues.append(dict(page=page,kind=kind,value=str(value)))
class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title="";self.in_title=False;self.h1=0;self.meta={};self.canon=[];self.links=[];self.images=[];self.visible=[];self.skip=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ("script","style"): self.skip+=1
        if tag=="title": self.in_title=True
        if tag=="h1": self.h1+=1
        if tag=="meta": self.meta.setdefault(a.get("name","").lower(),[]).append(a.get("content",""))
        if tag=="link" and a.get("rel")=="canonical": self.canon.append(a.get("href",""))
        if tag=="a": self.links.append(a.get("href",""))
        if tag=="img": self.images.append(a)
    def handle_endtag(self,tag):
        if tag=="title": self.in_title=False
        if tag in ("script","style"): self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if self.in_title:self.title+=data
        if not self.skip:self.visible.append(data)
def local(url,page):
    u=urlsplit(url)
    if u.scheme not in ("","https","http") or (u.netloc and u.netloc not in (HOST,"www."+HOST)):return None
    if not u.path:return None
    p=unquote(u.path)
    base=ROOT if p.startswith("/") else (ROOT/page).parent
    target=(base/p.lstrip("/")).resolve()
    if not target.is_relative_to(ROOT):return None
    return target
def exists(p):
    return p.exists() and p.is_file() or (p/"index.html").is_file() or p.with_suffix(".html").is_file()
urls=[x.text for x in ET.parse(ROOT/"sitemap.xml").findall(".//s:loc",NS)]
redirects={}
for line in (ROOT/"_redirects").read_text().splitlines():
    if line.strip() and not line.lstrip().startswith("#"):
        parts=line.split()
        if len(parts)>=2:redirects[parts[0]]=parts[1]
titles={};descs={}
for url in urls:
    p=local(url,"index.html")
    if p is None:issue(url,"invalid_sitemap_url",url);continue
    if p==ROOT:p=p/"index.html"
    elif not p.is_file():p=p.with_suffix(".html")
    if not p.is_file():issue(url,"missing_sitemap_page",p.name);continue
    page=str(p.relative_to(ROOT));q=Page();q.feed(p.read_text(encoding="utf-8-sig"))
    if not q.title.strip():issue(page,"missing_title","")
    else:titles.setdefault(q.title.strip(),[]).append(page)
    d=q.meta.get("description",[])
    if len(d)!=1 or not d[0].strip():issue(page,"description_count_or_empty",len(d))
    else:descs.setdefault(d[0],[]).append(page)
    if q.canon!=[url]:issue(page,"canonical_mismatch",q.canon)
    if q.h1!=1:issue(page,"h1_count",q.h1)
    if any("noindex" in x.lower() for x in q.meta.get("robots",[])):issue(page,"noindex_in_sitemap",url)
    visible=" ".join(q.visible)
    for pat in (r"Yoğurtçu\s+Şükrü",r"Osman[aâ]ğa",r"\b34714\b",r"\bgenel\s+seans(?:lar)?\b",r"\bseans\s+saatleri\b"):
        for m in re.finditer(pat,visible,re.I):issue(page,"review_old_information",m.group())
    for href in q.links:
        target=local(href,page)
        if target is not None and not exists(target) and urlsplit(href).path not in redirects:issue(page,"review_missing_local_link",href)
        if urlsplit(href).path in ("/krav-maga","/krav-maga.html") and not (ROOT/"krav-maga.html").is_file():issue(page,"retired_link",href)
    for img in q.images:
        src=img.get("src","")
        if "alt" not in img:issue(page,"missing_alt",src)
        if not src:continue
        target=local(src,page)
        if target is None:continue
        if not target.is_file():issue(page,"missing_image",src);continue
        if target.stat().st_size>500000:issue(page,"large_image_bytes",f"{src}: {target.stat().st_size}")
        if not img.get("width") or not img.get("height"):issue(page,"review_image_dimensions",src)
for kind,groups in (("duplicate_title",titles),("duplicate_description",descs)):
    for value,pages in groups.items():
        if len(pages)>1:issue(", ".join(pages),kind,value)
for url,count in Counter(urls).items():
    if count>1:issue(url,"duplicate_sitemap_url",count)
# Check redirect destinations and sitemap coverage without indexing private pages.
for source,dest in redirects.items():
    target=local(dest,"index.html")
    if target is not None and not exists(target):issue(source,"broken_redirect_target",dest)
    if source==urlsplit(dest).path:issue(source,"redirect_self_loop",dest)
    if "https://"+HOST+source in urls:issue(source,"redirect_in_sitemap",dest)
for p in ROOT.glob("*.html"):
    q=Page();q.feed(p.read_text(encoding="utf-8-sig"))
    if any("noindex" in x.lower() for x in q.meta.get("robots",[])):continue
    if len(q.canon)==1 and q.canon[0] not in urls and q.canon[0]=="https://"+HOST+"/"+p.stem:
        issue(p.name,"review_public_page_not_in_sitemap",q.canon[0])
out={"sitemap_urls":len(urls),"issue_counts":dict(Counter(i["kind"] for i in issues)),"issues":issues}
print(json.dumps(out,ensure_ascii=False,indent=2))
