"""Generate responsive blog derivatives; retain full-resolution originals."""
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
import re, math
ROOT=Path(__file__).resolve().parents[1]
TARGETS={
"assets/blog/kolluk-ozel-guvenlik-krav-maga-20261121.webp":["blog.html","blog-kolluk-ozel-guvenlik-krav-maga-egitimi.html"],
"assets/blog/cocuklarda-yangin-guvenligi-surunme-20261115.webp":["blog-cocuklar-icin-yangin-guvenligi.html"],
"assets/blog/udemy-ogrenci-haritasi-2026-10-30-koyu.webp":["blog-online-egitim-27-ulkede.html"],
"assets/acil-cikis-plani-bulent-burcu-20261027.webp":["blog-acil-cikis-plani-kalabalik-ortam.html"],
}
for rel,pages in TARGETS.items():
    source=ROOT/rel
    with Image.open(source) as im:
        im.load()
        original=im.convert("RGBA")
    variants=[]
    for width in (640,960):
        if original.width<=width:continue
        resized=original.resize((width,round(original.height*width/original.width)),Image.Resampling.LANCZOS)
        target=source.with_name(f"{source.stem}-{width}w.webp")
        temp=target.with_suffix(".tmp.webp")
        resized.save(temp,format="WEBP",lossless=True,quality=100,method=6,exact=True)
        with Image.open(temp) as check:
            decoded=check.convert("RGBA")
            assert decoded.size==resized.size
            assert not any(c.getbbox() for c in ImageChops.difference(resized,decoded).split())
        if temp.stat().st_size>=source.stat().st_size*.85:
            temp.unlink();continue
        temp.replace(target)
        variants.append((target.relative_to(ROOT).as_posix(),width))
        print(f"{target.name}: {target.stat().st_size} bytes; original {source.stat().st_size}")
    if not variants:continue
    variants.append((rel,original.width))
    srcset=", ".join(f"/{p} {w}w" for p,w in variants)
    for page in pages:
        p=ROOT/page
        html=p.read_text(encoding="utf-8")
        def replace(m):
            tag=m.group()
            if not re.search(r'\bsrc="/'+re.escape(rel)+r'"',tag):return tag
            if re.search(r'\bsrcset\s*=',tag):return tag
            return tag[:-1].rstrip("/")+' srcset="'+srcset+'" sizes="(max-width: 700px) 100vw, (max-width: 1100px) 90vw, 1100px">'
        updated=re.sub(r'<img\b[^>]*>',replace,html,flags=re.I)
        if updated!=html:p.write_text(updated,encoding="utf-8")
