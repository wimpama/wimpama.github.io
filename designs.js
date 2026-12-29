;(()=>{
const q=(s,p=document)=>p.querySelector(s)
 const mk=(p,c,tag='div',str='')=>{const el=document.createElement(tag);el.className=c;el.textContent=str;p.append(el);return el}
 const button=(p,c,onClick)=>{const a=mk(p,c,'button');a.type='button';a.onclick=onClick;return a}
 const top=q('#df-every')
 const head=q('header')
 const headSize=()=>document.documentElement.style.setProperty('--df-head',head.offsetHeight+'px')
 headSize()
 new ResizeObserver(headSize).observe(head)
 const t=(cn,en)=>document.documentElement.lang.startsWith('zh')?cn:en
 const go=(el,focus=false)=>{
   if(focus){if(!el.matches('a, button'))el.tabIndex=-1;el.focus({preventScroll:true})}
   el.scrollIntoView({block:'start',behavior:'instant'})
 }
 const zoom=q('.sd-zoom'),panel=q('.sd-pane',zoom)
 function enlarge(img){
   const name=img.alt
   q('strong',zoom).textContent=name
   zoom.setAttribute('aria-label',name)
   const copy=q('img',zoom)
   copy.src=img.src;copy.alt=name
   const [size,x]=zoom.querySelectorAll('button')
   panel.classList.toggle('sd-big',innerWidth<760)
   size.textContent=innerWidth<760?t('适应屏幕','Fit'):t('放大','Enlarge')
   x.textContent=t('关闭 ×','Close ×')
   zoom.showModal();panel.scrollTo(0,0)
 }
 const more={voice:q('#voice-design'),artz:mk(q('#artz'),'df-extra'),class:mk(q('#classroom'),'df-extra'),creator:mk(q('#creator-case'),'df-extra')}
 for(const [key,node] of Object.entries(more)){node.id=key+'-design';node.hidden=true}
 const noteBlocks=(key,host)=>{
   const [heading,sections]=details[lang].notes[key]
   mk(host,'','h4',heading)
   const grid=mk(host,'df-notes')
   for(const [title,body] of sections){const row=mk(grid,'');mk(row,'','strong',title);mk(row,'','p',body)}
 }
 function extras(on){
   for(const [key,el] of Object.entries(more)){
     el.hidden=!on
     if(!on)continue
     el.replaceChildren()
     if(key==='creator'||key==='artz'){noteBlocks(key,el);continue}
     const g=key==='class'?'classroom':'hello',i=key==='class'?0:1
     const [path,title]=details[lang].galleries[g][i]
     const head=mk(el,'df-line')
     mk(head,'','h4',title)
     const open=()=>showGallery(g,i)
     button(head,'jump',open).textContent=t('放大查看 ↗','Enlarge ↗')
     const im=mk(button(el,'df-page',open),'','img')
     im.alt=title;im.loading='lazy';im.src=asset('assets/'+path)
     const guide=details[lang].guides?.[g]?.[i]
     if(guide)mk(el,'df-guide','p',guide)
   }
 }
 function updateURL(k,i){
   const u=new URL(location.href)
   const isSeed=k==='seed',param=isSeed?'seedPanel':'panel'
   if(i>=0){
     u.hash=k+(i===7?'-case':'-architecture')
     u.searchParams.set(param,i)
   }else if(k){
     u.hash=k;u.searchParams.delete(param)
   }else{
     u.searchParams.delete('panel');u.searchParams.delete('seedPanel')
     u.hash='work'
   }
   try{history.replaceState(history.state,'',u.href)}catch{}
 }
 const groups=['seed','creator'].map(key=>{
   const seed=key==='seed',container=q('#'+key+'-architecture'),host=seed?container:q('#creator-atlas')
   const api=host.design,control=q('[data-toggle-design="'+key+'"]')
   const {bar,figure,cases,trial,buttons}=api
   const close=seed?api.action:button(q('.atlas-actions',host),'df-close',()=>hide(group))
   const end=mk(container,'df-end')
   const fold=button(end,'jump',()=>hide(group))
   const next=button(end,'jump',()=>go(seed?q('#creator'):q('#creator .desk'),true))
   const stack=mk(host,'df-stack');stack.hidden=true
   figure.after(stack)
   const anchor=document.createComment('interactive')
   trial.before(anchor)
   const group={key,seed,container,host,api,control,close,end,fold,next,bar,figure,cases,trial,buttons,stack,anchor,many:false,last:0,mark:0}
   container.setAttribute('aria-labelledby',key+'-button')
   control.id=key+'-button'
   for(const b of [close,fold,control])b.setAttribute('aria-controls',container.id)
   close.onclick=()=>hide(group)
   control.onclick=()=>container.hidden?show(group,group.last===7?0:group.last):hide(group)
   return group
 })
 const [seed,coach]=groups
 for(const cover of document.querySelectorAll('#seed-cover,#creator-cover')){
   cover.onclick=()=>enlarge(q('img',cover))
 }
 let full=false
 const labels=()=>{
   const allOn=groups.every(s=>s.many&&!s.container.hidden)
   top.setAttribute('aria-expanded',String(allOn))
   q('span',top).textContent=allOn?t('收起全部设计','Collapse all designs'):t('展开全部设计','Expand all designs')
   for(const g of groups){
     const opened=!g.container.hidden, name=g.seed?t('Seed 剧本工作台','Seed'):t('短视频创作助手','Creator coach')
     q('span',g.control).textContent=opened?t('收起架构','Hide architecture'):t('展开架构','View architecture')
     g.control.setAttribute('aria-label',q('span',g.control).textContent+' · '+name)
     g.control.setAttribute('aria-expanded',String(opened))
     g.close.textContent=t('收起 ↑','Collapse ↑')
     g.fold.textContent=t('收起架构 ↑','Collapse architecture ↑')
     g.next.textContent=g.seed?t('短视频创作助手 ↓','Creator coach ↓'):t('网页创作工作台 ↓','Web editor ↓')
     g.end.hidden=!g.many
   }
   highlight()
 }
 function markChapter(g,i){
   g.mark=i
   g.buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 }
 function goChapter(g,i){
   const row=i===7?g.cases:g.stack.children[i]
   markChapter(g,i)
   updateURL(g.key,i)
   row.scrollIntoView({block:'start',behavior:'instant'})
 }
 function resetStack(g){
   if(!g.many)return
   g.anchor.after(g.trial)
   g.many=false
   g.container.classList.remove('df-long')
   g.host.stackGo=g.host.refreshTrial=null
   g.stack.hidden=true
   g.stack.replaceChildren()
   g.api.display(g.last)
 }
 function layout(g){
   if(!g.many)g.last=g.api.current
   g.many=true;g.container.hidden=false;g.stack.hidden=false
   g.container.classList.add('df-long')
   g.host.stackGo=i=>goChapter(g,i)
   g.api.display(7)
   const notes=g.api.notes(),sheets=g.api.sheets()

   for(const [i,d] of sheets.entries()){
      const sec=g.stack.children[i]||mk(g.stack,'df-sheet','section')
      sec.replaceChildren()
      const head=mk(sec,'df-line')
      const h=mk(head,'','h4')
      mk(h,'','small','0'+i)
      mk(h,'','span',d.name)
      const [point,comment]=notes[i]
      const lead=mk(sec,'df-explanation','p')
      mk(lead,'','strong',point+' ')
      mk(lead,'','span',comment)
      if(i===1){sec.append(g.trial);g.api.refreshTrial()}
      const photo=button(sec,'df-page',()=>enlarge(image))
      const image=mk(photo,'','img')
      image.loading='lazy';image.width=1200;image.height=950
      image.src=g.api.source(!g.seed&&i===1?g.api.extract():d)
      image.alt=d.title+' · '+d.description
      button(head,'jump',()=>enlarge(image)).textContent=t('放大查看 ↗','Enlarge ↗')
      if(!g.seed&&i===1)g.host.refreshTrial=()=>{
        g.api.refreshTrial()
        image.src=g.api.source(g.api.extract())
        markChapter(g,g.mark)
      }
      if(g.seed&&d.steps){
        const ol=mk(sec,'df-mobile')
        for(const [title,copy] of d.steps){
          const line=mk(ol,'','p')
          mk(line,'','strong',title+' ')
          mk(line,'','span',copy)
        }
      }

   }
   if(!g.seed){
     g.api.display(7)
     g.trial.hidden=!g.api.trialActive
   }
   markChapter(g,g.mark)
 }
 function show(g,i,scroll=true){
   if(g.many){
     if(scroll)goChapter(g,i)
     return
   }
   g.last=i
   g.container.hidden=false
   g.api.display(i)
   labels()
   if(scroll){updateURL(g.key,i);go(g.container,true)}
 }
 function hide(g){
   if(g.many)g.last=g.mark
   else g.last=g.api.current
   resetStack(g)
   g.container.hidden=true
   if(g===coach)more.creator.hidden=true
   if(full&&groups.every(z=>z.container.hidden)){extras(false);full=false}
   labels();updateURL(g.key,-1)
   g.control.focus({preventScroll:true})
   g.control.scrollIntoView({block:'center',behavior:'instant'})
 }
 function allDesigns(on){
   full=on
   for(const g of groups){
     if(on){g.mark=0;layout(g)}
     else{resetStack(g);g.container.hidden=true;g.last=0}
   }
   q('.bench').open=on
   extras(on)
   labels()
   updateURL(null,-1)
 }
 top.onclick=()=>{
   const expand=!groups.every(g=>g.many&&!g.container.hidden)
   allDesigns(expand)
   if(expand)go(seed.container,true)
   else go(top,true)
 }
 window.openStoryProof=()=>{show(coach,7,false);go(q('#claim-lab'),true)}
 for(const b of document.querySelectorAll('[data-seed-open]'))b.onclick=e=>{e.preventDefault();show(seed,Number(b.dataset.seedOpen))}
 window.updatePortfolioDesigns=locale=>{
   seed.api.localize(locale)
   if(full)extras(true)
   for(const g of groups)if(g.many)layout(g)
   if(!coach.many)more.creator.hidden=true
   labels()
 }
 function route(){
    const hash=location.hash
    const g=['#creator-architecture','#creator-case','#learning-lab','#claim-lab'].includes(hash)?coach:['#seed-architecture','#seed-case'].includes(hash)?seed:null
    if(!g)return
    const sheet=Number(new URL(location.href).searchParams.get(g.seed?'seedPanel':'panel'))
    const i=!hash.endsWith('-architecture')?7:Number.isInteger(sheet)&&sheet>=0&&sheet<=7?sheet:0
    show(g,i,false)
    const target=hash.endsWith('-lab')?q(hash):g.many?(i===7?g.cases:g.stack.children[i]):g.container
    requestAnimationFrame(()=>go(target))
 }
 let pending=false
 addEventListener('scroll',()=>{
    if(!full||pending)return
    pending=true
    requestAnimationFrame(()=>{
      pending=false
      for(const g of groups)if(g.many){
        const at=g.bar.getBoundingClientRect().bottom+95
        const i=[...g.stack.children,g.cases].findLastIndex(n=>n.getBoundingClientRect().top<=at)
        if(i>=0&&i!==g.mark)markChapter(g,i)
      }
    })
 },{passive:true})
 addEventListener('hashchange',route)
 labels()
 route()

})();
