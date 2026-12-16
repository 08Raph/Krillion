(()=>{
if(window.__kh){window.__kh.stop();return}
/* __KEYS__ and __MODE__ are filled in by the website when it builds the bookmark */
let KEYS={};try{KEYS=JSON.parse('__KEYS__')}catch(e){}
const DEFMODE='__MODE__';
const C='#ff7d8e';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const A=x=>Array.isArray(x)?x.filter(Boolean):(x?[x]:[]);
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return String(u).slice(0,30)}};

/* ---------- panel ---------- */
const css=document.createElement('style');
css.textContent=`#kh{position:fixed;right:12px;top:80px;width:min(320px,92vw);max-height:72vh;overflow:auto;z-index:2147483647;background:#0c2f3c;color:#e3f1f3;font:15px/1.4 system-ui,sans-serif;padding:12px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid ${C};text-align:left;-webkit-user-select:none;user-select:none;box-sizing:border-box}
#kh *{box-sizing:border-box;font-family:inherit}
#kh button{cursor:pointer}
#kh .kb{background:none;border:0;color:#e3f1f3;font-size:19px;padding:0 6px}
#kh .pill{padding:3px 9px;border-radius:99px;font:600 11px system-ui;border:1px solid ${C};background:transparent;color:${C};margin:2px 3px 2px 0}
#kh .pill.on{background:${C};color:#06202b}
#kh .row{margin:0 0 6px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.06);cursor:pointer}
#kh .chip{margin-left:8px;font-size:10px;padding:2px 7px;border-radius:99px;border:1px solid ${C};color:${C};vertical-align:middle;white-space:nowrap}
#kh .chip.web{background:${C};color:#06202b;font-weight:700}
#kh .sub{opacity:.7;font-size:12px}
#kh .big{display:block;width:100%;margin:2px 0 4px;padding:9px;border:1.5px solid ${C};border-radius:99px;background:transparent;color:${C};font:600 14px system-ui}
#kh .sec{font-size:11px;letter-spacing:.08em;color:${C};margin:8px 0 4px}
#kh .pg{display:inline-block;margin:0 4px 4px 0;padding:3px 9px;border-radius:99px;background:rgba(255,255,255,.1);font-size:13px;cursor:pointer}
#kh label{display:block;font-size:11px;opacity:.85;margin-top:6px}`;
document.head.appendChild(css);
const d=document.createElement('div');d.id='kh';
d.innerHTML=`<div id="kh-h" style="display:flex;justify-content:space-between;align-items:center;font-weight:700;touch-action:none;cursor:move"><span>Krillion Helper <small id="kh-md" style="font-weight:600;font-size:10px;opacity:.7"></small></span><span><button class="kb" id="kh-r" title="Refresh">↻</button><button class="kb" id="kh-g" title="Settings">⚙</button><button class="kb" id="kh-m" title="Shrink">–</button><button class="kb" id="kh-x" title="Close">✕</button></span></div>
<div id="kh-b"><div id="kh-q" style="opacity:.7;font-size:13px;margin:4px 0 4px">Looking for the prompt…</div>
<div id="kh-w" class="sub" style="margin:0 0 6px"></div>
<div id="kh-o"></div><div id="kh-p"></div>
<button class="big" id="kh-d" style="display:none">Dig deeper (rarer)</button>
<div id="kh-s" style="opacity:.55;font-size:11px;margin-top:6px">Watching for new prompts · tap an answer to copy + fill</div>
<div id="kh-set" style="display:none;margin-top:8px;border-top:1px solid rgba(255,255,255,.15);padding-top:6px">
<div class="sub">Source</div><div id="kh-mb"><button class="pill" data-md="auto">Auto</button><button class="pill" data-md="free">No login</button><button class="pill" data-md="keys">Keys</button><button class="pill" data-md="web">Web only</button></div><div id="kh-mdd" class="sub" style="margin-bottom:6px"></div>
<div class="sub">Usage</div><div id="kh-u"><button class="pill" data-u="l">Low</button><button class="pill" data-u="m">Medium</button><button class="pill" data-u="h">High</button></div><div id="kh-ud" class="sub"></div>
<label>Think up to <b id="kh-tv"></b>s <input type="range" id="kh-th" min="2" max="10" step="1" style="vertical-align:middle;width:110px"></label>
<label><input type="checkbox" id="kh-web" style="vertical-align:middle"> Search the web for answers (uses public CORS relays)</label>
<label><input type="checkbox" id="kh-pg" style="vertical-align:middle"> Use this page (hints and related lists)</label>
<label><input type="checkbox" id="kh-pu" style="vertical-align:middle"> Allow Puter as a last resort (needs a Puter login)</label>
</div></div>`;
document.body.appendChild(d);
const $=s=>d.querySelector(s),out=$('#kh-o'),say=m=>{out.textContent=m},stat=m=>{$('#kh-s').textContent=m},ws=m=>{$('#kh-w').textContent=m};
try{const p=JSON.parse(ls('kh:pos')||'null');if(p&&p.l>=0&&p.t>=0&&p.l<innerWidth-60&&p.t<innerHeight-40){d.style.left=p.l+'px';d.style.top=p.t+'px';d.style.right='auto'}}catch(e){}
$('#kh-m').onclick=()=>{const b=$('#kh-b');b.style.display=b.style.display?'':'none'};
$('#kh-g').onclick=()=>{const s=$('#kh-set');s.style.display=s.style.display==='none'?'block':'none'};
let sx,sy,ox,oy;$('#kh-h').addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;sx=e.clientX;sy=e.clientY;const r=d.getBoundingClientRect();ox=r.left;oy=r.top;const mv=ev=>{d.style.left=ox+ev.clientX-sx+'px';d.style.top=oy+ev.clientY-sy+'px';d.style.right='auto'},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);const r2=d.getBoundingClientRect();ls('kh:pos',JSON.stringify({l:Math.round(r2.left),t:Math.round(r2.top)}))};addEventListener('pointermove',mv);addEventListener('pointerup',up)});

/* ---------- reading the game page ---------- */
const UI=/^(depth|prompt\s*\d*|air|quit|hard|easy|medium|type one answer|rarer answers|join us|go pro|daily games|krillion|share|next|submit|skip)\b/i;
const own=e=>{let s='';for(const n of e.childNodes)if(n.nodeType===3)s+=n.textContent;return s.replace(/\s+/g,' ').trim()};
const find=()=>{const hq=document.querySelector('[data-kh-prompt]');if(hq&&hq.value&&hq.value.trim().length>5)return hq.value.trim();const g=getSelection(),sel=String(g).trim();if(sel&&!d.contains(g.anchorNode))return sel;let best='',bs=-1;for(const e of document.body.querySelectorAll('*')){if(d.contains(e))continue;const t=own(e);if(t.length<6||t.length>160||(UI.test(t)&&t.length<45))continue;const r=e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;let s=parseFloat(cs.fontSize)||0;if(/^(name|list|what|which|give|guess|think of|something|anything)\b/i.test(t))s+=30;if(/\?$/.test(t))s+=10;if(!t.includes(' '))s-=20;if(s>bs){bs=s;best=t}}return best};

/* ---------- text helpers ---------- */
const nk=s=>String(s).toLowerCase().replace(/^(the|a|an)\s+/,'').replace(/[^a-z0-9]+/g,'');
const sg=k=>k.replace(/s$/,'');
const clean=l=>l.trim().replace(/^[\d.\-*•\s]+(?=\S)/,'').replace(/\*+/g,'');
const STOP=new Set('name a an the of or and in on at to for with that is are was were be by from as it its this these those any one type kind sort thing something someone anything other than not no what which who whose give list think pick choose tell your you can could would has have had like also both either each every only most more least word words letter letters'.split(' '));
const words=s=>String(s).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\s]/g,' ').split(/\s+/).filter(Boolean);
const kw=s=>words(s).filter(w=>w.length>2&&!STOP.has(w));
const sim=(a,b)=>{const A=new Set(words(a)),B=new Set(words(b));if(!A.size||!B.size)return 0;let i=0;A.forEach(w=>{if(B.has(w))i++});return i/(A.size+B.size-i)};
const pn=s=>String(s).replace(/[*_`#]+/g,'').replace(/^[\s•\-\d.)]*(prompt\s*\d+\s*(\/\s*\d+)?\s*[:.\-–]?\s*)?/i,'').trim();

/* ---------- web: fetch through public relays (the page itself blocks cross-site reads) ---------- */
const PROXIES=[u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),u=>'https://corsproxy.io/?url='+encodeURIComponent(u),u=>'https://api.codetabs.com/v1/proxy/?quest='+encodeURIComponent(u)];
let pxi=0;const pageCache=new Map();
const tfetch=async(u,ms)=>{const ac=new AbortController(),to=setTimeout(()=>ac.abort(),ms);try{const r=await fetch(u,{signal:ac.signal});if(!r.ok)return null;return await r.text()}catch(e){return null}finally{clearTimeout(to)}};
const tj=async(u,ms)=>{const s=await tfetch(u,ms||6000);try{return JSON.parse(s)}catch(e){return null}};
const getPage=u=>{if(pageCache.has(u))return pageCache.get(u);const p=(async()=>{let h=await tfetch(u,4500);if(h&&h.length>500)return h;for(let i=0;i<PROXIES.length;i++){const k=(pxi+i)%PROXIES.length;h=await tfetch(PROXIES[k](u),7000);if(h&&h.length>500){pxi=k;return h}}return null})();pageCache.set(u,p);return p};
const BLK=/^(P|DIV|LI|UL|OL|TR|TD|TH|H[1-6]|SECTION|ARTICLE|BR|DT|DD|SUMMARY|BUTTON|TABLE|DETAILS|FIGURE|BLOCKQUOTE|MAIN|ASIDE|LABEL)$/;
const toLines=html=>{let doc;try{doc=new DOMParser().parseFromString(html,'text/html')}catch(e){return[]}doc.querySelectorAll('script,style,noscript,svg,iframe,template').forEach(n=>n.remove());const o=[];let cur='';const fl=()=>{const s=cur.replace(/\s+/g,' ').trim();if(s)o.push(s);cur=''};const walk=n=>{if(n.nodeType===3){cur+=n.textContent;return}if(n.nodeType!==1)return;const b=BLK.test(n.tagName);if(b)fl();for(const c of n.childNodes)walk(c);if(b)fl()};walk(doc.body||doc);fl();return o};
const TIERS='one in a krillion|deep cut|too clever|schooler|rare|plankton';
const TK={'one in a krillion':'ONE','deep cut':'DEEP','too clever':'TC','schooler':'SCH','rare':'RARE','plankton':'PLK'};
const TH=new RegExp('^[^a-z0-9]*('+TIERS+')(?:\\s*[·•|:\\-–—]\\s*|\\s+)?(\\d{1,3})?(?:\\s+[\\d,]+)?(?:\\s*(?:reveal|show|hide|open|list|answers?))?\\s*$','i');
const TL=new RegExp('^[^a-z0-9]*('+TIERS+')\\s*[:\\-–—]\\s*(.{1,80})$','i');
const UIW=/^(reveal|show\b|hide\b|is my answer|most common|dec(ember)?\b|prompt\b|my answer|tap a|the game|use the|← |→|\?|skip to|home\b|menu\b)/i;
const SENT1=/one in a krillion[^'"“‘]{0,90}?\bis\s*['"“‘]([^'"”’]{2,60})['"”’]/i;
const SENT2=/the rarest answer[^'"“‘]{0,70}['"“‘]([^'"”’]{2,60})['"”’]/i;
const isPromptish=l=>l.length>14&&l.length<200&&/^(prompt\s*\d|name\b|list\b|give\b|which\b|what\b|think of|pick\b|type\b|choose\b|tell\b|how many)/i.test(l);
const tierAt=l=>TH.test(l)||TL.test(l);
const parseSheet=(lines,t)=>{let best=-1,bs=0;lines.forEach((l,i)=>{const p=pn(l);if(p.length<8||p.length>200)return;const s=sim(p,t);if(s>bs){bs=s;best=i}});if(bs<.72)return null;
const res={ONE:[],DEEP:[],RARE:[],SCH:[],PLK:[],TC:[]};let cur=null,n=0;const put=(k,a)=>{a=a.replace(/\s*\(.*?\)\s*$/,'').replace(/\s+[\d,]+$/,'').trim();if(a.length<1||a.length>60||/^\d+$/.test(a)||/^[?\s]+$/.test(a))return;if(res[k].some(x=>nk(x)===nk(a)))return;res[k].push(a);n++};
for(let i=best+1;i<lines.length&&i<best+900;i++){const l=lines[i];
if(/^prompt\s*\d/i.test(l))break;
if(isPromptish(l)&&sim(pn(l),t)<.5&&(tierAt(lines[i+1]||'')||tierAt(lines[i+2]||'')||tierAt(lines[i+3]||'')))break;
let m=l.match(TL);if(m&&!/^\d+$/.test(m[2].trim())){put(TK[m[1].toLowerCase()],m[2]);cur=null;continue}
m=l.match(TH);if(m){cur=TK[m[1].toLowerCase()];continue}
if(/^most common/i.test(l)){cur=null;continue}
if(cur&&l.length<=60&&!UIW.test(l)&&!/\b(reveal|show all)\b/i.test(l))put(cur,l)}
const win=lines.slice(best,best+30).join(' ');let m=win.match(SENT1)||win.match(SENT2);if(m)put('ONE',m[1]);
return n?res:null};
const pad=n=>String(n).padStart(2,'0');
const etDate=off=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()-off*864e5))}catch(e){const x=new Date(Date.now()-off*864e5);return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())}};
const ddg=async q=>{const h=await getPage('https://html.duckduckgo.com/html/?q='+encodeURIComponent(q));if(!h)return[];const doc=new DOMParser().parseFromString(h,'text/html'),r=[];doc.querySelectorAll('a.result__a,a.result-link').forEach(a=>{let u=a.getAttribute('href')||'';const m=u.match(/[?&]uddg=([^&]+)/);if(m)try{u=decodeURIComponent(m[1])}catch(e){}if(u.startsWith('//'))u='https:'+u;if(/^https?:/.test(u))r.push({u,t:a.textContent.trim()})});return r};
const bing=async q=>{const h=await getPage('https://www.bing.com/search?q='+encodeURIComponent(q));if(!h)return[];const doc=new DOMParser().parseFromString(h,'text/html'),r=[];doc.querySelectorAll('li.b_algo h2 a').forEach(a=>{const u=a.getAttribute('href')||'';if(/^https?:/.test(u))r.push({u,t:a.textContent.trim()})});return r};
const WAPI='https://en.wikipedia.org/w/api.php?format=json&origin=*&';
const wiki=async t=>{const q=kw(t).slice(0,6).join(' ');if(!q)return[];const j=await tj(WAPI+'action=query&generator=search&gsrlimit=4&prop=extracts&exintro=1&explaintext=1&exsentences=2&exlimit=4&gsrsearch='+encodeURIComponent(q));const p=j&&j.query&&j.query.pages;if(!p)return[];return Object.values(p).sort((a,b)=>a.index-b.index).map(x=>({title:x.title,ex:(x.extract||'').replace(/\s+/g,' ')})).filter(x=>x.ex)};
const commonHas=k=>commons.has(k)||commons.has(sg(k));
/* no-AI fallback: pick lesser-known entries (shorter articles) from the best matching Wikipedia list page */
const wikiList=async t=>{const q=kw(t).slice(0,5).join(' ');if(!q)return[];const j=await tj(WAPI+'action=query&list=search&srlimit=4&srsearch='+encodeURIComponent('intitle:list '+q));const hits=((j&&j.query&&j.query.search)||[]).filter(x=>/^list of /i.test(x.title));if(!hits.length)return[];
const j2=await tj(WAPI+'action=query&prop=links&plnamespace=0&pllimit=500&titles='+encodeURIComponent(hits[0].title));const pg=j2&&j2.query&&Object.values(j2.query.pages)[0];
const ls2=[...new Set(((pg&&pg.links)||[]).map(x=>x.title).filter(s=>s.length>2&&s.length<36&&!/^(list|index|outline|glossary|history|timeline)\b/i.test(s)&&!/\d{4}/.test(s)))].slice(0,150);const ch=[];for(let i=0;i<ls2.length;i+=50)ch.push(ls2.slice(i,i+50));
const info=await Promise.all(ch.map(c=>tj(WAPI+'action=query&prop=info&titles='+encodeURIComponent(c.join('|')))));const len=[];info.forEach(x=>x&&x.query&&Object.values(x.query.pages).forEach(p=>{if(p.length)len.push({a:p.title,L:p.length})}));
return len.filter(x=>x.L>1800&&x.L<9000&&!commonHas(nk(x.a))).sort((a,b)=>a.L-b.L).slice(0,6).map(x=>x.a)};

/* ---------- the website you are on ---------- */
const HINT=/\b(starts? with|begins? with|first letter|ends? with|\d+\s*(?:letters?|words?)|(?:one|two|three|\d+)[- ]words?|avoid\b[^.]{3,})/i;
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
const pageCtx=t=>{const ks=kw(t),tl=t.toLowerCase(),hints=[],notes=[],list=[],seenS=new Set();let n=0;
for(const e of document.body.querySelectorAll('*')){if(++n>2500)break;if(d.contains(e)||/^(SCRIPT|STYLE|NOSCRIPT|svg)$/i.test(e.tagName))continue;const s=own(e);if(s.length<3||s.length>200||s.toLowerCase()===tl||seenS.has(s))continue;const low=s.toLowerCase();
if(HINT.test(s)&&s.length<120&&vis(e)){seenS.add(s);hints.push(s);continue}
const hit=ks.filter(k=>low.includes(k)).length;if(hit&&vis(e)){seenS.add(s);notes.push({s,sc:hit*10-s.length/40})}}
document.body.querySelectorAll('ul,ol,table,datalist,select').forEach(box=>{if(d.contains(box)||list.length>=40)return;const its=[...box.querySelectorAll('li,td,option')].map(own).filter(s=>s.length>=2&&s.length<=45&&!/^\d+$/.test(s));if(its.length<6)return;
let ctx=(box.getAttribute('aria-label')||'')+' '+(box.id||'')+' ';let p=box;for(let i=0;i<4&&p;i++){let q=p.previousElementSibling,c=0;while(q&&c<3){if(/^(H[1-6]|P|CAPTION|SUMMARY|STRONG|B|LEGEND|DIV|SPAN)$/.test(q.tagName)&&q.textContent.length<160)ctx+=' '+q.textContent;q=q.previousElementSibling;c++}p=p.parentElement}
const low=ctx.toLowerCase();if(ks.filter(k=>low.includes(k)).length>=1)its.forEach(s=>{if(list.length<40&&!list.includes(s))list.push(s)})});
return{hints:hints.slice(0,4),notes:notes.sort((a,b)=>b.sc-a.sc).slice(0,6).map(x=>x.s),list:list.slice(0,40)}};

/* ---------- state ---------- */
const seen=[];let pool=new Map(),commons=new Set(),skip=new Set(),W={sheet:null,wiki:[],srcs:[]},PG=null;
let ver=0,cur='',calls=0,fl=0,pend='';
const MODES={auto:'Your keys if saved, then free no-login AI, plus web search.',free:'No keys, no accounts: web search plus free no-login AI.',keys:'Only your saved API keys (plus Puter if you allow it).',web:'No AI at all: only answers found online and on this page.'};
const MODE=()=>{const v=ls('kh:mode');return MODES[v]?v:(MODES[DEFMODE]?DEFMODE:'auto')};
const WEB=()=>ls('kh:web')!=='0',PAGE=()=>ls('kh:page')!=='0',PUT=()=>ls('kh:puter')==='1';
const THINK=()=>{const v=parseInt(ls('kh:think'));return v>=2&&v<=10?v:5};
const LV={l:{g:1,v:0,d:'1 AI, no fact-check (least usage)'},m:{g:2,v:1,d:'2 AIs vote + 1 fact-check'},h:{g:3,v:2,d:'3 AIs vote + 2 fact-checks (best answers)'}};
const USE=()=>{const v=ls('kh:use');return LV[v]?v:'m'};
const LVL=['l','m','h'];

/* ---------- prompt ---------- */
const P=(t,deep,av,notes)=>`You are an expert at the daily trivia game Krillion. The player types ONE answer. An answer scores 0 unless it is on the game's answer sheet, which is built from dictionaries, Wikipedia-style pages and encyclopedias. Tiers: Plankton 10 (first thing anyone thinks of), Too Clever 15 (the famous "obscure" pick that many people also think of), Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100. Rarity is how unfamiliar a name is in everyday reading and writing. We want Rare, Deep Cut or One in a Krillion: real, well documented things with their own encyclopedia entry that most people have never heard of. Never invent anything.
Prompt: "${t}"${notes?'\nEVIDENCE (from the web and from the page the player is on; it may be unrelated; only use an item from it if it satisfies EVERY constraint; items listed under RARE, DEEP CUT or ONE IN A KRILLION are known to be accepted; COMMON items must never be output):\n'+notes:''}
Think silently. Your whole output is ONLY the COMMON line and the candidate lines, nothing else:
1. List every constraint in the prompt (category, letter, number, year, region, "other than..."). Every answer must satisfy ALL of them.
2. First output line: "COMMON:" then the 12 answers players will type first. They are worthless, never output them or close variants of them.
3. Split the category into 6 sub-groups (era, country, language, genre, size, medium, spin-off, technical or regional names, minor members, historical or discontinued items...). Mark which sub-groups the common answers do NOT touch.
4. Take your candidates ONLY from the least-covered sub-groups: about 2 from each of 4 sub-groups = 8 candidates. Go to the third and fourth thing an expert would think of, not the first. Each must be real, well documented and backed by one specific fact.${deep?' DEEPER MODE: go even more niche, every candidate must have R of 9 or more.':''}${av?' Do NOT use any of these (already shown): '+av+'.':''}
5. Write each answer in the shortest standard form a player would type: plain name, no parentheses, no quotes, no explanation.
Rarity scale (be strict): R10 = almost nobody has heard of it. R8 = well under 1 in 50 people would think of it. R6 = fewer than 1 in 15. R4 and below = common.
Output one candidate per line, exactly: Answer | R | C | proof (max 6 words)
C = honest 1-10 chance it is 100% correct for the prompt; 9-10 only if certain. Leave out anything with C below 7 or R below 7.
No intro, no numbering, nothing else.`;
const parse=x=>{const c=[],com=new Set();String(x||'').split('\n').forEach(l=>{l=clean(l);if(!l)return;if(/^common\s*:/i.test(l)){l.replace(/^common\s*:/i,'').split(/[;,]/).forEach(s=>{const k=nk(s);if(k)com.add(k)});return}const p=(l.indexOf('|')>=0?l.split('|'):l.split(/\s+[\u2013\u2014-]\s+|\t/)).map(s=>s.trim());if(p.length<3||!p[0])return;const num=v=>{const m=String(v).match(/\d+(?:\.\d+)?/);return m?parseFloat(m[0]):NaN};const R=num(p[1]),Cf=num(p[2]);if(!(R>=5&&R<=10)||!(Cf>=1&&Cf<=10))return;c.push({a:p[0],R,C:Cf,why:p.slice(3).join(' | '),n:1,k:nk(p[0]),v:''})});return{c:c.filter(z=>z.k&&!com.has(z.k)),com}};
const fill=a=>{try{navigator.clipboard.writeText(a)}catch(e){}const i=[...document.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea')].find(i=>!d.contains(i)&&!i.hasAttribute('data-kh-prompt')&&i.offsetParent);if(i){const p=i.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(i,a);i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}};
const tier=R=>R>=9?'1 in a Krillion?':R>=7?'Deep Cut?':R>=5?'Rare?':R>=3?'Schooler?':'Plankton?';
const WN={ONE:'One in a Krillion',DEEP:'Deep Cut',RARE:'Rare'};
const WB={ONE:120,DEEP:60,RARE:28},WR={ONE:3,DEEP:2,RARE:1};
const score=e=>{if(e.w)return WB[e.w]+(e.n>1?2:0);const c=e.C/10;return c*c*Math.pow(e.R,1.6)+(e.n>1?1.5:0)+(e.v==='y'?2:0)-(e.v==='u'?1.5:0)-12*(e.rc||0)-(e.wl?8:0)};
const ranked=()=>{let l=[...pool.values()].filter(e=>e.v!=='n');const nc=l.filter(e=>!(e.rc>0));if(nc.length>=3)l=nc;const good=l.filter(e=>e.w||(e.C>=7&&e.R>=6));if(good.length>=3)l=good;return l.sort((a,b)=>score(b)-score(a)).slice(0,8)};
const flash=(row,fn)=>{row.onclick=()=>{fn();row.style.background=C;setTimeout(()=>row.style.background='rgba(255,255,255,.06)',600)}};
const render=()=>{const l=ranked();if(!l.length)return;out.innerHTML='';l.forEach((e,i)=>{const row=document.createElement('div');row.className='row';if(i===0){const tg=document.createElement('div');tg.style.cssText='font-size:11px;letter-spacing:.08em;color:'+C;tg.textContent=e.w==='ONE'?'BEST PICK · FOUND ONLINE':'BEST PICK';row.append(tg)}const b=document.createElement('b');b.style.fontSize=i===0?'20px':'16px';b.textContent=e.a;row.append(b);const c=document.createElement('span');c.className='chip'+(e.w?' web':'');c.textContent=e.w?'🌐 '+WN[e.w]:tier(e.R)+(e.v==='y'?' ✓':e.v==='u'?' ?':'')+(e.n>1?' ×'+e.n:'')+(e.wl?' · Wikipedia guess':'');row.append(c);const s=document.createElement('div');s.className='sub';s.textContent=e.w?'listed on '+(e.src||'an answer site'):(e.why?e.why+' · ':'')+'sure '+Math.round(e.C)+'/10';row.append(s);flash(row,()=>fill(e.a));out.append(row);if(seen.indexOf(e.a)<0)seen.push(e.a)});$('#kh-d').style.display='block'};
const renderPage=()=>{const p=$('#kh-p');p.innerHTML='';if(!PG)return;const bits=[];if(PG.hints.length)bits.push('Hints: '+PG.hints.join(' · '));if(bits.length){const h=document.createElement('div');h.className='sub';h.style.margin='4px 0';h.textContent='📄 '+bits.join(' ');p.append(h)}if(PG.list.length){const h=document.createElement('div');h.className='sec';h.textContent='📄 ON THIS PAGE (RELATED TO THE PROMPT)';p.append(h);PG.list.slice(0,12).forEach(s=>{const c=document.createElement('span');c.className='pg';c.textContent=s;c.onclick=()=>fill(s);p.append(c)})}};
let _skipx=0;
const merge=r=>{r.com.forEach(k=>{commons.add(k);commons.add(sg(k))});r.c.forEach(z=>{if(commonHas(z.k)||skip.has(z.k))return;const e=pool.get(z.k);if(e){e.R=(e.R*e.n+z.R)/(e.n+1);e.C=(e.C*e.n+z.C)/(e.n+1);e.n++;if(!e.why)e.why=z.why}else pool.set(z.k,z)});[...pool.keys()].forEach(k=>{const e=pool.get(k);if(!e.w&&commonHas(k))pool.delete(k)})};
/* answers found on the web: Plankton/Schooler/Too Clever become "common" (never suggested), Rare/Deep Cut/One in a Krillion become answers */
const mergeWeb=w=>{const s=w&&w.sheet;if(!s)return;['SCH','PLK','TC'].forEach(k=>s[k].forEach(a=>{const kk=nk(a);if(kk){commons.add(kk);commons.add(sg(kk))}}));
[['ONE',10,10],['DEEP',9,10],['RARE',7,30]].forEach(([k,R,mx])=>s[k].slice(0,mx).forEach(a=>{const kk=nk(a);if(!kk||skip.has(kk))return;const e=pool.get(kk);if(e){if(!e.w||WR[k]>WR[e.w])e.w=k;e.R=Math.max(e.R,R);e.C=Math.max(e.C,9);e.v='y';e.src=e.src||w.srcs[0]}else pool.set(kk,{a,R,C:9,why:'',n:1,k:kk,v:'y',w:k,src:w.srcs[w.srcs.length-1]})}));
[...pool.keys()].forEach(kk=>{const e=pool.get(kk);if(!e.w&&commonHas(kk))pool.delete(kk)})};
const notesText=()=>{const o=[];if(W.sheet){const s=W.sheet,f=(k,n)=>s[k].slice(0,n).join(', ');if(s.ONE.length||s.DEEP.length||s.RARE.length)o.push('Accepted answers seen online. ONE IN A KRILLION: '+f('ONE',5)+' | DEEP CUT: '+f('DEEP',10)+' | RARE: '+f('RARE',20));const cm=[].concat(s.PLK,s.SCH,s.TC).slice(0,25).join(', ');if(cm)o.push('COMMON (never output): '+cm)}
if(W.wiki.length)o.push('Wikipedia: '+W.wiki.slice(0,3).map(x=>x.title+' - '+x.ex.slice(0,140)).join(' || '));
if(PG){if(PG.hints.length)o.push('Hints shown on the game page: '+PG.hints.join(' | '));if(PG.notes.length)o.push('Related page text: '+PG.notes.slice(0,4).map(s=>s.slice(0,110)).join(' | '));if(PG.list.length)o.push('List on this page: '+PG.list.slice(0,25).join(', '))}
return o.join('\n').slice(0,2400)};

/* ---------- web search for this prompt ---------- */
const webRun=async(t,v)=>{const mine=W={sheet:null,wiki:[],srcs:[]};ws('🌐 Searching answer sites…');
const addSheet=(res,src)=>{if(!res||v!==ver||mine!==W)return;if(!mine.sheet)mine.sheet={ONE:[],DEEP:[],RARE:[],SCH:[],PLK:[],TC:[]};for(const k in res)for(const a of res[k])if(!mine.sheet[k].some(x=>nk(x)===nk(a)))mine.sheet[k].push(a);if(mine.srcs.indexOf(src)<0)mine.srcs.push(src);mergeWeb(mine);render();ws('🌐 Found on '+mine.srcs.join(', ')+' · '+(mine.sheet.ONE.length+mine.sheet.DEEP.length+mine.sheet.RARE.length)+' rare answers')};
const doUrl=async u=>{const h=await getPage(u);if(!h||v!==ver)return;addSheet(parseSheet(toLines(h),t),host(u))};
const base='https://www.thewordfinder.com/misc-solvers/krillion-answers/';
const jobs=[doUrl(base+etDate(0)+'/'),doUrl(base),doUrl('https://beebom.com/puzzle/krillion-answers-today/'),doUrl(base+etDate(1)+'/')];
jobs.push((async()=>{const q='krillion "'+pn(t)+'" one in a krillion answer';let r=await ddg(q);if(!r.length)r=await bing(q);const pick=r.filter(x=>/krillion/i.test(x.u+' '+x.t)&&!/krillion\.io|youtube|reddit|tiktok|facebook|instagram/i.test(x.u)).slice(0,4);await Promise.all(pick.map(x=>doUrl(x.u)))})());
jobs.push(wiki(t).then(w=>{if(v===ver&&mine===W)mine.wiki=w}).catch(()=>0));
await Promise.race([Promise.allSettled(jobs),wait(13000)]);
if(v===ver&&mine===W&&!mine.sheet)ws('🌐 No answer site lists this prompt yet'+(mine.wiki.length?' · Wikipedia notes found':''));
return mine};

/* ---------- AI providers: every call returns {t:text} or {e:kind,m:message,w:cooldown ms,key:true if the whole key/provider is bad} ---------- */
const K={groq:A(KEYS.groq),gemini:A(KEYS.gemini),cerebras:A(KEYS.cerebras),openrouter:A(KEYS.openrouter)};
const strip=t=>String(t||'').replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
const bad=(s,m,ra)=>{m=String(m||'');const sh=m.slice(0,60).replace(/\s+/g,' ');const rm=m.match(/retry in ([\d.]+)\s*s/i);const rs=parseFloat(ra)||(rm?parseFloat(rm[1]):0);
if(s===429){const day=/per\s*day|daily|PerDay|\bRPD\b|\bTPD\b/i.test(m)&&!/per\s*minute|PerMinute|\bRPM\b|\bTPM\b/i.test(m);return{e:'rate',m:day?'daily limit hit':'rate limited',w:day?18e5:Math.min(12e4,Math.max(8e3,(rs||10)*1e3+2e3)),ra:day?99:(rs||4)}}
if(s===401||(s===400&&/api key|api_key/i.test(m)))return{e:'auth',m:'key rejected '+s,w:18e5,key:true};
if(s===402)return{e:'credits',m:'no credits',w:18e5,key:true};
if(s===403||s===404||(s===400&&/model/i.test(m)))return{e:'model',m:'model unavailable ('+s+')',w:432e5};
return{e:'http',m:'error '+s+' '+sh,w:3e4}};
const net=()=>({e:'net',m:'network blocked/offline',w:3e4});
const oai=(u,key,m,x,eff)=>async(p,o)=>{try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(Object.assign({model:m,messages:[{role:'user',content:p}],temperature:o.temp,max_tokens:eff?o.max+o.think*200:o.max},x||{},eff?{reasoning_effort:o.think<=7?'low':'medium'}:{}))});if(!r.ok){let s='';try{s=(await r.json()).error.message}catch(e){}return bad(r.status,s,r.headers.get('retry-after'))}const j=await r.json();const t=strip(j.choices[0].message.content);return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
const grq=(k,m,x,eff)=>oai('https://api.groq.com/openai/v1/chat/completions',k,m,x,eff);
const cer=(k,m)=>oai('https://api.cerebras.ai/v1/chat/completions',k,m);
const orr=(k,m)=>oai('https://openrouter.ai/api/v1/chat/completions',k,m);
const gem=(k,m)=>async(p,o)=>{try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent?key='+encodeURIComponent(k),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:p}]}],generationConfig:Object.assign({temperature:o.temp,maxOutputTokens:o.max+(/2\.5/.test(m)?o.think*200+300:1500)},/2\.5/.test(m)?{thinkingConfig:{thinkingBudget:Math.round(o.think*200)}}:{thinkingConfig:{thinkingLevel:'low'}})})});if(!r.ok){let s='';try{s=(await r.json()).error.message}catch(e){}return bad(r.status,s,'')}const j=await r.json();const t=strip(j.candidates[0].content.parts.map(x=>x.text||'').join(''));return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
/* Pollinations: no key and no login. It may rate limit or start asking for a key; then it is benched and web answers still show. */
const pol=model=>async(p,o)=>{try{let r=await fetch('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'user',content:p}],temperature:o.temp,max_tokens:o.max,private:true})});
if(r.ok){const j=await r.json();const t=strip(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content);if(t)return{t}}
else if(r.status===401||r.status===402||r.status===403)return{e:'auth',m:'Pollinations wants a key now',w:216e5,key:true};
else if(r.status===429)return bad(429,'',r.headers.get('retry-after'));
else if(r.status===400||r.status===404)return bad(r.status,'model',''); 
const u='https://text.pollinations.ai/'+encodeURIComponent(p)+'?model='+model+'&seed='+Date.now();if(u.length>7500)return{e:'empty',m:'empty reply',w:12e4};r=await fetch(u);if(!r.ok)return bad(r.status,'','');const t=strip(await r.text());return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
/* Puter: needs a Puter login, one call at a time, only as a last resort, and a 12h pause after any failure so the credits popup stops coming back */
const puterLoad=()=>new Promise(res=>{if(window.puter)return res(true);const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s)});
let pl=Promise.resolve();
const puterRun=model=>p=>{const x=pl.then(async()=>{if(!PUT())return{e:'off'};if((CDG().puter||0)>Date.now())return{e:'skip'};if(!await puterLoad())return{e:'net',m:'Puter blocked',w:6e5};try{const u=await Promise.race([window.puter.auth.getMonthlyUsage(),wait(4000).then(()=>null)]).catch(()=>null);const rem=u&&u.allowanceInfo&&u.allowanceInfo.remaining;if(typeof rem==='number'&&rem<=0)return{e:'credits',m:'Puter out of credits',w:432e5,key:true};const r=await Promise.race([model?window.puter.ai.chat(p,{model}):window.puter.ai.chat(p),wait(8000).then(()=>{throw 'timeout'})]);let c=r&&r.message?r.message.content:r;if(Array.isArray(c))c=c.map(z=>z.text||'').join('');c=strip(c);return c?{t:c}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return{e:'credits',m:'Puter out of credits',w:432e5,key:true}}});pl=x.catch(()=>0);return x};
const CDG=()=>{try{return JSON.parse(ls('kh:cd')||'{}')}catch(e){return{}}};
const CDS=c=>ls('kh:cd',JSON.stringify(c));
const E=(k,fam,name,m,run,t)=>({id:k+':'+m,k,fam,name,run,t:t||22000});
const exp=(fam,lab,keys,m,n,f)=>keys.map((key,i)=>E(fam+i,fam,lab+(keys.length>1?' '+(i+1):'')+' · '+n,m,f(key,m)));
const POL=['openai','openai-fast','mistral'].map(m=>E('poll','poll','Pollinations · '+m,m,pol(m),16000));
/* best first; slots of the same model sit side by side so extra keys take over when one is rate limited */
const PROV=[].concat(
exp('groq','Groq',K.groq,'llama-3.3-70b-versatile','Llama 70B',grq),
exp('cer','Cerebras',K.cerebras,'gpt-oss-120b','GPT-OSS 120B',(k,m)=>oai('https://api.cerebras.ai/v1/chat/completions',k,m,null,true)),
exp('gem','Gemini',K.gemini,'gemini-3.8-flash','3.8 Flash',gem),
exp('gem','Gemini',K.gemini,'gemini-2.5-flash','2.5 Flash',gem),
exp('groq','Groq',K.groq,'openai/gpt-oss-120b','GPT-OSS 120B',(k,m)=>grq(k,m,null,true)),
exp('or','OpenRouter',K.openrouter,'openai/gpt-oss-120b:free','GPT-OSS 120B',orr),
exp('gem','Gemini',K.gemini,'gemini-3.5-flash-lite','3.5 Flash-Lite',gem),
exp('gem','Gemini',K.gemini,'gemini-2.5-flash-lite','Flash-Lite',gem),
exp('groq','Groq',K.groq,'qwen/qwen3.8-27b','Qwen 27B',grq),
exp('or','OpenRouter',K.openrouter,'meta-llama/llama-3.3-70b-instruct:free','Llama 70B',orr),
POL,
exp('groq','Groq',K.groq,'openai/gpt-oss-20b','GPT-OSS 20B',(k,m)=>grq(k,m,null,true)),
exp('or','OpenRouter',K.openrouter,'openrouter/free','Free router',orr),
exp('cer','Cerebras',K.cerebras,'llama3.1-8b','Llama 8B',cer),
exp('groq','Groq',K.groq,'llama-3.1-8b-instant','Llama 8B',grq),
[E('puter','puter','Puter AI','default',puterRun(),9000),E('puter','puter','Puter · Claude','claude',puterRun('claude-sonnet-4'),9000)]);
const clearCD=()=>{const c=CDG();CDS(c.puter?{puter:c.puter}:{})};
/* which AIs may run depends on the Source switch: No login = Pollinations only, Keys = keyed AIs only, Web only = none */
const order=()=>{const m=MODE();if(m==='web')return[];const base=PROV.filter(p=>m==='free'?p.fam==='poll':m==='keys'?p.fam!=='poll'&&(p.fam!=='puter'||PUT()):(p.fam!=='puter'||PUT()));const c=CDG(),n=Date.now();let l=base.filter(p=>!((c[p.id]||0)>n||(c[p.k]||0)>n));if(!l.length&&base.length){clearCD();l=base.slice()}return l};

/* ---------- settings ---------- */
const paintM=()=>{const m=MODE();d.querySelectorAll('[data-md]').forEach(b=>b.classList.toggle('on',b.dataset.md===m));$('#kh-mdd').textContent=MODES[m];$('#kh-md').textContent='· '+({auto:'auto',free:'no login',keys:'keys',web:'web only'})[m]};
d.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{ls('kh:mode',b.dataset.md);paintM();if(cur)ask(cur,false,0,true)});paintM();
const paintU=()=>{const u=USE();d.querySelectorAll('[data-u]').forEach(b=>b.classList.toggle('on',b.dataset.u===u));$('#kh-ud').textContent=LV[u].d};
d.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{ls('kh:use',b.dataset.u);paintU();if(cur)ask(cur,false,0,true)});paintU();
$('#kh-th').value=THINK();$('#kh-tv').textContent=THINK();$('#kh-th').oninput=e=>{ls('kh:think',e.target.value);$('#kh-tv').textContent=e.target.value};
[['#kh-web',WEB,'kh:web'],['#kh-pg',PAGE,'kh:page'],['#kh-pu',PUT,'kh:puter']].forEach(([s,f,k])=>{$(s).checked=f();$(s).onchange=e=>ls(k,e.target.checked?'1':'0')});

/* ---------- asking ---------- */
const VP=(t,l)=>'Krillion trivia prompt: "'+t+'"\nYou are a strict fact-checker. For each candidate answer decide if it is a real, correct answer that satisfies EVERY condition of the prompt. Also judge if the answer is COMMON (more than 1 in 30 players would type it) or RARE. Reply with exactly one line per candidate: "Answer | YES | RARE | reason" or "Answer | NO | COMMON | reason" etc, where the 2nd field is YES, NO or UNSURE and the 3rd is RARE or COMMON (reason max 8 words). YES only if you are certain it is correct. No other text.\n'+l.map(e=>e.a).join('\n');
const vote=(l,x)=>{let any=false;String(x).split('\n').forEach(s=>{const p=clean(s).split('|');if(p.length<2)return;const e=l.find(z=>z.k===nk(p[0]));if(!e)return;const w=p[1].trim().toUpperCase();e.vy=e.vy||0;e.vn=e.vn||0;e.rc=e.rc||0;if(/COMMON/i.test(p[2]||''))e.rc++;if(w.startsWith('YES'))e.vy++;else if(w.startsWith('NO'))e.vn++;any=true;e.v=e.vn>e.vy?'n':e.vy>e.vn?'y':'u'});return any};
const run=async(pv,p,o)=>{o.think=THINK();const tm=pv.fam==='puter'?pv.t:pv.fam==='poll'?Math.max(14000,(THINK()+7)*1000):(THINK()+7)*1000;let x;for(let a=0;a<2;a++){calls++;x=await Promise.race([pv.run(p,o),wait(tm).then(()=>({e:'time',m:'too slow',w:45e3}))])||{e:'net',m:'no reply',w:3e4};if(x.t||pv.fam==='puter')return x;const soft=(x.e==='rate'&&x.ra<=4)||x.e==='net'||x.e==='empty'||(x.e==='http'&&/error 5\d\d/.test(x.m));if(!soft||a)return x;await wait(x.e==='rate'?Math.max(x.ra,3)*1000+300:1200)}return x};
const cget=(t,u)=>{for(const x of LVL.slice(LVL.indexOf(u))){let c=null;try{c=JSON.parse(ls('kh6'+x+':'+t)||'null')}catch(e){}if(c&&c.ts&&Date.now()-c.ts<216e5&&c.c&&c.c.length>=(c.c.some(e=>e.w)?1:3))return c.c}return null};
const ask=async(t,deep,rt,fresh)=>{const v=++ver,u=USE(),md=MODE(),cfg=md==='free'?{g:1,v:Math.min(1,LV[u].v)}:LV[u];fl=0;$('#kh-d').textContent='Dig deeper (rarer)';const prev=deep?[...pool.values()]:[];
PG=PAGE()?pageCtx(t):null;renderPage();
if(!deep&&!fresh){const c=cget(t,u);if(c){pool=new Map(c.map(e=>[e.k,e]));commons=new Set();W={sheet:null,wiki:[],srcs:[]};render();ws('');return stat('saved answers (↻ refreshes) · tap an answer to copy + fill')}}
$('#kh-d').style.display='none';pool=new Map();commons=new Set();skip=new Set(deep?seen.map(nk):[]);
let wp=null;if(deep){mergeWeb(W)}else if(WEB()){W={sheet:null,wiki:[],srcs:[]};wp=webRun(t,v)}else{W={sheet:null,wiki:[],srcs:[]};ws('🌐 Web search is off (⚙)')}
if(wp&&md!=='web')await Promise.race([wp,wait(3500)]);if(v!==ver)return;
const q=order().slice(),used=[],errs=[],fams=new Set(),pr=P(t,deep,deep?seen.join('; '):'',notesText());let got=0;
const take=()=>{const i=q.findIndex(p=>!fams.has(p.fam));const pv=q.splice(i<0?0:i,1)[0];fams.add(pv.fam);return pv};
const fail=(pv,x)=>{fams.delete(pv.fam);if(x.e==='skip'||x.e==='off')return;const c=CDG();c[x.key?pv.k:pv.id]=Date.now()+(x.w||18e4);CDS(c);errs.push(pv.name+': '+x.m);if(x.key)for(let i=q.length-1;i>=0;i--)if(q[i].k===pv.k)q.splice(i,1)};
const errTxt=()=>errs.length?' · skipped '+errs.slice(-3).join(', '):'';
if(md!=='web'){say((deep?'Digging deeper · ':'')+(md==='free'?'Asking a free no-login AI…':'Asking '+cfg.g+' AI'+(cfg.g>1?'s':'')+'…'));
const worker=async(_,wi)=>{while(q.length&&v===ver){const pv=take();stat('Trying '+pv.name+'…');const x=await run(pv,pr,{temp:.6+.1*(wi||0),max:1800});if(v!==ver)return;if(!x.t){fail(pv,x);continue}const r=parse(x.t);if(r.c.length>=1){got++;used.push(pv);merge(r);render();stat('via '+used.map(p=>p.name).join(' + ')+(cfg.v?' · checking…':''));return}fail(pv,{e:'bad',m:'unreadable answer',w:12e4})}};
await Promise.all(Array.from({length:cfg.g},(_,i)=>worker(_,i)))}
if(v!==ver)return;
if(wp)await Promise.race([wp,wait(9000)]);if(v!==ver)return;
if(W.sheet)mergeWeb(W);
const hasWeb=[...pool.values()].some(e=>e.w);
if(hasWeb)render();
if(!got&&!hasWeb){
if(prev.length){pool=new Map(prev.map(e=>[e.k,e]));render();return stat('No rarer answers found, showing the earlier ones')}
if(!rt&&md!=='web'&&q.length+used.length>0){stat('Retrying…');clearCD();await wait(2500);if(v!==ver)return;return ask(t,deep,1,fresh)}
stat('Asking Wikipedia for lesser-known list entries…');let wl=[];try{wl=await wikiList(t)}catch(e){}if(v!==ver)return;
if(wl.length){wl.forEach(a=>{const k=nk(a);pool.set(k,{a,R:6,C:5,why:'short Wikipedia article',n:1,k,v:'',wl:1})});render();return stat('No AI or answer site responded · these are unchecked Wikipedia guesses (check they fit)'+errTxt())}
say(md==='web'?'No answer site lists this prompt yet. Switch Source to Auto or No login (⚙).':'Nothing found right now.'+(errs.length?' '+errs.slice(-4).join(' · '):' Turn on Web search or add keys.'));fl=1;const b=$('#kh-d');b.textContent='Try again';b.style.display='block';return}
const vn=[];
if(cfg.v&&got){const l=ranked().filter(e=>!e.w).slice(0,8);const vs=async()=>{while(q.length&&v===ver){const pv=take();stat('Fact-checking with '+pv.name+'…');const x=await run(pv,VP(t,l),{temp:0,max:600});if(v!==ver)return;if(x.t&&vote(l,x.t)){vn.push(pv.name);return}fail(pv,x.t?{e:'bad',m:'unreadable check',w:12e4}:x)}};await Promise.all(Array.from({length:cfg.v},vs));if(v!==ver)return}
render();
if(!deep&&got&&ranked().length<2&&q.length){stat('Too few good answers · digging deeper…');return ask(t,true)}
stat((used.length?'via '+used.map(p=>p.name).join(' + ')+(vn.length?' · checked by '+vn.join(' + '):'')+' · ':md==='web'?'web only · ':'')+calls+' call'+(calls>1?'s':'')+' so far'+errTxt()+' · tap an answer to copy + fill');
if(!deep&&pool.size){ls('kh6'+u+':'+t,JSON.stringify({ts:Date.now(),c:[...pool.values()]}))}};
const tick=()=>{const t=find();if(!t||t===cur){pend='';return}if(t!==pend){pend=t;return}pend='';cur=t;seen.length=0;pool=new Map();$('#kh-q').textContent=t;ask(t)};
const iv=setInterval(tick,600);tick();
window.__kh={stop:()=>{clearInterval(iv);ver++;d.remove();css.remove();delete window.__kh}};
$('#kh-x').onclick=window.__kh.stop;
$('#kh-r').onclick=()=>{if(cur){pageCache.clear();ask(cur,false,0,true)}};
$('#kh-d').onclick=()=>{if(!cur)return;if(fl){clearCD();ask(cur,false,0,true)}else ask(cur,true)};
if(window.__KH_TEST)window.__KH_TEST.fns={toLines,parseSheet,pageCtx,kw,sim,pn,parse,nk,etDate,notesText,mergeWeb,ranked,TH,TL,order,MODE};
})()
