(()=>{
const old=document.getElementById('kh-ov');if(old){old.remove();return}
let t=String(getSelection()).trim();
if(!t){const c=[...document.querySelectorAll('h1,h2,h3,p,[class*=prompt],[class*=question]')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter(x=>x.length>8&&x.length<300&&!/one in a krillion|cookie|sign in|log in/i.test(x));t=c.sort((a,b)=>b.length-a.length)[0]||''}
const P=`You are an expert at the trivia game Krillion. Prompt: "${t}"\nScoring: every CORRECT answer gets a tier by how many real players gave it: Plankton 10 (most common), Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100 (correct, and almost nobody else answers it). Answers so obscure the game can't verify them, or wrong answers, score nothing, so the best pick is something real and recognizable that most people simply wouldn't think of. Give 6 answers, best pick first, one per line exactly as "Answer - short reason (likely tier)". Every answer must be 100% correct for the prompt; drop anything you are not sure about. No intro, no numbering, nothing else.`;
const d=document.createElement('div');d.id='kh-ov';
d.style.cssText='position:fixed;right:12px;bottom:12px;width:min(340px,92vw);max-height:60vh;overflow:auto;z-index:2147483647;background:#0c2f3c;color:#e3f1f3;font:15px/1.45 system-ui,sans-serif;padding:14px;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid #ff7d8e;text-align:left';
d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;font-weight:700">Krillion Helper<button id="kh-x" style="background:none;border:0;color:#e3f1f3;font-size:20px;cursor:pointer">✕</button></div><div id="kh-q" style="opacity:.7;font-size:13px;margin:4px 0 10px"></div><div id="kh-out">Finding rare answers…</div>';
document.body.appendChild(d);
const out=d.querySelector('#kh-out'),say=m=>out.textContent=m;
d.querySelector('#kh-q').textContent=t||'No prompt found. Highlight it and tap the bookmark again.';
d.querySelector('#kh-x').onclick=()=>d.remove();
if(!t){say('');return}
const key='kh:'+t;let cache=null;try{cache=localStorage.getItem(key)}catch(e){}
const ok=x=>x&&x.split('\n').filter(l=>l.includes(' - ')).length>=3;
const show=x=>{try{localStorage.setItem(key,x)}catch(e){}out.innerHTML='';let first=true;x.split('\n').map(l=>l.trim().replace(/^[\d.\-*•\s]+(?=\S)/,'')).filter(l=>l&&!/pollinations|ad by|sponsor/i.test(l)).forEach(l=>{const row=document.createElement('div');row.style.margin='0 0 8px';const i=l.indexOf(' - ');const b=document.createElement('b');b.style.fontSize=first?'22px':'16px';if(first){b.style.color='#ff7d8e';const tag=document.createElement('div');tag.style.cssText='font-size:11px;letter-spacing:.08em;opacity:.8';tag.textContent='BEST PICK';row.append(tag);first=false}b.textContent=i>0?l.slice(0,i):l;row.append(b);if(i>0){const s=document.createElement('div');s.style.cssText='opacity:.7;font-size:13px';s.textContent=l.slice(i+3);row.append(s)}out.append(row)})};
if(ok(cache))return show(cache);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const poll=async()=>{for(let n=0;n<3;n++){try{const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(P)+'?model='+(n<2?'openai':'openai-fast')+'&seed='+Date.now());if(r.status===429){say('Busy, retrying in 15 s…');await wait(15000);continue}const x=(await r.text()).trim();if(r.ok&&ok(x))return x}catch(e){}await wait(2000)}return null};
const puter=()=>new Promise(res=>{const go=()=>window.puter.ai.chat(P).then(r=>{let c=r&&r.message?r.message.content:r;if(Array.isArray(c))c=c.map(x=>x.text||'').join('');res(String(c))}).catch(()=>res(null));if(window.puter)return go();const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.onload=go;s.onerror=()=>res(null);document.head.appendChild(s);setTimeout(()=>res(null),12000)});
const fb=()=>{out.innerHTML='';const p=document.createElement('div');p.textContent='This page blocked both free AIs.';out.append(p);[['Ask Claude','https://claude.ai/new?q='],['Ask ChatGPT','https://chatgpt.com/?q=']].forEach(([l,u])=>{const a=document.createElement('a');a.textContent=l;a.href=u+encodeURIComponent(P);a.target='_blank';a.style.cssText='display:inline-block;margin:8px 8px 0 0;padding:8px 14px;border-radius:999px;background:#ff7d8e;color:#fff;text-decoration:none;font-weight:600';out.append(a)})};
(async()=>{let x=await poll();if(!ok(x)){say('Trying backup AI…');x=await puter()}ok(x)?show(x):fb()})();
})()
