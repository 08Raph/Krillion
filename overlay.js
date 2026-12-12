(()=>{
if(window.__kh){window.__kh.stop();return}
const KEYS=/*KEYS*/{};
const C='#ff7d8e',d=document.createElement('div');
d.style.cssText='position:fixed;right:12px;top:80px;width:min(300px,90vw);max-height:55vh;overflow:auto;z-index:2147483647;background:#0c2f3c;color:#e3f1f3;font:15px/1.4 system-ui,sans-serif;padding:12px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid '+C+';text-align:left;-webkit-user-select:none;user-select:none';
d.innerHTML='<div id="kh-h" style="display:flex;justify-content:space-between;align-items:center;font-weight:700;touch-action:none;cursor:move">Krillion Helper<span><button id="kh-m" style="background:none;border:0;color:#e3f1f3;font-size:20px;padding:0 8px">–</button><button id="kh-x" style="background:none;border:0;color:#e3f1f3;font-size:20px">✕</button></span></div><div id="kh-b"><div id="kh-q" style="opacity:.7;font-size:13px;margin:4px 0 8px">Looking for the prompt…</div><div id="kh-o"></div><button id="kh-d" style="display:none;width:100%;margin:2px 0 4px;padding:9px;border:1.5px solid #ff7d8e;border-radius:999px;background:transparent;color:#ff7d8e;font:600 14px system-ui">Dig deeper (rarer)</button><div id="kh-s" style="opacity:.55;font-size:11px;margin-top:6px">Watching for new prompts · tap an answer to copy + fill</div><div style=\"margin-top:8px;font-size:11px;opacity:.9\">Usage <span id=\"kh-u\"><button data-u=\"l\">Low</button><button data-u=\"m\">Medium</button><button data-u=\"h\">High</button></span><div id=\"kh-ud\" style=\"opacity:.7;margin-top:3px\"></div></div><div style=\"margin-top:6px;font-size:11px;opacity:.9\">Think up to <b id=\"kh-tv\"></b>s <input type=\"range\" id=\"kh-th\" min=\"2\" max=\"10\" step=\"1\" style=\"vertical-align:middle;width:110px\"></div><label style=\"display:block;font-size:11px;opacity:.7;margin-top:6px\"><input type=\"checkbox\" id=\"kh-pu\" style=\"vertical-align:middle\"> Allow Puter as a last resort (can show a credits popup)</label></div>';
document.body.appendChild(d);
const $=s=>d.querySelector(s),out=$('#kh-o'),say=m=>out.textContent=m;
$('#kh-m').onclick=()=>{const b=$('#kh-b');b.style.display=b.style.display?'':'none'};
let sx,sy,ox,oy;$('#kh-h').addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;sx=e.clientX;sy=e.clientY;const r=d.getBoundingClientRect();ox=r.left;oy=r.top;const mv=ev=>{d.style.left=ox+ev.clientX-sx+'px';d.style.top=oy+ev.clientY-sy+'px';d.style.right='auto'},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
const UI=/^(depth|prompt\s*\d*|air|quit|hard|easy|medium|type one answer|rarer answers|join us|go pro|daily games|krillion|share|next|submit|skip)\b/i;
const own=e=>{let s='';for(const n of e.childNodes)if(n.nodeType===3)s+=n.textContent;return s.replace(/\s+/g,' ').trim()};
const find=()=>{const g=getSelection(),sel=String(g).trim();if(sel&&!d.contains(g.anchorNode))return sel;let best='',bs=-1;for(const e of document.body.querySelectorAll('*')){if(d.contains(e))continue;const t=own(e);if(t.length<6||t.length>160||(UI.test(t)&&t.length<45))continue;const r=e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;let s=parseFloat(cs.fontSize)||0;if(/^(name|list|what|which|give|guess|think of|something|anything)\b/i.test(t))s+=30;if(/\?$/.test(t))s+=10;if(!t.includes(' '))s-=20;if(s>bs){bs=s;best=t}}return best};
/* ---------- prompt ---------- */
const P=(t,deep,av)=>`You are a world-class trivia expert playing Krillion. You type ONE answer to a prompt and score by how FEW other players typed the same answer. Wrong answers score 0. We ONLY want niche answers: the obvious ones are worth nothing.
Prompt: "${t}"
Work through this silently, then output only the final lines:
1. List every constraint in the prompt (category, letter, number, year, region, "other than..."). Every answer must satisfy ALL of them.
2. First output line: "COMMON:" then the 25 answers players will type first (anything you think of in 5 seconds counts as common). They are worthless, never output them or close variants of them.
3. Split the category into 8-10 sub-groups (era, country, language, genre, size, medium, spin-off, technical or regional names, minor members, historical or discontinued items...). Mark which sub-groups the 25 common answers do NOT touch.
4. Take your candidates ONLY from the least-covered sub-groups: about 3 from each of 5 sub-groups = 15 candidates. Go to the third and fourth thing an expert would think of, not the first. Each must be real, well documented and backed by one specific fact. Never invent anything.${deep?' DEEPER MODE: go even more niche, every candidate must have R of 9 or more.':''}${av?' Do NOT use any of these (already shown): '+av+'.':''}
5. Write each answer in the shortest standard form a player would type: plain name, no parentheses, no quotes, no explanation.
Rarity scale (be strict): R10 = fewer than 1 in 200 players would type it. R8 = fewer than 1 in 50. R6 = fewer than 1 in 15. R4 and below = common.
Output one candidate per line, exactly: Answer | R | C | proof (max 10 words, a concrete fact)
C = honest 1-10 chance it is 100% correct for the prompt; 9-10 only if certain. Leave out anything with C below 7 or R below 7.
No intro, no numbering, nothing else.`;
const nk=s=>String(s).toLowerCase().replace(/^(the|a|an)\s+/,'').replace(/[^a-z0-9]+/g,'');
const clean=l=>l.trim().replace(/^[\d.\-*•\s]+(?=\S)/,'').replace(/\*+/g,'');
const parse=x=>{const c=[],com=new Set();String(x||'').split('\n').forEach(l=>{l=clean(l);if(!l)return;if(/^common\s*:/i.test(l)){l.replace(/^common\s*:/i,'').split(/[;,]/).forEach(s=>{const k=nk(s);if(k)com.add(k)});return}const p=(l.indexOf('|')>=0?l.split('|'):l.split(/\s+[\u2013\u2014-]\s+|\t/)).map(s=>s.trim());if(p.length<3||!p[0])return;const num=v=>{const m=String(v).match(/\d+(?:\.\d+)?/);return m?parseFloat(m[0]):NaN};const R=num(p[1]),Cf=num(p[2]);if(!(R>=5&&R<=10)||!(Cf>=1&&Cf<=10))return;c.push({a:p[0],R,C:Cf,why:p.slice(3).join(' | '),n:1,k:nk(p[0]),v:''})});return{c:c.filter(z=>z.k&&!com.has(z.k)),com}};
const fill=a=>{try{navigator.clipboard.writeText(a)}catch(e){}const i=[...document.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea')].find(i=>!d.contains(i)&&i.offsetParent);if(i){const p=i.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(i,a);i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}};
const seen=[];
let pool=new Map(),commons=new Set(),upd='';
const tier=R=>R>=9?'1 in a Krillion':R>=7?'Deep Cut':R>=5?'Rare':R>=3?'Schooler':'Plankton';
const score=e=>{const c=e.C/10;return c*c*Math.pow(e.R,1.6)+(e.n>1?1.5:0)+(e.v==='y'?2:0)-(e.v==='u'?1.5:0)-12*(e.rc||0)};
const ranked=()=>{let l=[...pool.values()].filter(e=>e.v!=='n');const nc=l.filter(e=>!(e.rc>0));if(nc.length>=3)l=nc;const good=l.filter(e=>e.C>=7&&e.R>=6);if(good.length>=3)l=good;return l.sort((a,b)=>score(b)-score(a)).slice(0,8)};
const stat=m=>$('#kh-s').textContent=m;
const render=()=>{const l=ranked();if(!l.length)return;out.innerHTML='';l.forEach((e,i)=>{const row=document.createElement('div');row.style.cssText='margin:0 0 6px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.06);cursor:pointer';if(i===0){const tg=document.createElement('div');tg.style.cssText='font-size:11px;letter-spacing:.08em;color:'+C;tg.textContent='BEST PICK';row.append(tg)}const b=document.createElement('b');b.style.fontSize=i===0?'20px':'16px';b.textContent=e.a;row.append(b);const c=document.createElement('span');c.style.cssText='margin-left:8px;font-size:10px;padding:2px 7px;border-radius:99px;border:1px solid '+C+';color:'+C+';vertical-align:middle;white-space:nowrap';c.textContent=tier(e.R)+(e.v==='y'?' ✓':e.v==='u'?' ?':'')+(e.n>1?' ×'+e.n:'');row.append(c);const s=document.createElement('div');s.style.cssText='opacity:.7;font-size:12px';s.textContent=(e.why?e.why+' · ':'')+'sure '+Math.round(e.C)+'/10';row.append(s);row.onclick=()=>{fill(e.a);row.style.background=C;setTimeout(()=>row.style.background='rgba(255,255,255,.06)',600)};out.append(row);if(seen.indexOf(e.a)<0)seen.push(e.a)});$('#kh-d').style.display='block'};
const sg=k=>k.replace(/s$/,'');
let skip=new Set();const merge=r=>{r.com.forEach(k=>{commons.add(k);commons.add(sg(k))});const isC=k=>commons.has(k)||commons.has(sg(k));r.c.forEach(z=>{if(isC(z.k)||skip.has(z.k))return;const e=pool.get(z.k);if(e){e.R=(e.R*e.n+z.R)/(e.n+1);e.C=(e.C*e.n+z.C)/(e.n+1);e.n++;if(!e.why)e.why=z.why}else pool.set(z.k,z)});[...pool.keys()].forEach(k=>{if(isC(k))pool.delete(k)})};
/* ---------- AI providers: every call returns {t:text} or {e:kind,m:message,w:cooldown ms,key:true if the whole key/provider is bad} ---------- */
const THINK=()=>{try{const v=parseInt(localStorage.getItem('kh:think'));return v>=2&&v<=10?v:10}catch(e){return 10}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const A=x=>Array.isArray(x)?x.filter(Boolean):(x?[x]:[]);
const K={groq:A(KEYS.groq),gemini:A(KEYS.gemini),cerebras:A(KEYS.cerebras),openrouter:A(KEYS.openrouter)};
const HAS=K.groq.length+K.gemini.length+K.cerebras.length+K.openrouter.length>0;
const strip=t=>String(t||'').replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
const bad=(s,m,ra)=>{m=String(m||'');const sh=m.slice(0,60).replace(/\s+/g,' ');const rm=m.match(/retry in ([\d.]+)\s*s/i);const rs=parseFloat(ra)||(rm?parseFloat(rm[1]):0);
if(s===429){const day=/per\s*day|daily|PerDay|\bRPD\b|\bTPD\b/i.test(m)&&!/per\s*minute|PerMinute|\bRPM\b|\bTPM\b/i.test(m);return{e:'rate',m:day?'daily limit hit':'rate limited',w:day?18e5:Math.min(12e4,Math.max(8e3,(rs||10)*1e3+2e3)),ra:day?99:(rs||4)}}
if(s===401||(s===400&&/api key|api_key/i.test(m)))return{e:'auth',m:'key rejected '+s,w:18e5,key:true};
if(s===402)return{e:'credits',m:'no credits',w:18e5,key:true};
if(s===403||s===404||(s===400&&/model/i.test(m)))return{e:'model',m:'model unavailable ('+s+')',w:432e5};
return{e:'http',m:'error '+s+' '+sh,w:3e4}};
const net=e=>({e:'net',m:'network blocked/offline',w:3e4});
const oai=(u,key,m,x,eff)=>async(p,o)=>{try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(Object.assign({model:m,messages:[{role:'user',content:p}],temperature:o.temp,max_tokens:eff?o.max+o.think*200:o.max},x||{},eff?{reasoning_effort:o.think<=4?'low':'medium'}:{}))});if(!r.ok){let s='';try{s=(await r.json()).error.message}catch(e){}return bad(r.status,s,r.headers.get('retry-after'))}const j=await r.json();const t=strip(j.choices[0].message.content);return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
const grq=(k,m,x,eff)=>oai('https://api.groq.com/openai/v1/chat/completions',k,m,x,eff);
const cer=(k,m)=>oai('https://api.cerebras.ai/v1/chat/completions',k,m);
const orr=(k,m)=>oai('https://openrouter.ai/api/v1/chat/completions',k,m);
const gem=(k,m)=>async(p,o)=>{try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent?key='+encodeURIComponent(k),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:p}]}],generationConfig:Object.assign({temperature:o.temp,maxOutputTokens:o.max+(/2\.5/.test(m)?o.think*350+300:3500)},/2\.5/.test(m)?{thinkingConfig:{thinkingBudget:Math.round(o.think*350)}}:{})})});if(!r.ok){let s='';try{s=(await r.json()).error.message}catch(e){}return bad(r.status,s,'')}const j=await r.json();const t=strip(j.candidates[0].content.parts.map(x=>x.text||'').join(''));return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
const poll=async p=>{try{const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(p)+'?model=openai&seed='+Date.now());if(!r.ok)return bad(r.status,'','');const t=strip(await r.text());return t?{t}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return net(e)}};
/* Puter: one call at a time, only as a last resort, and a 12h pause after any failure so the credits popup stops coming back */
const PUT=()=>{try{const v=localStorage.getItem('kh:puter');return v===null?!HAS:v==='1'}catch(e){return !HAS}};
const puterLoad=()=>new Promise(res=>{if(window.puter)return res(true);const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s)});
let pl=Promise.resolve();
const puterRun=model=>p=>{const x=pl.then(async()=>{if(!PUT())return{e:'off'};if((CDG().puter||0)>Date.now())return{e:'skip'};if(!await puterLoad())return{e:'net',m:'Puter blocked',w:6e5};try{const u=await Promise.race([window.puter.auth.getMonthlyUsage(),wait(4000).then(()=>null)]).catch(()=>null);const rem=u&&u.allowanceInfo&&u.allowanceInfo.remaining;if(typeof rem==='number'&&rem<=0)return{e:'credits',m:'Puter out of credits',w:432e5,key:true};const r=await Promise.race([model?window.puter.ai.chat(p,{model}):window.puter.ai.chat(p),wait(8000).then(()=>{throw 'timeout'})]);let c=r&&r.message?r.message.content:r;if(Array.isArray(c))c=c.map(z=>z.text||'').join('');c=strip(c);return c?{t:c}:{e:'empty',m:'empty reply',w:12e4}}catch(e){return{e:'credits',m:'Puter out of credits',w:432e5,key:true}}});pl=x.catch(()=>0);return x};
const CDG=()=>{try{return JSON.parse(localStorage.getItem('kh:cd')||'{}')}catch(e){return{}}};
const CDS=c=>{try{localStorage.setItem('kh:cd',JSON.stringify(c))}catch(e){}};
const E=(k,fam,name,m,run,t)=>({id:k+':'+m,k,fam,name,run,t:t||22000});
const exp=(fam,lab,keys,m,n,f)=>keys.map((key,i)=>E(fam+i,fam,lab+(keys.length>1?' '+(i+1):'')+' · '+n,m,f(key,m)));
/* best first; slots of the same model sit side by side so extra keys take over when one is rate limited */
const PROV=[].concat(
exp('gem','Gemini',K.gemini,'gemini-3.8-flash','3.8 Flash',gem),
exp('gem','Gemini',K.gemini,'gemini-2.5-flash','2.5 Flash',gem),
exp('groq','Groq',K.groq,'llama-3.3-70b-versatile','Llama 70B',grq),
exp('cer','Cerebras',K.cerebras,'gpt-oss-120b','GPT-OSS 120B',(k,m)=>oai('https://api.cerebras.ai/v1/chat/completions',k,m,null,true)),
exp('groq','Groq',K.groq,'openai/gpt-oss-120b','GPT-OSS 120B',(k,m)=>grq(k,m,null,true)),
exp('or','OpenRouter',K.openrouter,'openai/gpt-oss-120b:free','GPT-OSS 120B',orr),
exp('gem','Gemini',K.gemini,'gemini-3.5-flash-lite','3.5 Flash-Lite',gem),
exp('gem','Gemini',K.gemini,'gemini-2.5-flash-lite','Flash-Lite',gem),
exp('groq','Groq',K.groq,'qwen/qwen3.8-27b','Qwen 27B',grq),
exp('or','OpenRouter',K.openrouter,'meta-llama/llama-3.3-70b-instruct:free','Llama 70B',orr),
[E('poll','poll','Pollinations','openai',poll,15000)],
exp('groq','Groq',K.groq,'openai/gpt-oss-20b','GPT-OSS 20B',(k,m)=>grq(k,m,null,true)),
exp('or','OpenRouter',K.openrouter,'openrouter/free','Free router',orr),
exp('cer','Cerebras',K.cerebras,'llama3.1-8b','Llama 8B',cer),
exp('groq','Groq',K.groq,'llama-3.1-8b-instant','Llama 8B',grq),
[E('puter','puter','Puter AI','default',puterRun(),9000),E('puter','puter','Puter · Claude','claude',puterRun('claude-sonnet-4'),9000)]);
/* an entry is skipped while it (or its whole key) is cooling down after a failure */

const clearCD=()=>{const c=CDG();CDS(c.puter?{puter:c.puter}:{})};
const order=()=>{const c=CDG(),n=Date.now();let l=PROV.filter(p=>!((c[p.id]||0)>n||(c[p.k]||0)>n));if(!l.length&&PROV.length){clearCD();l=PROV.slice()}return l};

let ver=0,cur='',calls=0,fl=0,pend='';
const LV={l:{g:1,v:0,d:'1 AI, no fact-check (least usage)'},m:{g:2,v:1,d:'2 AIs vote + 1 fact-check'},h:{g:3,v:2,d:'3 AIs vote + 2 fact-checks (best answers)'}};
const USE=()=>{try{const v=localStorage.getItem('kh:use');return LV[v]?v:'m'}catch(e){return'm'}};
const paintU=()=>{const u=USE();d.querySelectorAll('#kh-u button').forEach(b=>{const on=b.dataset.u===u;b.style.cssText='margin:0 3px 0 6px;padding:3px 9px;border-radius:99px;font:600 11px system-ui;border:1px solid '+C+';background:'+(on?C:'transparent')+';color:'+(on?'#06202b':C)});$('#kh-ud').textContent=LV[u].d};
d.querySelectorAll('#kh-u button').forEach(b=>b.onclick=()=>{try{localStorage.setItem('kh:use',b.dataset.u)}catch(e){}paintU();if(cur)ask(cur)});paintU();
$('#kh-th').value=THINK();$('#kh-tv').textContent=THINK();$('#kh-th').oninput=e=>{try{localStorage.setItem('kh:think',e.target.value)}catch(x){}$('#kh-tv').textContent=e.target.value};
$('#kh-pu').checked=PUT();$('#kh-pu').onchange=e=>{try{localStorage.setItem('kh:puter',e.target.checked?'1':'0')}catch(x){}};
const VP=(t,l)=>'Krillion trivia prompt: "'+t+'"\nYou are a strict fact-checker. For each candidate answer decide if it is a real, correct answer that satisfies EVERY condition of the prompt. Also judge if the answer is COMMON (more than 1 in 30 players would type it) or RARE. Reply with exactly one line per candidate: "Answer | YES | RARE | reason" or "Answer | NO | COMMON | reason" etc, where the 2nd field is YES, NO or UNSURE and the 3rd is RARE or COMMON (reason max 8 words). YES only if you are certain it is correct. No other text.\n'+l.map(e=>e.a).join('\n');
const vote=(l,x)=>{let any=false;String(x).split('\n').forEach(s=>{const p=clean(s).split('|');if(p.length<2)return;const e=l.find(z=>z.k===nk(p[0]));if(!e)return;const w=p[1].trim().toUpperCase();e.vy=e.vy||0;e.vn=e.vn||0;e.rc=e.rc||0;if(/COMMON/i.test(p[2]||''))e.rc++;if(w.startsWith('YES'))e.vy++;else if(w.startsWith('NO'))e.vn++;any=true;e.v=e.vn>e.vy?'n':e.vy>e.vn?'y':'u'});return any};
const run=async(pv,p,o)=>{o.think=THINK();const tm=pv.fam==='puter'?pv.t:(THINK()+14)*1000;let x;for(let a=0;a<2;a++){calls++;x=await Promise.race([pv.run(p,o),wait(tm).then(()=>({e:'time',m:'too slow',w:45e3}))])||{e:'net',m:'no reply',w:3e4};if(x.t||pv.fam==='puter')return x;const soft=(x.e==='rate'&&x.ra<=10)||x.e==='net'||x.e==='empty'||(x.e==='http'&&/error 5\d\d/.test(x.m));if(!soft||a)return x;await wait(x.e==='rate'?Math.max(x.ra,3)*1000+300:1200)}return x};
const LVL=['l','m','h'];
const ask=async(t,deep,rt)=>{const v=++ver,u=USE(),cfg=LV[u];fl=0;$('#kh-d').textContent='Dig deeper (rarer)';const prev=deep?[...pool.values()]:[];
if(!deep){for(const x of LVL.slice(LVL.indexOf(u))){let c=null;try{c=JSON.parse(localStorage.getItem('kh5'+x+':'+t)||'null')}catch(e){}if(c&&c.length>=3){pool=new Map(c.map(e=>[e.k,e]));commons=new Set();render();return stat('saved answers · tap an answer to copy + fill')}}}
$('#kh-d').style.display='none';pool=new Map();commons=new Set();
skip=new Set(deep?seen.map(nk):[]);
const q=order().slice(),used=[],errs=[],fams=new Set(),pr=P(t,deep,deep?seen.join('; '):'');let got=0;
const take=()=>{const i=q.findIndex(p=>!fams.has(p.fam));const pv=q.splice(i<0?0:i,1)[0];fams.add(pv.fam);return pv};
const fail=(pv,x)=>{fams.delete(pv.fam);if(x.e==='skip'||x.e==='off')return;const c=CDG();c[x.key?pv.k:pv.id]=Date.now()+(x.w||18e4);CDS(c);errs.push(pv.name+': '+x.m);if(x.key)for(let i=q.length-1;i>=0;i--)if(q[i].k===pv.k)q.splice(i,1)};
const errTxt=()=>errs.length?' · skipped '+errs.slice(-3).join(', '):'';
say((deep?'Digging deeper · ':'')+'Asking '+cfg.g+' AI'+(cfg.g>1?'s':'')+'…');
const worker=async(_,wi)=>{while(q.length&&v===ver){const pv=take();stat('Trying '+pv.name+'…');const x=await run(pv,pr,{temp:.6+.1*(wi||0),max:1800});if(v!==ver)return;if(!x.t){fail(pv,x);continue}const r=parse(x.t);if(r.c.length>=1){got++;used.push(pv);merge(r);render();stat('via '+used.map(p=>p.name).join(' + ')+(cfg.v?' · checking…':''));return}fail(pv,{e:'bad',m:'unreadable answer',w:12e4})}};
await Promise.all(Array.from({length:cfg.g},(_,i)=>worker(_,i)));if(v!==ver)return;
if(!got){if(prev.length){pool=new Map(prev.map(e=>[e.k,e]));render();return stat('No rarer answers found, showing the earlier ones')}if(!rt){stat('Retrying…');clearCD();await wait(2500);if(v!==ver)return;return ask(t,deep,1)}say('No AI answered right now.'+(errs.length?' '+errs.slice(-4).join(' · '):' Add keys on the site or turn on Puter.'));fl=1;const b=$('#kh-d');b.textContent='Try again';b.style.display='block';return}
const vn=[];
if(cfg.v){const l=ranked().slice(0,8);const vs=async()=>{while(q.length&&v===ver){const pv=take();stat('Fact-checking with '+pv.name+'…');const x=await run(pv,VP(t,l),{temp:0,max:600});if(v!==ver)return;if(x.t&&vote(l,x.t)){vn.push(pv.name);return}fail(pv,x.t?{e:'bad',m:'unreadable check',w:12e4}:x)}};await Promise.all(Array.from({length:cfg.v},vs));if(v!==ver)return;render()}
if(!deep&&ranked().length<3&&q.length){stat('Too few good answers · digging deeper…');return ask(t,true)}
stat('via '+used.map(p=>p.name).join(' + ')+(vn.length?' · checked by '+vn.join(' + '):'')+' · '+calls+' call'+(calls>1?'s':'')+' so far'+errTxt()+' · tap an answer to copy + fill');
if(!deep){try{localStorage.setItem('kh5'+u+':'+t,JSON.stringify([...pool.values()]))}catch(e){}}};
const tick=()=>{const t=find();if(!t||t===cur){pend='';return}if(t!==pend){pend=t;return}pend='';cur=t;seen.length=0;pool=new Map();$('#kh-q').textContent=t;ask(t)};
const iv=setInterval(tick,600);tick();
window.__kh={stop:()=>{clearInterval(iv);ver++;d.remove();delete window.__kh}};
$('#kh-x').onclick=window.__kh.stop;
$('#kh-d').onclick=()=>{if(!cur)return;if(fl){clearCD();ask(cur)}else ask(cur,true)};
})()
