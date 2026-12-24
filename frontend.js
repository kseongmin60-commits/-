// Byeolji Navigation. Local UI only. Uses the host's own router and editors.
export function setup(ctx) {
  const doc=document, root=doc.documentElement
  const q=(s,p=doc)=>p.querySelector(s)
  const all=(s,p=doc)=>Array.from(p.querySelectorAll(s))
  const node=(t,c,label)=>{
    const el=doc.createElement(t)
    if(c)el.className=c
    if(label!=null)el.textContent=label
    return el
  }
  const button=(label,fn,c)=>{
    const b=node('button',c,label)
    b.type='button'
    b.addEventListener('click',fn)
    return b
  }
  const paths={
    home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z',
    room:'M21 11.5a9 8.5 0 0 1-9 8.5 10 10 0 0 1-4-.8L3 21l1.5-4.7A8 8 0 0 1 3 11.5 9 8.5 0 0 1 12 3a9 8.5 0 0 1 9 8.5zM8 10h8m-8 4h5',
    settings:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    characters:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2c0-6 14-6 14 0v2m1-17a4 4 0 0 1 0 8m1 3q4 1 4 5',
    personas:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2c0-6 16-6 16 0v2',
    loom:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
    connections:'m10 13 4-4m-6 1-3 3a4 4 0 0 0 6 6l3-3m-4-8 3-3a4 4 0 0 1 6 6l-3 3',
    books:'M4 4h4v16H4zM10 4h3v16h-3zM15 6l3-1 4 14-3 1z',
    lorebook:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    receipt:'M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 12h4',
    theme:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4l-.35-.36A2 2 0 0 1 15.5 14H18a3 3 0 0 0 3-3c0-4.4-4.03-8-9-8ZM7.5 11h.2M10 7.5h.2M14.5 7.5h.2M17 10.5h.2',
    spindle:'M4 4h5a2.5 2.5 0 1 1 5 0h5v5a2.5 2.5 0 1 1 0 5v5h-5a2.5 2.5 0 1 0-5 0H4v-5a2.5 2.5 0 1 0 0-5Z',
    other:'M4 5h6l2 3h8v11H4z'
  }
  function icon(id){
    const ns='http://www.w3.org/2000/svg', s=doc.createElementNS(ns,'svg'), p=doc.createElementNS(ns,'path')
    for(const [a,b] of Object.entries({width:21,height:21,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true}))s.setAttribute(a,b)
    p.setAttribute('d',paths[id]||paths.other)
    s.append(p)
    return s
  }
  const host=ctx.host?.surfaces
  const style=node('style'),theme=node('style')
  style.id='bj-style'
  style.textContent=`html[bj-active] {
 --bj-bg:var(--lumiverse-bg,Canvas); --bj-paper:var(--lumiverse-bg-elevated,Canvas);
 --bj-fg:var(--lumiverse-text,CanvasText); --bj-brand:var(--lumiverse-primary,#805234);
 --bj-mid:color-mix(in srgb,var(--bj-fg) 76%,var(--bj-bg));
 --bj-line:color-mix(in srgb,var(--bj-fg) 17%,var(--bj-paper));
 --bj-hot:color-mix(in srgb,var(--bj-brand) 50%,var(--bj-fg));
 --bj-tint:color-mix(in srgb,var(--bj-brand) 12%,var(--bj-paper));
 --bj-top:var(--app-interactive-safe-top,env(safe-area-inset-top,0px));
 --bj-safe:calc(env(safe-area-inset-bottom,0px) / var(--lumiverse-ui-scale,1) + var(--spindle-dock-bottom,0px));
 --bj-bottom:calc(82px + var(--bj-safe));
}
html[bj-mobile]{--bj-top:calc(var(--app-interactive-safe-top,env(safe-area-inset-top,0px)) + 43px)}
html[bj-mobile] [data-app-root]{padding-top:var(--bj-top)!important}
html[bj-dock] [data-app-root]{padding-bottom:var(--bj-bottom)!important}
html[bj-active] [data-app-root] > div:has(> [data-lumiverse-surface=viewport-drawer]):not([data-duo-drawer]) > button{display:none!important}
html[bj-active] [data-app-root] > div:not([data-duo-drawer]):has(> [data-lumiverse-surface=viewport-drawer]):not([class*=wrapperOpen]){visibility:hidden;pointer-events:none}
html[bj-active] [data-component=LandingPageHeader] > :nth-child(2),html[bj-active] [data-component=LandingPageHeader] > :first-child > :first-child,html[bj-active] [data-component=LandingPageHeader] h1{display:none!important}
html[bj-active] [data-component=LandingPageHeader]:before{content:'채팅 목록'!important;font-size:25px;font-weight:750;letter-spacing:-.04em;color:var(--bj-fg)}
html[bj-active] [data-component=LandingPageHeader]{display:flex;align-items:center;justify-content:space-between}
html[bj-cover] [data-app-root]>main{visibility:hidden!important;pointer-events:none!important}
html[bj-active] [data-part=drag-region]:has(#bj-logo)>:not(#bj-logo){display:none!important}
#bj-logo,#bj-head button,#bj-bar button,#bj-page button{appearance:none;font-family:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;color:var(--bj-fg);border:0;margin:0;box-sizing:border-box;box-shadow:none;touch-action:manipulation}
#bj-logo{height:100%;max-height:43px;min-width:110px;position:absolute;left:50%;transform:translateX(-50%);top:0;pointer-events:auto;app-region:no-drag;-webkit-app-region:no-drag;letter-spacing:-.02em;font-size:14px;font-weight:730;line-height:1;color:var(--bj-hot);padding:0 12px;gap:7px;z-index:2}
#bj-logo:before{content:"";width:10px;height:12px;background:currentColor;clip-path:polygon(50% 0,65% 35%,100% 50%,65% 65%,50% 100%,35% 65%,0 50%,35% 35%)}
#bj-head{position:fixed;top:calc(var(--bj-top) - 43px);inset-inline:0;height:43px;z-index:9993;background:var(--bj-bg);border-bottom:1px solid var(--bj-line)}
#bj-head #bj-logo{font-size:16px}
#bj-bar{position:fixed;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;left:50%;transform:translateX(-50%);bottom:calc(10px + var(--bj-safe));z-index:9994;width:min(444px,calc(100% - 24px));height:64px;box-sizing:border-box;border:1px solid var(--bj-line);background:var(--bj-paper);border-radius:24px;padding:5px;box-shadow:0 4px 20px #23170d0d}
#bj-bar button{flex-direction:column;gap:3px;min-width:0;padding:3px;font-size:13px;line-height:16px;font-weight:620;color:var(--bj-mid);border-radius:18px}
#bj-bar button[aria-current=page]{background:var(--bj-tint);color:var(--bj-hot);font-weight:750}
#bj-page{position:fixed;inset:var(--bj-top) 0 0;background:var(--bj-bg);color:var(--bj-fg);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;z-index:9980;padding:0 0 var(--bj-bottom);font-size:15px}
#bj-page>section{box-sizing:border-box;margin:0 auto;padding:clamp(20px,4vw,36px) clamp(16px,4vw,32px);max-width:748px}
#bj-page h1{font-size:27px;font-weight:760;letter-spacing:-.05em;line-height:1.3;margin:0 0 24px;color:inherit}
#bj-page .bj-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
#bj-page .bj-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 20px}
#bj-page button.bj-tile{justify-content:flex-start;gap:11px;min-height:66px;min-width:0;padding:13px 16px;background:var(--bj-paper);border:1px solid var(--bj-line);border-radius:17px;font-size:15px;text-align:left;font-weight:650;letter-spacing:-.02em;overflow-wrap:anywhere}
#bj-page button.bj-tile:after{content:"›";font-weight:400;font-size:20px;line-height:1;color:var(--bj-mid);margin-left:auto}
#bj-page svg{flex:none;color:var(--bj-hot)}
#bj-page details{border-top:1px solid var(--bj-line)}
#bj-page summary{font-size:15px;font-weight:680;cursor:pointer;padding:18px 4px;list-style:revert}
#bj-page p{font-size:15px;color:var(--bj-mid);line-height:1.65;margin:12px 0 18px}
#bj-page .bj-action{background:var(--bj-tint);color:var(--bj-hot);font-size:14px;border-radius:24px;padding:0 17px;font-weight:680;min-height:44px}
#bj-page .bj-empty{display:flex;flex-direction:column;align-items:center;text-align:center;margin:clamp(48px,15vh,160px) auto 0}
#bj-page .bj-empty>svg{width:38px;height:38px}
#bj-page .bj-empty h2{font-size:19px;color:var(--bj-fg);margin:18px 0 0}
#bj-page .bj-chat{display:flex;justify-content:space-between;gap:14px;text-align:left;width:100%;border-bottom:1px solid var(--bj-line);font-size:16px;font-weight:650;min-height:68px;padding:12px 3px}
#bj-page .bj-chat span{overflow-wrap:anywhere}
#bj-page small{display:block;font-size:13px;color:var(--bj-mid);font-weight:500;margin-top:4px}
#bj-page .bj-chat>small{white-space:nowrap}
#bj-page [hidden],#bj-bar[hidden],#bj-page[hidden],#bj-head[hidden],#bj-logo[hidden]{display:none!important}
#bj-bar button:focus-visible,#bj-page button:focus-visible,#bj-logo:focus-visible{outline:2px solid var(--bj-hot);outline-offset:-2px}
@media(max-width:500px){#bj-page button.bj-tile{font-size:14px;padding:12px 10px;gap:8px;min-height:60px}#bj-page .bj-grid{gap:8px}#bj-page h1{font-size:24px}}
@media(max-width:330px){#bj-page .bj-grid{grid-template-columns:1fr}}
@media(hover:hover){#bj-page button:hover,#bj-bar button:hover{background:var(--bj-tint)}#bj-logo:hover{text-decoration:underline;text-underline-offset:4px}}
html[bj-detail] [data-app-root] > div:not([data-duo-drawer]):has(> [data-lumiverse-surface=viewport-drawer]){inset:var(--bj-top) 0 var(--bj-bottom)!important;transform:none!important;transition:none!important;width:100%!important;max-width:none!important;background:var(--bj-bg)!important}
html[bj-detail] [data-lumiverse-surface=viewport-drawer]{width:100%!important;max-width:none!important;min-width:0!important;box-shadow:none!important;border:none!important;background:var(--bj-bg)!important;transition:none!important}
html[bj-detail] [data-lumiverse-surface=viewport-drawer]>:is([data-spindle-mount=sidebar],[role=separator]){display:none!important}
html[bj-detail] [data-lumiverse-surface=viewport-drawer]>:has([data-spindle-mount=drawer_header_actions]){width:100%!important;max-width:940px!important;margin:auto!important;height:100%!important}
html[bj-detail] [data-lumiverse-surface=viewport-drawer] [class*=panelHeader]:has(>[class*=headerActions])>button:last-child{order:-1}
html[bj-detail] [data-lumiverse-surface=viewport-drawer] [class*=panelHeader]:has(>[class*=headerActions])>button:last-child:before{content:'‹';font-size:26px}
html[bj-detail] [data-lumiverse-surface=viewport-drawer] [class*=panelHeader]:has(>[class*=headerActions])>button:last-child svg{display:none}
html[bj-active] body>[bj-list]{bottom:var(--bj-bottom)!important;max-height:calc(100% - var(--bj-bottom))!important}
html[bj-active] body>[bj-list]>[role=dialog]{max-height:100%!important}
html[bj-active] body>[bj-preferences]{inset:var(--bj-top) 0 var(--bj-bottom)!important;padding:0!important;background:var(--bj-bg)!important}
html[bj-active] body>[bj-preferences]>div{box-sizing:border-box;width:100%!important;height:100%!important;max-height:100%!important;max-width:1100px!important;box-shadow:none!important;border:none!important;border-radius:0!important}

/* Always reachable with the other group closed. */
html[bj-active] #bj-page>section>.bj-quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 18px}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile{
  display:flex;align-items:center;justify-content:center;gap:9px;min-height:54px;margin:0;padding:10px 6px;
  background:var(--bj-tint);color:var(--bj-hot);border:1px solid var(--bj-line);border-radius:15px;line-height:1.4;
  font-size:clamp(14px,calc(15px * var(--lumiverse-font-scale,1)),18px);font-weight:600;cursor:pointer}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile:only-child{grid-column:1/-1}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile:before,html[bj-active] #bj-page>section>.bj-quick>button.bj-tile:after{display:none;content:none}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile>svg{background:none;color:inherit;padding:0;width:21px;height:21px;stroke-width:1.8}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile:hover{border-color:currentColor}
html[bj-active] #bj-page>section>.bj-quick>button.bj-tile:active{opacity:.75}
html[bj-active] #bj-page .bj-empty::before,html[bj-active] [data-component=LandingPageMain] [class*=emptyState] > div[class*=emptyIcon]{display:none!important;content:none!important}
@media(max-width:300px){html[bj-active] #bj-page>section>.bj-quick{grid-template-columns:minmax(0,1fr)}}
`
  doc.head.append(theme,style)
  // Keep the saved theme intact. Suspend only the known 2.2 navigation rules while mounted.
  let oldSheet=null
  function syncTheme(){
    const s=doc.getElementById('lumiverse-user-css')
    if(oldSheet){oldSheet.disabled=false;oldSheet=null}
    theme.textContent=''
    if(!s?.sheet||s.sheet.disabled)return
    const css=s.textContent||''
    const start=css.indexOf('/* 대화방을 벗어나면 이동 바가')
    const last=css.indexOf('content:"캐릭터"; display:grid;',start)
    const end=css.indexOf('}',last)
    if(css.includes('별지 홈 2.2')&&start>0&&last>start&&end>last){
      theme.textContent=css.slice(0,start)+css.slice(end+1)
      oldSheet=s.sheet
      oldSheet.disabled=true
    }
  }
  syncTheme()
  const cssObserver=new MutationObserver(records=>{
    if(records.some(r=>r.target.id==='lumiverse-user-css'||Array.from(r.addedNodes).some(n=>n.id==='lumiverse-user-css')))syncTheme()
  })
  cssObserver.observe(doc.head,{subtree:true,childList:true})
  const bar=node('nav'),head=node('header'),page=node('main'),logo=button('Lumiverse',home)
  bar.id='bj-bar';head.id='bj-head';page.id='bj-page';logo.id='bj-logo'
  bar.setAttribute('aria-label','주요 화면')
  logo.title='홈으로'
  logo.setAttribute('aria-label','Lumiverse 홈으로')
  for(const ev of ['pointerdown','mousedown','dblclick'])logo.addEventListener(ev,e=>e.stopPropagation())
  page.hidden=head.hidden=bar.hidden=true
  const tabs=[['home','홈',home],['room','대화방',latest],['settings','설정',settings]]
  for(const [id,name,fn] of tabs){
    const b=button('',fn)
    b.dataset.tab=id
    b.append(icon(id),node('span','',name))
    bar.append(b)
  }
  doc.body.append(page,head,bar)
  const drawer='[data-lumiverse-surface="viewport-drawer"]'
  const tabSel='[data-spindle-mount=sidebar] button[data-tab-id]'
  const dlgSel='body > div > [role=dialog]:is([aria-label^="채팅 이어하기"],[aria-label^="Resume Chat"],[aria-label="채팅 관리"],[aria-label="Manage Chats"],[aria-label="모든 채팅 검색"],[aria-label="Search all chats"])'
  const hash=()=>location.hash==='#byeolji-settings'?'settings':location.hash==='#byeolji-rooms'?'room':''
  const isChat=()=>/^\/chat\/[^/]+/.test(location.pathname)
  let active='',detail=false,opening=false,alive=true,frame=0,request=0,prevPath='',previousOpen=false,focusTab='',prefs=false
  const attr=(name,v)=>{if(root.hasAttribute(name)!==!!v)root.toggleAttribute(name,!!v)}
  const isOpen=()=>!!q('[class*=wrapperOpen] > '+drawer)
  const dismissDrawer=()=>q('[data-spindle-mount=drawer_header_actions]')?.parentElement?.nextElementSibling?.click()
  const general=()=>q('[data-spindle-mount=sidebar_bottom] + button')
  function closePanels(){
    if(isOpen())dismissDrawer()
    const dlg=q(dlgSel)
    const close=dlg&&all('button',dlg).find(b=>/^(닫기|Close)$/.test(b.getAttribute('aria-label')||b.title))
    if(close)close.click()
    else if(dlg)doc.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
    const modal=q('[bj-preferences]')
    if(modal)modal.click()
    detail=opening=prefs=false
    attr('bj-detail',false)
  }
  function changeHash(mode,replace=false){
    const next=location.pathname+location.search+(mode?'#byeolji-'+(mode==='settings'?'settings':'rooms'):'')
    if(next===location.pathname+location.search+location.hash)return
    const state=history.state||{}
    if(replace)history.replaceState(state,'',next)
    else history.pushState({...state,idx:(state.idx||0)+1},'',next)
  }
  function leave(){
    request++
    closePanels()
    if(hash())changeHash('',true)
    active=''
    page.hidden=true
    page.replaceChildren()
    attr('bj-cover',false)
  }
  async function route(id,params){
    leave()
    try{
      if(!host?.invoke)throw Error('no host router')
      await host.invoke({kind:'route',id},params)
    }catch{
      if(!alive)return
      const path=id==='/chat/:chatId'?'/chat/'+encodeURIComponent(params.chatId):id
      history.pushState({idx:(history.state?.idx||0)+1},'',path)
      window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}))
    }
    schedule()
  }
  function home(){
    route('/')
    const el=q('[data-component=LandingPage]')
    if(el)el.scrollTop=0
  }
  function show(mode){
    const body=node('section')
    page.replaceChildren(body)
    page.hidden=false
    page.scrollTop=0
    page.setAttribute('aria-label',mode==='settings'?'설정':'대화방')
    active=mode
    if(mode==='settings')renderSettings(body)
    else renderRooms(body)
    schedule()
  }
  function settings(){
    request++
    closePanels()
    changeHash('settings',!!hash())
    show('settings')
  }
  const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(id)
  async function latest(){
    const ticket=++request
    if(hash()==='room'){show('room');return}
    let id
    try{const result=await ctx.chats.listRecent({limit:1,sort:'recent',direction:'desc'});id=result.data[0]?.id}catch{}
    if(!alive||ticket!==request)return
    if(validId(id)){route('/chat/:chatId',{chatId:id});return}
    closePanels()
    changeHash('room',!!hash())
    show('room')
  }
  async function renderRooms(body){
    const row=node('div','bj-row')
    row.append(node('h1','','대화방'))
    body.append(row)
    const ticket=++request
    const info=node('div','bj-empty')
    info.append(icon('room'),node('p','','최근 대화를 불러오는 중…'))
    body.append(info)
    try{
      const r=await ctx.chats.listRecent({limit:60,sort:'recent',direction:'desc'})
      if(!alive||request!==ticket||!body.isConnected)return
      if(!Array.isArray(r.data))throw Error('Unavailable')
      if(!r.data.length){
        info.replaceChildren(icon('room'),node('h2','','아직 대화방이 없어요'),node('p','','캐릭터를 선택해 첫 대화를 시작하세요.'),button('캐릭터 선택',()=>route('/characters'),'bj-action'))
      }else{
        info.remove()
        for(const item of r.data){
          if(!validId(item.id))continue
          const b=button('',()=>route('/chat/:chatId',{chatId:item.id}),'bj-chat')
          const title=node('span','',item.character_name||item.name||'대화방')
          if(item.name&&item.name!==item.character_name)title.append(node('small','',item.name))
          b.append(title,node('small','',(item.message_count||0)+'개 메시지'))
          body.append(b)
        }
      }
    }catch{
      if(alive&&ticket===request)info.replaceChildren(icon('room'),node('p','','최근 대화를 불러오지 못했어요.'),button('채팅 목록으로',home,'bj-action'))
    }
  }
  function renderSettings(body){
    body.append(node('h1','','설정'))
    const quick=node('div','bj-quick')
    quick.setAttribute('role','group')
    quick.setAttribute('aria-label','테마와 확장 기능')
    const grid=node('div','bj-grid'),more=node('details'),sub=node('div','bj-grid')
    const items=all(tabSel).map(b=>({id:b.dataset.tabId,label:b.title||b.textContent.trim(),b}))
    const shortcuts=new Map([['theme','테마'],['spindle','확장 기능']])
    const main=['characters','personas','loom','connections','books','lorebook','receipt','settings']
    const names=['캐릭터','페르소나','프리셋','연결','루미북스','월드북','영수증','앱 설정']
    const key=t=>/lumibooks|루미북스/i.test(t.label+' '+t.id)?'books':/receipt|영수증/i.test(t.label+' '+t.id)?'receipt':t.id
    function tile(parent,name,id,t){
      const b=button('',()=>openTab(id,t),'bj-tile')
      b.dataset.key=id
      b.append(icon(id),node('span','',name))
      parent.append(b)
    }
    for(const [id,label] of shortcuts){
      const item=items.find(x=>x.id===id)
      if(item)tile(quick,label,id,item)
    }
    if(quick.children.length)body.append(quick)
    main.forEach((id,i)=>{
      const t=items.find(x=>key(x)===id)
      if(t||id==='settings')tile(grid,names[i],id,t)
    })
    const extra=items.filter(t=>!shortcuts.has(t.id)&&!main.includes(key(t)))
    for(const t of extra)tile(sub,t.label,t.id,t)
    more.append(node('summary','','기타 메뉴  ·  '+extra.length),sub)
    body.append(grid)
    if(extra.length)body.append(more)
    if(!items.length)body.append(button('메뉴 새로고침',settings,'bj-action'))
  }
  function openTab(id,item){
    focusTab=id
    if(id==='settings'){
      prefs=true
      general()?.click()
      schedule()
      return
    }
    const b=item?.b?.isConnected?item.b:all(tabSel).find(n=>n.dataset.tabId===item?.id)
    if(!b){settings();return}
    opening=true;detail=true
    attr('bj-detail',true)
    page.hidden=true
    b.click()
    schedule()
    window.setTimeout(()=>{
      if(!alive||!opening)return
      opening=false
      if(!isOpen()){detail=false;page.hidden=false;attr('bj-detail',false)}
      schedule()
    },650)
  }
  function schedule(){
    if(alive&&!frame)frame=requestAnimationFrame(refresh)
  }
  function refresh(){
    frame=0
    if(!alive)return
    const app=q('[data-app-root]')
    const valid=!!app&&/^(?:\/|\/(?:chat|characters)(?:\/.*)?)$/.test(location.pathname)
    const drag=valid&&q('[data-component=DesktopPwaTitlebar] [data-part=drag-region]')
    const mobile=valid&&(!drag||!drag.getClientRects().length)
    const holder=mobile?head:drag
    if(holder&&logo.parentNode!==holder)holder.append(logo)
    logo.hidden=!valid
    head.hidden=!mobile
    attr('bj-mobile',mobile)
    attr('bj-active',valid)
    if(!valid){bar.hidden=page.hidden=true;attr('bj-dock',false);return}
    const open=isOpen(),m=hash(),dialog=q(dlgSel)
    const path=location.pathname
    if(prevPath&&prevPath!==path){
      request++
      if(!m&&active){active='';page.replaceChildren();page.hidden=true}
      if(!m&&detail)closePanels()
    }
    prevPath=path
    if(dialog&&!dialog.parentElement.hasAttribute('bj-list'))dialog.parentElement.setAttribute('bj-list','')
    if(prefs){
      const button=q('body > div > div[data-liquid-glass-surface] button:is([aria-label="설정 가이드 열기"],[aria-label="Open settings guide"],[title="Open settings guide"])')
      const dialog=button?.closest('div[data-liquid-glass-surface]')||all('body > div > div[data-liquid-glass-surface]').find(d=>/^(설정|Settings)$/i.test(q('h2',d)?.textContent||''))
      if(dialog)dialog.parentElement.setAttribute('bj-preferences','')
    }
    if(active!==m){
      if(active){closePanels();page.hidden=true;page.replaceChildren()}
      active=''
      if(m)show(m)
    }
    if(detail&&open)opening=false
    if(detail&&!open&&previousOpen&&!opening){
      detail=false
      if(m==='settings'){
        page.hidden=false
        const b=all('button',page).find(t=>t.dataset.key===focusTab)
        b?.focus({preventScroll:true})
      }
    }
    previousOpen=open
    attr('bj-detail',detail)
    page.hidden=!m||detail
    attr('bj-cover',!!m)
    const dock=!!m||!isChat()||!!dialog||open
    bar.hidden=!dock
    attr('bj-dock',dock)
    const current=m||(dialog?'room':path==='/'?'home':'')
    for(const b of bar.children){
      if(current===b.dataset.tab)b.setAttribute('aria-current','page')
      else b.removeAttribute('aria-current')
    }
  }
  const observer=new MutationObserver(records=>{
    if(records.some(r=>r.type==='childList'&&!page.contains(r.target)||r.type==='attributes'&&r.target.firstElementChild&&r.target.querySelector(':scope > [data-lumiverse-surface=viewport-drawer]')))schedule()
  })
  observer.observe(doc.body,{subtree:true,childList:true})
  const watchWrapper=()=>{const wrap=q(drawer)?.parentElement;if(wrap)observer.observe(wrap,{attributes:true,attributeFilter:['class'],childList:true})}
  watchWrapper()
  const unwatch=ctx.ui?.events?.onDrawerChange?.(schedule)
  const onHistory=()=>{request++;schedule()}
  function onKey(e){
    if(e.key!=='Escape'||e.defaultPrevented||!hash()||detail||q('body > div > div[data-liquid-glass-surface]'))return
    leave();schedule()
  }
  window.addEventListener('popstate',onHistory)
  window.addEventListener('hashchange',schedule)
  window.addEventListener('resize',schedule)
  window.addEventListener('keydown',onKey)
  refresh()
  return ()=>{
    alive=false
    if(frame)cancelAnimationFrame(frame)
    unwatch?.()
    observer.disconnect();cssObserver.disconnect()
    window.removeEventListener('popstate',onHistory)
    window.removeEventListener('hashchange',schedule)
    window.removeEventListener('resize',schedule)
    window.removeEventListener('keydown',onKey)
    if(hash())changeHash('',true)
    for(const n of [theme,style,bar,page,logo,head])n.remove()
    if(oldSheet)oldSheet.disabled=false
    for(const k of ['bj-active','bj-mobile','bj-detail','bj-cover','bj-dock'])root.removeAttribute(k)
    for(const el of all('[bj-list],[bj-preferences]')){el.removeAttribute('bj-list');el.removeAttribute('bj-preferences')}
  }
}

// Byeolji 3.2  12163                                                                                                                                                                                              
