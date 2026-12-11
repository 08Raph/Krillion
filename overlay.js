(()=>{
if(window.__kh){window.__kh.stop();return}
const KEYS=/*KEYS*/{};
const C='#ff7d8e',d=document.createElement('div');
d.style.cssText='position:fixed;right:12px;top:80px;width:min(300px,90vw);max-height:55vh;overflow:auto;z-index:2147483647;background:#0c2f3c;color:#e3f1f3;font:15px/1.4 system-ui,sans-serif;padding:12px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid '+C+';text-align:left;-webkit-user-select:none;user-select:none';
d.innerHTML='<div id="kh-h" style="display:flex;justify-content:space-between;align-items:center;font-weight:700;touch-action:none;cursor:move">Krillion Helper<span><button id="kh-m" style="background:none;border:0;color:#e3f1f3;font-size:20px;padding:0 8px">–</button><button id="kh-x" style="background:none;border:0;color:#e3f1f3;font-size:20px">✕</button></span></div><div id="kh-b"><div id="kh-q" style="opacity:.7;font-size:13px;margin:4px 0 8px">Looking for the prompt…</div><div id="kh-o"></div><button id="kh-d" style="display:none;width:100%;margin:2px 0 4px;padding:9px;border:1.5px solid #ff7d8e;border-radius:999px;background:transparent;color:#ff7d8e;font:600 14px system-ui">Dig deeper (rarer)</button><div id="kh-s" style="opacity:.55;font-size:11px;margin-top:6px">Watching for new prompts · tap an answer to copy + fill</div><label style="display:block;font-size:11px;opacity:.7;margin-top:6px"><input type="checkbox" id="kh-bo" style="vertical-align:middle"> Boost: 2 AIs vote + fact-check (best answers, more usage)</label></div>';
document.body.appendChild(d);
const $=s=>d.querySelector(s),out=$('#kh-o'),say=m=>out.textContent=m;
$('#kh-m').onclick=()=>{const b=$('#kh-b');b.style.display=b.style.display?'':'none'};
let sx,sy,ox,oy;$('#kh-h').addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;sx=e.clientX;sy=e.clientY;const r=d.getBoundingClientRect();ox=r.left;oy=r.top;const mv=ev=>{d.style.left=ox+ev.clientX-sx+'px';d.style.top=oy+ev.clientY-sy+'px';d.style.right='auto'},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
const UI=/^(depth|prompt\s*\d*|air|quit|hard|easy|medium|type one answer|rarer answers|join us|go pro|daily games|krillion|share|next|submit|skip)\b/i;
const own=e=>{let s='';for(const n of e.childNodes)if(n.nodeType===3)s+=n.textContent;return s.replace(/\s+/g,' ').trim()};
const find=()=>{const g=getSelection(),sel=String(g).trim();if(sel&&!d.contains(g.anchorNode))return sel;let best='',bs=-1;for(const e of document.body.querySelectorAll('*')){if(d.contains(e))continue;const t=own(e);if(t.length<6||t.length>160||(UI.test(t)&&t.length<45))continue;const r=e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;let s=parseFloat(cs.fontSize)||0;if(/^(name|list|what|which|give|guess|think of|something|anything)\b/i.test(t))s+=30;if(/\?$/.test(t))s+=10;if(!t.includes(' '))s-=20;if(s>bs){bs=s;best=t}}return best};
/* ---------- prompt: list the obvious answers first, then score long-tail candidates ---------- */
const P=(t,deep,av)=>`You are an expert at the trivia game Krillion. Prompt: "${t}"
Players score by how FEW other players gave the same CORRECT answer (Plankton 10 = everyone says it, Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100 = almost nobody else). Wrong answers score 0.
Do these steps silently, then output only the result:
1. On the first line write "COMMON:" followed by the 12 most obvious answers that most players will type (separated by semicolons). These are worthless, never use them.
2. Split the prompt's category into sub-groups (eras, regions, genres, types, sizes, media, spin-offs, minor members...) and find the sub-groups the COMMON answers do not cover.
3. Pick 10 candidate answers from those under-covered sub-groups: real, verifiable, long-tail entries a well-informed fan would still recognise.${deep?' DEEPER MODE: every candidate must have R of 8 or more. Go to third-tier, older and niche entries you are still sure are correct.':''}${av?' Do NOT use any of these (already shown): '+av+'.':''}
Output one candidate per line, exactly: Answer | R | C | short reason
R = rarity 1-10 (10 = almost nobody would think of it, 1 = everybody says it). C = your honest confidence 1-10 that it is 100% correct for the prompt (10 only if certain, never pad with guesses).
No intro, no numbering, nothing else.`;
const nk=s=>String(s).toLowerCase().replace(/^(the|a|an)\s+/,'').replace(/[^a-z0-9]+/g,'');
const clean=l=>l.trim().replace(/^[\d.\-*•\s]+(?=\S)/,'').replace(/\*+/g,'');
const parse=x=>{const c=[],com=new Set();String(x||'').split('\n').forEach(l=>{l=clean(l);if(!l)return;if(/^common\s*:/i.test(l)){l.replace(/^common\s*:/i,'').split(/[;,]/).forEach(s=>{const k=nk(s);if(k)com.add(k)});return}const p=l.split('|').map(s=>s.trim());if(p.length<3||!p[0])return;const R=parseFloat(p[1]),Cf=parseFloat(p[2]);if(!(R>=1&&R<=10)||!(Cf>=1&&Cf<=10))return;c.push({a:p[0],R,C:Cf,why:p.slice(3).join(' | '),n:1,k:nk(p[0]),v:''})});return{c:c.filter(z=>z.k&&!com.has(z.k)),com}};
const fill=a=>{try{navigator.clipboard.writeText(a)}catch(e){}const i=[...document.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea')].find(i=>!d.contains(i)&&i.offsetParent);if(i){const p=i.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(i,a);i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}};
const seen=[];
let pool=new Map(),commons=new Set(),upd='';
const tier=R=>R>=9?'1 in a Krillion':R>=7?'Deep Cut':R>=5?'Rare':R>=3?'Schooler':'Plankton';
const score=e=>e.R*.55+e.C*.45+(e.n>1?1.5:0)+(e.v==='y'?1:0)-(e.v==='u'?2:0);
const ranked=()=>{let l=[...pool.values()].filter(e=>e.v!=='n');const good=l.filter(e=>e.C>=6);if(good.length>=4)l=good;return l.sort((a,b)=>score(b)-score(a)).slice(0,8)};
const stat=m=>$('#kh-s').textContent=m;
const render=()=>{const l=ranked();if(!l.length)return;out.innerHTML='';l.forEach((e,i)=>{const row=document.createElement('div');row.style.cssText='margin:0 0 6px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.06);cursor:pointer';if(i===0){const tg=document.createElement('div');tg.style.cssText='font-size:11px;letter-spacing:.08em;color:'+C;tg.textContent='BEST PICK';row.append(tg)}const b=document.createElement('b');b.style.fontSize=i===0?'20px':'16px';b.textContent=e.a;row.append(b);const c=document.createElement('span');c.style.cssText='margin-left:8px;font-size:10px;padding:2px 7px;border-radius:99px;border:1px solid '+C+';color:'+C+';vertical-align:middle;white-space:nowrap';c.textContent=tier(e.R)+(e.v==='y'?' ✓':e.v==='u'?' ?':'')+(e.n>1?' ×'+e.n:'');row.append(c);const s=document.createElement('div');s.style.cssText='opacity:.7;font-size:12px';s.textContent=(e.why?e.why+' · ':'')+'sure '+Math.round(e.C)+'/10';row.append(s);row.onclick=()=>{fill(e.a);row.style.background=C;setTimeout(()=>row.style.background='rgba(255,255,255,.06)',600)};out.append(row);if(seen.indexOf(e.a)<0)seen.push(e.a)});$('#kh-d').style.display='block'};
let skip=new Set();const merge=r=>{const sk=skip;r.com.forEach(k=>commons.add(k));r.c.forEach(z=>{if(commons.has(z.k)||sk.has(z.k))return;const e=pool.get(z.k);if(e){e.R=(e.R*e.n+z.R)/(e.n+1);e.C=(e.C*e.n+z.C)/(e.n+1);e.n++;if(!e.why)e.why=z.why}else pool.set(z.k,z)})};
/* ---------- AI providers ---------- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const TO=(p,ms)=>Promise.race([p,wait(ms).then(()=>null)]);
const puterLoad=()=>new Promise(res=>{if(window.puter)return res(true);const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s)});
const puter=model=>async p=>{if(!await puterLoad())return null;try{const r=await(model?window.puter.ai.chat(p,{model}):window.puter.ai.chat(p));let c=r&&r.message?r.message.content:r;if(Array.isArray(c))c=c.map(x=>x.text||'').join('');return String(c)}catch(e){return null}};
const poll=model=>async p=>{try{const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(p)+'?model='+model+'&seed='+Date.now());return r.ok?(await r.text()).trim():null}catch(e){return null}};
const gemini=async p=>{try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key='+encodeURIComponent(KEYS.gemini),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:p}]}]})});const j=await r.json();return j.candidates[0].content.parts.map(x=>x.text||'').join('')}catch(e){return null}};
const groq=async p=>{try{const r=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+KEYS.groq},body:JSON.stringify({model:'llama-3.3-70b-versatile',messages:[{role:'user',content:p}]})});const j=await r.json();return j.choices[0].message.content}catch(e){return null}};
/* default order: your own free keys first (if added), then no-key options */
const PROV=[];
if(KEYS.gemini)PROV.push({id:'gemini',name:'Gemini',run:gemini,t:20000});
if(KEYS.groq)PROV.push({id:'groq',name:'Groq',run:groq,t:20000});
PROV.push(
{id:'puter',name:'Puter AI',run:puter(),t:25000},
{id:'puter-claude',name:'Puter · Claude',run:puter('claude-sonnet-4'),t:30000},
{id:'puter-gpt',name:'Puter · GPT',run:puter('gpt-4o'),t:30000},
{id:'puter-gem',name:'Puter · Gemini',run:puter('gemini-2.0-flash'),t:30000},
{id:'poll',name:'Pollinations',run:poll('openai'),t:20000},
{id:'poll-fast',name:'Pollinations (fast)',run:poll('openai-fast'),t:20000},
{id:'puter-ds',name:'Puter · DeepSeek',run:puter('deepseek-chat'),t:30000});
/* memory: last provider that worked goes first; ones that failed in the last 10 min go last */
const ST=()=>{try{return JSON.parse(localStorage.getItem('kh:st')||'{}')}catch(e){return{}}};
const SV=s=>{try{localStorage.setItem('kh:st',JSON.stringify(s))}catch(e){}};
const order=st=>{const bad=st.bad||{},now=Date.now(),isBad=p=>bad[p.id]&&now-bad[p.id]<6e5;const good=PROV.find(p=>p.id===st.good&&!isBad(p));return[...(good?[good]:[]),...PROV.filter(p=>p!==good&&!isBad(p)),...PROV.filter(p=>p!==good&&isBad(p))]};

let ver=0,cur='';
const BOOST=()=>{try{return localStorage.getItem('kh:boost')!=='0'}catch(e){return true}};
$('#kh-bo').checked=BOOST();$('#kh-bo').onchange=e=>{try{localStorage.setItem('kh:boost',e.target.checked?'1':'0')}catch(x){}};
const verify=async(t,list,pv)=>{const pr='Krillion trivia prompt: "'+t+'"\nJudge each candidate answer. Reply with exactly one line per candidate: "Answer | YES" or "Answer | NO" or "Answer | UNSURE". YES only if you are certain it is a real, correct answer to the prompt. No other text.\n'+list.map(e=>e.a).join('\n');const x=await TO(pv.run(pr),pv.t);if(!x)return false;let any=false;x.split('\n').forEach(l=>{const p=clean(l).split('|');if(p.length<2)return;const e=list.find(z=>z.k===nk(p[0]));if(!e)return;const w=p[1].trim().toUpperCase();e.v=w.startsWith('YES')?'y':w.startsWith('NO')?'n':'u';any=true});return any};
const ask=async(t,deep)=>{const v=++ver,k='kh4:'+t;
if(!deep){let c=null;try{c=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}if(c&&c.length>=3){pool=new Map(c.map(e=>[e.k,e]));commons=new Set();render();return stat('saved answers · tap an answer to copy + fill')}}
$('#kh-d').style.display='none';if(!deep||!pool.size){pool=new Map();commons=new Set()}else pool=new Map();
skip=new Set(deep?seen.map(nk):[]);const boost=BOOST(),st=ST();st.bad=st.bad||{};const q=order(st).slice(),used=[],pr=P(t,deep,deep?seen.join('; '):'');let got=0;
say((deep?'Digging deeper · ':'')+'Asking '+(boost?'2 AIs':'AI')+'…');
const worker=async()=>{while(q.length&&v===ver){const pv=q.shift();stat('Trying '+pv.name+'…');const r=parse(await TO(pv.run(pr),pv.t));if(v!==ver)return;if(r.c.length>=3){if(!got)st.good=pv.id;got++;used.push(pv);delete st.bad[pv.id];SV(st);merge(r);render();stat('via '+used.map(p=>p.name).join(' + ')+(boost?' · checking…':''));return}st.bad[pv.id]=Date.now();SV(st)}};
await Promise.all(boost?[worker(),worker()]:[worker()]);if(v!==ver)return;
if(!got){say('No AI answered right now. Tap Dig deeper to retry, or highlight the prompt.');$('#kh-d').style.display='block';return}
let vn='';if(boost){const vp=order(st).find(p=>!used.includes(p))||used[0];if(vp){stat('Fact-checking with '+vp.name+'…');const l=ranked().slice(0,6);let okv=await verify(t,l,vp);if(v!==ver)return;if(okv)vn=vp.name;else{st.bad[vp.id]=Date.now();SV(st)}render()}}
stat('via '+used.map(p=>p.name).join(' + ')+(vn?' · fact-checked by '+vn:'')+' · tap an answer to copy + fill');
if(!deep){try{localStorage.setItem(k,JSON.stringify([...pool.values()]))}catch(e){}}};
const tick=()=>{const t=find();if(t&&t!==cur){cur=t;seen.length=0;pool=new Map();$('#kh-q').textContent=t;ask(t)}};
const iv=setInterval(tick,700);tick();
window.__kh={stop:()=>{clearInterval(iv);ver++;d.remove();delete window.__kh}};
$('#kh-x').onclick=window.__kh.stop;
$('#kh-d').onclick=()=>{if(cur)ask(cur,true)};
})()
