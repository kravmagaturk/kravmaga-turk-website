(() => {
  const footer=document.querySelector('.kmt-site-footer .kmt-footer-inner')
  if(footer && footer.querySelector('#abonelik')){
    const brand=footer.querySelector('.kmt-footer-brand')
    const logo=document.createElement('img')
    logo.src='/assets/home/kmt-ellik-logo.webp'
    logo.width=76; logo.height=76; logo.alt=''
    brand.prepend(logo)
    const links=document.createElement('div')
    links.className='academy-links'
    links.innerHTML='<strong>Akademi</strong><a href="/hakkimizda">Hakkımızda</a><a href="#kmt-egitim-title">Eğitimler</a><a href="/online-akademi">Online Akademi</a><a href="/basin">Basın</a>'
    const contact=footer.querySelector('.kmt-footer-info')
    contact.before(links)
    contact.insertAdjacentHTML('afterbegin','<strong>İletişim</strong><a href="tel:+905321621821">0532 162 18 21</a><a href="https://wa.me/905321621821">WhatsApp ↗</a>')
    footer.id='academy-footer'
  }

  // Blog arşivinin yayın sırasını izle. Bağlantı kesilirse sayfadaki altı kartı koru.
  async function refresh(){
    const response=await fetch('/blog',{cache:'no-cache'})
    if(!response.ok)return
    const doc=new DOMParser().parseFromString(await response.text(),'text/html')
    const items=[]
    for(const post of doc.querySelectorAll('.kmt-archive-grid a.kmt-post')){
      const url=new URL(post.getAttribute('href'),location.origin)
      const img=post.querySelector('img'),heading=post.querySelector('h3'),date=post.querySelector('small')
      if(!img||!heading||!date||url.origin!==location.origin||!url.pathname.startsWith('/blog-')||items.some(i=>i.href===url.href))continue
      const src=new URL(img.getAttribute('src'),location.origin)
      if(src.origin!==location.origin)continue
      const link=document.createElement('a')
      link.className='post';link.href=url.href
      const picture=new Image()
      picture.alt='';picture.loading='lazy';picture.src=src.href
      const title=document.createElement('h3'),label=document.createElement('small')
      title.textContent=heading.textContent;label.textContent=date.textContent
      const frame=document.createElement('span')
      frame.className='post-frame'
      const backdrop=picture.cloneNode()
      backdrop.className='post-blur'
      backdrop.setAttribute('aria-hidden','true')
      frame.append(backdrop,picture)
      link.append(frame,label,title);items.push(link)
      if(items.length===6)break
    }
    if(items.length===6)document.querySelector('#latest26').replaceChildren(...items)
  }
  refresh().catch(()=>{})
})()