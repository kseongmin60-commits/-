// Byeolji Navigation • UI 5.18.0. Local UI only. Uses the host's own router and editors.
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
/* 5.18.0 • Compact punctuation and reply metadata */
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
      for(const k of ['input','output','cached','cost']){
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
      for(const [key,label] of [['input','입력'],['cached','입력 중 캐시 읽기'],['output','출력']]){
        const {sum,known}=t[key]
        const term=node('dt','',label)
        if(known&&known<t.count)term.append(node('small','',count(known)+'건 기준'))
        list.append(term,node('dd','',known?count(sum)+' 토큰':'미기록'))
      }
      body.append(list)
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
      for(const k of ['cost','input','output','cached'])t[k]={sum:0,known:0}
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
    if(shadow)rules+=base+'.dem-tail{display:none!important}'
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
    return {stamp,input,cached,output,cost,model}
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
      const labels=['시각','입력','캐시 읽기','출력','USD']
      line(labels,true)
      const reportLines=['최근 응답 · 토큰 수 · — 미기록',labels.join(' / ')]
      for(const x of data){
        const values=[x.stamp,number(x.input),number(x.cached),number(x.output),x.cost==null?'—':x.cost.toFixed(5)]
        line(values)
        reportLines.push(values.join(' / ')+(x.model?' · '+x.model:''))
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
    if(side==='right')heading.append(node('span','bj61-version','5.18.0'))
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
  const marks67=[stars59,quote67]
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
  function visibleText67(card){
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
    const value=visibleText67(card)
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
    for(const [label,value] of [['입력 토큰',rec.input],['캐시 읽기',rec.cached],['캐시 쓰기',rec.write],['출력·추론',rec.output]]){
      dl.append(node('dt','',label),node('dd','',fmt67(value)))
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
    if(!el?.closest?.('[data-component=ChatView]')||el.closest('button,a,input,textarea,select,summary,video,audio,iframe,[contenteditable=true],[role=button],[role=dialog],[data-component=InputArea],[data-select-mode=true],[class*=panelOuterMobile],[class*=portraitBackdrop]'))return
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
      p.append(line54('j54more','루미버스 기본 목록',nativeList),node('p','j55-version','별지 내비게이션 5.18.0'))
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
