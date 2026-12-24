// Byeolji Navigation • UI 4.0. Local UI only. Uses the host's own router and editors.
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
html[bj-active] [data-spindle-mount=chat_top_dock] [class*=nativeDockActions]:has(>.bj-jump)>button:not(.bj-jump){display:none!important}
html[bj-active] [data-spindle-mount=chat_top_dock] .bj-jump{min-height:36px;color:var(--bj-mid);background:none;font-size:14px}
html[bj-active] [data-spindle-mount=chat_top_dock] .bj-jump::after{content:"⌄";font-size:14px}
html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action]:not([data-composer-action=persona],[data-composer-action=connections]),html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-pinned]{display:none!important}
html[bj-active] [data-component=InputArea] .bj-tools{order:1;white-space:nowrap;min-height:40px}
html[bj-active] [data-component=InputArea] .bj-tools svg{width:16px;height:16px;stroke-width:3.5}
html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action=connections]>button{order:2;margin-left:auto}
html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action=persona]>button{width:40px;padding:0}
html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action=persona]>button::after{content:none}
@media(max-width:375px){
 html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action=connections]>button::after{content:none}
 html[bj-active] [data-component=InputArea] div:has(>.bj-tools)>[data-composer-action=connections]>button{margin-left:0}
 html[bj-active] [data-component=InputArea] .bj-tools{padding:0 8px}
}
@media(max-width:700px){
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories){display:flex!important;flex-direction:row!important;flex:0 0 auto!important;width:100%!important;max-width:none!important;min-height:52px!important;height:auto!important;box-sizing:border-box!important;padding:6px 15px!important;border:none;background:var(--bj-paper)}
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories)>button:not(.bj-categories){display:none!important}
 html[bj-active] .bj-categories{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:42px;font-size:15px;color:var(--bj-fg);background:var(--by4-muted-bg,var(--bj-tint));border:none;border-radius:12px;width:100%;padding:8px 12px;text-align:left}
 html[bj-active] .bj-categories:after{content:"항목 변경";font-size:13px;color:var(--bj-hot)}
}
@media(min-width:701px){html[bj-active] .bj-categories{display:none}}
@media(max-height:510px){html[bj-active] #bj-tray{max-height:calc(100dvh - 10px)}}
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
    const key=t=>/lumibooks|루미북스/i.test(t.label+' '+t.id)?'books':/receipt|영수증/i.test(t.label+' '+t.id)?'receipt':t.id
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
  doc.body.append(dialogNode)
  function pick(title,list){
    if(!list.length||dialogNode.open)return
    const sheet=node('section'),cap=node('div','bj-tray-head'),name=node('h2','',title)
    name.id='bj-tray-name'
    const close=button('닫기',closeSheet,'bj-dismiss')
    cap.append(name,close);sheet.append(cap)
    const grid=node('div','bj-tray-items')
    for(const [control,text] of list){
      const b=button(text,()=>{
        closeSheet()
        if(control.isConnected&&!control.disabled)control.click()
        schedule()
      },'bj-choice')
      b.disabled=control.disabled||control.getAttribute('aria-disabled')==='true'
      if(control.matches('[aria-pressed=true],[aria-expanded=true],[class*=navBtnActive],[class*=actionBtnActive]'))b.classList.add('bj-on')
      grid.append(b)
    }
    sheet.append(grid);dialogNode.replaceChildren(sheet)
    dialogNode.showModal()
  }
  const added=new Set()
  function mount(parent,cls,name,fn,first=false){
    let el=q(':scope > .'+cls,parent)
    if(!el){el=button(name,fn,cls);el.dataset.bjAdded='';added.add(el);if(first)parent.prepend(el);else parent.append(el)}
    return el
  }
  const chatTools='[data-component=InputArea] > div:has(> [data-spindle-mount=chat_actions])'
  const topTools='[data-spindle-mount=chat_top_dock] > [class*=nativeDockActions]'
  function syncActions(){
    if(typeof dialogNode.showModal!=='function')return
    const bar=q(chatTools)
    if(bar){
      const get=()=>all(':scope > [data-composer-action] > button,:scope > button[data-composer-pinned]',bar)
        .map(b=>[b,labels[b.dataset.composerPinned||b.parentElement.dataset.composerAction]||nativeLabel(b)||b.parentElement.dataset.composerAction||'기타 도구'])
      if(get().length>0){
        const toggle=mount(bar,'bj-tools','',()=>pick('대화 도구',get()),true)
        if(!toggle.firstChild){toggle.append(icon('more'),node('span','','도구'));toggle.setAttribute('aria-haspopup','dialog')}
      }else q('.bj-tools',bar)?.remove()
    }
    const top=q(topTools)
    if(top){
      const get=()=>all(':scope > button:not([data-bj-added])',top).map(b=>[b,nativeLabel(b)]).filter(x=>x[1])
      const existing=q('.bj-jump',top)
      if(get().length>=2&&get().length===all(':scope > button:not([data-bj-added])',top).length){
        mount(top,'bj-jump','대화 탐색',()=>pick('대화 탐색',get()))
      }else existing?.remove()
    }
  }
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
    if(isChat())syncActions()
    if(location.pathname==='/')syncLanding()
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
    if(!valid){closeSheet();bar.hidden=page.hidden=true;attr('bj-dock',false);return}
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
    const dock=!!m||!isChat()||!!dialog||open||prefs&&!!q('[bj-preferences]')
    bar.hidden=!dock
    attr('bj-dock',dock)
    const current=m||(dialog?'room':path==='/'?'home':'')
    for(const b of bar.children){
      if(current===b.dataset.tab)b.setAttribute('aria-current','page')
      else b.removeAttribute('aria-current')
    }
  }
  const observer=new MutationObserver(records=>{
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
  const onHistory=()=>{request++;schedule()}
  function onKey(e){
    if(dialogNode.open)return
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
    closeSheet()
    for(const n of [theme,style,bar,page,logo,head,dialogNode,...added])n.remove()
    added.clear()
    if(oldSheet)oldSheet.disabled=false
    for(const k of ['bj-active','bj-mobile','bj-detail','bj-cover','bj-dock'])root.removeAttribute(k)
    for(const el of all('[bj-list],[bj-preferences]')){el.removeAttribute('bj-list');el.removeAttribute('bj-preferences')}
  }
}
