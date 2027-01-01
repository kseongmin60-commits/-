// 별지 독음 1.1.1 · no message rewriting, DOM decoration, or background generation.
const LANG={auto:'자동 감지',ja:'일본어',zh:'중국어',en:'영어',fr:'프랑스어',es:'스페인어',it:'이탈리아어',de:'독일어',ru:'러시아어',pt:'포르투갈어'}
const LETTER=/\p{L}/u, KOREAN=/\p{Script=Hangul}/u
const isForeign=s=>LETTER.test(s)&&!KOREAN.test(s)
const normal=s=>s.normalize('NFKC').replace(/[‘’]/g,"'").replace(/\s+/gu,' ').trim()
const local=new Map()
function add(lang,pairs){
  for(const part of pairs.split('|')){
    const [word,reading]=part.split('=')
    local.set(normal(word).toLowerCase(),{lang,reading})
  }
}
add('en',"hello=헬로|hi=하이|hey=헤이|good morning=굿 모닝|good afternoon=굿 애프터눈|good evening=굿 이브닝|good night=굿 나잇|goodnight=굿나잇|goodbye=굿바이|bye=바이|see you=씨 유|see you later=씨 유 레이터|how are you=하우 아 유|thank you=땡큐|thank you so much=땡큐 쏘 머치|thanks=땡스|you're welcome=유어 웰컴|please=플리즈|sorry=쏘리|i'm sorry=아임 쏘리|it's okay=잇츠 오케이|okay=오케이|yes=예스|no=노|wait=웨잇|stop=스탑|really=리얼리|i love you=아이 러브 유|i like you=아이 라이크 유|i miss you=아이 미스 유|i know=아이 노|i don't know=아이 돈 노|don't worry=돈 워리|come here=컴 히어|look at me=룩 앳 미|darling=달링|honey=허니|baby=베이비|my love=마이 러브|love=러브|you=유|what=왓|why=와이|beautiful=뷰티풀|world=월드|hello world=헬로 월드|welcome=웰컴|nice to meet you=나이스 투 밋 유")
add('ja','こんにちは=콘니치와|こんばんは=콘방와|お早う=오하요|おはよう=오하요|おはようございます=오하요 고자이마스|ありがとう=아리가토|ありがとうございます=아리가토 고자이마스|有難う=아리가토|はじめまして=하지메마시테|初めまして=하지메마시테|今日はいい天気ですね=쿄와 이이 텐키데스네|大丈夫=다이조부|大丈夫です=다이조부데스|大丈夫だよ=다이조부다요|大丈夫ですか=다이조부데스카|大好き=다이스키|大好きだよ=다이스키다요|好き=스키|好きだよ=스키다요|好きです=스키데스|愛してる=아이시테루|愛している=아이시테이루|愛してます=아이시테마스|会いたい=아이타이|行こう=이코|待って=맛테|ちょっと待って=촛토 맛테|本当=혼토|本当に=혼토니|何=나니|何してるの=나니 시테루노|どうしたの=도시타노|行ってきます=잇테키마스|お帰り=오카에리|お帰りなさい=오카에리나사이|お疲れ様=오츠카레사마|日本語=니혼고|東京=도쿄|今日=쿄|明日=아시타|昨日=키노|私=와타시|僕=보쿠|俺=오레|君=키미|先生=센세|可愛い=카와이이|綺麗=키레이|お休み=오야스미|すみません=스미마센|ごめんね=고멘네|おやすみなさい=오야스미나사이|さようなら=사요나라')
add('zh','你好=니 하오|您好=닌 하오|你好吗=니 하오 마|你好嗎=니 하오 마|我爱你=워 아이 니|我愛你=워 아이 니|我喜欢你=워 시환 니|我喜歡你=워 시환 니|谢谢=셰셰|謝謝=셰셰|谢谢你=셰셰 니|謝謝你=셰셰 니|早上好=짜오상 하오|晚安=완안|再见=짜이젠|再見=짜이젠|对不起=뚜이부치|對不起=뚜이부치|没关系=메이관시|没事=메이스|我想你=워 샹 니|宝贝=바오베이|寶貝=바오베이|不客气=부커치')
add('fr',"bonjour=봉주르|bonsoir=봉수아르|salut=살뤼|merci=메르시|merci beaucoup=메르시 보쿠|je t'aime=쥬 템|mon amour=모나무르|au revoir=오 르부아르|ça va=사 바|bonne nuit=본 뉘")
add('es','hola=올라|te amo=떼 아모|te quiero=떼 끼에로|mi amor=미 아모르|gracias=그라시아스|buenos días=부에노스 디아스|buenas noches=부에나스 노체스|adiós=아디오스')
add('it','ciao=차오|grazie=그라치에|ti amo=티 아모|buongiorno=부온조르노|amore mio=아모레 미오')
add('de','ich liebe dich=이히 리베 디히|danke=당케|hallo=할로|guten morgen=구텐 모르겐|guten tag=구텐 탁|gute nacht=구테 나흐트')
add('ru','привет=프리볫|спасибо=스파시바|я тебя люблю=야 치뱌 류블류|здравствуйте=즈드라스트부이테|хорошо=하라쇼|да=다|нет=녯|до свидания=다 스비다니야')
add('pt','obrigado=오브리가두|obrigada=오브리가다|eu te amo=에우 치 아무')
add('ja','きょうは=쿄와|わたしは=와타시와|おれは=오레와|ぼくは=보쿠와|それは=소레와|これは=코레와|あなたは=아나타와|こんにちは、世界=콘니치와 세카이|世界=세카이|すごい=스고이|おいしい=오이시이|美味しい=오이시이|はい=하이|うん=운|いいえ=이이에|どうぞ=도조|どうも=도모|わかった=와캇타|分かった=와캇타|わかりました=와카리마시타|分かりました=와카리마시타|おはよう、世界=오하요 세카이|もういい=모 이이')
add('fr',"d'accord=다코르|déjà vu=데자 뷔")
const syllables=new Map()
for(const row of [
  'あいうえお 아 이 우 에 오','かきくけこ 카 키 쿠 케 코','がぎぐげご 가 기 구 게 고','さしすせそ 사 시 스 세 소',
  'ざじずぜぞ 자 지 즈 제 조','たちつてと 타 치 츠 테 토','だぢづでど 다 지 즈 데 도','なにぬねの 나 니 누 네 노',
  'はひふへほ 하 히 후 헤 호','ばびぶべぼ 바 비 부 베 보','ぱぴぷぺぽ 파 피 푸 페 포','まみむめも 마 미 무 메 모',
  'やゆよ 야 유 요','らりるれろ 라 리 루 레 로','わをゔ 와 오 브','ぁぃぅぇぉ 아 이 우 에 오'
]){
  const [kana,...sounds]=row.split(' ')
  Array.from(kana).forEach((v,i)=>syllables.set(v,sounds[i]))
}
for(const row of ['き 캬 큐 쿄','ぎ 갸 규 교','し 샤 슈 쇼','じ 자 주 조','ぢ 자 주 조','ち 차 추 초','に 냐 뉴 뇨','ひ 햐 휴 효','び 뱌 뷰 뵤','ぴ 퍄 퓨 표','み 먀 뮤 묘','り 랴 류 료']){
  const [head,...sounds]=row.split(' ')
  Array.from('ゃゅょ').forEach((v,i)=>syllables.set(head+v,sounds[i]))
}
for(const pair of 'てぃ 티|でぃ 디|とぅ 투|どぅ 두|ふぁ 파|ふぃ 피|ふぇ 페|ふぉ 포|しぇ 셰|じぇ 제|ちぇ 체|うぃ 위|うぇ 웨|うぉ 워|ゔぁ 바|ゔぃ 비|ゔぇ 베|ゔぉ 보'.split('|'))syllables.set(...pair.split(' '))
function kanaReading(text){
  if(!/^[ぁ-ゖァ-ヶー ・、]+$/u.test(text))return ''
  // Unresolved は/へ may be particles. Defer those cases to the language model.
  if(/[ぁ-ゖ][はへ]/.test(text))return ''
  const s=text.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
  let out=''
  for(let i=0;i<s.length;i++){
    const c=s[i]
    if(' ・、'.includes(c)){out+=' ';continue}
    if(c==='ー')continue
    if(c==='ん'||c==='っ'){
      const last=out.charCodeAt(out.length-1)-44032
      if(!(last>=0&&last<11172)||last%28!==0)return ''
      const add=c==='っ'?19:/[ばびぶべぼぱぴぷぺぽまみむめも]/.test(s[i+1]||'')?16:4
      out=out.slice(0,-1)+String.fromCharCode(44032+last+add);continue
    }
    let v=i+1<s.length?syllables.get(s.slice(i,i+2)):null
    if(v)i++
    else v=syllables.get(c)
    if(!v)return ''
    if(c==='う'&&out&&[8,12].includes(Math.floor((out.charCodeAt(out.length-1)-44032)/28)%21))continue
    out+=v
  }
  return out.trim()
}
function offline(text,lang){
  const s=normal(text)
  const key=s.toLowerCase()
  const known=local.get(key)||local.get(key.replace(/, +/g,' '))
  if(known&&(lang==='auto'||known.lang===lang))return known.reading
  if(lang==='auto'||lang==='ja')return kanaReading(s)
  return ''
}

// Indices refer to the original UTF-16 text, including text split across inline formatting.
const UNITS=[['sentence','한 문장'],['paragraph','문단 전체'],['word','한 단어']]
const PAIRS=[['“','”'],['"','"'],['‘','’'],["'","'"],['「','」'],['『','』'],['〈','〉'],['《','》'],['«','»'],['‹','›'],['„','“'],['﹁','﹂'],['＂','＂']]
const markValue=s=>typeof s==='string'?s.trim().slice(0,16):''
function roomPair(){
  try{
    const room=location.pathname.split('/')[2]
    const all=JSON.parse(localStorage.getItem('byeolji.reading.all'))
    const own=room&&JSON.parse(localStorage.getItem('byeolji.reading.room.'+room))
    const p=own?.revision===(all?.revision||'')?own:all
    return [markValue(p?.opener),markValue(p?.closer)]
  }catch{return []}
}
function quoted(text,prefs,room){
  const pairs=[[prefs.start,prefs.end],room,...PAIRS].filter(p=>p?.[0]).sort((a,b)=>b[0].length-a[0].length)
  const result=[]
  const apostrophe=i=>/['’]/.test(text[i])&&isForeign(text[i-1]||'')&&isForeign(text[i+1]||'')
  function find(mark,start){
    let i=text.indexOf(mark,start)
    while(i!==-1&&apostrophe(i))i=text.indexOf(mark,i+1)
    return i
  }
  for(let i=0;i<text.length;){
    const pair=pairs.find(([s])=>text.startsWith(s,i))
    if(!pair||apostrophe(i)){i++;continue}
    const [start,end]=pair,a=i+start.length
    let b=end?find(end,a):-1
    if(b<0){
      // A lone prefix reads to the next prefix or line; never swallow another paragraph.
      if(end&&["'","’","‘"].includes(start)){i++;continue}
      const line=text.indexOf('\n',a),next=find(start,a)
      b=Math.min(...[line,next,text.length].filter(x=>x>=0))
      i=b
    }else i=b+end.length
    if(b>a)result.push([a,b])
  }
  return result
}
function foreignRuns(text,regions){
  const out=[]
  const omit=/(?:https?:\/\/|www\.)[^\s]+|(?<![^\s()])[^\s()]+@[^\s()]+|(?<![A-Za-z0-9._-])[A-Za-z0-9._-]+\.[A-Za-z]{2,}(?:\/\S*)?(?=\s|$|[!?.,])|(?<![\p{L}\p{N}.-])[\p{L}\p{N}.-]*[_=\/\\][\p{L}\p{N}_.\-=\/\\]*|[（(][^()（）]*\p{Script=Hangul}[^()（）]*[）)]|[\p{Script=Hangul}<>\u0000-\u0008]+/gu
  for(const [a,b] of regions){
    let head=a
    function take(tail){
      let v=text.slice(head,tail)
      const first=v.search(/[\p{L}\p{N}¿¡]/u)
      if(first<0)return
      v=v.slice(first).replace(/[\s,،、:;·~—–\-「『（(\[【]+$/gu,'')
      if(/\p{L}/u.test(v))out.push([head+first,head+first+v.length])
    }
    for(const m of text.slice(a,b).matchAll(omit)){
      take(a+m.index);head=a+m.index+m[0].length
    }
    take(b)
  }
  return out
}
function sentences(text,a,b){
  const out=[]
  let pos=a
  function cut(end){
    const value=text.slice(pos,end)
    const offset=value.search(/[\p{L}\p{N}¿¡]/u)
    if(offset!==-1&&/\p{L}/u.test(value))out.push([pos+offset,pos+value.trimEnd().length])
    pos=end
  }
  for(const m of text.slice(a,b).matchAll(/[。！？!?…‥।؟｡．.]+|\n+/gu)){
    const i=a+m.index,after=i+m[0].length
    if(m[0]==='.'&&after<b){
      const before=text.slice(Math.max(a,i-14),i)
      if((/\d$/.test(before)&&/\d/.test(text[after]))||
          /(?:^|\s)(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|e\.g|i\.e|(?:[a-z]\.)+[a-z])$/i.test(before)||
          /[a-z]$/i.test(before)&&/^[a-z]\./i.test(text.slice(after,after+2)))continue
    }
    cut(after)
  }
  cut(b)
  return out
}
function wordAt(text,offset,[a,b]){
  const value=text.slice(a,b),inside=offset-a
  const matches=re=>{
    for(const m of value.matchAll(re))if(m.index<=inside&&inside<m.index+m[0].length)
      return [a+m.index,a+m.index+m[0].length]
  }
  const latin=matches(/[\p{Script=Latin}\p{M}]+(?:[-’'][\p{Script=Latin}\p{M}]+)*/gu)
  if(latin)return latin
  try{
    const locale=/[ぁ-ヿ]/u.test(value)?'ja':/\p{Script=Han}/u.test(value)?'zh':undefined
    const unit=new Intl.Segmenter(locale,{granularity:'word'}).segment(value).containing(inside)
    if(unit?.isWordLike)return [a+unit.index,a+unit.index+unit.segment.length]
  }catch{}
  return matches(/[\p{L}\p{M}]+/gu)
}
function analyze(data,index,prefs,room=[]){
  if(index<0||index>=data.length)return null
  // Tapping the narrow gap inside a phrase should feel like tapping the phrase.
  if(/[ \u00a0]/.test(data[index])&&isForeign(data[index-1]||'')&&isForeign(data[index+1]||''))index--
  const cp=String.fromCodePoint(data.codePointAt(index))
  if(!isForeign(cp)&&!/^\p{M}$/u.test(cp))return null
  let base=0,limit=data.length
  for(const m of data.matchAll(/\0|\n[ \t\r]*\n/gu)){
    if(m.index>index){limit=m.index;break}
    base=m.index+m[0].length
  }
  const text=data.slice(base,limit),cursor=index-base
  const contains=([a,b])=>a<=cursor&&cursor<b
  const marked=quoted(text,prefs,room)
  let regions=marked
  if(!marked.some(contains)){
    if(prefs.only)return null
    // Free text is allowed, but an unquoted tap never reaches across quoted speech.
    let a=0,b=text.length
    for(const [from,to] of marked){
      if(to<=cursor)a=to+1
      if(from>cursor){b=from-1;break}
    }
    regions=[[a,b]]
  }
  const paragraph=foreignRuns(text,regions)
  const run=paragraph.find(contains)
  if(!run)return null
  const sentence=sentences(text,...run).find(contains)
  if(!sentence)return null
  const word=wordAt(text,cursor,sentence)
  const shift=spans=>spans.map(([a,b])=>[base+a,base+b])
  return {paragraph:shift(paragraph),sentence:shift([sentence]),word:shift([word||sentence])}
}
function capture(block,hit){
  let data='',index=-1
  const nodes=[]
  function collect(node){
    if(node.nodeType===3){
      if(node===hit.n)index=data.length+hit.j
      nodes.push({node,start:data.length,end:data.length+node.length,original:node.data})
      data+=node.data;return
    }
    if(node.nodeType!==1)return
    if(node!==block){
      if(node.localName==='br'){data+='\n';return}
      if(node.matches(SKIP+',hr,img,'+BLOCK)){data+='\0';return}
      const style=getComputedStyle(node)
      if(style.display==='none'||style.visibility==='hidden'||style.opacity==='0'){data+='\0';return}
    }
    for(const child of node.childNodes)collect(child)
  }
  collect(block)
  return {data,index,nodes,block}
}
function selectionOf(snapshot,prefs,room){
  const {data,index,nodes}=snapshot
  const key=JSON.stringify([prefs.start,prefs.end,prefs.only,room])
  if(snapshot.key!==key){
    snapshot.units=analyze(data,index,prefs,room)
    snapshot.key=key
  }
  const units=snapshot.units
  if(!units)return null
  const spans=units[prefs.unit]
  const text=spans.map(([a,b])=>normal(data.slice(a,b))).join(' ')
  const ranges=[]
  let j=0
  for(const [a,b] of spans){
    while(j<nodes.length&&nodes[j].end<=a)j++
    for(let k=j;k<nodes.length&&nodes[k].start<b;k++){
      const {node,start,end}=nodes[k]
      const left=Math.max(a,start),right=Math.min(b,end)
      if(left>=right)continue
      const range=document.createRange()
      range.setStart(node,left-start);range.setEnd(node,right-start)
      ranges.push(range)
    }
  }
  return {text,ranges,spans}
}
function readLocal(text,lang){
  const split=sentences(text,0,text.length)
  if(!split.length)return ''
  const out=[]
  for(const [a,b] of split){
    const raw=text.slice(a,b)
    const body=raw.replace(/[。！？!?…‥।؟｡．.]+$/gu,'').trim()
    const v=offline(body,lang)
    if(!v)return ''
    out.push(v+raw.slice(body.length))
  }
  return out.join(' ')
}

const SKIP=[
  'button,a,summary,input,textarea,select,option,label,video,audio,canvas,svg,iframe,pre,code,kbd,table,script,style,template,rt,rp',
  '[role="button"],[role="link"],[role="dialog"],[aria-hidden="true"],[hidden],[inert],[contenteditable]:not([contenteditable="false"])',
  '[data-message-reasoning-text],[data-message-reasoning],[data-message-streaming="true"],[data-component="ReasoningBlock"],[data-component="MessageEditArea"]',
  '[data-component="SwipeControls"],[data-component="InputArea"],[data-spindle-mount],[class*="selectMode"],[data-select-mode="true"]',
  '[data-bj69-source],.bj67-line,.bj69-deck,.dem-scene-plan,.dem-modules,.dem-hidden-truths,.dem-thinking-fallback,.dem-scratchpad,.dem-tail,[bj76-plan],think,thinking,reasoning,details:not([open])'
].join(',')
const BLOCK='p,li,div,section,article,blockquote,figcaption,h1,h2,h3,h4,h5,h6,prose,[data-message-prose]'
function textContext(e){
  const path=e.composedPath(),els=path.filter(n=>n?.nodeType===1)
  const card=els.find(n=>n.matches('[data-message-id]'))
  if(!card||!['character','user'].includes(card.dataset.part)||!card.closest('[data-component="ChatView"]')||
     card.querySelector('[data-component="MessageEditArea"]'))return
  const content=els.find(n=>n.matches('[data-component="MessageContent"],[data-message-prose],prose,[class*="markdownContent"],[class*="messageText"],[class*="dem-page-"]'))
  if(!content||els.slice(0,els.indexOf(card)+1).some(n=>n.matches(SKIP)))return
  const target=els[0]
  const block=target.closest(BLOCK)
  return {card,block:block&&content.contains(block)?block:target.getRootNode()===content.getRootNode()?content:block||target,
          roots:path.filter(n=>n?.nodeType===11&&n.host)}
}

function hitText(ctx,x,y){
  const {block,roots}=ctx,range=document.createRange()
  function rect(n,a,b){
    range.setStart(n,a);range.setEnd(n,b)
    return Array.from(range.getClientRects()).find(r=>r.width>0&&x>=r.left-.6&&x<=r.right+.6&&y>=r.top-1&&y<=r.bottom+1)
  }
  function at(n,i){
    if(n?.nodeType!==3||!block.contains(n)||n.parentElement?.closest(SKIP))return
    for(let j of [i,i-1]){
      if(j<0||j>=n.length)continue
      if(/[\udc00-\udfff]/.test(n.data[j])&&j>0)--j
      const cp=String.fromCodePoint(n.data.codePointAt(j))
      const r=rect(n,j,j+cp.length)
      if(r)return {n,j,r}
    }
  }
  // Modern caret API understands open shadow roots. WebViews may only expose a range.
  try{
    const c=document.caretPositionFromPoint?.(x,y,{shadowRoots:roots})
    const hit=at(c?.offsetNode,c?.offset)
    if(hit)return hit
  }catch{}
  try{
    const c=document.caretRangeFromPoint?.(x,y)
    const hit=at(c?.startContainer,c?.startOffset)
    if(hit)return hit
  }catch{}
  // No wrappers or persistent highlights, even inside a styled HTML island.
  const walk=document.createTreeWalker(block,4)
  for(let n,count=0;(n=walk.nextNode())&&count++<400;){
    if(!n.length||n.parentElement?.closest(SKIP)||!rect(n,0,n.length))continue
    let a=0,b=n.length
    while(b-a>4){
      const mid=(a+b)>>1
      if(rect(n,a,mid))b=mid
      else a=mid
    }
    for(let j=a;j<b;j++){
      const hit=at(n,j)
      if(hit)return hit
    }
  }
}

const styleText=`
#bj-reading{
  --ink:var(--b5-ink,var(--lumiverse-text,CanvasText));
  --paper:var(--b5-bg,var(--lumiverse-bg-elevated,Canvas));
  --quiet:var(--b5-quiet,var(--lumiverse-text-muted,color-mix(in srgb,var(--ink) 66%,var(--paper))));
  --accent:var(--b5-hot,var(--lumiverse-primary,var(--ink)));
  --soft:color-mix(in srgb,var(--ink) 6%,var(--paper));
  --edge:color-mix(in srgb,var(--ink) 14%,transparent);
  position:fixed;inset:auto;z-index:2147483600;isolation:isolate;box-sizing:border-box;
  padding:12px 15px 15px;margin:0;width:max-content;max-width:min(360px,calc(100vw - 24px));min-width:min(218px,calc(100vw - 24px));
  overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;white-space:normal;border-radius:18px;border:1px solid var(--edge);
  background:var(--paper);color:var(--ink);box-shadow:0 7px 32px #0002,0 2px 6px #0001;
  font:400 14px/1.5 var(--b5-font,var(--lumiverse-font-family,system-ui,sans-serif));letter-spacing:-.012em;
  text-align:left;-webkit-tap-highlight-color:transparent;user-select:text;-webkit-user-select:text;
}
#bj-reading[hidden]{display:none!important}
#bj-reading *{box-sizing:border-box;letter-spacing:inherit}
#bj-reading :is(button,select){margin:0;appearance:none;border:0;box-shadow:none;background:transparent;cursor:pointer;color:inherit;font:inherit;min-width:0;min-height:0;padding:0;touch-action:manipulation}
#bj-reading button{display:inline-flex;justify-content:center;align-items:center;border-radius:10px;white-space:nowrap}
#bj-reading button:active{background:var(--soft)}
#bj-reading :focus-visible{outline:2px solid var(--accent);outline-offset:1px}
#bj-reading .br-head{display:flex;align-items:center;gap:1px;margin:-6px -7px 4px 0;color:var(--quiet);font-size:12px;user-select:none}
#bj-reading .br-title{margin-right:auto;font-weight:600;display:flex;align-items:center;gap:6px}
#bj-reading .br-title svg{color:var(--accent)}
#bj-reading .br-icon{width:34px;height:34px;color:var(--quiet)}
#bj-reading svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
#bj-reading .br-original{font-size:14px;color:var(--quiet);line-height:1.5;text-align:start;unicode-bidi:plaintext;max-height:7.5em;overflow:auto}
#bj-reading .br-result{margin:4px 0 0;font-size:19px;font-weight:600;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;color:var(--ink)}
#bj-reading .br-note{font-size:12px;line-height:1.55;color:var(--quiet);margin-top:9px;word-break:keep-all}
#bj-reading label{display:flex;align-items:center;gap:8px;color:var(--ink);font-size:13px;margin:0}
#bj-reading label>span{flex-shrink:0;color:var(--quiet)}
#bj-reading select{appearance:auto;flex:1;max-width:100%;background:var(--soft);border-radius:9px;border:1px solid var(--edge);padding:7px;min-height:35px;font-size:14px;text-overflow:ellipsis}
#bj-reading option{color:var(--ink);background:var(--paper)}
#bj-reading input[type=checkbox]{width:16px;height:16px;accent-color:var(--accent);margin:0;appearance:auto}
#bj-reading .br-actions{display:flex;gap:8px;margin-top:12px}
#bj-reading .br-actions button{padding:8px 12px;min-height:36px;flex:auto;background:var(--soft);font-size:13px;font-weight:600}
#bj-reading .br-actions .br-main{background:var(--ink);color:var(--paper)}
#bj-reading .br-source{display:flex;align-items:center;gap:4px;margin-top:9px;color:var(--quiet);font-size:11px}
#bj-reading .br-source:before{content:'';width:4px;height:4px;border-radius:50%;background:currentColor}
#bj-reading .br-progress{display:flex;align-items:center;gap:8px;font-size:14px;margin-top:10px}
#bj-reading .br-progress:before{content:'';width:12px;height:12px;border-radius:50%;border:2px solid var(--edge);border-top-color:var(--ink);animation:br-spin .85s linear infinite}
[data-component="ChatView"] [data-message-id] :is([data-component="MessageContent"],[data-message-prose]){touch-action:manipulation}
#bj-reading .br-scope{width:auto;flex:none;min-height:29px;border:none;background:var(--soft);font-size:12px;cursor:pointer;padding:3px 4px;color:var(--ink)}
#bj-reading.br-settings{width:min(370px,calc(100vw - 24px));padding:13px 16px 15px}
#bj-reading.br-settings .br-head{margin-bottom:8px}
#bj-reading.br-settings .br-title{font-size:15px;color:var(--ink)}
#bj-reading.br-settings .br-original{font-size:13px;max-height:4.5em;margin:0 0 10px}
#bj-reading .br-tabs{display:flex;background:var(--soft);border-radius:11px;padding:3px;gap:2px}
#bj-reading .br-tabs button{flex:1;min-height:32px;font-size:13px;color:var(--quiet);font-weight:500}
#bj-reading .br-tabs button[aria-pressed=true]{background:var(--paper);box-shadow:0 1px 4px #0001;color:var(--ink);font-weight:650;border-radius:8px}
#bj-reading .br-page{display:grid;gap:11px;padding:14px 0 0;grid-template-columns:minmax(0,1fr)}
#bj-reading [hidden]{display:none!important}
#bj-reading .br-page .br-note{margin-top:0;font-size:12px}
#bj-reading .br-page label>span:first-child{min-width:66px}
#bj-reading .br-page label :is(select,input[type=text]){width:0;min-width:0;flex:1}
#bj-reading input[type=text]{background:var(--soft);box-shadow:none;color:var(--ink);padding:7px 9px;font:inherit;font-size:14px;line-height:1.45;border:1px solid var(--edge);border-radius:9px;min-height:36px;user-select:text;-webkit-user-select:text}
#bj-reading input[type=text]::placeholder{color:var(--quiet);opacity:.85}
#bj-reading .br-sub{display:flex;align-items:center;justify-content:space-between;gap:5px;padding-top:11px;border-top:1px solid var(--edge);font-weight:600;font-size:13px}
#bj-reading .br-link{color:var(--accent);font-weight:500;font-size:12px;padding:5px 7px;background:var(--soft);border-radius:8px;min-height:30px}
#bj-reading .br-line{display:flex;align-items:center;gap:8px;min-width:0}
#bj-reading .br-line label{min-width:0;flex:auto}
#bj-reading .br-page .br-symbols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#bj-reading .br-symbols input{text-align:center;min-width:0;width:100%}
#bj-reading .br-sample{padding:11px 13px;border-radius:12px;font-size:15px;line-height:1.8;background:var(--soft);color:var(--ink);word-break:keep-all}
#bj-reading .br-sample span{color:inherit;padding-block:2px;border-radius:3px}
#bj-reading .br-palette{display:flex;align-items:center;justify-content:space-between;gap:5px}
#bj-reading .br-palette button{width:28px;height:28px;border-radius:50%;border:3px solid var(--paper);outline:1px solid var(--edge)}
#bj-reading .br-palette button[aria-pressed=true]{outline:2px solid var(--ink)}
#bj-reading input[type=color]{appearance:auto;width:38px;min-width:0;height:30px;cursor:pointer;background:none;border:1px solid var(--edge);padding:2px;border-radius:7px}
#bj-reading input[type=range]{appearance:auto;min-width:0;width:0;height:28px;flex:1;margin:0;accent-color:var(--accent);padding:0;background:none}
#bj-reading output{font-size:13px;width:39px;text-align:right;font-variant-numeric:tabular-nums}
#bj-reading .br-warn{color:var(--ink);font-size:12px;margin-top:9px}
#bj-reading .br-actions{position:sticky;bottom:-15px;padding:10px 0 12px;margin:5px 0 -12px;background:var(--paper)}
#bj-reading .br-actions button:disabled{opacity:.5;cursor:default}
#bj-reading .br-models{max-height:154px;overflow-y:auto;background:var(--soft);border-radius:10px;padding:5px;overscroll-behavior:contain}
#bj-reading .br-models button{display:block;width:100%;text-align:left;white-space:normal;font-size:13px;padding:8px;overflow-wrap:anywhere}
#bj-reading .br-models button:hover{background:var(--paper)}
#bj-reading .br-models small{display:block;color:var(--quiet);font-size:11px}
@keyframes br-spin{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){#bj-reading .br-progress:before{animation:none}}
`

const glyph={
  read:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',
  options:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  close:'M6 6l12 12M18 6 6 18', back:'m14.5 5-7 7 7 7'
}
function make(tag,cls='',value){
  const n=document.createElement(tag)
  if(cls)n.className='br-'+cls
  if(value!=null)n.textContent=value
  return n
}
function icon(id){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const path=document.createElementNS(svg.namespaceURI,'path')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',glyph[id]);svg.append(path);return svg
}
function button(label,fn,cls='',ico=''){
  const b=make('button',cls)
  b.type='button'
  if(ico){b.title=label;b.setAttribute('aria-label',label);b.append(icon(ico))}
  else b.textContent=label
  b.onclick=e=>{e.stopPropagation();fn()}
  return b
}
const messages={
  profile:'선택한 연결 또는 모델이 바뀌었어요. 연결을 다시 골라 주세요.',
  permission:'확장 설정에서 별지 독음의 생성 권한을 허용해 주세요.',
  model:'발음을 가져오지 못했어요. 모델과 연결 상태를 확인해 주세요.',
  limit:'요청이 많아요. 잠시 뒤 다시 시도해 주세요.',
  format:'한글 발음을 판별하지 못했어요. 원문 언어를 지정해 보세요.',
  invalid:'한 번에 6,000자까지 읽을 수 있어요. 한 문장이나 단어를 골라 주세요.',
  timeout:'응답이 늦어지고 있어요. 확장 실행 상태와 모델 연결을 확인해 주세요.'
}
const DEFAULT_COLOR='#F2BD55',DEFAULT_OPACITY=36
function settingsOf(obj){
  const str=k=>typeof obj?.[k]==='string'?obj[k].trim():''
  return {profile:str('profile'),provider:str('provider'),model:str('model'),auto:obj?.auto===true,
    lang:Object.hasOwn(LANG,obj?.lang)?obj.lang:'auto',unit:UNITS.some(([k])=>obj?.unit===k)?obj.unit:'sentence',
    only:obj?.only===true,start:markValue(obj?.start),end:markValue(obj?.end),
    color:/^#[a-fA-F0-9]{6}$/.test(str('color'))?str('color').toUpperCase():DEFAULT_COLOR,
    opacity:Number.isFinite(obj?.opacity)?Math.min(100,Math.max(0,Math.round(obj.opacity))):DEFAULT_OPACITY}
}
const tint=p=>p.color+Math.round(p.opacity*255/100).toString(16).padStart(2,'0')
const modelOK=s=>typeof s==='string'&&s.length>0&&s.length<=256&&!/[\u0000-\u001f<>]/.test(s)
function field(label,value,placeholder=''){
  const f=make('input');f.type='text';f.value=value;f.placeholder=placeholder
  f.setAttribute('aria-label',label);f.autocomplete='off';f.spellcheck=false;f.autocapitalize='off'
  return f
}
function row(label,input){
  const r=make('label');r.append(make('span','',label),input);return r
}
function checkRow(target,label,on){
  const r=make('label'),c=make('input');c.type='checkbox';c.checked=on
  r.append(c,document.createTextNode(label));target.append(r);return c
}
function picker(title,choices,value){
  const s=make('select');s.setAttribute('aria-label',title)
  for(const [v,label] of choices){const o=make('option','',label);o.value=v;s.append(o)}
  s.value=value;return s
}

// Highlight DOM ranges without inserting tags or changing the message's selection.
function marker(){
  const name='byeolji-pronunciation',registry=globalThis.CSS?.highlights
  let active=null,style=null,overlay=null
  function clear(){
    if(active&&registry?.get(name)===active)registry.delete(name)
    active=null;style?.remove();style=null;overlay?.remove();overlay=null
  }
  function paint(sel,prefs,shadow){
    clear()
    if(!sel||!prefs.opacity)return
    const color=tint(prefs)
    if(!shadow&&registry&&typeof globalThis.Highlight==='function'){
      try{
        active=new globalThis.Highlight()
        active.priority=10
        for(const range of sel.ranges)active.add(range)
        style=make('style','','::highlight('+name+'){background-color:'+color+'!important}')
        document.head.append(style);registry.set(name,active);return
      }catch{clear()}
    }
    overlay=make('div','overlay');overlay.setAttribute('aria-hidden','true')
    overlay.style.cssText='pointer-events:none;position:fixed;inset:0;overflow:hidden;z-index:2147483500;opacity:'+(prefs.opacity/100)
    for(const range of sel.ranges)for(const r of range.getClientRects()){
      if(!r.width||r.height===0)continue
      const part=make('span')
      Object.assign(part.style,{position:'absolute',pointerEvents:'none',left:r.left+'px',top:r.top+'px',
        width:r.width+'px',height:(r.height||r.bottom-r.top)+'px',background:prefs.color,borderRadius:'2px'})
      overlay.append(part)
    }
    document.body.append(overlay)
  }
  return {paint,clear}
}

export function setup(ctx){
  const style=make('style','',styleText),box=make('section')
  box.id='bj-reading';box.hidden=true;box.lang='ko';box.setAttribute('role','dialog');box.setAttribute('aria-label','별지 독음')
  document.head.append(style);document.body.append(box)
  const cleanups=[],cache=new Map(),highlight=marker()
  let alive=true,current=null,pointer=null,first=null,tapTimer=0,seq=0,job=null,check=0
  let prefs=settingsOf()
  const ready=Promise.resolve().then(()=>ctx.settings?.get('reading_v1')).then(value=>{
    if(alive)prefs=settingsOf(value)
  }).catch(()=>{})
  function valid(item){
    if(!alive||!item||current!==item||item.path!==location.pathname)return false
    if(!item.card)return true
    return item.card.isConnected&&item.card.dataset.messageId===item.mid&&item.card.dataset.part===item.part&&
      item.snapshot.nodes.every(s=>s.node.isConnected&&s.node.data===s.original)&&!item.card.querySelector('[data-component="MessageEditArea"]')
  }
  function stop(){
    if(!job)return
    const {id,timer}=job;job=null;clearTimeout(timer)
    try{ctx.sendToBackend({type:'br:cancel',id})}catch{}
  }
  function close(){
    clearInterval(check);check=0;current=null;stop();highlight.clear();box.hidden=true;box.replaceChildren()
  }
  function open(item){
    close()
    current=item
    check=window.setInterval(()=>{if(!valid(item))dismiss()},420)
  }
  function place(){
    if(!valid(current)){close();return}
    const view=window.visualViewport,left=view?.offsetLeft||0,top=view?.offsetTop||0
    const w=view?.width||window.innerWidth,h=view?.height||window.innerHeight
    box.hidden=false
    box.style.minWidth=Math.min(238,w-24)+'px'
    box.style.maxWidth=Math.min(current.editing?370:360,w-24)+'px'
    box.style.maxHeight=Math.max(72,h-32)+'px'
    const W=box.offsetWidth,H=box.offsetHeight
    let x=left+(w-W)/2,y=top+(h-H)/2
    if(!current.editing){
      const {r,selection}=current
      let high=r.top,low=r.bottom
      for(const range of selection.ranges)for(const rect of range.getClientRects()){
        if(!rect.width)continue
        high=Math.min(high,rect.top);low=Math.max(low,rect.bottom)
      }
      x=current.x-W/2
      const below=low+10,above=high-H-10
      y=below+H<=top+h-12?below:above>=top+12?above:r.bottom+H+22<=top+h?r.bottom+10:r.top-H-10
    }
    box.style.left=Math.round(Math.max(left+12,Math.min(left+w-12-W,x)))+'px'
    box.style.top=Math.round(Math.max(top+12,Math.min(top+h-12-H,y)))+'px'
  }
  function frame(item,editing=false){
    item.editing=editing;box.className=editing?'br-settings':''
    const head=make('div','head'),title=make('div','title')
    title.append(icon('read'),document.createTextNode(editing?'독음 설정':'한글 발음'));head.append(title)
    if(!editing){
      const scope=picker('읽을 범위',UNITS,item.unit)
      scope.className='br-scope'
      scope.onchange=()=>{item.unit=scope.value;lookup(item)}
      head.append(scope,button('독음 설정',()=>optionsView(item,'text'),'icon','options'))
    }else if(item.previous)head.append(button('돌아가기',()=>{
      item.step++;highlight.paint(item.selection,prefs,item.shadow);item.previous()
    },'icon','back'))
    head.append(button('닫기',close,'icon','close'))
    box.replaceChildren(head);box.scrollTop=0
    if(item.card){
      const original=make('div','original',item.selection?.text||'');original.dir='auto';box.append(original)
      return original
    }
  }
  function result(item,value,source){
    if(!valid(item))return
    item.previous=()=>result(item,value,source)
    frame(item)
    const line=make('div','result',value);line.setAttribute('role','status')
    box.append(line,make('div','source',source));place()
  }
  function failure(item,reason){
    if(!valid(item))return
    frame(item)
    box.append(make('div','note',messages[reason]||messages.model))
    const actions=make('div','actions')
    actions.append(button('연결 설정',()=>optionsView(item,'model')))
    if(reason!=='invalid')actions.append(button('다시 시도',()=>lookup(item,true),'main'))
    box.append(actions);place()
  }
  async function profiles(){
    try{
      const list=await ctx.connections.list()
      if(Array.isArray(list))return list.filter(p=>p.id&&(!p.kind||p.kind==='llm')).map(p=>({
        id:p.id,provider:p.provider||'',model:p.model||'',name:p.name||p.provider||p.id,active:p.active||p.is_default}))
    }catch{}
    return []
  }
  async function optionsView(item,tab='text',known){
    if(!valid(item))return
    stop()
    const step=++item.step,live=()=>valid(item)&&item.step===step
    const draft={...prefs,unit:item.unit}
    const original=frame(item,true)
    const tabs=make('div','tabs'),textPage=make('div','page'),modelPage=make('div','page')
    let modelOpened=false
    const textTab=button('대사와 표시',()=>show('text')),modelTab=button('독음 모델',()=>show('model'))
    function show(which){
      if(which==='model')modelOpened=true
      if(go)go.hidden=which!=='model'||!chosen()
      textPage.hidden=which!=='text';modelPage.hidden=which!=='model'
      textTab.setAttribute('aria-pressed',String(!textPage.hidden));modelTab.setAttribute('aria-pressed',String(!modelPage.hidden))
      box.scrollTop=0;place()
    }
    tabs.append(textTab,modelTab)
    const warn=make('div','warn');warn.setAttribute('role','alert');warn.hidden=true
    const actions=make('div','actions')
    box.append(tabs,textPage,modelPage,warn,actions)
    const unit=picker('기본 범위',UNITS,draft.unit)
    textPage.append(row('기본 범위',unit))
    const only=checkRow(textPage,'기호가 있는 대사만 읽기',draft.only)
    const symbols=make('div','symbols')
    const a=field('추가 시작 기호',draft.start,'추가 시작 기호'),b=field('추가 끝 기호',draft.end,'끝 기호 (선택)')
    a.maxLength=b.maxLength=16;symbols.append(a,b)
    const pair=item.room||roomPair()
    const notice='따옴표, 「 」, 『 』'+(pair[0]&&!PAIRS.some(([s,e])=>s===pair[0]&&e===pair[1])?', 별지의 '+pair.join(' '):'')+' 등을 자동 인식해요. 시작 기호만 추가하면 그 줄 끝까지 읽어요.'
    textPage.append(make('div','note',notice),symbols)
    const section=make('div','sub','하이라이트')
    const color=make('input');color.type='color';color.value=draft.color;color.setAttribute('aria-label','직접 색상 선택')
    const alpha=make('input');alpha.type='range';alpha.min='0';alpha.max='100';alpha.step='1';alpha.value=String(draft.opacity)
    const value=make('output')
    section.append(button('기본값',()=>{color.value=DEFAULT_COLOR;alpha.value=String(DEFAULT_OPACITY);preview()},'link'))
    const palette=make('div','palette'),swatches=[]
    for(const [hex,name] of [['#F2BD55','꿀색'],['#F18D9D','분홍'],['#AF99EF','보라'],['#73AEF5','파랑'],['#54C9B4','민트'],['#99C875','연두']]){
      const sw=button('',()=>{color.value=hex;preview()})
      sw.style.backgroundColor=hex;sw.title=name;sw.setAttribute('aria-label',name);palette.append(sw);swatches.push([sw,hex])
    }
    palette.append(color)
    const opacityRow=row('불투명도',alpha);opacityRow.append(value)
    const sample=make('div','sample');sample.setAttribute('aria-label','하이라이트 표시 예시')
    textPage.append(section,palette,opacityRow,sample)
    let candidate=null,rangeKey=''
    function preview(){
      draft.unit=unit.value;draft.only=only.checked;draft.start=markValue(a.value);draft.end=markValue(b.value)
      draft.color=color.value.toUpperCase();draft.opacity=Number(alpha.value)
      value.textContent=draft.opacity+'%'
      for(const [sw,hex] of swatches)sw.setAttribute('aria-pressed',String(draft.color===hex))
      const mark=make('span','',draft.unit==='paragraph'?'Stay here. I’ll be back.':draft.unit==='sentence'?'Stay here.':'Stay')
      mark.style.backgroundColor=tint(draft)
      sample.replaceChildren(document.createTextNode('그가 말했다. '+(draft.start||'“')),mark,
        document.createTextNode((draft.unit==='paragraph'?'':draft.unit==='sentence'?' I’ll be back.':' here. I’ll be back.')+(draft.start?draft.end:'”')))
      if(item.card){
        const key=JSON.stringify([draft.unit,draft.only,draft.start,draft.end])
        if(key!==rangeKey){rangeKey=key;candidate=selectionOf(item.snapshot,draft,pair)}
        original.textContent=candidate?.text||'현재 선택이 대사 범위에서 벗어났어요.'
        highlight.paint(candidate,draft,item.shadow)
      }
    }
    unit.onchange=only.onchange=preview
    a.oninput=b.oninput=color.oninput=alpha.oninput=preview
    preview()
    const loading=make('div','note','저장된 연결을 확인하고 있어요.')
    modelPage.append(loading)
    let connection=null,model=null,auto=null,lang=null,chosen=()=>null
    let saving=false
    const showWarning=msg=>{warn.textContent=msg;warn.hidden=false;place()}
    async function apply(read){
      if(!live()||saving)return
      if(!draft.start&&draft.end){show('text');a.focus();showWarning('시작 기호를 입력해 주세요.');return}
      if(read&&!candidate){show('text');showWarning('선택한 부분을 읽으려면 대사 기호를 확인해 주세요.');return}
      const pick=chosen()
      if(pick&&modelOpened){
        if(!modelOK(model.value.trim())){show('model');model.focus();showWarning('독음에 사용할 모델 ID를 확인해 주세요.');return}
        Object.assign(draft,{profile:pick.id,provider:pick.provider,model:model.value.trim(),auto:auto.checked})
      }
      if(lang)draft.lang=lang.value
      const next=settingsOf(draft)
      saving=true;saveBtn.disabled=true;if(go)go.disabled=true
      let saved=true
      try{
        if(ctx.settings?.set)await ctx.settings.set('reading_v1',next)
        else saved=false
      }catch{saved=false}
      if(!alive)return
      prefs=next
      if(!live())return
      if(!saved&&!read){
        showWarning('서버에 저장하지 못해 이번 실행에만 적용했어요.')
        saving=false;saveBtn.disabled=false;if(go)go.disabled=false
        return
      }
      if(!read){close();return}
      item.unit=next.unit;lookup(item,true)
    }
    const saveBtn=button('저장',()=>apply(false),item.card?'':'main')
    const go=item.card?button('저장 후 조회',()=>apply(true),'main'):null
    if(go)go.hidden=true
    actions.append(saveBtn);if(go)actions.append(go)
    show(tab)
    const list=known||await profiles()
    if(!live())return
    loading.remove()
    lang=picker('원문 언어',Object.entries(LANG),draft.lang)
    modelPage.append(row('원문 언어',lang))
    const pick=list.find(p=>p.id===draft.profile)||list.find(p=>p.active)||list[0]
    if(!pick){
      modelPage.append(make('div','note','루미버스에서 모델 연결을 찾지 못했어요. 연결을 추가한 뒤 다시 확인해 주세요. 기기 독음은 그대로 쓸 수 있어요.'),button('다시 확인',()=>optionsView(item,'model'),'link'))
      place();return
    }
    connection=picker('연결',list.map(p=>[p.id,p.name]),pick.id)
    chosen=()=>list.find(p=>p.id===connection.value)
    model=field('독음 모델 ID','','모델 ID 직접 입력')
    model.maxLength=256
    const line=make('div','line'),modelRow=row('독음 모델',model)
    const load=button('목록',()=>loadModels(),'link')
    const group=make('div','models');group.hidden=true
    const search=field('모델 검색','','모델 검색')
    const named=make('div','note')
    let request=0
    function resetModel(){
      ++request
      group.hidden=search.hidden=true;load.disabled=false;load.textContent='목록'
      const p=chosen()
      model.value=p.id===prefs.profile&&prefs.model?prefs.model:p.model
      named.textContent='연결 기본값 · '+(p.model||'미지정')
    }
    async function loadModels(){
      if(!group.hidden){group.hidden=search.hidden=true;load.textContent='목록';place();return}
      const n=++request,id=connection.value
      load.disabled=true;load.textContent='조회 중'
      let rows=[]
      try{
        const result=await ctx.connections.models(id)
        const all=Array.isArray(result)?result:result?.models
        if(Array.isArray(all))rows=all.map(v=>typeof v==='string'?v:v?.id).filter(modelOK).map(key=>[key,result?.model_labels?.[key]||key])
      }catch{}
      if(!live()||n!==request)return
      load.disabled=false;load.textContent='닫기';group.hidden=false
      search.hidden=!rows.length;search.value=''
      function draw(){
        group.replaceChildren()
        const query=search.value.trim().toLowerCase()
        for(const [id,name] of rows){
          if(query&&!(id+' '+name).toLowerCase().includes(query))continue
          const option=button(name,()=>{model.value=id;load.textContent='목록';group.hidden=search.hidden=true;place()})
          if(name!==id)option.append(make('small','',id))
          group.append(option)
        }
        if(!group.childNodes.length)group.append(make('div','note',rows.length?'일치하는 모델이 없어요.':'목록을 불러올 수 없어요. 모델 ID를 직접 입력해 주세요.'))
        group.scrollTop=0;place()
      }
      search.oninput=draw;draw()
    }
    line.append(modelRow,load)
    connection.onchange=resetModel;resetModel()
    modelPage.append(row('연결',connection),line,search,group,named)
    auto=checkRow(modelPage,'다음부터 이 모델로 바로 조회',draft.auto||(!draft.profile&&tab==='model'&&!!item.card))
    modelPage.append(make('div','note','이 설정은 별지 독음에만 적용돼요. 기기에서 읽을 수 없는 대사만 선택한 모델로 보내며 모델 요금이 발생할 수 있어요.'))
    if(go){go.hidden=modelPage.hidden;go.textContent='저장 후 조회'}
    place()
  }
  async function lookup(item,explicit=false){
    if(!valid(item))return
    const step=++item.step
    stop()
    item.previous=null
    const sel=selectionOf(item.snapshot,{...prefs,unit:item.unit},item.room)
    if(!sel){close();return}
    item.selection=sel
    highlight.paint(sel,prefs,item.shadow)
    const part=sel.text,{profile,provider,lang,model,auto}=prefs
    const key=JSON.stringify([profile,provider,model,lang,part])
    if(!explicit){
      const value=readLocal(part,lang)
      if(value){result(item,value,'기기에서 읽음');return}
      if(cache.has(key)){result(item,cache.get(key),'최근 발음');return}
    }
    if(part.length>6000){failure(item,'invalid');return}
    frame(item);box.append(make('div','progress','발음 확인 중…'));place()
    const list=await profiles()
    if(!valid(item)||step!==item.step)return
    if(!modelOK(model)||!list.some(p=>p.id===profile&&(!provider||provider===p.provider))||!explicit&&!auto){
      optionsView(item,'model',list);return
    }
    const id='br-'+Date.now().toString(36)+'-'+(++seq)+'-'+Math.random().toString(36).slice(2,14)
    const timer=setTimeout(()=>{
      if(job?.id!==id)return
      stop();failure(item,'timeout')
    },part.length>450?90000:45000)
    job={id,item,key,timer}
    try{ctx.sendToBackend({type:'br:read',id,lang,profile,provider,model,text:part})}
    catch{clearTimeout(timer);job=null;failure(item,'model')}
  }
  const off=ctx.onBackendMessage(msg=>{
    if(msg?.type!=='br:answer'||!job||msg.id!==job.id)return
    const {item,key,timer}=job;clearTimeout(timer);job=null
    if(!valid(item)){close();return}
    if(typeof msg.value!=='string'||!msg.value){failure(item,msg.error);return}
    cache.set(key,msg.value)
    if(cache.size>128)cache.delete(cache.keys().next().value)
    result(item,msg.value,'모델로 읽음')
  })
  if(typeof off==='function')cleanups.push(off)

  function listen(node,type,handler,passive=true){
    if(!node)return
    node.addEventListener(type,handler,{capture:true,passive})
    cleanups.push(()=>node.removeEventListener(type,handler,true))
  }
  const inside=e=>e.composedPath().includes(box)
  function reset(){pointer=null;first=null;clearTimeout(tapTimer)}
  function dismiss(){reset();if(current)close()}
  function selected(){
    const s=document.getSelection()
    return s&&!s.isCollapsed&&s.toString().trim().length>0
  }
  function near(e,card){
    return !!first&&first.path===location.pathname&&first.card===card&&first.mid===card.dataset.messageId&&
      first.kind===e.pointerType&&e.timeStamp-first.t>=0&&e.timeStamp-first.t<=390&&
      Math.hypot(e.clientX-first.x,e.clientY-first.y)<=(e.pointerType==='mouse'?14:30)
  }
  listen(window,'pointerdown',e=>{
    pointer=null
    if(inside(e)){reset();return}
    if(current)close()
    if(!e.isTrusted||e.button!==0||e.isPrimary===false||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||selected()){reset();return}
    const context=textContext(e)
    if(!context){reset();return}
    const second=near(e,context.card)
    if(!second)reset()
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,card:context.card,prior:second?first:null}
    // On the second mouse press, prevent the browser's word-selection default.
    if(second&&e.cancelable)e.preventDefault()
  },false)
  listen(window,'pointermove',e=>{
    if(pointer&&e.pointerId===pointer.id&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>9)reset()
  })
  listen(window,'pointercancel',reset)
  listen(window,'pointerup',e=>{
    const p=pointer;pointer=null
    if(!p||p.id!==e.pointerId||!e.isTrusted||e.timeStamp-p.t>330||selected()||
       Math.hypot(e.clientX-p.x,e.clientY-p.y)>9){reset();return}
    const context=textContext(e)
    if(!context||context.card!==p.card){reset();return}
    const hit=hitText(context,e.clientX,e.clientY)
    if(!hit){reset();return}
    const snapshot=capture(context.block,hit),room=roomPair()
    const units=analyze(snapshot.data,snapshot.index,prefs,room)
    if(!units){reset();return}
    snapshot.units=units;snapshot.key=JSON.stringify([prefs.start,prefs.end,prefs.only,room])
    if(document.documentElement.hasAttribute('bj-reader'))e.stopPropagation()
    const signature=JSON.stringify(units[prefs.unit==='word'?'word':'sentence'])
    const item={snapshot,room,card:p.card,part:p.card.dataset.part,mid:p.card.dataset.messageId,
      r:hit.r,shadow:context.roots.length>0,x:e.clientX,y:e.clientY,kind:e.pointerType,
      path:location.pathname,t:e.timeStamp,signature,step:0}
    const prev=p.prior
    reset()
    if(prev&&prev.snapshot.block===snapshot.block&&prev.snapshot.data===snapshot.data&&prev.signature===signature){
      open(item)
      ready.then(()=>{if(valid(item)){item.unit=prefs.unit;lookup(item)}})
    }else{
      first=item
      tapTimer=setTimeout(()=>{first=null},405)
    }
  })
  listen(window,'keydown',e=>{
    if(current&&e.key==='Escape'){e.stopPropagation();dismiss()}
  })
  listen(window,'scroll',e=>{
    if(inside(e))return
    if(current?.editing&&document.activeElement&&box.contains(document.activeElement))return
    dismiss()
  })
  const resize=()=>{if(current?.editing){place();return}dismiss()}
  listen(window,'resize',resize)
  listen(window.visualViewport,'resize',resize)
  listen(window,'popstate',dismiss)
  listen(window,'pagehide',dismiss)
  listen(document,'visibilitychange',()=>{if(document.hidden)dismiss()})
  async function openSettings(){
    const path=location.pathname
    await ready
    if(!alive||document.hidden||location.pathname!==path)return
    dismiss()
    const item={path,unit:prefs.unit,step:0}
    open(item);optionsView(item)
  }
  // Both entry points open the same preferences, without reading or sending any text.
  listen(box,'byeolji:reading-settings',e=>{
    if(!alive||!box.isConnected)return
    e.preventDefault()
    openSettings()
  },false)
  try{
    const action=ctx.ui?.registerInputBarAction?.({id:'reading-settings',label:'독음 설정',enabled:true})
    if(action){
      const unsub=action.onClick(openSettings)
      cleanups.push(()=>unsub?.(),()=>action.destroy())
    }
  }catch{}
  return ()=>{
    alive=false;dismiss()
    for(const fn of cleanups)try{fn()}catch{}
    box.remove();style.remove();cache.clear()
  }
}
