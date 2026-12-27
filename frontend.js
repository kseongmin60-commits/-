// Byeolji Navigation • UI 5.21.2. Local UI only. Uses the host's own router and editors.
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
    search:'M20 20l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    more:'M4 12h.01m7.99 0h.01m7.99 0h.01',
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
  const toolsRowCSS='html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left])'
  const inputCSS='html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea]'
  const profileCSS='html[bj-active] .connections-stack [data-component=ConnectionItem]'
  const connectCSS='html[bj-active] .connections-stack'
  const noticeCSS='html[bj-active] body>div>[role=alert][class*=toast]'
  const settingsCSS='html[bj-active] [data-lumiverse-surface=viewport-drawer]'
  const sheetCSS='html[bj-detail] [data-lumiverse-surface=viewport-drawer]'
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
${sheetCSS}{width:100%!important;max-width:none!important;min-width:0!important;box-shadow:none!important;border:none!important;background:var(--bj-bg)!important;transition:none!important}
${sheetCSS}>:is([data-spindle-mount=sidebar],[role=separator]){display:none!important}
${sheetCSS}>:has([data-spindle-mount=drawer_header_actions]){width:100%!important;max-width:940px!important;margin:auto!important;height:100%!important}
${sheetCSS} [class*=panelHeader]:has(>[class*=headerActions])>button:last-child{order:-1}
${sheetCSS} [class*=panelHeader]:has(>[class*=headerActions])>button:last-child:before{content:'‹';font-size:26px}
${sheetCSS} [class*=panelHeader]:has(>[class*=headerActions])>button:last-child svg{display:none}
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
/* Navigation interface 4.0 */
html[bj-active] #bj-page .bj-find{display:flex;align-items:center;gap:10px;background:var(--by4-muted-bg,var(--bj-paper));min-height:46px;border-radius:15px;padding:0 14px;border:1px solid var(--bj-line);margin:0 0 17px}
html[bj-active] #bj-page .bj-find svg{color:var(--bj-mid);width:18px;height:18px}
html[bj-active] #bj-page .bj-find input{appearance:auto;outline:none;flex:1;min-width:0;padding:8px 0;font:inherit;background:none;color:var(--bj-fg);border:none;box-shadow:none;line-height:1.45}
html[bj-active] #bj-page .bj-find:focus-within{border-color:var(--bj-hot)}
html[bj-active] #bj-page .bj-cap{font-size:14px;line-height:1.5;font-weight:700;color:var(--bj-mid);letter-spacing:-.01em;margin:15px 0 2px;padding:0 3px}
html[bj-active] #bj-page .bj-cap+.bj-grid{margin-bottom:10px}
html[bj-active] #bj-page .bj-grid .bj-tile{min-height:51px}
html[bj-active] #bj-page .bj-count{font-weight:400;font-size:13px;margin-left:auto;margin-right:12px}
html[bj-active] #bj-page .bj-none{text-align:center;padding:28px 8px}
html[bj-active] #bj-page [hidden][hidden],html[bj-active] #bj-head [hidden]{display:none!important}
html[bj-active] #bj-head .bj-inchat{position:absolute;right:10px;top:1px;padding:0 10px;font-weight:600;font-size:14px;height:41px;color:var(--bj-hot)}
html[bj-active] #bj-tray{position:fixed;inset:auto 0 0;margin:0 auto;padding:0;width:min(100%,540px);max-width:none;background:var(--bj-paper);color:var(--bj-fg);border:0;border-radius:24px 24px 0 0;box-shadow:0 -6px 40px #10172e17;max-height:calc(100dvh - var(--bj-top) - 12px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box}
html[bj-active] #bj-tray::backdrop{background:rgba(11,20,44,.38)}
#bj-tray section{padding:10px 20px calc(20px + var(--bj-safe,0px))}
#bj-tray .bj-tray-head{display:flex;align-items:center;justify-content:space-between;padding:5px 0 15px;position:sticky;top:0;z-index:1;background:var(--bj-paper)}
#bj-tray .bj-tray-head h2{margin:0;color:var(--bj-fg);font:700 20px/1.4 var(--by4-f,system-ui);letter-spacing:-.02em}
#bj-tray button{appearance:none;font-family:inherit;cursor:pointer;color:inherit;min-height:44px;padding:8px 12px;border:0;border-radius:14px;line-height:1.45}
#bj-tray .bj-dismiss{background:none;color:var(--bj-hot);font-size:15px}
#bj-tray .bj-tray-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#bj-tray .bj-choice{min-height:49px;font-size:clamp(14px,calc(15px * var(--lumiverse-font-scale,1)),20px);word-break:keep-all;overflow-wrap:anywhere;background:var(--by4-muted-bg,var(--bj-tint));color:var(--bj-fg)}
#bj-tray .bj-choice.bj-on,#bj-tray .bj-choice:active{background:var(--bj-tint);color:var(--bj-hot);font-weight:700}
#bj-tray button:disabled{opacity:.48;cursor:default}
html[bj-active] [data-component=InputArea] .bj-tools,html[bj-active] [data-spindle-mount=chat_top_dock] .bj-jump,html[bj-active] [data-component=LandingPageTabs] button.bj-view-toggle{
 display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;gap:5px;min-width:42px;min-height:40px;padding:0 11px;
 background:var(--by4-muted-bg,var(--bj-tint));border-radius:14px;border:0;font-family:inherit;color:var(--bj-mid);font-size:14px;font-weight:500;cursor:pointer
}
html[bj-active] [data-component=LandingPageTabs] button.bj-view-toggle{height:47px;width:47px;border-radius:15px;order:1}
html[bj-active] [data-component=LandingPageTabs] button.bj-view-toggle[aria-expanded=true]{background:var(--bj-tint);color:var(--bj-hot)}
html[bj-active] [data-component=LandingPageTabs]:has(>.bj-view-toggle)>div:has(>input){flex:1 1 0%;min-width:0}
html[bj-active] [data-component=LandingPageTabs]:has(>.bj-view-toggle)>:is(div:has(>button[aria-haspopup=menu]),button:not(.bj-view-toggle)){order:3}
html[bj-active] [data-component=LandingPageTabs]:has(>.bj-view-toggle[aria-expanded=false])>:is(div:has(>button[aria-haspopup=menu]),button:not(.bj-view-toggle)){display:none!important}
html[bj-active] [data-component=LandingPageTabs]:has(>.bj-view-toggle[aria-expanded=true])::after{content:"";flex:0 0 100%;height:0;order:2}
@media(max-width:700px){
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories){display:flex!important;flex-direction:row!important;flex:0 0 auto!important;width:100%!important;max-width:none!important;min-height:52px!important;height:auto!important;box-sizing:border-box!important;padding:6px 15px!important;border:none;background:var(--bj-paper)}
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories)>button:not(.bj-categories){display:none!important}
 html[bj-active] .bj-categories{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:42px;font-size:15px;color:var(--bj-fg);background:var(--by4-muted-bg,var(--bj-tint));border:none;border-radius:12px;width:100%;padding:8px 12px;text-align:left}
 html[bj-active] .bj-categories:after{content:"항목 변경";font-size:13px;color:var(--bj-hot)}
}
@media(min-width:701px){html[bj-active] .bj-categories{display:none}}
@media(max-height:510px){html[bj-active] #bj-tray{max-height:calc(100dvh - 10px)}}

/* 5.1 – room only. No changes to the user's stored theme. */
html[bj-reader]{--bj51-paw:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Ccircle%20cx%3D%224.5%22%20cy%3D%2210%22%20r%3D%222.25%22%2F%3E%3Ccircle%20cx%3D%229.4%22%20cy%3D%225.9%22%20r%3D%222.35%22%2F%3E%3Ccircle%20cx%3D%2214.6%22%20cy%3D%225.9%22%20r%3D%222.35%22%2F%3E%3Ccircle%20cx%3D%2219.5%22%20cy%3D%2210%22%20r%3D%222.25%22%2F%3E%3Cpath%20d%3D%22M12%2010c-2.8%200-6.7%204.7-6.7%207.4%200%202.5%202%203.4%204.3%202.8a10%2010%200%200%201%204.8%200c2.3.6%204.3-.3%204.3-2.8C18.7%2014.7%2014.8%2010%2012%2010Z%22%2F%3E%3C%2Fsvg%3E");--b5-top:max(env(safe-area-inset-top,0px),var(--app-interactive-safe-top,0px));--b5-line:var(--by4-edge,var(--bj-line));--b5-bg:var(--by4-paper,var(--bj-paper));--b5-ink:var(--by4-ink,var(--bj-fg));--b5-quiet:var(--by4-soft,var(--bj-mid));--b5-hot:var(--by4-accent,var(--bj-hot));--b5-font:var(--by4-f,system-ui,sans-serif);--b5-h:64.3px;--bj63-icon:#adb2bb}
html[bj-reader][bj-mobile] [data-app-root]{padding-top:var(--b5-top)!important}
html[bj-reader] #bj-head{top:var(--b5-top);background:var(--b5-bg);box-shadow:0 5px 22px #10172e0c;transition:opacity .15s,transform .18s}
html[bj-reader]:not([bj-peek]) #bj-head{visibility:hidden!important;opacity:0;pointer-events:none!important;transform:translateY(-110%)}
html[bj-reader]:not([bj-peek]) [data-part=drag-region] #bj-logo{visibility:hidden!important}
html[bj-reader] [data-spindle-mount=chat_top_dock]>[class*=nativeDockActions],
html[bj-reader] [data-spindle-mount=chat_top_dock]:has(>[class*=nativeDockActions]):not(:has(>:not([class*=nativeDockActions]):not(:empty))){display:none!important}
html[bj-reader] [data-component=ChatView] button[class*=portraitTab]{display:none!important}
html[bj-reader] [data-component=ChatView] [class*=portraitSide]:has(>button[class*=portraitTab][aria-expanded=false]){width:0!important;min-width:0!important;flex-basis:0!important;pointer-events:none!important}
html[bj-reader] [data-component=ChatView] [class*=panelOuterMobile] > [class*=panel]{box-sizing:border-box!important;padding-top:calc(var(--b5-top) + 56px)!important;overflow-y:auto!important}
html[bj-reader] [class*=panelOuterMobile] button[class*=closeBtn]{top:calc(var(--b5-top) + 8px)!important;width:40px!important;height:40px!important}
html[bj-reader] [class*=panelOuterMobile] [class*=frame] img[class*=avatarImg]{object-fit:contain!important;object-position:center!important;transform:none!important}
.bj5-pair,.bj51-model{display:none!important}
html[bj-reader] #bj-tray .bj-tray-items button{border-radius:15px}
html[bj-reader] #bj-tray .bj-tray-items button:nth-child(-n+2){background:var(--bj-tint);color:var(--bj-hot);font-weight:650}
@media (max-height:580px){html[bj-reader]{--b5-h:51.65px}}
@media (max-height:440px){html[bj-reader]{--b5-h:50px}}
@media (max-height:320px){html[bj-reader]{--b5-h:46.55px}}
@media (prefers-reduced-motion:reduce){html[bj-reader] #bj-head{transition:none}}
${inputCSS}{box-sizing:border-box!important;flex-flow:column nowrap!important;align-items:stretch!important;gap:0!important;overflow:visible!important;border:none!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;backdrop-filter:none!important;padding:0 0 max(6px,env(safe-area-inset-bottom,0px))!important}
${inputCSS}:before,${inputCSS}:after{display:none!important}
${inputCSS} > :not([data-spindle-mount]){flex:0 0 auto!important;min-width:0!important}
${inputCSS} > div:has(>[data-spindle-mount=chat_actions]){order:0!important;min-height:0!important;padding:0!important}
${inputCSS} > div:has(>[data-spindle-mount=chat_actions]:empty),
${inputCSS} > div:has(>[data-spindle-mount=chat_actions]) > :not([data-spindle-mount]),
${inputCSS} [data-composer-action=persona] [class*=badge],
${toolsRowCSS}>button[class*=attachBtn]{display:none!important}
/* One writing surface, seven utilities above and a right-aligned send row below. */
${toolsRowCSS}{display:grid!important;grid-template-columns:182px minmax(0,1fr) minmax(0,1fr) 44px!important;grid-template-rows:28px auto 34px!important;align-items:center!important;box-sizing:border-box!important;gap:1px 0!important;width:100%!important;min-width:0!important;padding:3px 10px 7px 10px!important;border:1px solid var(--b5-line)!important;border-radius:21px!important;box-shadow:0 4px 20px #1625480d!important;background:var(--b5-bg)!important}
${toolsRowCSS}:focus-within{border-color:var(--by4-ring,var(--b5-hot))!important}
${toolsRowCSS} > .bj5-pair{display:flex!important;align-items:center!important;gap:0!important;grid-area:1 / 1 / 2 / 2!important;justify-self:start!important;margin:0!important;padding:0!important;height:28px!important;pointer-events:auto}
${toolsRowCSS} > .bj5-pair button,${toolsRowCSS} > button.bj51-model{appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;cursor:pointer!important;border:none!important;box-shadow:none!important;background:none!important;min-width:0!important;margin:0!important;padding:0!important;border-radius:13px!important;touch-action:manipulation;color:var(--b5-quiet)!important;font:550 14px/1.35 var(--b5-font)!important;letter-spacing:-.01em}
${toolsRowCSS} > .bj5-pair button{width:26px!important;height:28px!important;min-height:0!important;flex:0 0 26px!important}
${toolsRowCSS} > .bj5-pair button svg{width:10px!important;height:10px!important;stroke-width:2.05!important;pointer-events:none}
${toolsRowCSS} > .bj5-pair button[hidden]{visibility:hidden!important;pointer-events:none!important}
${toolsRowCSS} > .bj5-pair button:disabled,${toolsRowCSS} > button.bj51-model:disabled{opacity:.55!important}
${toolsRowCSS} > .bj5-pair button:is(:active,[aria-expanded=true]),${toolsRowCSS} > button.bj51-model:is(:active,[aria-expanded=true]){background:var(--bj-tint)!important;color:var(--b5-hot)!important}
${toolsRowCSS} > .bj5-pair button:focus-visible,${toolsRowCSS} > button.bj51-model:focus-visible{outline:2px solid var(--b5-hot)!important;outline-offset:-2px!important}
${toolsRowCSS} > [data-spindle-mount=chat_input_tools_left]{grid-area:1 / 2 / 2 / 3!important;max-width:100%!important}
${toolsRowCSS} > [data-spindle-mount=chat_input_tools_right]{grid-area:1 / 3 / 2 / 4!important;max-width:100%!important;justify-self:end}
${toolsRowCSS} > div:has(>textarea[name=chat-message]){grid-area:2 / 1 / 3 / -1!important;min-height:0!important;min-width:0!important;align-self:stretch!important;width:auto!important;height:auto!important;max-height:none!important;margin:0 5px 0 6px!important;padding:0!important;border:none!important;box-shadow:none!important;background:none!important}
${toolsRowCSS} :is(textarea[name=chat-message],[class*=textareaMirror]){box-sizing:border-box!important;min-height:var(--b5-h)!important;max-height:var(--bj63-max,var(--b5-h))!important;height:var(--bj63-grow,var(--b5-h))!important;width:100%!important;padding:2px 0!important;margin:0!important;font-family:var(--b5-font)!important;font-size:clamp(13.44px,calc(13.86px * var(--lumiverse-font-scale,1)),18.48px)!important;letter-spacing:-.015em!important;line-height:1.44!important}
${toolsRowCSS} textarea[name=chat-message]{overflow-y:auto!important;resize:none!important}
${toolsRowCSS} > button.bj51-model{grid-area:3 / 1 / 4 / 4!important;justify-self:end!important;max-width:100%!important;width:max-content!important;height:34px!important;min-height:34px!important;padding:0 6px 0 9px!important;color:var(--b5-quiet)!important;font-weight:550!important;font-size:clamp(9.5px,calc(9.5px * var(--lumiverse-font-scale,1)),14px)!important}
${toolsRowCSS} > button.bj51-model>span,.bj5-cap strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
${toolsRowCSS} > button.bj51-model:before,${toolsRowCSS} > button.bj51-model:after,${toolsRowCSS} > .bj5-pair button:before,${toolsRowCSS} > .bj5-pair button:after{content:none!important;display:none!important}
${toolsRowCSS} > [class*=sendBtnShell]{grid-area:3 / 4 / 4 / 5!important;justify-self:end!important;align-self:center!important;width:44px!important;height:34px!important;min-height:0!important;min-width:0!important}
${toolsRowCSS} > [class*=sendBtnShell] > button{position:relative!important;width:28px!important;height:28px!important;min-height:28px!important;min-width:28px!important;padding:0!important;border-radius:50%!important;overflow:visible!important;display:grid!important;place-items:center!important}
/* The native hold, queue, spinner and stop graphics stay in place. */
${toolsRowCSS} > [class*=sendBtnShell] > button:not([aria-busy=true],[class*=sendBtnStop],[class*=sendBtnHold],[class*=sendBtnQueueing]) > span[class*=sendBtnIcon]:has(> svg:not([class*=sendBtnSpinner],[class*=loader],[class*=playlist])) > svg{display:none!important}
${toolsRowCSS} > [class*=sendBtnShell] > button:not([aria-busy=true],[class*=sendBtnStop],[class*=sendBtnHold],[class*=sendBtnQueueing]) > span[class*=sendBtnIcon]:has(> svg:not([class*=sendBtnSpinner],[class*=loader],[class*=playlist])):before{content:"";display:block!important;width:16px;height:16px;pointer-events:none;background:currentColor;-webkit-mask:var(--bj51-paw) center/contain no-repeat;mask:var(--bj51-paw) center/contain no-repeat}
@media(max-height:440px){${toolsRowCSS}{padding-top:1px!important;padding-bottom:2px!important;row-gap:0!important;grid-template-rows:26px auto 34px!important}${toolsRowCSS} > .bj5-pair{height:26px!important}}
${inputCSS} > [data-composer-popover][bj5-float]{box-sizing:border-box!important;display:flex!important;flex-direction:column!important;position:absolute!important;inset:auto 0 calc(100% + 6px)!important;width:100%!important;max-height:55dvh!important;height:auto!important;margin:0 auto!important;padding:0!important;overflow:hidden!important;background:var(--b5-bg)!important;border-radius:21px!important;color:var(--b5-ink)!important;border:1px solid var(--b5-line)!important;z-index:50!important;box-shadow:0 16px 64px #0c12372b!important;pointer-events:auto!important;font-family:var(--b5-font)!important}
${inputCSS} > [data-composer-popover][bj5-float][popover]{position:fixed!important;inset:0!important;margin:auto!important;width:min(92vw,450px)!important;max-width:calc(100vw - 22px)!important;max-height:min(74dvh,570px)!important;height:fit-content!important}
${inputCSS} > [data-composer-popover][bj5-float]::backdrop{background:#101a364c}
${inputCSS} > [data-composer-popover][bj5-float] > .bj5-cap{display:flex!important;align-items:center;gap:6px;padding:9px 10px 9px 17px;flex:none;border-bottom:1px solid var(--b5-line)}
${inputCSS} > [data-composer-popover][bj5-float] > .bj5-cap strong{flex:1;font-size:16px;color:var(--b5-ink)}
${inputCSS} > [data-composer-popover][bj5-float] .bj5-cap button{cursor:pointer;padding:0 9px!important;width:auto!important;height:38px!important;min-width:0!important;border-radius:12px!important;border:none!important;background:var(--bj-tint)!important;color:var(--bj-hot)!important;font:600 14px/1.4 var(--b5-font)!important}
${inputCSS} > [data-composer-popover][bj5-float] .bj5-cap [hidden]{display:none!important}
${inputCSS} > [data-composer-popover][bj5-float] > [class*=popoverSlotInner]{min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain;flex:1 1 auto}
${inputCSS} > [data-composer-popover][bj5-float] > [class*=popoverSlotInner]>div{box-sizing:border-box!important;border:0!important;box-shadow:none!important;max-height:none!important;background:transparent!important;padding:12px!important;overflow:visible!important}

/* 5.2 • the handles stay outside the scrolling transcript. */
html[bj-reader] [data-component=InputArea] .bj52-books svg{color:var(--b5-hot)}
html[bj-reader] #bj52-rails,html[bj-reader] #bj52-slide,html[bj-reader] #bj52-note{
 --r-fg:var(--b5-ink);--r-muted:var(--b5-quiet);--r-paper:var(--b5-bg);
 --r-line:color-mix(in srgb,var(--r-fg) 12%,var(--r-paper));
 --r-soft:color-mix(in srgb,var(--bj-brand) 6%,var(--r-paper));
 --r-act:var(--bj-hot);font-family:var(--b5-font);color:var(--r-fg);letter-spacing:-.018em;
}
#bj52-rails[hidden],#bj52-slide[hidden],#bj52-slide [hidden],#bj52-rails [hidden],#bj52-note[hidden],html:not([bj-reader]) :is(#bj52-rails,#bj52-slide,#bj52-note){display:none!important}
#bj52-rails{position:fixed;inset-inline:0;top:var(--r-mid,40%);height:0;pointer-events:none;z-index:37}
#bj52-rails .bj52-moon{display:block;position:absolute;top:0;left:50%;width:76px;height:50px;transform:translate(-50%,-50%);color:color-mix(in srgb,var(--b5-hot) 48%,var(--b5-bg));pointer-events:none;user-select:none}
#bj52-slide{position:fixed;inset:0;z-index:92;background:#09142d38;display:flex;isolation:isolate;overscroll-behavior:contain;animation:bj52-fade .14s ease-out}
#bj52-slide *{box-sizing:border-box}
#bj52-slide[data-side=right]{justify-content:flex-end}
#bj52-slide .bj52-panel{--slide-start:-100%;display:flex;flex-flow:column nowrap;width:min(88%,382px);max-height:100%;outline:0;overflow:hidden;padding:calc(12px + var(--b5-top)) 17px calc(18px + var(--bj-safe)) max(17px,env(safe-area-inset-left,0px));border-radius:0 23px 23px 0;box-shadow:0 0 38px #0c14371c;background:var(--r-paper);animation:bj52-enter .2s cubic-bezier(.2,.7,.2,1)}
#bj52-slide[data-side=right] .bj52-panel{--slide-start:100%;border-radius:23px 0 0 23px;padding-right:max(17px,env(safe-area-inset-right,0px))}
@keyframes bj52-enter{from{transform:translateX(var(--slide-start))}to{transform:none}}
@keyframes bj52-fade{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#bj52-slide,#bj52-slide .bj52-panel{animation:none}}
#bj52-slide .bj52-title{display:flex;align-items:center;justify-content:space-between;flex:none;margin-bottom:14px}
#bj52-slide h2{margin:0;color:inherit;font:730 21px/1.45 var(--b5-font);letter-spacing:-.04em}
#bj52-slide button,#bj52-slide input{appearance:none;margin:0;box-shadow:none;outline-offset:1px;background:transparent;color:inherit;font:inherit;padding:0;letter-spacing:inherit;border:none}
#bj52-slide button{cursor:pointer;touch-action:manipulation;min-height:42px;display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:13px;font-size:14px}
#bj52-slide :is(input,button):focus-visible,#bj52-rails button:focus-visible{outline:2px solid var(--r-act)}
#bj52-slide button:disabled{opacity:.45;cursor:default}
#bj52-slide :is(.bj52-x,.bj52-step){width:42px;flex:none;background:var(--r-soft);color:var(--r-act)}
#bj52-slide button:not(:disabled):active{background:var(--bj-tint);color:var(--r-act)}
#bj52-slide button svg{width:18px;height:18px;flex:none}
#bj52-slide input{font-size:16px;min-width:0;width:100%;height:46px;border-radius:14px;padding:0 12px;background:var(--r-soft);border:1px solid var(--r-line)}
#bj52-slide input::placeholder{color:var(--r-muted);opacity:.78}
#bj52-slide .bj52-search{display:flex;align-items:center;gap:7px;flex:none;padding-left:12px;background:var(--r-soft);border-radius:14px;margin-bottom:14px}
#bj52-slide .bj52-search input{border:0;background:transparent;padding-left:2px}
#bj52-slide .bj52-search svg{width:17px;color:var(--r-muted);flex:none}
#bj52-slide .bj52-scroll{overflow-y:auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin;padding:2px 2px 16px;flex:1 1 auto}
#bj52-slide .bj52-chat{display:flex;align-items:center;justify-content:flex-start;text-align:left;gap:12px;width:100%;min-height:70px;padding:11px 10px;margin:0 0 3px;border-radius:16px}
#bj52-slide .bj52-chat[aria-current=true]{background:var(--r-soft);color:var(--r-act)}
#bj52-slide .bj52-avatar{width:39px;height:39px;flex:none;background:var(--bj-tint);border-radius:50%;color:var(--r-act);display:grid;place-items:center;font-size:16px;font-weight:650}
#bj52-slide .bj52-copy{flex:1;min-width:0;overflow:hidden}
#bj52-slide .bj52-copy :is(strong,small){display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left}
#bj52-slide .bj52-copy strong{font-size:16px;font-weight:650;line-height:1.5}
#bj52-slide small{display:block;color:var(--r-muted);font-size:13px;line-height:1.5;margin-top:3px;overflow-wrap:anywhere}
#bj52-slide .bj52-identity{display:flex;gap:13px;align-items:center;padding:14px 4px 21px;border-bottom:1px solid var(--r-line)}
#bj52-slide .bj52-identity .bj52-avatar{width:48px;height:48px;font-size:20px}
#bj52-slide .bj52-identity strong{font-size:18px}
#bj52-slide .bj52-label{display:block;margin:23px 0 9px;font-size:14px;font-weight:650;color:var(--r-fg)}
#bj52-slide .bj52-line{display:flex;gap:8px;align-items:center;justify-content:space-between}
#bj52-slide .bj52-primary{padding:0 15px;flex:none;background:var(--by4-ink-btn,var(--bj-hot));color:var(--by4-on,var(--b5-bg));font-weight:600;height:45px}
#bj52-slide .bj52-notice{font-size:13px;line-height:1.6;color:var(--r-muted);white-space:pre-line;margin:9px 0;overflow-wrap:anywhere}
#bj52-slide .bj52-notice:empty{display:none}
#bj52-slide .bj52-notice[data-error]{color:var(--lumiverse-danger,#ab4452)}
#bj52-slide .bj52-ref{width:100%;color:var(--r-act);background:var(--r-soft);margin-top:7px}
#bj52-slide .bj52-sample{background:var(--r-soft);padding:15px 14px;border-radius:16px;margin:13px 0 6px;word-break:keep-all;overflow-wrap:anywhere;line-height:1.65}
#bj52-slide .bj52-reset{padding:0 4px;color:var(--r-act);font-size:13px}
#bj52-slide .bj52-step{font-size:22px}
#bj52-slide .bj52-number{font-variant-numeric:tabular-nums;font-size:16px}
#bj52-note{position:fixed;bottom:calc(var(--bj-safe) + 20px);left:50%;transform:translateX(-50%);z-index:10010;max-width:min(90vw,448px);width:max-content;box-sizing:border-box;padding:12px 16px;border-radius:16px;background:var(--r-paper);border:1px solid var(--r-line);font-size:14px;box-shadow:0 6px 25px #1a21311a;pointer-events:none}
html[bj52-size][bj-reader] body [data-component=MessageList] [data-message-id] :is([data-component=MessageContent],[data-message-prose],[class*=prose],[class*=markdownContent],[class*=messageText]){font-size:var(--bj52-size)!important}
html[bj52-size][bj-reader] body [data-component=MessageList] [data-message-id] :is([data-message-prose],[class*=prose]) :is(p,blockquote,li,em,strong){font-size:inherit!important}
html[bj-reader] .lmb-root[bj52-shelf] .lmb-entry-preview{max-height:none!important;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.68;font-size:var(--bj52-size,15px)}
html[bj-active][bj-reader] body [data-component=InputArea] textarea[name=chat-message]::placeholder{color:var(--b5-quiet)!important;-webkit-text-fill-color:var(--b5-quiet)!important;opacity:.91!important}
/* 5.3 · The visible controls shrink independently of their touch targets. */
html[bj-reader] body [data-component=InputArea] [class*=sendBtnShell]{display:grid!important;place-items:center!important}
html[bj-reader] body [data-component=InputArea] [class*=sendBtnShell]>button:after{content:"";position:absolute;inset:-6px;border-radius:50%;pointer-events:auto}
html[bj-reader] body [data-component=InputArea] [class*=sendBtnShell]>button>[class*=sendBtnIcon]{display:grid;place-items:center;margin:0!important}
html[bj-reader] body [data-component=InputArea] .bj51-model>span{font-size:inherit!important;line-height:1.45!important;color:inherit!important;letter-spacing:.01em}
#bj52-rails .bj52-handle{position:absolute;top:-23px;width:25px;height:46px;border:none!important;margin:0;padding:0;background:transparent!important;pointer-events:auto;touch-action:manipulation;cursor:pointer;box-shadow:none!important}
#bj52-rails .bj52-left{left:0}
#bj52-rails .bj52-right{right:0}
#bj52-rails .bj52-handle:before{content:"";position:absolute;top:11px;width:3px;height:24px;border-radius:8px;background:#8c8c8c;opacity:.32;transition:opacity .15s}
#bj52-rails .bj52-left:before{left:2px}
#bj52-rails .bj52-right:before{right:2px}
#bj52-rails .bj52-handle:is(:active,:focus-visible):before{opacity:.9}
#bj52-rails .bj52-handle svg{display:none}
/* Keep the message controls outside the prose and the receipt's mount. */
html[bj-reader] :is([data-component=MinimalMessage],[data-component=BubbleMessage])[data-message-id] [class*=metaPill]{display:none!important}
html[bj-reader] :is([data-component=MinimalMessage],[data-component=BubbleMessage])[data-part=user]::before,
html[bj-reader] :is([data-component=MinimalMessage],[data-component=BubbleMessage])[data-part=user]::after{
 content:""!important;display:block!important;position:absolute;inset:0 2% auto!important;width:auto!important;height:1px!important;box-shadow:none!important;
 background:color-mix(in srgb,var(--b5-ink) 14%,transparent)!important;pointer-events:none;border-radius:0!important
}
html[bj-reader] :is([data-component=MinimalMessage],[data-component=BubbleMessage])[data-part=user]::after{inset:auto 2% 0!important}
html[bj-reader] :is([data-component=MinimalMessage],[data-component=BubbleMessage]):has(.bj53-more)>:is([class*=actionsWrap],[data-component=BubbleActions]){display:none!important}
html[bj-reader] [data-component=MinimalMessage][data-message-id]:not([class*=hidden],[class*=selected]){padding-block:13px 6px!important}
html[bj-reader] [data-component=MinimalMessage][data-message-id]>[class*=bubble]>[class*=header]{box-sizing:border-box;align-items:center!important;flex-direction:row!important;max-width:100%;min-width:0;margin-bottom:6px!important}
html[bj-reader] [data-component=MinimalMessage][data-message-id]>[class*=bubble]>[class*=header] [class*=name]{overflow-wrap:anywhere;max-width:100%;min-width:0}
@media(max-width:680px){
 html[bj-reader] [data-component=MinimalMessage][data-message-id]>[class*=avatar]{top:14px!important}
}
html[bj-reader] [data-message-id]>[class*=bubble]>.bj53-more{
 appearance:none!important;position:relative;display:grid!important;place-items:center;cursor:pointer;width:26px!important;height:26px!important;min-width:0!important;min-height:0!important;flex:none;
 margin:0 -3px 0 auto!important;border:0!important;background:none!important;padding:0!important;box-shadow:none!important;color:var(--b5-quiet)!important;touch-action:manipulation
}
html[bj-reader] [data-message-id]>[class*=bubble]>.bj53-more svg{width:10px!important;height:10px!important;stroke-width:3.5;pointer-events:none}
html[bj-reader] [data-message-id] .bj53-more:is(:active,:focus-visible){color:var(--b5-hot)!important}
html[bj-reader] [data-component=BubbleMessage] > [class*=bubble]>.bj53-more{margin-right:7px!important;margin-bottom:3px!important}
html[bj-reader] [data-message-id] [data-component=SwipeControls]{
 display:flex!important;justify-content:flex-end!important;align-items:center!important;align-self:flex-end!important;
 width:max-content!important;max-width:100%;margin:0 0 0 auto!important;padding:0!important;gap:0!important;line-height:1;color:var(--b5-quiet)!important
}
html[bj-reader] [data-message-id] [data-component=SwipeControls],
html[bj-reader] [data-message-id] [data-component=SwipeControls]>:is(button,span){
 background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important
}
html[bj-reader] [data-message-id] [data-component=SwipeControls]>button{
 display:grid!important;place-items:center!important;width:22px!important;min-width:0!important;height:26px!important;min-height:0!important;padding:0!important;margin:0!important;color:inherit;touch-action:manipulation
}
html[bj-reader] [data-message-id] [data-component=SwipeControls]>button>svg{width:10px!important;height:10px!important;stroke-width:2}
html[bj-reader] [data-message-id] [data-component=SwipeControls]>button:disabled{opacity:.36!important}
html[bj-reader] [data-message-id] [data-component=SwipeControls]>span{
 min-width:0!important;padding:0!important;white-space:nowrap;word-spacing:-.18em;letter-spacing:0;font:400 10px/1.25 var(--b5-font)!important;font-variant-numeric:tabular-nums!important;color:inherit!important
}
html[bj-reader] [data-message-id] > [class*=bubble]:has(>.bj53-more)>[data-spindle-mount=message_footer]:not(:empty){
 display:block!important;box-sizing:border-box;min-height:26px;min-width:0;padding-inline-end:29px
}
html[bj-reader] [data-component=BubbleMessage] > [class*=bubble]:has(>.bj53-more)>[data-spindle-mount=message_footer]:not(:empty){padding-inline:10px 39px}
html[bj-reader] [data-message-id]>[class*=bubble]:has(>[data-spindle-mount=message_footer]:not(:empty))>.bj53-more{margin-top:-26px!important}
html[bj-reader] [data-message-id]>[class*=bubble]:has(>.bj53-more):not(:has(>[data-spindle-mount=message_footer]:not(:empty),[data-component=GreetingNav]))>[data-component=SwipeControls]{margin-right:26px!important}
html[bj-reader] [data-component=BubbleMessage]>[class*=bubble]>[data-component=SwipeControls]{padding-right:10px!important}
html[bj-reader]:not([bj56-count]) [data-message-id]>[class*=bubble]:not(:has(>[data-spindle-mount=message_footer]:not(:empty),[data-component=GreetingNav]))>[data-component=SwipeControls]:not([bj56-one])~.bj53-more,
html[bj-reader]:not([bj56-count],[bj56-single]) [data-message-id]>[class*=bubble]:not(:has(>[data-spindle-mount=message_footer]:not(:empty),[data-component=GreetingNav]))>[data-component=SwipeControls][bj56-one]~.bj53-more{margin-top:-26px!important}
html[bj-reader][bj56-count] [data-message-id] [data-component=SwipeControls],
html[bj-reader][bj56-single] [data-message-id] [data-component=SwipeControls][bj56-one]{display:none!important}

html[bj-reader][bj56-me-name] [data-message-id][data-part=user] > [class*=bubble] > [class*=header] :is(span[class*=name],[class*=metaWrap]),
html[bj-reader][bj56-char-name] [data-message-id]:is([data-part=character],[data-part=streaming]) > [class*=bubble] > [class*=header] :is(span[class*=name],[class*=metaWrap]),
html[bj-reader][bj56-me-photo] [data-message-id][data-part=user] > [class*=avatar],
html[bj-reader][bj56-char-photo] [data-message-id]:is([data-part=character],[data-part=streaming]) > [class*=avatar],
html[bj-reader][bj56-me-photo] [data-message-id][data-part=user]>[class*=bubble]>[class*=header] [class*=avatar],
html[bj-reader][bj56-char-photo] [data-message-id]:is([data-part=character],[data-part=streaming])>[class*=bubble]>[class*=header] [class*=avatar]{display:none!important}
html[bj-reader][bj56-me-photo] [data-component=MinimalMessage][data-part=user]>[class*=bubble]>[class*=header],
html[bj-reader][bj56-char-photo] [data-component=MinimalMessage]:is([data-part=character],[data-part=streaming])>[class*=bubble]>[class*=header]{padding-inline-start:0!important;min-height:0!important}
html[bj-reader][bj56-me-name][bj56-me-photo] [data-message-id][data-part=user]>[class*=bubble]>[class*=header]:not(:has(input,[role=checkbox],button,[data-spindle-mount=message_header]:not(:empty))),
html[bj-reader][bj56-char-name][bj56-char-photo] [data-message-id]:is([data-part=character],[data-part=streaming])>[class*=bubble]>[class*=header]:not(:has(input,[role=checkbox],button,[data-spindle-mount=message_header]:not(:empty))){display:none!important}
#bj52-slide .bj56-switches{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(10px,4vw,20px);row-gap:1px}
#bj52-slide .bj56-switches label{min-height:36px;display:flex;align-items:center;justify-content:space-between;gap:4px;cursor:pointer;font-size:13px;word-break:keep-all;letter-spacing:-.02em}
#bj52-slide .bj56-switches label:has(:disabled){opacity:.45;cursor:default}
#bj52-slide .bj56-switches input[role=switch]{
 display:block;position:relative;width:30px;min-width:30px;flex:none;height:17px;margin:0;padding:0;cursor:pointer;border:0;border-radius:20px;background:color-mix(in srgb,var(--r-fg) 22%,var(--r-paper))
}
#bj52-slide .bj56-switches input[role=switch]::before{content:"";position:absolute;inset:2px auto auto 2px;width:13px;height:13px;border-radius:50%;background:white;box-shadow:0 1px 3px #0002}
#bj52-slide .bj56-switches input[role=switch]:checked{background:var(--b5-hot)}
#bj52-slide .bj56-switches input[role=switch]:checked::before{transform:translateX(13px)}
#bj52-slide .bj56-preset{display:flex;margin:16px 0 0;padding:10px 0 0;color:var(--r-act);width:100%;border-radius:0;border-top:1px solid var(--r-line);font-weight:550}
#bj52-slide .bj56-preset svg{width:15px;height:15px}
#bj52-slide .bj56-preset svg:last-child{margin-left:auto;transform:rotate(-90deg)}
#bj52-slide[data-side=right] .bj52-label{margin:16px 0 6px}
#bj52-slide[data-side=right] .bj52-identity{padding:4px 0 15px}
#bj52-slide[data-side=right] .bj52-sample{padding:9px 12px;margin-top:8px}
@media(max-width:352px){#bj52-slide .bj56-switches label{font-size:12px}#bj52-slide .bj56-switches{column-gap:10px}}
${inputCSS} > [data-composer-popover][bj56-pending]{visibility:hidden!important;pointer-events:none!important;grid-template-rows:0fr!important;transition:none!important;height:0!important;overflow:hidden!important}
html[bj-reader] [data-spindle-mount=message_footer] .lv-receipt-bridge{font-size:10px;gap:2px 5px;line-height:1.45;min-height:26px}
html[bj-reader] [data-spindle-mount=message_footer] .lv-receipt-bridge button{width:25px;height:26px;padding:4px}
html[bj-reader] [data-spindle-mount=message_footer] .lv-receipt-usage{min-width:0}
html[bj-active] #bj-tray[bj53-message]{width:min(440px,100%);border-radius:23px 23px 0 0;max-height:min(80dvh,590px)}
#bj-tray .bj53-sheet{padding:0 17px calc(12px + var(--bj-safe))}
#bj-tray .bj53-sheet .bj-tray-head{padding:10px 0 5px 10px;border-bottom:1px solid color-mix(in srgb,var(--bj-fg) 9%,transparent)}
#bj-tray .bj53-sheet .bj-tray-head h2{font-size:16px;letter-spacing:-.025em}
#bj-tray .bj53-sheet .bj-dismiss{display:grid;place-items:center}
#bj-tray .bj53-list{display:flex;flex-direction:column;padding-top:4px}
#bj-tray .bj53-item{display:flex;align-items:center;justify-content:flex-start!important;padding-inline:11px;text-align:start;width:100%;gap:15px;font-size:15px;font-weight:500;min-height:46px;color:var(--bj-fg);background:none;line-height:1.45}
#bj-tray .bj53-item svg{width:18px;height:18px;flex-shrink:0;color:var(--bj-mid);stroke-width:1.7}
#bj-tray .bj53-item.bj53-danger,#bj-tray .bj53-item.bj53-danger svg{color:color-mix(in srgb,#f04f54 74%,var(--bj-fg))}
#bj-tray .bj53-item.bj53-danger{margin-top:5px;border-top:1px solid color-mix(in srgb,var(--bj-fg) 9%,transparent);border-radius:0}
#bj-tray .bj53-item:is(:focus-visible,:active){background:var(--bj-tint)}
html[bj-reader][bj-detail][bj-mobile]:not([bj-peek]) [data-app-root]>div:not([data-duo-drawer]):has(>[data-lumiverse-surface=viewport-drawer]){top:var(--b5-top)!important}
/* Replace both older back-arrow decorations with a single chevron. */
html[bj-active][bj-detail] [data-lumiverse-surface=viewport-drawer] [class*=panelHeader]:has(>[class*=headerActions])>button:last-child{display:grid!important;place-content:center!important;padding:0!important;position:static!important}
html[bj-active][bj-detail] [data-lumiverse-surface=viewport-drawer] [class*=panelHeader]:has(>[class*=headerActions])>button:last-child:before{content:""!important;box-sizing:border-box;height:10px;width:10px;border:0;border-left:1.7px solid currentColor;border-bottom:1.7px solid currentColor;display:block;transform:rotate(45deg);margin-left:3px}
html[bj-active] [bj53-tabs]{display:flex;align-items:center;gap:4px!important;padding:4px 9px!important;min-height:52px!important;flex-wrap:nowrap}
html[bj-active] [bj53-tabs] [class*=panelHeaderMain]>h2{display:none!important}
html[bj-active] [bj53-tabs] [class*=panelHeaderMain]{gap:1px;overflow:visible}
html[bj-active] [bj53-tabs] [class*=headerActions]{margin-left:auto;min-width:0}
.bj53-switch,.bj53-top-actions,.bj53-extra{display:flex;align-items:center;gap:0;max-width:100%}
${settingsCSS} :is(.bj53-create,.bj53-tab,.bj53-fold,.bj53-vars,.bj53-more-reason){appearance:none!important;display:flex;align-items:center;justify-content:center;font-family:inherit!important;color:var(--bj-mid);background:none!important;border:0!important;box-shadow:none!important;cursor:pointer;margin:0;padding:0;min-width:0;touch-action:manipulation;line-height:1.4}
html[bj-active] [bj53-tabs] button.bj53-tab{position:relative;font-size:16px!important;font-weight:500;letter-spacing:-.025em;min-width:49px;min-height:42px;white-space:nowrap}
html[bj-active] [bj53-tabs] button.bj53-tab[aria-pressed=true]{font-weight:730;color:var(--bj-fg)}
html[bj-active] [bj53-tabs] button.bj53-tab[aria-pressed=true]:after{content:"";position:absolute;inset:auto 9px -5px;background:var(--bj-brand);height:2px;border-radius:3px}
html[bj-active] [bj53-tabs] button.bj53-tab:disabled{opacity:.42}
${settingsCSS} button.bj53-create{width:39px;height:42px;color:var(--bj-hot);padding:0!important;border-radius:12px}
html[bj-active] button.bj53-create svg{width:18px!important;height:18px!important;stroke-width:1.75;pointer-events:none}
html[bj-active] button.bj53-create:first-child svg{width:20px!important;height:20px!important}
html[bj-active] button.bj53-create:disabled{opacity:.42}
${settingsCSS} :is(.bj53-create,.bj53-tab,.bj53-fold,.bj53-vars):active{background:var(--bj-tint)!important}
${settingsCSS} button.bj53-vars{padding:0 8px;font-size:13px;color:var(--bj-hot);min-height:40px;font-weight:620}
html[bj-active] .bj53-current{font-size:13px;font-weight:570;color:var(--bj-hot);max-width:min(40vw,190px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding-right:6px}
@media(max-width:365px){
 html[bj-active] [bj53-tabs]{gap:1px!important;padding-inline:5px!important}
 html[bj-active] [bj53-tabs] button.bj53-create{width:35px}
 html[bj-active] [bj53-tabs] [class*=guideButton]{display:none}
}
${connectCSS}{--bj53-line:color-mix(in srgb,var(--bj-fg) 10%,transparent);display:flex;flex-direction:column;gap:0!important;max-width:740px;width:100%;min-width:0;margin:0 auto;padding:3px 4px 20px;box-sizing:border-box}
${connectCSS} [bj53-proxied]{display:none!important}
${connectCSS}>:first-child{margin:0 0 14px;min-width:0}
${connectCSS}>:first-child input{font-size:14px!important;min-width:0}
${connectCSS}>[class*=manager]{margin-bottom:15px}
${connectCSS} [class*=collection]{min-width:0}
${connectCSS} [class*=items]{gap:5px}
${connectCSS}>section:has(.bj53-fold){display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0;margin:0!important;padding:0!important;border:0!important;border-top:1px solid var(--bj53-line)!important}
${connectCSS}>section>.bj53-fold{justify-content:space-between!important;min-height:49px;font-size:14px;font-weight:570;letter-spacing:-.01em;padding-inline:5px!important;color:var(--bj-fg)!important}
${connectCSS} .bj53-fold svg,.bj53-more-reason svg{width:16px;height:16px;stroke-width:1.7;color:var(--bj-mid)}
${connectCSS} .bj53-fold[aria-expanded=true] svg,.bj53-more-reason[aria-expanded=true] svg{transform:rotate(180deg)}
${connectCSS}>section:has(>.bj53-fold)>h3,
${connectCSS}>section:has(>.bj53-fold[aria-expanded=false])>:not(.bj53-fold){display:none!important}
${connectCSS}>section:has(>.bj53-fold[aria-expanded=true])>:not(.bj53-fold,.bj53-extra,h3){grid-column:1/-1;min-width:0;padding-bottom:11px}
${connectCSS}>section>.bj53-extra{margin-left:8px}
${connectCSS}>section>.bj53-extra .bj53-create{height:38px;width:36px}
${profileCSS}:has(>[class*=itemRow]){border-radius:15px;min-width:0;border:1px solid transparent}
${profileCSS}[class*=itemActive]{background:color-mix(in srgb,var(--bj-brand) 6%,var(--bj-paper))!important;border:1px solid color-mix(in srgb,var(--bj-brand) 19%,var(--bj-paper))!important}
${profileCSS}>[class*=itemRow]{gap:0!important;padding:1px 4px;min-width:0}
${profileCSS} [class*=itemBtn]{gap:9px;min-width:0;padding:11px 6px}
${profileCSS} [class*=itemIcon]{width:28px;height:28px;flex:0 0 28px;border:none!important;background:transparent!important;color:var(--bj-mid);border-radius:50%!important}
${profileCSS} [class*=itemName]{font-size:14.5px;letter-spacing:-.018em;font-weight:650}
${profileCSS} [class*=itemMeta]{font-size:12px;line-height:1.6;color:var(--bj-mid);direction:ltr}
${profileCSS} [bj53-label]{font-size:0!important;line-height:0!important;display:block}
${profileCSS} [bj53-label]:before{content:attr(bj53-label);display:block;font-size:12px;line-height:1.6;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
${profileCSS} [class*=itemReasoningMeta],${profileCSS} [class*=itemCachingMeta]{display:none!important}
${profileCSS} [class*=itemActions]{gap:0;display:flex}
${profileCSS} [class*=itemActions]>button{border:0!important;box-shadow:none!important;min-width:34px!important;width:34px!important;height:40px!important;padding:0!important;display:grid;place-items:center;background:none!important;color:var(--bj-mid)}
${profileCSS} [class*=itemActions]>button svg{width:16px;height:16px;stroke-width:1.75}
${profileCSS} [class*=creditsBar]:not([class*=creditsHidden],[class*=nanoGpt]){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 27px;align-items:center;gap:4px 14px;margin:0 12px!important;border-top:1px solid var(--bj53-line);padding:8px 0 10px!important}
${profileCSS} [class*=creditsBar]:not([class*=nanoGpt])>[class*=creditCell]{display:flex;align-items:baseline;justify-content:space-between;gap:4px;flex-wrap:wrap;flex-direction:row;min-width:0;padding:0!important;border:none!important}
${profileCSS} [class*=creditsBar]:not([class*=nanoGpt])>[class*=creditCell]:first-child{grid-column:1/3}
${connectCSS} [class*=creditLabel]{font-size:11px;line-height:1.45;color:var(--bj-mid);letter-spacing:0}
${connectCSS} [class*=creditValue]{font-size:12px;line-height:1.45;font-weight:540;min-width:0;white-space:normal!important;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
${connectCSS} [class*=creditsBar]:not([class*=nanoGpt])>[class*=creditsRefresh]{grid-row:1;grid-column:3;margin:0!important;width:27px;height:27px;display:grid;place-items:center;padding:0!important}
${connectCSS} [class*=testMessage]{padding:6px 12px 10px;overflow-wrap:anywhere}
@media(max-width:375px){
 ${profileCSS} [class*=itemIcon]{display:none!important}
 ${profileCSS} [class*=itemActions]>button{min-width:32px!important;width:32px!important}
}
html[bj-active] [class*=reasoningContent]:has(>.bj53-more-reason){display:flex;flex-direction:column;gap:12px;min-width:0}
html[bj-active] [class*=reasoningContent]:has(>.bj53-more-reason)>[bj53-api]{order:-4}
html[bj-active] [class*=reasoningContent]:has(>.bj53-more-reason)>[bj53-effort]{order:-3}
html[bj-active] [class*=reasoningContent]:has(>.bj53-more-reason)>[class*=bindingBanner]{order:-2}
html[bj-active] [class*=reasoningContent]>.bj53-more-reason{order:-1;width:100%;justify-content:space-between;padding:9px 0;font-size:14px;color:var(--bj-hot)}
html[bj-active] [class*=reasoningContent]:not([bj53-expanded]):has(>.bj53-more-reason)>:not([bj53-api],[bj53-effort],[class*=bindingBanner],.bj53-more-reason){display:none!important}
html[bj-active] [class*=reasoningContent] :is([class*=toggleDesc],[class*=bindingBannerText]){font-size:12px;line-height:1.55;overflow-wrap:anywhere}
html[bj-active] [class*=reasoningContent] select[name=reasoning-effort]{min-height:43px;max-width:100%;font-size:15px}
/* Native transient messages keep their dismiss, progress and action behavior. */
html[bj-active] body>div:has(>[role=alert][class*=toast]>[class*=iconWrap]){
 position:fixed!important;inset:calc(var(--app-interactive-safe-top,env(safe-area-inset-top,0px)) + 9px) 0 auto!important;transform:none!important;margin:auto!important;max-width:min(394px,calc(100% - 30px))!important;width:100%!important;padding:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;pointer-events:none;gap:7px;z-index:10050!important
}
${noticeCSS}:has(>[class*=iconWrap]){
 --notice:var(--bj-brand);display:flex;box-sizing:border-box;align-items:flex-start;pointer-events:auto!important;min-width:0!important;width:100%!important;max-width:none!important;
 border-radius:15px!important;border:1px solid color-mix(in srgb,var(--notice) 23%,var(--bj-paper))!important;box-shadow:0 5px 24px #1624481a!important;background:color-mix(in srgb,var(--notice) 4%,var(--bj-paper))!important;
 color:var(--bj-fg)!important;padding:10px 11px!important;gap:9px!important;max-height:min(31dvh,195px);overflow:auto!important;overscroll-behavior:contain
}
${noticeCSS}[class*=error]{--notice:color-mix(in srgb,#ec4958 79%,var(--bj-fg))}
${noticeCSS}[class*=success]{--notice:color-mix(in srgb,#159a72 76%,var(--bj-fg))}
${noticeCSS}[class*=warning]{--notice:color-mix(in srgb,#d28a20 80%,var(--bj-fg))}
${noticeCSS} [class*=iconWrap]{color:var(--notice)!important}
${noticeCSS} [class*=iconWrap] svg{width:17px;height:17px}
${noticeCSS} [class*=body]{min-width:0;flex:1}
${noticeCSS} [class*=body]>div{font:500 12.5px/1.5 var(--by4-f,system-ui)!important;color:var(--bj-fg)!important;overflow-wrap:anywhere;word-break:keep-all}
${noticeCSS} [class*=body]>[class*=title]{font-weight:700!important;font-size:13px!important}
${noticeCSS} button{background:transparent!important;border:0!important;color:var(--bj-hot)!important}
${noticeCSS} [class*=closeBtn]{margin:-5px -5px -5px 0;width:30px;height:30px;display:grid;place-content:center}
${noticeCSS} [class*=progressBar]{background:var(--notice)!important;opacity:.44}
${noticeCSS} [class*=progressTrack]{height:2px!important}
html[bj-reader] #bj52-note{bottom:auto;top:calc(10px + var(--b5-top));font-size:13px;line-height:1.45;padding:10px 14px}
html[bj-reader][data-theme-mode=dark] body [data-component=InputArea] [class*=sendBtnShell]>button:not([aria-busy=true],[class*=sendBtnStop],[class*=sendBtnHold],[class*=sendBtnQueueing]){
 background:var(--by4-ink-btn,#b7c9ff)!important;color:var(--by4-on,#121d3c)!important
}
/* A room is one line of the list. The host's grouped view stays mounted for history and character actions. */
html[bj-active] body [bj54-home]>:is([data-component=LandingPageHeader],[data-component=LandingPageTabs],[data-component=LandingPageMain]){display:none!important}
.j54-home,#bj54-pop,[bj54-editor],.j54-return,[bj59-page]{
 --j54-ink:var(--by4-ink,var(--bj-fg));--j54-paper:var(--by4-sheet,var(--bj-paper));--j54-dim:var(--by4-soft,var(--bj-mid));--j54-act:var(--by4-accent,var(--bj-hot));
 --j54-hair:color-mix(in srgb,var(--j54-ink) 12%,transparent);--j54-gray:color-mix(in srgb,var(--j54-ink) 65%,var(--j54-paper));
 font-family:var(--by4-f,system-ui,sans-serif);color:var(--j54-ink);line-height:1.45;letter-spacing:-.018em
}
.j54-home{margin:0 auto;width:100%;max-width:700px;box-sizing:border-box;min-width:0;padding:0 0 30px}
html[bj-active] body :where(.j54-home,#bj54-pop) button,html[bj-active] body button:is(.j54-return,.j54-ico,.j54-save,.j54-tabmenu,.j54-help){
 appearance:none!important;font-family:inherit;font-size:15px;line-height:1.45;letter-spacing:inherit;cursor:pointer;background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0!important;color:inherit;padding:0;margin:0;min-width:0;touch-action:manipulation
}
html[bj-active] body :is(.j54-home,#bj54-pop) button:active,button.j54-ico:active{opacity:.6}
html[bj-active] body :is(.j54-home,#bj54-pop) [hidden]{display:none!important}
.j54-home :is(svg,time),#bj54-pop svg{flex:none}
.j54-top,.j54-tools,.j54-find,.j54-sub,.j54-folder,.j54-cap,.j54-foot{display:flex;align-items:center;min-width:0}
.j54-top,.j54-cap,.j54-sub{justify-content:space-between}
.j54-top{gap:4px;min-height:48px}
.j54-top h1{font-size:clamp(22px,6.4vw,26px);font-weight:700;margin:0;white-space:nowrap;letter-spacing:-.032em;line-height:1.3}
html[bj-active] body :is(.j54-home,#bj54-pop) button.j54-ico{display:grid;place-items:center;width:clamp(39px,11vw,46px);height:44px;flex:none;color:var(--j54-dim)}
.j54-ico svg{width:20px;height:20px;stroke-width:1.65}
html[bj-active] body .j54-tools button.j54-ico:first-child{color:var(--j54-act)}
html[bj-active] body :is(.j54-home,#bj54-pop) button.j54-danger{color:color-mix(in srgb,#e43d4c 73%,var(--j54-ink))}
html[bj-active] body :is(#bj54-pop,.j54-home) button.j54-on{color:var(--j54-act);font-weight:650}
.j54-find{margin-top:10px;gap:0;border-bottom:1px solid var(--j54-hair);padding:0 0 2px;color:var(--j54-gray)}
.j54-find:focus-within{border-color:var(--j54-act)}
.j54-find>svg{width:18px;height:18px;margin-left:2px}
html[bj-active] .j54-find>input,#bj54-pop .j54-form>input{appearance:none!important;background:none!important;box-shadow:none!important;border:0!important;outline:none!important;color:var(--j54-ink)!important;font:400 15px/1.5 var(--by4-f,system-ui)!important;height:42px;min-width:0;padding:0 8px!important;flex:1}
.j54-find input::placeholder{color:var(--j54-gray)}

.j54-find button svg{width:18px;height:18px}
.j54-sub{min-height:44px;color:var(--j54-dim);gap:12px;font-size:12px}
html[bj-active] body .j54-home .j54-sub button{display:flex;align-items:center;min-height:42px;font-size:13px;gap:7px;color:var(--j54-act);overflow:hidden;white-space:nowrap}
.j54-sub button span{overflow:hidden;text-overflow:ellipsis}
.j54-sub>:last-child{flex:none}
.j54-sub svg{width:16px;height:16px}
.j54-list{display:block;width:100%}
html[bj-active] body .j54-home button.j54-row{box-sizing:border-box;display:flex;gap:14px;align-items:center;width:100%;min-height:80px;text-align:left;position:relative;padding:15px 1px!important}
html[bj-active] body .j54-home button.j54-row+.j54-row{border-top:1px solid var(--j54-hair)!important}
.j54-avatar{width:46px;height:46px;flex:0 0 46px;display:grid;place-items:center;border-radius:50%;background:color-mix(in srgb,var(--j54-act) 10%,var(--j54-paper));color:var(--j54-act);position:relative;overflow:hidden;font-size:19px;font-weight:600}
.j54-avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.j54-copy{min-width:0;flex:1;display:grid;grid-template-columns:minmax(0,1fr);gap:5px}
.j54-copy strong,.j54-detail>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.j54-copy strong{font-size:clamp(16px,calc(17px * var(--by4-scale,1)),22px);letter-spacing:-.018em;color:var(--j54-ink);font-weight:650;line-height:1.36}
.j54-detail{display:flex;min-height:17px;align-items:flex-end;justify-content:space-between;gap:10px;font-size:13px;color:var(--j54-dim)}
.j54-detail time{margin-left:auto;color:var(--j54-gray);font-size:11.5px;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:0}
.j54-tick{box-sizing:border-box;width:19px;height:19px;border:1.4px solid var(--j54-dim);border-radius:50%;display:grid;place-content:center;color:transparent;flex:none}
.j54-tick svg{width:15px;height:15px;stroke-width:2.4}
[aria-checked=true]>.j54-tick{border-color:var(--j54-act);color:var(--j54-act)}
.j54-live{font-size:13px;color:var(--j54-act);padding:10px 0;overflow-wrap:anywhere}
.j54-note{padding:12vh 0 0;text-align:center;color:var(--j54-dim);font-size:15px;display:flex;flex-direction:column;gap:15px}
html[bj-active] body .j54-home button.j54-more,html[bj-active] body button.j54-return{display:flex;align-items:center;justify-content:center;width:100%;gap:9px;min-height:44px;color:var(--j54-act)}
#bj54-pop{position:fixed;box-sizing:border-box;max-width:none;max-height:min(76dvh,650px);width:min(100%,470px);padding:0;inset:auto 0 0;margin:0 auto;background:var(--j54-paper);border:0;box-shadow:none;border-radius:24px 24px 0 0;overflow:auto;overscroll-behavior:contain}
#bj54-pop:not([open]){display:none!important}
#bj54-pop::backdrop{background:#10192f59}
#bj54-pop[aria-busy=true]{pointer-events:none;opacity:.86}
#bj54-pop>section{padding:8px 22px calc(12px + var(--bj-safe,0px))}
#bj54-pop h2{font-size:18px;font-weight:700;margin:0}
#bj54-pop .j54-cap{position:sticky;top:0;z-index:1;min-height:54px;border-bottom:1px solid var(--j54-hair);margin-bottom:5px;background:var(--j54-paper)}
#bj54-pop .j54-cap button{margin-right:-9px}
html[bj-active] body #bj54-pop .j54-line{display:flex;align-items:center;min-height:49px;width:100%;text-align:left;gap:14px;overflow-wrap:anywhere}
.j54-line svg{width:19px;height:19px}
.j54-line small{font-size:12px;color:var(--j54-gray);margin-left:auto}
#bj54-pop p,#bj54-pop li{font-size:14px;color:var(--j54-dim);overflow-wrap:anywhere;margin:8px 0}
#bj54-pop .j54-names{padding:0 0 0 19px;max-height:32dvh;overflow:auto}
#bj54-pop .j54-names li{color:var(--j54-ink)}
#bj54-pop .j54-form>input{width:100%;border-bottom:1px solid var(--j54-act)!important;border-radius:0!important;margin:12px 0;box-sizing:border-box;font-size:16px!important}
.j54-foot{justify-content:flex-end;gap:24px}
html[bj-active] body #bj54-pop .j54-foot button{min-height:46px;font-weight:600}
html[bj-active] body #bj54-pop .j54-foot>button:first-child:nth-last-child(3){margin-right:auto}
.j54-form small{color:var(--j54-gray)}
@media(max-width:359px){
 .j54-top h1{font-size:21px}
 html[bj-active] body .j54-tools button.j54-ico{width:36px}
 html[bj-active] body .j54-home button.j54-row{gap:10px}
 .j54-avatar{width:39px;height:39px;flex-basis:39px}
 .j54-detail{gap:5px;font-size:12px}
 .j54-detail time{font-size:11px}
}
.j55-entry{position:relative;min-width:0}
.j55-entry+.j55-entry,.j55-folder+.j55-folder,.j55-folder+.j55-normal,.j55-section+.j55-normal{border-top:1px solid var(--j54-hair)}
.j55-entry:has(.j55-actions) .j54-copy strong{padding-right:42px}
html[bj-active] body .j54-home .j55-entry button.j55-actions{position:absolute;top:1px;right:0;display:flex;align-items:center;justify-content:flex-end;color:var(--j54-dim);width:44px;height:41px;opacity:1;padding-right:1px;z-index:1}
.j55-actions svg{stroke-width:3.4;width:19px;height:19px}
html[bj-active] body .j54-home .j55-section,html[bj-active] body .j54-home .j55-fold{font:inherit;color:var(--j54-dim);margin:0;display:flex;gap:7px;align-items:center;justify-content:flex-start;min-height:45px;box-sizing:border-box;width:100%;text-align:left;min-width:0;font-weight:650;font-size:13.5px;opacity:1}
html[bj-active] body .j54-home .j55-section{min-height:49px;padding:5px 1px 0;letter-spacing:-.02em}
.j55-section small,.j55-fold small{font-size:12px;letter-spacing:0;font-weight:400;color:var(--j54-gray);flex:none}
.j55-section>svg,.j55-fold>svg:last-child{margin-left:auto;width:17px;height:17px}
.j55-section[aria-expanded=true]>svg,.j55-fold[aria-expanded=true]>svg:last-child{transform:rotate(180deg)}
.j55-fhead{display:flex;align-items:center;gap:4px}
html[bj-active] body .j54-home .j55-fold{font-size:15px;flex:1;gap:10px;min-height:46px;font-weight:550;color:var(--j54-ink)}
.j55-fold>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.j55-fold>svg:first-child{width:18px;height:18px;color:var(--j54-act);stroke-width:1.65}
.j55-fold>svg:last-child,.j55-fhead .j54-ico svg{width:16px;height:16px;color:var(--j54-gray)}
html[bj-active] body .j54-home .j55-fhead button.j54-ico{display:flex;justify-content:flex-end;width:38px}
.j55-folder .j55-entry{margin-left:12px}
.j55-folder .j54-avatar{width:35px;height:35px;flex-basis:35px;font-size:16px}
.j55-empty{font-size:13px;display:block;padding:4px 0 15px 28px;color:var(--j54-gray)}
.j54-detail time{white-space:nowrap}
.j54-detail>span{min-width:0}
.j54-home .j54-note{padding-top:5vh}
#bj54-pop .j54-cap h2{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#bj54-pop .j55-version{font-size:12px;color:var(--j54-gray);padding-block:14px 4px;margin:5px 0 0;border-top:1px solid var(--j54-hair)}
@media(max-width:360px){.j55-folder .j55-entry{margin-left:5px}}
html[bj-active] body #bj54-pop .j54-line{justify-content:flex-start;min-width:0}
html[bj-active] body #bj54-pop .j54-line span{min-width:0;overflow-wrap:anywhere}
html[bj-active] body #bj54-pop .j54-line svg{flex-shrink:0}
/* Small drawings, independent touch areas. The last column is shared by all disclosures. */
html[bj-active] body .j54-home .j54-tools button.j54-ico{width:clamp(26px,8vw,34px)!important;height:36px!important}
.j54-home .j54-tools svg,.j54-home .j54-find svg{width:13px;height:13px;stroke-width:1.9}
html[bj-active] body .j54-home .j54-tools button.j54-ico:first-child{color:var(--j54-dim)}
html[bj-active] body .j54-home .j54-tools button.j54-ico[aria-expanded=true]{color:var(--j54-act)}
.j54-top{min-height:42px}
.j54-home .j54-find{margin:1px 0 5px;gap:0;padding-left:0}
.j54-home .j54-find>input{height:36px;padding-left:2px!important}
html[bj-active] body .j54-home .j54-find button.j54-ico{width:32px!important;height:36px!important}
html[bj-active] body .j54-home .j55-fhead button.j54-ico{width:29px!important;height:35px!important;justify-content:center}
.j55-fhead .j54-ico svg,.j55-fold>svg:first-child{height:13px;width:13px}
.j55-fold>span{flex:0 1 auto;min-width:0}
html[bj-active] body .j54-home .j55-section{padding:0;min-height:40px}
html[bj-active] body .j54-home .j55-fold{gap:7px;min-height:41px}
.j55-section>svg,.j55-fold>svg:last-child{width:13px;height:13px;margin-left:auto;margin-right:0;flex:none}
.j55-fhead{gap:3px}
.j55-fhead .j55-fold{padding-right:0}
.j55-entry:has(.j55-actions) .j54-copy strong{padding-right:30px}
html[bj-active] body .j54-home .j55-entry button.j55-actions{width:30px;height:31px;padding:0;top:8px;right:0;justify-content:flex-end}
.j54-home .j55-entry button.j55-actions svg{width:11px;height:11px;stroke-width:3.45}
@media(max-width:350px){
 .j54-top h1{font-size:19px}
 html[bj-active] body .j54-home .j54-tools button.j54-ico{width:25px!important}
}
.j54-home .j55-fhead{display:grid;grid-template-columns:minmax(0,1fr) 30px 23px;gap:0}
.j54-home .j55-fhead .j55-fold{grid-column:1/-1;grid-row:1}
.j54-home .j55-fhead button.j54-ico{grid-column:2;grid-row:1;z-index:1}
.j54-home .j55-fhead:has(.j54-ico) .j55-fold small{margin-right:34px}
.j54-home .j55-fhead:has(.j55-fold:disabled) .j54-ico{grid-column:3;justify-self:end}

/* Retain the native editor and all field handlers. */
html[bj-active] body [bj54-editor]{
 --j54-side:clamp(17px,5.4vw,30px);
 border:0!important;background:var(--j54-paper)!important;box-shadow:0 12px 52px #0b193623!important;box-sizing:border-box;backdrop-filter:none!important
}
[bj54-editor] *{box-sizing:border-box}
[bj54-editor]>[class*=header]{padding:15px var(--j54-side) 9px!important;gap:9px!important;min-width:0;border:0!important;background:transparent!important;align-items:center!important}
[bj54-editor] [class*=avatarZone],[bj54-editor] [class*=avatarImg]{height:40px!important;width:40px!important;border:0!important;box-shadow:none!important}
[bj54-editor] [class*=avatarFallback]{background:color-mix(in srgb,var(--j54-act) 8%,var(--j54-paper))!important;color:var(--j54-act)!important}
html[bj-active] body [bj54-editor] input[class*=nameInput]{color:var(--j54-ink)!important;border:0!important;background:transparent!important;font-size:18px!important;font-weight:700!important;letter-spacing:-.02em;box-shadow:none!important;height:38px!important;padding:2px 0!important;min-width:0}
[bj54-editor] :is([class*=creatorText],[class*=savingIndicator]){font-size:12px!important;color:var(--j54-dim)!important}
[bj54-editor] [class*=savingIndicator]{display:none!important}
html[bj-active] [bj54-editor]>[class*=header] :is([class*=headerActions]>button,button:last-child:not([class*=export],.bj58-action)){border:0!important;box-shadow:none!important;background:none!important;color:var(--j54-dim)!important;min-width:31px!important;width:35px!important;height:39px!important;padding:0!important}
[bj54-editor]>[class*=header]>[class*=headerActions]{gap:0!important}
[bj54-editor]>[class*=header] button svg{height:18px;width:18px;stroke-width:1.65}
html[bj-active] [bj54-editor]>[class*=tabBar]{display:flex;gap:0;padding:0 calc(var(--j54-side) - 3px)!important;border:0!important;border-bottom:1px solid var(--j54-hair)!important;scrollbar-width:none;justify-content:space-between;align-items:stretch;overflow:auto!important;background:transparent!important}
[bj54-editor]>[class*=tabBar]::-webkit-scrollbar{display:none}
html[bj-active] body [bj54-editor]>[class*=tabBar]>button{
 border-radius:0!important;box-shadow:none!important;background:transparent!important;position:relative;padding:0 3px!important;font-size:14.5px!important;color:var(--j54-dim)!important;
 font-weight:500!important;min-height:46px;border:0!important;display:inline-flex;align-items:center;justify-content:center;flex:none;white-space:nowrap;line-height:1.4;letter-spacing:-.018em
}
html[bj-active] body [bj54-editor]>[class*=tabBar]>button:nth-of-type(n+4):not(.j54-tabmenu){display:none!important}
html[bj-active] body [bj54-editor]>[class*=tabBar]>button:is([class*=tabActive],.j54-current){color:var(--j54-act)!important;font-weight:700!important}
[bj54-editor]>[class*=tabBar]>button:is([class*=tabActive],.j54-current):after{content:"";position:absolute;height:2px;bottom:0;left:2px;right:2px;background:var(--j54-act)}
.j54-tabmenu span{max-width:21vw;overflow:hidden;text-overflow:ellipsis}
.j54-tabmenu svg{height:15px;width:15px;margin-left:3px}
html[bj-active] body [bj54-editor]>[class*=tabContent]{min-height:0;min-width:0;gap:0!important;overflow-y:auto;overscroll-behavior:contain;padding:0 var(--j54-side) 22px!important;scroll-padding:12px 0 26px;background:transparent!important}
[bj54-editor]>[class*=tabContent]>:not([class*=fieldGroup]){margin-block:10px}
[bj54-editor]>[class*=tabContent]>[class*=fieldGroup]{padding:16px 0 12px;min-width:0;gap:6px!important;flex-shrink:0}
[bj54-editor]>[class*=tabContent]>[class*=fieldGroup]+[class*=fieldGroup]{border-top:1px solid var(--j54-hair)}
[bj54-editor] [class*=fieldLabel]:not([class*=fieldLabelRow]){font-size:15.5px!important;letter-spacing:-.015em;font-weight:650!important;display:inline-flex;align-items:center;gap:4px;color:var(--j54-ink)!important}
[bj54-editor] :is([class*=headerRow],[class*=fieldLabelRow]){min-height:32px;gap:3px;flex-wrap:wrap}
[bj54-editor] [class*=fieldGroup] :is([class*=headerRow],[class*=fieldLabelRow]) button{
 border-radius:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:var(--j54-dim)!important;
 padding:3px 4px!important;display:inline-flex;align-items:center;gap:4px;font-size:12px!important;min-height:30px;font-weight:500!important
}
[bj54-editor] [class*=fieldGroup] [class*=headerActions]{display:flex;gap:4px;flex-wrap:wrap}
[bj54-editor] [class*=fieldGroup] button:disabled{opacity:.53}
html[bj-active] body [bj54-editor] button.j54-help{width:27px;min-height:30px;color:var(--j54-gray)!important;display:inline-grid;place-items:center}
.j54-help svg{width:15px;height:15px}
[bj54-assist]:not([bj54-hint])>[class*=fieldHelper]{display:none!important}
[bj54-assist]>[class*=fieldHelper]{font-size:13px!important;color:var(--j54-dim)!important;line-height:1.55}
html[bj-active] body [bj54-editor] textarea[class*=fieldTextarea]{
 background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;resize:vertical;min-height:84px;max-height:48dvh;
 font-size:max(16px,calc(16px * var(--by4-scale,1)))!important;line-height:1.7!important;color:var(--j54-ink)!important;
 padding:4px 31px 7px 0!important;letter-spacing:-.012em;word-break:normal;overflow-wrap:anywhere;outline:none!important;width:100%
}
html[bj-active] body [bj54-editor] textarea[class*=fieldTextarea][rows="5"]{min-height:122px}
html[bj-active] body [bj54-editor] :is(textarea[class*=fieldTextarea],input[class*=nameInput]):focus{box-shadow:0 1px var(--j54-act)!important}
[bj54-editor] textarea::placeholder{color:var(--j54-gray)!important;opacity:.95!important}
[bj54-editor] textarea[class*=fieldTextarea]~button,[bj54-editor] [class*=expandBtn]{color:var(--j54-dim)!important;border:none!important;background:transparent!important;box-shadow:none!important}
[bj54-editor] .j54-state{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-shrink:0;border-top:1px solid var(--j54-hair);padding:3px var(--j54-side) calc(4px + env(safe-area-inset-bottom,0px));background:var(--j54-paper)}
.j54-state>span{font-weight:400;font-size:12.5px;color:var(--j54-dim);word-break:keep-all;overflow-wrap:anywhere}
.j54-state [data-flag=ok]{color:var(--by4-teal,var(--j54-act))}
.j54-state [data-flag=error]{color:color-mix(in srgb,#ed3d4f 70%,var(--j54-ink))}
html[bj-active] body [bj54-editor] button.j54-save{display:flex;min-height:45px;min-width:63px;align-items:center;justify-content:flex-end;gap:6px;font-size:16px;font-weight:700;color:var(--j54-act)}
.j54-save svg{width:18px;height:18px;stroke-width:2}
.j54-save:disabled{opacity:.65}
@media(max-width:700px){
 html[bj-active] [bj54-editor]>[class*=header]{flex-wrap:nowrap!important;gap:5px!important}
 [bj54-editor] [class*=headerActions] [class*=desktopHeaderAction]{display:none!important}
 [bj54-editor] [class*=headerActions] [class*=mobileActionMenu]{display:inline-flex!important}
 [bj54-editor]>[class*=header]>button:last-child{margin-right:-6px}
 html[bj-active] body [bj54-editor] textarea[class*=fieldTextarea]{resize:none}
}
@media(max-width:359px){
 html[bj-active] body [bj54-editor]>[class*=tabBar]>button{font-size:13px!important}
 [bj54-editor] [class*=fieldGroup] :is([class*=headerRow],[class*=fieldLabelRow]) button{font-size:11px!important;padding-inline:2px!important}
}
html[bj-active] body:has([bj54-editor]) :is(#bj-bar,#bj-head){visibility:hidden!important;pointer-events:none!important}
html[bj-active] body [class*=backdrop]:has(>[bj54-editor]){position:fixed!important;inset:0!important;z-index:10001!important;display:flex!important;align-items:center;justify-content:center;box-sizing:border-box}
@media(max-width:700px){
 html[bj-active] body [class*=backdrop]:has(>[bj54-editor]){padding:0!important}
 html[bj-active] body [bj54-editor]{max-width:100%!important;height:100%!important;max-height:100%!important;border-radius:0!important}
}
/* Home sections share the same baseline and use text alone for selection. */
.j54-home{container-type:inline-size}
.j54-home .j54-top{flex-wrap:wrap;column-gap:5px;row-gap:0}
.j54-home .j57-tabs{display:flex;align-items:center;gap:clamp(11px,3.9cqi,20px);flex:none}
html[bj-active] body .j54-home .j57-tabs button[role=tab]{
  min-height:42px;font:inherit;font-weight:650;font-size:clamp(16px,5cqi,21px);letter-spacing:-.035em;
  line-height:1.35;white-space:nowrap;color:var(--j54-ink);padding:0!important
}
html[bj-active] body .j54-home .j57-tabs button[aria-selected=false]{
  color:color-mix(in srgb,var(--j54-ink) 49%,var(--j54-paper));filter:grayscale(1)
}
.j54-home .j54-top .j54-tools{margin-left:auto;flex:none}
html[bj-active] body .j54-home .j54-top .j54-tools button.j54-ico{width:clamp(25px,7.55cqi,34px)!important}
@container (width < 318px){
 .j54-home .j57-tabs{gap:10px}
 html[bj-active] body .j54-home .j57-tabs button[role=tab]{font-size:15px}
 html[bj-active] body .j54-home .j54-top .j54-tools button.j54-ico{width:24px!important}
}
.j54-home .j54-copy.j57-single{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px}
.j54-home .j55-entry .j54-copy.j57-single strong{padding-right:0}
.j54-home .j57-single .j54-detail{min-width:30px;transform:translateY(11px);line-height:1.3}
.j54-home .j57-person{display:flex;align-items:center}
html[bj-active] body .j54-home .j57-person .j54-row{flex:1;min-width:0;min-height:69px;padding:11px 1px!important}
.j54-home .j57-person .j54-ico svg{width:16px;height:16px}
html[bj-active] body .j54-home .j57-person button.j54-ico{width:38px;justify-items:end;padding-right:4px}
html[bj-active] body .j54-home .j54-live>button{margin-left:6px;color:var(--j54-act)}
/* No space or off-screen edge from a closed or restored portrait panel.
   Keep the actual message avatars and the character editor untouched. */
html[bj-active]:not([bj57-portrait]) [data-component=ChatView] :is([class*=portraitSide],[class*=panelOuterMobile],[class*=portraitBackdrop]),
html[bj-active]:not([bj57-dock]) aside[aria-label$=" portrait dock"]:is([class*=mobileDock],[class*=dockedDock],[class*=floatingDock]){display:none!important}
/* Lumiverse CharacterRow is shared by the settings drawer and native browser.
   Align the whole info block, including entries with no creator or tags. */
html[bj-active] :is([class*=browser i],[class*=scrollContainer i] [data-index])
  [role=button][class*=row i]:has(> [class*=avatar i] + [class*=info i] > [class*=name i]){
  align-items:center!important
}
html[bj-active] body .j54-home .j57-person .j54-row,
html[bj-active] body .j54-home .j57-person .j54-copy{
  align-items:center!important;align-self:center!important
}
/* ChatHeads is a separate body portal. Its last bubble drops data-head-idx
   while exiting. Suppress both states without changing generation/read state
   or the dimensions used by the host to remember the position. */
html[bj-active] body > div:not([data-app-root]):has(
  > [data-chat-id][data-head-idx],
  > [data-chat-id][class*=head i] > [class*=avatar i]
){
  visibility:hidden!important;pointer-events:none!important;opacity:0!important
}
/* 5.8 — Keep field actions separate from labels, token counts and host buttons. */
html[bj-active] body .bj58-tools{
  display:inline-flex!important;align-items:center;justify-content:flex-end;flex:0 0 auto;
  margin-inline-start:auto;gap:0;padding:0;line-height:1;background:none!important;
  border:0!important;box-shadow:none!important;color:var(--by4-soft,var(--lumiverse-text-muted,#777))
}
html[bj-active] body .bj58-tools button.bj58-action{
  appearance:none!important;display:inline-grid!important;place-items:center;box-sizing:border-box;
  min-width:0!important;min-height:0!important;width:26px!important;height:27px!important;
  flex:0 0 26px;margin:0!important;padding:0!important;border:none!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;color:inherit!important;cursor:pointer;
  opacity:.82;touch-action:manipulation;line-height:1!important
}
html[bj-active] body .bj58-tools .bj58-action::before,html[bj-active] body .bj58-tools .bj58-action::after{content:none!important}
html[bj-active] body .bj58-tools button.bj58-action svg{
  display:block;width:14px!important;height:14px!important;stroke-width:1.7!important;pointer-events:none
}
html[bj-active] body .bj58-tools button.bj58-action:is(:hover,:focus-visible,:active,[data-ok]){
  color:var(--by4-accent,var(--lumiverse-primary,#4567b5))!important;opacity:1
}
html[bj-active] body .bj58-tools [data-ok] svg{stroke-width:2.2!important}
html[bj-active] body [bj58-line]{position:relative}
html[bj-active] body [bj58-line]>.bj58-inline{position:absolute;transform:translate(-100%,-50%);z-index:2}
html[bj-active] body [bj58-line] input[bj58-inset]{padding-right:51px!important;min-width:0!important;box-sizing:border-box}
html[bj-active] body .bj58-tools.bj58-small button.bj58-action{width:23px!important;flex-basis:23px;height:24px!important}
html[bj-active] body [bj58-row]{display:flex;align-items:center;min-width:0;column-gap:4px;row-gap:0}
html[bj-active] body [bj58-row]>.bj58-tools:not(.bj58-inline){margin-left:auto!important}
html[bj-active] body [bj58-row]>[class*=fieldLabel]:not([class*=fieldLabelRow]){margin-right:auto;min-width:0}
html[bj-active] body [bj58-row]>[class*=headerActions]{margin-left:0}
html[bj-active] body [bj58-row]:is([class*=pronounLabel],[class*=fieldLabel]:not([class*=fieldLabelRow])){align-self:stretch;flex-wrap:wrap}
html[bj-active] body [bj58-persona] [class*=pronounGrid]:has(.bj58-tools){grid-template-columns:repeat(auto-fit,minmax(min(142px,100%),1fr))}
html[bj-active] body [bj58-persona] [class*=nameGroup]{min-width:0}
html[bj-active] body [bj58-persona] [class*=nameGroup] input{min-height:33px}
html[bj-active] body [bj58-line][class*=addonTopRow]{flex-wrap:wrap;gap:4px}
html[bj-active] body [bj58-line][class*=addonTopRow] input{flex:1 1 110px;min-width:106px!important}
html[bj-active] body [bj58-wrap][bj58-row]{display:block}
html[bj-active] body [bj58-wrap][bj58-row]>.bj58-tools{position:absolute;top:3px;right:26px}
html[bj-active] body [bj58-wrap][bj58-row] textarea[class*=addonContent]{padding-right:76px!important}
html[bj-active] body [bj58-row][class*=greetingHeader]{flex-wrap:wrap;gap:3px}
html[bj-active] body textarea[bj58-size]{
  box-sizing:border-box!important;display:block;resize:none!important;max-height:none!important;
  overflow-y:auto!important;flex:none!important;min-width:0;touch-action:auto
}
html[bj-active] body textarea[bj58-size][bj58-custom]{
  height:var(--bj58-height)!important;min-height:0!important;field-sizing:fixed
}
html[bj-active] body [bj58-wrap]{min-width:0;flex-shrink:0}
html[bj-active] body [bj58-wrap]>button[class*=expandBtn]{
  display:grid;place-items:center;opacity:.78!important;width:25px!important;height:25px!important;
  min-width:0!important;min-height:0!important;background:none!important;box-shadow:none!important;
  padding:0!important;border:none!important;right:1px;top:3px;color:var(--by4-soft,var(--lumiverse-text-muted))!important
}
html[bj-active] body [bj58-wrap]>button[class*=expandBtn] svg{width:13px;height:13px}
html[bj-active] body [bj58-wrap] textarea:not([class*=fieldTextarea]){padding-right:29px!important}
html[bj-active] body .bj58-grip{
  display:flex;align-items:center;justify-content:center;align-self:center;flex:0 0 auto;
  position:relative;box-sizing:border-box;margin:-1px auto 0;width:70px;height:19px;
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none!important;
  cursor:ns-resize;line-height:1;padding:0;background:none!important;border:none!important
}
.bj58-grip::before{content:'';width:26px;height:3px;border-radius:4px;background:currentColor;opacity:.24}
.bj58-grip:is(:active,:focus-visible,[data-drag])::before{color:var(--by4-accent,var(--lumiverse-primary));opacity:.75}
html[bj-active] body :is(.bj58-grip,button.bj58-action):focus-visible{outline:1px solid var(--by4-accent,var(--lumiverse-primary));outline-offset:1px}
html[bj-active] body [bj58-full]{z-index:10110!important;pointer-events:auto!important}
html[bj-active] body [bj58-full] [class*=headerContent]{position:relative}
html[bj-active] body [bj58-full] [class*=headerContent]>h3{min-height:26px;line-height:26px;padding-right:53px}
html[bj-active] body [bj58-full] [class*=headerContent]>.bj58-tools{position:absolute;top:0;right:0}
html[bj-active] body [bj58-full]:has([class*=highlightContainer][hidden]) .bj58-tools{display:none!important}
html[bj-active] body [bj58-full] :is([class*=highlightPre],textarea[data-keyboard-caret-managed]){
  font-family:var(--by4-f,var(--lumiverse-font-family,system-ui))!important;letter-spacing:normal!important;
  font-size:max(16px,calc(16px * var(--lumiverse-font-scale,1)))!important;line-height:1.6!important
}
html[bj-active] body [bj58-full] [class*=highlightInner]>textarea{pointer-events:auto!important;user-select:text!important;-webkit-user-select:text!important}
html[bj-active] body:has([bj58-full]) #bj52-note{z-index:10120}
/* Keep the native send and model choices on the right, reserve the left corner. */
${toolsRowCSS} > button.bj51-model{max-width:calc(100% - 40px)!important}
${toolsRowCSS} > button.bj59-stars{
  grid-area:3 / 1 / 4 / 2!important;justify-self:start!important;align-self:center!important;
  display:inline-grid!important;place-items:center!important;box-sizing:border-box!important;
  width:34px!important;height:34px!important;min-width:0!important;min-height:0!important;
  padding:0!important;margin:0 0 0 -3px!important;background:none!important;
  border:0!important;box-shadow:none!important;color:var(--b5-quiet)!important;
  cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none
}
${toolsRowCSS} > button.bj59-stars:active{color:var(--b5-hot)!important}
${toolsRowCSS} > button.bj59-stars:focus-visible{outline:1px solid var(--b5-hot);outline-offset:-2px}
${toolsRowCSS} > button.bj59-stars:before,${toolsRowCSS} > button.bj59-stars:after{content:none!important}
${toolsRowCSS} > button.bj59-stars svg{width:12.24px!important;height:12.24px!important;stroke-width:2.15!important;pointer-events:none}

/* An editor stays mounted in the original folder. Both recent and regular lists
   can have the same profile, so reveal the branch of the actual selection. */
html[bj-active] body [bj59-branch]:has([bj59-page]) > :not([bj59-branch],[bj59-page]){display:none!important}
html[bj-active] body [bj59-branch]{min-width:0;max-width:100%;gap:0!important;overflow-anchor:none}
html[bj-active] body [bj59-branch][class*=inlineEditor]{grid-column:1/-1;padding:0!important}
html[bj-active] body [bj59-page]{
  display:flex!important;flex-direction:column;box-sizing:border-box;min-width:0;width:100%;max-width:720px;margin:0 auto;
  padding:0 2px 22px!important;gap:0!important;box-shadow:none!important;
  background:none!important;border:none!important;border-radius:0!important
}
[bj59-page] *{box-sizing:border-box}
[bj59-page]>div{min-width:0}
html[bj-active] body [bj59-page]>[class*=topRow]{align-items:center;gap:10px;padding:1px 0 6px}
html[bj-active] body [bj59-page] :is([class*=avatarZone],[class*=avatarImg]){width:44px!important;height:44px!important;border:0!important}
[bj59-page] [class*=avatarFallback]{background:color-mix(in srgb,var(--j54-act) 8%,transparent);color:var(--j54-act)}
[bj59-page] [class*=nameGroup]{gap:0}
html[bj-active] body [bj59-page] [class*=nameGroup] input{
  border:0!important;border-radius:0!important;box-shadow:none!important;
  padding-block:0!important;padding-left:0!important;background:none!important;
  color:var(--j54-ink)!important;font-size:18px!important;font-weight:700;line-height:1.4
}
html[bj-active] body [bj59-page] [class*=nameGroup] input[class*=titleInput]{
  font-size:13px!important;font-weight:400;min-height:28px;color:var(--j54-dim)!important
}
html[bj-active] body [bj59-page] .bj59-tabs{
  display:flex;justify-content:space-between;gap:4px;align-items:stretch;
  border-bottom:1px solid var(--j54-hair);margin:0 0 14px
}
html[bj-active] body [bj59-page] :is(button.bj59-tab,button.bj59-return){
  display:inline-flex!important;justify-content:center;align-items:center;
  background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;
  margin:0!important;padding:0 3px!important;color:var(--j54-dim)!important;
  position:relative;min-height:44px;min-width:0;cursor:pointer;touch-action:manipulation;
  font-size:14.5px!important;line-height:1.4;font-weight:500
}
html[bj-active] body [bj59-page] button.bj59-return{min-width:27px;margin-left:-4px!important}
.bj59-return svg{height:19px;width:19px;transform:rotate(90deg)}
html[bj-active] body [bj59-page] .bj59-tab[aria-pressed=true]{color:var(--j54-act)!important;font-weight:700}
.bj59-tab[aria-pressed=true]::after{content:'';position:absolute;inset:auto 2px -1px;height:2px;background:currentColor}
.bj59-tab:focus-visible,.bj59-return:focus-visible{outline:1px solid var(--j54-act);outline-offset:-1px}

/* Only partition the native sections that are known to this editor. */
html[bj-active] body [bj59-page]:not([bj59-page=main]) > [class*=locksRow]:not(:has([class*=lorebookRow])),
html[bj-active] body [bj59-page]:not([bj59-page=main]) > [class*=section] > :not([class*=descControls]),
html[bj-active] body [bj59-page]:not([bj59-page=manage]) > [class*=section] > [class*=descControls],
html[bj-active] body [bj59-page]:not([bj59-page=words]) > [class*=pronounSection],
html[bj-active] body [bj59-page]:not([bj59-page=links]) > :is([class*=bindingRow],[class*=tagBindingSection]),
html[bj-active] body [bj59-page]:not([bj59-page=links]) > [class*=locksRow] > [class*=lorebookRow],
html[bj-active] body [bj59-page]:not([bj59-page=manage]) > [class*=folderRow],
html[bj-active] body [bj59-page]:not([bj59-page=manage]) > [class*=locksRow]:has([class*=lorebookRow]) > button,
html[bj-active] body [bj59-page]:is([bj59-page=main],[bj59-page=words]) > [class*=locksRow]:has([class*=lorebookRow]),
html[bj-active] body [bj59-page]:is([bj59-page=words],[bj59-page=links]) > :is([class*=section],[class*=actions]),
html[bj-active] body [bj59-page=main] > [class*=actions] > button:nth-of-type(n+3),
html[bj-active] body [bj59-page=manage] > [class*=actions] > button:nth-of-type(-n+2){display:none!important}

html[bj-active] body [bj59-page] :is([class*=descriptionLabel],[class*=tagBindingTitle],[class*=pronounTitle]){
  color:var(--j54-ink)!important;font-size:15.5px!important;font-weight:650;letter-spacing:-.015em
}
html[bj-active] body [bj59-page] [class*=descriptionHeader]{gap:6px;min-height:32px;flex-wrap:wrap}
html[bj-active] body [bj59-page] [class*=descriptionHeader]>button{font-size:12px!important;background:none!important;border:0!important;color:var(--j54-dim)!important;padding:2px 4px!important}
html[bj-active] body [bj59-page] textarea[class*=descTextarea]{
  background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;
  color:var(--j54-ink)!important;line-height:1.7!important;font-size:max(16px,calc(16px * var(--by4-scale,1)))!important;
  letter-spacing:-.012em;overflow-wrap:anywhere;padding-block:4px 7px!important;padding-left:0!important
}
html[bj-active] body [bj59-page] textarea[class*=descTextarea]:not([bj58-custom]){height:clamp(156px,30dvh,330px)!important}
html[bj-active] body [bj59-page] :is(textarea[class*=descTextarea],[class*=nameGroup] input):focus{box-shadow:0 1px var(--j54-act)!important}
html[bj-active] body [bj59-page] > :is([class*=locksRow],[class*=actions],[class*=bindingRow],[class*=folderRow]){
  display:flex;align-items:center;flex-wrap:wrap;gap:4px 14px;
  border-top:1px solid var(--j54-hair);padding:8px 0;margin-top:5px
}
html[bj-active] body [bj59-page] > [class*=locksRow]:not(:has([class*=lorebookRow])),[bj59-page]>[class*=actions]{justify-content:space-between}
html[bj-active] body [bj59-page] > :is([class*=locksRow],[class*=actions]) > button{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:37px;
  max-width:100%;padding:5px 2px!important;border:0!important;box-shadow:none!important;
  background:none!important;color:var(--j54-dim)!important;font-size:13px!important;white-space:normal;word-break:keep-all
}
html[bj-active] body [bj59-page] > [class*=locksRow] > button[class*=toggleBtnActive],
html[bj-active] body [bj59-page=main] > [class*=actions] > button:first-of-type{color:var(--j54-act)!important;font-weight:650}
[bj59-page] > [class*=locksRow] > button[class*=toggleBtnActive]::after{content:'✓';font-weight:700}
[bj59-page] > [class*=actions] > button:disabled{opacity:.42}
html[bj-active] body [bj59-page=manage] > [class*=actions] > button:nth-of-type(3)::after{content:'복제'}
html[bj-active] body [bj59-page=manage] > [class*=actions] > button:nth-of-type(4)::after{content:'삭제'}
html[bj-active] body [bj59-page=manage] > [class*=actions] > button:nth-of-type(4){color:var(--lumiverse-danger,#bd4757)!important}
html[bj-active] body [bj59-page=manage] > [class*=actions] > button{width:auto!important}
html[bj-active] body [bj59-page=manage] > [class*=section]::before{content:'설명 삽입 위치 · 역할';font-size:14px;font-weight:600}
html[bj-active] body [bj59-page=links] > [class*=locksRow]{border:0;margin:0;padding-top:0}
html[bj-active] body [bj59-page=links] > [class*=locksRow]::before{content:'월드북';flex:0 0 100%;font-size:14px;font-weight:600;margin-bottom:5px}
html[bj-active] body [bj59-page] > :is([class*=pronounSection],[class*=tagBindingSection]){
  background:none!important;border-radius:0!important;border:none!important;box-shadow:none!important;padding:0!important
}
html[bj-active] body [bj59-page] > [class*=tagBindingSection]{border-top:1px solid var(--j54-hair)!important;padding-top:14px!important;margin-top:6px}
html[bj-active] body [bj59-page] [class*=pronounGrid]{grid-template-columns:1fr!important;gap:12px}
html[bj-active] body [bj59-page] [class*=pronounField]{gap:3px}
html[bj-active] body [bj59-page] [class*=pronounLabel]{font-size:13.5px!important;color:var(--j54-ink)!important}
html[bj-active] body [bj59-page] [class*=pronounInputWrap]{min-height:39px;border-radius:8px}
html[bj-active] body [bj59-page] input[class*=pronounInput]{width:100%;min-width:0;font-size:15px!important}
html[bj-active] body [bj59-page] :is([class*=pronounHint],[class*=tagBindingHint],[class*=tagBindingMeta]){
  font-size:12.5px!important;line-height:1.55;color:var(--j54-dim)!important;overflow-wrap:anywhere
}
[bj59-page] :is([class*=descControls],[class*=tagBindingControls],[class*=tagBindingHeader]){flex-wrap:wrap;min-width:0}
[bj59-page] [class*=descControls] > select{min-height:36px;flex:1 1 100px;min-width:0;max-width:100%}
[bj59-page] [class*=tagBindingSelect]{min-width:min(180px,100%);max-width:100%}
[bj59-page] [class*=lorebookRow]{width:100%;min-width:0}
html[bj-reader] body [data-component=MessageList] [bj60-empty]{display:none!important}
#bj52-slide .bj60-body{border-block:1px solid var(--r-line);margin-top:11px;padding:6px 0 8px}
#bj52-slide .bj60-row{display:flex;align-items:center;justify-content:space-between;gap:13px;min-height:39px}
#bj52-slide .bj60-row .bj52-label{margin:0}
#bj52-slide .bj60-text{min-height:35px;font-weight:540;font-size:12.5px;letter-spacing:-.02em;background:none;color:var(--r-act);padding:0 1px;white-space:nowrap}
#bj52-slide .bj60-row:first-child button{color:var(--r-muted);font-weight:450}
#bj52-slide .bj60-row>.bj60-select,#bj52-slide .bj60-colors{flex:1 1 0;min-width:0}
#bj52-slide .bj60-select{display:flex;align-items:center;position:relative;min-width:0;flex:1}
#bj52-slide .bj60-select svg{pointer-events:none;position:absolute;right:0;width:14px;height:14px;color:var(--r-muted)}
#bj52-slide .bj60-select select{
 appearance:none;border:none;background:none;box-shadow:none;color:var(--r-fg);font:inherit;font-size:13px;border-radius:0;
 min-height:37px;line-height:1.35;max-width:100%;width:100%;padding:0 18px 0 0;cursor:pointer;letter-spacing:-.02em;
 text-overflow:ellipsis;white-space:nowrap;overflow:hidden
}
#bj52-slide .bj60-select option{background:var(--r-paper);color:var(--r-fg)}
#bj52-slide .bj60-steps,#bj52-slide .bj60-italics{display:flex;flex:none;width:111px;align-items:center;justify-content:space-between}
#bj52-slide .bj60-steps{background:var(--r-soft);border-radius:12px}
#bj52-slide .bj60-steps .bj60-step{font-size:17px;min-height:32px;min-width:32px;color:var(--r-act)}
#bj52-slide .bj60-px{font-variant-numeric:tabular-nums;font-size:12.5px}
#bj52-slide .bj60-italics label{width:100%;padding-left:7px}
#bj52-slide[data-side=right] .bj60-preview{font-weight:400;letter-spacing:-.012em;word-break:keep-all;margin:6px 0 0;border-radius:11px;line-height:1.6;max-height:8.3em;overflow:auto}
#bj52-slide .bj60-end{min-height:35px;gap:5px}
#bj52-slide .bj60-end small{font-size:11.5px;margin:0;word-break:keep-all}
#bj52-slide .bj60-all{font-size:13px;font-weight:600}
@media(max-width:350px){
 #bj52-slide .bj60-row{gap:9px}
 #bj52-slide :is(.bj60-steps,.bj60-italics){width:99px}
 #bj52-slide .bj60-steps .bj60-step{min-width:29px}
 #bj52-slide .bj60-select select{font-size:12px;padding-right:14px}
}

#bj52-slide .bj61-version{margin-inline:9px auto;font:500 11px/1.4 var(--b5-font);color:var(--r-muted);letter-spacing:.01em;white-space:nowrap}
#bj52-slide .bj61-cache{margin:8px 0 0;padding:0;background:none;border:0;color:var(--r-fg)}
#bj52-slide .bj61-cache summary{cursor:pointer;display:flex;align-items:center;list-style:none;gap:7px;min-height:38px;font:550 13px/1.5 var(--b5-font)}
#bj52-slide .bj61-cache summary::-webkit-details-marker{display:none}
#bj52-slide .bj61-cache summary>small{margin-left:auto;font-size:11px;color:var(--r-muted);font-weight:400}
#bj52-slide .bj61-cache summary>svg{color:var(--r-muted);width:15px;height:15px}
#bj52-slide .bj61-cache[open] summary>svg:last-child{transform:rotate(180deg)}
#bj52-slide .bj61-rows{font:400 clamp(10px,2.92vw,12px)/1.55 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
#bj52-slide .bj61-rows>div{display:grid;grid-template-columns:1.06fr 1fr 1fr .88fr 1.07fr;gap:3px;text-align:right;align-items:center;padding:4px 0}
#bj52-slide .bj61-rows span{min-width:0;overflow-wrap:anywhere}
#bj52-slide .bj61-rows span:first-child{text-align:left}
#bj52-slide .bj61-head{border-bottom:1px solid var(--r-line);color:var(--r-muted)}
#bj52-slide .bj61-note{margin:6px 0 0;font-size:11px;color:var(--r-muted);line-height:1.5;word-break:keep-all}
#bj52-slide .bj61-actions{display:flex;justify-content:space-between}
#bj52-slide .bj61-actions button:first-child{color:var(--r-muted)}
#bj52-slide .bj61-copybox{display:block;box-sizing:border-box;width:100%;height:126px;background:var(--r-soft);color:var(--r-fg);border:0;border-radius:8px;padding:7px;font-size:12px}
/* Inline reader controls. No OS color dialog. */
#bj52-slide .bj62-colors{padding:4px 0;margin-block:5px;border-block:1px solid var(--r-line)}
#bj52-slide .bj62-color-row,#bj52-slide .bj62-photoRow{min-height:36px;font-size:13px;gap:6px}
#bj52-slide .bj62-color-row>span{margin-right:auto}
#bj52-slide .bj62-color-row button{min-height:36px;font-size:13px}
#bj52-slide button.bj62-fold{gap:5px;margin-right:auto}
#bj52-slide .bj62-fold svg{height:13px;width:13px;color:var(--r-muted)}
#bj52-slide .bj62-fold[aria-expanded=true] svg{transform:rotate(180deg)}
#bj52-slide .bj62-tone{gap:10px;padding:0 3px;justify-content:flex-end;min-width:88px}
#bj52-slide .bj62-tone span{color:var(--r-muted);font:500 11px/1.5 var(--b5-font);font-variant-numeric:tabular-nums;letter-spacing:.02em}
#bj52-slide .bj62-tone[aria-expanded=true] span{color:var(--r-act)}
#bj52-slide :is(.bj62-tone,.bj62-chip) i{display:block;border-radius:50%;height:19px;width:19px;border:1px solid color-mix(in srgb,var(--r-fg) 10%,transparent)}
#bj52-slide .bj62-tone[aria-expanded=true] i,#bj52-slide .bj62-chip[aria-pressed=true] i{outline:1.5px solid var(--r-act);outline-offset:2px}
#bj52-slide .bj62-color-row .bj60-italics{display:flex;width:auto;font-size:12px;color:var(--r-muted)}
#bj52-slide .bj62-color-row .bj60-italics label{gap:7px;padding:0;font-size:12px}
#bj52-slide .bj62-tray,#bj52-slide .bj62-symbols{padding:8px 9px 4px;background:var(--r-soft);margin:2px 0 6px;border-radius:13px}
#bj52-slide .bj62-palette{display:grid;grid-template-columns:repeat(8,1fr);gap:0}
#bj52-slide button.bj62-chip{min-height:33px;width:100%;background:none;min-width:0}
#bj52-slide .bj62-chip i{width:21px;height:21px}
#bj52-slide .bj62-links,#bj52-slide .bj62-pairs,#bj52-slide .bj62-meta{display:flex;align-items:center;justify-content:space-between;gap:4px}
#bj52-slide .bj62-links{margin:4px 2px 0;border-top:1px solid var(--r-line)}
#bj52-slide .bj62-links button{font-size:12px;color:var(--r-muted);border-radius:5px}
#bj52-slide .bj62-links button:last-child,#bj52-slide .bj62-links [aria-pressed=true],#bj52-slide .bj62-links [aria-expanded=true]{font-weight:650;color:var(--r-act)}
#bj52-slide .bj62-links button:first-child{font-weight:500}
#bj52-slide .bj62-sv{position:relative;touch-action:none;cursor:crosshair;height:115px;border-radius:9px;margin:7px 3px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}
#bj52-slide .bj62-sv i{position:absolute;top:50%;left:50%;border:2px solid white;box-shadow:0 1px 4px #14142877,0 0 0 1px #14142844;border-radius:50%;width:14px;height:14px;transform:translate(-50%,-50%);pointer-events:none}
#bj52-slide .bj62-meta{gap:15px;margin:8px 0 7px 4px}
#bj52-slide input.bj62-hue{border:none;cursor:pointer;touch-action:none;flex:1;background:transparent;height:28px;padding:0}
#bj52-slide input.bj62-hue::-webkit-slider-runnable-track{background:linear-gradient(90deg,#f33,#ff0,#0f0,#0ff,#00f,#f0f,#f33);height:7px;border-radius:7px}
#bj52-slide input.bj62-hue::-moz-range-track{background:linear-gradient(90deg,#f33,#ff0,#0f0,#0ff,#00f,#f0f,#f33);height:7px;border-radius:7px}
#bj52-slide input.bj62-hue::-webkit-slider-thumb{appearance:none;width:14px;height:14px;margin-top:-3.5px;border-radius:50%;background:white;box-shadow:0 1px 5px #14142866}
#bj52-slide input.bj62-hex{font:500 13px/1.3 monospace;letter-spacing:.02em;height:32px;width:85px;text-align:center;border:0;background:var(--r-paper);border-radius:8px;padding:0}
#bj52-slide .bj62-marks{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#bj52-slide .bj62-marks label{font-size:11.5px;color:var(--r-muted);min-width:0;text-align:left}
#bj52-slide .bj62-marks input{line-height:1.2;height:33px;text-align:center;color:var(--r-fg);margin-top:4px;padding:0 5px;border:none;background:var(--r-paper);border-radius:8px}
#bj52-slide .bj62-pairs{margin-top:3px}
#bj52-slide button.bj62-pair{flex:1;min-height:32px;letter-spacing:0;white-space:nowrap;background:none;color:var(--r-muted)}
#bj52-slide .bj62-pair[aria-pressed=true]{font-weight:700;color:var(--r-act)}
#bj52-slide .bj62-digits,#bj52-slide .bj62-widthSet,#bj52-slide .bj62-measure{display:flex;align-items:center;justify-content:center;gap:2px}
#bj52-slide .bj62-digits small{font-size:10px;opacity:.75}
#bj52-slide .bj62-digits input.bj60-px,#bj52-slide .bj62-measure input{border:none;box-shadow:none;background:transparent;padding:0;width:22px;height:30px;border-radius:6px;font-size:13px;text-align:center;font-variant-numeric:tabular-nums}
#bj52-slide .bj62-measure{border-radius:11px;background:var(--r-soft);width:93px;gap:3px}
#bj52-slide .bj62-widthSet{gap:12px}
#bj52-slide .bj62-widthSet button{font-size:11px;color:var(--r-muted)}
#bj52-slide .bj62-measure input{width:43px}
#bj52-slide .bj62-measure .bj60-select{flex:0 0 33px}
#bj52-slide .bj62-measure select{font-size:12px;min-height:32px;padding-right:14px}
#bj52-slide .bj60-preview{overflow-wrap:anywhere;word-break:keep-all}
/* Suppress restored floating chat heads regardless of portal nesting. */
html body [data-chat-id][data-head-idx],html body [data-chat-id][class*="head" i]:has(> [class*="avatar" i]),
html body [bj62-orphan],html body [bj62-restored]{display:none!important;pointer-events:none!important}
html body :is(div,aside):not([data-app-root]):has(> [data-chat-id][data-head-idx]){visibility:hidden!important;opacity:0!important;pointer-events:none!important}
html:not([bj57-dock]) :is([data-spindle-host-surface="portrait_dock.workspace"],[data-surface-id="portrait_dock.workspace"]) aside[aria-label$=" portrait dock"],
html:not([bj57-dock]) aside[aria-label$=" portrait dock"],html:not([bj57-portrait]) [data-component="ChatView"] :is([class*="portraitSide"],[class*="panelOuterMobile"],[class*="portraitBackdrop"]){display:none!important}
html[bj-active] [data-app-root]>div:not([data-duo-drawer]):not([class*=wrapperOpen]):has(>[data-lumiverse-surface=viewport-drawer]){opacity:0!important}
/* A compact composer with a separate top-right height switch. */
html[bj-reader][data-theme-mode=dark]{--bj63-icon:#9297a3}
${toolsRowCSS}[bj63-expand]{--bj63-max:max(var(--b5-h),min(45dvh,420px))}
@supports (field-sizing:content){
 ${toolsRowCSS}[bj63-expand]{--bj63-grow:auto}
 ${toolsRowCSS}[bj63-expand] textarea[name=chat-message]{field-sizing:content!important;min-width:0!important}
}
${toolsRowCSS} :is(textarea[name=chat-message],[class*=textareaMirror]){text-size-adjust:100%!important;-webkit-text-size-adjust:100%!important}
${toolsRowCSS} textarea[name=chat-message]::placeholder{font-size:inherit!important;letter-spacing:inherit!important}
${toolsRowCSS} [class*=textareaMirror]{height:100%!important}
${toolsRowCSS} > button.bj63-grow{
  appearance:none!important;display:grid!important;place-items:center!important;justify-self:end!important;align-self:center!important;
  position:relative!important;grid-area:1 / 4 / 2 / 5!important;width:44px!important;height:28px!important;
  margin:0!important;padding:0!important;border:0!important;background:none!important;min-width:0!important;min-height:0!important;
  border-radius:12px!important;box-shadow:none!important;cursor:pointer;touch-action:manipulation
}
${toolsRowCSS} > button:is(.bj59-stars,.bj63-grow){color:var(--bj63-icon)!important}
${toolsRowCSS} > button.bj63-grow svg{width:12.24px!important;height:12.24px!important;stroke-width:2.15!important;z-index:1;pointer-events:none}
${toolsRowCSS} > button.bj63-grow::before{content:none!important}
${toolsRowCSS} > button.bj63-grow::after{content:none!important}
${toolsRowCSS} > button.bj63-grow[aria-pressed=true]::before{content:""!important;position:absolute!important;inset:auto!important;top:50%!important;left:50%!important;transform:translate(-50%,-50%)!important;width:21px!important;height:21px!important;border-radius:50%!important;display:block!important;background:color-mix(in srgb,var(--bj63-icon) 19%,transparent)!important;pointer-events:none}
${toolsRowCSS} > button.bj63-grow:focus-visible{outline:1px solid var(--b5-hot)!important;outline-offset:-2px}
${toolsRowCSS} > button:is(.bj59-stars,.bj63-grow):active{color:var(--b5-quiet)!important}
@media(max-height:440px){
 ${toolsRowCSS} > button.bj63-grow,${toolsRowCSS} > .bj5-pair button{height:26px!important}
}
#bj52-slide .bj63-spaces{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin:4px 0 8px;container-type:inline-size}
#bj52-slide :is(.bj63-space,.bj63-knob){display:flex;align-items:center}
#bj52-slide .bj63-space{justify-content:space-between;gap:6px;min-height:34px}
#bj52-slide .bj63-space label{font-size:12.5px;word-break:keep-all;white-space:nowrap}
#bj52-slide .bj63-knob{background:var(--r-soft);border-radius:11px;height:32px}
#bj52-slide .bj63-knob button{width:28px;height:32px;min-height:0;line-height:1;color:var(--r-act);font-size:16px}
#bj52-slide .bj63-knob input.bj63-value{height:28px;width:32px;padding:0;font-size:12px;letter-spacing:-.02em;text-align:center;background:none;border:none;border-radius:6px;font-variant-numeric:tabular-nums}
#bj52-slide .bj63-knob small{font-size:10px;color:var(--r-muted);padding-right:2px}
#bj52-slide .bj63-knob:has(input:placeholder-shown) small{display:none}
#bj52-slide .bj63-knob input:placeholder-shown{width:45px}
#bj52-slide .bj63-first{display:block}
@container(max-width:285px){
 #bj52-slide .bj63-space{width:100%;min-height:30px}
 #bj52-slide .bj63-knob {width:100px;justify-content:space-between}
}
/* The shell owns the only rounded corners. Match the caret, ink and mirror bounds. */
${toolsRowCSS} > div:has(>textarea[name=chat-message]){
  overflow:visible!important;border-radius:0!important;clip-path:none!important;mask:none!important;-webkit-mask:none!important
}
${toolsRowCSS} :is(textarea[name=chat-message],[class*=textareaMirror]){
  border-radius:0!important;clip-path:none!important;mask:none!important;-webkit-mask:none!important;
  border:0!important;padding:2px 3px!important;text-indent:0!important;
  overflow-x:hidden!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;
}
${toolsRowCSS} textarea[name=chat-message]{appearance:none!important;-webkit-appearance:none!important}
${toolsRowCSS} > [class*=sendBtnShell] > button[class*=sendBtnStop]{
  background:var(--by4-ink-btn,var(--lumiverse-primary,#223053))!important;
  background:color-mix(in srgb,var(--by4-ink-btn,var(--lumiverse-primary,#223053)) 54%,var(--b5-bg))!important;
  color:var(--by4-on,var(--lumiverse-primary-contrast,#fff))!important;box-shadow:none!important
}
${toolsRowCSS} > [class*=sendBtnShell] > button[class*=sendBtnStop] > :is(svg,span){display:none!important}
${toolsRowCSS} > [class*=sendBtnShell] > button[class*=sendBtnStop]::before{
  content:""!important;display:block!important;width:16px!important;height:16px!important;pointer-events:none;
  background:currentColor!important;-webkit-mask:var(--bj51-paw) center/contain no-repeat!important;mask:var(--bj51-paw) center/contain no-repeat!important
}
html[bj-active] #bj-tray:has(>.bj63-stop){
  inset:0;margin:auto;width:min(304px,calc(100% - 40px));height:fit-content;max-height:calc(100dvh - 20px);
  border-radius:20px;box-shadow:0 12px 38px #1427481c
}
#bj-tray .bj63-stop{padding:24px 16px 16px;font-family:var(--b5-font,system-ui)}
#bj-tray .bj63-stop h2{font:650 16px/1.5 var(--b5-font,system-ui);margin:0 0 19px;text-align:center;letter-spacing:-.02em;color:var(--bj-fg)}
#bj-tray .bj63-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#bj-tray .bj63-actions button{border-radius:12px;font-size:14px;background:color-mix(in srgb,var(--bj-fg) 5%,var(--bj-paper));min-height:42px;padding:6px}
#bj-tray .bj63-actions button:focus-visible{outline:1px solid var(--bj-hot);outline-offset:2px}
#bj-tray .bj63-actions .bj63-confirm{background:var(--bj-tint);color:var(--bj-hot);font-weight:600}
#bj-tray .bj63-bill{font:400 13px/1.55 var(--b5-font,system-ui);font-variant-numeric:tabular-nums;word-break:keep-all;overflow-wrap:anywhere;color:var(--bj-fg);padding-top:6px}
#bj-tray .bj63-bill .bj-tray-head{padding:4px 0 10px}
#bj-tray .bj63-bill h2{flex:1;font-size:16px;letter-spacing:-.02em}
#bj-tray .bj63-bill .bj-tray-head button{display:grid;place-items:center;width:38px;padding:0;background:none;color:var(--bj-mid)}
#bj-tray .bj63-bill .bj-tray-head button:last-child{margin-right:-8px}
#bj-tray .bj63-bill .bj-tray-head svg{width:17px;height:17px}
#bj-tray .bj63-bill .bj-tray-head button:disabled{opacity:.45}
#bj-tray .bj63-sub,#bj-tray .bj63-note,#bj-tray .bj63-bill small{font-size:12px;color:var(--bj-mid);line-height:1.55}
#bj-tray .bj63-total{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0 8px;margin:2px 0 8px}
#bj-tray .bj63-total strong{font-size:clamp(20px,6vw,26px);font-weight:660;letter-spacing:-.03em;color:var(--bj-hot)}
#bj-tray .bj63-lines{display:grid;grid-template-columns:1fr auto;gap:9px 8px;padding:14px 0;margin:16px 0 4px;border-block:1px solid var(--bj-line)}
#bj-tray .bj63-lines dd{margin:0;text-align:right;font-weight:580}
#bj-tray .bj63-lines dt{margin:0;display:flex;align-items:center;gap:0 6px;flex-wrap:wrap}
#bj-tray .bj63-model,#bj-tray .bj63-fx{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 0 8px}
#bj-tray .bj63-model small{display:block;font-size:11px}
#bj-tray .bj63-model>span:last-child{flex:none;max-width:52%}
#bj-tray .bj63-fx{justify-content:flex-start}
#bj-tray .bj63-fx input{border:1px solid var(--bj-line);border-radius:10px;padding:6px 9px;width:102px;font-size:13px;text-align:right;color:var(--bj-fg);background:transparent}
#bj-tray .bj63-detail summary{padding:9px 0;font-size:13px;cursor:pointer;color:var(--bj-mid)}
#bj-tray .bj63-bill p{margin:10px 0 0}
#bj-tray .bj63-retry{margin:8px 0 0;color:var(--bj-hot);background:var(--bj-tint)}
/* 5.21.1 • Compact punctuation and reply metadata */
html[bj-reader] [data-message-id][data-part=character] .dem-tail{display:none!important}
${toolsRowCSS}{
 --bj67-rule:color-mix(in srgb,var(--b5-ink) 18%,var(--b5-bg));
 border-radius:17px!important;box-shadow:0 3px 15px #3c2e2410!important;
}
${toolsRowCSS} > div:has(>textarea[name=chat-message]){
 border-top:1px solid color-mix(in srgb,var(--b5-ink) 12%,transparent)!important;
 padding-top:6px!important;margin:1px 1px 4px!important
}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes){
 grid-area:3 / 1 / 4 / 2!important;justify-self:start!important;align-self:center!important;
 display:inline-grid!important;position:relative!important;place-items:center!important;
 box-sizing:border-box!important;width:25.6px!important;height:25.6px!important;min-width:0!important;min-height:0!important;
 margin:0 0 0 3px!important;padding:0!important;border:1px solid var(--bj67-rule)!important;border-radius:50%!important;
 background:transparent!important;box-shadow:0 1px 2px #101c2b06!important;
 cursor:pointer;touch-action:manipulation;appearance:none!important;user-select:none;-webkit-user-select:none;
 color:color-mix(in srgb,var(--b5-ink) 78%,var(--b5-bg))!important
}
${toolsRowCSS} > button.bj67-quotes{margin-left:37.6px!important}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes)::after{
 content:""!important;display:block!important;position:absolute!important;inset:-9px -5.5px -9px -11px!important;
 border-radius:50%!important;pointer-events:auto!important;transform:none!important;background:none!important
}
${toolsRowCSS} > button.bj67-quotes::after{inset:-9px -11px -9px -5.5px!important}
${toolsRowCSS} > button.bj67-quotes::before{content:none!important}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes) svg{width:13.6px!important;height:13.6px!important;pointer-events:none;stroke-width:1.95!important}
${toolsRowCSS} > button.bj67-quotes svg{stroke-width:2.65!important;transform:translateY(-1px)!important}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes):disabled{opacity:.42!important}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes):focus-visible{outline:2px solid var(--b5-hot);outline-offset:1px}
${toolsRowCSS} > button.bj51-model{height:31px!important;min-height:0!important;max-width:calc(100% - 83px)!important;
 border:1px solid var(--bj67-rule)!important;border-radius:99px!important;padding:0 11px!important;
 font-size:clamp(11px,calc(11px * var(--lumiverse-font-scale,1)),14px)!important;gap:5px!important}
${toolsRowCSS} > button:is(.bj59-stars,.bj67-quotes,.bj51-model):active{background:var(--bj-tint)!important;color:var(--b5-hot)!important}
${toolsRowCSS} > .bj5-pair button svg{width:13px!important;height:13px!important;stroke-width:1.85!important}
${toolsRowCSS} > [class*=sendBtnShell]>button:not([class*=sendBtnStop]){width:31px!important;height:31px!important}
${toolsRowCSS} > [class*=sendBtnShell]{position:relative;justify-content:end!important}
${toolsRowCSS} > [class*=sendBtnShell]::before{content:'';position:absolute;left:6px;top:8px;bottom:8px;width:1px;background:var(--bj67-rule)}
@media(max-width:300px){${toolsRowCSS}{grid-template-columns:minmax(0,1fr) 0 0 41px!important}${toolsRowCSS} > .bj5-pair button{width:23px!important;flex-basis:23px!important}}
html .bj67-line{display:none}
html[bj-reader] [data-message-id][data-part=character] .bj67-line{
 display:flex!important;align-items:center;justify-content:flex-end;align-self:stretch;flex-wrap:wrap;gap:0;
 box-sizing:border-box;min-width:0;margin:3px 0 0 auto!important;min-height:32px;
 font:400 12px/1.4 var(--b5-font)!important;letter-spacing:0;font-variant-numeric:tabular-nums;
 color:color-mix(in srgb,var(--b5-ink) 63%,var(--b5-bg));user-select:none;-webkit-user-select:none
}
html[bj-reader] [data-component=BubbleMessage] .bj67-line{padding-inline:8px}
html[bj-reader] .bj67-line .bj67-data{font:inherit!important;letter-spacing:-.01em;white-space:nowrap;color:inherit!important;margin-right:5.8px}
html[bj-reader] .bj67-line > button:is(.bj53-more,.bj67-money){
 display:grid!important;place-items:center!important;position:relative;flex:0 0 25px!important;box-sizing:border-box!important;
 width:25px!important;height:32px!important;min-width:0!important;min-height:0!important;margin:0!important;
 border:0!important;background:transparent!important;padding:0!important;box-shadow:none!important;
 border-radius:50%!important;color:var(--b5-quiet)!important;cursor:pointer;touch-action:manipulation
}
html[bj-reader] .bj67-line > button.bj67-money{color:color-mix(in srgb,var(--b5-ink) 35%,#bd804e)!important}
html[bj-reader][data-theme-mode=dark] .bj67-line > button.bj67-money{color:#f1bd89!important}
html[bj-reader] .bj67-line > button.bj53-more{margin-right:-1.5px!important}
html[bj-reader] .bj67-line > button:is(.bj53-more,.bj67-money):is(:active,[aria-expanded=true]){background:var(--bj-tint)!important}
html[bj-reader] .bj67-line button:is(.bj53-more,.bj67-money):after{content:'';position:absolute;inset:-4px 0;pointer-events:auto}
html[bj-reader] .bj67-line > button.bj67-money:after{left:-8px}
html[bj-reader] .bj67-line > button.bj53-more:after{right:-8px}
html[bj-reader] .bj67-line > button.bj53-more svg{width:16px!important;height:16px!important;stroke-width:3.4!important}
html[bj-reader] .bj67-line > button.bj67-money svg{width:17.1px!important;height:17.1px!important;stroke-width:1.35!important}
html[bj-reader] [data-message-id]:has(.bj67-line) [data-spindle-mount=message_footer] [data-lv-receipt],
html[bj-reader] [data-message-id]:has(.bj67-line) .lv-receipt-bridge{display:none!important}
html[bj-reader] [data-message-id]:has(.bj67-line) [data-spindle-mount=message_footer]:not(:has(>:not([data-lv-receipt],.lv-receipt-bridge))){display:none!important}
#bj67-paper{
 --ivory:#fffefa;--brown:#342e2d;--muted:#786e69;--red:#b53237;--rule:#dfdad4;
 position:fixed;z-index:10155;box-sizing:border-box;max-width:calc(100vw - 18px);
 width:222px;inset:auto;margin:0;padding:0;border:0;background:none;color:var(--brown);
 text-align:left;font:400 13px/1.45 var(--b5-font,system-ui);letter-spacing:-.01em;
 font-variant-numeric:tabular-nums;filter:drop-shadow(0 1px 1px #25170c32) drop-shadow(0 8px 16px #2310151c);
 isolation:isolate;transform-origin:85% 100%;-webkit-text-size-adjust:100%;text-size-adjust:100%
}
html[data-theme-mode=dark] #bj67-paper{--ivory:#302d2c;--brown:#f9f2e8;--muted:#c4b9af;--red:#f09a94;--rule:#56514b;color-scheme:dark}
#bj67-paper *{box-sizing:border-box}
#bj67-paper .bj67-body{
 border-radius:11px 11px 0 0;background:var(--ivory);padding:0 18px 9px;
 overflow:auto;max-height:calc(100dvh - 36px);overscroll-behavior:contain;
 scrollbar-width:thin;word-break:keep-all;overflow-wrap:anywhere
}
#bj67-paper .bj67-body::before,#bj-tray .bj63-bill::before{
 display:block;content:'';height:8px;margin:0 -18px 9px;
 background:repeating-linear-gradient(-62deg,#b93437 0 8px,transparent 8px 16px)
}
#bj67-paper::after,#bj-tray .bj63-bill::after{
 content:'';display:block;height:8px;background:var(--ivory);
 mask:linear-gradient(135deg,#000 50%,transparent 51%) 0 0 / 14px 100% repeat-x,linear-gradient(225deg,#000 50%,transparent 51%) 0 0 / 14px 100% repeat-x;
 -webkit-mask:linear-gradient(135deg,#000 50%,transparent 51%) 0 0 / 14px 100% repeat-x,linear-gradient(225deg,#000 50%,transparent 51%) 0 0 / 14px 100% repeat-x
}
#bj67-paper .bj67-head{display:flex;align-items:center;flex-direction:column;gap:2px;text-align:center}
#bj67-paper .bj67-head strong{display:block;font-size:17px;line-height:1.35;font-weight:680;color:var(--brown);letter-spacing:-.025em}
#bj67-paper time{color:var(--muted);font-size:12px;letter-spacing:0}
#bj67-paper .bj67-cat,#bj-tray .bj67-cat{width:36px!important;height:36px!important;display:inline-block;vertical-align:middle}
#bj67-paper .bj67-rows{margin:12px 0 10px;padding:10px 0;display:grid;grid-template-columns:1fr auto;gap:6px 8px;border-block:1px dashed var(--rule)}
#bj67-paper :is(dt,dd){margin:0;font:inherit;color:var(--brown);line-height:1.55}
#bj67-paper dt{color:var(--muted)}
#bj67-paper dd{font-weight:520;text-align:right}
#bj67-paper dt.bj71-part,#bj-tray .bj63-lines dt.bj71-part{position:relative;padding-left:13px}
#bj67-paper dt.bj71-part::before,#bj-tray .bj63-lines dt.bj71-part::before{content:'';position:absolute;left:2px;top:.45em;width:5px;height:5px;border:solid currentColor;border-width:0 0 1px 1px;opacity:.45}
#bj67-paper dd.bj71-unknown{color:var(--muted);font-size:12px;align-self:center}
#bj67-paper .bj67-sum{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:2px 7px;align-items:baseline}
#bj67-paper .bj67-sum span{flex:1 0 auto;font-weight:650}
#bj67-paper .bj67-sum strong{font-size:21px;font-weight:700;letter-spacing:-.03em;line-height:1.4}
#bj67-paper .bj67-sum s{font:inherit;color:var(--muted)}
#bj67-paper .bj67-sum .bj67-none{font-size:14px}
#bj67-paper .bj67-corner{display:flex;justify-content:space-between;align-items:center;height:0;position:relative;top:15px;margin:0 -10px}
#bj67-paper button{appearance:none;cursor:pointer;display:grid;place-items:center;margin:0;border:none!important;background:none!important;box-shadow:none!important;font:inherit;color:var(--muted);padding:0;width:32px;height:32px;min-height:0}
#bj67-paper button:is(:hover,:focus-visible){color:var(--red)}
#bj67-paper button svg{width:15px;height:15px}
#bj67-paper .bj67-pref{padding:10px 0 3px;margin-top:6px;border-top:1px dashed var(--rule);color:var(--muted);font-size:12px}
#bj67-paper .bj67-pref[hidden]{display:none!important}
#bj67-paper .bj67-pref label{display:flex;gap:5px;align-items:center;justify-content:space-between;margin:4px 0 7px}
#bj67-paper .bj67-pref input{accent-color:var(--red);margin:0}
#bj67-paper .bj67-pref input[type=text]{background:transparent;color:var(--brown);padding:3px 5px;min-width:0;border-radius:6px;width:90px;font-size:16px;border:1px solid var(--rule)}
#bj67-paper .bj67-pref button{width:100%;font-weight:600;background:color-mix(in srgb,var(--muted) 10%,transparent)!important;border-radius:8px;color:var(--brown);margin-top:7px}
#bj67-paper .bj67-pref small{display:block;font-size:11px;margin:5px 0}
#bj-tray .bj63-bill{--ivory:var(--b5-bg,var(--bj-paper));background:var(--ivory);padding:0 18px 15px;margin:2px 1px 12px;border-radius:13px 13px 0 0;position:relative;isolation:isolate;box-shadow:0 2px 14px #39261d10}
#bj-tray .bj63-bill::before{border-radius:12px 12px 0 0}
#bj-tray .bj63-bill::after{position:absolute;top:100%;left:0;right:0}
#bj-tray .bj63-bill h2{display:flex;gap:9px;align-items:center}
#bj-tray .bj63-bill .bj63-lines{border-block-style:dashed}
#bj-tray .bj63-bill .bj63-total{padding-top:6px}
html[bj-reader] .bj67-line button,${toolsRowCSS} button:is(.bj59-stars,.bj67-quotes),#bj67-paper button{-webkit-tap-highlight-color:transparent}
#bj67-paper button.bj67-original{width:100%;font-size:12px;font-weight:600;color:var(--red);margin-top:5px}
#bj67-paper::after,#bj-tray .bj63-bill::after{
 height:7px;mask:conic-gradient(from -45deg at 50% 100%,#000 90deg,transparent 0) 0 0 / 14px 7px repeat-x;
 -webkit-mask:conic-gradient(from -45deg at 50% 100%,#000 90deg,transparent 0) 0 0 / 14px 7px repeat-x
}
@media(max-width:340px){html[bj-reader] .bj67-line .bj67-data{font-size:11px!important}}
${toolsRowCSS} > .bj5-pair button{width:30px!important;flex-basis:30px!important}
${toolsRowCSS} > .bj5-pair button svg{width:14px!important;height:14px!important}
${toolsRowCSS} > .bj5-pair button.bj56-dry svg{width:13px!important;height:13px!important;stroke-width:2!important}
@media(max-width:300px){${toolsRowCSS} > .bj5-pair button{width:25px!important;flex-basis:25px!important}}
${toolsRowCSS} .bj68-left:empty{display:none!important}
${toolsRowCSS} > .bj5-pair:has(> [data-bj-count]){grid-column:1 / 4!important;justify-self:stretch!important}
${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count]{
 order:1!important;flex:0 0 auto!important;margin-left:auto!important;margin-right:2px!important;
 width:auto!important;height:23px!important;gap:4px!important;padding:0 9px!important;
 color:var(--b5-bg)!important;background:var(--b5-hot)!important;border-radius:99px!important;
 white-space:nowrap;position:relative!important;font-size:11.5px!important;line-height:1!important;
 font-variant-numeric:tabular-nums;font-weight:650!important
}
${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count] svg{color:inherit!important;stroke-width:1.8!important;width:13px!important;height:13px!important}
${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count] .bj68-left{color:inherit!important;font:inherit!important;pointer-events:none}
${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count]::after{content:''!important;display:block!important;position:absolute;inset:-4px -2px}
@media(max-width:340px){
 ${toolsRowCSS} > .bj5-pair:has(> [data-bj-count]) > button:not(.bj52-books){width:26px!important;flex-basis:26px!important}
 ${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count]{gap:3px!important;padding:0 6px!important;font-size:11px!important}
}
@media(max-width:300px){
 ${toolsRowCSS} > .bj5-pair:has(> [data-bj-count]) > button:not(.bj52-books){width:23px!important;flex-basis:23px!important}
 ${toolsRowCSS} > .bj5-pair button.bj52-books[data-bj-count]{margin-right:5px!important}
}

/* 5.20 · local story shortcuts */
html[bj-reader] [data-component=MessageContent] [data-bj69-source]{display:none!important}
html[bj-reader] [data-component=MessageContent] .bj69-deck{display:block!important;min-width:0;max-width:418px}
${toolsRowCSS} > button.bj69-magic{
 grid-area:3/1/4/2!important;justify-self:start!important;align-self:center!important;
 display:inline-grid!important;place-items:center!important;box-sizing:border-box!important;
 width:25.6px!important;height:25.6px!important;margin:0 0 0 72.2px!important;
 min-width:0!important;min-height:0!important;padding:0!important;position:relative!important;
 color:var(--by4-deep,var(--b5-hot))!important;background:var(--by4-hero,var(--bj-tint))!important;
 border:1px solid transparent!important;border-radius:50%!important;cursor:pointer;touch-action:manipulation
}
${toolsRowCSS} > button.bj69-magic svg{width:15px!important;height:15px!important;stroke-width:1.8!important;pointer-events:none}
${toolsRowCSS} > button.bj69-magic:after{content:''!important;position:absolute!important;inset:-8px -7px -8px -5px!important}
${toolsRowCSS} > button.bj67-quotes::after{right:-5px!important}
${toolsRowCSS} > button.bj51-model{max-width:calc(100% - 111px)!important}
#bj-tray .bj69-menu{padding:10px 17px max(10px,env(safe-area-inset-bottom,0px));font:400 14px/1.45 var(--b5-font,system-ui);color:var(--bj-fg);letter-spacing:-.02em}
#bj-tray .bj69-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
#bj-tray .bj69-pick{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:9px 1px;min-width:0;white-space:nowrap;background:var(--by4-muted-bg,var(--bj-bg));color:var(--bj-mid);font-size:14px}
#bj-tray .bj69-pick svg{width:19px;height:19px}
#bj-tray .bj69-pick[aria-pressed=true]{background:var(--by4-hero,var(--bj-tint));color:var(--by4-deep,var(--bj-hot));font-weight:700}
#bj-tray .bj69-caption{font-size:13px;color:var(--bj-mid);margin:9px 2px 7px}
#bj-tray .bj69-label{display:block;margin:0 0 13px;font-weight:650}
#bj-tray .bj69-label small{font-weight:400;font-size:12px;margin-left:7px;color:var(--bj-mid)}
#bj-tray .bj69-topic{display:block;box-sizing:border-box;margin-top:7px;min-height:46px;width:100%;min-width:0;font-size:16px;color:var(--bj-fg);background:var(--bj-bg);border:1px solid var(--bj-line);border-radius:12px;padding:10px 12px}
#bj-tray .bj69-topic::placeholder{font-size:13px}
#bj-tray .bj69-demo summary{color:var(--bj-hot);padding:8px 1px;cursor:pointer}
#bj-tray .bj69-bottom{margin-top:10px;padding-top:5px;background:var(--bj-paper)}
#bj-tray .bj69-go{width:100%;font-size:15px;font-weight:700;min-height:47px;color:var(--by4-on,var(--bj-paper));background:var(--by4-ink-btn,var(--bj-hot))}
#bj-tray .bj69-tip{font-size:12px;text-align:center;margin:8px 0;color:var(--bj-mid)}
html[bj-reader] [data-component=MessageContent] .bj69-deck[data-raw]+:is(pre,div) pre,html[bj-reader] [data-component=MessageContent] .bj69-deck[data-raw]+pre{white-space:pre-wrap!important;overflow-wrap:anywhere!important;max-height:38dvh;overflow:auto}
#bj-tray .bj69-menu{--quiet70:var(--by4-muted-bg,var(--bj-bg));--hot70:var(--by4-deep,var(--bj-hot));--danger70:var(--lumiverse-danger,#bd4746);padding-top:6px}
#bj-tray .bj69-menu [hidden]{display:none!important}
#bj-tray .bj69-menu .bj-tray-head{padding:6px 0 9px;z-index:2}
#bj-tray .bj69-menu .bj-tray-head h2{font-size:18px}
#bj-tray .bj69-menu :is(textarea,input,select){font-family:inherit;font-weight:400;letter-spacing:-.015em;line-height:1.52;resize:vertical;min-width:0;box-sizing:border-box;outline-offset:1px;color:var(--bj-fg);appearance:none;background:var(--bj-bg);border:1px solid var(--bj-line);border-radius:12px;display:block;width:100%;font-size:16px;padding:10px 12px}
#bj-tray .bj69-menu :is(textarea,input,select):focus-visible{outline:2px solid var(--hot70)}
#bj-tray .bj69-menu :is(textarea,input)::placeholder{font-weight:400;font-size:13px;color:var(--bj-mid);opacity:.83}
#bj-tray .bj69-menu .bj69-topic{min-height:48px;height:64px;padding-block:7px}
#bj-tray .bj69-menu .bj69-label{margin-bottom:6px}
#bj-tray .bj70-heading{display:flex;align-items:center;justify-content:space-between;font-weight:650;min-height:36px}
#bj-tray .bj70-add,#bj-tray .bj70-edit{display:flex;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:600;color:var(--hot70);background:none;min-height:40px;padding:6px 5px}
#bj-tray .bj70-add svg,#bj-tray .bj70-edit svg,#bj-tray .bj70-field svg{width:15px;height:15px;pointer-events:none}
#bj-tray .bj70-edit{background:var(--quiet70);border-radius:12px;padding:6px 12px;min-height:45px}
#bj-tray .bj70-field{position:relative;display:flex;min-width:0;flex:1}
#bj-tray .bj70-field svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--bj-mid)}
#bj-tray .bj70-field:has(select:disabled) svg{display:none}
#bj-tray .bj70-picker{display:flex;gap:8px}
#bj-tray .bj69-menu .bj70-list{font-size:15px;min-width:0;text-overflow:ellipsis;padding:9px 36px 9px 12px;background:var(--bj-paper);color:var(--bj-fg);font-weight:550;height:45px;opacity:1;cursor:pointer}
#bj-tray .bj69-menu .bj70-list:disabled{cursor:default;-webkit-text-fill-color:var(--bj-fg)}
#bj-tray .bj70-excerpt,#bj-tray .bj70-note,#bj-tray .bj70-sample,#bj-tray .bj70-info{margin:8px 1px 16px;font-weight:400;color:var(--bj-mid);line-height:1.55;font-size:13px;overflow-wrap:anywhere;word-break:keep-all}
#bj-tray .bj70-excerpt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
#bj-tray .bj70-info{color:var(--hot70);margin:-4px 1px 12px}
#bj-tray .bj70-info[data-error],#bj-tray .bj70-delete{color:var(--danger70)}
#bj-tray .bj70-sample{margin:2px 0 8px}
#bj-tray .bj69-menu .bj70-name{margin-top:6px;min-height:45px}
#bj-tray .bj69-menu .bj70-area{height:clamp(128px,29dvh,330px);min-height:104px;max-height:56dvh;white-space:pre-wrap;overscroll-behavior:contain;line-height:1.63}
#bj-tray .bj70-count{font-size:12px;color:var(--bj-mid);font-weight:400}
#bj-tray .bj70-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:8px}
#bj-tray .bj70-cancel{font-size:15px;font-weight:600;background:var(--quiet70);color:var(--bj-fg)}
#bj-tray .bj70-extra{display:flex;justify-content:center;margin-top:4px}
#bj-tray .bj70-restore{font-size:13px;background:none;color:var(--bj-mid)}
#bj-tray .bj70-restore.bj70-delete{color:var(--danger70)}
#bj-tray .bj69-demo summary{font-size:13px;padding:10px 0}
#bj-tray .bj69-bottom{margin-top:2px}
@media(max-width:359px){
 #bj-tray .bj69-menu{padding-inline:13px}
 #bj-tray .bj69-tabs{gap:5px}
 #bj-tray .bj69-pick{font-size:13px}
 #bj-tray .bj69-menu .bj-tray-head h2{font-size:17px}
}

#bj-tray .bj71-modes{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin:10px 0 7px;padding:3px;background:var(--quiet70);border-radius:14px}
#bj-tray .bj71-mode{min-height:39px;font-size:14px;background:none;color:var(--bj-mid);padding:6px 10px;border-radius:11px}
#bj-tray .bj71-mode[aria-pressed=true]{background:var(--bj-paper);font-weight:650;color:var(--hot70);box-shadow:0 1px 5px #15234315}
#bj-tray .bj71-pick .bj69-label{margin:4px 0 15px}
#bj-tray .bj71-pick .bj70-field{margin-top:7px}
#bj-tray .bj71-pick .bj71-pieces{padding-right:35px;white-space:nowrap;text-overflow:ellipsis;font-size:15px}
#bj-tray .bj71-pick .bj71-material{min-height:120px;height:clamp(130px,30dvh,280px);line-height:1.65;margin-top:7px}
#bj-tray .bj69-tip[data-error]{color:var(--danger70)}
#bj-tray .bj69-tip{word-break:keep-all}
#bj-tray .bj69-caption{line-height:1.5;word-break:keep-all}
@font-face{font-family:"Byeolji Ink Notes";src:url(data:font/woff2;base64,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) format("woff2");font-display:swap;font-weight:400}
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
    reasonFromList=false
    closeSide(false)
    closeSheet()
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
    // Retain the originating hash underneath the destination route.
    active=''
    page.hidden=true
    page.replaceChildren()
    attr('bj-cover',false)
  }
  async function route(id,params){
    if(releaseLayer(()=>route(id,params)))return
    const dest=id==='/chat/:chatId'?'/chat/'+encodeURIComponent(params.chatId):id
    if(dest===location.pathname&&!hash()){closePanels();schedule();return}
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
    if(location.pathname==='/'&&!hash()&&home54?.people())home54.showChats()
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
    if(releaseLayer(settings))return
    request++
    closePanels()
    changeHash('settings')
    show('settings')
  }
  const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(id)
  async function latest(){
    if(releaseLayer(latest))return
    const ticket=++request
    if(hash()==='room'){show('room');return}
    let id
    try{const result=await ctx.chats.listRecent({limit:1,sort:'recent',direction:'desc'});id=result.data[0]?.id}catch{}
    if(!alive||ticket!==request)return
    if(validId(id)){route('/chat/:chatId',{chatId:id});return}
    closePanels()
    changeHash('room')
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
          const title=node('span','',roomTitle56(item))
          if(item.character_name&&title.textContent!==item.character_name)title.append(node('small','',item.character_name))
          b.append(title,node('small','',(item.message_count||0)+'개 메시지'))
          body.append(b)
        }
      }
    }catch{
      if(alive&&ticket===request)info.replaceChildren(icon('room'),node('p','','최근 대화를 불러오지 못했어요.'),button('채팅 목록으로',home,'bj-action'))
    }
  }
  // Local navigation only. All editing, requests and storage belong to the host.
  let lastTabs=''
  const tidy=s=>s.toLowerCase().replace(/\s+/g,'')
  const entries=()=>all(tabSel).map(b=>({id:b.dataset.tabId,label:b.title||b.textContent.trim()||b.dataset.tabId,b}))
  function renderSettings(body,queryText=''){
    const items=entries()
    lastTabs=items.map(t=>t.id+t.label).join('|')
    body.append(node('h1','','설정'))
    const search=node('label','bj-find'),field=node('input')
    field.type='search'
    field.placeholder='설정 검색'
    field.setAttribute('aria-label','설정 검색')
    field.value=queryText
    search.append(icon('search'),field)
    body.append(search)
    const known={
      theme:'테마',spindle:'확장 기능',characters:'캐릭터',personas:'페르소나',books:'루미북스',lorebook:'월드북',
      loom:'프리셋',connections:'연결',receipt:'영수증',settings:'앱 설정',presets:'추론',profile:'프로필',
      weaver:'드림 위버',browser:'팩 탐색',multiplayer:'멀티플레이',cortex:'메모리 코텍스',databank:'데이터뱅크',
      create:'제작 도구',prompt:'프롬프트 구성',summary:'요약',worldinfo:'세계 정보',imagegen:'이미지 생성',
      wallpaper:'배경화면',regex:'정규식',branches:'대화 분기',ooc:'OOC',feedback:'피드백',council:'의회'
    }
    const key=t=>/lumi[ _-]*books|루미북스/i.test(t.label+' '+t.id)?'books':/receipt|영수증/i.test(t.label+' '+t.id)?'receipt':t.id
    const tags={spindle:'확장기능 플러그인 spindle extensions',theme:'테마 폰트 색상 모드 배경',loom:'프리셋 preset DEM 프롬프트 변수',connections:'연결 모델 api 오픈라우터',lorebook:'월드북 로어북',books:'루미북스 요약 기억',receipt:'영수증 토큰 비용',settings:'환경 설정 앱 설정 백업 내보내기 가져오기'}
    const used=new Set(),sections=[]
    function tile(box,id,item){
      if(item)used.add(item)
      const b=button('',()=>openTab(id,item),'bj-tile')
      b.dataset.key=id
      const name=known[id]||item?.label||id
      b.dataset.terms=tidy([id,name,item?.label,tags[id]].join(' '))
      if(paths[id])b.append(icon(id))
      b.append(node('span','',name))
      box.append(b)
    }
    function group(label,ids,quick=false){
      const block=node('div',quick?'bj-quick':'bj-grid')
      block.setAttribute('role','group');block.setAttribute('aria-label',label)
      for(const id of ids){
        const entry=items.find(t=>!used.has(t)&&key(t)===id)
        if(entry||id==='settings')tile(block,id,entry)
      }
      if(!block.children.length)return
      const cap=quick?null:node('h2','bj-cap',label)
      if(cap)body.append(cap)
      body.append(block);sections.push({block,cap})
    }
    group('바로가기',['theme','spindle'],true)
    group('인물과 세계관',['characters','personas','lorebook','books'])
    group('대화와 모델',['loom','connections','receipt','settings'])
    const extra=items.filter(t=>!used.has(t))
    if(extra.length){
      const more=node('details'),sum=node('summary','','기타 메뉴'),n=node('span','bj-count',String(extra.length))
      sum.append(n);more.append(sum)
      const sub=node('div','bj-grid')
      for(const t of extra)tile(sub,t.id,t)
      more.append(sub);body.append(more);sections.push({block:sub,more,n})
    }
    if(!items.length)body.append(button('메뉴 새로고침',settings,'bj-action'))
    const miss=node('p','bj-none','일치하는 설정이 없어요.')
    miss.setAttribute('role','status');body.append(miss)
    let before=false,searching=false
    function filter(){
      const s=tidy(field.value)
      let total=0
      for(const {block,cap,more,n} of sections){
        let matches=0
        for(const b of block.children){
          b.hidden=!b.dataset.terms.includes(s)
          if(!b.hidden)matches++
        }
        if(cap)cap.hidden=!matches
        if(more){
          if(s&&!searching)before=more.open
          more.open=s?true:before
          more.hidden=!matches;n.textContent=String(matches)
        }
        block.hidden=!matches;total+=matches
      }
      searching=!!s
      miss.hidden=!!total
    }
    field.addEventListener('input',filter)
    field.addEventListener('keydown',e=>{if(e.key==='Escape'&&field.value){e.preventDefault();e.stopPropagation();field.value='';filter()}})
    filter()
  }
  // These launchers invoke the current host controls. Leave them alone when the markup changes.
  const nativeLabel=b=>b.getAttribute('aria-label')||b.title||b.textContent.trim()
  const labels={home:'홈으로',regen:'다시 쓰기',continue:'이어 쓰기',oneliner:'내 대사 작성',persona:'페르소나',connections:'연결',lorebook:'월드북',connectionsPicker:'연결 선택',altFields:'대체 설정',addons:'페르소나 추가 설정',promptVariables:'프롬프트 변수',guides:'생성 가이드',quickReplies:'빠른 답장',tools:'도구',extras:'기타 기능',customize:'입력창 편집'}
  const dialogNode=node('dialog','bj-sheet')
  dialogNode.id='bj-tray'
  dialogNode.setAttribute('aria-labelledby','bj-tray-name')
  const closeSheet=()=>{if(dialogNode.open)dialogNode.close()}
  dialogNode.addEventListener('click',e=>{if(e.target===dialogNode)closeSheet()})
  dialogNode.addEventListener('cancel',e=>e.stopPropagation())
  dialogNode.addEventListener('close',schedule)
  doc.body.append(dialogNode)
  function pick(title,list){
    if(!list.length||dialogNode.open)return
    dialogNode.removeAttribute('bj53-message')
    const sheet=node('section'),cap=node('div','bj-tray-head'),name=node('h2','',title)
    name.id='bj-tray-name'
    const close=button('닫기',closeSheet,'bj-dismiss')
    cap.append(name,close);sheet.append(cap)
    const grid=node('div','bj-tray-items')
    for(const [control,text] of list){
      const b=button(text,()=>{
        closeSheet()
        if(control.matches(portraitSel+','+dockSel57))openPortrait57(control)
        else if(control.isConnected&&!control.disabled)control.click()
        schedule()
      },'bj-choice')
      b.disabled=control.disabled||control.getAttribute('aria-disabled')==='true'
      if(control.matches('[aria-pressed=true],[aria-expanded=true],[class*=navBtnActive],[class*=actionBtnActive]'))b.classList.add('bj-on')
      grid.append(b)
    }
    sheet.append(grid);dialogNode.replaceChildren(sheet)
    dialogNode.showModal()
    schedule()
  }
  const added=new Set()
  function mount(parent,cls,name,fn,first=false){
    let el=q(':scope > .'+cls,parent)
    if(!el){el=button(name,fn,cls);el.dataset.bjAdded='';added.add(el);if(first)parent.prepend(el);else parent.append(el)}
    return el
  }
  // Reader chrome. Use the live app controls instead of duplicating chat state.
  const chatTools='[data-component=InputArea] > div:has(> [data-spindle-mount=chat_actions])'
  const topTools='[data-spindle-mount=chat_top_dock] > [class*=nativeDockActions]'
  const portraitSel='[data-component=ChatView] button[class*=portraitTab]'
  const composerSel='[data-component=InputArea]'
  const actionName=b=>b?.dataset.composerPinned||b?.parentElement?.dataset.composerAction||''
  const controls=()=>{const b=q(chatTools);return b?all(':scope > [data-composer-action] > button,:scope > button[data-composer-pinned]',b):[]}
  const getButton=id=>controls().find(b=>actionName(b)===id)
  const liveBtn=b=>b&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'
  const setText=(el,t)=>{if(el.textContent!==t)el.textContent=t}
  const safeRead=k=>{try{return ctx.state?.get?.(k)}catch{return null}}
  const activeModel=()=>{
    let name=safeRead('connections.active')?.model
    if(!name){try{name=ctx.connections?.getActive?.()?.model}catch{}}
    return typeof name==='string'?name.trim():''
  }
  function modelTitle(raw,backup=''){
    const name=(raw||backup||'').trim().replace(/^(?:연결\s*전환|연결\s*변경|연결\s*선택|현재\s*연결|switch connection|active connection)(?:\s*[:：-]?\s*)/i,'').replace(/^\((.*)\)$/,'$1').trim()
    if(!name||/^(?:연결|선택|전환|connection|none|없음)$/i.test(name))return '모델 선택'
    if(/(?:^|[\s/:_.-])carbon(?:$|[\s/:_.()-])|카본/i.test(name))return 'Carbon'
    const short=name.split('/').pop().replace(/:(?:free|flex|nitro|floor|exacto|tee|batch|online|extended)$/i,'').replace(/-(?:20\d{6}|20\d\d-\d\d-\d\d|\d{4})$/,'')
    if(/(?:^|[-_\s])gemma(?:\d|[-_\s]|$)/i.test(short))return 'Gemma'
    if(/^deepseek[-\s]/i.test(short))return short.split(/[\s-]+/).map((x,i)=>i?x[0]?.toUpperCase()+x.slice(1):'DeepSeek').join(' ')
    return short.replace(/[-_]/g,' ').replace(/\b(?:flash|pro|mini|sonnet|opus|gemini|claude|haiku|lite)\b/gi,x=>x[0].toUpperCase()+x.slice(1)).replace(/\bgpt\b/ig,'GPT').trim()||'모델 선택'
  }
  let roomKey='',gesture=null,peekTimer=0,watchNode=null,watchBar=null,watchTab=null
  let popup=null,popupId='',editorTimer=0,selectedName='',selectedId='',pendingName=null
  // A character editor is a portal without role=dialog. Let the real CloseButton
  // finish the host's state transition, including when the draft is still loading.
  function editorModal57(){
    if(editor54?.modal.isConnected)return editor54.modal
    const mount=q('[data-spindle-mount=character_editor_tab]')
    return mount?.parentElement?.parentElement||
      q('body > [class*=backdrop] > [class*=modal]:has(> [class*=header] > [class*=creatorText] + button[class*=closeBtn]),body > [class*=backdrop] > [class*=modal]:has(> [class*=header] input[class*=nameInput])')
  }
  function editorBack57(modal){
    if(!modal)return null
    const menu=q('button[class*=mobileActionMenu][aria-expanded=true]',modal)
    if(menu)return {kind:'editor-actions',close:()=>menu.click()}
    const close=q(':scope > [class*=header] > button[class*=closeBtn],:scope > [class*=header] > button:last-child',modal)
    if(close)return {kind:'editor',close:()=>close.click()}
    return null
  }
  // The native toggle uses CSS modules (some versions also set aria-expanded).
  // A restored open flag must not uncover an old portrait in a different room.
  const dockSel57='aside[aria-label$=" portrait dock"]:is([class*=mobileDock],[class*=dockedDock],[class*=floatingDock])'
  const floatingClose57=()=>q('body > div:not([bj62-restored]):has(> [class*=imageContainer] [class*=avatarImg]) > [class*=dragHandle] > button[class*=handleBtn][aria-label]')
  let requested57=null,stale57=null
  const expanded57=tab=>!!tab&&(tab.matches('[aria-expanded=true],[class*=portraitTabActive]')||
    tab.parentElement?.matches('[class*=portraitSideOpen]')||
    !!q('[data-component=ChatView] [class*=panelOuterMobileOpen]'))
  function clearPortrait57(){
    requested57=null
    attr('bj57-portrait',false);attr('bj57-dock',false)
  }
  function closePortrait57(){
    const item=requested57
    clearPortrait57()
    if(item?.isConnected&&item.matches(portraitSel)&&expanded57(item)){
      stale57=item;item.click()
    }
    schedule()
  }
  function openPortrait57(item){
    if(!roomKey||!item?.isConnected)return
    clearPortrait57()
    requested57=item
    if(item.matches(portraitSel)){
      if(!expanded57(item))item.click()
    }else attr('bj57-dock',true)
    schedule()
  }
  function syncPortrait57(tab){
    const opened=expanded57(tab)
    if(!opened)stale57=null
    if(requested57&&(!requested57.isConnected||editorModal57()||
       (requested57.matches(portraitSel)&&(!opened||tab!==requested57))))clearPortrait57()
    if(opened&&requested57!==tab&&stale57!==tab){
      stale57=tab
      tab.click()
    }
    attr('bj57-portrait',!!opened&&requested57===tab)
  }
  const peekOff=()=>{clearTimeout(peekTimer);attr('bj-peek',false)}
  const canRead=()=>alive&&!sideKey&&!!roomKey&&location.pathname===roomKey&&!hash()&&!isOpen()&&!dialogNode.open&&!popup&&!q(dlgSel)&&!requested57&&!editorModal57()
  function peek(){
    if(!canRead())return
    peekOff()
    attr('bj-peek',true)
    peekTimer=window.setTimeout(peekOff,3400)
  }
  const edge=button('',showTools,'bj51-tools')
  edge.title='대화 도구'
  edge.hidden=true
  edge.setAttribute('aria-label','대화 도구')
  edge.setAttribute('aria-haspopup','dialog')
  paths.drawer='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'
  edge.append(icon('drawer'))
  function showTools(){
    if(!canRead())return
    peekOff()
    const list=[],seen=new Set()
    const add=(b,t)=>{if(!b||!t||seen.has(t))return;seen.add(t);list.push([b,t])}
    const sel=q('[data-lumiverse-surface=chat-column-inner][data-select-mode=true]')
    const top=q(topTools)
    const nativeTop=top?all(':scope > button',top):[]
    const select=nativeTop.find(b=>q('svg.lucide-list-checks,[class*="list-checks"]',b)||/메시지\s*선택|선택 모드 종료|select messages|exit selection/i.test(nativeLabel(b)))||getButton('selectMessages')
    add(rightKey,'대화방 정보')
    add(select,sel?'선택 종료':'메시지 선택')
    add(q(portraitSel)||q(dockSel57),'캐릭터 보기')
    for(const b of nativeTop)if(b!==select)add(b,nativeLabel(b)||'대화 탐색')
    for(const b of controls()){
      const id=actionName(b)
      if(['selectMessages','persona','connections','addons','home','customize'].includes(id))continue
      add(b,labels[id]||nativeLabel(b)||'추가 도구')
    }
    add(getButton('customize'),'입력창 편집')
    add(logo,'홈으로')
    add(chatSettings,'설정')
    pick('대화 도구',list)
  }

  // Keep pickers bound to React and float the host slot. No cloned fields or hidden API requests.
  const pair=node('div','bj5-pair')
  function chip(ico,handler){
    const b=button('',handler,ico==='connections'?'bj51-model':'bj51-persona')
    b.setAttribute('aria-haspopup','dialog')
    if(ico==='connections'){
      const t=node('span')
      b.append(t)
      return {b,t}
    }
    b.append(icon(ico))
    pair.append(b,edge)
    return {b}
  }
  const person=chip('personas',()=>{
    const current=getButton('addons')
    const trigger=liveBtn(current)?current:getButton('persona')
    if(liveBtn(trigger))trigger.click()
    else openPersonas()
    schedule()
  })
  const model=chip('connections',()=>{
    const trigger=getButton('connections')
    if(liveBtn(trigger))trigger.click()
    else entries().find(x=>x.id==='connections')?.b?.click()
    schedule()
  })
  // Byeolji 5.2 • Two room rails, the empty-chat ornament and the native LumiBooks shelf.
  paths.bj52Book='M12 6Q7 2.7 2.5 4.5v14Q7 17 12 20q5-3 9.5-1.5v-14Q17 2.7 12 6v14M17 4v6l1.5-1 1.5 1V4'
  paths.bj52Info='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9h.01'
  paths.bj52Close='M6 6l12 12M18 6 6 18'
  paths.bj52Check='m4 13 5 5L20 6'
  paths.bj52Moon='M51 8A21 21 0 1 0 69 36A17.8 17.8 0 1 1 51 8Z M65 13q0 5-4.5 5 4.5 0 4.5 5 0-5 4.5-5-4.5 0-4.5-5Z M74 28h.12M22 22h.12'
  const iconKey=(ico,title,fn,cls)=>{
    const b=button('',fn,cls)
    b.setAttribute('aria-label',title);b.title=title;b.append(icon(ico))
    return b
  }
  const shelfKey=iconKey('bj52Book','루미북스 요약 보기',readShelf,'bj52-books')
  pair.append(shelfKey)
  // The shelf remains the host's native button. Listen for LumiBooks' UI state
  // and reduce it immediately. Never store message bodies or request a summary.
  const chapterBadge68=node('span','bj68-left')
  chapterBadge68.setAttribute('aria-hidden','true')
  shelfKey.append(chapterBadge68)
  let book68=null,bookTimer68=0
  const chapterWhen68=(entries,id)=>Array.isArray(entries)&&entries.some(x=>x?.chatId===id&&x.kind==='chapter')
  function showChapter68(){
    const b=book68?.id===currentId()&&isChat()?book68:null
    let label='',hint='루미북스 요약 보기'
    if(b&&!b.disabled){
      if(b.busy){label='정리 중';hint='챕터 정리 중'}
      else if(b.pending){label='검토';hint='챕터 미리보기 확인 대기'}
      else if(b.manual){label='수동';hint='챕터 자동 정리 꺼짐'}
      else if(b.token){label=b.ready?'대기':'토큰';hint=b.ready?'챕터 정리 조건 충족':'토큰 기준 정리 · 남은 턴 수 가변'}
      else{
        const left=Math.max(0,b.left-b.extra),turns=Math.ceil(left/2)
        label=left?(turns>999?'999+':String(turns))+'턴':'대기'
        hint=left?'다음 챕터 정리까지 약 '+turns+'턴 · '+left+'개 메시지 남음':'챕터 정리 조건 충족'
      }
      hint+=' · 루미북스 요약 보기'
    }
    setText(chapterBadge68,label)
    if(shelfKey.title!==hint){shelfKey.title=hint;shelfKey.setAttribute('aria-label',hint)}
    shelfKey.toggleAttribute('data-bj-count',!!label)
  }
  function reconcileRoom68(){
    if(book68&&(!isChat()||currentId()!==book68.id))book68=null
    showChapter68()
  }
  function acceptBook68(event){
    const msg=event?.data
    if(!alive||!isChat()||!msg||!event.extensionId)return
    if(msg.type==='busy'){
      if(book68?.source===event.extensionId&&book68.id===currentId()){
        book68.busy=chapterWhen68(msg.entries,book68.id)
        showChapter68()
      }
      return
    }
    if(msg.type!=='state')return
    // Extension IDs may be installation UUIDs. Accept only a LumiBooks-shaped
    // chapter snapshot for this chat, including the coverage and profile.
    const s=msg.state,id=currentId(),p=s?.activeProfile
    if(!id||s?.activeChatId!==id||!p||!s.coverage||!s.settings||!Array.isArray(s.chapters)||!Array.isArray(s.messages))return
    if(!Number.isInteger(p.windowValue)||p.windowValue<=0||!Number.isInteger(p.lagValue)||p.lagValue<0)return
    const token=p.windowUnit==='tokens'||(p.lagUnit==='tokens'&&p.lagValue>0)
    // Locate the first unfiled run. A later chapter or explicit exclusion
    // closes a shorter gap. The newest lag messages still have to stay raw.
    let count=0,start=0,target=null
    for(const m of s.messages){
      if(!m?.id)return
      const eligible=m.role!=='system'&&!m.is_system&&!m.excluded
      if(m.covered||m.excluded){
        if(target==null&&count>start)target=count
        if(eligible)count++
        start=count
      }else if(eligible){
        count++
        if(count-start===p.windowValue&&target==null)target=count
      }
    }
    const size=s.messages.length
    if(Number.isInteger(s.coverage.totalMessages)&&s.coverage.totalMessages!==size)return
    book68={id,source:event.extensionId,token,ready:!!s.coverage.windowAvailable,
      disabled:s.settings.enabled===false,manual:!s.settings.cacheFriendly&&(p.autoCreate===false||p.autoCreateChapter===false),
      busy:chapterWhen68(s.busy,id),pending:chapterWhen68(s.pendingPreviews,id),
      left:(target??(start+p.windowValue))+p.lagValue-count,extra:0,prior:0,
      end:s.messages[size-1]?.id||null}
    showChapter68()
    queueChapter68()
  }
  function queueChapter68(){
    clearTimeout(bookTimer68)
    const b=book68
    if(!b||b.token||b.disabled||b.manual||b.id!==currentId())return
    // State is not published for every normal answer. Advance only over new
    // message ids after the confirmed boundary, never per generation or swipe.
    bookTimer68=setTimeout(()=>{
      if(!alive||book68!==b||b.id!==currentId())return
      try{
        const recent=ctx.messages?.getRecent?.(12)
        if(!Array.isArray(recent)||!recent.length||recent.some(m=>!m?.id||(m.chat_id&&m.chat_id!==b.id)))return
        const i=b.end?recent.findIndex(m=>m.id===b.end):-1
        if(b.end&&i<0)return
        if(!b.end&&recent[0].index_in_chat>0)return
        // Recount the mutable tail, including replaced draft ids and deleted replies.
        // Only advance the anchor past settled older messages on a long window.
        const added=recent.slice(i+1)
        const eligible=m=>!m.is_system&&m.role!=='system'&&m.extra?.spindle_role!=='system'&&!m.metadata?.lmb_excluded&&!m.extra?.lmb_excluded
        b.extra=b.prior+added.filter(eligible).length
        if(added.length>=7){
          b.end=added[3].id
          b.prior+=added.slice(0,4).filter(eligible).length
        }
        showChapter68()
      }catch{}
    },160)
  }
  function listenChapter68(){
    const listen=(key,fn)=>{try{const off=ctx.events?.on?.(key,fn);if(typeof off==='function')unsubs.push(off)}catch{}}
    listen('SPINDLE_FRONTEND_MSG',acceptBook68)
    for(const key of ['MESSAGE_SENT','MESSAGE_DELETED'])listen(key,e=>{if(!e?.chatId||e.chatId===currentId())queueChapter68()})
    listen('USER_LOGGED_OUT',()=>{book68=null;showChapter68()})
    unsubs.push(()=>{clearTimeout(bookTimer68);book68=null})
  }
  // Invoke the native tools and extras. Do not change the chat or run any generation here.
  paths.bj67Note='M20 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7M17 3l4 4M9 15l1-4 8-8q1-1 2 0l1 1q1 1 0 2l-8 8-4 1Z'
  paths.bj67Play='M6.5 4.4Q6.5 2.5 8.3 3.6L20 11Q21.5 12 20 13L8.3 20.4Q6.5 21.5 6.5 19.6Z'
  paths.bj56Cache='M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5'
  const quick56={
    note:['bj67Note','작가 노트',/^(?:작가(?:의)?노트|작가메모|저자노트|author['’]?s?note)$/i],
    dry:['bj67Play','모의 실행',/^(?:모의실행|시뮬레이션|드라이런|dryrun|프롬프트미리보기)$/i]
  }
  for(const [id,[pic,label]] of Object.entries(quick56)){
    const key=iconKey(pic,label,()=>openQuick56(id),'bj56-'+id)
    key.setAttribute('aria-haspopup','dialog')
    pair.append(key)
  }
  // This button opens the installed extension's own tab. Never use a
  // composer cache action as a fallback, since it may issue a paid request.
  paths.bj64Storage='M3 5.5a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0ZM3 5.5v13a9 3.5 0 0 0 18 0v-13M3 12a9 3.5 0 0 0 18 0'
  const lumiCache64=iconKey('bj64Storage','루미캐시 바로가기',openLumiCache64,'bj64-lumicache')
  pair.append(lumiCache64)
  function openLumiCache64(){
    if(!canRead()||pending56||opening)return
    peekOff()
    // Look up live sidebar buttons on each press, including late mounts.
    const tabs=entries().map(t=>{
      const names=[t.label,t.b.getAttribute('aria-label'),t.b.textContent,t.id].filter(Boolean)
      const text=names.join(' ').normalize('NFKC')
      const match=/(?:lumi[\s_-]*cache|루미[\s_-]*캐시)/i.test(text)
      const other=/(?:keep[\s_-]*warm|keep[\s_-]*alive|cache[\s_-]*warm|캐시\s*유지|캐시\s*예열)/i.test(text)
      const ko=/(?:한국어|한글|(?:^|[^\p{L}])(?:ko(?:[-_]kr)?|kr|korean)(?=$|[^\p{L}]))/iu.test(text)
      return {t,score:!match||other||t.b.disabled||t.b.getAttribute('aria-disabled')==='true'?0:ko?3:/루미\s*캐시/.test(text)?2:1}
    }).filter(x=>x.score).sort((a,b)=>b.score-a.score)
    if(!tabs.length){notifyRoom('루미캐시 탭을 찾지 못했어요. 설정에서 확장 기능이 켜져 있는지 확인해 주세요.');return}
    const tab=tabs[0].t
    openTab(tab.id,tab)
  }
  // Full pages include the otherwise omitted rerolls. extra.usage is the
  // projection of the selected version, never an additional transaction.
  function addBill63(t,m){
    const x=m.extra||{}
    if(m.is_user||m.is_system||['user','system'].includes(m.role)||['user','system'].includes(x.spindle_role)||x._loom_inject)return
    const active=Number.isSafeInteger(m.swipe_id)&&m.swipe_id>=0?m.swipe_id:0
    const variants=Array.isArray(m.swipes)?m.swipes:[]
    const per=Array.isArray(x.usageBySwipe)?x.usageBySwipe:null
    const generations=Array.isArray(x.generationMetricsBySwipe)?x.generationMetricsBySwipe:null
    const count=Math.max(1,variants.length,per?.length||0,generations?.length||0)
    for(let i=0;i<count;i++){
      const selected=i===active||(!per&&active>=count&&i===0)
      const usage=per?per[i]:selected?x.usage:null
      const metrics=generations?generations[i]:selected?x.generationMetrics:null
      const content=variants[i]||(selected?m.content:'')
      // A null in a light response represents a hidden alternative.
      // Treat it as missing data, not as a free or nonexistent generation.
      if(!usage&&!metrics&&(x.greeting||x.is_greeting||x.type==='greeting'||(!content?.trim?.()&&variants[i]!==null)))continue
      const rec=metrics61({extra:{usage,generationMetrics:metrics}})
      const label=metrics?.model||usage?.provider_raw?.model||x.model
      const key=typeof label==='string'&&label.trim()?label.trim().slice(0,150):'모델 미기록'
      if(!t.models.has(key))t.models.set(key,{count:0,sum:0,known:0})
      const group=t.models.get(key)
      group.count++;t.count++
      if(i>0)t.rerolls++
      for(const k of ['input','output','cached','cost','reasoning','visible','unclassified']){
        if(!Number.isFinite(rec[k]))continue
        t[k].sum+=rec[k];t[k].known++
      }
      if(rec.cost!=null){
        group.known++;group.sum+=rec.cost
      }
    }
  }
  function openReceipt63(){
    const id=currentId()
    if(!id||dialogNode.open)return
    const sheet=node('section','bj63-bill'),cap=node('div','bj-tray-head'),title=node('h2','','이 채팅 총영수증')
    const reload=iconKey('bj56Cache','영수증 새로고침',read,'bj63-refresh')
    const body=node('div','bj63-sums')
    title.id='bj-tray-name';body.setAttribute('aria-live','polite')
    cap.append(title,reload,iconKey('bj52Close','닫기',closeSheet,'bj-dismiss'))
    title.prepend(cat67())
    sheet.append(cap,body)
    const here=()=>alive&&dialogNode.open&&sheet.isConnected&&currentId()===id&&!hash()
    const count=n=>n.toLocaleString('ko-KR')
    const usd=n=>'US$ '+n.toLocaleString('en-US',{minimumFractionDigits:4,maximumFractionDigits:9})
    function draw(t){
      body.replaceChildren()
      if(!t.count){body.append(node('p','bj63-note','아직 합산할 응답이 없어요.'));return}
      const missing=t.count-t.cost.known
      const sub=node('div','bj63-sub','응답 '+count(t.count)+'건 · 리롤 '+count(t.rerolls)+'건 포함')
      const main=node('div','bj63-total')
      const won=node('span','bj63-krw')
      main.append(node('strong','',t.cost.known?usd(t.cost.sum):'금액 미기록'),won)
      body.append(sub,main)
      if(missing)body.append(node('div','bj63-note',t.cost.known?'금액이 기록된 '+count(t.cost.known)+'건의 합계예요. 미기록 '+count(missing)+'건은 제외했어요.':'저장된 응답에 비용 정보가 없어요. 확인 가능한 토큰만 표시해요.'))
      const list=node('dl','bj63-lines')
      const rows=[['input','입력'],['cached','입력 중 캐시 읽기'],['output','출력 합계'],['reasoning','추론'],['visible','본문 출력']]
      if(t.unclassified.known&&t.reasoning.known)rows.push(['unclassified','미분류'])
      for(const [key,label] of rows){
        const {sum,known}=t[key]
        const subrow=key==='reasoning'||key==='visible'||key==='unclassified'
        const term=node('dt',subrow?'bj71-part':'',label)
        if(known&&known<t.count&&!subrow)term.append(node('small','',count(known)+'건 기준'))
        list.append(term,node('dd','',known?count(sum)+' 토큰':'미기록'))
      }
      body.append(list)
      if(t.unclassified.known){
        const missed=count(t.unclassified.known)+'건'
        body.append(node('div','bj63-note',t.reasoning.known?
          '추론과 본문을 구분할 수 없는 '+missed+'은 미분류로 합산했어요.':
          '추론 기록이 없는 '+missed+'은 출력 합계만 확인할 수 있어요.'))
      }
      const detail=node('details','bj63-detail')
      detail.append(node('summary','','모델별 비용'))
      for(const [model,r] of t.models){
        const row=node('div','bj63-model')
        const who=node('span','',model)
        who.append(node('small','',r.known===r.count?count(r.count)+'건':count(r.count)+'건 중 '+count(r.known)+'건 기록'))
        row.append(who,node('span','',r.known?usd(r.sum):'미기록'))
        detail.append(row)
      }
      body.append(detail)
      if(t.cost.known){
        const fx=node('details','bj63-detail'),rate=node('input'),line=node('label','bj63-fx','1달러')
        const key='byeolji.receipt.usdkrw'
        rate.type='text';rate.inputMode='decimal';rate.maxLength=10;rate.placeholder='환율 입력'
        rate.setAttribute('aria-label','1달러당 원화 환율')
        const convert=()=>{
          const v=rate.value.trim().replaceAll(',','')
          const valid=/^\d+(\.\d*)?$/.test(v)&&Number(v)>0&&Number(v)<1000000
          won.textContent=valid?'약 '+count(Math.round(t.cost.sum*Number(v)))+'원':''
          return valid
        }
        rate.value=String(rate67())
        convert()
        rate.addEventListener('input',()=>{
          const ok=convert()
          try{if(ok)localStorage.setItem(key,rate.value);else localStorage.removeItem(key)}catch{}
        })
        line.append(rate,node('span','','원'))
        fx.append(node('summary','','원화 환산'),line)
        body.append(fx)
      }
      body.append(node('p','bj63-note','이 방에 저장된 응답의 사용량 기준이에요. 삭제된 응답과 별도 요약·캐시 유지 요청은 빠져요.'))
    }
    async function read(){
      if(reload.disabled||!here())return
      reload.disabled=true
      const progress=node('p','bj63-note','저장된 응답을 확인하고 있어요…')
      body.replaceChildren(progress)
      const t={count:0,rerolls:0,models:new Map()}
      for(const k of ['cost','input','output','cached','reasoning','visible','unclassified'])t[k]={sum:0,known:0}
      let offset=0,total=null
      const seen=new Set()
      const limit=50
      try{
        while(here()){
          const page=await ctx.chats.getMessages(id,{offset,limit,full:true})
          if(!here())return
          const rows=page?.data
          if(!Array.isArray(rows)||(page.offset!=null&&page.offset!==offset))throw Error('page')
          if(!Number.isSafeInteger(page.total)||page.total<0||(total!=null&&total!==page.total))throw Error('changed')
          total=page.total
          if(rows.length+offset>total||(!rows.length&&offset<total))throw Error('incomplete')
          for(const m of rows){
            if(!m||(m.chat_id!=null&&m.chat_id!==id)||(m.id&&seen.has(m.id)))throw Error('message')
            if(m.id)seen.add(m.id)
            addBill63(t,m)
          }
          offset+=rows.length
          if(offset>=total)break
          progress.textContent='메시지 확인 중  '+count(offset)+' / '+count(total)
        }
        if(here())draw(t)
      }catch(e){
        if(!here())return
        const msg=/permission|denied/i.test(String(e))?'별지 내비게이션의 채팅 읽기 권한을 확인해 주세요.':'모든 기록을 확인하지 못했어요. 잠시 후 다시 시도해 주세요.'
        body.replaceChildren(node('p','bj63-note',msg),button('다시 시도',read,'bj63-retry'))
      }finally{reload.disabled=false}
    }
    dialogNode.removeAttribute('bj53-message')
    dialogNode.replaceChildren(sheet);dialogNode.showModal();dialogNode.scrollTop=0;schedule()
    read()
  }
  // Lumiverse mounts an immediate onClick stop action in place of Send.
  // Re-check the exact native control before forwarding a single confirmed click.
  const stopSelector63='[data-component=InputArea] [class*=sendBtnShell] > button[class*=sendBtnStop]'
  let approvedStop63=null,stopGuard63=null
  function checkStop63(){
    if(!stopGuard63)return
    if(!dialogNode.open||!stopGuard63.sheet.isConnected||!stopGuard63.valid()){
      const prior=stopGuard63
      stopGuard63=null
      prior.watch.disconnect()
      if(prior.sheet.isConnected&&dialogNode.open)closeSheet()
      if(prior.sheet.isConnected)prior.sheet.remove()
    }
  }
  function askStop63(e){
    if(!alive||!root.hasAttribute('bj-reader'))return
    const target=e.target?.closest?.(stopSelector63)
    if(!target||target===approvedStop63)return
    e.preventDefault();e.stopImmediatePropagation()
    checkStop63()
    if(dialogNode.open||target.disabled||!isChat()||hash())return
    const path=location.pathname
    const valid=()=>alive&&location.pathname===path&&!hash()&&target.isConnected&&target.matches(stopSelector63)&&!target.disabled&&target.getClientRects().length>0
    if(!valid())return
    const sheet=node('section','bj63-stop'),title=node('h2','','답변 생성을 멈출까요?')
    title.id='bj-tray-name'
    const actions=node('div','bj63-actions')
    const cancel=button('계속 생성',closeSheet,'bj63-keep')
    const yes=button('멈추기',()=>{
      if(!dialogNode.open||stopGuard63?.sheet!==sheet||!valid()){checkStop63();return}
      closeSheet();checkStop63()
      if(!valid())return
      approvedStop63=target
      try{target.click()}finally{approvedStop63=null}
    },'bj63-confirm')
    actions.append(cancel,yes)
    sheet.append(title,actions)
    dialogNode.removeAttribute('bj53-message')
    dialogNode.replaceChildren(sheet)
    dialogNode.showModal();dialogNode.scrollTop=0
    cancel.focus({preventScroll:true})
    const watch=new MutationObserver(checkStop63)
    watch.observe(target,{attributes:true,attributeFilter:['disabled','class','hidden']})
    stopGuard63={sheet,valid,watch}
    schedule()
  }
  // Escape normally stops the host generation, even with a sheet open.
  dialogNode.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||!dialogNode.open||!q('.bj63-stop,.bj63-bill',dialogNode))return
    e.preventDefault();e.stopPropagation()
    if(!e.isComposing)closeSheet()
  })
  window.addEventListener('click',askStop63,true)
  dialogNode.addEventListener('close',checkStop63)
  let pending56=null
  function endQuick56(close=false){
    const job=pending56
    if(!job)return
    pending56=null;clearTimeout(job.timer)
    if(close&&job.trigger.isConnected&&job.trigger.matches('[class*=actionBtnActive]'))job.trigger.click()
    job.slot.removeAttribute('bj56-pending')
    schedule()
  }
  function openQuick56(id){
    if(pending56||!canRead())return
    peekOff()
    const [,label,pattern]=quick56[id]
    const isNote=id==='note'
    const direct=controls().find(b=>pattern.test(tidy(nativeLabel(b))))
    if(direct){
      if(liveBtn(direct))direct.click()
      else notifyRoom(label+' 기능을 지금 사용할 수 없어요.')
      return
    }
    const trigger=getButton(isNote?'tools':'extras'),slot=q('[data-component=InputArea] [data-composer-popover]')
    if(!liveBtn(trigger)||!slot){notifyRoom(isNote?'입력창 편집에서 도구(렌치)를 켜 주세요.':'입력창 편집에서 부가 기능(…)을 켜 주세요.');return}
    const job=pending56={slot,trigger,path:roomKey,timer:0}
    slot.setAttribute('bj56-pending','')
    if(!trigger.matches('[class*=actionBtnActive]'))trigger.click()
    let tries=0
    const wait=()=>{
      if(pending56!==job)return
      if(!alive||doc.hidden||roomKey!==job.path||location.pathname!==job.path||hash()||sideKey||!slot.isConnected||!trigger.isConnected||dialogNode.open||isOpen()){
        endQuick56(true);return
      }
      const active=trigger.matches('[class*=actionBtnActive]')&&slot.matches('[class*=popoverSlotOpen]')
      const rows=active?all('button[class*=popRowBtn]',slot):[]
      const target=rows.find(b=>{
        const name=q('[class*=personaNameGroup]>span:first-child',b)
        if(b.closest('[class*=extrasSection]')&&q('[class*=extrasExtHeader]',b.closest('[class*=extrasSection]')))return false
        return pattern.test(tidy(name?.textContent||nativeLabel(b)))||
          (isNote&&!!q('svg.lucide-sticky-note',b))||
          (id==='dry'&&!!q('svg.lucide-eye',b)&&!q('[class*=extrasExtHeader]',b.closest('[class*=extrasSection]')||b))
      })
      if(target&&liveBtn(target)){
        target.click()
        endQuick56()
        return
      }
      if(target||++tries>24||(tries>3&&!active)){
        endQuick56(true)
        notifyRoom(isNote?'도구 메뉴에서 작가 노트를 열 수 없어요.':target?'프리셋 선택과 생성 상태를 확인해 주세요.':'부가 기능 메뉴에서 모의 실행을 찾지 못했어요.')
        return
      }
      job.timer=window.setTimeout(wait,32)
    }
    job.timer=window.setTimeout(wait,0)
  }

  const rails=node('div'),shade=node('div'),moon=icon('bj52Moon'),notice=node('div')
  rails.id='bj52-rails';shade.id='bj52-slide';notice.id='bj52-note'
  notice.setAttribute('role','status')
  shade.hidden=rails.hidden=notice.hidden=true
  moon.setAttribute('class','bj52-moon');moon.setAttribute('viewBox','0 0 96 58')
  moon.setAttribute('stroke-width','1.35')
  const leftKey=iconKey('room','채팅 목록 열기',()=>openSide('left'),'bj52-handle bj52-left')
  const rightKey=iconKey('bj52Info','대화방 정보 열기',()=>openSide('right'),'bj52-handle bj52-right')
  for(const b of [leftKey,rightKey]){b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls',shade.id)}
  rails.append(leftKey,moon,rightKey)
  doc.body.append(rails,shade,notice)
  let sideKey='',sideEpoch=0,findTimer=0,noteTimer=0,shelfTimer=0,shelfActive=null
  let observedArea=null,measureFrame=0,savedFont=0
  const formatCount=n=>Number.isFinite(n)?n.toLocaleString('ko-KR')+'개 메시지':''
  const currentId=()=>{
    const key=location.pathname.split('/')[2]||''
    return validId(key)?key:''
  }
  const stillHere=(id,epoch)=>alive&&epoch===sideEpoch&&!!sideKey&&currentId()===id&&isChat()&&!hash()
  const originChat=()=>{try{return safeRead('chat.active')||ctx.getActiveChat?.()||{}}catch{return {}}}
  function notifyRoom(msg){
    clearTimeout(noteTimer);setText(notice,msg);notice.hidden=false
    noteTimer=window.setTimeout(()=>{notice.hidden=true},3600)
  }
  const sizeKey=id=>'byeolji.room-font.'+id
  function applySize(n){
    savedFont=Number.isInteger(n)&&n>=1&&n<=96?n:0
    attr('bj52-size',!!savedFont)
    if(savedFont)root.style.setProperty('--bj52-size',savedFont+'px')
    else root.style.removeProperty('--bj52-size')
  }
  // Reading preferences contain view settings only. A new baseline supersedes
  // older overrides without enumerating chats or deleting their preferences.
  const default60='byeolji.reading.all',room60=id=>'byeolji.reading.room.'+id
  const defaults60={font:'theme',px:0,tracking:null,paragraph:null,italics:false,ink:'auto',dialogue:'auto',narration:'auto',opener:'"',closer:'"',photo:100,unit:'%'}
  const fonts60=new Map([
    ['theme',['테마 기본','var(--b5-font,system-ui)']],
    ['system',['시스템 고딕','system-ui,"Noto Sans KR",sans-serif']],
    ['serif',['명조','"Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang",serif']],
    ['mono',['고정폭','ui-monospace,"D2Coding",monospace']]
  ])
  const isFamily60=k=>typeof k==='string'&&/^face:[\p{L}\p{N} ._-]{1,72}$/u.test(k)
  const family60=k=>fonts60.get(k)?.[1]||(isFamily60(k)?'"'+k.slice(5)+'",var(--b5-font,system-ui)':fonts60.get('theme')[1])
  const isColor60=s=>typeof s==='string'&&/^#[a-f\d]{6}$/i.test(s)
  function normalize60(obj){
    const v=obj||{}
    const color=(k)=>isColor60(v[k])?v[k].toLowerCase():v[k]==='preset'||(v[k]==null&&v.ink==='preset')?'preset':'auto'
    const delim=k=>typeof v[k]==='string'&&v[k].trim()?v[k].slice(0,16):defaults60[k]
    const unit=v.unit==='px'?'px':'%'
    return {
      font:(fonts60.has(v.font)||isFamily60(v.font))?v.font:'theme',
      px:Number.isInteger(v.px)&&v.px>=1&&v.px<=96?v.px:0,
      tracking:Number.isFinite(v.tracking)?Math.max(-3,Math.min(10,Math.round(v.tracking*10)/10)):null,
      paragraph:Number.isFinite(v.paragraph)?Math.max(0,Math.min(120,Math.round(v.paragraph))):null,
      italics:v.italics===true,
      photo:Number.isInteger(v.photo)&&v.photo>=0&&v.photo<=(unit==='px'?8192:500)?v.photo:100,unit,
      ink:color('ink'),dialogue:color('dialogue'),narration:color('narration'),
      opener:delim('opener'),closer:delim('closer')
    }
  }
  function read60(k){
    try{return JSON.parse(localStorage.getItem(k))}catch{return null}
  }
  let look60={...defaults60},generation60='',updatePanel60=null
  function load60(id){
    const common=read60(default60),own=read60(room60(id))
    generation60=typeof common?.revision==='string'?common.revision:''
    const match=own?.revision===generation60
    look60=normalize60(match?own:common)
    if(!generation60&&!match){
      try{look60=normalize60({...look60,px:Number(localStorage.getItem(sizeKey(id)))})}catch{}
    }
    paint60()
  }
  function store60(id){
    try{
      localStorage.setItem(room60(id),JSON.stringify({...look60,revision:generation60}))
      return true
    }catch{return false}
  }
  function storage60(e){
    const id=currentId()
    if(!roomKey||!id||e.storageArea!==localStorage)return
    if(e.key===null||e.key===room60(id)||e.key===default60){
      load60(id);updatePanel60?.(true)
    }
  }
  window.addEventListener('storage',storage60)

  // Lumiverse places Markdown in the main DOM and self-contained HTML in
  // open shadow roots. The shared stylesheet survives streaming replacements.
  const island60='[data-lumiverse-html-island],[class*="htmlIsland"]'
  const chat60='[data-component=MessageList] [data-component=MessageContent]'
  const light60=node('style')
  light60.setAttribute('data-bj60-reading','')
  doc.head.append(light60)
  let sheet60=null,shadowText60='',readerId60=''
  try{sheet60=new CSSStyleSheet();sheet60.replaceSync('')}catch{sheet60=null}
  const islands60=new Map()
  const excluded60=':is(pre,code,kbd,samp,a,button,summary,textarea,select,mark,svg,[role=button],[contenteditable=true],[data-lumiverse-regex-action],.dem-card,.dem-modules,.dem-setup-note,.dem-track,.dem-sage__pop,.not-prose,.not-island-prose)'
  const noWidget60=':not('+excluded60+','+excluded60+' *)'
  const pieces60=':is(p,em,i,strong,b,q,span,font,blockquote,li,ul,ol,cite,s,del,u,small,[class*=proseItalic],[class*=proseDialogue])'
  // Colors are independent. An explicitly chosen hex value is always shown as supplied.
  const emphasis62=':is(em,i,[class*="proseItalic"])'
  function color62(k,preview=false) {
    const value=look60[k]
    if(isColor60(value))return value
    if(k==='ink')return preview?'var(--r-fg)':'var(--bj60-paper-ink,var(--b5-ink,CanvasText))'
    const dialogue=k==='dialogue'
    const plain=dialogue?'var(--b5-hot,#3b5db5)':'var(--b5-quiet,#71758a)'
    const base=preview?plain:'var(--bj62-'+k+','+plain+')'
    if(value!=='preset')return base
    return 'var(--lumiverse-prose-'+(dialogue?'dialogue':'italic')+','+base+')'
  }
  const writing62=':is([data-message-prose],[class*="dem-page-"],.dem-phi-note>p,[class*="prose"],[class*="markdownContent"],[class*="messageText"])'
  const defaultMarks62=()=>/^["“”„‟«»]$/.test(look60.opener)&&/^["“”„‟«»]$/.test(look60.closer)
  function rules60(shadow){
    const base=shadow?':host ':'html[bj-active][bj-reader] body '+chat60+' '
    const prose=base+(shadow?':is('+writing62+',p,blockquote,li,em)':writing62)
    const text=prose+noWidget60+','+prose+' '+pieces60+noWidget60
    const {ink,italics,font,px,narration}=look60
    let rules=shadow?':host([bj60-story]){font-size:inherit!important}':''
    if(shadow)rules+=base+'.dem-tail,'+base+'[data-bj69-source]{display:none!important}'
    if(!px)rules+=base+'.dem-phi-note{font-size:inherit!important}'
    if(hide56['dem-tray'])rules+=base+'.dem-modules,'+base+'.dem-tray-live{display:none!important;}'
    if(hide56['dem-warning'])rules+=base+'.dem-setup-note{display:none!important;}'
    rules+=base+':is(.dem-page-night,.dem-page-twilight){--bj60-paper-ink:var(--SmartThemeBodyColor,#f1e6d9);--bj62-dialogue:#f6d8aa;--bj62-narration:#c3bfd0}'+
      base+'.dem-page-day{--bj60-paper-ink:var(--SmartThemeBodyColor,#392c33);--bj62-dialogue:#804b37;--bj62-narration:#776474}'+
      base+'.dem-phi-note{--bj60-paper-ink:var(--dem-ink,#ece5da);--bj62-dialogue:#b8d9ff;--bj62-narration:#c1cbdf}'
    const paint=k=>'color:'+color62(k)+'!important;-webkit-text-fill-color:currentColor!important;'
    const regular=ink==='preset'?'':paint('ink')
    rules+=text+'{font-family:'+family60(font)+'!important;'+(px?'font-size:'+px+'px!important;':'')+regular+(italics?'':'font-style:normal!important;')+'}'
    if(look60.tracking!=null)rules+=text+'{letter-spacing:'+look60.tracking+'px!important;}'
    if(look60.paragraph!=null){
      const para=(shadow?base+'p':prose+' p')+noWidget60
      rules+=para+'{margin-block:0!important;margin-top:0!important;margin-bottom:'+look60.paragraph+'px!important;}'
      rules+=para+':last-child{margin-bottom:0!important;}'
    }
    // Use native em semantics, even with italic slant disabled.
    const em=base+emphasis62+noWidget60+':not([hidden]):not([aria-hidden=true])'
    const tag=base+'[class*=proseDialogue]'+noWidget60+':not([hidden]):not([aria-hidden=true])'
    const branch=x=>x+','+x+' '+pieces60+noWidget60
    rules+=branch(em)+'{'+(narration==='preset'&&ink==='preset'?'':paint('narration'))+'font-style:'+(italics?'italic':'normal')+'!important;}'
    if(italics)rules+=base+'.dem-phi-note>p{font-style:italic!important}'
    if(defaultMarks62())rules+=branch(tag)+'{'+paint('dialogue')+'}'
    else rules+=branch(tag)+'{'+(ink==='preset'?'color:inherit!important;':paint('ink'))+'}'
    rules+=base+'[bj62-dialogue]{'+paint('dialogue')+'}'
    rules+='::highlight(bj62-dialogue){color:'+color62('dialogue')+';-webkit-text-fill-color:currentColor;}'
    return rules+photoRules62(shadow)
  }
  const watchOpts62={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['src','srcset','data-src','data-original','data-lightbox']}
  const scope62='[data-component=MessageContent],[class*=inlineImageBtn]'
  const extraImg62='[data-message-id] img[data-lightbox],[data-message-id] img[class*=proseImage],[data-message-id] img[src^="http" i],[data-message-id] img[src^="//"]'
  const candidates62=scope62+','+extraImg62
  function queueNode62(el){
    if(el.tagName==='IMG'){
      if(el.closest(scope62)||el.closest('header,[class*=header i],[data-spindle-mount],[class*=actionsWrap]'))return
    }
    queueContent62(el)
  }
  function onPhotoLoad62(e){
    const img=e.target
    if(!readerId60||img?.tagName!=='IMG')return
    const owner=img.closest(scope62)
    if(owner&&owner.closest('[data-component=MessageList]'))queueContent62(owner)
    else if(img.matches(extraImg62))queueNode62(img)
  }
  doc.addEventListener('load',onPhotoLoad62,true)
  const views62=new Map(),pending62=new Set(),marked62=new Map()
  const registry62=globalThis.CSS?.highlights
  const high62=registry62&&typeof globalThis.Highlight==='function'?new Highlight():null
  if(high62)registry62.set('bj62-dialogue',high62)
  let draw62=0,lastMarks62='',lastWidth62=''
  function mountViews62(){
    if(!readerId60)return
    for(const [el,obs] of views62)if(!el.isConnected){obs.disconnect();views62.delete(el);purge62()}
    for(const el of all('[data-component=MessageList]')){
      if(views62.has(el))continue
      const obs=new MutationObserver(records=>updateContent62(records,null))
      obs.observe(el,watchOpts62);views62.set(el,obs)
      scan60(el)
      for(const target of all(candidates62,el))queueNode62(target)
    }
  }
  function queueContent62(target){
    if(!readerId60||!target)return
    pending62.add(target)
    if(!draw62)draw62=requestAnimationFrame(drawContent62)
  }
  function forget62(el){
    pending62.delete(el)
    const list=marked62.get(el)
    if(!list)return
    for(const range of list){
      if(high62)high62.delete(range)
      else if(range.parentNode)range.replaceWith(...range.childNodes)
    }
    marked62.delete(el)
  }
  function purge62(){
    for(const el of marked62.keys())if(!el.isConnected)forget62(el)
    clearImages62(true)
  }
  function updateContent62(records,shadow){
    if(!readerId60)return
    let removed=false
    for(const r of records){
      if(r.target.nodeType===1&&r.target.matches('style,script'))continue
      if(r.removedNodes?.length&&Array.from(r.removedNodes).some(n=>n.nodeType===1))removed=true
      if(shadow){queueContent62(shadow);continue}
      const el=r.target.nodeType===1?r.target:r.target.parentElement
      const owner=el?.closest('[data-component=MessageContent],[class*=inlineImageBtn]')
      if(owner){queueContent62(owner);continue}
      if(r.type!=='childList'){if(el?.matches(extraImg62))queueNode62(el);continue}
      for(const added of r.addedNodes){
        if(added.nodeType!==1)continue
        if(added.matches(candidates62))queueNode62(added)
        else if(added.childElementCount)for(const i of all(candidates62,added))queueNode62(i)
      }
    }
    if(removed)purge62()
  }
  function refreshContent62(){
    const width=look60.photo+look60.unit,marks=JSON.stringify([look60.opener,look60.closer])
    if(lastWidth62!==width||lastMarks62!==marks){
      if(lastWidth62!==width)clearImages62(false)
      lastWidth62=width;lastMarks62=marks
      for(const view of views62.keys())for(const el of all(candidates62,view))queueNode62(el)
      for(const {shadow} of islands60.values())queueContent62(shadow)
    }
  }
  // Match across inline tags but never carry a missing end mark into another paragraph.
  // The host converts typographic double quotes to ASCII before it builds its prose.
  function dialogue62(owner){
    forget62(owner)
    if(!owner.isConnected)return
    const normal=defaultMarks62()
    const {opener:a,closer:b}=look60
    const list=[],parts=[]
    let str='',previous=null
    const flush=()=>{
      if(!str)return
      const flat=normal?str.replace(/[“”„‟«»]/g,'"'):str
      const start=normal?'"':a,end=normal?'"':b
      let ix=0,j=0
      while(ix<flat.length){
        const from=flat.indexOf(start,ix)
        if(from===-1)break
        const until=flat.indexOf(end,from+start.length)
        if(until===-1)break
        ix=until+end.length
        while(j<parts.length&&parts[j].to<=from)j++
        for(let k=j;k<parts.length&&parts[k].from<ix;k++){
          const p=parts[k]
          const range=doc.createRange()
          range.setStart(p.t,Math.max(0,from-p.from))
          range.setEnd(p.t,Math.min(ix,p.to)-p.from)
          list.push(range)
        }
      }
      str='';parts.length=0
    }
    const walker=doc.createTreeWalker(owner,NodeFilter.SHOW_TEXT)
    let t
    while((t=walker.nextNode())){
      const el=t.parentElement
      if(!el||!t.length)continue
      if(el.closest('style,script,template,'+excluded60)){flush();continue}
      if(owner.nodeType!==11&&!el.closest(writing62))continue
      const block=el.closest('p,li,div,blockquote,td,h1,h2,h3,h4')
      if(block!==previous){flush();previous=block}
      parts.push({t,from:str.length,to:str.length+t.length});str+=t.data
    }
    flush()
    if(!list.length)return
    if(high62){
      for(const r of list)high62.add(r)
      marked62.set(owner,list)
    }else{
      const spans=[]
      for(const r of list.reverse()){
        const mark=node('span');mark.setAttribute('bj62-dialogue','')
        r.surroundContents(mark);spans.push(mark)
      }
      marked62.set(owner,spans)
    }
  }
  function drawContent62(){
    draw62=0
    const batch=[...pending62];pending62.clear()
    if(!readerId60)return
    for(const el of batch){
      if(!el.isConnected)continue
      try{photos62(el)}catch{}
      if(el.tagName==='IMG'||el.matches?.('[class*=inlineImageBtn]'))continue
      try{dialogue62(el)}catch{}
    }
    // Fallback browsers use spans. Suppress only our synchronous mark changes.
    if(!high62){
      for(const obs of views62.values())obs.takeRecords()
      for(const {watch} of islands60.values())watch.takeRecords()
    }
  }
  function stopContent62(){
    if(draw62)cancelAnimationFrame(draw62)
    draw62=0;pending62.clear()
    for(const obs of views62.values())obs.disconnect()
    views62.clear()
    for(const el of marked62.keys())forget62(el)
    high62?.clear()
    clearImages62(false)
    lastMarks62='';lastWidth62=''
  }
  function pruneSpace60(host,shadow){
    let hidden=false
    // Do not hide a mixed island. Only omit the host's empty 40px padding
    // if it contains just the suppressed DEM controls and their styles.
    for(const n of shadow.childNodes){
      if(n.nodeType===8||(n.nodeType===3&&!n.textContent.trim()))continue
      if(n.nodeType===1){
        if(n.matches('style,link,template,script,br'))continue
        if(n.matches('.dem-tail')||(hide56['dem-tray']&&n.matches('.dem-modules,.dem-tray-live'))||
           (hide56['dem-warning']&&n.matches('.dem-setup-note'))){hidden=true;continue}
      }
      hidden=false;break
    }
    host.toggleAttribute('bj60-empty',hidden)
    host.toggleAttribute('bj60-story',!hidden&&!!shadow.querySelector('[data-message-prose],.dem-phi-note>p,[class^="dem-page-"]'))
  }
  function detach60(host){
    const entry=islands60.get(host)
    if(!entry)return
    const {shadow,fallback,watch}=entry
    watch.disconnect();forget62(shadow)
    if(fallback)fallback.remove()
    else try{shadow.adoptedStyleSheets=shadow.adoptedStyleSheets.filter(s=>s!==sheet60)}catch{}
    host.removeAttribute('bj60-empty');host.removeAttribute('bj60-story')
    islands60.delete(host)
  }
  function bind60(host){
    if(!host?.isConnected||islands60.has(host)||!host.closest(chat60))return
    const shadow=host.shadowRoot
    if(!shadow)return
    let fallback=null
    try{
      if(!sheet60)throw Error()
      if(!shadow.adoptedStyleSheets.includes(sheet60))shadow.adoptedStyleSheets=[...shadow.adoptedStyleSheets,sheet60]
    }catch{
      fallback=node('style');fallback.textContent=shadowText60;shadow.append(fallback)
    }
    const watch=new MutationObserver(records=>{
      const card=host.closest(msg53)
      if(card?.dataset.part==='character')queueInfo67(card)
      updateContent62(records,shadow)
      if(fallback&&fallback.parentNode!==shadow)shadow.append(fallback)
      pruneSpace60(host,shadow)
    })
    watch.observe(shadow,watchOpts62)
    islands60.set(host,{shadow,watch,fallback})
    queueContent62(shadow)
    pruneSpace60(host,shadow)
  }
  function scan60(n){
    if(n.nodeType!==1)return
    if(n.matches(island60))bind60(n)
    else if(n.childElementCount)for(const host of n.querySelectorAll(island60))bind60(host)
  }
  function inspect60(records){
    if(!readerId60)return
    for(const r of records){
      if(r.type!=='childList'||!r.target.closest||r.target.closest('#bj52-slide,[data-component=InputArea],#bj-page'))continue
      for(const child of r.removedNodes){
        if(!islands60.size||child.nodeType!==1||child.isConnected)continue
        if(islands60.has(child))detach60(child)
        else if(child.childElementCount)for(const n of child.querySelectorAll(island60))detach60(n)
      }
      for(const child of r.addedNodes)if(child.nodeType===1&&child.isConnected)scan60(child)
    }
  }
  function paint60(){
    applySize(look60.px)
    refreshContent62()
    const a=rules60(false),b=rules60(true)
    if(light60.textContent!==a)light60.textContent=a
    if(shadowText60!==b){
      shadowText60=b
      if(sheet60)sheet60.replaceSync(b)
    }
    for(const [host,{shadow,fallback}] of islands60){
      if(!host.isConnected){detach60(host);continue}
      if(fallback&&fallback.textContent!==b)fallback.textContent=b
      pruneSpace60(host,shadow)
    }
  }
  function start60(id){
    if(!id)return
    readerId60=id;load60(id)
    mountViews62()
    for(const view of all('[data-component=MessageList]'))scan60(view)
  }
  function stop60(){
    readerId60='';updatePanel60=null;stopContent62()
    for(const host of islands60.keys())detach60(host)
    light60.textContent='';generation60='';look60={...defaults60}
  }
  function dispose60(){
    stop60();light60.remove();window.removeEventListener('storage',storage60)
  }
  // Work on the rendered image, including proxy URLs, lazy pictures, lightboxes and isolated HTML.
  // Preserve the original nodes, click actions and sources. Restore inline overrides on teardown.
  const imageEdits62=new Map(),frames62=new Set()
  let centerFrame62=0
  function photoRules62(shadow){
    if(!look60.photo)return ''
    const base=shadow?':host ':'html[bj-active][bj-reader] body [data-component=MessageList] '
    const px=look60.photo+look60.unit
    return base+'[bj62-frame]{--prose-image-max-height:none;--prose-image-max-width:100%;--chat-image-max-height:none;--chat-image-width:'+px+';--chat-image-margin-left:auto;--chat-image-margin-right:auto;scrollbar-width:none;overscroll-behavior-inline:contain;-webkit-overflow-scrolling:touch}'+
      base+'[bj62-frame]::-webkit-scrollbar{display:none}'+base+'[bj62-photo]{object-fit:contain!important;object-position:center!important}'
  }
  const frameProperties62={
    'box-sizing':'border-box',float:'none',width:'100%','min-width':'0','max-width':'100%',
    height:'auto','max-height':'none','margin-left':'auto','margin-right':'auto','align-self':'center',
    'justify-self':'center','aspect-ratio':'auto','text-indent':'0'
  }
  const fullImg62={
    ...frameProperties62,display:'block','max-width':'none','object-fit':'contain','object-position':'center',
    'min-height':'0','flex-shrink':'0','transform':'none','position':'static'
  }
  function override62(el,props,kind){
    let item=imageEdits62.get(el)
    if(!item){item={old:new Map(),kind,empty:!el.hasAttribute('style')};imageEdits62.set(el,item)}
    if(!el.hasAttribute(kind))el.setAttribute(kind,'')
    for(const [key,value] of Object.entries(props)){
      const old=el.style.getPropertyValue(key),priority=el.style.getPropertyPriority(key)
      const kept=item.old.get(key)
      if(kept&&old===kept.wrote&&priority==='important'&&kept.request===value)continue
      if(!kept||old!==kept.wrote||priority!=='important')item.old.set(key,{old,priority})
      el.style.setProperty(key,value,'important')
      Object.assign(item.old.get(key),{wrote:el.style.getPropertyValue(key),request:value})
    }
  }
  function revert62(el,item){
    for(const [k,{old,priority,wrote}] of item.old){
      if(el.style.getPropertyValue(k)!==wrote||el.style.getPropertyPriority(k)!=='important')continue
      if(old)el.style.setProperty(k,old,priority)
      else el.style.removeProperty(k)
    }
    el.removeAttribute(item.kind)
    if(item.empty&&!el.style.length)el.removeAttribute('style')
    imageEdits62.delete(el);frames62.delete(el)
  }
  function clearImages62(removed){
    for(const [el,item] of imageEdits62){
      if(!removed||!el.isConnected||(item.kind!=='bj62-photo'&&!el.querySelector('img[bj62-photo]')&&!el.shadowRoot?.querySelector('img[bj62-photo]')))revert62(el,item)
    }
    if(!removed&&centerFrame62){cancelAnimationFrame(centerFrame62);centerFrame62=0;frames62.clear()}
  }
  function center62(){
    centerFrame62=0
    for(const frame of frames62){
      if(frame.isConnected&&frame.clientWidth)frame.scrollLeft=Math.max(0,(frame.scrollWidth-frame.clientWidth)/2)
    }
    frames62.clear()
  }
  function centerLater62(el){
    frames62.add(el)
    if(!centerFrame62)centerFrame62=requestAnimationFrame(center62)
  }
  function centerOnResize62(){
    for(const [el,item] of imageEdits62)if(item.kind==='bj62-frame')centerLater62(el)
  }
  window.addEventListener('resize',centerOnResize62)
  const excludeImg62='[class*="avatar" i],[class*="portrait" i],[class*="emoji" i],[class*="emote-" i],[class*="sticker" i],[class*="badge" i],[class*="icon" i],.dem-phi-note__face,.dem-modules,.dem-tray-live,.dem-setup-note,svg,code,pre,nav,summary,header,[role="toolbar"],[data-spindle-mount=message_header]'
  function isPhoto62(el,attached){
    const block=el.closest(excludeImg62)
    // A layout setting such as hideAvatars may also occur on the chat root.
    if(block&&!block.matches('[data-component=MessageContent],[data-component=MessageList],[data-message-id]')&&
       (block.getRootNode().host||block.closest('[data-message-id],[data-component=MessageContent]')))return false
    const rendered=attached||el.hasAttribute('data-lightbox')||el.matches('[class*=proseImage],[class*=inlineImage]')
    const src=el.getAttribute('src')||el.getAttribute('data-src')||el.getAttribute('data-original')||el.getAttribute('srcset')||''
    if(!rendered&&!/^(?:https?:|\/\/|blob:|\/(?:api|proxy|image|media|asset|file)|data:image\/)/i.test(src.trim()))return false
    if(!rendered&&el.closest('button')&&!el.closest('button[class*="image" i],button[class*="photo" i],button[data-lightbox]'))return false
    if(!rendered&&el.matches('img[width]')&&/^\d+$/.test(el.getAttribute('width'))&&+el.getAttribute('width')<=48)return false
    if(!rendered&&el.matches('[class*="profile" i],[role="presentation"][aria-hidden=true]'))return false
    return true
  }
  function photos62(owner){
    if(!look60.photo)return
    const attached=!!owner.matches?.('[class*=inlineImageBtn]')
    for(const img of owner.tagName==='IMG'?[owner]:all('img',owner)){
      if(!isPhoto62(img,attached)){
        if(imageEdits62.has(img)){revert62(img,imageEdits62.get(img));clearImages62(true)}
        continue
      }
      const width=look60.photo+look60.unit
      const shell=attached?owner:img.parentElement||owner.host
      const first=!!shell&&!shell.hasAttribute('bj62-frame')
      const limit=img.closest('[data-component=MessageContent],[data-message-id]')
      if(shell&&(shell===owner.host||shell===limit||shell.matches('[class*=longMessageBody]'))){
        override62(shell,{'max-width':'100%','min-width':'0','overflow-x':'auto','overscroll-behavior-inline':'contain'},'bj62-frame')
      }
      let box=shell===owner.host?null:shell
      // Correct 180/240px caps on every image-only wrapper, not just on <img>.
      for(let depth=0;box&&depth<10;depth++,box=box.parentElement){
        if(box===limit||box.matches('html,body,table,tr,td,[data-message-id],[data-component=MessageList],[class*=longMessageViewport]'))break
        const solo=Array.from(box.children).filter(n=>!n.matches('br,source,style,script')).length===1&&
          !Array.from(box.childNodes).some(n=>n.nodeType===3&&n.data.trim())
        if(box.matches('.dem-card,.dem-track,.dem-phi-note,[class*="dem-page-"]')&&box!==shell)break
        if(!solo&&box!==shell)break
        if(!solo&&!box.matches('span,a,div,p,button,figure,picture'))break
        const media=box.matches('[class*=proseImageWrap],[class*=inlineImageBtn],[class*=inlineImageWrap]')
        const props=(solo&&!box.matches('.dem-card,.dem-track,.dem-phi-note,[class*="dem-page-"]'))||media?{...frameProperties62,display:'block'}:{}
        if(media)Object.assign(props,{border:'none',background:'none',padding:'0','box-shadow':'none',transform:'none'})
        if(box===shell){
          Object.assign(props,{'overflow-x':'auto','overflow-y':'hidden','text-align':'center','direction':'ltr'})
          if(!solo&&!media){
            delete props['text-align'];delete props.direction
            if(box.matches('span,a,picture'))Object.assign(props,frameProperties62,{display:'block'})
          }
        }
        override62(box,props,box===shell?'bj62-frame':'bj62-wrap')
        if((!solo&&!media)||box.matches('.dem-card,.dem-track,.dem-phi-note,[class*="dem-page-"]'))break
        if(box===owner||box.matches('[class*=longMessageBody]'))break
      }
      if(attached){
        let inside=img.parentElement
        while(inside&&inside!==owner){
          override62(inside,{...frameProperties62,display:'block',overflow:'visible'},'bj62-wrap')
          inside=inside.parentElement
        }
      }
      override62(img,{...fullImg62,width},'bj62-photo')
      if(first&&shell?.hasAttribute('bj62-frame')&&(look60.unit==='px'||look60.photo>100))centerLater62(shell)
    }
  }
  // React may restore ChatHeads and the floating viewer *after* the chat has mounted.
  // Do not toggle a persisted setting or suppress portraits explicitly opened by the reader.
  const floatKey62='div:has(> [class*=imageContainer] [class*=avatarImg]):has(> [class*=dragHandle] button[class*=handleBtn])'
  const orphanKey62='img[class*="avatar" i], [class*="avatar" i] img, img[src*="/avatar" i],img[src*="/characters/" i],img[data-chat-id]'
  let allowFloatUntil62=0,check62=0
  const inspectEdge62=new Set()
  function onAvatarTap62(e){
    if(!e.target?.closest)return
    if(e.target.closest('[class*=avatar i],[class*=portrait i],[class*=mosaic i],.bj-choice,[data-avatar]')){
      allowFloatUntil62=Date.now()+4500
      const old=q('[bj62-restored]')
      if(old)old.removeAttribute('bj62-restored')
    }
  }
  function cleanEdge62(){
    check62=0
    for(const el of inspectEdge62){
      if(!el.isConnected||el.closest('[bj62-orphan],[bj62-restored],[data-message-id],[data-component=MessageContent],#bj52-slide,#bj-page,[bj54-editor],[bj59-page],[role=dialog],aside[aria-label$=" portrait dock"],[class*=panelOuterMobile],[class*=portraitSide]'))continue
      const viewer=el.closest(floatKey62)
      if(viewer){
        if(Date.now()>allowFloatUntil62&&!requested57)viewer.setAttribute('bj62-restored','')
        continue
      }
      if(requested57||el.tagName!=='IMG')continue
      const r=el.getBoundingClientRect(),edge=doc.documentElement.clientWidth||window.innerWidth
      if(r.left<edge-52||r.left>=edge||r.right<=edge+1||r.height<15||r.height>98||r.width<15||r.width>98)continue
      let p=el
      for(let n=0;p&&n<7;n++,p=p.parentElement){
        if(p.matches('[data-app-root],body,[data-lumiverse-surface="viewport-drawer"]'))break
        if(getComputedStyle(p).position==='fixed'){
          const rect=p.getBoundingClientRect()
          const target=rect.width<=124&&rect.height<=138?p:el
          target.setAttribute('bj62-orphan','')
          break
        }
      }
    }
    inspectEdge62.clear()
  }
  function queueEdge62(el){
    inspectEdge62.add(el)
    if(!check62)check62=requestAnimationFrame(cleanEdge62)
  }
  function scanPortals62(el){
    if(el.nodeType!==1||el.closest('[data-message-id],[data-component=MessageList],#bj52-slide,#bj-page,.j54-home'))return
    if(el.matches(orphanKey62))queueEdge62(el)
    if(el.childElementCount)for(const a of all(orphanKey62,el))queueEdge62(a)
  }
  function detectPortals62(records){
    for(const record of records){
      if(record.target.closest?.('[data-component=MessageList],#bj52-slide,#bj-page,.j54-home'))continue
      for(const el of record.addedNodes)if(el.nodeType===1)scanPortals62(el)
    }
  }
  const restorePortrait62=()=>{allowFloatUntil62=0;scanPortals62(doc.body)}
  const checkLoaded62=e=>{if(e.target.matches?.(orphanKey62))queueEdge62(e.target)}
  doc.addEventListener('load',checkLoaded62,true)
  doc.addEventListener('pointerdown',onAvatarTap62,true)
  window.addEventListener('pageshow',restorePortrait62)
  restorePortrait62()
  function disposePortrait62(){
    window.removeEventListener('pageshow',restorePortrait62)
    doc.removeEventListener('load',checkLoaded62,true)
    doc.removeEventListener('load',onPhotoLoad62,true)
    doc.removeEventListener('pointerdown',onAvatarTap62,true)
    window.removeEventListener('resize',centerOnResize62)
    if(check62)cancelAnimationFrame(check62)
    for(const el of all('[bj62-orphan],[bj62-restored]')){el.removeAttribute('bj62-restored');el.removeAttribute('bj62-orphan')}
    if(high62&&registry62.get('bj62-dialogue')===high62)registry62.delete('bj62-dialogue')
  }
  // Read the active reply on demand. Do not persist or copy messages, names, IDs or credentials.
  function atSwipe61(m,k) {
    const x=m.extra||{},bySwipe=x[k+'BySwipe']
    return Array.isArray(bySwipe)?bySwipe[m.swipe_id??0]:x[k]
  }
  // Lumiverse keeps the upstream counts inside usage.provider_raw for each swipe.
  // Only split a verified total. Neither elapsed time nor local text length is a token count.
  function outputParts71(u,output){
    const raw=u.provider_raw||{}
    const valid=n=>Number.isSafeInteger(n)&&n>=0
    if(!valid(output))return {}
    const values=[raw,u].flatMap(y=>[
      y.completion_tokens_details?.reasoning_tokens,y.output_tokens_details?.reasoning_tokens,
      y.completion_tokens_details?.thinking_tokens,y.output_tokens_details?.thinking_tokens,
      y.reasoning_tokens,y.thoughtsTokenCount
    ]).filter(n=>n!=null)
    const reasoning=values[0]
    if(!valid(reasoning)||reasoning>output||values.some(n=>n!==reasoning))return {unclassified:output}
    const visible=output-reasoning
    if(raw.candidatesTokenCount!=null&&raw.candidatesTokenCount!==visible)return {unclassified:output}
    return {reasoning,visible}
  }
  function metrics61(m) {
    const slot=m.swipe_id??0
    const u=atSwipe61(m,'usage')||{},raw=u.provider_raw||{},metrics=atSwipe61(m,'generationMetrics')||{}
    const num=(...values)=>values.find(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0)
    const input=num(raw.prompt_tokens,raw.input_tokens,u.prompt_tokens,u.input_tokens)
    const output=num(raw.completion_tokens,raw.output_tokens,u.completion_tokens,u.output_tokens)
    const reads=[raw,u].flatMap(y=>[y.prompt_tokens_details?.cached_tokens,y.input_tokens_details?.cached_tokens,y.cache_read_input_tokens,y.cachedContentTokenCount])
    const read=num(...reads.filter(n=>typeof n==='number'&&n>0),...reads)
    // A missing field means unknown. It must never be counted as a cache miss.
    const cached=read>input?undefined:read
    const cost=num(raw.cost,u.cost)
    const when=millis54(m.swipe_dates?.[slot]||m.send_date||m.created_at)
    const time=new Date(when)
    const stamp=when>0&&Number.isFinite(+time)?[time.getHours(),time.getMinutes(),time.getSeconds()].map(pad54).join(':'):'—'
    const model=/^(?:google\/)?gemini-4-carbon(?:[:-][a-z0-9-]+)?$/i.test(metrics.model||'')?'Carbon':''
    return {stamp,input,cached,output,cost,model,...outputParts71(u,output)}
  }
  function cachePanel61(scroller,id,here) {
    const details=node('details','bj61-cache'),title=node('summary')
    title.append(icon('receipt'),node('span','','캐시 기록'),node('small','','최근 응답 5개'),icon('bj53Down'))
    const wrap=node('div'),note=node('p','bj61-note'),rows=node('div','bj61-rows')
    note.setAttribute('role','status')
    const text=node('textarea','bj61-copybox')
    text.hidden=true;text.readOnly=true;text.setAttribute('aria-label','캐시 기록 복사용 수치')
    const again=button('새로고침',read,'bj60-text')
    const copy=button('수치 복사',copyStats,'bj60-text')
    const controls=node('div','bj61-actions')
    copy.disabled=true
    controls.append(again,copy)
    wrap.append(rows,note,controls,text);details.append(title,wrap)
    scroller.append(details)
    let serial=0,report=''
    const number=n=>n==null?'—':n.toLocaleString('ko-KR')
    function line(items,head=false){
      const el=node('div',head?'bj61-head':'bj61-data')
      for(const v of items)el.append(node('span','',v))
      rows.append(el)
    }
    function commit(data){
      rows.replaceChildren()
      if(!data.length){note.textContent='아직 확인할 AI 응답이 없어요.';return}
      const labels=['시각','입력','캐시 읽기','총출력','USD']
      line(labels,true)
      const reportLines=['최근 응답 · 토큰 수 · — 미기록',[...labels,'추론','본문 출력'].join(' / ')]
      for(const x of data){
        const values=[x.stamp,number(x.input),number(x.cached),number(x.output),x.cost==null?'—':x.cost.toFixed(5)]
        line(values)
        reportLines.push([...values,number(x.reasoning),number(x.visible)].join(' / ')+(x.model?' · '+x.model:''))
      }
      note.textContent=data.some(x=>x.cached!=null)?'입력에 캐시 읽기가 포함돼요. — 는 미기록이에요.':'캐시 읽기가 기록되지 않았어요. — 는 0과 달라요. OpenRouter 로그에서 확인하세요.'
      report=reportLines.join('\n');copy.disabled=false
    }
    async function read(){
      if(!here()||!details.open)return
      const turn=++serial
      report='';copy.disabled=true;again.disabled=true
      text.hidden=true;text.value='';rows.replaceChildren()
      note.textContent='기록을 불러오는 중…'
      try{
        const page=await ctx.chats.getMessages(id,{limit:24,tail:true})
        if(!here()||turn!==serial)return
        if(!Array.isArray(page?.data))throw Error('NO_DATA')
        const selected=page.data.filter(m=>{
          const x=m.extra||{}
          return (!m.chat_id||m.chat_id===id)&&(m.is_user===false||m.is_user===0||m.role==='assistant')&&
            !m.is_system&&!x.is_system&&!x.is_narrator_system&&m.role!=='system'&&x.type!=='system'&&!x.hidden&&
            (atSwipe61(m,'usage')||atSwipe61(m,'generationMetrics'))
        }).sort((a,b)=>(a.index_in_chat??0)-(b.index_in_chat??0)).slice(-5)
        commit(selected.map(metrics61))
      }catch(e){
        if(here()&&turn===serial)note.textContent=/PERMISSION_DENIED/i.test(String(e?.message||e))?'확장 기능에서 별지의 chats 권한을 확인하세요.':'사용량을 불러오지 못했어요. OpenRouter 로그에서 확인하세요.'
      }finally{if(turn===serial)again.disabled=false}
    }
    async function copyStats(){
      if(!report||!here())return
      const turn=serial
      try{await navigator.clipboard.writeText(report)}
      catch{
        if(!here()||turn!==serial)return
        text.hidden=false;text.value=report;text.focus();text.select()
        let copied=false
        try{copied=doc.execCommand('copy')}catch{}
        if(!copied){note.textContent='아래 선택된 수치를 길게 눌러 복사하세요.';return}
        text.hidden=true;text.value=''
      }
      if(here()&&turn===serial)note.textContent='수치를 복사했어요. 대화 내용은 제외했어요.'
    }
    details.addEventListener('toggle',()=>{
      if(details.open)read()
      else{++serial;report='';text.hidden=true;text.value='';rows.replaceChildren()}
    })
  }
  function hsv62(hex){
    const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
    const v=Math.max(r,g,b), d=v-Math.min(r,g,b)
    const h=d===0?0:v===r?(g-b)/d:v===g?2+(b-r)/d:4+(r-g)/d
    return [((h+6)%6)*60,v?d/v:0,v]
  }
  function hex62(h,s,v){
    const value=n=>{
      const k=(n+h/60)%6
      return Math.round(255*v*(1-s*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,'0')
    }
    return '#'+value(5)+value(3)+value(1)
  }
  function colorEditor62(change,italic){
    const container=node('div','bj62-colors'),rows=new Map()
    const labels={ink:'일반 글',dialogue:'대사',narration:'지문'}
    const tray=node('div','bj62-tray'),grid=node('div','bj62-palette'),links=node('div','bj62-links')
    const custom=node('div','bj62-custom'),sv=node('div','bj62-sv'),dot=node('i')
    const hue=node('input','bj62-hue'),hex=node('input','bj62-hex'),meta=node('div','bj62-meta')
    let active='',previous='auto',h=0,s=0,v=1,dragging=null,writing=false
    const named=(el,title)=>{el.setAttribute('aria-label',title);return el}
    const choose=val=>{if(active)change({[active]:val})}
    const now=()=>{
      const rgb=getComputedStyle(rows.get(active).dot).backgroundColor.match(/[\d.]+/g)
      return rgb?.length>=3?'#'+rgb.slice(0,3).map(x=>Math.round(+x).toString(16).padStart(2,'0')).join(''):'#384362'
    }
    function close(){
      if(active)rows.get(active).key.setAttribute('aria-expanded','false')
      active='';tray.hidden=true;dragging=null
    }
    const customKey=button('직접 선택',()=>{
      custom.hidden=!custom.hidden;customKey.setAttribute('aria-expanded',String(!custom.hidden));if(!custom.hidden)paint()
    },'bj60-text')
    const auto=button('자동',()=>choose('auto'),'bj60-text'),original=button('원래 색',()=>choose('preset'),'bj60-text')
    const done=button('완료',close,'bj60-text')
    const cancel=button('취소',()=>{choose(previous);close()},'bj60-text')
    links.append(auto,original,customKey,cancel,done)
    const colors=['#1c2335','#465266','#5c718e','#4263a5','#796099','#a25472','#a06646','#387265',
      '#f6f7ff','#d3d5df','#97b6da','#a7aff7','#c1abe7','#e7a5bf','#e9bb8c','#89c8b2']
    for(const c of colors){
      const b=named(button('',()=>choose(c),'bj62-chip'),c.toUpperCase())
      const sw=node('i');sw.style.backgroundColor=c;b.dataset.ink=c;b.append(sw);grid.append(b)
    }
    tray.id='bj62-picker';tray.hidden=true;tray.setAttribute('role','group')
    hue.type='range';hue.min=0;hue.max=360;hue.step=1
    named(hue,'색조');named(sv,'채도와 밝기');sv.tabIndex=0;sv.append(dot)
    hex.type='text';hex.spellcheck=false;hex.autocomplete='off';hex.maxLength=7
    hex.onfocus=()=>hex.select()
    hex.oninput=()=>{
      const val=hex.value.trim().replace(/^#/,'')
      if(/^[0-9a-fA-F]{6}$/.test(val))choose('#'+val.toLowerCase())
    }
    hex.onblur=()=>{
      const val=hex.value.trim().replace(/^#/,'')
      if(/^[a-fA-F0-9]{3}$/.test(val))choose('#'+Array.from(val,x=>x+x).join('').toLowerCase())
      if(active)paint()
    }
    hex.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();hex.blur()}}
    function commit(){
      writing=true
      try{choose(hex62(h,s,v))}finally{writing=false}
    }
    const clamp=z=>Math.max(0,Math.min(1,z))
    function point(e){
      const r=sv.getBoundingClientRect()
      if(!r.width||!r.height)return
      s=clamp((e.clientX-r.left)/r.width);v=clamp(1-(e.clientY-r.top)/r.height)
      commit()
    }
    sv.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      dragging=e.pointerId;sv.setPointerCapture(e.pointerId);point(e)
    }
    sv.onpointermove=e=>{if(e.pointerId===dragging)point(e)}
    sv.onpointerup=sv.onpointercancel=sv.onlostpointercapture=()=>{dragging=null}
    sv.onkeydown=e=>{
      if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return
      e.preventDefault();e.stopPropagation()
      s=clamp(s+(e.key==='ArrowRight'?.01:e.key==='ArrowLeft'?-.01:0))
      v=clamp(v+(e.key==='ArrowUp'?.01:e.key==='ArrowDown'?-.01:0))
      commit()
    }
    hue.oninput=()=>{h=+hue.value;commit()}
    meta.append(hue,hex);custom.append(sv,meta);tray.append(grid,custom,links)
    function paint(){
      if(!active)return
      const chosen=look60[active],val=isColor60(chosen)?chosen:now()
      for(const b of grid.children)b.setAttribute('aria-pressed',String(b.dataset.ink===chosen))
      auto.setAttribute('aria-pressed',String(chosen==='auto'))
      original.setAttribute('aria-pressed',String(chosen==='preset'))
      if(!writing)[h,s,v]=hsv62(val)
      if(doc.activeElement!==hex)hex.value=val.toUpperCase()
      sv.style.backgroundColor='hsl('+h+' 100% 50%)'
      dot.style.left=100*s+'%';dot.style.top=100*(1-v)+'%';dot.style.backgroundColor=val
      hue.value=Math.round(h)
    }
    function open(k){
      if(active===k){close();return}
      close()
      active=k;previous=look60[k];custom.hidden=true
      customKey.setAttribute('aria-expanded','false')
      const item=rows.get(k)
      item.key.setAttribute('aria-expanded','true')
      named(tray,labels[k]+' 색상표');named(hex,labels[k]+' HEX')
      item.row.after(tray);tray.hidden=false;paint()
    }
    const fold=button('대사',()=>{symbols.hidden=!symbols.hidden;fold.setAttribute('aria-expanded',String(!symbols.hidden))},'bj62-fold')
    fold.append(icon('bj53Down'));named(fold,'대사 기호 설정')
    fold.setAttribute('aria-expanded','false');fold.setAttribute('aria-controls','bj62-symbols')
    const symbols=node('div','bj62-symbols')
    symbols.id='bj62-symbols';symbols.hidden=true
    const marks=node('div','bj62-marks'),shortcuts=node('div','bj62-pairs')
    const inputs={}
    for(const [k,title] of [['opener','시작 기호'],['closer','끝 기호']]){
      const label=node('label'),el=named(node('input'),'대사 '+title)
      el.type='text';el.maxLength=16;el.spellcheck=false;el.autocomplete='off'
      el.onfocus=()=>el.select()
      const sync=()=>{if(el.value.trim()&&el.value!==look60[k])change({[k]:el.value})}
      el.oninput=e=>{if(!e.isComposing)sync()}
      el.oncompositionend=sync
      el.onblur=()=>{sync();el.value=look60[k]}
      el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();el.blur()}}
      label.append(node('span','',title),el);marks.append(label);inputs[k]=el
    }
    for(const [a,b] of [['"','"'],['“','”'],['‘','’'],['「','」'],['『','』'],['〈','〉']]){
      const key=button(a+' '+b,()=>change({opener:a,closer:b}),'bj62-pair')
      key.dataset.pair=a+b;shortcuts.append(key)
    }
    symbols.append(marks,shortcuts)
    for(const k of Object.keys(labels)){
      const row=node('div','bj60-row bj62-color-row')
      const key=named(button('',()=>open(k),'bj62-tone'),labels[k]+' 글자색')
      const dot=node('i'),code=node('span')
      key.setAttribute('aria-expanded','false');key.setAttribute('aria-controls','bj62-picker')
      key.append(code,dot)
      row.append(k==='dialogue'?fold:node('span','',labels[k]))
      if(k==='narration')row.append(italic)
      row.append(key);container.append(row)
      if(k==='dialogue')container.append(symbols)
      rows.set(k,{row,key,code,dot})
    }
    container.append(tray)
    function render(external){
      if(external)close()
      for(const [k,{dot,code,key}] of rows){
        const value=look60[k]
        dot.style.backgroundColor=color62(k,true)
        setText(code,isColor60(value)?value.toUpperCase():value==='preset'?'원래 색':'자동')
        key.title=labels[k]+' 색상 '+code.textContent
      }
      for(const [k,el] of Object.entries(inputs))if(doc.activeElement!==el)el.value=look60[k]
      for(const b of shortcuts.children)b.setAttribute('aria-pressed',String(b.dataset.pair===look60.opener+look60.closer))
      paint()
    }
    return {container,render,close}
  }
  function readingPanel60(scroller,id,here){
    const switches=node('div','bj56-switches')
    switches.setAttribute('role','group');switches.setAttribute('aria-label','DEM 표시')
    for(const [key,title] of [['dem-tray','활성 모듈'],['dem-warning','설정 경고']]){
      const label=node('label'),input=node('input')
      input.type='checkbox';input.name='bj60-'+key;input.setAttribute('role','switch')
      input.checked=!hide56[key]
      input.addEventListener('change',()=>{
        if(!here())return
        hide56[key]=!input.checked
        paint60()
        try{localStorage.setItem(prefKey56(id),JSON.stringify(hide56))}
        catch{notifyRoom('기기 저장이 막혀 있어 이 화면에서만 적용돼요.')}
      })
      label.append(node('span','',title),input);switches.append(label)
    }
    scroller.append(node('div','bj52-label','DEM 표시'),switches)
    const box=node('div','bj60-body')
    const header=node('div','bj60-row')
    const reset=button('초기화',()=>{editor.close();change({...defaults60})},'bj60-text')
    reset.title='이 방의 본문 설정 초기화'
    header.append(node('span','bj52-label','본문 설정'),reset)
    const option=(title,key)=>{const el=node('option','',title);el.value=key;return el}
    const dropdown=(name,entries)=>{
      const select=node('select')
      select.setAttribute('aria-label',name)
      for(const [key,title] of entries)select.append(option(title,key))
      const wrap=node('span','bj60-select')
      wrap.append(select,icon('bj53Down'))
      return {wrap,select}
    }
    const typefaces=new Map([...fonts60].map(([k,v])=>[k,v[0]]))
    try{for(const face of doc.fonts||[]){
      const name=face.family.replace(/^['"]|['"]$/g,'')
      if(isFamily60('face:'+name)&&!/icon|symbol|emoji|awesome/i.test(name))typefaces.set('face:'+name,name)
    }}catch{}
    const face=dropdown('본문 글꼴',typefaces)
    const smaller=button('−',()=>resize(-1),'bj60-step'),larger=button('+',()=>resize(1),'bj60-step')
    smaller.setAttribute('aria-label','글씨 작게');larger.setAttribute('aria-label','글씨 크게')
    const numeric=(name,cls)=>{
      const el=node('input',cls)
      el.type='text';el.inputMode='numeric';el.autocomplete='off';el.setAttribute('aria-label',name)
      el.onfocus=()=>el.select()
      el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();el.blur()}}
      return el
    }
    const number=numeric('본문 글씨 크기','bj60-px')
    number.maxLength=2;number.title='글씨 크기 (1~96px)'
    number.oninput=()=>{if(/^\d{1,2}$/.test(number.value)&&+number.value)change({px:+number.value})}
    number.onblur=()=>{if(!number.value.trim())change({px:0});number.value=String(look60.px||baseSize())}
    const steps=node('div','bj60-steps')
    const digits=node('label','bj62-digits')
    digits.append(number,node('small','','px'));steps.append(smaller,digits,larger)
    const row=node('div','bj60-row')
    row.append(face.wrap,steps)
    const it=node('div','bj56-switches bj60-italics'),label=node('label'),toggle=node('input')
    toggle.type='checkbox';toggle.setAttribute('role','switch');toggle.name='bj60-italics'
    label.append(node('span','','기울임'),toggle);it.append(label)
    const editor=colorEditor62(change,it)
    const spacing=node('div','bj63-spaces')
    function spacingControl(key,title,min,max,step){
      const group=node('div','bj63-space'),knob=node('div','bj63-knob')
      const input=numeric(title,'bj63-value')
      input.id='bj63-'+key;input.placeholder='기본';input.maxLength=5
      input.inputMode=step<1?'decimal':'numeric';input.title=title+' ('+min+'~'+max+'px)'
      const text=node('label','',title)
      text.htmlFor=input.id
      const by=dir=>{
        const base=look60[key]??(key==='tracking'?0:Math.round((look60.px||baseSize())*.5))
        change({[key]:Math.round((base+dir*step)*10)/10})
      }
      const less=button('−',()=>by(-1),'bj63-less'),more=button('+',()=>by(1),'bj63-more')
      less.setAttribute('aria-label',title+' 줄이기');more.setAttribute('aria-label',title+' 늘리기')
      input.oninput=()=>{
        const t=input.value.trim().replace(',','.')
        if(!t){change({[key]:null});return}
        if(!/^-?(?:\d+\.?\d*|\.\d+)$/.test(t))return
        if(Number(t)>=min&&Number(t)<=max)change({[key]:Number(t)})
      }
      input.onblur=()=>{
        const v=input.value.trim().replace(',','.')
        if(v&&Number.isFinite(Number(v)))change({[key]:Number(v)})
        input.value=look60[key]??''
      }
      knob.append(less,input,node('small','','px'),more);group.append(text,knob);spacing.append(group)
      return {render:()=>{
        if(doc.activeElement!==input)input.value=look60[key]??''
        less.disabled=look60[key]!=null&&look60[key]<=min
        more.disabled=look60[key]!=null&&look60[key]>=max
      }}
    }
    const letterStep=spacingControl('tracking','자간',-3,10,.1)
    const paraStep=spacingControl('paragraph','문단 간격',0,120,1)

    const sample=node('div','bj52-sample bj60-preview')
    const q1=node('span'),line=node('em','','창밖을 봤다.'),plain=node('span','','밤이었다.')
    const first=node('div','bj63-first')
    first.append(plain,doc.createTextNode(' '),q1)
    sample.append(first,line)
    const width=numeric('외부 이미지 너비','bj62-width')
    const units=dropdown('이미지 너비 단위',[['%','%'],['px','px']])
    width.maxLength=4
    const sizeRow=node('div','bj60-row bj62-photoRow')
    const widthSet=node('div','bj62-widthSet'),pair=node('div','bj62-measure')
    const native=button('원래 설정',()=>change(look60.photo?{photo:0}:{photo:100,unit:'%'}),'bj60-text')
    pair.append(width,units.wrap);widthSet.append(native,pair)
    sizeRow.append(node('label','','외부 이미지'),widthSet)
    width.id='bj62-photo';sizeRow.firstChild.htmlFor=width.id
    const bound=()=>units.select.value==='px'?8192:500
    width.oninput=()=>{
      if(/^\d+$/.test(width.value)&&+width.value>0&&+width.value<=bound())change({photo:+width.value,unit:units.select.value})
    }
    width.onblur=()=>{
      const v=Number(width.value)
      if(width.value&&Number.isInteger(v)&&v>=0)change({photo:Math.min(bound(),v)})
      width.value=look60.photo?String(look60.photo):''
    }
    units.select.onchange=()=>{
      const unit=units.select.value
      const w=q(chat60)?.clientWidth||Math.max(1,window.innerWidth-32)
      const prev=look60.photo||100
      change({unit,photo:Math.min(bound(),Math.max(1,Math.round(unit==='px'?w*prev/100:prev*100/w)))})
    }
    const foot=node('div','bj60-row bj60-end')
    const hint=node('small','','이 방에만 적용')
    const apply=button('모든 채팅방에 적용',applyAll,'bj60-text bj60-all')
    const undo=button('실행 취소',undoAll,'bj60-text')
    undo.hidden=true
    hint.setAttribute('role','status')
    foot.append(hint,apply,undo)
    box.append(header,row,spacing,editor.container,sizeRow,sample,foot)
    scroller.append(box)
    let previous=null
    function baseSize(){
      const el=q(chat60+' :is([data-message-prose],[class*=prose])')||q(chat60)
      return Math.round(el&&parseFloat(getComputedStyle(el).fontSize))||16
    }
    function render(external=false){
      const {font,px,ink,italics}=look60
      if(isFamily60(font)&&!Array.from(face.select.options).some(o=>o.value===font))face.select.append(option(font.slice(5),font))
      face.select.value=font
      face.select.style.fontFamily=family60(font)
      const n=px||baseSize()
      if(doc.activeElement!==number)number.value=String(n)
      smaller.disabled=n<=1;larger.disabled=n>=96
      toggle.checked=italics
      if(doc.activeElement!==width)width.value=look60.photo?String(look60.photo):''
      width.placeholder='자동';units.select.value=look60.unit
      width.title=look60.unit==='px'?'1~8192px':'1~500%'
      setText(native,look60.photo?'원래 설정':'가운데 맞춤')
      editor.render(external)
      letterStep.render();paraStep.render()
      sample.style.letterSpacing=look60.tracking==null?'':look60.tracking+'px'
      first.style.marginBottom=look60.paragraph==null?'.5em':look60.paragraph+'px'
      sample.style.fontFamily=family60(font);sample.style.fontSize=n+'px'
      plain.style.color=color62('ink',true)
      line.style.fontStyle=italics?'italic':'normal'
      line.style.color=color62('narration',true)
      q1.style.color=color62('dialogue',true)
      setText(q1,look60.opener+'달이 떴어.'+look60.closer)
      if(external){previous=null;apply.hidden=false;undo.hidden=true;setText(hint,'설정을 불러왔어요.')}
    }
    function change(patch){
      if(!here())return
      look60=normalize60({...look60,...patch})
      paint60();previous=null;apply.hidden=false;undo.hidden=true
      setText(hint,store60(id)?'이 방에만 적용':'기기에 저장하지 못했어요.')
      render()
    }
    function resize(by){change({px:Math.min(96,Math.max(1,(look60.px||baseSize())+by))})}
    function applyAll(){
      if(!here())return
      try{
        const before=localStorage.getItem(default60)
        const revision=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
        localStorage.setItem(default60,JSON.stringify({...look60,revision}))
        previous={before,revision};generation60=revision
        setText(hint,'이 기기의 모든 방에 적용했어요.')
        apply.hidden=true;undo.hidden=false
      }catch{setText(hint,'기기에 저장하지 못했어요.')}
    }
    function undoAll(){
      if(!here()||!previous)return
      try{
        if(read60(default60)?.revision!==previous.revision){load60(id);render(true);return}
        if(previous.before==null)localStorage.removeItem(default60)
        else localStorage.setItem(default60,previous.before)
        load60(id);render(true);setText(hint,'전체 적용을 취소했어요.')
      }catch{setText(hint,'저장 상태를 확인해 주세요.')}
    }
    face.select.onchange=()=>change({font:face.select.value})
    toggle.onchange=()=>change({italics:toggle.checked})
    const master=read60(default60)
    if(generation60&&JSON.stringify(look60)===JSON.stringify(normalize60(master)))setText(hint,'모든 방과 동일')
    updatePanel60=render
    render()
  }

  const hidden56=[
    ['me-name','페르소나 이름'],['me-photo','내 프사'],
    ['char-name','캐릭터 이름'],['char-photo','캐릭터 프사'],
    ['count','응답 개수 표식'],['single','1/1만 숨김']
  ]
  const prefKey56=id=>'byeolji.room-hidden.'+id
  let hide56={}
  function reflect56(){
    for(const [key] of hidden56)attr('bj56-'+key,hide56[key]===true)
  }
  function loadHidden56(id){
    hide56=id?{single:true,'dem-tray':true,'dem-warning':true}:{}
    if(id)try{
      const stored=JSON.parse(localStorage.getItem(prefKey56(id)))
      for(const key of [...hidden56.map(x=>x[0]),'dem-tray','dem-warning'])if(typeof stored?.[key]==='boolean')hide56[key]=stored[key]
    }catch{}
    reflect56()
  }
  function panelEnd56(scroller,id,here){
    const label=node('div','bj52-label','숨김 설정'),switches=node('div','bj56-switches')
    switches.setAttribute('role','group');switches.setAttribute('aria-label','숨김 설정')
    const inputs={}
    const sync=()=>{
      inputs.single.disabled=!!hide56.count
      inputs.single.checked=!!hide56.count||!!hide56.single
    }
    for(const [key,text] of hidden56){
      const wrap=node('label'),sw=node('input')
      sw.type='checkbox';sw.setAttribute('role','switch');sw.name='bj56-'+key;sw.checked=!!hide56[key]
      sw.addEventListener('change',()=>{
        if(!here())return
        hide56[key]=sw.checked;reflect56();sync()
        try{localStorage.setItem(prefKey56(id),JSON.stringify(hide56))}
        catch{notifyRoom('기기 저장이 막혀 있어 이 화면에서만 적용돼요.')}
      })
      inputs[key]=sw
      wrap.append(node('span','',text),sw);switches.append(wrap)
    }
    sync()
    const preset=button('',()=>{
      if(!here())return
      closeSide(false);openRoomPresets()
    },'bj56-preset')
    preset.append(icon('loom'),node('span','','프리셋 설정'),icon('bj53Down'))
    scroller.append(label,switches,preset)
  }

  // Each live counter is observed independently. Streaming prose never triggers
  // a scan of the conversation, and detached rows need no global references.
  const counterWatch56=new WeakMap()
  function trackSwipe56(card){
    const control=q(':scope > [class*=bubble] > [data-component=SwipeControls]',card)
    if(!control||counterWatch56.has(control))return
    const mark=()=>{
      const count=q(':scope > span',control)?.textContent||''
      control.toggleAttribute('bj56-one',/^\s*1\s*\/\s*1\s*$/.test(count))
    }
    mark()
    const watch=new MutationObserver(mark)
    watch.observe(control,{subtree:true,childList:true,characterData:true})
    counterWatch56.set(control,watch)
  }
  function clearCounters56(){
    for(const el of all('[data-component=SwipeControls]')){
      counterWatch56.get(el)?.disconnect();counterWatch56.delete(el)
      el.removeAttribute('bj56-one')
    }
  }

  function restoreSize(id){
    loadHidden56(id)
    start60(id)
  }
  function measureRails(){
    measureFrame=0
    if(!alive||!roomKey||rails.hidden)return
    const ref=q('[data-component=MessageList]')
    const base=ref?.getBoundingClientRect().top||0
    const bottom=observedArea?.getBoundingClientRect().top
    const height=window.visualViewport?.height||window.innerHeight
    const midpoint=(Math.max(base,0)+Math.min(height,bottom>0?bottom:height))*.5
    const zoom=leftKey.getBoundingClientRect().height/(leftKey.offsetHeight||58)||1
    rails.style.setProperty('--r-mid',Math.max(42,Math.round(midpoint/zoom))+'px')
  }
  function placeRails(){if(alive&&!measureFrame)measureFrame=requestAnimationFrame(measureRails)}
  const sizeWatch=typeof ResizeObserver==='function'?new ResizeObserver(placeRails):null
  window.visualViewport?.addEventListener('resize',placeRails)
  window.addEventListener('resize',placeRails)
  function updateRails(view,area,busy){
    const visible=!busy&&!sideKey&&!q('[data-select-mode=true]',view)&&!q('[data-component=MessageSelectBar]',view)
    const changed=rails.hidden===visible
    if(changed)rails.hidden=!visible
    if(area!==observedArea){
      sizeWatch?.disconnect();observedArea=area
      if(area)sizeWatch?.observe(area)
      placeRails()
    }else if(changed)placeRails()
    const empty=q('[data-spindle-mount=chat_empty_state]',view)
    const showMoon=visible&&!!empty&&!empty.children.length&&!q('[data-message-id]',view)&&!Number(safeRead('chat.messageCount'))
    if(moon.hasAttribute('hidden')===showMoon)moon.toggleAttribute('hidden',!showMoon)
    if(shelfActive&&(!isOpen()||!shelfActive.isConnected)){shelfActive.removeAttribute('bj52-shelf');shelfActive=null}
  }
  function endRoomUI(){
    resetPaper67()
    if(q('.bj63-bill,.bj63-stop',dialogNode))closeSheet()
    stop60();endQuick56(true);loadHidden56('')
    closeSide(false)
    clearTimeout(shelfTimer);clearTimeout(noteTimer)
    if(shelfActive){shelfActive.removeAttribute('bj52-shelf');shelfActive=null}
    sizeWatch?.disconnect();observedArea=null;rails.hidden=true;notice.hidden=true
    applySize(0)
  }
  function disposeRoomUI(){
    clearCounters56()
    endRoomUI()
    if(measureFrame)cancelAnimationFrame(measureFrame)
    window.removeEventListener('resize',placeRails)
    window.visualViewport?.removeEventListener('resize',placeRails)
    doc.removeEventListener('keydown',sideKeyDown,true)
    rails.remove();shade.remove();notice.remove()
  }
  function readShelf(){
    if(!canRead()||sideKey)return
    peekOff()
    const tabs=entries().filter(t=>/lumi[ _-]*books|루미북스/i.test(t.id+' '+t.label))
    const tab=tabs.find(t=>/lumi_books_ko|한국어/i.test(t.id+' '+t.label))||tabs[0]
    if(!tab){notifyRoom('루미북스가 꺼져 있거나 설치되지 않았어요.');return}
    clearTimeout(shelfTimer)
    const path=roomKey
    let step=0,tries=0,opened=false,bound=null
    const wait=()=>{
      if(!alive||path!==roomKey||path!==location.pathname||hash())return
      const drawerOpen=isOpen()
      if(opened&&!drawerOpen)return
      if(drawerOpen)opened=true
      if(++tries>55){if(step<2)notifyRoom('루미북스에서 책 → 책장을 눌러 주세요.');return}
      const again=()=>{shelfTimer=window.setTimeout(wait,80)}
      if(!drawerOpen)return again()
      const holder=q('[class*=wrapperOpen] > '+drawer)
      const shelf=holder&&q('.lmb-root',holder)
      if(bound&&bound!==shelf)return
      if(!shelf)return again()
      bound=shelf
      const actions=all('.lmb-tabstrip > button.lmb-tab',shelf)
      const books=actions.find(b=>/^(책|책장|도서|요약|books|library|shelf)$/i.test((q('.lmb-tab-label',b)||b).textContent.trim()))
      if(!books)return again()
      if(!step){step=1;if(!books.classList.contains('active'))books.click();return again()}
      if(!books.classList.contains('active'))return
      const subtabs=all('.lmb-tab-content .lmb-subtabs button.lmb-subtab',shelf)
      const readable=subtabs.find(b=>/^(책장|서가|서재|shelf|the shelf)$/i.test(b.textContent.trim()))
      if(step===1&&readable&&!readable.classList.contains('active')){step=2;readable.click();return again()}
      if(readable&&!readable.classList.contains('active'))return
      if(!readable&&!q('.lmb-entry-list,.lmb-empty',shelf))return again()
      step=2
      shelf.setAttribute('bj52-shelf','');shelfActive=shelf
      const content=q('.lmb-tab-content',shelf)||shelf
      const existing=q('.lmb-entry.expanded .lmb-entry-preview',content)
      if(existing){existing.closest('.lmb-entry')?.querySelector('.lmb-entry-row')?.scrollIntoView({block:'nearest',inline:'nearest'});return}
      const entries=all('.lmb-entry',content).filter(el=>!q('.lmb-entry-tag.ghost',el))
      const entry=entries.filter(el=>el.matches('.chapter:not(.superseded)')).pop()||
        entries.filter(el=>!el.matches('.superseded')).pop()||entries[entries.length-1]
      if(!entry){if(q('.lmb-empty',content))return;return again()}
      const row=q('button.lmb-entry-row',entry)
      if(row&&!entry.matches('.expanded'))row.click()
      shelfTimer=window.setTimeout(()=>{
        if(alive&&path===roomKey&&shelf.isConnected&&shelf.hasAttribute('bj52-shelf')){
          const expanded=q('.lmb-entry.expanded .lmb-entry-row',shelf)
          expanded?.scrollIntoView({block:'nearest',inline:'nearest'})
        }
      },90)
    }
    tab.b.click();schedule();shelfTimer=window.setTimeout(wait,40)
  }

  // Only the active side can render async results. Never keep drafts or chats in storage.
  function closeSide(restore=true){
    if(!sideKey)return
    updatePanel60=null
    const key=sideKey==='left'?leftKey:rightKey
    sideEpoch++;sideKey='';clearTimeout(findTimer)
    shade.hidden=true;shade.replaceChildren()
    key.setAttribute('aria-expanded','false')
    if(restore&&alive&&roomKey){rails.hidden=false;key.focus({preventScroll:true})}
    schedule()
  }
  function sideKeyDown(e){
    if(expanded58)return
    if(!sideKey)return
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeSide();return}
    if(e.key!=='Tab')return
    const targets=all('button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,.bj62-sv',shade).filter(b=>b.getClientRects().length)
    const one=targets[0],last=targets[targets.length-1]
    if(!one)return
    if(e.shiftKey&&(doc.activeElement===one||!shade.contains(doc.activeElement))){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&doc.activeElement===last){e.preventDefault();one.focus()}
  }
  doc.addEventListener('keydown',sideKeyDown,true)
  shade.addEventListener('click',e=>{if(e.target===shade)closeSide()})
  function openSide(side){
    if(sideKey||!canRead()||!currentId())return
    peekOff()
    const id=currentId(),turn=++sideEpoch
    sideKey=side;shade.dataset.side=side
    const panel=node('section','bj52-panel'),heading=node('div','bj52-title')
    panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true')
    panel.setAttribute('aria-labelledby','bj52-title')
    const title=node('h2','',side==='left'?'채팅 목록':'대화방 정보')
    title.id='bj52-title'
    const close=iconKey('bj52Close','닫기',()=>closeSide(),'bj52-x')
    const trigger=side==='left'?leftKey:rightKey
    trigger.setAttribute('aria-expanded','true')
    heading.append(title)
    if(side==='right')heading.append(node('span','bj61-version','5.21.2'))
    heading.append(close);panel.append(heading)
    shade.replaceChildren(panel);shade.hidden=false;rails.hidden=true
    if(side==='left')fillChats(panel,id,turn)
    else fillInfo(panel,id,turn)
    close.focus({preventScroll:true});schedule()
  }
  function itemLabel(title,subtitle,initial){
    const letter=Array.from((initial||title||'·').trim())[0]||'·'
    const mark=node('span','bj52-avatar',letter)
    mark.setAttribute('aria-hidden','true')
    const wrap=node('span','bj52-copy')
    wrap.append(node('strong','',title),node('small','',subtitle))
    return [mark,wrap]
  }
  function fillChats(panel,id,turn){
    const find=node('label','bj52-search'),field=node('input')
    field.type='search';field.placeholder='방 이름 또는 캐릭터 검색';field.setAttribute('aria-label',field.placeholder)
    field.autocomplete='off'
    find.append(icon('search'),field)
    const scroller=node('div','bj52-scroll'),list=node('div'),status=node('p','bj52-notice')
    status.setAttribute('role','status')
    const more=button('더 보기',()=>read(false),'bj52-ref')
    more.hidden=true
    scroller.append(list,status,more);panel.append(find,scroller)
    let version=0,offset=0,seen=new Set(),waiting=false
    const read=async reset=>{
      if(waiting&&!reset)return
      if(reset){offset=0;seen.clear();list.replaceChildren();scroller.scrollTop=0}
      const requestId=++version,search=field.value.trim(),limit=50
      const valid=()=>stillHere(id,turn)&&version===requestId
      waiting=true;more.hidden=true;status.textContent='대화방을 불러오는 중…'
      try{
        const result=await ctx.chats.listRecent({limit,offset,sort:'recent',direction:'desc',...(search?{search}:{})})
        if(!valid())return
        const batch=result?.data
        if(!Array.isArray(batch))throw Error('No list')
        offset+=batch.length
        for(const row of batch){
          if(!validId(row.id)||seen.has(row.id)||row.is_group)continue
          seen.add(row.id)
          const current=row.id===id,who=row.character_name||'',title=roomTitle56(row)
          const sub=[who!==title?who:'',current?'현재 대화방':formatCount(row.message_count)].filter(Boolean).join(' · ')
          const item=button('',()=>{
            if(!stillHere(id,turn))return
            closeSide(current)
            if(!current)route('/chat/:chatId',{chatId:row.id})
          },'bj52-chat')
          item.append(...itemLabel(title,sub,who))
          if(current){item.setAttribute('aria-current','true');item.append(icon('bj52Check'))}
          list.append(item)
        }
        more.hidden=batch.length===0||!(Number.isFinite(result.total)?offset<result.total:batch.length>=limit)
        more.textContent='더 보기'
        status.textContent=seen.size?'':search?'일치하는 대화방이 없어요.':'표시할 대화방이 없어요.'
      }catch{
        if(valid()){status.textContent='대화방을 불러오지 못했어요.';more.textContent='다시 시도';more.hidden=false}
      }finally{if(valid())waiting=false}
    }
    field.addEventListener('input',()=>{
      clearTimeout(findTimer);version++;more.hidden=true
      findTimer=window.setTimeout(()=>{if(stillHere(id,turn))read(true)},180)
    })
    read(true)
  }
  async function roomInfo(id){
    const active=originChat()
    const cid=active.chatId===id?active.characterId:null
    const findByCharacter=async()=>{
      if(!cid)return null
      const [summaries,character]=await Promise.allSettled([ctx.chats.listForCharacter(cid),ctx.characters?.get?.(cid)])
      const meta=Array.isArray(summaries.value)&&summaries.value.find(x=>x.id===id)
      return meta?{...meta,character_name:character.value?.name||''}:null
    }
    if(cid){
      try{const match=await findByCharacter();if(match?.character_name)return match
        if(match)return (await ctx.chats.listRecent({limit:80,sort:'recent',direction:'desc'}).catch(()=>null))?.data?.find(x=>x.id===id)||match
      }catch{}
    }
    const rows=await ctx.chats.listRecent({limit:120,sort:'recent',direction:'desc'})
    const row=rows?.data?.find(x=>x.id===id)
    if(row)return row
    throw Error('Chat not found')
  }
  function fillInfo(panel,id,turn){
    const here=()=>stillHere(id,turn)
    const scroller=node('div','bj52-scroll')
    const identity=node('div','bj52-identity')
    identity.append(...itemLabel('불러오는 중…','캐릭터','·'))
    const label=node('label','bj52-label','방 이름')
    const line=node('div','bj52-line'),input=node('input'),save=button('저장',rename,'bj52-primary')
    input.id='bj52-room-name';label.htmlFor=input.id
    input.autocomplete='off';input.placeholder='방 이름 입력';input.disabled=true;save.disabled=true
    const feedback=node('div','bj52-notice')
    feedback.setAttribute('role','status')
    const retry=button('다시 불러오기',read,'bj52-ref');retry.hidden=true
    const status=(t,error=false)=>{setText(feedback,t);feedback.toggleAttribute('data-error',error)}
    line.append(input,save)
    scroller.append(identity,label,line,feedback,retry)
    let initial='',saving=false
    const validate=()=>{save.disabled=saving||input.disabled||!input.value.trim()||input.value.trim()===initial}
    input.addEventListener('input',()=>{status('');validate()})
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!save.disabled)rename()}})
    async function read(){
      retry.hidden=true;status('')
      try{
        const row=await roomInfo(id)
        if(!here())return
        const character=row.character_name||'이름 미확인'
        identity.replaceChildren(...itemLabel(character,['캐릭터',formatCount(row.message_count)].filter(Boolean).join(' · '),character))
        input.value=initial=roomTitle56(row)
        input.disabled=false;validate()
      }catch{
        if(here()){identity.replaceChildren(...itemLabel('대화방 정보','정보를 확인할 수 없어요.','·'));retry.hidden=false;status('이 방을 불러오지 못했어요. 잠시 후 다시 시도하세요.',true)}
      }
    }
    async function rename(){
      if(save.disabled||!here()||saving)return
      const name=input.value.trim()
      if(!name||name===initial)return
      saving=true;input.disabled=true;validate()
      input.blur()
      status('저장 중…')
      try{
        const context=originChat()
        if(context.chatId&&context.chatId!==id)throw Error('ROOM_CHANGED')
        const updated=await ctx.chats.update(id,{name})
        if(updated?.id===id&&updated.name===name)renamed54.set(id,{name,at:millis54(updated.updated_at)||Date.now()})
        if(!here())return
        if(!updated||updated.id!==id||updated.name!==name)throw Error('NO_CONFIRMATION')
        input.value=initial=updated.name
        status('방 이름을 저장했어요.')
      }catch(e){
        if(!here())return
        const msg=String(e?.message||e)
        status(/PERMISSION|denied|forbidden|권한/i.test(msg)?'확장 기능에서 별지 내비게이션의 채팅(chats) 권한을 허용하고 다시 저장하세요.':msg==='ROOM_CHANGED'?'방이 바뀌었어요. 다시 열어 주세요.':'저장을 확인하지 못했어요. 방 이름을 다시 확인해 주세요.',true)
      }finally{saving=false;if(here()){input.disabled=false;validate()}}
    }
    panel.append(scroller)
    try{readingPanel60(scroller,id,here)}catch{scroller.append(node('div','bj61-note','본문 설정을 표시하지 못했어요.'))}
    try{cachePanel61(scroller,id,here)}catch{scroller.append(node('div','bj61-note','캐시 기록을 표시하지 못했어요.'))}
    panelEnd56(scroller,id,here)
    read()
  }

  const cap=node('div','bj5-cap'),caption=node('strong')
  const swap=button('전환',()=>{getButton('persona')?.click();schedule()})
  const manage=button('편집',openPersonas)
  const dismiss=button('닫기',closePopup)
  cap.append(caption,swap,manage,dismiss)
  const personaEntry=()=>entries().find(x=>x.id==='personas'||x.id==='persona'||/^페르소나$/.test(x.label))
  const stateId=()=>{const id=safeRead('persona.activeId');return typeof id==='string'?id:''}
  function openPersonas(){
    const item=personaEntry()
    if(!item)return
    const edit=!!getButton('addons'),fromRoom=roomKey
    closePopup()
    item.b.click()
    schedule()
    clearTimeout(editorTimer)
    if(!edit)return
    let count=0
    const findActive=()=>{
      if(!alive||!roomKey||roomKey!==fromRoom||++count>14)return
      const parent=q('[class*=wrapperOpen] > '+drawer)
      const row=parent&&q('[role=button][aria-pressed]:is([class*=rowActive],[class*=cardActive]):has([class*=badgeActive])',parent)
      if(!row){editorTimer=window.setTimeout(findActive,60);return}
      if(row.querySelector('input[type=checkbox],[role=checkbox],[class*=batch]'))return
      const name=q('span[class*=name]',row)?.textContent.trim()
      if(name&&(!selectedName||selectedName===name)){selectedName=name;selectedId=stateId()}
      if(row.getAttribute('aria-pressed')==='false'&&(!name||!selectedName||name===selectedName))row.click()
    }
    editorTimer=window.setTimeout(findActive,60)
  }
  function endFloat(){
    const el=popup
    if(!el)return
    popup=null;popupId=''
    cap.remove()
    if(el.hasAttribute('bj5-top-layer')){
      try{el.hidePopover()}catch{}
      el.removeAttribute('popover')
      el.removeAttribute('bj5-top-layer')
    }
    el.removeAttribute('bj5-float')
    el.removeAttribute('aria-labelledby')
    el.removeAttribute('role')
  }
  function closePopup(){
    if(!popup)return
    const b=getButton(popupId)
    if(b?.matches('[class*=actionBtnActive]'))b.click()
    endFloat()
    schedule()
  }
  function updateFloat(slot){
    const activeButton=slot?.matches('[class*=popoverSlotOpen]')&&controls().find(b=>b.matches('[class*=actionBtnActive]')&&['addons','persona','connections'].includes(actionName(b)))
    const id=activeButton?actionName(activeButton):''
    if(popup&&(!id||slot!==popup))endFloat()
    if(!id)return
    const change=popupId!==id||popup!==slot
    if(change)peekOff()
    popupId=id
    if(!popup){
      popup=slot
      slot.setAttribute('bj5-float','')
      caption.id='bj5-caption'
      slot.setAttribute('role','dialog')
      slot.setAttribute('aria-labelledby',caption.id)
      slot.prepend(cap)
      if(typeof slot.showPopover==='function'&&!slot.hasAttribute('popover')){
        try{slot.setAttribute('popover','manual');slot.showPopover();slot.setAttribute('bj5-top-layer','')}
        catch{slot.removeAttribute('popover')}
      }
    }
    if(id==='persona'){
      const activeName=q('button[class*=popRowBtnActive] [class*=personaNameGroup] > span:first-child',slot)?.textContent.trim()
      if(activeName){selectedName=activeName;selectedId=stateId()}
    }
    setText(caption,id==='addons'?(selectedName||'현재 페르소나'):id==='persona'?'페르소나 선택':'모델 전환')
    swap.hidden=id!=='addons'||!getButton('persona')
    manage.hidden=id==='connections'||!personaEntry()
    setText(manage,id==='addons'?'편집':'관리')
    if(change&&root.hasAttribute('bj-mobile')&&slot.contains(doc.activeElement))doc.activeElement?.blur()
  }
  const watchReader=new MutationObserver(schedule)
  function bindWatch(slot,actions,tab){
    if(watchNode===slot&&watchBar===actions&&watchTab===tab)return
    watchReader.disconnect()
    watchNode=slot;watchBar=actions;watchTab=tab
    if(slot)watchReader.observe(slot,{attributes:true,attributeFilter:['class']})
    if(actions)watchReader.observe(actions,{subtree:true,attributes:true,attributeFilter:['class','title','disabled']})
    if(tab){
      watchReader.observe(tab,{attributes:true,attributeFilter:['aria-expanded','class']})
      if(tab.parentElement)watchReader.observe(tab.parentElement,{attributes:true,attributeFilter:['class']})
    }
  }
  // 5.9. The two stars belong to the live message draft. Prefer a native edit
  // so undo, autocomplete and the app's own React change handler all see it.
  paths.j59stars='M12 4v16M5.07 8l13.86 8M5.07 16l13.86-8'
  // Let the textarea measure its wrapped lines. A measured fallback covers older WebViews.
  paths.bj63Arrow='M4 20 20 4M5 4h15v15'
  const growPref63='byeolji.composer.grow'
  let grow63=false,field63=null,host63=null,frame63=0,width63=0
  try{grow63=localStorage.getItem(growPref63)==='1'}catch{}
  const nativeGrow63=globalThis.CSS?.supports?.('field-sizing','content')===true
  const growButton63=iconKey('bj63Arrow','내용에 맞춰 입력창 높이 조절',toggleGrow63,'bj63-grow')
  growButton63.addEventListener('pointerdown',e=>{if(e.button===0)e.preventDefault()})
  growButton63.addEventListener('mousedown',e=>e.preventDefault())
  const measure63=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
    const w=entries[0]?.contentRect.width
    if(w!==width63){width63=w;queueGrow63()}
  }):null
  function toggleGrow63(e){
    e.preventDefault();e.stopPropagation()
    grow63=!grow63
    try{localStorage.setItem(growPref63,grow63?'1':'0')}catch{}
    renderGrow63()
  }
  function queueGrow63(){
    if(frame63||!field63)return
    frame63=requestAnimationFrame(()=>{
      frame63=0
      if(!field63?.isConnected||!host63)return
      const ta=field63
      if(grow63&&!nativeGrow63){
        const old=ta.scrollTop
        const bottom=ta.scrollHeight-ta.scrollTop-ta.clientHeight<3
        host63.style.setProperty('--bj63-grow','var(--b5-h)')
        host63.style.setProperty('--bj63-grow',Math.ceil(ta.scrollHeight)+'px')
        ta.scrollTop=bottom?ta.scrollHeight:old
      }
      const mirror=q('[class*=textareaMirror]',host63)
      if(mirror&&mirror.scrollTop!==ta.scrollTop)mirror.scrollTop=ta.scrollTop
      placeRails()
    })
  }
  function renderGrow63(){
    if(!host63)return
    growButton63.setAttribute('aria-pressed',String(grow63))
    growButton63.title=grow63?'입력창 높이 고정':'내용에 맞춰 입력창 늘리기'
    host63.toggleAttribute('bj63-expand',grow63)
    host63.style.removeProperty('--bj63-grow')
    queueGrow63()
  }
  // A touch send can finish on pointerup without a click. Lumiverse keeps the
  // submitted draft until it has been saved, and schedules its own focus in rAF.
  let releaseKeyboard66=null
  function watchSend66(e){
    const ta=field63,row=host63
    if(!ta||!row||!alive||hash()||location.pathname!==roomKey)return
    if(e.pointerType!=='touch'&&!navigator.userAgentData?.mobile&&!window.matchMedia('(pointer: coarse)').matches)return
    const send='[class*=sendBtnShell] > button'
    if(e.type==='keydown'){
      if(e.target!==ta||e.key!=='Enter'||e.repeat||e.isComposing||composing59===ta||
        (e.shiftKey&&!e.metaKey&&!e.ctrlKey))return
    }else{
      if(e.type==='pointerup'&&(e.pointerType!=='touch'||e.isPrimary===false))return
      if(e.button!==0||!e.target?.closest?.(send))return
    }
    const btn=q(send,row)
    if(!btn||btn.disabled||btn.matches('[class*=sendBtnStop],[aria-busy=true]')||releaseKeyboard66)return
    const path=roomKey,hadText=!!ta.value.trim()
    let frame=0,saving=false,ready=false
    const changes=new MutationObserver(scheduleCheck)
    const timer=window.setTimeout(cancel,hadText?60000:4000)
    function cancel(){
      if(releaseKeyboard66!==cancel)return
      releaseKeyboard66=null
      clearTimeout(timer)
      changes.disconnect()
      if(frame)cancelAnimationFrame(frame)
      doc.removeEventListener('pointerdown',cancel,true)
      ta.removeEventListener('beforeinput',cancel,true)
      ta.removeEventListener('input',cancel,true)
      ta.removeEventListener('compositionstart',cancel,true)
    }
    function scheduleCheck(){
      if(!frame&&releaseKeyboard66===cancel)frame=requestAnimationFrame(check)
    }
    function check(){
      frame=0
      if(!alive||!ta.isConnected||field63!==ta||location.pathname!==path||roomKey!==path||hash())return cancel()
      const control=q(send,row)
      if(control?.getAttribute('aria-busy')==='true'){saving=true;return}
      // A retained draft means the save failed or another draft is being edited.
      // For an empty send, wait for the native generation control to appear.
      if(ta.value.trim()||(!hadText&&!control?.matches('[class*=sendBtnStop]'))){
        if(saving||ready)cancel()
        return
      }
      if(!ready){ready=true;scheduleCheck();return}
      cancel()
      if(doc.activeElement===ta&&composing59!==ta)ta.blur()
      queueGrow63()
    }
    releaseKeyboard66=cancel
    doc.addEventListener('pointerdown',cancel,true)
    ta.addEventListener('beforeinput',cancel,true)
    ta.addEventListener('input',cancel,true)
    ta.addEventListener('compositionstart',cancel,true)
    changes.observe(row,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-busy','disabled','class','value']})
    scheduleCheck()
  }
  const sendEvents66=['pointerup','click','keydown']
  function disconnect63(){
    releaseKeyboard66?.()
    for(const type of sendEvents66)host63?.removeEventListener(type,watchSend66,true)
    if(frame63)cancelAnimationFrame(frame63)
    frame63=0;width63=0
    measure63?.disconnect()
    field63?.removeEventListener('input',queueGrow63)
    host63?.removeAttribute('bj63-expand');host63?.style.removeProperty('--bj63-grow')
    growButton63.remove()
    field63=host63=null
  }
  function syncGrow63(row,ta){
    if(!ta){if(host63)disconnect63();return}
    if(field63===ta&&host63===row&&growButton63.parentElement===row){
      if(!nativeGrow63&&grow63)queueGrow63()
      return
    }
    disconnect63();host63=row;field63=ta
    for(const type of sendEvents66)row.addEventListener(type,watchSend66,true)
    row.insertBefore(growButton63,q(':scope > [class*=sendBtnShell]',row))
    ta.addEventListener('input',queueGrow63)
    if(!nativeGrow63)measure63?.observe(ta)
    renderGrow63()
  }
  paths.bj67Quotes='M8.6 7.8v6.5m6.8-6.5v6.5'
  const stars59=iconKey('j59stars','별표 사이에 입력',e=>wrapDraft67(e,'*'),'bj59-stars')
  const quote67=iconKey('bj67Quotes','큰따옴표 사이에 입력',e=>wrapDraft67(e,'"'),'bj67-quotes')
  // Compact story-only records. The host keeps the original fenced block.
  const kinds69=['단톡','일기','연락','커뮤니티','캐릭터폰']
  const strokes69={
    forum:'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 5h10m-10 4h10m-10 4h5',
    pencil:'m15 5 4 4m-16 12 5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16z',
    down:'m6 9 6 6 6-6',
    add:'M5 12h14M12 5v14',
    up:'M7 20H3V10h4m0 10h10q2 0 2-2l2-7q0-2-2-2h-5l1-4c0-3-3-4-4-1L7 10v10z',
    bubble:'M21 13q0 5-6 5H9l-5 3v-5q-2-2-2-5V9q0-6 7-6h5q7 0 7 6z',
    reply:'M5 4v8q0 3 3 3h12m-5-5 5 5-5 5',
    group:'M2 11a8 8 0 0 1 16 0 8 8 0 0 1-11 7l-4 2 1-5a8 8 0 0 1-2-4M20 9a7 7 0 0 1 1 9l1 4-4-2a7 7 0 0 1-5 0M7 11h.1m3 0h.1m3 0h.1',
    raw:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16',
    erased:'M3 3l18 18M9 5a12 12 0 0 1 13 7l-2 3M6 6l-4 6a12 12 0 0 0 15 6M9 9a4 4 0 0 0 6 6',
    note:'M6 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 0v18m3-12h6m-6 4h4',
    heart:'M12 20C9 18 2 13 2 8a5 5 0 0 1 10 0A5 5 0 0 1 22 8c0 5-7 10-10 12Z',
    lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
    wifi:'M2 8Q12 0 22 8M6 12q6-5 12 0m-9 4q3-3 6 0m-3 3h.1',
    rain:'M6 15a4 4 0 0 1 0-8 6 6 0 0 1 11.6 1 3.6 3.6 0 0 1 .4 7M9 14l-2 5m6-3-2 6m6-7-2 4',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2',
    cloud:'M6 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 1 1 0 8H6Z',
    phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm4 17h2',
    call:'M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4c-1 4-10 0-14-4C3 12 0 4 4 3Z',
    sms:'M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-6 4v-4a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3ZM7 9h10M7 13h6',
    dm:'m2 10 20-8-8 20-4-8-8-4Zm8 4L22 2'
  }
  const svg69=(tag,attrs)=>{
    const s=doc.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [k,v] of Object.entries(attrs))s.setAttribute(k,String(v))
    return s
  }
  function sym69(k){
    const s=svg69('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true})
    s.append(svg69('path',{d:strokes69[k]}))
    return s
  }
  function night69(){
    const s=svg69('svg',{class:'night',viewBox:'0 0 340 430',preserveAspectRatio:'xMidYMin slice','aria-hidden':true})
    for(let j=1;j<54;j++)s.append(svg69('circle',{cx:j*113.13%340,cy:18+j*j*73%170,r:j%6?.62:1.06,fill:'#fff',opacity:.28+(j%5)/8}))
    s.append(svg69('circle',{cx:275,cy:90,r:27,fill:'#ffe1b5',opacity:'.08'}),svg69('path',{d:'M277 72a18 18 0 1 0 15 29c-18 4-28-12-15-29',fill:'#ffebc5'}))
    for(const [d,fill] of [['M0 228L66 189 96 205 154 151 212 206 250 182 340 217V430H0Z','#72709a'],['M0 189L80 234 132 212 212 245 306 182 340 167V430H0Z','#414c78'],['M0 222L73 250 194 276 340 211V430H0Z','#27355e']])s.append(svg69('path',{d,fill}))
    for(let j=0;j<18;j++){
      const y=244+Math.round(35*Math.sin(j*.6))
      s.append(svg69('rect',{x:j*20,y,width:21,height:240,fill:j%2?'#1e2b4b':'#162542'}))
      for(let k=0;k<8;k++)if((j+3*k)%5<3)s.append(svg69('rect',{x:j*20+4+k%2*8,y:y+8+10*k,width:4,height:6,fill:'#ffc891',opacity:.58}))
    }
    return s
  }
  const sheet69=":host{display:block;max-width:100%;min-width:0;margin:10px auto 13px;max-width:418px;isolation:isolate;color-scheme:inherit}\n*{box-sizing:border-box}\narticle{--blue:var(--by4-accent,#316bb8);--ink:var(--by4-ink,#273649);--muted:var(--by4-soft,#57677c);--paper:var(--by4-paper,#fff);--sky:var(--by4-hero,#e2edff);--hair:var(--by4-edge,#dbe4ee);background:var(--paper);border:1px solid var(--hair);border-radius:21px;color:var(--ink);font:400 14px/1.52 var(--by4-f,system-ui,sans-serif);letter-spacing:-.018em;text-align:left;word-break:keep-all;overflow-wrap:anywhere;white-space:normal;overflow:hidden;box-shadow:0 3px 14px #1a2d4610;-webkit-text-size-adjust:100%}\nbutton{font:inherit;color:inherit;letter-spacing:inherit;appearance:none;background:none;padding:0;border:0;cursor:pointer;touch-action:manipulation;text-align:inherit;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible{outline:2px solid #598fea;outline-offset:-2px}button:active{opacity:.8}\nsvg{width:17px;height:17px;display:block;flex:none}\nb,strong{font-weight:700}p{margin:0}time{font:500 10.5px/1.4 var(--by4-f,system-ui);letter-spacing:0;white-space:nowrap;opacity:.86}\n.top{display:flex;align-items:center;gap:8px;padding:11px 12px 11px 16px;border-bottom:1px solid var(--hair)}\n.top strong{font-size:15px;line-height:1.4}.top>svg{color:var(--blue);width:20px;height:20px}.top em{font-style:normal;color:var(--muted);font-size:12px}\n.src{display:grid;place-items:center;width:31px;height:31px;margin-left:auto;flex:none;opacity:.72;border-radius:12px}.src[aria-pressed=true]{background:#8da0bc30;opacity:1}\n.thread{background:color-mix(in srgb,var(--sky) 54%,var(--paper));padding:14px 12px 17px}\n.day{display:flex;align-items:center;gap:11px;justify-content:center;color:var(--muted);font-size:11px;margin:0 3px 15px}\n.day::before,.day::after{content:\"\";height:1px;background:currentColor;opacity:.17;flex:1}\n.person{display:flex;align-items:flex-start;gap:9px;margin-top:13px}\n.face{display:grid;place-items:center;flex:none;border-radius:14px;width:34px;height:34px;font-size:15px;line-height:1;font-weight:700;margin-top:1px;color:#48517b;background:#c9d7ff;box-shadow:inset 0 0 0 1px #72849422}\n.t1{color:#805439;background:#ffdab7}.t2{color:#29645b;background:#b5e6d9}.t3{color:#7a4661;background:#f5cddf}.t4{color:#664784;background:#ddcefc}\n.stack{flex:1;min-width:0}.stack>b{display:block;font-size:12.5px;margin-bottom:4px}\n.pair{display:flex;gap:5px;align-items:end;margin-top:3px}.pair time{color:var(--muted);margin-bottom:1px}\n.bubble{padding:8px 11px;background:var(--paper);border-radius:4px 15px 15px 15px;box-shadow:0 1px 3px #172e4a0a;font-size:14.5px;line-height:1.54}\n.pair+.pair .bubble{border-top-left-radius:14px}\n.secret{display:flex;align-items:center;gap:6px;border:1px dashed color-mix(in srgb,var(--muted) 38%,transparent);border-radius:13px;font-size:12px;padding:8px 10px;color:var(--muted);min-height:36px}\n.secret svg{width:14px;height:14px}.secret[aria-expanded=true]{font-size:14px;color:var(--ink);background:var(--paper)}\n.diary{position:relative;background:#fcf8ed;color:#354b64;--ink:#354b64;border-radius:5px 18px 18px 5px;border-color:#b49c742b;box-shadow:0 3px 0 -1px #e8e2d5,0 6px 0 -2px #c5bcac,0 10px 18px #47381410;padding:23px 16px 23px 35px;margin:6px 2px 7px 0}\n:host-context([data-theme-mode=dark]) .diary{background:#2a3040;--ink:#e0e2e6;color:var(--ink);border-color:#494e5d;box-shadow:0 3px 0 -1px #4b5062,0 6px 0 -2px #393e4d,0 10px 18px #080f211c}\n.diary:before{content:'';position:absolute;top:0;bottom:0;width:1px;left:25px;background:#e5837e5e}\n.diary:after{content:'';position:absolute;left:3px;width:16px;inset-block:10px;background:radial-gradient(circle at center,#141a282c 0 3px,#ecdbbd80 3.4px,transparent 4.9px) 0 0/16px 26px}\n.tape{position:absolute;top:-3px;left:39%;height:16px;width:25%;background:repeating-linear-gradient(125deg,#9dbfaa8a 0 7px,#accaba91 7px 13px);transform:rotate(-3deg)}\n.entryhead{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);min-height:33px}\n.entryhead .weather{font-size:11px;font-weight:400;margin-left:auto;opacity:.85;display:flex;align-items:center;gap:4px}.diary .src{margin-left:0;margin-right:-5px}\n.entryhead b{letter-spacing:.02em}.hand{font-family:\"Byeolji Ink Notes\",\"Nanum Pen Script\",\"AppleMyungjo\",\"Noto Serif CJK KR\",serif;font-size:clamp(20px,calc(22.8px * var(--lumiverse-font-scale,1)),29px);letter-spacing:-.012em}\n.lines{--lh:1.42em;line-height:var(--lh);margin-top:12px; background:linear-gradient(transparent calc(100% - 1px),#738fac42 1px) 0 0 /100% var(--lh)}\n.lines p+p{margin-top:var(--lh)}\n.lines del{text-decoration-thickness:1.5px;opacity:.7}\n.signature{display:flex;justify-content:flex-end;gap:7px;align-items:center;margin:14px 5px 0;transform:rotate(-2deg);color:var(--ink)}\n.signature svg{width:22px;height:21px;color:#be7770}\n.lock{position:relative;isolation:isolate;color:#fff;border-radius:25px;border-color:#7f9ecd52;background:linear-gradient(#203350,#596799 37%,#be91a6 60%,#443f6f 86%,#1c2a48);padding:10px 12px 24px;min-height:343px}\n.night{position:absolute;left:0;top:0;height:min(100%,520px);width:100%;z-index:-1}\n.status{display:flex;align-items:center;justify-content:space-between;padding:0 5px;color:#f5f8ff;font-size:11px;letter-spacing:.05em}\n.lock .src{margin-left:0;opacity:1}.status span{display:flex;gap:5px;align-items:center}.status span svg{width:18px}\n.lockhead{text-align:center;display:flex;align-items:center;flex-direction:column;gap:1px;text-shadow:0 1px 13px #233c6761;margin:7px 0 27px;font-size:13px;letter-spacing:.015em}\n.lockhead svg{margin-bottom:6px;width:16px;height:16px}\n.lockhead strong{font:350 59px/1.08 system-ui,sans-serif;letter-spacing:-.064em}\n.alerts{font-size:13px;margin:0 5px 7px;display:flex;align-items:center;gap:6px;text-shadow:0 1px 5px #2b345788}\n.alerts small{font-size:11px;background:#ffffff35;border-radius:9px;min-width:17px;text-align:center}\n.push{width:100%;display:flex;align-items:center;gap:10px;border-radius:17px;color:#172841;background:#f6faffeb;margin-top:6px;box-shadow:0 1px 7px #1513280c;padding:11px 12px;text-align:left}\n:host-context([data-theme-mode=dark]) .push{background:#172338eb;color:#f0f5ff}\n.push .badge{position:relative;border-radius:12px;background:#299e77;color:white;width:34px;height:34px;display:grid;place-items:center;flex:none}.push .call{background:#d95d67}.push .dm{background:#8761c6}\n.push .badge:after{content:\"\";position:absolute;top:-2px;right:-2px;width:8px;height:8px;background:#357eee;border:1.7px solid #fff;border-radius:50%}\n.push.read .badge:after{display:none}.push .text{display:block;flex:1;min-width:0}\n.push header{display:flex;align-items:center;gap:6px;line-height:1.45}.push header b{font-size:13.5px}\n.push header span{font-size:10px;opacity:.75}.push time{margin-left:auto;font-size:11px;opacity:.72}\n.push .detail{display:block;line-height:1.46;font-size:13.5px;margin-top:1px}\n.push[aria-expanded=false] .detail{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n/* Keep the toggle reachable when the original text is shown. */\n:host([data-raw]) article{padding:0 12px;border-radius:14px;min-height:0;margin:0;box-shadow:none}\n:host([data-raw]) .chat .top{padding:5px 2px;border:0}\n:host([data-raw]) :is(.thread,.tape,.lines,.signature,.night,.alerts,.push,.lockhead),:host([data-raw]) .diary:after,:host([data-raw]) .diary:before{display:none}\n:host([data-raw]) .status,:host([data-raw]) .entryhead{min-height:42px}\n:host([data-raw]) .src{width:auto;padding:0 9px;white-space:nowrap;font-size:12px}\n.pair time,.push time{flex:none;max-width:35%;white-space:normal;overflow-wrap:anywhere}\n.lockhead strong{overflow-wrap:anywhere;max-width:100%}\n.board{--pale:color-mix(in srgb,var(--sky) 38%,var(--paper));--tone:var(--by4-deep,var(--blue));font-variant-numeric:tabular-nums}\n.board .top{min-height:52px;background:var(--pale);gap:8px;padding:8px 15px}\n.board .top strong{flex:1}\n.boardlogo{display:grid;place-items:center;background:var(--blue);color:var(--paper);border-radius:9px;width:27px;height:27px;flex:none}\n.boardlogo svg{width:16px;height:16px}\n.boarddate{font-size:11px;max-width:42%;color:var(--muted)}\n.board .src{margin-right:-6px}\n.post{padding:0 16px 12px}\n.post+.post{border-top:6px solid var(--pale)}\n.postkey{display:flex;align-items:center;gap:8px;padding:13px 0 4px;width:100%;min-height:44px;line-height:1.45}\n.postkey svg{margin-left:auto;color:var(--muted)}.postkey[aria-expanded=true] svg{transform:rotate(180deg)}\n.subject{font-size:16.5px;letter-spacing:-.03em}.nreplies{color:var(--blue);white-space:nowrap;font-weight:600;font-size:13px;margin-left:5px}\n.postkey[aria-expanded=false] .subject{font-size:14.5px}\n.writer{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--muted)}\n.writer b{color:var(--ink)}.writer time{letter-spacing:0;font-size:11px;opacity:.9}\n.owner,.best{font-weight:650;font-size:10px;line-height:1.45;padding:1px 5px;border-radius:5px;background:var(--sky);color:var(--tone)}\n.best{font:700 9px/1.55 system-ui;letter-spacing:.03em;color:#b14338;background:#fee5df}\n.posttext{padding:14px 0 16px;font-size:14.5px;line-height:1.64}\n.posttext p+p{margin-top:7px}\n.boardtools{display:flex;align-items:center;gap:6px;padding-bottom:3px}\n.boardtools button,.writer button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:35px;padding:5px 12px;font-size:12.5px;font-weight:550;background:var(--pale);color:var(--muted);border-radius:11px}\n.boardtools svg{width:15px;height:15px}\n.boardtools .commentbtn{color:var(--tone);background:var(--sky)}\n.boardtools .commentbtn[aria-expanded=false]{color:var(--muted);background:var(--pale)}\n.comments:not(:empty){margin:10px 0 0;border-top:1px solid var(--hair)}\n.comment{display:flex;align-items:flex-start;padding:8px 0 10px;gap:8px}\n.comment+.comment{border-top:1px solid var(--hair)}\n.comment:last-child{padding-bottom:3px}\n.comment.nested{background:var(--pale);margin:0 -16px;padding:8px 16px 11px 21px;border:0}\n.comment.nested>svg{color:var(--muted);margin-top:6px;width:15px}\n.commentarea{flex:1;min-width:0}\n.comment p{font-size:14px;line-height:1.55;padding-left:1px}\n.writer .dot{height:9px;width:9px;border-radius:50%;background:currentColor}\n.dot.t0{color:#7496e2}.dot.t1{color:#41af93}.dot.t2{color:#e49a54}.dot.t3{color:#b88bc4}.dot.t4{color:#d4778b}\n.writer button{margin-left:auto;font-size:11.5px;background:none;padding:2px 7px;min-height:32px;gap:4px}\n.writer button svg{width:13px;height:13px}\n.board .votebtn[aria-pressed=true]{background:var(--sky);color:var(--tone)}\n.board .votebtn[aria-pressed=true] svg{fill:currentColor}\n:host([data-raw]) .board .post{display:none}\n.pocket{background:linear-gradient(170deg,#192e4f,#5a6590 43%,#c795a3 68%,#1d304d 97%);color:white;padding:13px 16px 12px;border-radius:28px;position:relative;isolation:isolate;min-height:387px}\n.pocket .status{min-height:26px;font-size:12px;font-weight:600;padding:0 1px;letter-spacing:0}\n.pocket .status .ownername{display:block;max-width:72%;word-break:break-all}\n.pocket .status svg{width:17px}\n.pocket .night{min-height:100%;height:100%}\n.pocket:after{content:'';display:block;width:31%;height:4px;background:#ffffffe0;border-radius:4px;margin:14px auto 0}\n.phoneclock{text-align:center;margin-top:23px;text-shadow:0 1px 6px #12274d59;font-size:13px}\n.phoneclock strong{display:block;font:350 50px/1.17 system-ui,sans-serif;letter-spacing:-.05em}\n.appgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:52px;gap:14px 5px}\n.appicon{display:flex;flex-direction:column;align-items:center;gap:5px;text-shadow:0 1px 4px #0b142e;color:white;font-size:12px;white-space:nowrap}\n.apptile{display:grid;place-items:center;width:clamp(40px,12vw,51px);aspect-ratio:1;position:relative;border-radius:29%;box-shadow:inset 0 1px 2px #ffffff54,0 2px 5px #11244544}\n.apptile svg{width:53%;height:53%;stroke-width:1.75}\n.apptile small{position:absolute;top:-4px;right:-4px;font:650 10px/17px system-ui;min-width:17px;border-radius:9px;background:#ed5269;color:white;text-shadow:none;box-shadow:0 1px 3px #19224955}\n.phonehint{text-align:center;margin:17px 0 0;font-size:11px;color:#ecf1ff}\n.appwindow{margin-top:9px;background:var(--paper);color:var(--ink);border-radius:18px;overflow:hidden;min-height:300px}\n.apphead{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:5px;background:var(--sky);padding:4px 13px}\n.appback{display:flex;align-items:center;gap:5px;min-height:39px;color:var(--by4-deep,var(--blue));font-weight:600;font-size:13px}\n.apphead .amount{font-size:12px;text-align:right;color:var(--muted)}\n.logitem{margin:0 13px;padding:15px 0}.logitem+.logitem{border-top:1px solid var(--hair)}\n.loghead{display:flex;align-items:center;gap:7px;font-size:13px}.loghead time{margin-left:auto;color:var(--muted);white-space:normal;min-width:40px;text-align:right}\n.logitem p{margin:7px 0 0;font-size:14px;line-height:1.62;white-space:pre-wrap}\n.logitem.app0 p{border-radius:4px 14px 14px 14px;background:var(--sky);padding:9px 12px}\n.appglyph{flex:none}.caption{display:block;font-size:11px;color:var(--muted);margin:14px 0 -3px}\n.logitem.app3 p,.logitem.app6 p{font:400 21px/1.45 \"Byeolji Ink Notes\",serif}\n.trashpeek{border:1px dashed var(--hair);color:var(--muted);width:100%;padding:12px;border-radius:12px;margin-top:7px;font-size:13px}\n.phoneempty{text-align:center;font-size:13px;color:var(--muted);margin:58px 12px}\n:host([data-raw]) .phonecontent,:host([data-raw]) .pocket:after{display:none}\n.diary{--accent-ink:#ac615c}\n.diary[data-feeling=pink]{--accent-ink:#be506f;--ink:#644250}\n.diary[data-feeling=violet]{--accent-ink:#815398;--ink:#484269}\n.diary[data-feeling=red]{--accent-ink:#b74036;--ink:#643535}\n.diary[data-feeling=blue]{--accent-ink:#527ba0;--ink:#354c66}\n:host-context([data-theme-mode=dark]) .diary[data-feeling]{--ink:#e0e2ec;--accent-ink:#eab191}\n:host-context([data-theme-mode=dark]) .diary[data-feeling=pink]{--accent-ink:#ffacc8}\n:host-context([data-theme-mode=dark]) .diary[data-feeling=violet]{--accent-ink:#cfb2fb}\n:host-context([data-theme-mode=dark]) .diary[data-feeling=blue]{--accent-ink:#99c8f3}\n:host-context([data-theme-mode=dark]) .diary[data-feeling=red]{--accent-ink:#ff9a96}\n.diary[data-feeling] .lines{color:var(--ink)}.diary .signature svg{color:var(--accent-ink)}\n.diary .lines small{display:block;text-align:right;margin-right:6px;transform:rotate(-2deg);font-size:.92em;line-height:1.54;color:var(--accent-ink)}\n.diary .lines u{text-decoration:none;background:linear-gradient(transparent 69%,color-mix(in srgb,var(--accent-ink) 26%,transparent) 69% 91%,transparent 91%)}\n.diary .lines del{text-decoration-color:var(--accent-ink);text-decoration-thickness:2px;opacity:.72}\n.diary[data-feeling=red] .lines del,.diary[data-feeling=violet] .lines del{text-decoration-style:double}\n.diary .lines strong{color:var(--accent-ink);font-weight:400;-webkit-text-stroke:.4px}\n.diary[data-feeling=red] .lines{letter-spacing:-.03em}\n.diary[data-feeling=pink] .lines{letter-spacing:.018em}\n.diary .lines p:has(>small:only-child){margin-top:0}\n:host([data-raw]) .pocket{background:#1c304e}\n.followup{display:flex;justify-content:flex-end;padding:0}\n.followup button{display:flex;align-items:center;gap:5px;min-height:40px;padding:6px 8px;font:500 12px/1.45 var(--by4-f,system-ui);color:var(--by4-deep,var(--bj-hot,#3765ab));border-radius:12px}\n.followup button svg{width:14px;height:14px;transform:scaleX(-1)}\n.followup button:active{background:var(--by4-hero,#6690ef1a)}\n:host([data-raw]) .followup{display:none}\n.diary[data-feeling] .tape{background:repeating-linear-gradient(125deg,color-mix(in srgb,var(--accent-ink) 31%,transparent) 0 7px,color-mix(in srgb,var(--accent-ink) 22%,transparent) 7px 13px)}\n"
  function parseBoard70(title,date,lines){
    const items=[]
    let post,parent
    for(const line of lines){
      const parts=line.split(/[|｜]/).map(v=>v.trim())
      const kind=parts.shift()
      if(kind==='본문'){
        const text=parts.join(' | ')
        if(!post||post.replies.length||!text)return
        post.paragraphs.push(text);continue
      }
      if(!['글','게시글','댓글','대댓글','답글'].includes(kind)){
        if(parts.length===0&&post?.paragraphs.length&&!post.replies.length){post.paragraphs.push(line);continue}
        return
      }
      const name=parts.shift(),time=parts.shift()
      const likes=parts.length>1?parts.shift().replace(/[,\s]/g,'').replace(/^−/,'-'):'0'
      const text=parts.join(' | ')
      if(!name||name.length>48||!time||time.length>24||!/^-?\d{1,8}$/.test(likes)||!text)return
      const msg={name,time,text,likes:Number(likes)}
      if(kind==='글'||kind==='게시글'){
        if(post&&!post.paragraphs.length)return
        post={...msg,paragraphs:[],replies:[]}
        items.push(post);parent=null
      }else{
        if(!post?.paragraphs.length)return
        if(kind==='댓글')parent=msg
        else if(parent)msg.nested=true
        else return
        post.replies.push(msg)
      }
    }
    if(post?.paragraphs.length)return {kind:'커뮤니티',title,date,items}
  }
  function drawBoard70(box,data,sourceKey){
    const {title,date,items}=data,top=node('div','top')
    const logo=node('span','boardlogo');logo.append(sym69('forum'))
    top.append(logo,node('strong','',title))
    if(date)top.append(node('span','boarddate',date))
    sourceKey(top);box.append(top)
    function control(label,icon,fn,cls){
      const k=button('',e=>{e.stopPropagation();fn(k)},cls)
      k.append(sym69(icon),node('span','',label))
      return k
    }
    function vote(n,small=false){
      const amount=add=>(small?'':'추천 ')+(n+add).toLocaleString('ko-KR')
      const btn=control(amount(0),'up',k=>{
        const on=k.getAttribute('aria-pressed')!=='true'
        k.setAttribute('aria-pressed',String(on))
        k.lastChild.textContent=amount(+on)
        k.setAttribute('aria-label','추천 '+(n+Number(on))+'개, 이 화면에서만 반영')
      },'votebtn')
      btn.setAttribute('aria-pressed','false')
      btn.setAttribute('aria-label','추천 '+n+'개, 이 화면에서만 반영')
      return btn
    }
    const writer=(m,owner=false)=>{
      const by=node('div','writer')
      by.append(node('b','',m.name))
      if(owner)by.append(node('span','owner','글쓴이'))
      by.append(node('time','',m.time))
      return by
    }
    for(const [i,m] of items.entries()){
      const post=node('section','post'),body=node('div','postbody'),head=node('div','posttitle')
      const key=button('',e=>{
        e.stopPropagation()
        body.hidden=!body.hidden
        key.setAttribute('aria-expanded',String(!body.hidden))
      },'postkey')
      const titleRow=node('span','subject')
      titleRow.append(node('strong','',m.text))
      if(m.replies.length)titleRow.append(node('span','nreplies','['+m.replies.length+']'))
      key.append(titleRow,sym69('down'));head.append(key,writer(m))
      body.hidden=!!i;key.setAttribute('aria-expanded',String(!body.hidden))
      const prose=node('div','posttext')
      for(const para of m.paragraphs)prose.append(node('p','',para))
      const tools=node('div','boardtools'),discussion=node('div','comments')
      tools.append(vote(m.likes))
      if(m.replies.length){
        const replies=control('댓글 '+m.replies.length,'bubble',k=>{
          discussion.hidden=!discussion.hidden
          k.setAttribute('aria-expanded',String(!discussion.hidden))
        },'commentbtn')
        replies.setAttribute('aria-expanded','true')
        tools.append(replies)
      }
      const people=[...new Set([m.name,...m.replies.map(r=>r.name)])]
      const number=who=>people.indexOf(who)%5
      const best=m.replies.reduce((a,b)=>!a||a.likes<b.likes?b:a,null)
      for(const r of m.replies){
        const row=node('div','comment'+(r.nested?' nested':''))
        if(r.nested)row.append(sym69('reply'))
        const inner=node('div','commentarea')
        const by=writer(r,r.name===m.name&&r.name!=='익명')
        by.prepend(node('i','dot t'+number(r.name)))
        if(r===best&&best.likes>0)by.insertBefore(node('span','best','BEST'),by.lastChild)
        by.append(vote(r.likes,true))
        inner.append(by,node('p','',r.text));row.append(inner);discussion.append(row)
      }
      body.append(prose,tools,discussion)
      post.append(head,body);box.append(post)
    }
  }
  // Only structured, fictional entries from the current model response. No device APIs.
  Object.assign(strokes69,{
    glass:'M18 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 5 6',
    camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    calendar:'M3 5h18v16H3zM8 3v5m8-5v5M3 10h18m-13 5h2m4 0h2',
    trash:'M4 6h16M6 6l1 15h10l1-15m-9 0V3h6v3m-5 4v7m4-7v7',
    drawer:'M4 4h16l2 11v5H2v-5Zm-2 10h6l2 3h4l2-3h6M8 8h8',
    left:'M20 12H4m7-7-7 7 7 7',bolt:'M15 2 4 14h7l-2 8 11-12h-7z',
    power:'M2 7h17v10H2zM22 10v4M6 10v4m3-4v4m3-4v4m3-4v4'
  })
  const apps71=[
    ['메시지','sms','#18896b'],['통화','call','#387ddc'],['검색','glass','#7458c2'],['메모','note','#bd7831'],
    ['앨범','camera','#b74b75'],['일정','calendar','#d05a56'],['임시저장','pencil','#297d99'],['휴지통','trash','#4e5e79']
  ]
  function phoneData71(title,date,time,lines){
    const items=[]
    for(const l of lines){
      const [key,stamp,label,...rest]=l.split(/[|｜]/).map(t=>t.trim())
      const aliases=new Map([['문자','메시지'],['사진','앨범'],['통화기록','통화'],['검색기록','검색'],['미전송','임시저장'],['삭제','휴지통']])
      const app=apps71.findIndex(a=>a[0]===(aliases.get(key)||key))
      const body=rest.join(' | ')
      if(app<0||!stamp||stamp.length>32||!label||!body)return
      items.push({app,stamp,label,body})
    }
    return items.length?{kind:'캐릭터폰',title,date,time,items}:null
  }
  function phone71(box,data,sourceKey){
    const {title,date,time,items}=data
    const status=node('div','status'),tail=node('span'),content=node('div','phonecontent')
    const who=node('span','ownername',title+'의 폰')
    tail.append(sym69('wifi'),sym69('power'));sourceKey(tail)
    status.append(who,tail)
    const wallpaper=night69()
    box.append(wallpaper,status,content)
    const used=new Set()
    const home=()=>{
      const clock=node('div','phoneclock')
      clock.append(node('span','',date||''),node('strong','',time||''))
      const grid=node('div','appgrid')
      apps71.forEach(([name,symbol,color],i)=>{
        const records=items.filter(r=>r.app===i)
        const k=button('',e=>{e.stopPropagation();used.add(i);show(i,records)},'appicon')
        const tile=node('span','apptile')
        tile.style.backgroundColor=color
        tile.append(sym69(symbol))
        if(records.length&&!used.has(i))tile.append(node('small','',String(records.length)))
        k.append(tile,node('span','',name));k.setAttribute('aria-label',name+' '+records.length+'건')
        grid.append(k)
      })
      const hint=node('div','phonehint','앱을 눌러 기록을 열어 보세요')
      content.replaceChildren(clock,grid,hint)
    }
    function show(i,records){
      const list=node('section','appwindow')
      list.dataset.app=String(i)
      const back=button('',e=>{e.stopPropagation();home();q('.appgrid',box).children[i]?.focus({preventScroll:true})},'appback')
      back.append(sym69('left'),node('span','','홈'))
      const head=node('header','apphead')
      head.append(back,node('strong','',apps71[i][0]),node('span','amount',records.length+'건'))
      list.append(head)
      if(!records.length)list.append(node('p','phoneempty','남아 있는 기록이 없어요.'))
      for(const r of records){
        const line=node('section','logitem app'+i),top=node('div','loghead'),icon=node('span','appglyph')
        icon.style.color=apps71[i][2];icon.append(sym69(apps71[i][1]))
        top.append(icon,node('b','',r.label),node('time','',r.stamp))
        line.append(top)
        if(i===4)line.append(node('small','caption','사진 속 장면'))
        if(i===7){
          const peek=button('삭제한 기록 보기',e=>{
            e.stopPropagation();const on=peek.getAttribute('aria-expanded')!=='true'
            peek.setAttribute('aria-expanded',String(on));peek.textContent=on?r.body:'삭제한 기록 보기'
          },'trashpeek')
          peek.setAttribute('aria-expanded','false');line.append(peek)
        }else line.append(node('p','',r.body))
        list.append(line)
      }
      content.replaceChildren(list);back.focus({preventScroll:true})
    }
    home()
  }
  function penned71(box,lines,items,mood){
    const feeling=String(mood||'')
    const kind=/설렘|기대|기쁨|행복|들뜸|좋아/.test(feeling)?'pink':/분노|화남|격앙|짜증|억울/.test(feeling)?'red':/불안|초조|긴장|질투/.test(feeling)?'violet':/서운|우울|그리움|쓸쓸|후회|슬픔/.test(feeling)?'blue':'plain'
    box.dataset.feeling=kind
    for(const line of items){
      const p=node('p')
      const re=/(~~[^~]+~~|__[^_]+__|\*\*[^*]+\*\*|\(\(.+?\)\))/g
      for(const [i,v] of line.split(re).entries()){
        if(i%2===0)p.append(doc.createTextNode(v))
        else{
          const tag={'~~':'del','__':'u','**':'strong','((':'small'}[v.slice(0,2)]
          p.append(node(tag,'',v.slice(2,-2)))
        }
      }
      lines.append(p)
    }
  }
  // Reference an existing card in a later turn without rewriting history.
  function parts71(data){
    const pieces=[]
    const add=(label,text)=>pieces.push({label:label.length>48?label.slice(0,47)+'…':label,text})
    const {kind,title,items,date}=data
    if(kind==='캐릭터폰')items.forEach(r=>add(apps71[r.app][0]+' · '+r.label,title+'의 '+apps71[r.app][0]+' ('+r.stamp+', '+r.label+') — '+r.body))
    if(kind==='커뮤니티')items.forEach(p=>{
      add('글 · '+p.text,'〈'+title+'〉 게시글 「'+p.text+'」 — '+p.paragraphs.join(' '))
      p.replies.forEach(r=>add((r.nested?'답글':'댓글')+' · '+r.text,'〈'+title+'〉 「'+p.text+'」에 달린 '+r.name+'의 댓글 — '+r.text))
    })
    if(kind==='연락')items.forEach(m=>add(m.name+' · '+m.time,m.name+'의 '+m.type+' ('+m.time+') — '+m.body))
    if(kind==='일기')items.forEach(t=>add(t,title+'의 비공개 일기'+(date?' ('+date+')':'')+' — '+t))
    if(kind==='단톡')items.forEach(m=>add(m.name+' · '+m.body,'〈'+title+'〉에서 '+m.name+'의 메시지 ('+m.time+') — '+m.body))
    return pieces
  }
  function put71(ta,room,before,command,text,status){
    const warn=t=>{status.textContent=t;status.setAttribute('data-error','')}
    if(!dialogNode.open||!status.isConnected||ta!==draft69()||!ta?.isConnected||room!==roomKey||room!==location.pathname||ta.disabled||ta.readOnly||ta.value!==before){
      warn('입력창이나 대화가 바뀌었어요. 닫고 다시 열어 주세요.');return
    }
    const original=command&&before===command?'':before
    if(!text.trim()){warn('붙일 내용을 입력해 주세요.');return}
    if(original.includes(text)){warn('같은 내용이 이미 입력창에 있어요.');return}
    const out=original+(original&&!original.endsWith('\n')?'\n':'')+text
    if(ta.maxLength>=0&&out.length>ta.maxLength){warn('입력 가능한 글자 수를 초과했어요.');return}
    closeSheet()
    const setter=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value')?.set
    if(setter)setter.call(ta,out);else ta.value=out
    ta.dispatchEvent(new InputEvent('input',{bubbles:true,composed:true,inputType:'insertText',data:out.slice(original.length)}))
    ta.setSelectionRange(out.length,out.length)
    queueGrow63()
  }
  function revisit71(data,holder,source,where){
    if(dialogNode.open)return
    const ta=draft69(),room=roomKey
    if(!room||room!==where||room!==location.pathname||!holder.isConnected||!source.isConnected)return
    if(!ta||ta.readOnly||ta.disabled){notifyRoom('본편 입력창이 준비되면 다시 눌러 주세요.');return}
    if(doc.activeElement===ta)ta.blur()
    const before=ta.value
    const wrap=node('section','bj69-menu bj71-pick'),cap=node('div','bj-tray-head')
    const title=node('h2','','다음 턴에 짚기');title.id='bj-tray-name'
    cap.append(title,iconKey('bj52Close','닫기',closeSheet,'bj-dismiss'))
    const options=parts71(data)
    if(!options.length)return
    const select=node('select','bj71-pieces')
    options.forEach((v,i)=>{
      const o=node('option','',v.label);o.value=String(i);select.append(o)
    })
    const chosen=holder.shadowRoot?.querySelector('.appwindow')?.dataset.app
    if(chosen!=null){
      const match=data.items.findIndex(m=>String(m.app)===chosen)
      if(match>=0)select.value=String(match)
    }
    const area=node('textarea','bj71-material'),drafts=new Map()
    let last=select.value
    const fill=()=>{area.value=drafts.get(last)??('[OOC: 이번 장면에서 이 단서를 자연스럽게 이어 줘. 개인적인 기록은 본 사람만 알고, 소문은 사실로 단정하지 마.\n'+options[Number(last)].text+'\n]')}
    select.onchange=()=>{drafts.set(last,area.value);last=select.value;fill()};fill()
    const label=node('label','bj69-label','이어 갈 단서')
    const field=node('div','bj70-field');field.append(select,sym69('down'));label.append(field)
    const edit=node('label','bj69-label','보낼 내용 확인·수정');edit.append(area)
    const note=node('p','bj69-tip','답변은 이미 본편에 있어요. 선택한 내용만 입력창 끝에 붙여요.')
    note.setAttribute('role','status')
    const add=button('본편 입력창에 넣기',()=>{
      if(!holder.isConnected||!source.isConnected||holder.nextSibling!==source){
        note.textContent='원래 답변이 바뀌었어요. 닫고 다시 확인해 주세요.';return
      }
      put71(ta,room,before,'',area.value.trim(),note)
    },'bj69-go bj71-apply')
    wrap.append(cap,label,edit,note,add)
    wrap.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing){e.preventDefault();closeSheet()}e.stopPropagation()})
    dialogNode.removeAttribute('bj53-message');dialogNode.replaceChildren(wrap)
    dialogNode.addEventListener('close',()=>{if(!dialogNode.open&&wrap.isConnected)wrap.remove()},{once:true})
    dialogNode.showModal();dialogNode.scrollTop=0;schedule()
  }
  function parse69(text){
    if(!text||text.length>36000)return
    const lines=text.trim().replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean)
    if(lines.length<2||lines.length>100)return
    const [tag,kind,title,date,weather,mood]=lines.shift().split(/[|｜]/).map(x=>x.trim())
    if(tag!=='별지'||!kinds69.includes(kind)||!title||title.length>85)return
    if(kind==='캐릭터폰')return phoneData71(title,date,weather,lines)
    if(kind==='커뮤니티')return parseBoard70(title,date,lines)
    const items=[]
    for(const row of lines){
      if(kind==='일기'){items.push(row);continue}
      const cells=row.split(/[|｜]/).map(s=>s.trim())
      const name=cells.shift(),time=cells.shift(),type=kind==='연락'?cells.shift():''
      const body=cells.join(' | ')||(/부재중|전화/.test(type)?'부재중 전화':'')
      if(!body||!name||!time||name.length>48||time.length>20||type==null||type.length>24)return
      items.push({name,time,type,body})
    }
    return {kind,title,date,weather,items,mood}
  }
  function build69(data,source=null){
    const {kind,title,date,weather,items}=data
    const holder=node('div','bj69-deck'),sh=holder.attachShadow({mode:'open'})
    const box=node('article',kind==='단톡'?'chat':kind==='일기'?'diary':kind==='커뮤니티'?'board':kind==='캐릭터폰'?'pocket':'lock')
    box.setAttribute('aria-label',kind+' · '+title)
    sh.append(node('style','',sheet69),box)
    const sourceKey=slot=>{
      if(!source)return
      const k=button('',e=>{
        e.stopPropagation()
        const was=source.hasAttribute('data-bj69-source')
        source.toggleAttribute('data-bj69-source',!was)
        k.setAttribute('aria-pressed',String(was))
        holder.toggleAttribute('data-raw',was)
        k.replaceChildren(was?doc.createTextNode('카드 보기'):sym69('raw'))
        k.title=was?'카드 보기':'원문 보기'
        k.setAttribute('aria-label',k.title)
      },'src')
      k.title='원문 보기';k.setAttribute('aria-label','원문 보기');k.setAttribute('aria-pressed','false');k.append(sym69('raw'));slot.append(k)
    }
    if(kind==='캐릭터폰')phone71(box,data,sourceKey)
    else if(kind==='커뮤니티')drawBoard70(box,data,sourceKey)
    else if(kind==='단톡'){
      const people=[...new Set(items.map(m=>m.name))],top=node('div','top'),list=node('div','thread')
      top.append(sym69('group'),node('strong','',title),node('em','',String(people.length)))
      sourceKey(top);box.append(top,list)
      if(date)list.append(node('div','day',date))
      let last=null,stack
      for(const m of items){
        if(m.name!==last){
          const row=node('div','person')
          stack=node('div','stack')
          stack.append(node('b','',m.name))
          row.append(node('span','face t'+(people.indexOf(m.name)%5),Array.from(m.name).slice(-1)[0]),stack)
          list.append(row);last=m.name
        }
        const line=node('div','pair'),secret=m.body.match(/^삭제\s*[:：]\s*(.+)$/u)
        if(secret){
          const k=button('',e=>{e.stopPropagation();reveal(k.getAttribute('aria-expanded')!=='true')},'secret')
          const reveal=open=>{
            k.setAttribute('aria-expanded',String(open))
            k.replaceChildren(sym69('erased'),node('span','',open?secret[1]:'삭제된 메시지 보기'))
          }
          reveal(false);line.append(k)
        }else line.append(node('div','bubble',m.body))
        line.append(node('time','',m.time));stack.append(line)
      }
    }else if(kind==='일기'){
      const head=node('div','entryhead')
      head.append(node('b','',date||title))
      const sky=node('span','weather')
      if(weather){sky.append(sym69(/비|소나기|우천/.test(weather)?'rain':/맑|햇|쾌청/.test(weather)?'sun':'cloud'),node('span','',weather))}
      head.append(sky);sourceKey(head)
      const lines=node('div','lines hand')
      penned71(box,lines,items,data.mood)
      const name=node('div','signature hand',title)
      name.prepend(sym69(({red:'bolt',blue:'cloud',violet:'pencil'})[box.dataset.feeling]||'heart'))
      box.append(node('span','tape'),head,lines,name)
    }else{
      const top=node('div','status'),right=node('span')
      const banner=node('div','lockhead'),list=node('div','alerts','알림'),count=node('small','',String(items.length))
      right.append(sym69('wifi'));sourceKey(right);top.append(node('span','','메시지'),right)
      banner.append(sym69('lock'),node('span','',title),node('strong','',items[0].time))
      list.append(count);box.append(night69(),top,banner,list)
      let unread=items.length
      for(const m of items){
        const k=button('',e=>{
          e.stopPropagation()
          k.setAttribute('aria-expanded',String(k.getAttribute('aria-expanded')!=='true'))
          if(!k.classList.contains('read')){k.classList.add('read');count.textContent=String(--unread);count.hidden=!unread}
        },'push')
        k.setAttribute('aria-expanded','false')
        const type=/전화|부재중|통화/.test(m.type)?'call':/dm|디엠|쪽지/i.test(m.type)?'dm':'sms'
        const badge=node('span','badge '+type),right=node('span','text'),head=node('header')
        badge.append(sym69(type));head.append(node('b','',m.name),node('span','',m.type),node('time','',m.time))
        right.append(head,node('span','detail',m.body));k.append(badge,right);box.append(k)
      }
    }
    if(source){
      const where=roomKey,bar=node('div','followup')
      const more=button('',e=>{e.stopPropagation();revisit71(data,holder,source,where)},'again')
      more.append(sym69('reply'),node('span','','다음 턴에 짚기'))
      more.setAttribute('aria-haspopup','dialog');bar.append(more);sh.append(bar)
    }
    return holder
  }
  const samples69=[
  "별지|단톡|막차 사수대|6월 14일 금요일\n하린|22:07|아직도 정문에 서 있는 사람 누구야?\n태오|22:07|도윤이. 우산 두 개 들고 있음\n이도윤|22:08|하나는 내 건데\n하린|22:08|너 차 가져왔다며 ㅋㅋ\n이도윤|22:09|삭제:걔랑은 걸어서 가고 싶어.\n태오|22:09|야 다 봤어 ㅋㅋㅋ",
  "별지|일기|이도윤|6월 14일 금요일|비|설렘\n~~우산은 원래 하나였다.~~\n두 개 샀다. 하나는 걔 주려고.\n근데 걔가 뛰어오면서 “같이 쓸래?” 하는데, 나도 모르게 하나를 가방에 쑤셔 넣었다.\n집에 와서 보니 __오른쪽 어깨__가 다 젖었다. 걔 쪽은 **한 방울도** 안 젖었을 거다.\n((내일도 비 왔으면.))",
  "별지|연락|6월 14일 금요일\n이도윤|22:16|문자|아직 안 갔으면 정문으로 나와. 우산 있어. 그리고 오늘은 나도 걸어갈까 하는데.\n하린|22:12|DM|정문 가 봐 ㅋㅋ 누가 거기서 이십 분째 비를 감상하고 계시거든.\n이도윤|22:06|전화|부재중 전화 1통\n태오|22:05|DM|혹시 우산 있냐? 있어도 오늘은 없다고 해 줘 ㅋㅋ",
  "별지|커뮤니티|솔문대 대나무숲|6월 14일\n글|익명1|22:18|42|정문에서 우산 두 개 들고 있던 분\n본문|나 방금 다 봤는데 누구 한 명 뛰어오니까 우산 하나 가방에 숨기더라\n본문|둘이 작은 거 하나 쓰고 감 ㅋㅋ\n댓글|익명2|22:19|31|우산은 두 갠데 어깨는 붙어야겠고\n대댓글|익명1|22:19|9|심지어 본인 오른쪽 어깨 다 젖음\n댓글|익명3|22:21|14|잠깐만 걔 오늘 차 가져왔는데\n대댓글|익명4|22:22|6|너 아는 애냐 ㅋㅋㅋㅋ\n글|익명5|22:24|17|오늘 정문 주차장 몇 시에 닫아?\n본문|친구가 차를 두고 갔는데 내일 아침에 빼도 되나\n댓글|익명3|22:25|11|도윤아 전화 받아라",
  "별지|캐릭터폰|이도윤|6월 14일 금요일|22:41\n메시지|22:35|태오|야 너 차는 내가 빼냐? 정문 닫는대\n메시지|22:30|하린|우산 두 개 샀다며 ㅋㅋ 하나 어디 감?\n통화|22:31|태오|부재중 전화 3통\n검색|22:39|날씨|내일 저녁 솔문동 강수 확률\n검색|21:58|지도|솔문대 정문 근처 편의점\n메모|22:37|잊지 말기|내일 가방에서 새 우산 빼기. 꼭.\n앨범|22:21|IMG_0614|물웅덩이에 우산 하나와 두 사람의 운동화가 비친다. 한쪽 운동화 끈만 풀려 있다.\n일정|내일 08:00|정문 주차장|차 찾으러 가기. 태오한테 커피 사기.\n임시저장|22:40|보내지 못한 문자|아까 같이 쓰자고 했을 때, 사실 나 우산 하나 더 있었어.\n휴지통|22:34|지운 메모|다음에는 비 안 와도 같이 걸어가자고 해 볼 것."
]
  const meta69=[
  [
    "단톡방",
    "사용자 없이 캐릭터들끼리 나눈 대화",
    "예: 도윤, 하린, 태오가 어제 일을 뒷담하는 방"
  ],
  [
    "일기",
    "감정이 묻어나는 손글씨와 지운 말, 여백의 낙서",
    "예: 도윤의 일기, 정문에서 기다리던 밤"
  ],
  [
    "연락",
    "사용자에게 도착한 문자, DM, 부재중 전화",
    "예: 잠든 사이에 온 연락, 하린의 다급한 문자"
  ],
  [
    "커뮤니티",
    "장면에 어울리는 게시판 이름과 말투를 AI가 골라요.",
    "예: 어제 두 사람을 본 학생들의 익명 게시판"
  ],
  [
    "캐릭터 폰",
    "인물 한 명의 가상 폰 속 메시지부터 휴지통까지",
    "예: 도윤의 폰. 어젯밤 정문에서 헤어진 직후"
  ]
]
  const base70=[
  "사용자가 없는 캐릭터들만의 단톡방. 인물별 말투와 알고 있는 정보의 차이를 살려 메시지 6~10개를 써.",
  "한 사람의 1인칭 일기를 3~5문단으로 써. 말투와 감정이 고쳐 쓴 흔적에 드러나게 해. 솔직한 말을 지우고 딴소리를 하거나, 자꾸 생각나는 한마디에 밑줄을 긋거나, 여백에 진심을 작게 덧붙여.",
  "사용자에게 온 문자, DM, 부재중 전화를 3~5건 최신순으로 써. 관계에 따라 용건과 말투가 다르게 해.",
  "사건과 시대, 모인 사람들이 누구인지에 맞춰 게시판의 성격과 이름을 정해. 글 1~2개와 글마다 댓글·대댓글 3~5개. 목격담과 추측을 구분하고 작성자가 모르는 속마음은 공개하지 마.",
  "지목한 캐릭터 한 명의 폰에 남은 가상의 흔적을 만들어. 지목하지 않으면 장면의 핵심 인물을 골라. 사소한 일상과 남몰래 신경 쓰는 일이 엇갈리게 해. 메시지, 검색어, 미전송 초안 등 서로 다른 앱의 기록에서 한 가지 속사정을 눈치챌 수 있도록 해. 실제 기기나 개인정보는 쓰지 마."
]
  const layout70=[
  "별지|단톡|방 이름|날짜\n이후 한 줄마다 발신자|시각|내용. 지운 말은 내용 앞에 삭제: 를 붙여 원문도 써.",
  "별지|일기|작성자|날짜|날씨|감정\n감정은 설렘, 분노, 초조, 질투, 서운, 슬픔, 평온 등 중심 감정 한 단어. 다음 행부터 한 문단씩. ~~지운 말~~, __형광 밑줄__, **힘주어 쓴 말**, ((여백에 작게 쓴 말)) 중 장면에 맞는 것만 자연스럽게 사용해. 겹쳐 쓰지 마.",
  "별지|연락|날짜\n이후 한 줄마다 발신자|HH:mm|종류|내용. 종류는 문자, DM, 전화 중 선택. 전화 내용은 부재중 횟수.",
  "별지|커뮤니티|게시판명|날짜\n이후 아래 형식을 글마다 반복해. 각 행은 한 줄.\n글|닉네임|시각|추천수|제목\n본문|내용\n댓글|닉네임|시각|추천수|내용\n대댓글|닉네임|시각|추천수|내용\n댓글마다 새 행을 써. 대댓글은 해당 댓글 바로 아래에. 같은 사람의 닉네임은 고정. 추천수는 정수로. 음수도 가능.\n게시판명을 직접 지정하지 않으면 이번 장면에 가장 어울리는 가상의 커뮤니티 이름을 지어 첫 줄에 써. 말투와 닉네임은 그곳의 문화, 시대와 작성자에 맞춰 각각 다르게. 디자인이나 테마 설명은 제외해.",
  "별지|캐릭터폰|소유자 이름|날짜|HH:mm\n이후 한 줄마다 앱|시각|상대 또는 제목|내용\n앱 이름은 메시지, 통화, 검색, 메모, 앨범, 일정, 임시저장, 휴지통 중 하나. 별도 요청이 없으면 모든 앱에 한 건 이상, 총 10~14건. 앱별 최신순. 앨범은 사진 속 장면을 말로 묘사하고 임시저장은 미전송 문구, 휴지통은 지운 원문을 써. URL이나 실제 전화번호 금지."
]
  function prompt69(n,topic,content){
    return '[OOC: 이번 답변은 본편의 현재 상황과 인물 관계에 맞는 극중 기록만 써. 사용자 대사·행동은 대신 쓰지 마.\n'+content+
      (topic?'\n이번에만 우선 반영할 요청: '+topic:'')+
      '\nHUD와 해설 없이 text 코드블록 하나로만 출력. 첫 줄은 '+layout70[n]+'\n별지와 종류명, 행 구분어는 그대로 두고 나머지는 실제 값으로. 값 안에 | 금지. 다음 턴부터 본편을 이어 가되 비밀은 실제로 접한 인물만 알며, 소문은 사실로 확정하지 마.]'
  }
  // Store only explicitly saved templates and their active choice, never a draft, post, or chat ID.
  function book70(i){
    const key='byeolji.shortcuts.v1.'+['chat','diary','inbox','forum','phone'][i]
    const blank=()=>({active:0,rows:[{name:'기본',text:base70[i]}]})
    let data=blank(),raw=null,error=''
    try{
      raw=localStorage.getItem(key)
      if(raw!==null){
        const saved=JSON.parse(raw)
        if(!Array.isArray(saved?.rows)||!Number.isInteger(saved.active)||!saved.rows[saved.active]||
          !saved.rows.every(r=>typeof r?.name==='string'&&r.name.trim()&&typeof r?.text==='string'&&r.text.trim()))throw Error()
        data=saved
      }
    }catch{error='저장된 프롬프트를 읽을 수 없어 기본값만 표시해요. 브라우저 저장소를 확인해 주세요.'}
    return {
      get error(){return error},
      get rows(){return data.rows},
      get active(){return data.active},
      write(active,rows=data.rows){
        if(error)return error
        try{
          if(raw!==localStorage.getItem(key))return '다른 창에서 목록이 바뀌었어요. 내용을 복사하고 단축어를 다시 열어 주세요.'
          const value=JSON.stringify({active,rows})
          localStorage.setItem(key,value)
          raw=value;data={active,rows};return ''
        }catch{return '저장하지 못했어요. 브라우저 저장 공간과 권한을 확인해 주세요.'}
      }
    }
  }
  paths.bj69Magic='M10 3l2.15 6.85L19 12l-6.85 2.15L10 21l-2.15-6.85L1 12l6.85-2.15L10 3Z M19 2v5m-2.5-2.5h5M20 16v4m-2-2h4'
  const quick69=iconKey('bj69Magic','본편 단축어',e=>{e.stopPropagation();open69()},'bj69-magic')
  quick69.setAttribute('aria-haspopup','dialog')
  const draft69=()=>quick69.parentElement?.querySelector('textarea[name=chat-message]')
  function open69(index=0,command=''){
    const ta=draft69(),room=roomKey
    if(!ta||ta.disabled||ta.readOnly||!room||room!==location.pathname||dialogNode.open)return
    if(doc.activeElement===ta)ta.blur()
    const before=ta.value
    const wrap=node('section','bj69-menu'),cap=node('div','bj-tray-head')
    const title=node('h2','','본편 단축어');title.id='bj-tray-name'
    const dismiss=iconKey('bj52Close','닫기',()=>editing?leaveEditor():closeSheet(),'bj-dismiss')
    cap.append(title,dismiss)
    const tabs=node('div','bj69-tabs'),hint=node('p','bj69-caption')
    const focus=node('textarea','bj69-topic')
    focus.rows=2;focus.autocomplete='off'
    focus.setAttribute('aria-label','이번에만 적용할 요청')
    const lab=node('label','bj69-label','이번에만'),opt=node('small','','선택')
    lab.append(opt,focus)
    const choices=['group','note','phone','forum']
    const modes71=node('div','bj71-modes')
    for(const [idx,t] of [[2,'받은 연락'],[4,'캐릭터 폰']])modes71.append(button(t,()=>select(idx),'bj71-mode'))
    const demo=node('details','bj69-demo'),toggle=node('summary','','예시 미리보기'),stage=node('div')
    demo.append(toggle,stage)
    const edits=meta69.map(()=>''),books=meta69.map((_,i)=>book70(i))
    const main=node('div','bj70-main'),editor=node('div','bj70-editor')
    editor.hidden=true
    let editing=false,leaving=null
    const namebar=node('div','bj70-heading')
    const promptLabel=node('span','','내용 프롬프트')
    const add=button('',()=>edit(true),'bj70-add')
    add.append(sym69('add'),node('span','','추가'));add.setAttribute('aria-label','새 프롬프트 추가')
    namebar.append(promptLabel,add)
    const row=node('div','bj70-picker'),field=node('div','bj70-field')
    const list=node('select','bj70-list')
    list.setAttribute('aria-label','저장한 내용 프롬프트')
    field.append(list,sym69('down'))
    const modify=button('',()=>edit(false),'bj70-edit')
    modify.setAttribute('aria-label','프롬프트 편집')
    modify.append(sym69('pencil'),node('span','','편집'))
    row.append(field,modify)
    const excerpt=node('p','bj70-excerpt')
    const info=node('p','bj70-info');info.setAttribute('role','status')
    const warn=node('p','bj69-tip','직접 전송하면 요청과 답변이 본편 대화에 남아요.')
    warn.setAttribute('role','status')
    function message(note,problem=false){
      info.textContent=note;info.hidden=!note;info.toggleAttribute('data-error',problem)
    }
    function paint(note=''){
      const book=books[index]
      list.replaceChildren()
      book.rows.forEach((r,j)=>{
        const option=node('option','',r.name);option.value=String(j);list.append(option)
      })
      list.value=String(book.active);list.disabled=book.rows.length===1
      const text=book.rows[book.active].text
      excerpt.textContent=text
      message(book.error||note,!!book.error)
    }
    list.addEventListener('change',()=>{
      const book=books[index],id=Number(list.value)
      if(!book.rows[id])return
      const error=book.write(id)
      paint()
      if(error)message(error,true)
    })
    function back(){
      editing=false;leaving=null;editor.hidden=true;editor.replaceChildren()
      main.hidden=false;title.textContent='본편 단축어'
      dialogNode.scrollTop=0
      modify.focus({preventScroll:true})
    }
    function leaveEditor(){if(editing&&leaving)leaving()}
    function edit(fresh){
      if(editing)return
      const book=books[index],slot=fresh?book.rows.length:book.active
      const prior=fresh?{name:'',text:''}:book.rows[slot]
      editing=true;main.hidden=true;editor.hidden=false
      title.textContent=meta69[index][0]+' · 프롬프트 '+(fresh?'추가':'편집')
      const name=node('input','bj70-name')
      name.type='text';name.autocomplete='off';name.placeholder='이름을 비우면 첫 줄로 저장해요'
      name.value=prior.name
      const label=node('label','bj69-label','이름');label.append(name)
      const area=node('textarea','bj70-area')
      area.rows=7;area.autocomplete='off';area.value=prior.text
      area.placeholder='말투, 분위기, 인물 관계, 분량 등 매번 적용할 내용을 써 주세요.'
      area.setAttribute('aria-label','내용 프롬프트')
      const top=node('div','bj70-heading'),left=node('label','','내용 프롬프트'),length=node('span','bj70-count')
      area.id='bj70-content';left.htmlFor=area.id
      top.append(left,length)
      const tip=node('p','bj70-note','카드 형식은 자동으로 붙어요. 저장한 내용은 이 브라우저의 모든 대화에서 쓸 수 있어요.')
      const notice=node('p','bj70-info');notice.setAttribute('role','status');notice.hidden=true
      const actions=node('div','bj70-actions'),cancel=button('취소',()=>leaveEditor(),'bj70-cancel')
      const extra=node('div','bj70-extra')
      let pending=''
      function status(note,bad=false){
        notice.textContent=note;notice.hidden=!note;notice.toggleAttribute('data-error',bad)
      }
      function saved(active,rows,msg){
        const issue=book.write(active,rows)
        if(issue){status(issue,true);return}
        back();paint(msg)
      }
      const save=button('저장',()=>{
        const text=area.value.trim()
        if(!text){area.focus();status('내용을 입력해 주세요.',true);return}
        const short=Array.from(text.split('\n')[0])
        const label=name.value.trim()||(short.length>18?short.slice(0,18).join('')+'…':short.join(''))
        if(book.rows.some((v,j)=>j!==slot&&v.name===label)){
          status('같은 이름이 있어요. 다른 이름을 적어 주세요.',true);name.focus();return
        }
        const next=book.rows.slice();next[slot]={name:label,text}
        saved(slot,next,'저장했어요. 다음에도 이 프롬프트를 사용해요.')
      },'bj69-go bj70-save')
      const restore=button(fresh?'기본 문구 불러오기':slot?'삭제':'기본값 복원',()=>{
        if(pending!=='reset'){
          pending='reset'
          restore.textContent=slot&&!fresh?'삭제 확인':'불러오기 확인'
          status(slot&&!fresh?'다시 누르면 이 프롬프트를 삭제하고 기본값을 선택해요.':'다시 누르면 편집칸에 기본 문구를 가져와요. 저장 전까지 원본은 유지돼요.')
          return
        }
        if(slot&&!fresh){saved(0,book.rows.filter((_,j)=>j!==slot),'삭제하고 기본 프롬프트를 선택했어요.');return}
        area.value=base70[index];if(!fresh)name.value='기본'
        update()
      },'bj70-restore')
      const normal=restore.textContent
      if(slot&&!fresh)restore.classList.add('bj70-delete')
      extra.append(restore)
      function update(){
        pending='';cancel.textContent='취소';restore.textContent=normal;status('')
        length.textContent=area.value.length.toLocaleString('ko-KR')+'자'
        save.disabled=!area.value.trim()
      }
      leaving=()=>{
        if((name.value!==prior.name||area.value!==prior.text)&&pending!=='leave'){
          pending='leave';status('저장하지 않은 내용이 있어요. 버리려면 취소를 한 번 더 눌러 주세요.')
          restore.textContent=normal;cancel.textContent='버리기';return
        }
        back()
      }
      area.addEventListener('input',update);name.addEventListener('input',update)
      update();actions.append(cancel,save)
      editor.append(label,top,area,tip,notice,actions,extra)
      dialogNode.scrollTop=0
    }
    function show(){
      stage.replaceChildren()
      if(demo.open)stage.append(node('p','bj70-sample','화면 예시예요. 프롬프트는 전송할 때 반영돼요.'),build69(parse69(samples69[index])))
    }
    function select(i){
      edits[index]=focus.value
      index=i;focus.value=edits[i]
      Array.from(tabs.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===(index===4?2:index))))
      modes71.hidden=index!==2&&index!==4
      Array.from(modes71.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(index===(j?4:2))))
      hint.textContent=meta69[i][1];focus.placeholder=meta69[i][2]
      paint();show()
    }
    demo.addEventListener('toggle',show)
    meta69.slice(0,4).forEach((spec,i)=>{
      const pick=button('',()=>select(i),'bj69-pick')
      pick.append(sym69(choices[i]),node('span','',spec[0]));tabs.append(pick)
    })
    select(index)
    wrap.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!e.isComposing){
        e.preventDefault();if(editing)leaveEditor();else closeSheet()
      }
      e.stopPropagation()
    })
    const guard=e=>{
      if(!editing||!wrap.isConnected||!dialogNode.open)return
      if(e.type==='click'&&e.target!==dialogNode)return
      e.preventDefault();e.stopImmediatePropagation();leaveEditor()
    }
    dialogNode.addEventListener('cancel',guard,true)
    dialogNode.addEventListener('click',guard,true)
    const go=button('본편 입력창에 넣기',()=>{
      const book=books[index]
      put71(ta,room,before,command,prompt69(index,focus.value.trim(),book.rows[book.active].text),warn)
    },'bj69-go')
    const bottom=node('div','bj69-bottom')
    bottom.append(go,warn)
    main.append(tabs,modes71,hint,namebar,row,excerpt,info,lab,demo,bottom)
    wrap.append(cap,main,editor)
    dialogNode.removeAttribute('bj53-message');dialogNode.replaceChildren(wrap)
    dialogNode.addEventListener('close',()=>{
      dialogNode.removeEventListener('cancel',guard,true)
      dialogNode.removeEventListener('click',guard,true)
      if(!dialogNode.open&&wrap.isConnected)wrap.remove()
    },{once:true})
    dialogNode.showModal();dialogNode.scrollTop=0;schedule()
  }
  function slash69(e){
    if(!e.isTrusted||e.isComposing||e.inputType!=='insertText'||e.target!==draft69())return
    const raw=e.target.value,match=raw.match(/^\/(단톡방?|일기|연락|커뮤(?:니티)?|캐릭터폰|캐폰|폰) $/)
    if(match)open69(match[1].endsWith('폰')?4:match[1]==='일기'?1:match[1]==='연락'?2:match[1].startsWith('커뮤')?3:0,raw)
  }
  doc.addEventListener('input',slash69,true)
  const seen69=new WeakMap()
  function undo69(record){
    record.src.removeAttribute('data-bj69-source')
    record.view.remove()
  }
  function cards69(card,render){
    const prior=seen69.get(card)||[],keep=[]
    const container=render&&q('[data-component=MessageContent]',card)
    if(container){
      const mounts=[container,...all(island60,container).map(e=>e.shadowRoot).filter(Boolean)]
      for(const panel of mounts){
        for(const pre of all('pre,[data-message-prose] > p:only-of-type,[class*=prose] > p:only-of-type',panel)){
          if(keep.length>=5||pre.closest('[data-message-reasoning-text],[contenteditable=true],[data-component=MessageEditArea]'))continue
          const plain=pre.localName==='p'
          if(plain&&(!/^\s*별지\s*[|｜]/u.test(pre.textContent)||pre.querySelector('pre,code,button,a,img,[contenteditable]')))continue
          let text
          if(plain){
            const copy=pre.cloneNode(true)
            for(const br of all('br',copy))br.replaceWith('\n')
            for(const del of all('del,s',copy))del.replaceWith('~~'+del.textContent+'~~')
            text=copy.textContent.trim()
          }else text=(q('code',pre)||pre).textContent.trim()
          if(!/^별지\s*[|｜]/u.test(text))continue
          const outer=pre.parentElement,src=!plain&&outer&&Array.from(outer.classList).some(k=>/codeblock/i.test(k))&&outer.querySelectorAll('pre').length===1?outer:pre
          const old=prior.find(e=>e.src===src)
          if(old&&old.key===text&&old.view.nextSibling===src){keep.push(old);continue}
          const data=parse69(text)
          if(!data)continue
          const view=build69(data,src)
          if(old)undo69(old)
          src.before(view);src.setAttribute('data-bj69-source','')
          keep.push({src,key:text,view})
        }
      }
    }
    for(const old of prior)if(!keep.includes(old)&&!keep.some(n=>n.src===old.src))undo69(old)
    if(keep.length)seen69.set(card,keep);else seen69.delete(card)
    return keep
  }
  function restore69(){
    doc.removeEventListener('input',slash69,true)
    for(const card of all(msg53))if(seen69.has(card))cards69(card,false)
  }
  const marks67=[stars59,quote67,quick69]
  let composing59=null
  function ime59(e){
    if(e.type==='compositionstart'&&e.target.matches?.('textarea[name=chat-message]'))composing59=e.target
    else if(e.target===composing59)composing59=null
  }
  doc.addEventListener('compositionstart',ime59,true)
  doc.addEventListener('compositionend',ime59,true)
  doc.addEventListener('focusout',ime59,true)
  for(const key of marks67){
    key.addEventListener('pointerdown',e=>{if(e.button===0)e.preventDefault()})
    key.addEventListener('mousedown',e=>e.preventDefault())
  }
  function wrapDraft67(e,mark){
    e.preventDefault()
    e.stopPropagation()
    const ta=e.currentTarget.parentElement?.querySelector('textarea[name=chat-message]')
    if(!ta||ta.disabled||ta.readOnly||!roomKey||roomKey!==location.pathname)return
    // Commit the current Korean syllable before reading the selection.
    if(composing59===ta){ta.blur();composing59=null}
    const start=ta.selectionStart,end=ta.selectionEnd,raw=ta.value
    const add=mark+raw.slice(start,end)+mark,next=raw.slice(0,start)+add+raw.slice(end)
    if(ta.maxLength>=0&&next.length>ta.maxLength){notifyRoom('글자 수 제한에 도달했어요.');return}
    ta.focus({preventScroll:true})
    if(doc.activeElement!==ta||ta.value!==raw)return
    ta.setSelectionRange(start,end)
    try{doc.execCommand('insertText',false,add)}catch{}
    if(ta.value===raw&&doc.activeElement===ta){
      ta.setRangeText(add,start,end,'end')
      ta.setSelectionRange(end+1,end+1)
      ta.dispatchEvent(new InputEvent('input',{bubbles:true,composed:true,inputType:'insertText',data:add}))
    }
    if(ta.isConnected&&ta.value===next&&doc.activeElement===ta)ta.setSelectionRange(end+1,end+1)
  }

  // Focus the selected editor in its native list/grid. Never clone the fields,
  // replace host actions, or move the editor out of its React parent.
  const personaTabs59=new Map()
  const pageNames59=[['main','기본'],['words','대명사'],['links','연결'],['manage','관리']]
  function paneScroll59(el){
    for(let p=el.parentElement;p&&p!==doc.body;p=p.parentElement){
      if(/auto|scroll/.test(getComputedStyle(p).overflowY))return p
    }
    return null
  }
  function setupPersona59(editor,top,scope){
    const group=editor.closest('[class*=folderGroup]')
    const manager=group?.parentElement
    const picker=editor.parentElement.matches('[class*=inlineEditor]')?editor.parentElement.parentElement:editor.parentElement
    const selected=()=>q(':scope > [role=button][aria-pressed=true]',picker)
    const solo=!!(manager?.matches('[class*=manager]')&&group.contains(picker)&&selected())
    const pane=editor.closest(drawer)
    const back=pane?.querySelector('[data-spindle-mount=drawer_header_actions]')?.parentElement?.nextElementSibling
    const scroller=solo?paneScroll59(manager):null
    const oldScroll=scroller?.scrollTop||0
    const branch=[]
    const tabs=node('div','bj59-tabs')
    tabs.setAttribute('role','group')
    tabs.setAttribute('aria-label','페르소나 설정')
    const show=(key,focus=false)=>{
      editor.setAttribute('bj59-page',key)
      for(const b of tabs.children){
        const on=b.dataset.page===key
        b.setAttribute('aria-pressed',String(on))
        if(on&&focus)b.focus({preventScroll:true})
      }
      if(scroller)scroller.scrollTop=0
    }
    for(const [key,label] of pageNames59){
      const b=button(label,()=>show(key),'bj59-tab')
      b.dataset.page=key
      tabs.append(b)
    }
    tabs.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
      e.preventDefault();e.stopPropagation()
      const n=Array.from(tabs.children).indexOf(e.target)
      const idx=e.key==='Home'?0:e.key==='End'?3:(n+(e.key==='ArrowRight'?1:3))%4
      show(pageNames59[idx][0],true)
    })
    const close=()=>{
      const row=selected()
      if(!solo||!editor.isConnected||!row)return
      if(editor.contains(doc.activeElement))doc.activeElement.blur()
      row.click()
      requestAnimationFrame(()=>{
        if(!alive||editor.isConnected||!row.isConnected)return
        row.focus({preventScroll:true})
        if(scroller?.isConnected){
          scroller.scrollTop=oldScroll
          const rect=row.getBoundingClientRect(),box=scroller.getBoundingClientRect()
          if(rect.top<box.top||rect.bottom>box.bottom)row.scrollIntoView({block:'nearest'})
        }
      })
    }
    let arrow=null
    if(solo){
      for(let path=editor.parentElement;path&&path!==manager.parentElement;path=path.parentElement){
        branch.push(path)
        path.setAttribute('bj59-branch','')
      }
      if(!(detail&&back?.matches('button'))){
        arrow=iconKey('bj53Down','페르소나 목록으로 돌아가기',close,'bj59-return')
        top.prepend(arrow)
      }
    }
    top.after(tabs)
    show('main')
    return {editor,top,tabs,scope,solo,back,close,selected,pane,dispose(){
      arrow?.remove();tabs.remove()
      editor.removeAttribute('bj59-page')
      for(const p of branch)p.removeAttribute('bj59-branch')
      personaTabs59.delete(editor)
    }}
  }
  function syncPersona59(){
    for(const item of personaTabs59.values()){
      const {editor,top,tabs,scope}=item
      if(!personaRoots58.has(editor)||!tabs.isConnected||!top.isConnected||
         q('[data-spindle-mount=persona_editor_tab]',top)?.dataset.spindleScope!==scope||
         (item.solo&&!item.selected()))item.dispose()
    }
    for(const editor of personaRoots58){
      if(personaTabs59.has(editor))continue
      const mount=q('[data-spindle-mount=persona_editor_tab]',editor),top=mount?.parentElement
      if(top?.parentElement!==editor||!q('textarea[class*=descTextarea]',editor)||
         !q(':scope > [class*=pronounSection]',editor)||!q(':scope > [class*=actions]',editor))continue
      personaTabs59.set(editor,setupPersona59(editor,top,mount.dataset.spindleScope))
    }
  }
  function activePersona59(){
    for(const item of personaTabs59.values()){
      if(item.solo&&item.editor.isConnected&&item.editor.getClientRects().length&&item.selected()&&
        (!item.pane||item.pane.parentElement?.matches('[class*=wrapperOpen]')))return item
    }
    return null
  }
  function return59(e){
    if(!e.isTrusted||!detail||!personaTabs59.size||!e.target?.closest?.('button'))return
    const item=activePersona59()
    if(item&&e.target.closest('button')===item.back){
      e.preventDefault();e.stopImmediatePropagation()
      item.close()
    }
  }
  doc.addEventListener('click',return59,true)
  function resetPersona59(){for(const item of personaTabs59.values())item.dispose()}
  function unmount59(){
    resetPersona59()
    doc.removeEventListener('click',return59,true)
    doc.removeEventListener('compositionstart',ime59,true)
    doc.removeEventListener('compositionend',ime59,true)
    doc.removeEventListener('focusout',ime59,true)
    composing59=null
    marks67.forEach(key=>key.remove())
    disconnect63()
  }

  function unmountChips(){pair.remove();model.b.remove();marks67.forEach(key=>key.remove());disconnect63();composing59=null}
  function refreshChips(area){
    const row=area&&q(':scope > div:has(> [data-spindle-mount=chat_input_tools_left])',area)
    if(!row){unmountChips();return}
    const m=getButton('connections'),p=getButton('persona'),extras=getButton('addons')
    const raw=activeModel(),id=stateId()
    if(pendingName&&Date.now()-pendingName.time>3000)pendingName=null
    if(id&&id!==selectedId){
      selectedName=pendingName?.name||''
      selectedId=id
      pendingName=null
    }
    if(!extras&&!p?.matches('[class*=actionBtnHasSelection]')&&!id)selectedName=''
    const name=selectedName||(extras||p?.matches('[class*=actionBtnHasSelection]')?'내 페르소나':'페르소나 선택')
    const modelName=modelTitle(raw,m?.title||'')
    person.b.title='페르소나 설정 · '+name
    setText(model.t,modelName)
    person.b.disabled=!liveBtn(extras)&&!liveBtn(p)&&!personaEntry()
    model.b.disabled=!liveBtn(m)&&!entries().some(x=>x.id==='connections')
    model.b.title=raw||m?.title||'모델 전환'
    model.b.setAttribute('aria-label','창작 모델 변경 · '+(raw||modelName))
    person.b.setAttribute('aria-label','페르소나 설정 · '+name)
    if(pair.parentNode!==row)row.prepend(pair)
    const ta=q('textarea[name=chat-message]',row)
    syncGrow63(row,ta)
    if(!ta)marks67.forEach(key=>key.remove())
    else for(const key of marks67){
      if(key.parentNode!==row)row.insertBefore(key,q(':scope > [class*=sendBtnShell]',row))
      key.disabled=ta.disabled||ta.readOnly
    }
    if(model.b.parentNode!==row)row.insertBefore(model.b,q(':scope > [class*=sendBtnShell]',row))
  }
  // 5.3. Controls are views onto the host's current buttons. No API keys, prompts or settings are copied.
  const msg53=':is([data-component=MinimalMessage],[data-component=BubbleMessage])[data-message-id]'
  const msgBar53=':scope > [class*=actionsWrap],:scope > [data-component=BubbleActions]'
  const msgButtons53=card=>{
    const parent=q(msgBar53,card)
    return parent?all('button',parent).filter(b=>!b.hidden&&!b.closest('[hidden]')):[]
  }
  let pendingMessages53=true
  const changedRows53=new Set()
  function inspectAdded53(records){
    if(!roomKey||pendingMessages53)return
    for(const r of records){
      if(r.type!=='childList'||!r.target.closest||r.target.closest('[data-message-prose],#bj-tray,[data-component=InputArea]'))continue
      const row=r.target.closest(msg53)
      if(row){changedRows53.add(row);continue}
      for(const n of r.addedNodes){
        if(n.nodeType!==1||n.matches('.bj53-more,svg'))continue
        if(n.matches(msg53))changedRows53.add(n)
        else if(n.childElementCount&&n.closest('[data-component=ChatView]'))for(const m of all(msg53,n))changedRows53.add(m)
        else if(n.matches('[data-component=ChatView]')||q('[data-component=ChatView]',n))pendingMessages53=true
      }
    }
  }
  // 5.17 • Read-only summaries scoped to the open room. No prompt or connection changes.
  paths.bj67Won='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M6.25 8.2l3.1 7.6L12 9.5l2.65 6.3 3.1-7.6M5.5 11h13'
  function cat67(){
    // Original paper stamp. No external image, network or font required.
    const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('class','bj67-cat');svg.setAttribute('viewBox','0 0 48 48');svg.setAttribute('aria-hidden','true')
    const draw=(d,fill='none',stroke='#865437',w=2.2)=>{
      const p=doc.createElementNS(svg.namespaceURI,'path')
      for(const [a,b] of Object.entries({d,fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(a,b)
      svg.append(p)
    }
    draw('M8 27 Q5 11 9.5 14.2 L18 20 Q24 18.3 29 20 L36.5 15.5 Q40 14 37 27 Q43 41 24 42 Q3 42 8 27Z','#fff9ec')
    draw('M10.2 18 L11.6 24 L15.5 21.9Z M35 19 L34 24 L31 22Z','#f2b4a6','none')
    draw('M16.2 30v1.6m13.5-1.6v1.6','none','#73452d',3.4)
    draw('M20.7 34Q22 35.7 23 33.4Q24 35.7 25.5 34M22.5 32.9h1','none','#804b34',1.4)
    draw('M11.8 34h2.3m17.6 0h2.3','none','#f2b4a6',2.6)
    draw('M16 18Q22 1.5 34 7 Q40 9 42 16 Q36 12 33 14 L33 19Z','#c63537','#873d32',1.7)
    draw('M16 15 Q23 13.7 33 17Q37 18.6 34 22.1Q33.2 23.6 30 22 Q24 20 16 21Q12 21 13.3 17 Q14 15.5 16 15Z M45 16.7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0','#fffdf5','#a57450',1.6)
    return svg
  }
  function rate67(){
    try{const n=Number(localStorage.getItem('byeolji.receipt.usdkrw')?.replaceAll(',',''));if(n>0&&n<1e6)return n}catch{}
    return 1334.75 // user's last displayed USD/KRW rate; adjustable, not a live quote
  }
  // Recorded cost is final. A reference figure is only used for the crossed-out price.
  const compareKey68='byeolji.receipt.showCarbonStandard'
  function compare68(){
    try{return (localStorage.getItem(compareKey68)??localStorage.getItem('byeolji.receipt.carbonFlexEstimate'))!=='off'}
    catch{return false}
  }
  const isCarbon67=model=>/^(?:google\/)?gemini-4-carbon(?:[:-][\w-]+)?$|^carbon(?: flex)?$/i.test(model||'')
  function comparison68(rec,usage,metrics,label,write){
    if(!/^(?:google\/)?gemini-4-carbon(?:[:-]flex)?$|^carbon(?: flex)?$/i.test(label))return
    const raw=usage.provider_raw||{}
    const provider=String(metrics.provider||'').toLowerCase()
    const tier=String(raw.service_tier||usage.service_tier||metrics.serviceTier||'').toLowerCase()
    if((provider&&!provider.includes('openrouter'))||(tier&&!['flex','auto'].includes(tier))||raw.is_byok||write>0)return
    const {input,cached,output,cost}=rec
    if(![input,cached,output].every(Number.isSafeInteger)||input<cached||!(cost>0))return
    // OpenRouter Carbon USD per million, as of 2026-12-27. Cache hits are part of input.
    // Suppress the comparison if pricing changes or the saved amount includes other charges.
    const fresh=input-cached
    const flex=(fresh*2+cached*.1+output*10)/1e6
    if(Math.abs(cost-flex)>Math.min(.0000051,flex*.02))return
    return (fresh*4+cached*.2+output*20)/1e6
  }
  const clock67=new Intl.DateTimeFormat('ko-KR',{year:'2-digit',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})
  function record67(m){
    const u=atSwipe61(m,'usage')||{},raw=u.provider_raw||{},metrics=atSwipe61(m,'generationMetrics')||{}
    const pick=(...vals)=>vals.find(n=>Number.isFinite(n)&&n>=0)
    const rec=metrics61(m)
    const write=pick(...[raw,u].flatMap(y=>[y.cache_creation_input_tokens,y.cache_write_tokens,y.prompt_tokens_details?.cache_write_tokens,y.input_tokens_details?.cache_write_tokens]))
    const label=String(metrics.model||raw.model||m.extra?.model||'').trim().slice(0,150)
    const model=isCarbon67(label)?'Carbon':label.split('/').pop()||'메시지 영수증'
    const when=millis54(m.swipe_dates?.[m.swipe_id??0]||m.send_date||m.created_at)
    const date=new Date(when)
    const at=when>0&&Number.isFinite(+date)?clock67.format(date):''
    const clock=at?[String(date.getFullYear()).padStart(4,'0'),pad54(date.getMonth()+1),pad54(date.getDate())].join('.')+' '+rec.stamp.slice(0,5):''
    const standard=comparison68(rec,u,metrics,label,write)
    return {...rec,write,model,at,clock,standard,slot:m.swipe_id??0}
  }
  let paper67=null,receiptFrame67=0,later67=0,dirty67=true
  const lines67=new Set(),recent67=new Map(),pages67=new Map()
  const fmt67=n=>Number.isFinite(n)?n.toLocaleString('ko-KR'):'—'
  const usd67=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:4,maximumFractionDigits:8})
  const grapheme67=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ko',{granularity:'grapheme'}):null
  function countText67(value){
    const str=value.replace(/\r\n?/g,'\n').replace(/[\u200b\uFEFF]/g,'').trim()
    if(!grapheme67||!/[\u0300-\u036F\u200d\uFE0F\uD800-\uDFFF\u1100-\u11FF]/.test(str))return Array.from(str).length
    let n=0
    for(const part of grapheme67.segment(str))n++
    return n
  }
  function visibleText67(card,cards=[]){
    // Count rendered prose including spaces, not token estimates or hidden reasoning.
    const body=q('[data-component=MessageContent]',card)||card
    const prose='[data-message-prose],[class*=markdownContent],[class*=messageText],[class*=prose]:not([class*=proseItalic],[class*=proseDialogue],[class*=proseImage])'
    const elements=all(prose,body).filter(n=>!n.parentElement?.closest(prose)&&n.getClientRects().length)
    const text=elements.map(n=>n.innerText||'')
    for(const n of all(island60,body)){
      if(!n.shadowRoot||n.parentElement?.closest(island60)||!n.getClientRects().length)continue
      const nodes=Array.from(n.shadowRoot.children).filter(x=>x.getClientRects().length)
      const content=nodes.map(x=>x.innerText||'').join('\n').trim()
      if(content)text.push(content)
    }
    if(cards.length){
      const extra=text.filter(Boolean).join('\n')
      const additions=cards.filter(c=>c.src.hasAttribute('data-bj69-source')||!extra.includes(c.key)).map(c=>c.key)
      return [extra,...additions].filter(Boolean).join('\n')
    }
    if(text.join('').trim())return text.filter(Boolean).join('\n')
    if(body!==card){
      const visible=(q('[class*=longMessageBody]',body)||body).innerText
      if(visible?.trim())return visible
    }
    try{return ctx.messages?.getContent?.(card.dataset.messageId)||''}catch{return ''}
  }
  function readRecent67(limit=50){
    if(!dirty67)return
    dirty67=false
    const id=currentId()
    if(!id)return
    try{
      const records=ctx.messages?.getRecent?.(limit)||[]
      for(const m of records)if(m?.id&&(!m.chat_id||m.chat_id===id)&&!m.is_user&&!m.is_system){
        if(recent67.size>=220)recent67.delete(recent67.keys().next().value)
        recent67.set(m.id,record67(m))
      }
    }catch{}
  }
  function receiptSource67(card){
    return q('.lv-receipt-bridge button.mari-token-receipt-message-button,.lv-receipt-bridge .mari-message-actions button',card)
  }
  function index67(card){
    const index=q('.lv-receipt-bridge[data-index]',card)?.dataset.index
    const pill=q('[class*=metaPill] [class*=metaSegment]',card)?.textContent?.trim()
    if(index!=null&&/^\d+$/.test(index))return Number(index)
    if(/^#\d+$/.test(pill||''))return Number(pill.slice(1))
    return null
  }
  function data67(card){
    const id=card.dataset.messageId,rec=recent67.get(id)||pages67.get(id)
    const slot=q('.lv-receipt-bridge .mari-message-swipes input',card)?.value
    if(slot&&rec&&rec.slot!==Number(slot)-1)return
    return rec
  }
  function fillLine67(card){
    const line=q('.bj67-line',card)
    if(!line||!card.isConnected)return
    const item=data67(card)
    const cards=cards69(card,true)
    const value=visibleText67(card,cards)
    const n=typeof value==='string'?countText67(value):0
    const label=q('.bj67-data',line)
    const clock=item?.clock||q('.lv-receipt-time',card)?.textContent?.trim()
    setText(label,[clock,n?fmt67(n)+'자':''].filter(Boolean).join('  ·  '))
    label.title=[clock?'답변 시각 '+clock:'','본문 글자 수 (공백 포함)'].filter(Boolean).join(' · ')
  }
  function makeLine67(card){
    const line=node('div','bj67-line')
    const coin=iconKey('bj67Won','메시지 영수증',e=>{
      e.stopPropagation()
      if(paper67?.anchor===coin){closeTicket67();return}
      showTicket67(card,coin)
    },'bj67-money')
    coin.setAttribute('aria-haspopup','dialog');coin.setAttribute('aria-expanded','false')
    line.append(node('span','bj67-data'),coin)
    if(!recent67.has(card.dataset.messageId))dirty67=true
    return line
  }
  function queueInfo67(card){
    if(!roomKey||!alive||card?.dataset.part!=='character')return
    lines67.add(card)
    if(!receiptFrame67)receiptFrame67=requestAnimationFrame(()=>{
      receiptFrame67=0
      const hasOlder=Array.from(lines67).some(c=>!recent67.has(c.dataset.messageId)&&c.isConnected&&c.parentElement?.lastElementChild!==c)
      readRecent67(hasOlder?200:50)
      for(const c of lines67)fillLine67(c)
      lines67.clear()
    })
  }
  function inspectReceipts67(records){
    if(!roomKey)return
    for(const r of records){
      const t=r.target.nodeType===1?r.target:r.target.parentElement
      if(!t||!t.closest||t.closest('.bj67-line,#bj67-paper'))continue
      if(t.closest('[data-message-prose]'))queueInfo67(t.closest(msg53))
      if(!dirty67&&t.closest('.lv-receipt-bridge'))dirty67=true
    }
  }
  function listenReceipts67(){
    const status=new MutationObserver(records=>{
      for(const r of records)if(r.target.matches(msg53)){
        changedRows53.add(r.target);dirty67=true;schedule()
      }
    })
    status.observe(doc.body,{subtree:true,attributes:true,attributeFilter:['data-part','data-message-id']})
    unsubs.push(()=>status.disconnect())
    for(const key of ['MESSAGE_EDITED','MESSAGE_SWIPED','MESSAGE_DELETED','GENERATION_ENDED','GENERATION_METRICS_READY']){
      try{
        const off=ctx.events?.on?.(key,payload=>{
          if(!alive||!roomKey||payload?.chatId&&payload.chatId!==currentId())return
          const mid=payload?.messageId||payload?.message?.id
          if(key==='GENERATION_ENDED'||key==='GENERATION_METRICS_READY'||key==='MESSAGE_SWIPED')queueChapter68()
          if(!mid||mid===paper67?.id)closeTicket67()
          if(mid){pages67.delete(mid);recent67.delete(mid)}
          else {pages67.clear();recent67.clear()}
          dirty67=true;pendingMessages53=true;schedule()
          clearTimeout(later67)
          later67=setTimeout(()=>{
            if(!roomKey||!alive)return
            dirty67=true
            for(const card of all(msg53))if(!mid||card.dataset.messageId===mid)queueInfo67(card)
          },280)
        })
        if(typeof off==='function')unsubs.push(off)
      }catch{}
    }
  }
  function resetPaper67(){
    closeTicket67()
    clearTimeout(later67)
    if(receiptFrame67)cancelAnimationFrame(receiptFrame67)
    receiptFrame67=0;dirty67=true
    lines67.clear();recent67.clear();pages67.clear()
  }
  function position67(){
    const item=paper67
    if(!item)return
    const {card,anchor,wrap,body}=item
    if(!anchor.isConnected||card.dataset.messageId!==item.id){closeTicket67();return}
    const box=anchor.getBoundingClientRect(),vv=window.visualViewport
    const x=vv?.offsetLeft||0,y=vv?.offsetTop||0,w=vv?.width||innerWidth,h=vv?.height||innerHeight
    if(box.bottom<y||box.top>y+h){closeTicket67();return}
    wrap.style.width=Math.min(222,Math.max(100,w-22))+'px'
    body.style.maxHeight=Math.max(90,h-32)+'px'
    const width=wrap.offsetWidth,height=wrap.offsetHeight
    const up=box.top-height-6,down=box.bottom+6
    const top=up>=y+10?up:down+height<=y+h-10?down:Math.max(y+10,Math.min(up,y+h-height-10))
    wrap.style.left=Math.round(Math.max(x+10,Math.min(x+w-width-10,box.right+12-width)))+'px'
    wrap.style.top=Math.round(top)+'px'
  }
  function closeTicket67(restore=false){
    const t=paper67
    if(!t)return
    paper67=null;t.life.abort();t.resize?.disconnect()
    t.wrap.remove();t.anchor.setAttribute('aria-expanded','false');t.anchor.removeAttribute('aria-controls')
    if(restore&&t.anchor.isConnected)t.anchor.focus({preventScroll:true})
    if(alive)schedule()
  }
  function nativeReceipt67(card){
    const b=receiptSource67(card)
    if(!b)return
    closeTicket67()
    b.click()
  }
  function drawTicket67(item,rec,waiting=false){
    const {card,body}=item
    body.replaceChildren()
    const head=node('div','bj67-head'),actions=node('div','bj67-corner')
    const name=node('strong','',rec?.model||(waiting?'불러오는 중…':'메시지 영수증'))
    name.id='bj67-model'
    head.append(cat67(),name)
    if(rec?.at)head.append(node('time','',rec.at))
    const prefs=node('section','bj67-pref')
    prefs.hidden=true
    const gear=iconKey('settings','원화 환산 및 영수증 상세',()=>{
      prefs.hidden=!prefs.hidden
      gear.setAttribute('aria-expanded',String(!prefs.hidden))
      position67()
      if(!prefs.hidden)body.scrollTop=body.scrollHeight
    },'bj67-gear')
    gear.setAttribute('aria-expanded','false')
    actions.append(gear,iconKey('bj52Close','영수증 닫기',()=>closeTicket67(true),'bj67-dismiss'))
    body.append(actions,head)
    if(!rec||[rec.input,rec.output,rec.cost,rec.cached,rec.write].every(v=>v==null)){
      if(!waiting){
        body.append(node('div','bj67-pref','이 답변에는 저장된 사용량 정보가 없어요.'))
        const actions=node('div','bj67-pref')
        if(receiptSource67(card))actions.append(button('원본 영수증',()=>nativeReceipt67(card),'bj67-original'))
        actions.append(button('이 채팅 총영수증',()=>{closeTicket67();if(roomKey===location.pathname)openReceipt63()},'bj67-total'))
        body.append(actions)
      }
      gear.style.visibility='hidden'
      position67()
      return
    }
    const dl=node('dl','bj67-rows')
    for(const [label,value] of [['입력 토큰',rec.input],['캐시 읽기',rec.cached],['캐시 쓰기',rec.write],['출력 합계',rec.output]]){
      dl.append(node('dt','',label),node('dd','',fmt67(value)))
    }
    for(const [label,value] of [['추론',rec.reasoning],['본문 출력',rec.visible]]){
      dl.append(node('dt','bj71-part',label),node('dd',value==null?'bj71-unknown':'',value==null?'미기록':fmt67(value)))
    }
    const total=node('div','bj67-sum'),desc=node('span'),old=node('s'),price=node('strong')
    const raw=node('small'),rate=node('input'),rateLabel=node('label','','1달러 환율'),compare=node('input')
    const toggle=node('label','','표준가 비교 표시')
    const note=node('small')
    total.append(desc,old,price)
    body.append(dl,total,prefs)
    const paint=()=>{
      const fx=Number(rate.value.replaceAll(',','').trim())
      const valid=Number.isFinite(fx)&&fx>0&&fx<1000000
      const money=n=>valid?'₩'+fmt67(Math.round(n*fx)):usd67(n)
      price.textContent=rec.cost==null?'미기록':money(rec.cost)
      old.hidden=!compare.checked||rec.standard==null||!valid||money(rec.standard)===price.textContent
      old.textContent=old.hidden?'':money(rec.standard)
      if(!old.hidden)old.title='표준 단가로 계산한 비교 금액'
      desc.textContent='합계'
      price.classList.toggle('bj67-none',rec.cost==null||price.textContent.length>9)
      note.textContent=rec.standard!=null?'기록 금액이 Flex 단가와 일치해요. '+(old.hidden?'추가 할인 없이 표시해요.':'취소선은 비교용 표준가예요.'):'저장된 비용을 그대로 표시해요.'
      return valid
    }
    if(rec.cost!=null){
      raw.textContent='기록 금액  '+usd67(rec.cost)
      rate.type='text';rate.inputMode='decimal';rate.value=String(rate67());rate.maxLength=10;rate.setAttribute('aria-label','1달러당 원화 환율')
      rateLabel.append(rate)
      rate.addEventListener('input',()=>{
        if(paint())try{localStorage.setItem('byeolji.receipt.usdkrw',rate.value)}catch{}
      })
      rate.addEventListener('blur',()=>{if(!paint()){rate.value=String(rate67());paint()}})
      prefs.append(raw,rateLabel)
      if(rec.standard!=null){
        compare.type='checkbox';compare.checked=compare68()
        compare.addEventListener('change',()=>{
          try{localStorage.setItem(compareKey68,compare.checked?'on':'off')}catch{}
          paint()
        })
        toggle.append(compare);prefs.append(toggle)
      }
      prefs.append(note)
    }
    paint()
    if(rec.input!=null&&rec.cached!=null)prefs.append(node('small','','입력 토큰은 캐시 읽기를 포함해요.'))
    prefs.append(node('small','',rec.reasoning==null?
      '저장된 사용량으로는 추론과 본문을 구분할 수 없어요.':
      '본문 출력은 출력 합계에서 추론을 뺀 값이에요. 상태창이나 장면 계획처럼 화면에서 숨긴 출력도 포함해요.'))
    if(receiptSource67(card))prefs.append(button('원본 영수증 열기',()=>nativeReceipt67(card),'bj67-original'))
    prefs.append(button('이 채팅 총영수증',()=>{
      closeTicket67()
      if(roomKey===location.pathname)openReceipt63()
    },'bj67-total'))
    position67()
  }
  async function showTicket67(card,anchor){
    if(!alive||!roomKey||roomKey!==location.pathname||dialogNode.open||!card.isConnected)return
    closeTicket67()
    const id=card.dataset.messageId,room=currentId()
    const wrap=node('section'),body=node('div','bj67-body'),life=new AbortController()
    wrap.id='bj67-paper';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-labelledby','bj67-model')
    wrap.tabIndex=-1;wrap.append(body)
    anchor.setAttribute('aria-expanded','true');anchor.setAttribute('aria-controls',wrap.id)
    doc.body.append(wrap)
    const item=paper67={life,id,card,wrap,anchor,body}
    const opts={signal:life.signal,capture:true}
    doc.addEventListener('pointerdown',e=>{
      if(!wrap.contains(e.target)&&!anchor.contains(e.target))closeTicket67()
    },opts)
    doc.addEventListener('focusin',e=>{
      if(!wrap.contains(e.target)&&!anchor.contains(e.target))closeTicket67()
    },opts)
    doc.addEventListener('scroll',e=>{
      if(!wrap.contains(e.target))position67()
    },opts)
    window.addEventListener('resize',position67,opts)
    window.visualViewport?.addEventListener('resize',position67,opts)
    window.visualViewport?.addEventListener('scroll',position67,opts)
    if(typeof ResizeObserver==='function'){
      item.resize=new ResizeObserver(position67)
      item.resize.observe(body)
    }
    dirty67=true;readRecent67()
    let rec=data67(card)
    const need=(!rec||rec.cost==null&&rec.input==null&&rec.output==null)&&room&&ctx.chats?.getMessages
    drawTicket67(item,rec,!!need)
    wrap.focus({preventScroll:true})
    if(!need||item!==paper67)return
    try{
      const index=index67(card)
      const opts=index==null?{tail:true,limit:32}:{offset:Math.max(0,index-2),limit:5}
      const page=await ctx.chats.getMessages(room,opts)
      if(!alive||paper67!==item||currentId()!==room||card.dataset.messageId!==id)return
      const m=page?.data?.find(m=>m.id===id&&(!m.chat_id||m.chat_id===room)&&!m.is_user&&!m.is_system)
      if(m){
        if(pages67.size>=50)pages67.delete(pages67.keys().next().value)
        pages67.set(id,record67(m));recent67.delete(id);rec=data67(card)
        fillLine67(card)
      }
    }catch{}
    if(paper67===item)drawTicket67(item,rec)
  }

  function decorateLog53(view){
    const rows=pendingMessages53?all(msg53,view):changedRows53
    pendingMessages53=false
    for(const card of rows){
      if(!card.isConnected)continue
      trackSwipe56(card)
      const footer=q(':scope > [class*=bubble]',card)||q('[data-spindle-mount=message_footer]',card)?.parentElement
      let more=q('.bj53-more',card)
      let line=q('.bj67-line',card)
      const reply=footer&&card.dataset.part==='character'&&!card.matches('[class*=selectMode]')&&!q('[data-component=MessageEditArea]',card)
      if(!reply&&seen69.has(card))cards69(card,false)
      if(!reply&&line){line.remove();line=null}
      if(!footer){more?.remove();continue}
      if(!msgButtons53(card).length){more?.remove();more=null}
      else if(!more){
        more=iconKey('more','메시지 메뉴',e=>{
          e.stopPropagation()
          if(!dialogNode.open&&card.isConnected)logMenu53(card)
        },'bj53-more')
        more.setAttribute('aria-haspopup','dialog')
        more.setAttribute('aria-controls','bj-tray')
      }
      if(reply){
        if(!line)line=makeLine67(card)
        if(more&&more.parentElement!==line)line.append(more)
        if(footer.lastElementChild!==line)footer.append(line)
        queueInfo67(card)
      }else if(more&&footer.lastElementChild!==more)footer.append(more)
    }
    changedRows53.clear()
  }
  // Generate the menu only on demand. Reuse the original actions even for copy, fork and deletion.
  function logMenu53(card){
    const id=card.dataset.messageId
    const sheet=node('section','bj53-sheet'), list=node('div','bj53-list'), cap=node('div','bj-tray-head')
    const title=node('h2','','메시지 메뉴')
    title.id='bj-tray-name'
    cap.append(title,iconKey('bj52Close','닫기',closeSheet,'bj-dismiss'))
    sheet.append(cap,list)
    const native=msgButtons53(card)
    if(!native.length)return
    const swipes=q(':scope > [class*=bubble] > [data-component=SwipeControls]',card)
    const nav=new Map()
    if(swipes&&!swipes.getClientRects().length){
      const [prev,next]=all(':scope > button',swipes)
      const parts=q(':scope > span',swipes)?.textContent.match(/\d+/g)||[]
      if(liveBtn(prev))nav.set(prev,'이전 응답')
      if(liveBtn(next))nav.set(next,parts.length===2&&parts[0]===parts[1]?'응답 다시 생성':'다음 응답')
      native.splice(2,0,...nav.keys())
    }
    for(const original of native){
      const label=nav.get(original)||original.title||nativeLabel(original)||'추가 기능'
      const glyph=q('svg',original)
      const danger=/삭제|delete/i.test(label)||glyph?.matches('[class*=trash]')
      const b=button('',()=>{
        const active=card.isConnected&&card.dataset.messageId===id&&card.contains(original)&&liveBtn(original)
        closeSheet()
        if(active)original.click()
        else if(roomKey)notifyRoom('메시지가 변경됐어요. 메뉴를 다시 열어 주세요.')
        schedule()
      },'bj53-item')
      b.disabled=!liveBtn(original)
      if(danger)b.classList.add('bj53-danger')
      const g=glyph?.cloneNode(true)||icon('more')
      g.removeAttribute('id');g.setAttribute('aria-hidden','true')
      b.append(g,node('span','',label));list.append(b)
    }
    peekOff()
    dialogNode.setAttribute('bj53-message','')
    dialogNode.replaceChildren(sheet)
    dialogNode.showModal()
    dialogNode.scrollTop=0
    schedule()
  }
  function openRoomPresets(){
    if(!canRead())return
    peekOff()
    const target=entries().find(t=>t.id==='loom')
    if(target){openTab('loom',target);return}
    const variables=getButton('promptVariables')
    if(liveBtn(variables))variables.click()
    else notifyRoom('프리셋 탭을 찾지 못했어요. 설정에서 프리셋을 표시해 주세요.')
  }
  // The preset editor and the reasoning editor have different host tab IDs (loom / presets).
  const route53=id=>all(tabSel).find(b=>b.dataset.tabId===id)
  const pane53=()=>q(drawer+' [data-spindle-mount=drawer_header_actions]')?.parentElement?.parentElement
  const stack53=()=>q(drawer+' .connections-stack')
  const isReason53=()=>isOpen()&&!stack53()&&!!(q(drawer+' [name="reasoning-effort"]')||route53('presets')?.matches('[class*=tabBtnActive]'))
  let reasonFromList=false,header53=null,restoreScroll53=0,returnList53=false
  const switch53=node('div','bj53-switch'), actions53=node('div','bj53-top-actions')
  const modelTab53=button('연결',()=>selectPage53('connections'),'bj53-tab')
  const thinking53=button('추론',()=>selectPage53('presets'),'bj53-tab')
  switch53.append(modelTab53,thinking53)
  const reasonModel53=node('span','bj53-current')
  const vars53=button('프롬프트 변수',()=>{
    const b=getButton('promptVariables')
    if(liveBtn(b))b.click()
  },'bj53-vars')
  function editing53(stack){
    return !!q('[class*=formActions],input[type=password],form,[class*=collection] input:not([type=checkbox],[type=hidden],[type=radio],[type=file],[type=range])',stack)
  }
  function selectPage53(id){
    const trigger=route53(id)
    if(!trigger||trigger.disabled)return
    if(id==='presets'){
      if(!stack53())return
      if(editing53(stack53())){
        thinking53.title='연결 편집을 저장하거나 취소한 뒤 열어 주세요'
        return
      }
      restoreScroll53=header53?.nextElementSibling?.scrollTop||0
      reasonFromList=true
    }else{
      if(stack53())return
      returnList53=reasonFromList
      reasonFromList=false
    }
    trigger.click();schedule()
  }
  function resetHeader53(){
    bindConnections53(null)
    header53?.removeAttribute('bj53-tabs')
    header53?.removeAttribute('bj53-preset')
    for(const n of [switch53,actions53,vars53,reasonModel53])n.remove()
    header53=null
  }
  function back53(e){
    if(!reasonFromList||!isReason53()||!header53||!e.target.closest)return
    if(e.target.closest('button')===header53.lastElementChild){
      e.stopImmediatePropagation();e.preventDefault();selectPage53('connections')
    }
  }
  doc.addEventListener('click',back53,true)
  function drawCreates53(bar,here){
    if(!bar){if(here.childElementCount)here.replaceChildren();here._bj53bar=null;return}
    const buttons=all('button',bar)
    const sig=buttons.map(b=>nativeLabel(b)+':'+!!b.disabled).join('|')
    if(here._bj53bar===bar&&here._bj53sig===sig&&buttons.every((b,i)=>here.children[i]?._bj53native===b))return
    here._bj53sig=sig;here._bj53bar=bar
    here.replaceChildren()
    for(const action of buttons){
      const name=nativeLabel(action)
      const proxy=button('',()=>{
        if(action.isConnected&&liveBtn(action)){
          action.click()
          if(here===actions53&&header53?.nextElementSibling)header53.nextElementSibling.scrollTop=0
          schedule()
        }
      },'bj53-create')
      proxy._bj53native=action
      proxy.append(q('svg',action)?.cloneNode(true)||icon('other'))
      proxy.title=name;proxy.setAttribute('aria-label',name)
      proxy.disabled=action.disabled;here.append(proxy)
    }
    bar.toggleAttribute('bj53-proxied',!!buttons.length)
  }
  function section53(s){
    const title=q(':scope > h3',s)
    if(!title)return
    let fold=q(':scope > .bj53-fold',s)
    if(!fold){
      fold=button('',()=>{
        const open=fold.getAttribute("aria-expanded")!=="true"
        s.toggleAttribute("bj53-expanded",open)
        s.toggleAttribute("bj53-closed",!open&&!!s.closest("[bj53-searching]"))
        fold.setAttribute('aria-expanded',String(open))
      },'bj53-fold')
      fold.append(node('span','',title.textContent),icon('bj53Down'))
      fold.setAttribute('aria-expanded','false')
      s.prepend(fold)
    }
    const toolbar=q('[class*=toolbar]:has([class*=createBtn])',s)
    if(toolbar){
      let block=q(':scope > .bj53-extra',s)
      if(!block){block=node('div','bj53-extra');s.insertBefore(block,title)}
      drawCreates53(toolbar,block)
    }
  }
  paths.bj53Down='m6 9 6 6 6-6'
  let watchingStack53=null
  const watchConnections53=new MutationObserver(schedule)
  function bindConnections53(stack){
    if(watchingStack53===stack)return
    if(watchingStack53)delete watchingStack53._bj53query
    watchConnections53.disconnect()
    watchingStack53=stack
    if(stack)watchConnections53.observe(stack,{subtree:true,attributes:true,attributeFilter:['hidden','disabled'],characterData:true})
  }
  function labelConnections53(stack){
    for(const meta of all('[data-component=ConnectionItem] [class*=itemMeta]',stack)){
      const full=meta.textContent.trim()
      // Keep provider and full ID in the host DOM. Shorten only the secondary line.
      const match=/^openrouter\s+\/\s+(?:[^/\s]+\/)?(.+)$/i.exec(full)
      if(!match){meta.removeAttribute('bj53-label');continue}
      if(meta.getAttribute('bj53-label')!==match[1])meta.setAttribute('bj53-label',match[1])
    }
  }
  function search53(){
    const stack=stack53()
    if(!stack)return
    const query=q(':scope > input,:scope > :first-child input',stack)?.value?.trim()||''
    const changed=stack._bj53query!==query
    stack._bj53query=query
    if(stack.hasAttribute('bj53-searching')!==!!query)stack.toggleAttribute('bj53-searching',!!query)
    for(const s of all(':scope > section',stack)){
      const fold=q('.bj53-fold',s)
      if(!fold)continue
      const hasMatch=!!query&&!!q('[class*=entry]:not([hidden]),[data-connection-placement=recent]>div:not([hidden])',s)
      s.toggleAttribute('bj53-hit',!!query&&hasMatch)
      if(changed||!query)s.removeAttribute('bj53-closed')
      const forced=!!query&&hasMatch&&!s.hasAttribute('bj53-closed')
      fold.setAttribute('aria-expanded',String(forced||s.hasAttribute('bj53-expanded')))
    }
  }
  const onSearch53=e=>{if(e.target.closest?.('.connections-stack'))schedule()}
  doc.addEventListener('input',onSearch53,true)
  function reasonFields53(){
    const area=q(drawer+' [class*=reasoningContent]')
    if(!area)return
    const effort=q('select[name=reasoning-effort]',area)?.parentElement
    const api=q(':scope > [class*=tagRow] + [class*=toggleRow] + [class*=toggleRow]',area)
    if(!effort||!api)return
    api.setAttribute('bj53-api','')
    effort.setAttribute('bj53-effort','')
    let toggle=q('.bj53-more-reason',area)
    if(!toggle){
      toggle=button('',()=>{
        const open=area.toggleAttribute('bj53-expanded')
        toggle.setAttribute('aria-expanded',String(open))
      },'bj53-more-reason')
      toggle.append(node('span','','세부 설정'),icon('bj53Down'))
      toggle.setAttribute('aria-expanded','false')
      area.append(toggle)
    }
  }
  function syncPanels53(){
    const head=isOpen()&&pane53()
    if(!head){
      resetHeader53();reasonFromList=false;returnList53=false
      return
    }
    if(head!==header53){resetHeader53();header53=head}
    const controls=head.querySelector('[data-spindle-mount=drawer_header_actions]')?.parentElement
    const main=q(':scope > [class*=panelHeaderMain]',head)
    const stack=stack53()
    bindConnections53(stack)
    const reason=isReason53()
    const loom=route53('loom')?.matches('[class*=tabBtnActive]')
    if(!controls||!main)return
    if(!stack&&!reason){
      switch53.remove();actions53.remove();reasonModel53.remove();head.removeAttribute('bj53-tabs')
      if(loom&&liveBtn(getButton('promptVariables'))&&roomKey){
        if(vars53.parentElement!==controls)controls.append(vars53)
        head.toggleAttribute('bj53-preset',true)
      }else{vars53.remove();head.removeAttribute('bj53-preset')}
      return
    }
    vars53.remove();head.removeAttribute('bj53-preset')
    if(switch53.parentElement!==main)main.prepend(switch53)
    head.setAttribute('bj53-tabs',reason?'reason':'connections')
    modelTab53.setAttribute('aria-pressed',String(!reason));thinking53.setAttribute('aria-pressed',String(reason))
    modelTab53.disabled=!route53('connections')
    thinking53.disabled=!route53('presets')||!!(stack&&editing53(stack))
    thinking53.title=thinking53.disabled?'편집을 저장하거나 취소한 뒤 추론 설정을 열어 주세요':'현재 연결의 추론 설정 열기'
    if(reason){
      actions53.remove()
      if(reasonModel53.parentElement!==controls)controls.append(reasonModel53)
      setText(reasonModel53,activeModel()?modelTitle(activeModel()):'')
      reasonFields53()
      return
    }
    reasonModel53.remove()
    if(actions53.parentElement!==controls)controls.append(actions53)
    const bar=all('[class*=toolbar]:has([class*=createBtn])',stack).find(b=>!b.closest('.connections-stack > section'))
    drawCreates53(bar,actions53)
    for(const s of all(':scope > section',stack))section53(s)
    labelConnections53(stack)
    search53()
    if(returnList53&&bar){returnList53=false;head.nextElementSibling.scrollTop=restoreScroll53}
  }
  function dispose53(){
    resetHeader53()
    doc.removeEventListener('input',onSearch53,true)
    doc.removeEventListener('click',back53,true)
    changedRows53.clear()
    for(const n of all('.bj67-line,.bj53-more,.bj53-fold,.bj53-extra,.bj53-more-reason'))n.remove()
    for(const attr of ['bj53-label','bj53-proxied','bj53-expanded','bj53-api','bj53-effort','bj53-searching','bj53-hit','bj53-closed']){
      for(const n of all('['+attr+']'))n.removeAttribute(attr)
    }
  }

  function syncReader(m){
    const view=isChat()&&q('[data-component=ChatView]')
    const room=!m&&view&&typeof dialogNode.showModal==='function'?location.pathname:''
    if(room!==roomKey){
      pendingMessages53=true
      floatingClose57()?.click()
      closePortrait57()
      endRoomUI()
      if(room)restoreSize(currentId())
      clearTimeout(editorTimer)
      peekOff();endFloat();unmountChips()
      gesture=null;pendingName=null;selectedName=selectedId=''
      roomKey=room
      reconcileRoom68()
    }
    attr('bj-reader',!!room)
    if(paper67&&(!paper67.anchor.isConnected||!room||paper67.card.dataset.messageId!==paper67.id))closeTicket67()
    if(!room){bindWatch(null,null,null);if(!edge.hidden)edge.hidden=true;return}
    const area=q(composerSel,view)||q(composerSel)
    const slot=area&&q('[data-composer-popover]',area)
    const actions=area&&q(chatTools)
    const tab=q(portraitSel)
    bindWatch(slot,actions,tab)
    mountViews62()
    syncPortrait57(tab)
    if(pendingMessages53||changedRows53.size)decorateLog53(view)
    refreshChips(area)
    updateFloat(slot)
    const obscured=!!(isOpen()||q(dlgSel)||q('[bj-preferences]')||requested57||editorModal57()||dialogNode.open||popup||q('dialog[open]:not(#bj-tray),[role=dialog][aria-modal=true]'))
    updateRails(view,area,obscured)
    if(obscured||sideKey)peekOff()
    // Leave the layout stable when a sheet opens, including on small screens.
    edge.hidden=false
    edge.setAttribute('aria-expanded',String(dialogNode.open))
    model.b.setAttribute('aria-expanded',String(popupId==='connections'))
    person.b.setAttribute('aria-expanded',String(popupId==='addons'||popupId==='persona'))
  }

  // Ignore text selection, long press, controls, ordinary scrolling and multi-touch.
  function readerDown(e){
    gesture=null
    if(!canRead()||paper67||e.button!==0||e.isPrimary===false)return
    const el=e.target
    if(e.composedPath?.().some(n=>n?.hasAttribute?.('bj62-photo')))return
    if(el?.closest?.('.bj69-deck')||!el?.closest?.('[data-component=ChatView]')||el.closest('button,a,input,textarea,select,summary,video,audio,iframe,[contenteditable=true],[role=button],[role=dialog],[data-component=InputArea],[data-select-mode=true],[class*=panelOuterMobile],[class*=portraitBackdrop]'))return
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,moved:false}
  }
  function readerMove(e){
    const g=gesture
    if(!g||g.id!==e.pointerId)return
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>10)g.moved=true
  }
  function readerUp(e){
    const g=gesture
    gesture=null
    if(!g||g.id!==e.pointerId||!canRead()||e.timeStamp-g.t>480)return
    if(doc.getSelection?.()?.isCollapsed===false)return
    const dx=e.clientX-g.x,dy=e.clientY-g.y
    const pull=g.y<=86&&dy>=42&&Math.abs(dx)<dy*.65
    const tap=!g.moved&&Math.hypot(dx,dy)<11&&e.timeStamp-g.t<=325
    if(pull)peek()
    else if(tap){if(root.hasAttribute('bj-peek'))peekOff();else peek()}
  }
  function readerClick(e){
    if(!popup||!e.isTrusted)return
    if(popup.contains(e.target)){
      if(popupId==='persona'){
        const target=e.target.closest?.('button')
        const name=target&&q('[class*=personaNameGroup]>span:first-child',target)?.textContent.trim()
        if(name)pendingName={name,time:Date.now()}
      }
      return
    }
    if(pair.contains(e.target)||marks67.some(key=>key.contains(e.target))||model.b.contains(e.target))return
    const overlay=popup.hasAttribute('bj5-top-layer')
    if(overlay){e.stopPropagation();e.preventDefault()}
    closePopup()
  }
  const cancelGesture=()=>{gesture=null}
  function readerKey(e){
    if(e.key==='Escape'&&paper67){e.preventDefault();e.stopPropagation();closeTicket67(true);return}
    if(expanded58)return
    if(e.key==='Escape'&&popup){e.preventDefault();e.stopPropagation();closePopup()}
    else if(e.key==='Escape')peekOff()
  }
  const focusReader=e=>{if(roomKey&&!head.contains(e.target))peekOff()}
  const listeners=[['pointerdown',readerDown],['pointermove',readerMove],['pointerup',readerUp],['pointercancel',cancelGesture],['click',readerClick],['keydown',readerKey],['focusin',focusReader]]
  for(const [name,fn] of listeners)doc.addEventListener(name,fn,{capture:true,passive:name.startsWith('pointer')})
  const unsubs=[]
  listenReceipts67()
  listenChapter68()
  for(const key of ['connections.active','persona.activeId']){
    try{
      const off=ctx.state?.subscribe?.(key,schedule)
      if(typeof off==='function')unsubs.push(off)
    }catch{}
  }
  try{
    const off=!unsubs.length&&ctx.connections?.subscribe?.(schedule)
    if(typeof off==='function')unsubs.push(off)
  }catch{}
  function disposeReader(){
    restore69()
    clearPortrait57();stale57=null
    disposeRoomUI()
    watchReader.disconnect()
    for(const off of unsubs)try{off()}catch{}
    for(const [name,fn] of listeners)doc.removeEventListener(name,fn,true)
    clearTimeout(editorTimer);peekOff();endFloat();unmountChips();edge.remove()
    attr('bj-reader',false)
  }
  // Only keep an extra history entry while an in-page surface is open.
  // Native route changes stay native. A modal's Back must never become a Home click.
  const bk='__bj51Layer'
  const pageUrl=()=>location.pathname+(location.search||'')+(location.hash||'')
  const memories=new Map()
  const landingSel='[data-component=LandingPage] button:is([class*=cardBtn],[class*=listBtn]):has(h3:is([class*=cardName],[class*=listName])),[data-component=LandingPage] button[class*=historySearchBtn]'
  let layerMark=null,releasing=false,afterRelease=null,releaseTimer=0,settleTimer=0,settling=false
  let lastOrigin=null,restoring=null,retryTimer=0,keepPickerUntil=0,seq=0
  function getOrigin(b){
    const search=b.matches('[class*=historySearchBtn]')
    const title=search?'':q('h3:is([class*=cardName],[class*=listName])',b)?.textContent.trim()
    if(!search&&!title)return null
    const image=q('img',b)?.getAttribute('src')||''
    return {search,title,image:image.startsWith('data:')?'':image.split('?')[0]}
  }
  function rememberClick(e){
    if(!alive||location.pathname!=='/'||hash()||!e.target?.closest)return
    const opener=e.target.closest(landingSel)
    if(opener){lastOrigin=getOrigin(opener);return}
    const dlg=q(dlgSel)
    if(!dlg||!dlg.contains(e.target))return
    if(e.target.closest('button[class*=openChatBtn],button[class*=newChat],button[class*=freshChat],[class*=chatResult],[class*=resultRow]')){
      // The landing page unmounts its modal before the outgoing transition finishes.
      keepPickerUntil=Date.now()+1100
      clearTimeout(retryTimer)
      retryTimer=window.setTimeout(schedule,1120)
    }
  }
  function tryRestore(){
    if(!restoring)return false
    const saved=restoring
    if(pageUrl()!==saved.url||Date.now()>saved.expires||q(dlgSel)){
      restoring=null
      return false
    }
    if(!saved.clicked){
      const buttons=all(landingSel).filter(b=>{
        const row=getOrigin(b)
        return row&&row.search===saved.origin.search&&row.title===saved.origin.title
      })
      // No blind clicks on unknown elements or ambiguous same-name cards.
      const match=buttons.length===1?buttons:buttons.filter(b=>saved.origin.image&&getOrigin(b)?.image===saved.origin.image)
      if(match.length===1){
        saved.clicked=true
        lastOrigin=saved.origin
        match[0].click()
      }
    }
    clearTimeout(retryTimer)
    retryTimer=window.setTimeout(schedule,100)
    return true
  }
  // Back remains native. An Android host with the optional patch reads this token
  // only in response to a real hardware/gesture Back. No page-to-native close API.
  let exitSerial55=0
  function clearExit55(){
    const box=home54?.box
    if(box)box.removeAttribute('data-bj55-home')
  }
  function syncExit55(){
    const h=home54,b=h?.box
    if(!b)return
    if(!alive||!b.isConnected||doc.hidden||location.pathname!=='/'||location.hash||hash()||
       h.isSelecting()||editor54||busy54||opening||detail||prefs||layerMark||settling||releasing||
       backSurface()||q('dialog[open],[bj54-editor],[aria-modal=true]:not([hidden])')||
       !b.getClientRects().length||q('.j54-find input',b)?.value){
      clearExit55();return
    }
    if(!b.hasAttribute('data-bj55-home'))b.setAttribute('data-bj55-home',String(Date.now())+'-'+(++exitSerial55))
  }
  function rearm55(){clearExit55();schedule()}
  const interrupts55=['click','input','keydown','visibilitychange']
  for(const n of interrupts55)doc.addEventListener(n,rearm55,true)
  function forget55(){
    for(const n of interrupts55)doc.removeEventListener(n,rearm55,true)
    clearExit55()
  }

  function backSurface(){
    if(paper67)return {kind:'bj67-ticket',close:closeTicket67}
    const full=fullBack58()
    if(full)return full
    if(pop54.open)return {kind:'j54sheet',close:shut54}
    if(dialogNode.open)return {kind:'tray',close:closeSheet}
    const dlg=q(dlgSel)
    const modal=q('[bj-preferences]')
    const nativeClose=el=>all('button',el).find(b=>/^(닫기|Close|닫기 버튼|Close dialog)$/i.test(b.getAttribute('aria-label')||b.title||'')||b.matches('[class*=closeBtnPos]'))
    const other=all('body > div > [role=dialog],body > div > div[aria-modal=true]').reverse().find(el=>el!==dlg&&!modal?.contains(el)&&!el.hidden&&el.getClientRects().length&&nativeClose(el))
    const editor=editorModal57()
    const editorBack=editorBack57(editor)
    const onTop=el=>el&&editor&&!el.contains(editor)&&(editor.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)
    if(editorBack&&!onTop(other)&&!onTop(dlg)&&!onTop(modal))return editorBack
    if(other)return {kind:'modal',close:()=>nativeClose(other)?.click()}
    if(editorBack&&onTop(dlg))return {kind:'picker',close:()=>{const x=nativeClose(dlg);if(x)x.click();else dlg.parentElement?.click()}}
    const floating=floatingClose57()
    if(floating&&!editorBack)return {kind:'avatar',close:()=>floating.click()}
    const focused=activePersona59()
    if(focused)return {kind:'persona-editor',close:focused.close}
    if(sideKey)return {kind:"room-side",close:()=>closeSide()}
    if(modal)return {kind:'preferences',close:()=>{prefs=false;const x=nativeClose(modal);if(x)x.click();else modal.click()}}
    if(dlg)return {kind:'picker',close:()=>{const x=nativeClose(dlg);if(x)x.click();else dlg.parentElement?.click()}}
    if(isOpen()&&reasonFromList&&isReason53())return {kind:'reason',close:()=>selectPage53('connections')}
    if(isOpen())return {kind:'drawer',close:()=>{opening=false;dismissDrawer()}}
    if(hash())return null
    if(popup)return {kind:'popup',close:closePopup}
    if(home54?.isSelecting()&&!editor54)return {kind:'j54select',close:home54.cancel}
    if(home54?.searching()&&!editor54)return {kind:'find56',close:home54.closeFind}
    if(home54?.people())return {kind:'people',close:home54.showChats}
    if(!roomKey)return null
    if(requested57)return {kind:'portrait',close:closePortrait57}
    if(pending56)return null
    const menu=q('[data-composer-popover][class*=popoverSlotOpen]')
    if(menu){
      const selected=controls().find(b=>b.matches('[class*=actionBtnActive]')&&['guides','tools','extras','altFields','lorebook','quickReplies','persona','connections','addons'].includes(actionName(b)))
      if(selected)return {kind:'menu',close:()=>selected.click()}
    }
    if(q('[data-lumiverse-surface=chat-column-inner][data-select-mode=true]')){
      const toggle=q(topTools+' > button[class*=toolbarBtnActive]:has([class*=list-checks])')||getButton('selectMessages')
      if(toggle)return {kind:'select',close:()=>toggle.click()}
    }
    return null
  }
  function dropMarker(){
    const state=history.state
    if(!state?.[bk])return
    const plain={...state}
    delete plain[bk]
    try{history.replaceState(plain,'',pageUrl())}catch{}
  }
  function releaseLayer(next){
    if(releasing){if(next)afterRelease=next;return true}
    if(!layerMark||history.state?.[bk]!==layerMark.id||pageUrl()!==layerMark.url)return false
    releasing=true
    afterRelease=next||null
    clearTimeout(releaseTimer)
    releaseTimer=window.setTimeout(()=>{
      if(!alive||!releasing)return
      const go=afterRelease
      releasing=false;afterRelease=null
      if(layerMark&&history.state?.[bk]===layerMark.id)dropMarker()
      layerMark=null
      if(go)go()
      schedule()
    },700)
    try{history.back()}catch{clearTimeout(releaseTimer);releasing=false;afterRelease=null;dropMarker();layerMark=null;return false}
    return true
  }
  function syncBack(){
    if(!alive||typeof history==='undefined'||releasing||settling)return
    const url=pageUrl()
    if(layerMark&&(layerMark.url!==url||history.state?.[bk]!==layerMark.id)){
      layerMark=null;keepPickerUntil=0;restoring=null
    }
    if(tryRestore())return
    const surface=backSurface()
    if(layerMark){
      if(!surface){
        if(layerMark.kind==='picker'&&keepPickerUntil>Date.now())return
        releaseLayer()
      }else{
        layerMark.kind=surface.kind
        if(surface.kind==='picker'&&lastOrigin)memories.set(layerMark.id,lastOrigin)
      }
      return
    }
    if(!surface)return
    const state=history.state||{}
    const idx=Number.isInteger(state.idx)?state.idx:0
    const id=String(Date.now())+'-'+(++seq)
    try{
      history.pushState({...state,idx:idx+1,[bk]:id},'',url)
      layerMark={id,url,idx,kind:surface.kind}
      if(surface.kind==='picker'&&lastOrigin)memories.set(id,lastOrigin)
      if(memories.size>32)memories.delete(memories.keys().next().value)
    }catch{}
  }
  function historyChanged(){
    clearExit55()
    if(!alive)return
    const former=layerMark,fromClick=releasing,go=afterRelease,url=pageUrl()
    const state=history.state||{},marker=state[bk]
    clearTimeout(releaseTimer);clearTimeout(settleTimer);clearTimeout(retryTimer)
    releasing=false;settling=false;afterRelease=null;keepPickerUntil=0;restoring=null
    layerMark=null
    if(former&&former.url===url&&marker!==former.id&&(!Number.isInteger(state.idx)||state.idx===former.idx)){
      if(!fromClick){
        // The system gesture has already consumed this entry. Close exactly one layer.
        const surface=backSurface()
        settling=true
        if(surface)surface.close()
        settleTimer=window.setTimeout(()=>{settling=false;schedule()},230)
      }
      if(go&&fromClick)go()
      schedule()
      return
    }
    if(marker){
      layerMark={id:marker,url,idx:(state.idx||1)-1,kind:'picker'}
      const origin=memories.get(marker)
      if(origin&&location.pathname==='/'&&!hash()){
        restoring={url,origin,clicked:false,expires:Date.now()+3200}
      }else if(!backSurface()){
        // Skip expired popup entries on a later Back without reopening an editor.
        releaseLayer()
      }
    }
    request++;schedule()
  }
  function clearBack(){
    for(const timer of [releaseTimer,settleTimer,retryTimer])clearTimeout(timer)
    doc.removeEventListener('click',rememberClick,true)
    if(typeof history!=='undefined'&&layerMark&&history.state?.[bk]===layerMark.id)dropMarker()
    memories.clear()
  }
  doc.addEventListener('click',rememberClick,true)
  function syncPreferences(){
    const side=q('[data-liquid-glass-surface] nav:has(>button[class*=navBtn])')
    if(!side)return
    const active=q('button[class*=navBtnActive]',side)
    if(!active||typeof dialogNode.showModal!=='function'){q('.bj-categories',side)?.remove();return}
    const choose=mount(side,'bj-categories','',()=>pick('설정 항목',all(':scope > button:not([data-bj-added])',side).map(b=>[b,b.textContent.trim()||nativeLabel(b)])),true)
    const label=active.textContent.trim()+'  ▾'
    if(choose.textContent!==label)choose.textContent=label
    choose.setAttribute('aria-label','설정 항목 선택, 현재 '+active.textContent.trim())
  }
  // 5.4. Use individual chat IDs, never the grouped character ID, for navigation and removal.
  Object.assign(paths,{
    j54write:'M14 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7M17.5 3.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z',
    j54check:'M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9M9 11l3 3 9-10',
    j54folder:'M3 7V5.5A1.5 1.5 0 0 1 4.5 4h5L12 7h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
    j54move:'M3 10V5.5A1.5 1.5 0 0 1 4.5 4h5L12 7h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V16m-1-3h11m-3-3 3 3-3 3',
    j54delete:'M3 6h18M9 6V3h6v3M5.5 6l1 13a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7',
    j54plus:'M12 4v16M4 12h16',j54all:'M4 6h16M4 12h16M4 18h16',
    j54sort:'M6 5v14l-3-3M18 19V5l3 3M6 19l3-3M18 5l-3 3',
    j54bubble:'M13 18H8l-5 3V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v4m-1 8 3 3m-2-6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    j54more:'M5 12h.01M12 12h.01M19 12h.01',j54help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2C12 12.5 12 13 12 14m0 3h.01'
  })
  const pop54=node('dialog'),folderKey54='home:folders'
  pop54.id='bj54-pop';pop54.setAttribute('aria-labelledby','bj54-caption')
  doc.body.append(pop54)
  let home54=null,editor54=null,busy54=false,nativeHome54=null
  const renamed54=new Map()
  const icon54=(key,title,fn)=>iconKey(key,title,fn,'j54-ico')
  const title54=(el,title)=>{el.title=title;el.setAttribute('aria-label',title)}
  const line54=(pic,label,fn)=>{
    const b=button('',fn,'j54-line')
    b.append(icon(pic),node('span','',label))
    return b
  }
  function shut54(){
    if(busy54)return
    if(pop54.open)pop54.close()
    schedule()
  }
  const escape54=e=>{if(e.key==='Escape'&&pop54.open&&!e.isComposing){e.preventDefault();e.stopPropagation();shut54()}}
  window.addEventListener('keydown',escape54,true)
  pop54.addEventListener('cancel',e=>{e.preventDefault();shut54()})
  pop54.addEventListener('click',e=>{if(e.target===pop54)shut54()})
  pop54.addEventListener('close',()=>{if(!pop54.open)pop54.replaceChildren();schedule()})
  function sheet54(title){
    const page=node('section'),cap=node('div','j54-cap'),h=node('h2','',title)
    h.id='bj54-caption'
    cap.append(h,icon54('bj52Close','닫기',shut54))
    page.append(cap);pop54.replaceChildren(page)
    if(!pop54.open)pop54.showModal()
    pop54.scrollTop=0
    schedule()
    return page
  }
  const pad54=n=>String(n).padStart(2,'0')
  const millis54=v=>{
    const n=Number(v)
    if(!Number.isFinite(n))return typeof v==='string'?Date.parse(v):0
    return n<1e11?n*1000:n
  }
  // Lumiverse sends a localized medium date + time if no explicit title is
  // supplied. Match that format at creation time, never arbitrary date-like text.
  const clocks56=[...new Set([Intl.DateTimeFormat().resolvedOptions().locale,'ko-KR','en-US'])].map(locale=>
    new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'medium'}))
  const cleanTime56=s=>String(s||'').replace(/[\u200e\u200f\u061c]/g,'').replace(/\s+/g,' ').trim()
  function automatic56(row){
    if(!row||row.is_group||row.metadata?.group||row.metadata?.temporary||row.metadata?.branched_from)return false
    const name=cleanTime56(row.name),created=millis54(row.created_at)
    if(!(created>0)||!Number.isFinite(created)||created>8640000000000000||!name||name.length>90)return false
    const time=name.match(/\d{1,2}:(\d{2}):(\d{2})/)
    if(!time)return false
    const d=new Date(created)
    const diff=(d.getMinutes()*60+d.getSeconds()-Number(time[1])*60-Number(time[2])+5400)%3600-1800
    if(Math.abs(diff)>120)return false
    const when=created-diff*1000
    return clocks56.some(f=>cleanTime56(f.format(when))===name)
  }
  function roomTitle56(row){
    const who=String(row.character_name||'').trim(),name=String(row.name||'').trim()
    return who&&(!name||automatic56(row))?who:name||who||'이름 없는 대화방'
  }
  const naming56=new Set()
  async function onNewRoom56(payload){
    const chat=payload?.chat||payload,id=chat?.id
    if(!alive||!validId(id)||naming56.has(id)||!validId(chat.character_id)||!automatic56(chat))return
    naming56.add(id)
    try{
      const recent=await ctx.chats.listRecent({sort:'created',direction:'desc',limit:8})
      const row=recent?.data?.find(x=>x.id===id)
      const name=String(row?.character_name||'').trim()
      if(!alive||!row||!name||row.character_id!==chat.character_id||row.name!==chat.name||
          !automatic56(row)||renamed54.has(id)||name===row.name||Math.abs(Date.now()-millis54(row.created_at))>120000)return
      const result=await ctx.chats.update(id,{name})
      if(alive&&result?.id===id&&result.name===name&&!renamed54.has(id)){
        renamed54.set(id,{name,at:millis54(result.updated_at)||Date.now()})
      }
    }catch{
      // Without chat write permission only the displayed fallback is used.
    }finally{naming56.delete(id)}
  }
  try{
    const off=ctx.events?.on?.('CHAT_CREATED',onNewRoom56)
    if(typeof off==='function')unsubs.push(off)
  }catch{}

  function stamp54(t,now=Date.now()){
    const d=new Date(t)
    if(!(t>0)||isNaN(d.getTime()))return ''
    const age=Math.max(0,now-t)
    return age<86400000?Math.floor(age/3600000)+'시간 전':
      d.getFullYear()+'년 '+pad54(d.getMonth()+1)+'월 '+pad54(d.getDate())+'일'
  }
  // Only inspect visible rooms, in pairs. No message content is written to disk.
  async function response54(row,ok){
    if(row.message_count===0||!ctx.chats.getMessages)return 0
    let end=null,limit=3
    const seen=new Set()
    while(ok()){
      const opt=end===null?{tail:true,limit}:{offset:Math.max(0,end-limit),limit:Math.min(limit,end)}
      const r=await ctx.chats.getMessages(row.id,opt)
      if(!ok())return 0
      const data=r?.data
      if(!data?.length)return 0
      for(let i=data.length-1;i>=0;i--){
        const m=data[i],x=m.extra||{}
        if(m.chat_id&&m.chat_id!==row.id)continue
        if(!(m.is_user===false||m.is_user===0)||x.is_system||m.is_system||m.role==='system'||x.type==='system'||x.is_narrator_system)continue
        if(typeof m.content==='string'&&!m.content.trim()&&!x.attachments?.length)continue
        const t=millis54(m.swipe_dates?.[m.swipe_id]||m.send_date||m.created_at)
        if(t>0)return t
      }
      const start=r.offset==null?(end===null?Number(r.total||row.message_count)-data.length:opt.offset):Number(r.offset)
      if(!start||start<0||seen.has(start)||end!==null&&start>=end)return 0
      seen.add(start);end=start;limit=Math.min(limit*4,80)
    }
    return 0
  }
  function syncHome54(){
    const landing=location.pathname==='/'&&q('[data-component=LandingPage]')
    const header=landing&&q('[data-component=LandingPageHeader]',landing)
    const shell=header?.parentElement
    if(home54&&(!shell||home54.shell!==shell||!home54.box.isConnected))home54.dispose()
    if(nativeHome54&&!nativeHome54.isConnected)nativeHome54=null
    if(!shell||home54||!ctx.chats?.listRecent||nativeHome54===shell)return
    if(!q('[data-component=LandingPageMain]',shell))return
    home54=buildHome54(landing,shell,header)
    home54.load()
  }
  function buildHome54(landing,shell,header){
    const box=node('section','j54-home')
    box.setAttribute('aria-label','홈')
    const head=node('div','j54-top'), title=node('h1','','채팅 목록'),tools=node('div','j54-tools')
    const search=node('div','j54-find'),field=node('input'),list=node('div','j54-list')
    const sub=node('div','j54-sub'),note=node('p','j54-note'),more=button('더 보기',()=>{amount+=50;draw()},'j54-more')
    const status=node('div','j54-live')
    status.setAttribute('role','status')
    let allRows=[],shown=[],selection=false,groups=[],foldersOK=false,sort='recent',query='',amount=50,version=0,disposed=false,noticeTimer=0,scrollTimer=0
    const selected=new Set(),byId=new Map(),times=new Map(),cells=new Map(),inProgress=new Set()
    const ok=()=>!disposed&&alive&&box.isConnected&&location.pathname==='/'
    const create=icon54('j54write','새 채팅',()=>{
      const action=q('button[class*=taglineBtn]',header)||q(':scope > :first-child button',header)
      if(liveBtn(action))action.click();else route('/characters')
    })
    const edit=icon54('j54check','채팅 선택',()=>mode(!selection))
    const folders=icon54('j54folder','폴더',()=>folderSheet())
    const trash=icon54('j54delete','채팅 삭제',()=>{
      if(selected.size)confirmDelete()
      else{mode(true);say('삭제할 방을 체크하고 휴지통을 한 번 더 누르세요.')}
    })
    const findKey=icon54('search','채팅 검색',()=>toggleFind(search.hidden))
    const viewKey=icon54('settings','정렬 및 보기',options)
    const tabs=node('div','j57-tabs'),chatPanel=node('div'),peoplePanel=node('div')
    const chatsKey=button('채팅 목록',()=>switchTab(false)),peopleKey=button('캐릭터 목록',()=>switchTab(true))
    const peopleTools=node('div','j54-tools'),peopleList=node('div','j54-list')
    const peopleSearch=node('div','j54-find'),peopleField=node('input')
    const peopleNote=node('div','j54-note'),peopleInfo=node('div','j54-live')
    const peopleMore=button('더 보기',()=>loadPeople(true),'j54-more')
    const peopleFind=icon54('search','캐릭터 검색',()=>findPeople(peopleSearch.hidden))
    let peopleActive=false,peopleRequest=null,peopleTimer=0,peopleOffset=0,chatScroll=0
    const rendered=new Set()
    tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','홈 목록')
    for(const [key,panel,id] of [[chatsKey,chatPanel,'chats'],[peopleKey,peoplePanel,'characters']]){
      const active=key===chatsKey
      key.id='bj57-'+id;panel.id=key.id+'-panel';panel.hidden=!active
      key.setAttribute('role','tab');key.setAttribute('aria-controls',panel.id)
      key.setAttribute('aria-selected',String(active));key.tabIndex=active?0:-1
      panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',key.id)
      tabs.append(key)
    }
    tabs.addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
      e.preventDefault()
      const next=e.key==='Home'?false:e.key==='End'?true:!peopleActive
      switchTab(next);(next?peopleKey:chatsKey).focus({preventScroll:true})
    })
    title.hidden=peopleTools.hidden=peopleSearch.hidden=peopleInfo.hidden=peopleMore.hidden=true
    peopleSearch.id='bj57-find';peopleField.type='search';peopleField.placeholder='캐릭터 검색'
    peopleField.autocomplete='off';peopleField.setAttribute('aria-label',peopleField.placeholder)
    peopleInfo.setAttribute('role','status');peopleNote.setAttribute('role','status')
    peopleFind.setAttribute('aria-controls',peopleSearch.id);peopleFind.setAttribute('aria-expanded','false')
    peopleField.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!e.isComposing){e.preventDefault();e.stopPropagation();findPeople(false)}
    })
    peopleField.addEventListener('input',()=>{
      stopPeople();peopleMore.hidden=true
      peopleTimer=setTimeout(()=>loadPeople(),200)
    })
    function findPeople(open){
      peopleSearch.hidden=!open;peopleFind.setAttribute('aria-expanded',String(open))
      if(!open&&peopleField.value){peopleField.value='';loadPeople()}
      const focus=open?peopleField:peopleFind
      focus.focus({preventScroll:true})
      schedule()
    }
    function managePeople(){
      const item=entries().find(t=>t.id==='characters')
      if(item)openTab(item.id,item)
      else route('/characters')
    }
    peopleSearch.append(peopleField,icon54('bj52Close','검색 닫기',()=>findPeople(false)))
    peopleTools.append(peopleFind,icon54('characters','캐릭터 관리',managePeople))
    peoplePanel.append(peopleSearch,peopleInfo,peopleList,peopleNote,peopleMore)
    tools.append(findKey,create,folders,edit,trash,viewKey)
    head.append(tabs,title,tools,peopleTools)
    function switchTab(people){
      if(!ok()||people===peopleActive||selection)return
      clearExit55()
      if(people)chatScroll=landing.scrollTop
      peopleActive=people
      for(const [key,panel,bar,active] of [[chatsKey,chatPanel,tools,!people],[peopleKey,peoplePanel,peopleTools,people]]){
        panel.hidden=bar.hidden=!active
        key.setAttribute('aria-selected',String(active));key.tabIndex=active?0:-1
      }
      if(people){
        peopleInfo.hidden=true;landing.scrollTop=0
        loadPeople()
      }else{
        stopPeople();peopleSearch.hidden=true;peopleField.value=''
        peopleFind.setAttribute('aria-expanded','false')
        landing.scrollTop=chatScroll
        pump()
      }
      schedule()
    }
    function stopPeople(){
      clearTimeout(peopleTimer)
      peopleRequest?.abort();peopleRequest=null
      peopleList.removeAttribute('aria-busy')
    }
    async function openPerson(c){
      try{
        await host.invoke({kind:'modal',id:'character_editor'},{id:c.id})
      }catch{
        if(!ok()||!peopleActive)return
        peopleInfo.hidden=false
        peopleInfo.replaceChildren(node('span','','캐릭터 설정을 열지 못했어요. 별지의 캐릭터 권한을 확인하세요.'),button('캐릭터 관리',managePeople))
      }
      schedule()
    }
    async function newChat(c){
      if(!ok()||!peopleActive)return
      if(releaseLayer(()=>newChat(c)))return
      try{
        await host.invoke({kind:'entity_action',id:'character_chat'},{characterId:c.id,mode:'new'})
      }catch{
        if(!ok())return
        peopleInfo.hidden=false;peopleInfo.textContent='채팅을 열지 못했어요. 채팅 권한을 확인하세요.'
      }
      schedule()
    }
    function chatsFor(c){
      const part=sheet54(c.name)
      part.append(line54('j54plus','새 채팅',()=>{shut54();newChat(c)}))
      for(const row of allRows)if(row.cid===c.id){
        part.append(line54('room',row.title,()=>{shut54();route('/chat/:chatId',{chatId:row.id})}))
      }
    }
    // Closing an editor must keep the current search, pagination and scroll anchor.
    // A name/avatar edit is committed by the host after a two-second debounce.
    let summaryTimer=0
    const changedIds=new Set()
    function afterEditor(editor){
      if(!ok()||!editor.summaryChanged())return
      changedIds.add(editor.id)
      clearTimeout(summaryTimer)
      summaryTimer=setTimeout(async()=>{
        if(!ok())return
        const ids=[...changedIds];changedIds.clear()
        if(!selection)load()
        for(const id of ids){
          if(!ok()||!peopleActive)return
          const entry=q('button[data-character="'+id+'"]',peopleList)?.parentElement
          if(!entry)continue
          try{
            const c=await ctx.characters.get(id)
            if(!ok()||!entry.isConnected||!peopleActive||c?.id!==id)continue
            const batch=doc.createDocumentFragment()
            rendered.delete(id);appendPerson(c,batch)
            entry.replaceWith(batch)
          }catch{}
        }
      },2450)
    }
    function appendPerson(c,batch,knownImage=''){
      if(!validId(c?.id)||rendered.has(c.id))return
      rendered.add(c.id)
      const name=String(c.name||'').trim()||'이름 없는 캐릭터',person={id:c.id,name}
      const entry=node('div','j55-entry j57-person'),row=button('',()=>openPerson(person),'j54-row')
      title54(row,name+' 설정');row.dataset.character=c.id
      const avatar=node('span','j54-avatar',Array.from(name)[0])
      avatar.setAttribute('aria-hidden','true')
      const src=knownImage||(validId(c.image_id)?'/api/v1/images/'+c.image_id+'?size=sm':
        c.avatar_path?'/api/v1/characters/'+c.id+'/avatar?size=sm':'')
      if(src){
        const img=node('img');img.alt='';img.loading='lazy';img.decoding='async'
        img.addEventListener('error',()=>img.remove(),{once:true});img.src=src;avatar.append(img)
      }
      const copy=node('span','j54-copy')
      copy.append(node('strong','',name));row.append(avatar,copy)
      const chat=icon54('room',name+' 채팅방',()=>chatsFor(person))
      chat.setAttribute('aria-haspopup','dialog')
      entry.append(row,chat);batch.append(entry)
    }
    // Query the user's own character summaries only when this tab is visible.
    // Keep the library separate from recent rooms, including characters with no chats.
    async function loadPeople(more=false){
      if(!ok()||!peopleActive)return
      stopPeople()
      const req=peopleRequest=new AbortController()
      const current=()=>ok()&&peopleActive&&req===peopleRequest
      const term=peopleField.value.trim(),start=more?peopleOffset:0
      const params=new URLSearchParams({filter:'all',sort:'name',direction:'asc',offset:String(start),limit:'60'})
      if(term)params.set('search',term)
      if(!more){peopleOffset=0;rendered.clear();peopleList.replaceChildren()}
      peopleInfo.hidden=true;peopleMore.hidden=true;peopleNote.hidden=false
      peopleList.setAttribute('aria-busy','true');peopleNote.textContent='캐릭터 목록을 불러오는 중…'
      const timer=setTimeout(()=>req.abort(),15000)
      try{
        const r=await fetch('/api/v1/characters/summary?'+params,{
          mode:'same-origin',credentials:'same-origin',cache:'no-store',signal:req.signal,headers:{Accept:'application/json'}
        })
        if(!r.ok)throw Error('CHARACTERS_UNAVAILABLE')
        const page=await r.json()
        if(!current())return
        if(!Array.isArray(page?.data))throw Error('CHARACTERS_INVALID')
        const batch=doc.createDocumentFragment(),before=rendered.size
        for(const c of page.data)appendPerson(c,batch)
        peopleList.append(batch)
        peopleOffset=start+page.data.length
        peopleMore.hidden=before===rendered.size||peopleOffset>=Number(page.total??peopleOffset)
        peopleNote.hidden=rendered.size>0
        peopleNote.textContent=term?'검색 결과가 없어요.':'아직 캐릭터가 없어요.'
      }catch{
        if(!current())return
        if(!more){
          const batch=doc.createDocumentFragment()
          for(const row of allRows)if(row.who&&row.who.toLocaleLowerCase().includes(term.toLocaleLowerCase()))
            appendPerson({id:row.cid,name:row.who},batch,row.image)
          peopleList.append(batch)
        }
        peopleNote.hidden=false
        peopleNote.replaceChildren(node('span','',more?'다음 목록을 불러오지 못했어요.':rendered.size?
          '전체 목록을 불러오지 못해 대화한 캐릭터만 표시해요.':'캐릭터 목록을 불러오지 못했어요.'),
          button('다시 시도',()=>loadPeople(more)),button('캐릭터 관리',managePeople))
      }finally{
        clearTimeout(timer)
        if(current()){peopleList.removeAttribute('aria-busy');peopleRequest=null}
      }
    }

    search.id='bj56-search';search.hidden=true
    findKey.setAttribute('aria-controls',search.id);findKey.setAttribute('aria-expanded','false')
    function toggleFind(open){
      search.hidden=!open
      findKey.setAttribute('aria-expanded',String(open))
      if(open)field.focus({preventScroll:true})
      else{
        if(field.value){field.value='';query='';amount=50;selected.clear();draw()}
        findKey.focus({preventScroll:true})
      }
      schedule()
    }
    field.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!e.isComposing){e.preventDefault();e.stopPropagation();toggleFind(false)}
    })
    field.type='search';field.autocomplete='off';field.placeholder='채팅방 또는 캐릭터 검색'
    field.setAttribute('aria-label',field.placeholder)
    field.addEventListener('input',()=>{query=field.value.trim().toLocaleLowerCase();selected.clear();amount=50;draw()})
    const historyKey=icon54('j54bubble','대화 내용 검색',()=>{
      const b=q('button[class*=historySearchBtn]',shell)
      if(!b){say('전체 대화 검색을 찾지 못했어요.');return}
      const native=q('[data-component=LandingPageTabs] input',shell)
      if(native&&native.value!==field.value){
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(native,field.value)
        native.dispatchEvent(new Event('input',{bubbles:true}))
        requestAnimationFrame(()=>{if(ok()&&b.isConnected)b.click()})
      }else b.click()
    })
    search.append(field,historyKey,icon54('bj52Close','검색 닫기',()=>toggleFind(false)))
    chatPanel.append(search,sub,status,list,note,more)
    box.append(head,chatPanel,peoplePanel)
    more.hidden=note.hidden=status.hidden=sub.hidden=true
    shell.setAttribute('bj54-home','');shell.insertBefore(box,header)
    function say(t){
      clearTimeout(noticeTimer);setText(status,t);status.hidden=!t
      if(t)noticeTimer=setTimeout(()=>{status.hidden=true},4200)
    }
    function mode(on){
      selection=on;selected.clear();say('');draw()
    }
    function options(){
      const p=sheet54('정렬 및 보기')
      for(const [value,label] of [['recent','최근 활동순'],['name','방 이름순'],['created','새로 만든 순']]){
        const b=line54(sort===value?'bj52Check':'j54sort',label,()=>{sort=value;amount=50;shut54();draw()})
        if(sort===value)b.classList.add('j54-on')
        p.append(b)
      }
      p.append(line54('j54all','목록 새로고침',()=>{shut54();load()}))
      const hidden=q('button[class*=hiddenManagerBtn]:not([class*=galleryWidth])',shell)
      if(hidden)p.append(line54('j54folder','숨긴 채팅 관리',()=>{shut54();hidden.click();observeHidden()}))
      p.append(line54('j54more','루미버스 기본 목록',nativeList),node('p','j55-version','별지 내비게이션 5.21.2'))
    }
    function observeHidden(){
      let rounds=0
      const check=()=>{
        if(!ok())return
        if(q('body>[role=dialog][open],body>div [aria-modal=true],body>div [role=dialog]')&&++rounds<600){setTimeout(check,450);return}
        load()
      }
      setTimeout(check,650)
    }
    function nativeList(){
      shut54()
      nativeHome54=shell;dispose()
      const back=line54('j54all','방별 목록으로 돌아가기',()=>{back.remove();nativeHome54=null;schedule()})
      back.classList.add('j54-return');shell.insertBefore(back,header);schedule()
    }
    function view(){
      const out=allRows.filter(r=>!query||r.index.includes(query))
      if(sort==='name')out.sort((a,b)=>a.title.localeCompare(b.title,'ko',{numeric:true}))
      if(sort==='created')out.sort((a,b)=>b.created-a.created)
      return out
    }
    function refreshChoice(){
      for(const [id,{b}] of cells){
        if(selection)b.setAttribute('aria-checked',String(selected.has(id)))
        else b.removeAttribute('aria-checked')
      }
      title.hidden=!selection;tabs.hidden=selection
      setText(title,selection?selected.size+'개 선택':'채팅 목록')
      create.hidden=selection
      edit.replaceChildren(icon(selection?'bj52Close':'j54check'))
      title54(edit,selection?'선택 취소':'채팅 선택')
      const moving=selection&&selected.size>0
      folders.replaceChildren(icon(moving?'j54move':'j54folder'));title54(folders,moving?'폴더로 이동':'폴더 관리')
      title54(trash,moving?'선택한 채팅 삭제':'채팅 삭제')
      trash.classList.toggle('j54-danger',moving)
      sub.hidden=!selection
      sub.replaceChildren()
      if(selection){
        const every=shown.length>0&&shown.every(x=>selected.has(x.id))
        const allKey=line54(every?'bj52Check':'j54check',every?'선택 해제':'전체 선택 ('+shown.length+')',()=>{
          selected.clear()
          if(!every)for(const x of shown)selected.add(x.id)
          refreshChoice()
        })
        sub.append(allKey,node('span','',moving?'이동 또는 삭제':'방을 선택하세요'))
      }
    }
    function displayTime(id){
      const cell=cells.get(id)
      if(!cell)return
      const t=times.get(id)
      setText(cell.time,stamp54(t))
      if(t>0){
        cell.time.dateTime=new Date(t).toISOString()
        cell.time.title='마지막 답변 · '+new Date(t).toLocaleString('ko-KR',{hour12:false})
      }
    }
    function pump(){
      if(!ok()||peopleActive||doc.hidden||hash()||inProgress.size>=2)return
      for(const [id,cell] of cells){
        if(inProgress.size>=2)break
        if(!cell.visible||inProgress.has(id)||times.has(id))continue
        const row=cell.row,turn=version
        inProgress.add(id)
        const current=()=>ok()&&turn===version
        response54(row,current).then(t=>{if(current()){times.set(id,t);displayTime(id)}}).catch(()=>{if(current())times.set(id,0)})
          .finally(()=>{inProgress.delete(id);if(ok())pump()})
      }
    }
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{
      for(const e of es){const c=cells.get(e.target.dataset.room)
        if(c&&c.b===e.target)c.visible=e.isIntersecting}
      pump()
    },{root:landing,rootMargin:'96px'}):null
    // Section expansion is a view preference. Folder membership stays in 5.4 storage.
    let archiveOpen=true, expanded=new Set(), havePrefs=false
    const foldKey='home:folds'
    let writeQueue=Promise.resolve()
    function keepView(){
      if(query||!foldersOK||!havePrefs)return
      const value={open:archiveOpen,folders:groups.map(x=>x.id).filter(id=>expanded.has(id))}
      writeQueue=writeQueue.then(()=>ctx.settings.set(foldKey,value))
        .catch(()=>{if(ok())say('접기 상태를 저장하지 못했어요.')})
    }
    function reveal(id){
      if(id){archiveOpen=true;expanded.add(id)}
      field.value=query='';amount=50
      keepView()
    }
    function jumpTo(id){
      requestAnimationFrame(()=>{
        if(!ok())return
        const to=id?all('.j55-folder',list).find(el=>el.dataset.fid===id):q('.j55-normal',list)
        to?.scrollIntoView({block:'nearest'})
      })
    }
    function makeSection(title,total,fold,fn){
      const head=fn?button('',fn,'j55-section'):node('h2','j55-section j55-normal')
      head.append(node('span','',title),node('small','',String(total)))
      if(fn){
        head.setAttribute('aria-expanded',String(fold))
        head.append(icon('bj53Down'))
      }
      return head
    }
    function addRoom(row,where){
      const line=node('div','j55-entry')
      const b=button('',()=>{
        if(!selection){route('/chat/:chatId',{chatId:row.id});return}
        if(selected.has(row.id))selected.delete(row.id);else selected.add(row.id)
        refreshChoice()
      },'j54-row')
      b.dataset.room=row.id
      if(selection){
        b.setAttribute('role','checkbox')
        const check=node('span','j54-tick');check.append(icon('bj52Check'));b.append(check)
      }
      const avatar=node('span','j54-avatar',Array.from(row.who||row.title)[0])
      avatar.setAttribute('aria-hidden','true')
      if(row.image){
        const img=node('img');img.alt='';img.loading='lazy';img.decoding='async'
        img.addEventListener('error',()=>img.remove(),{once:true});img.src=row.image;avatar.append(img)
      }
      const copy=node('span','j54-copy'),name=node('strong','',row.title)
      name.title=row.title;copy.append(name)
      const subline=node('span','j54-detail'),time=node('time')
      if(row.who&&row.who.normalize()!==row.title.trim().normalize())subline.append(node('span','',row.who))
      else copy.classList.add('j57-single')
      subline.append(time);copy.append(subline)
      b.append(avatar,copy);line.append(b)
      if(!selection){
        const menu=icon54('j54more',row.title+' 메뉴',()=>roomMenu(row))
        menu.classList.add('j55-actions')
        menu.setAttribute('aria-haspopup','dialog')
        line.append(menu)
      }
      where.append(line)
      cells.set(row.id,{b,time,row,visible:!observer})
      displayTime(row.id)
    }
    function draw(){
      if(!ok())return
      observer?.disconnect();cells.clear()
      const matches=view(),batch=doc.createDocumentFragment(),buckets=new Map(),regular=[]
      for(const room of matches){
        const key=byId.get(room.id)
        if(!key)regular.push(room)
        else{
          if(!buckets.has(key))buckets.set(key,[])
          buckets.get(key).push(room)
        }
      }
      shown=[]
      let truncated=false
      function addRows(rows,where){
        for(const row of rows.slice(0,amount)){
          shown.push(row);addRoom(row,where)
        }
        if(rows.length>amount)truncated=true
      }
      const available=groups.filter(f=>!query||buckets.has(f.id))
      const unfolded=query?true:archiveOpen
      if(!query||available.length){
        const head=makeSection('보관함',available.length,unfolded&&!!available.length,()=>{
          if(!available.length){editFolder(null);return}
          archiveOpen=!archiveOpen;keepView();draw()
        })
        if(query){head.disabled=true;head.lastChild.remove()}
        if(!available.length){head.lastChild.replaceWith(icon('j54plus'));title54(head,'보관함에 새 폴더 만들기')}
        batch.append(head)
        if(unfolded)for(const f of available){
          const rows=buckets.get(f.id)||[],opened=query?true:expanded.has(f.id)
          const part=node('section','j55-folder'),bar=node('div','j55-fhead')
          part.dataset.fid=f.id
          const toggle=button('',()=>{
            if(opened)expanded.delete(f.id);else expanded.add(f.id)
            keepView();draw()
          },'j55-fold')
          toggle.setAttribute('aria-expanded',String(opened))
          toggle.append(icon('j54folder'),node('span','',f.name),node('small','',String(rows.length)),icon('bj53Down'))
          if(query){toggle.disabled=true;toggle.lastChild.remove()}
          bar.append(toggle)
          if(!selection)bar.append(icon54('j54write',f.name+' 폴더 편집',()=>editFolder(f)))
          part.append(bar)
          if(opened){
            if(rows.length)addRows(rows,part)
            else part.append(node('span','j55-empty','아직 보관한 방이 없어요.'))
          }
          batch.append(part)
        }
      }
      if(!query||regular.length){
        batch.append(makeSection('채팅방',regular.length))
        addRows(regular,batch)
      }
      for(const id of selected)if(!cells.has(id))selected.delete(id)
      list.replaceChildren(batch)
      for(const c of cells.values())observer?.observe(c.b)
      note.hidden=query?!!matches.length:!!regular.length
      note.replaceChildren()
      if(!note.hidden)note.append(node('span','',query?'검색 결과가 없어요.':matches.length?'모든 채팅방이 보관함에 있어요.':'아직 대화가 없어요.'))
      more.hidden=!truncated
      refreshChoice();pump()
    }
    function roomMenu(room){
      if(!ok()||busy54||selection||!allRows.includes(room))return
      const page=sheet54(room.title)
      const edit=line54('j54write','방 이름 변경',()=>renameRoom(room))
      const move=line54('j54folder',byId.has(room.id)?'폴더 이동 · 꺼내기':'보관함으로 이동',()=>folderSheet(new Set([room.id])))
      const del=line54('j54delete','채팅방 삭제',()=>confirmDelete(room))
      del.classList.add('j54-danger');page.append(edit,move,del)
    }
    function renameRoom(room){
      const page=sheet54('방 이름 변경'),form=node('form','j54-form')
      const input=node('input'),tip=node('small'),actions=node('div','j54-foot')
      input.value=room.title;input.placeholder='새 방 이름';input.setAttribute('aria-label','새 방 이름')
      input.autocomplete='off';input.enterKeyHint='done'
      const done=button('저장',()=>{},'j54-on');done.type='submit'
      tip.textContent='캐릭터 이름은 그대로 유지돼요.';tip.setAttribute('role','status')
      actions.append(button('취소',shut54),done);form.append(input,tip,actions);page.append(form)
      input.focus();input.select()
      form.addEventListener('submit',async e=>{
        e.preventDefault()
        const name=input.value.trim()
        if(!name){tip.textContent='방 이름을 입력하세요.';input.focus();return}
        if(!ok()||!page.isConnected||busy54||!allRows.includes(room))return
        if(name===room.title){shut54();return}
        busy54=true;input.disabled=done.disabled=true
        pop54.setAttribute('aria-busy','true')
        tip.textContent='저장 중…'
        try{
          const saved=await ctx.chats.update(room.id,{name})
          if(saved?.id!==room.id||saved.name!==name)throw Error('UNCONFIRMED')
          renamed54.set(room.id,{name,at:millis54(saved.updated_at)||Date.now()})
          room.title=name;room.index=(name+' '+room.who).toLocaleLowerCase()
          if(!ok())return
          if(query&&!room.index.includes(query))reveal(byId.get(room.id))
        }catch{
          tip.textContent='방 이름을 저장하지 못했어요. 채팅 권한을 확인하세요.'
          input.disabled=done.disabled=false;input.focus()
          return
        }finally{busy54=false;pop54.removeAttribute('aria-busy')}
        if(ok()){shut54();draw();say('방 이름을 변경했어요.')}
      })
    }
    function indexFolders(){
      byId.clear()
      for(const f of groups)for(const id of f.rooms)byId.set(id,f.id)
    }
    function validateGroups(data){
      if(data==null)return []
      if(!Array.isArray(data)||data.some(f=>!f||typeof f.name!=='string'||!validId(f.id)||!Array.isArray(f.rooms)||f.rooms.some(id=>!validId(id))))throw Error('FOLDER_DATA')
      return data
    }
    async function load(){
      if(!ok()||busy54)return
      const turn=++version
      const current=()=>ok()&&turn===version
      const items=new Map()
      let offset=0,total=0
      if(!allRows.length){note.hidden=false;note.textContent='채팅 목록을 불러오는 중…'}
      try{
        const pref=ctx.settings?.get&&!havePrefs?Promise.resolve().then(()=>ctx.settings.get(foldKey)).catch(()=>null):null
        const listGroups=ctx.settings?.get?Promise.resolve().then(()=>ctx.settings.get(folderKey54)).then(validateGroups).catch(()=>null):null
        do{
          const r=await ctx.chats.listRecent({limit:100,offset,sort:'recent',direction:'desc'})
          if(!current())return
          if(!Array.isArray(r?.data))throw Error('NO_ROOMS')
          const old=items.size
          for(const item of r.data){
            if(!validId(item.id)||item.metadata?.temporary||item.metadata?.hidden_from_recent)continue
            const id=item.id,who=String(item.character_name||'').trim()
            const saved=renamed54.get(id)
            if(saved&&(item.name===saved.name||millis54(item.updated_at)>saved.at))renamed54.delete(id)
            const title=renamed54.get(id)?.name||roomTitle56(item)
            const image=validId(item.character_image_id)?'/api/v1/images/'+item.character_image_id+'?size=sm':
              item.character_avatar_path&&validId(item.character_id)?'/api/v1/characters/'+item.character_id+'/avatar?size=sm':''
            items.set(id,{id,title,who,image,cid:item.character_id,created:Number(item.created_at)||0,index:(title+' '+who).toLocaleLowerCase(),message_count:item.message_count})
          }
          offset+=r.data.length;total=Number(r.total)||0
          if(!r.data.length||items.size===old)break
        }while(offset<total)
        const [data,folds]=await Promise.all([listGroups,pref])
        if(!current())return
        allRows=[...items.values()];foldersOK=!!data&&!!ctx.settings?.set;groups=data||[]
        if(!havePrefs){
          archiveOpen=folds?.open!==false
          expanded=new Set(Array.isArray(folds?.folders)?folds.folders.filter(validId):[])
          havePrefs=true
        }
        indexFolders();times.clear();selection=false;selected.clear();draw()
      }catch{
        if(!current())return
        if(allRows.length){say('목록을 새로고침하지 못했어요.');return}
        note.hidden=false
        note.replaceChildren(node('span','','목록을 불러오지 못했어요.'),button('다시 시도',load),button('기본 목록 열기',nativeList))
      }
    }
    async function writeGroups(next){
      if(!foldersOK||busy54||!ok())return false
      busy54=true;pop54.setAttribute('aria-busy','true')
      try{
        const latest=validateGroups(await ctx.settings.get(folderKey54))
        if(JSON.stringify(groups)!==JSON.stringify(latest)){
          groups=latest;indexFolders()
          throw Error('CHANGED')
        }
        await ctx.settings.set(folderKey54,next)
        if(!ok())return false
        groups=next;indexFolders()
        return true
      }catch(e){
        if(ok()){
          if(pop54.open)pop54.close()
          draw()
          say(e?.message==='CHANGED'?'폴더가 변경되어 다시 불러왔어요. 한 번 더 선택하세요.':'폴더 저장에 실패했어요. 다시 시도하세요.')
        }
        return false
      }finally{busy54=false;pop54.removeAttribute('aria-busy');schedule()}
    }
    function moved(next,target,ids){
      return next.map(f=>{
        const rooms=f.rooms.filter(id=>!ids.has(id))
        if(f.id===target)rooms.push(...ids)
        return {...f,rooms}
      })
    }
    function folderSheet(one){
      if(!foldersOK){say('보관함을 읽지 못했어요. 정렬 및 보기에서 새로고침하세요.');return}
      const ids=new Set(one instanceof Set?one:selected),moving=ids.size>0
      const p=sheet54(moving?ids.size+'개 대화방 이동':'보관함')
      async function choose(id){
        if(!moving){reveal(id);shut54();mode(false);jumpTo(id);return}
        if(await writeGroups(moved(groups,id,ids))){
          reveal(id);shut54();mode(false);jumpTo(id)
          say(id?ids.size+'개 방을 보관했어요.':ids.size+'개 방을 채팅방 목록으로 옮겼어요.')
        }
      }
      if(moving&&[...ids].some(id=>byId.has(id)))p.append(line54('j54move','보관함에서 꺼내기',()=>choose('')))
      for(const f of groups){
        const line=node('div','j54-folder')
        const b=line54('j54folder',f.name,()=>choose(f.id))
        b.append(node('small','',String(allRows.filter(r=>byId.get(r.id)===f.id).length)));line.append(b)
        if(!moving)line.append(icon54('j54write',f.name+' 폴더 편집',()=>editFolder(f)))
        p.append(line)
      }
      const add=line54('j54plus',moving?'새 폴더를 만들어 이동':'새 폴더',()=>editFolder(null,ids))
      add.classList.add('j54-on');p.append(add)
    }
    function editFolder(f,ids=new Set()){
      if(!foldersOK){say('보관함을 불러오지 못했어요. 목록을 새로고침하세요.');return}
      const p=sheet54(f?'폴더 편집':'새 폴더')
      const form=node('form','j54-form'),input=node('input'),tip=node('small'),row=node('div','j54-foot')
      input.placeholder='폴더 이름';input.setAttribute('aria-label','폴더 이름')
      input.value=f?.name||'';input.maxLength=48
      const save=button(f?'저장':ids.size?'만들고 이동':'만들기',()=>{},'j54-on')
      save.type='submit'
      if(f){
        const remove=button('폴더 삭제',()=>{
          const inner=sheet54('폴더를 삭제할까요?')
          inner.append(node('p','',f.name+' 폴더에 있는 방은 아래 채팅방 목록에 남아요.'))
          const actions=node('div','j54-foot')
          actions.append(button('취소',folderSheet),button('폴더만 삭제',async()=>{
            if(await writeGroups(groups.filter(x=>x!==f))){shut54();mode(false);say('폴더만 삭제했어요.')}
          },'j54-danger'))
          inner.append(actions)
        },'j54-danger')
        row.append(remove)
      }
      row.append(button('취소',folderSheet),save)
      form.append(input,tip,row);p.append(form)
      input.focus();input.select()
      form.addEventListener('submit',async e=>{
        e.preventDefault()
        const name=input.value.trim()
        if(!name||groups.some(x=>x.id!==f?.id&&x.name.toLowerCase()===name.toLowerCase())||['보관함','채팅방'].includes(name)){
          tip.textContent='다른 폴더 이름을 입력하세요.';return
        }
        const id=f?.id||'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)
        const next=f?groups.map(x=>x===f?{...x,name}:x):[...groups,{id,name,rooms:[]}]
        if(!await writeGroups(ids.size?moved(next,id,ids):next))return
        if(ids.size){reveal(id);shut54();mode(false);jumpTo(id);say(ids.size+'개 대화방을 옮겼어요.')}
        else{archiveOpen=true;keepView();shut54();draw();jumpTo(id)}
      })
    }
    function confirmDelete(one){
      const rows=one?(allRows.includes(one)?[one]:[]):shown.filter(r=>selected.has(r.id))
      if(!rows.length||busy54)return
      const p=sheet54('대화방 '+rows.length+'개를 삭제할까요?')
      const names=node('ul','j54-names')
      for(const r of rows)names.append(node('li','',r.title+(r.who&&r.title!==r.who?' · '+r.who:'')))
      const actions=node('div','j54-foot'),msg=node('p','','선택한 방의 대화 기록이 삭제돼요. 캐릭터는 그대로 남아요.')
      const yes=button(rows.length+'개 삭제',async()=>{
        if(!ok()||busy54||!pop54.open||!p.isConnected)return
        busy54=true;pop54.setAttribute('aria-busy','true')
        const done=new Set()
        try{
          for(const r of rows){
            if(!ok()||!p.isConnected||(one?r!==one:!selected.has(r.id)))break
            try{await ctx.chats.delete(r.id);done.add(r.id);renamed54.delete(r.id)}
            catch(e){if(/PERMISSION|denied|forbidden/i.test(String(e?.message||e)))break}
          }
        }finally{busy54=false;pop54.removeAttribute('aria-busy')}
        if(!ok())return
        allRows=allRows.filter(r=>!done.has(r.id))
        for(const id of done){selected.delete(id);times.delete(id)}
        const remaining=rows.length-done.size
        if(remaining===0)selection=false
        let cleaned=true
        if(foldersOK&&[...done].some(id=>byId.has(id)))cleaned=await writeGroups(moved(groups,'',done))
        if(!ok())return
        shut54();draw()
        say(remaining?done.size+'개 삭제 · '+remaining+'개 실패. 남은 방과 채팅 권한을 확인하세요.':
          done.size+'개 대화방을 삭제했어요.'+(cleaned?'':' 폴더 정리는 실패했어요.'))
      },'j54-danger')
      actions.append(button('취소',shut54),yes)
      p.append(names,msg,actions)
    }
    let stampTimer=setInterval(()=>{
      if(ok()&&!doc.hidden&&!hash()){for(const id of cells.keys())displayTime(id);pump()}
    },10000)
    const resumed=()=>{if(ok()&&!doc.hidden&&!hash()){for(const id of cells.keys())displayTime(id);pump()}}
    doc.addEventListener('visibilitychange',resumed)
    window.addEventListener('hashchange',resumed)
    function dispose(){
      disposed=true;version++;stopPeople();clearTimeout(summaryTimer)
      clearInterval(stampTimer);clearTimeout(noticeTimer);clearTimeout(scrollTimer)
      observer?.disconnect();box.remove();shell.removeAttribute('bj54-home')
      doc.removeEventListener('visibilitychange',resumed);window.removeEventListener('hashchange',resumed)
      if(home54?.box===box)home54=null
      if(pop54.open&&!busy54)shut54()
    }
    return {box,shell,dispose,load,isSelecting:()=>selection,cancel:()=>mode(false),resume:resumed,
      searching:()=>peopleActive?!peopleSearch.hidden:!search.hidden,
      closeFind:()=>peopleActive?findPeople(false):toggleFind(false),
      people:()=>peopleActive,showChats:()=>switchTab(false),
      edited:afterEditor}
  }
  // Add controls without moving React-owned nodes or storing any field contents.
  Object.assign(paths,{
    bj58select:'M8 3H4a1 1 0 0 0-1 1v4m13-5h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4m13-5v4a1 1 0 0 1-1 1h-4M7 9h10M7 12h10M7 15h7',
    bj58copy:'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM3 16V5a2 2 0 0 1 2-2h10'
  })
  const fieldMap58=new Map(),personaRoots58=new Set()
  const box58='[class*=textareaWrapper]'
  const focus58=field=>{
    if(!field.isConnected||field.disabled)return false
    try{field.focus({preventScroll:true});field.select();field.setSelectionRange(0,field.value.length);return true}
    catch{return false}
  }
  function fieldTools58(field,label,small=false){
    const tools=node('span','bj58-tools'+(small?' bj58-small':''))
    const select=iconKey('bj58select',label+' 전체 선택',e=>{
      e.preventDefault();e.stopPropagation();focus58(field)
    },'bj58-action')
    let timer=0
    const copy=iconKey('bj58copy',label+' 복사',async e=>{
      e.preventDefault();e.stopPropagation()
      if(!field.isConnected||field.disabled)return
      const value=field.value
      if(!value){notifyRoom('복사할 내용이 없어요.');return}
      try{
        await navigator.clipboard.writeText(value)
      }catch{
        if(!alive||!field.isConnected||field.value!==value)return
        let done=false
        if(focus58(field))try{done=doc.execCommand('copy')}catch{}
        if(!done){notifyRoom('자동 복사가 차단됐어요. 선택된 내용을 직접 복사하세요.');return}
      }
      if(!alive||!copy.isConnected)return
      clearTimeout(timer);copy.toggleAttribute('data-ok',true);copy.replaceChildren(icon('bj52Check'))
      timer=setTimeout(()=>{copy.removeAttribute('data-ok');copy.replaceChildren(icon('bj58copy'))},1100)
    },'bj58-action')
    tools.addEventListener('mousedown',e=>e.preventDefault())
    tools.addEventListener('pointerdown',e=>e.stopPropagation())
    tools.append(select,copy)
    return tools
  }
  function grip58(el,label){
    const bar=node('span','bj58-grip')
    const min=48,max=40000
    bar.tabIndex=0;bar.setAttribute('role','separator');bar.setAttribute('aria-orientation','horizontal')
    title54(bar,label+' 높이 조절 · 끌어서 조절, 눌러서 내용에 맞추기')
    bar.setAttribute('aria-valuemin',min);bar.setAttribute('aria-valuemax',max)
    const actual=()=>el.offsetHeight||parseFloat(getComputedStyle(el).height)||min
    const set=h=>{
      const v=Math.round(Math.max(min,Math.min(max,h)))
      el.style.setProperty('--bj58-height',v+'px');el.toggleAttribute('bj58-custom',true)
      bar.setAttribute('aria-valuenow',v)
    }
    const reset=()=>{
      el.removeAttribute('bj58-custom');el.style.removeProperty('--bj58-height')
      bar.setAttribute('aria-valuenow',Math.round(actual()))
    }
    function fit(){
      if(el.hasAttribute('bj58-custom')&&el.scrollHeight<=el.clientHeight+1){reset();return}
      set(Math.max(actual()+40,el.scrollHeight+el.offsetHeight-el.clientHeight+2))
    }
    let pan=null,skip=0
    bar.setAttribute('aria-valuenow',Math.round(actual()))
    bar.addEventListener('pointerdown',e=>{
      if(e.button!==0||pan)return
      e.preventDefault();e.stopPropagation()
      const h=actual(),ratio=el.getBoundingClientRect().height/h
      pan={id:e.pointerId,start:e.clientY,h,ratio:ratio||1,moved:false}
      try{bar.setPointerCapture(e.pointerId)}catch{}
      bar.setAttribute('data-drag','')
    })
    bar.addEventListener('pointermove',e=>{
      if(pan?.id!==e.pointerId)return
      e.preventDefault();e.stopPropagation()
      const dy=(e.clientY-pan.start)/pan.ratio
      if(!pan.moved&&Math.abs(dy)<3)return
      pan.moved=true;set(pan.h+dy)
    })
    function stop(e){
      if(pan?.id!==e.pointerId)return
      const moved=pan.moved
      pan=null;bar.removeAttribute('data-drag')
      skip=Date.now()+550
      if(!moved&&e.type==='pointerup')fit()
    }
    for(const k of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(k,stop)
    bar.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation()
      if(Date.now()>skip)fit()
    })
    bar.addEventListener('keydown',e=>{
      if(!['ArrowUp','ArrowDown','Home','End','Enter',' '].includes(e.key))return
      e.preventDefault();e.stopPropagation()
      if(e.key==='Home')reset()
      else if(e.key==='End'||e.key==='Enter'||e.key===' ')fit()
      else set(actual()+(e.key==='ArrowDown'?1:-1)*(e.shiftKey?80:28))
    })
    return bar
  }
  function place58(el,anchor,label,owner,inline=false){
    if(!anchor||!owner||el.disabled||el.readOnly||fieldMap58.has(el))return
    const many=el.tagName==='TEXTAREA'
    const tools=fieldTools58(el,label,inline||!many||anchor.matches(box58))
    const wrap=many&&el.parentElement.matches(box58)?el.parentElement:null
    let bar=null,watch=null
    const position=()=>{
      if(!el.isConnected||!el.offsetHeight)return
      const x=(el.offsetLeft+el.offsetWidth-1)+'px',y=(el.offsetTop+el.offsetHeight/2)+'px'
      if(tools.style.left!==x)tools.style.left=x
      if(tools.style.top!==y)tools.style.top=y
    }
    if(inline){
      tools.classList.add('bj58-inline')
      anchor.setAttribute('bj58-line','');el.setAttribute('bj58-inset','')
      if(typeof ResizeObserver==='function'){
        watch=new ResizeObserver(position);watch.observe(el);watch.observe(anchor)
      }
      position()
    }else anchor.setAttribute('bj58-row','')
    anchor.append(tools)
    if(many){
      el.setAttribute('bj58-size','')
      wrap?.setAttribute('bj58-wrap','')
      bar=grip58(el,label);el.after(bar)
    }
    const scope=owner.querySelector('[data-spindle-mount=character_editor_tab],[data-spindle-mount=persona_editor_tab]')?.dataset.spindleScope
    fieldMap58.set(el,{el,anchor,tools,owner,wrap,scope,bar,dispose(){
      watch?.disconnect();bar?.remove();tools.remove()
      if(!q(':scope > .bj58-inline',anchor))anchor.removeAttribute('bj58-line')
      if(!q(':scope > .bj58-tools:not(.bj58-inline)',anchor))anchor.removeAttribute('bj58-row')
      for(const key of ['bj58-size','bj58-custom','bj58-inset'])el.removeAttribute(key)
      el.style.removeProperty('--bj58-height');wrap?.removeAttribute('bj58-wrap')
      fieldMap58.delete(el)
    }})
  }
  function aliveField58(item){
    if(!item?.owner.isConnected||!item.owner.contains(item.el)||fieldMap58.get(item.el)!==item)return false
    if(!item.scope)return true
    return q('[data-spindle-mount=character_editor_tab],[data-spindle-mount=persona_editor_tab]',item.owner)?.dataset.spindleScope===item.scope
  }
  function syncFields58(){
    for(const item of fieldMap58.values()){
      if(!aliveField58(item)||!item.tools.isConnected||(item.bar&&!item.bar.isConnected)||item.el.disabled||item.el.readOnly)item.dispose()
    }
    for(const root of personaRoots58)if(!root.isConnected||!q('[data-spindle-mount=persona_editor_tab]',root)){
      root.removeAttribute('bj58-persona');personaRoots58.delete(root)
    }
    const modal=editor54?.modal
    if(modal){
      for(const el of all('textarea,input[type=text],input:not([type])',modal)){
        if(fieldMap58.has(el)||el.closest('[class*=extensionTabShell]'))continue
        const group=el.closest('[class*=fieldGroup]'),greeting=el.closest('[class*=greetingItem]')
        if(el.matches('input[class*=nameInput],input[class*=greetingNameInput],input[class*=perspectiveLayerNameInput]')){
          place58(el,el.parentElement,el.getAttribute('aria-label')||el.placeholder||'캐릭터 이름',modal,true)
        }else if(el.matches('textarea')&&greeting){
          place58(el,q('[class*=greetingHeader]',greeting),q('[class*=greetingLabel]',greeting)?.textContent.trim()||'추가 인사말',modal)
        }else if(group&&el.matches('textarea,input[class*=fieldInput]')){
          const label=q('[class*=fieldLabel]:not([class*=fieldLabelRow])',group)
          const anchor=q(':scope>[class*=headerRow],:scope>[class*=fieldLabelRow]',group)||label
          place58(el,anchor,label?.textContent.trim()||el.placeholder||'내용',modal)
        }
      }
    }
    for(const mount of all('[data-spindle-mount=persona_editor_tab]')){
      const root=mount.parentElement?.parentElement
      if(!root)continue
      if(!personaRoots58.has(root)){personaRoots58.add(root);root.setAttribute('bj58-persona','')}
      for(const el of all('textarea,input[type=text]',root)){
        if(fieldMap58.has(el))continue
        if(el.matches('input[class*=nameInput],input[class*=titleInput]')){
          place58(el,el.parentElement,el.placeholder||(el.matches('[class*=nameInput]')?'페르소나 이름':'제목'),root,true)
        }else if(el.matches('input[class*=pronounInput]')){
          const cap=el.closest('label')?.querySelector('[class*=pronounLabel]')
          place58(el,cap,cap?.textContent.trim()||'대명사',root)
        }else if(el.matches('textarea[class*=descTextarea]')){
          const cap=el.closest('[class*=section]')||root
          place58(el,q('[class*=descriptionHeader]',cap),q('[class*=descriptionLabel]',cap)?.textContent.trim()||'페르소나 설명',root)
        }
      }
    }
    for(const el of all('textarea[class*=addonContent],input[class*=addonLabelInput],input[class*=outletInput]')){
      const card=el.closest('[class*=addonCard]')
      if(!card)continue
      if(el.tagName==='INPUT'){
        place58(el,el.parentElement,el.matches('[class*=outletInput]')?'아웃렛 이름':'추가 설정 이름',card,true)
      }else place58(el,el.closest(box58)||q('[class*=addonTopRow]',card),'추가 설정 내용',card)
    }
    syncExpanded58()
  }

  // ExpandedTextEditor lives in a body portal. Bind it to the exact launcher,
  // including its owner and active variant, never to a label or matching text.
  let launching58=null,expanded58=null
  const fullSel58='body > div[class*=overlay]:has([class*=highlightInner] > textarea,textarea[data-keyboard-caret-managed=true])'
  const fullInput58='[class*=highlightInner] > textarea,textarea[data-keyboard-caret-managed=true]'
  const fingerprint58=item=>editor54?.modal.contains(item.el)?editor54.keyFor(item.el):''
  function releaseExpanded58(){
    if(!expanded58)return
    const s=expanded58
    clearTimeout(s.timer);s.tools.remove();s.layer.removeAttribute('bj58-full')
    expanded58=null
  }
  function bridge58(s,closing=false){
    if(!s||s!==expanded58)return true
    if(s.composing&&!closing)return true
    if(!aliveField58(s.item)||fingerprint58(s.item)!==s.key)return false
    const source=s.item.el
    const incoming=s.pending??s.large.value
    const fresh=s.pending!=null
    s.pending=null
    if(source.disabled||source.readOnly)return false
    if(incoming===s.last&&!fresh&&source.value!==s.last)return true
    if(source.value!==incoming){
      // A delayed controlled-input render may have reset the expanded field.
      // Send its captured value through the compact field's native React path.
      // The normal shared-state case does not send duplicate input events.
      if(!fresh&&source.value!==s.last)return false
      const setter=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set
      setter.call(source,incoming)
      source.dispatchEvent(new Event('input',{bubbles:true,composed:true}))
      if(source.value!==incoming){s.pending=incoming;return false}
    }else if(incoming!==s.last&&editor54?.modal.contains(source)){
      editor54.track(source)
    }
    s.last=incoming
    return true
  }
  function expandedInput58(e){
    let s=expanded58
    if(!s&&launching58){syncExpanded58();s=expanded58}
    if(!s||s.large!==e.target)return
    if(e.type==='compositionstart'){s.composing=true;return}
    if(e.type==='compositionend')s.composing=false
    s.pending=e.target.value;clearTimeout(s.timer)
    if(s.composing||e.isComposing)return
    s.timer=setTimeout(()=>{
      if(!bridge58(s))notifyRoom('원래 항목에 반영하지 못했어요. 내용을 복사해 두세요.')
    },0)
  }
  function beforeClose58(s){
    if(s.composing&&doc.activeElement===s.large)s.large.blur()
    if(bridge58(s,true))return true
    notifyRoom('원래 항목이 바뀌었어요. 내용을 복사한 뒤 다시 닫아 주세요.')
    if(s.warned)return true
    s.warned=true
    return false
  }
  function fieldClick58(e){
    const btn=e.target?.closest?.('button')
    if(btn?.matches('[class*=expandBtn]')){
      const el=q(':scope>textarea',btn.parentElement)
      const item=fieldMap58.get(el)
      if(item&&aliveField58(item)){
        launching58={item,key:fingerprint58(item),until:Date.now()+1800}
        schedule()
      }
      return
    }
    const s=expanded58
    if(s&&(btn===s.close||e.target===s.layer)&&!beforeClose58(s)){
      e.preventDefault();e.stopImmediatePropagation()
    }
  }
  function syncExpanded58(){
    let s=expanded58
    if(s&&(!s.layer.isConnected||!s.large.isConnected)){
      if(aliveField58(s.item))bridge58(s,true)
      releaseExpanded58();s=null
    }
    if(s){
      if(!s.composing&&s.pending==null&&s.large.value===s.item.el.value&&s.large.value!==s.last)bridge58(s)
      return
    }
    if(launching58&&(!aliveField58(launching58.item)||Date.now()>launching58.until))launching58=null
    if(!launching58&&!fieldMap58.size)return
    const layer=all(fullSel58).at(-1)
    if(!layer)return
    const large=q(fullInput58,layer),close=q('button[class*=closeBtn]',layer)
    const head=q('[class*=headerContent]',layer)
    const masked=[...fieldMap58.values()].filter(i=>i.wrap&&i.el.getAttribute('aria-hidden')==='true'&&i.el.style.visibility==='hidden')
    const item=launching58?.item||(masked.length===1?masked[0]:null)
    if(!item||!large||!close||!head||!aliveField58(item))return
    if(masked.length&&!masked.includes(item))return
    const tools=fieldTools58(large,'전체보기',true)
    head.append(tools);layer.setAttribute('bj58-full','')
    expanded58={layer,large,close,item,tools,key:launching58?.key??fingerprint58(item),last:item.el.value,
      composing:false,pending:null,timer:0,warned:false}
    launching58=null
  }
  function fullBack58(){
    if(launching58||expanded58)syncExpanded58()
    const s=expanded58
    if(!s?.close.isConnected)return null
    return {kind:'expanded-text',close:()=>s.close.click()}
  }
  function fieldEscape58(e){
    if(e.key!=='Escape'||!expanded58)return
    if(e.isComposing||e.keyCode===229||expanded58.composing){
      e.stopImmediatePropagation();return
    }
    if(!beforeClose58(expanded58)){e.preventDefault();e.stopImmediatePropagation()}
    // The native shortcut also handles its own find/replace controls.
  }
  const fieldEvents58=['input','compositionstart','compositionend']
  for(const type of fieldEvents58)doc.addEventListener(type,expandedInput58,true)
  doc.addEventListener('click',fieldClick58,true)
  window.addEventListener('keydown',fieldEscape58,true)
  function disposeFields58(){
    for(const item of fieldMap58.values())item.dispose()
    for(const root of personaRoots58)root.removeAttribute('bj58-persona')
    personaRoots58.clear()
    releaseExpanded58();launching58=null
  }
  function unmountFields58(){
    disposeFields58()
    for(const type of fieldEvents58)doc.removeEventListener(type,expandedInput58,true)
    doc.removeEventListener('click',fieldClick58,true)
    window.removeEventListener('keydown',fieldEscape58,true)
  }

  // Character drafts are owned by the host. Await its writes and compare the persisted fields.
  function syncEditor54(){
    const a=q('[data-spindle-mount=character_editor_tab]')
    const tabs=a?.parentElement,modal=tabs?.parentElement
    const id=(a?.dataset.spindleScope||'').match(/^character-editor:([^:]+):tab$/)?.[1]
    if(editor54&&(!modal||editor54.modal!==modal||editor54.id!==id||editor54.tabs!==tabs))editor54.dispose()
    if(!modal||!validId(id)||id==='none'||!q('input[class*=nameInput]',modal))return
    if(!editor54)editor54=buildEditor54(modal,tabs,id)
    editor54?.sync()
  }
  function buildEditor54(modal,tabs,id){
    const name=q('input[class*=nameInput]',modal),header=q(':scope>[class*=header]',modal)
    const content=q(':scope>[class*=tabContent]',modal)
    if(!header||!content||!name)return null
    const strip=node('div','j54-state'),status=node('span','', '자동 저장 켜짐'),save=button('',manual,'j54-save')
    save.append(icon('bj52Check'),node('span','','저장'));title54(save,'저장하고 입력 내용 확인')
    status.setAttribute('role','status');strip.append(status,save)
    const menu=button('',openTabs,'j54-tabmenu'),label=node('span','','더보기')
    menu.append(label,icon('bj53Down'));menu.setAttribute('aria-label','캐릭터 편집 탭 더보기')
    modal.setAttribute('bj54-editor','')
    modal.append(strip);tabs.append(menu)
    let revision=0,timer=0,pendingAt=0,attempt=0,disposed=false,working=false,untracked=false
    const dirty=new Map(),buttons=()=>all(':scope > button:not(.j54-tabmenu)',tabs)
    const activeIndex=()=>buttons().findIndex(b=>b.matches('[class*=tabActive],[aria-selected=true]'))
    const current=()=>alive&&!disposed&&modal.isConnected&&!!q('[data-spindle-mount=character_editor_tab][data-spindle-scope="character-editor:'+id+':tab"]',tabs)
    function message(s,flag=''){
      setText(status,s);status.dataset.flag=flag;status.title=s
    }
    function openTabs(){
      const page=sheet54('캐릭터 설정')
      const n=activeIndex()
      buttons().forEach((b,i)=>{
        const line=line54(n===i?'bj52Check':'',b.textContent.trim(),()=>{
          shut54();if(current()&&liveBtn(b))b.click()
        })
        if(n!==i)line.firstChild.style.visibility='hidden'
        else line.classList.add('j54-on')
        line.disabled=b.disabled;page.append(line)
      })
    }
    function sync(){
      const tabsNow=buttons(),pos=activeIndex()
      const currentTitle=pos>=3?tabsNow[pos].textContent.trim():'더보기'
      setText(label,currentTitle);menu.classList.toggle('j54-current',pos>=3)
      for(const el of all('[class*=fieldGroup]',content)){
        const help=q(':scope>[class*=fieldHelper]',el)
        const caption=q('[class*=fieldLabel]:not([class*=fieldLabelRow])',el)
        if(!help||!caption||q('.j54-help',caption))continue
        const b=icon54('j54help',caption.textContent.trim()+' 설명',e=>{
          e.preventDefault();e.stopPropagation()
          b.setAttribute('aria-expanded',String(el.toggleAttribute('bj54-hint')))
        })
        b.classList.add('j54-help');b.setAttribute('aria-expanded','false')
        caption.append(b);el.setAttribute('bj54-assist','')
      }
    }
    function keyFor(el){
      if(el===name)return 'name'
      const tab=activeIndex()
      if(!content.contains(el))return ''
      const group=el.closest('[class*=fieldGroup]')
      if(!group)return ''
      const list=all('[class*=fieldGroup]',content).filter(g=>q('textarea[class*=fieldTextarea]',g))
      const i=list.indexOf(group)
      if(el.matches('textarea[class*=fieldTextarea]')){
        if(tab===0){
          const variants=all('[class*=variantBar] button[class*=variantTab]',group)
          const vi=variants.findIndex(b=>b.matches('[class*=variantTabActive]'))
          const k=['description','personality','scenario'][i]
          if(k)return vi>0?k+'/'+(vi-1):k
        }
        if(tab===1)return ['system_prompt','post_history_instructions'][i]||''
        if(tab===2){
          const rows=all('[class*=greetingItem] textarea[class*=fieldTextarea]',content)
          const gi=rows.indexOf(el)
          if(gi>=0)return 'alternate_greetings/'+gi
          return ['first_mes','mes_example'][i]||''
        }
        if(tab===3&&i===0)return 'creator_notes'
      }
      if(tab===3&&el.matches('input[class*=fieldInput]')){
        const index=all('input[class*=fieldInput]',content).indexOf(el)
        return ['alternate_character_name','creator'][index]||''
      }
      return ''
    }
    function valueOf(record,key){
      if(key.startsWith('alternate_greetings/'))return record.alternate_greetings?.[Number(key.split('/')[1])]
      if(key==='alternate_character_name')return record.extensions?.alternate_character_name||''
      if(key.includes('/')){
        const [field,index]=key.split('/')
        return record.extensions?.alternate_fields?.[field]?.[Number(index)]?.content
      }
      return record[key]
    }
    const normalized=s=>String(s??'').replace(/\r\n?/g,'\n')
    function remember(el){
      const k=keyFor(el)
      if(k)dirty.set(k,k==='name'||k==='alternate_character_name'?el.value.trim():el.value)
      return k
    }
    function change(e){track(e.target)}
    function track(el){
      if(el===name||el.matches?.('input[type=file]'))summaryChanged=true
      if(!el.matches?.('textarea,input:not([type=file],[type=search],[type=hidden])'))return
      if(!remember(el))untracked=true
      revision++;attempt++;working=false;save.disabled=false
      clearTimeout(timer)
      pendingAt=Date.now()
      if(!name.value.trim()){message('이름을 입력하세요.','error');return}
      message('자동 저장 대기 중…')
      timer=setTimeout(()=>verify(false),2250)
    }
    async function manual(){
      if(!current()||working)return
      if(!name.value.trim()){name.focus();message('이름을 입력하세요.','error');return}
      if(modal.contains(doc.activeElement))doc.activeElement.blur()
      remember(name)
      for(const el of all('textarea[class*=fieldTextarea]',content))remember(el)
      await verify(true)
    }
    async function verify(explicit){
      if(!current()||working)return
      clearTimeout(timer)
      const stamp=++attempt,rev=revision,valid=()=>current()&&stamp===attempt&&rev===revision
      const check=new Map(dirty)
      working=true;save.disabled=true
      message(explicit?'저장 중…':'저장 확인 중…')
      try{
        try{if(explicit&&ctx.ui?.characterEditor?.flush){
          const editor=ctx.ui.characterEditor
          const state=await editor.getState?.()
          if(valid()&&state?.open&&state.characterId===id)await editor.flush()
        }}catch{/* The optional extension fields are separate from the core editor. */}
        if(!valid())return
        if(!check.size){message('기타 설정은 앱에서 자동 저장해요.');return}
        const wait=Math.max(0,pendingAt+2100-Date.now())
        for(const ms of [wait,420,850,1750]){
          if(ms)await new Promise(resolve=>setTimeout(resolve,ms))
          if(!valid())return
          let record
          try{record=await ctx.characters.get(id)}catch{continue}
          if(!valid())return
          if(!record||record.id!==id)continue
          if([...check].every(([key,wanted])=>normalized(valueOf(record,key))===normalized(wanted))){
            dirty.clear();pendingAt=0
            const now=new Date(),clock=pad54(now.getHours())+':'+pad54(now.getMinutes())
            message((untracked?'기본 입력 저장됨':'저장됨')+' · '+clock,'ok')
            return
          }
        }
        if(valid())message('저장 미확인 · 입력값을 확인하세요.','error')
      }catch{if(valid())message('저장을 확인하지 못했어요.','error')}
      finally{if(valid()){working=false;save.disabled=false}}
    }
    const changedTab=new MutationObserver(schedule)
    for(const b of buttons())changedTab.observe(b,{attributes:true,attributeFilter:['class','aria-selected']})
    modal.addEventListener('input',change,true)
    function dispose(){
      disposed=true;clearTimeout(timer);changedTab.disconnect();dirty.clear()
      modal.removeEventListener('input',change,true)
      strip.remove();menu.remove();modal.removeAttribute('bj54-editor')
      for(const b of all('.j54-help',modal))b.remove()
      for(const g of all('[bj54-assist]',modal)){g.removeAttribute('bj54-assist');g.removeAttribute('bj54-hint')}
      if(editor54?.modal===modal)editor54=null
    }
    let summaryChanged=false
    return {id,modal,tabs,sync,dispose,track,keyFor,summaryChanged:()=>summaryChanged}
  }
  function dispose54(){
    home54?.dispose();editor54?.dispose();renamed54.clear()
    for(const b of all('.j54-return'))b.remove()
    if(pop54.open)pop54.close()
    window.removeEventListener('keydown',escape54,true)
    pop54.remove()
  }

  function syncLanding(){
    const wrap=q('[data-component=LandingPageTabs]')
    if(!wrap)return
    const native=q(':scope > div > button[aria-haspopup=menu]',wrap)
    if(!native){q('.bj-view-toggle',wrap)?.remove();return}
    const toggle=mount(wrap,'bj-view-toggle','',()=>{
      const expanded=toggle.getAttribute('aria-expanded')!=='true'
      toggle.setAttribute('aria-expanded',String(expanded))
      toggle.setAttribute('aria-label',expanded?'보기 옵션 접기':'보기 옵션 열기')
    })
    if(!toggle.firstChild){
      toggle.append(icon('settings'))
      toggle.setAttribute('aria-label','보기 옵션 열기');toggle.setAttribute('aria-expanded','false')
    }
  }
  const chatSettings=button('설정',settings,'bj-inchat')
  chatSettings.hidden=true
  head.append(chatSettings)
  function adapt(m){
    chatSettings.hidden=!isChat()||!!m
    syncReader(m)
    syncPanels53()
    syncHome54()
    const previousEditor=editor54
    syncEditor54()
    syncFields58()
    syncPersona59()
    if(previousEditor&&!editor54){
      floatingClose57()?.click()
      home54?.edited(previousEditor)
    }
    if(location.pathname==='/'&&!home54)syncLanding()
    if(prefs||q('body > div > [data-liquid-glass-surface]'))syncPreferences()
    if(m==='settings'&&!detail&&!page.hidden){
      const sig=entries().map(t=>t.id+t.label).join('|')
      if(sig!==lastTabs&&sig){
        const section=q('section',page),prev=q('.bj-find input',page)
        if(section){
          const focused=prev===doc.activeElement
          section.replaceChildren();renderSettings(section,prev?.value||'')
          if(focused)q('.bj-find input',page)?.focus({preventScroll:true})
        }
      }
    }
    for(const el of added)if(!el.isConnected)added.delete(el)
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
    checkStop63()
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
    if(!valid){resetPersona59();disposeFields58();home54?.dispose();editor54?.dispose();resetHeader53();syncReader("inactive");closeSheet();bar.hidden=page.hidden=true;attr('bj-dock',false);return}
    const open=isOpen(),m=hash(),dialog=q(dlgSel)
    const path=location.pathname
    if(prevPath&&prevPath!==path){
      closeSheet()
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
    watchWrapper()
    adapt(m)
    syncBack()
    syncExit55()
    const dock=!!m||!isChat()||!!dialog||(open&&!shelfActive)||prefs&&!!q('[bj-preferences]')
    bar.hidden=!dock
    attr('bj-dock',dock)
    const current=m||(dialog?'room':path==='/'?'home':'')
    for(const b of bar.children){
      if(current===b.dataset.tab)b.setAttribute('aria-current','page')
      else b.removeAttribute('aria-current')
    }
  }
  const observer=new MutationObserver(records=>{
    inspect60(records)
    inspectReceipts67(records)
    detectPortals62(records)
    inspectAdded53(records)
    if(records.some(r=>r.type==='attributes'||(!page.contains(r.target)&&!dialogNode.contains(r.target)&&(!r.target.closest||!r.target.closest('[data-message-prose]')))))schedule()
  })
  observer.observe(doc.body,{subtree:true,childList:true})
  let lastWrapper=null, watchedSide=null
  const watchWrapper=()=>{
    const wrap=q(drawer)?.parentElement
    if(wrap&&lastWrapper!==wrap){lastWrapper=wrap;observer.observe(wrap,{attributes:true,attributeFilter:['class'],childList:true})}
    const side=q('[data-liquid-glass-surface] nav:has(>button[class*=navBtn])')
    if(side&&watchedSide!==side){watchedSide=side;observer.observe(side,{attributes:true,attributeFilter:['class'],childList:true,subtree:true})}
    if(!side)watchedSide=null
  }
  watchWrapper()
  const unwatch=ctx.ui?.events?.onDrawerChange?.(schedule)
  const onHistory=historyChanged
  function onKey(e){
    if(dialogNode.open||expanded58||editorModal57())return
    if(e.key==='Escape'&&reasonFromList&&isReason53()&&!e.defaultPrevented&&!q('[aria-modal=true]')){
      e.preventDefault();selectPage53('connections');return
    }
    if(e.key!=='Escape'||e.defaultPrevented||!hash()||detail||q('body > div > div[data-liquid-glass-surface]'))return
    const surface=backSurface()
    if(surface){surface.close();schedule();return}
    if(history.state?.idx>0)history.back()
    else{changeHash('',true);leave();schedule()}
  }
  window.addEventListener('popstate',onHistory)
  window.addEventListener('hashchange',schedule)
  window.addEventListener('resize',schedule)
  window.addEventListener('keydown',onKey)
  refresh()
  return ()=>{
    alive=false
    window.removeEventListener('click',askStop63,true)
    dialogNode.removeEventListener('close',checkStop63)
    checkStop63()
    clearBack()
    forget55()
    dispose60();disposePortrait62()
    unmount59()
    unmountFields58()
    dispose54()
    dispose53()
    disposeReader()
    if(frame)cancelAnimationFrame(frame)
    unwatch?.()
    observer.disconnect();cssObserver.disconnect()
    window.removeEventListener('popstate',onHistory)
    window.removeEventListener('hashchange',schedule)
    window.removeEventListener('resize',schedule)
    window.removeEventListener('keydown',onKey)
    if(hash())changeHash('',true)
    closeSheet()
    for(const n of [theme,style,bar,page,logo,head,dialogNode,...added])n.remove()
    added.clear()
    if(oldSheet)oldSheet.disabled=false
    for(const k of ['bj-active','bj-mobile','bj-detail','bj-cover','bj-dock'])root.removeAttribute(k)
    for(const el of all('[bj-list],[bj-preferences]')){el.removeAttribute('bj-list');el.removeAttribute('bj-preferences')}
  }
}

/* Byeolji Ink Notes, local subset of Nanum Pen Script with a new family name.
Copyright (c) 2010, NHN Corporation (http://www.nhncorp.com),
with Reserved Font Name Nanum, Naver Nanum, NanumGothic, Naver 
NanumGothic, NanumMyeongjo, Naver NanumMyeongjo, NanumBrush, Naver
NanumBrush, NanumPen, Naver NanumPen.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
