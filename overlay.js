(()=>{
if(window.__kh){window.__kh.stop();return}
const KEYS=/*KEYS*/{};
const C='#ff7d8e',d=document.createElement('div');
d.style.cssText='position:fixed;right:12px;top:80px;width:min(300px,90vw);max-height:55vh;overflow:auto;z-index:2147483647;background:#0c2f3c;color:#e3f1f3;font:15px/1.4 system-ui,sans-serif;padding:12px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid '+C+';text-align:left;-webkit-user-select:none;user-select:none';
d.innerHTML='<div id="kh-h" style="display:flex;justify-content:space-between;align-items:center;font-weight:700;touch-action:none;cursor:move">Krillion Helper<span><button id="kh-m" style="background:none;border:0;color:#e3f1f3;font-size:20px;padding:0 8px">–</button><button id="kh-x" style="background:none;border:0;color:#e3f1f3;font-size:20px">✕</button></span></div><div id="kh-b"><div id="kh-q" style="opacity:.7;font-size:13px;margin:4px 0 8px">Looking for the prompt…</div><div id="kh-o"></div><button id="kh-d" style="display:none;width:100%;margin:2px 0 4px;padding:9px;border:1.5px solid #ff7d8e;border-radius:999px;background:transparent;color:#ff7d8e;font:600 14px system-ui">Dig deeper (rarer)</button><div id="kh-s" style="opacity:.55;font-size:11px;margin-top:6px">Watching for new prompts · tap an answer to copy + fill</div></div>';
document.body.appendChild(d);
const $=s=>d.querySelector(s),out=$('#kh-o'),say=m=>out.textContent=m;
$('#kh-m').onclick=()=>{const b=$('#kh-b');b.style.display=b.style.display?'':'none'};
let sx,sy,ox,oy;$('#kh-h').addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;sx=e.clientX;sy=e.clientY;const r=d.getBoundingClientRect();ox=r.left;oy=r.top;const mv=ev=>{d.style.left=ox+ev.clientX-sx+'px';d.style.top=oy+ev.clientY-sy+'px';d.style.right='auto'},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
const UI=/^(depth|prompt\s*\d*|air|quit|hard|easy|medium|type one answer|rarer answers|join us|go pro|daily games|krillion|share|next|submit|skip)\b/i;
const own=e=>{let s='';for(const n of e.childNodes)if(n.nodeType===3)s+=n.textContent;return s.replace(/\s+/g,' ').trim()};
const find=()=>{const g=getSelection(),sel=String(g).trim();if(sel&&!d.contains(g.anchorNode))return sel;let best='',bs=-1;for(const e of document.body.querySelectorAll('*')){if(d.contains(e))continue;const t=own(e);if(t.length<6||t.length>160||(UI.test(t)&&t.length<45))continue;const r=e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;let s=parseFloat(cs.fontSize)||0;if(/^(name|list|what|which|give|guess|think of|something|anything)\b/i.test(t))s+=30;if(/\?$/.test(t))s+=10;if(!t.includes(' '))s-=20;if(s>bs){bs=s;best=t}}return best};
/* Prompt: niche by default; "Dig deeper" goes even more obscure and skips answers already shown */
const P=(t,deep,av)=>`You are an expert at the trivia game Krillion. Prompt: "${t}"
Scoring: every CORRECT answer gets a tier by how many real players gave it: Plankton 10 (obvious, most common), Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100 (correct, and almost nobody else answers it). Wrong or unverifiable answers score 0.
Most players type the famous, top-of-mind answers, so those are worth the least: never give them. Every answer must be a Deep Cut or One in a Krillion candidate: real, verifiable long-tail answers (lesser-known members of the category, second- or third-tier examples, older, regional or niche ones that a well-informed fan would still recognise).${deep?' Dig even deeper than a normal run: choose the most obscure entries you are still 100% sure are correct.':''}${av?' Do NOT repeat any of these: '+av+'.':''}
Give 8 answers. First = the rarest one you are completely certain is correct, then the rest roughly from rarest to most common. One per line exactly as "Answer - short reason (tier name)", for example "Name - why it fits (Deep Cut)". If you are not sure an answer is correct, replace it. No intro, no numbering, nothing else.`;
const ok=x=>x&&x.split('\n').filter(l=>l.includes(' - ')).length>=3;
const fill=a=>{try{navigator.clipboard.writeText(a)}catch(e){}const i=[...document.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea')].find(i=>!d.contains(i)&&i.offsetParent);if(i){const p=i.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(i,a);i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}};
const seen=[];
const show=(x,via)=>{out.innerHTML='';let first=true;x.split('\n').map(l=>l.trim().replace(/^[\d.\-*•\s]+(?=\S)/,'')).filter(l=>l&&!/pollinations|ad by|sponsor/i.test(l)).forEach(l=>{const i=l.indexOf(' - '),a=i>0?l.slice(0,i):l;let r=i>0?l.slice(i+3):'',tier='';const m=r.match(/\(([^()]+)\)\s*\.?$/);if(m){tier=m[1];r=r.slice(0,m.index).trim()}const row=document.createElement('div');row.style.cssText='margin:0 0 6px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.06);cursor:pointer';if(first){const tag=document.createElement('div');tag.style.cssText='font-size:11px;letter-spacing:.08em;color:'+C;tag.textContent='BEST PICK';row.append(tag)}const b=document.createElement('b');b.style.fontSize=first?'20px':'16px';b.textContent=a;row.append(b);if(tier){const c=document.createElement('span');c.style.cssText='margin-left:8px;font-size:10px;padding:2px 7px;border-radius:99px;border:1px solid '+C+';color:'+C+';vertical-align:middle;white-space:nowrap';c.textContent=tier;row.append(c)}if(r){const s=document.createElement('div');s.style.cssText='opacity:.7;font-size:12px';s.textContent=r;row.append(s)}if(seen.indexOf(a)<0)seen.push(a);row.onclick=()=>{fill(a);row.style.background=C;setTimeout(()=>row.style.background='rgba(255,255,255,.06)',600)};out.append(row);first=false});$('#kh-d').style.display='block';if(via)$('#kh-s').textContent='via '+via+' · tap an answer to copy + fill'};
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
const ask=async(t,deep)=>{const v=++ver,k='kh3:'+t;if(!deep){let x=null;try{x=localStorage.getItem(k)}catch(e){}if(ok(x))return show(x,'saved answers')}$('#kh-d').style.display='none';const av=deep?seen.join('; '):'',pr=P(t,deep,av),st=ST();st.bad=st.bad||{};
for(const pv of order(st)){if(v!==ver)return;say((deep?'Digging deeper · ':'')+'Trying '+pv.name+'…');const x=await TO(pv.run(pr),pv.t);if(v!==ver)return;if(ok(x)){st.good=pv.id;delete st.bad[pv.id];SV(st);if(!deep){try{localStorage.setItem(k,x)}catch(e){}}return show(x,pv.name)}st.bad[pv.id]=Date.now();SV(st);await wait(400)}
say('No AI answered right now. Tap Dig deeper to retry, or highlight the prompt.');$('#kh-d').style.display='block'};
const tick=()=>{const t=find();if(t&&t!==cur){cur=t;seen.length=0;$('#kh-q').textContent=t;ask(t)}};
const iv=setInterval(tick,700);tick();
window.__kh={stop:()=>{clearInterval(iv);ver++;d.remove();delete window.__kh}};
$('#kh-x').onclick=window.__kh.stop;
$('#kh-d').onclick=()=>{if(cur)ask(cur,true)};
})()
