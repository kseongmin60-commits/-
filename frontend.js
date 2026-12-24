// Byeolji Navigation • UI 5.2. Local UI only. Uses the host's own router and editors.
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
@media(max-width:700px){
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories){display:flex!important;flex-direction:row!important;flex:0 0 auto!important;width:100%!important;max-width:none!important;min-height:52px!important;height:auto!important;box-sizing:border-box!important;padding:6px 15px!important;border:none;background:var(--bj-paper)}
 html[bj-active] [data-liquid-glass-surface] nav:has(>.bj-categories)>button:not(.bj-categories){display:none!important}
 html[bj-active] .bj-categories{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:42px;font-size:15px;color:var(--bj-fg);background:var(--by4-muted-bg,var(--bj-tint));border:none;border-radius:12px;width:100%;padding:8px 12px;text-align:left}
 html[bj-active] .bj-categories:after{content:"항목 변경";font-size:13px;color:var(--bj-hot)}
}
@media(min-width:701px){html[bj-active] .bj-categories{display:none}}
@media(max-height:510px){html[bj-active] #bj-tray{max-height:calc(100dvh - 10px)}}

/* 5.1 – room only. No changes to the user's stored theme. */
html[bj-reader]{--bj51-paw:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cellipse%20cx%3D%225.2%22%20cy%3D%2213.1%22%20rx%3D%223.15%22%20ry%3D%224.45%22%20transform%3D%22rotate(-24%205.2%2013.1)%22%2F%3E%3Cellipse%20cx%3D%2212.05%22%20cy%3D%227.1%22%20rx%3D%223.3%22%20ry%3D%224.7%22%20transform%3D%22rotate(-10%2012.05%207.1)%22%2F%3E%3Cellipse%20cx%3D%2219.95%22%20cy%3D%227.1%22%20rx%3D%223.3%22%20ry%3D%224.7%22%20transform%3D%22rotate(10%2019.95%207.1)%22%2F%3E%3Cellipse%20cx%3D%2226.8%22%20cy%3D%2213.1%22%20rx%3D%223.15%22%20ry%3D%224.45%22%20transform%3D%22rotate(24%2026.8%2013.1)%22%2F%3E%3Cpath%20d%3D%22M16%2014.1C12.5%2014.1%2011.65%2016.9%209.4%2019.1C7.6%2020.85%205.6%2022.25%205.6%2024.95C5.6%2028.05%208.25%2029.9%2011.35%2029C14.2%2028.14%2017.8%2028.14%2020.65%2029C23.75%2029.9%2026.4%2028.05%2026.4%2024.95C26.4%2022.25%2024.4%2020.85%2022.6%2019.1C20.35%2016.9%2019.5%2014.1%2016%2014.1Z%22%2F%3E%3C%2Fsvg%3E");--b5-top:max(env(safe-area-inset-top,0px),var(--app-interactive-safe-top,0px));--b5-line:var(--by4-edge,var(--bj-line));--b5-bg:var(--by4-paper,var(--bj-paper));--b5-ink:var(--by4-ink,var(--bj-fg));--b5-quiet:var(--by4-soft,var(--bj-mid));--b5-hot:var(--by4-accent,var(--bj-hot));--b5-font:var(--by4-f,system-ui,sans-serif);--b5-h:58px}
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
@media (max-height:580px){html[bj-reader]{--b5-h:44px}}
@media (max-height:320px){html[bj-reader]{--b5-h:36px}}
@media (prefers-reduced-motion:reduce){html[bj-reader] #bj-head{transition:none}}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea]{box-sizing:border-box!important;flex-flow:column nowrap!important;align-items:stretch!important;gap:0!important;overflow:visible!important;border:none!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;backdrop-filter:none!important;padding:0 0 max(6px,env(safe-area-inset-bottom,0px))!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea]:before,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea]:after{display:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > :not([data-spindle-mount]){flex:0 0 auto!important;min-width:0!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_actions]){order:0!important;min-height:0!important;padding:0!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_actions]:empty),
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_actions]) > :not([data-spindle-mount]),
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] [data-composer-action=persona] [class*=badge],
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left])>button[class*=attachBtn]{display:none!important}
/* One writing surface, two utilities above and a right-aligned send row below. */
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]){display:grid!important;grid-template-columns:130px minmax(0,1fr) minmax(0,1fr) 44px!important;grid-template-rows:auto auto 44px!important;align-items:center!important;box-sizing:border-box!important;gap:2px 0!important;width:100%!important;min-width:0!important;padding:4px 10px 9px 10px!important;border:1px solid var(--b5-line)!important;border-radius:21px!important;box-shadow:0 4px 20px #1625480d!important;background:var(--b5-bg)!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]):focus-within{border-color:var(--by4-ring,var(--b5-hot))!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair{display:flex!important;align-items:center!important;gap:2px!important;grid-area:1 / 1 / 2 / 2!important;justify-self:start!important;margin:0 0 0 -4px!important;padding:0!important;height:42px!important;pointer-events:auto}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model{appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;cursor:pointer!important;border:none!important;box-shadow:none!important;background:none!important;min-width:0!important;margin:0!important;padding:0!important;border-radius:13px!important;touch-action:manipulation;color:var(--b5-quiet)!important;font:550 14px/1.35 var(--b5-font)!important;letter-spacing:-.01em}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button{width:42px!important;height:42px!important;flex:0 0 42px!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button svg{width:20px!important;height:20px!important;stroke-width:1.85!important;pointer-events:none}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button[hidden]{visibility:hidden!important;pointer-events:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button:disabled,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model:disabled{opacity:.55!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button:is(:active,[aria-expanded=true]),html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model:is(:active,[aria-expanded=true]){background:var(--bj-tint)!important;color:var(--b5-hot)!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button:focus-visible,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model:focus-visible{outline:2px solid var(--b5-hot)!important;outline-offset:-2px!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [data-spindle-mount=chat_input_tools_left]{grid-area:1 / 2 / 2 / 3!important;max-width:100%!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [data-spindle-mount=chat_input_tools_right]{grid-area:1 / 3 / 2 / 5!important;max-width:100%!important;justify-self:end}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > div:has(>textarea[name=chat-message]){grid-area:2 / 1 / 3 / -1!important;min-width:0!important;align-self:stretch!important;width:auto!important;height:auto!important;max-height:none!important;margin:0 5px 0 6px!important;padding:0!important;border:none!important;box-shadow:none!important;background:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) :is(textarea[name=chat-message],[class*=textareaMirror]){box-sizing:border-box!important;min-height:var(--b5-h)!important;max-height:max(var(--b5-h),min(32dvh,232px))!important;width:100%!important;padding:2px 0!important;margin:0!important;font-family:var(--b5-font)!important;font-size:clamp(16px,calc(16.5px * var(--lumiverse-font-scale,1)),22px)!important;letter-spacing:-.015em!important;line-height:1.62!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) textarea[name=chat-message]{overflow-y:auto!important;resize:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model{grid-area:3 / 1 / 4 / 4!important;justify-self:end!important;max-width:100%!important;width:max-content!important;height:44px!important;min-height:44px!important;padding:0 12px!important;color:var(--b5-ink)!important;font-size:clamp(14px,calc(14px * var(--lumiverse-font-scale,1)),18px)!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model>span,.bj5-cap strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model:before,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > button.bj51-model:after,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button:before,html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair button:after{content:none!important;display:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [class*=sendBtnShell]{grid-area:3 / 4 / 4 / 5!important;justify-self:end!important;align-self:center!important;width:44px!important;height:44px!important;min-width:0!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [class*=sendBtnShell] > button{width:44px!important;height:44px!important;min-width:44px!important;border-radius:50%!important}
/* The native hold, queue, spinner and stop graphics stay in place. */
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [class*=sendBtnShell] > button:not([aria-busy=true],[class*=sendBtnStop],[class*=sendBtnHold],[class*=sendBtnQueueing]) > span[class*=sendBtnIcon]:has(> svg:not([class*=sendBtnSpinner],[class*=loader],[class*=playlist])) > svg{display:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > [class*=sendBtnShell] > button:not([aria-busy=true],[class*=sendBtnStop],[class*=sendBtnHold],[class*=sendBtnQueueing]) > span[class*=sendBtnIcon]:has(> svg:not([class*=sendBtnSpinner],[class*=loader],[class*=playlist])):before{content:"";display:block!important;width:25px;height:25px;pointer-events:none;background:currentColor;transform:rotate(-11deg);-webkit-mask:var(--bj51-paw) center/contain no-repeat;mask:var(--bj51-paw) center/contain no-repeat}
@media(max-height:440px){html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]){padding-top:1px!important;padding-bottom:4px!important;row-gap:0!important}html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > div:has(>[data-spindle-mount=chat_input_tools_left]) > .bj5-pair{height:38px!important}}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float]{box-sizing:border-box!important;display:flex!important;flex-direction:column!important;position:absolute!important;inset:auto 0 calc(100% + 6px)!important;width:100%!important;max-height:55dvh!important;height:auto!important;margin:0 auto!important;padding:0!important;overflow:hidden!important;background:var(--b5-bg)!important;border-radius:21px!important;color:var(--b5-ink)!important;border:1px solid var(--b5-line)!important;z-index:50!important;box-shadow:0 16px 64px #0c12372b!important;pointer-events:auto!important;font-family:var(--b5-font)!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float][popover]{position:fixed!important;inset:0!important;margin:auto!important;width:min(92vw,450px)!important;max-width:calc(100vw - 22px)!important;max-height:min(74dvh,570px)!important;height:fit-content!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float]::backdrop{background:#101a364c}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] > .bj5-cap{display:flex!important;align-items:center;gap:6px;padding:9px 10px 9px 17px;flex:none;border-bottom:1px solid var(--b5-line)}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] > .bj5-cap strong{flex:1;font-size:16px;color:var(--b5-ink)}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] .bj5-cap button{cursor:pointer;padding:0 9px!important;width:auto!important;height:38px!important;min-width:0!important;border-radius:12px!important;border:none!important;background:var(--bj-tint)!important;color:var(--bj-hot)!important;font:600 14px/1.4 var(--b5-font)!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] .bj5-cap [hidden]{display:none!important}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] > [class*=popoverSlotInner]{min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain;flex:1 1 auto}
html[bj-active][bj-reader] body [data-component=InputArea][data-component=InputArea] > [data-composer-popover][bj5-float] > [class*=popoverSlotInner]>div{box-sizing:border-box!important;border:0!important;box-shadow:none!important;max-height:none!important;background:transparent!important;padding:12px!important;overflow:visible!important}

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
#bj52-rails .bj52-handle{position:absolute;top:-29px;display:grid;place-items:center;width:38px;height:58px;border:0;box-shadow:none;padding:0;color:var(--r-act);margin:0;background:none;pointer-events:auto;touch-action:manipulation;cursor:pointer;isolation:isolate}
#bj52-rails .bj52-handle:before{content:"";position:absolute;inset:6px 10px 6px -1px;background:var(--r-paper);border:1px solid var(--r-line);border-radius:0 15px 15px 0;box-shadow:1px 3px 11px #1727530a;z-index:-1}
#bj52-rails .bj52-left{left:0;padding-right:12px}
#bj52-rails .bj52-right{right:0;padding-left:12px}
#bj52-rails .bj52-right:before{inset:6px -1px 6px 10px;border-radius:15px 0 0 15px}
#bj52-rails .bj52-handle:active:before{background:var(--bj-tint)}
#bj52-rails .bj52-handle svg{width:16px;height:16px;stroke-width:1.75}
#bj52-rails .bj52-moon{display:block;position:absolute;top:0;left:50%;width:92px;height:62px;transform:translate(-50%,-50%);color:color-mix(in srgb,var(--b5-hot) 48%,var(--b5-bg));pointer-events:none;user-select:none}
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
html[bj-reader] #bj52-rails:has(.bj52-moon[hidden]) .bj52-handle:not(:focus-visible):not(:hover){width:24px;background:none}
html[bj-reader] #bj52-rails:has(.bj52-moon[hidden]) .bj52-handle:not(:focus-visible):not(:hover) svg{visibility:hidden}
html[bj-reader] #bj52-rails:has(.bj52-moon[hidden]) .bj52-handle:not(:focus-visible):not(:hover):before{inset:9px auto 9px 2px;width:4px;border:0;border-radius:5px;box-shadow:none;background:var(--r-act);opacity:.40}
html[bj-reader] #bj52-rails:has(.bj52-moon[hidden]) .bj52-right:not(:focus-visible):not(:hover):before{left:auto;right:2px}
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
    if(/^deepseek[-\s]/i.test(short))return short.split(/[\s-]+/).map((x,i)=>i?x[0]?.toUpperCase()+x.slice(1):'DeepSeek').join(' ')
    return short.replace(/[-_]/g,' ').replace(/\b(?:flash|pro|mini|sonnet|opus|gemini|claude|haiku|lite)\b/gi,x=>x[0].toUpperCase()+x.slice(1)).replace(/\bgpt\b/ig,'GPT').trim()||'모델 선택'
  }
  let roomKey='',gesture=null,peekTimer=0,watchNode=null,watchBar=null,watchTab=null
  let popup=null,popupId='',editorTimer=0,selectedName='',selectedId='',pendingName=null
  const peekOff=()=>{clearTimeout(peekTimer);attr('bj-peek',false)}
  const canRead=()=>alive&&!sideKey&&!!roomKey&&location.pathname===roomKey&&!hash()&&!isOpen()&&!dialogNode.open&&!popup&&!q(dlgSel)&&!q(portraitSel+'[aria-expanded=true]')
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
    add(select,sel?'선택 종료':'메시지 선택')
    add(q(portraitSel),'캐릭터 보기')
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
  paths.bj52Moon='M49 9a20 20 0 1 0 19 27A22 22 0 0 1 49 9Z M66 8q0 7-6 7 6 0 6 7 0-7 6-7-6 0-6-7Z M79 26v6m-3-3h6 M19 32v6m-3-3h6 M34 14h.1M73 43h.1'
  const iconKey=(ico,title,fn,cls)=>{
    const b=button('',fn,cls)
    b.setAttribute('aria-label',title);b.title=title;b.append(icon(ico))
    return b
  }
  const shelfKey=iconKey('bj52Book','루미북스 요약 보기',readShelf,'bj52-books')
  pair.append(shelfKey)
  const rails=node('div'),shade=node('div'),moon=icon('bj52Moon'),notice=node('div')
  rails.id='bj52-rails';shade.id='bj52-slide';notice.id='bj52-note'
  notice.setAttribute('role','status')
  shade.hidden=rails.hidden=notice.hidden=true
  moon.setAttribute('class','bj52-moon');moon.setAttribute('viewBox','0 0 96 58')
  moon.setAttribute('stroke-width','1.55')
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
    savedFont=Number.isInteger(n)&&n>=12&&n<=28?n:0
    attr('bj52-size',!!savedFont)
    if(savedFont)root.style.setProperty('--bj52-size',savedFont+'px')
    else root.style.removeProperty('--bj52-size')
  }
  function restoreSize(id){
    let n=0
    if(id)try{n=Number(localStorage.getItem(sizeKey(id)))}catch{}
    applySize(n)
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
    closeSide(false)
    clearTimeout(shelfTimer);clearTimeout(noteTimer)
    if(shelfActive){shelfActive.removeAttribute('bj52-shelf');shelfActive=null}
    sizeWatch?.disconnect();observedArea=null;rails.hidden=true;notice.hidden=true
    applySize(0)
  }
  function disposeRoomUI(){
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
    const key=sideKey==='left'?leftKey:rightKey
    sideEpoch++;sideKey='';clearTimeout(findTimer)
    shade.hidden=true;shade.replaceChildren()
    key.setAttribute('aria-expanded','false')
    if(restore&&alive&&roomKey){rails.hidden=false;key.focus({preventScroll:true})}
    schedule()
  }
  function sideKeyDown(e){
    if(!sideKey)return
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeSide();return}
    if(e.key!=='Tab')return
    const targets=all('button:not(:disabled),input:not(:disabled)',shade).filter(b=>b.getClientRects().length)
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
    heading.append(title,close);panel.append(heading)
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
          const current=row.id===id,who=row.character_name||'',title=row.name||who||'이름 없는 대화방'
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
        input.value=initial=String(row.name||'')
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
        if(!here())return
        if(!updated||updated.id!==id||typeof updated.name!=='string')throw Error('NO_CONFIRMATION')
        input.value=initial=updated.name
        status('방 이름을 저장했어요.')
      }catch(e){
        if(!here())return
        const msg=String(e?.message||e)
        status(/PERMISSION|denied|forbidden|권한/i.test(msg)?'확장 기능에서 별지 내비게이션의 채팅(chats) 권한을 허용하고 다시 저장하세요.':msg==='ROOM_CHANGED'?'방이 바뀌었어요. 다시 열어 주세요.':'저장을 확인하지 못했어요. 방 이름을 다시 확인해 주세요.',true)
      }finally{saving=false;if(here()){input.disabled=false;validate()}}
    }
    const fontLabel=node('div','bj52-label','본문 글씨 크기')
    const controls=node('div','bj52-line'),sample=node('div','bj52-sample','창문 너머로 달빛이 살며시 내려앉았다.')
    const smaller=button('−',()=>resize(-1),'bj52-step'),larger=button('+',()=>resize(1),'bj52-step')
    const size=node('output','bj52-number')
    const reset=button('기본값',()=>resize(0),'bj52-reset')
    const hint=node('small','','이 기기에서 이 방에만 적용돼요.')
    smaller.setAttribute('aria-label','글씨 작게');larger.setAttribute('aria-label','글씨 크게')
    size.setAttribute('aria-live','polite')
    const actual=()=>{
      const prose=q('[data-component=MessageList] [data-message-prose], [data-component=MessageList] [class*=prose], [data-component=MessageList] [data-component=MessageContent]')
      return savedFont||(prose&&Math.round(parseFloat(getComputedStyle(prose).fontSize)))||16
    }
    function reflect(){
      const px=actual()
      setText(size,savedFont?px+' px':'기본')
      sample.style.fontSize=px+'px'
      smaller.disabled=px<=12;larger.disabled=px>=28;reset.disabled=!savedFont
    }
    function resize(n){
      if(!here())return
      const px=n?Math.max(12,Math.min(28,actual()+n)):0
      applySize(px)
      try{
        if(px)localStorage.setItem(sizeKey(id),String(px));else localStorage.removeItem(sizeKey(id))
      }catch{setText(hint,'기기 저장이 막혀 있어 이 화면에서만 적용돼요.')}
      reflect()
    }
    controls.append(smaller,size,larger,reset)
    scroller.append(fontLabel,controls,sample,hint)
    panel.append(scroller)
    reflect();read()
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
    if(tab)watchReader.observe(tab,{attributes:true,attributeFilter:['aria-expanded']})
  }
  function unmountChips(){pair.remove();model.b.remove()}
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
    model.b.setAttribute('aria-label','창작 모델 변경 · '+modelName)
    person.b.setAttribute('aria-label','페르소나 설정 · '+name)
    if(pair.parentNode!==row)row.prepend(pair)
    if(model.b.parentNode!==row)row.insertBefore(model.b,q(':scope > [class*=sendBtnShell]',row))
  }
  function syncReader(m){
    const view=isChat()&&q('[data-component=ChatView]')
    const room=!m&&view&&typeof dialogNode.showModal==='function'?location.pathname:''
    if(room!==roomKey){
      endRoomUI()
      if(room)restoreSize(currentId())
      clearTimeout(editorTimer)
      peekOff();endFloat();unmountChips()
      gesture=null;pendingName=null;selectedName=selectedId=''
      roomKey=room
    }
    attr('bj-reader',!!room)
    if(!room){bindWatch(null,null,null);if(!edge.hidden)edge.hidden=true;return}
    const area=q(composerSel,view)||q(composerSel)
    const slot=area&&q('[data-composer-popover]',area)
    const actions=area&&q(chatTools)
    const tab=q(portraitSel)
    bindWatch(slot,actions,tab)
    refreshChips(area)
    updateFloat(slot)
    const obscured=!!(isOpen()||q(dlgSel)||q('[bj-preferences]')||tab?.getAttribute('aria-expanded')==='true'||dialogNode.open||popup||q('dialog[open]:not(#bj-tray),[role=dialog][aria-modal=true]'))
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
    if(!canRead()||e.button!==0||e.isPrimary===false)return
    const el=e.target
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
    if(pair.contains(e.target)||model.b.contains(e.target))return
    const overlay=popup.hasAttribute('bj5-top-layer')
    if(overlay){e.stopPropagation();e.preventDefault()}
    closePopup()
  }
  const cancelGesture=()=>{gesture=null}
  function readerKey(e){
    if(e.key==='Escape'&&popup){e.preventDefault();e.stopPropagation();closePopup()}
    else if(e.key==='Escape')peekOff()
  }
  const focusReader=e=>{if(roomKey&&!head.contains(e.target))peekOff()}
  const listeners=[['pointerdown',readerDown],['pointermove',readerMove],['pointerup',readerUp],['pointercancel',cancelGesture],['click',readerClick],['keydown',readerKey],['focusin',focusReader]]
  for(const [name,fn] of listeners)doc.addEventListener(name,fn,{capture:true,passive:name.startsWith('pointer')})
  const unsubs=[]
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
  function backSurface(){
    if(sideKey)return {kind:"room-side",close:()=>closeSide()}
    if(dialogNode.open)return {kind:'tray',close:closeSheet}
    const dlg=q(dlgSel)
    const modal=q('[bj-preferences]')
    const nativeClose=el=>all('button',el).find(b=>/^(닫기|Close|닫기 버튼|Close dialog)$/i.test(b.getAttribute('aria-label')||b.title||'')||b.matches('[class*=closeBtnPos]'))
    const other=all('body > div > [role=dialog],body > div > div[aria-modal=true]').reverse().find(el=>el!==dlg&&!modal?.contains(el)&&!el.hidden&&el.getClientRects().length&&nativeClose(el))
    if(other)return {kind:'modal',close:()=>nativeClose(other)?.click()}
    if(modal)return {kind:'preferences',close:()=>{prefs=false;const x=nativeClose(modal);if(x)x.click();else modal.click()}}
    if(dlg)return {kind:'picker',close:()=>{const x=nativeClose(dlg);if(x)x.click();else dlg.parentElement?.click()}}
    if(isOpen())return {kind:'drawer',close:()=>{opening=false;dismissDrawer()}}
    if(hash())return null
    if(popup)return {kind:'popup',close:closePopup}
    if(!roomKey)return null
    const portrait=q(portraitSel+'[aria-expanded=true]')
    if(portrait)return {kind:'portrait',close:()=>portrait.click()}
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
    if(!valid){syncReader("inactive");closeSheet();bar.hidden=page.hidden=true;attr('bj-dock',false);return}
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
    if(dialogNode.open)return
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
    clearBack()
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
