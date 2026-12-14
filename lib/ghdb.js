/* LernApp – Speicher im privaten GitHub-Repository timmarius123/lernApp-daten (ersetzt die frühere Artifact-Datenbank).
   Dateien dort: progress.json (Fortschritt aller Blöcke), overrides.json (Fristverlängerungen, pflegt Claude), reports/<id>.json (Meldungen), diag/<zeit>.json (nur bei echten Hängern).
   Der Zugangsschlüssel (fine-grained Token, nur Contents R/W auf lernApp-daten) liegt nur im Browser (localStorage). Doku: docs/README.md */
(function(){
const OWNER='timmarius123',REPO='lernApp-daten',API=`https://api.github.com/repos/${OWNER}/${REPO}/contents/`,TK='lernapp-gh-token';
const token=()=>{try{return localStorage.getItem(TK)||''}catch(e){return ''}};
const b64e=s=>{const b=new TextEncoder().encode(s);let r='';for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)};
const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob((s||'').replace(/\s/g,'')),c=>c.charCodeAt(0)));
const H=()=>({'Authorization':'Bearer '+token(),'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'});
const sha={};let lastErr='';
async function getJSON(path){const r=await fetch(API+path+'?t='+Date.now(),{headers:H(),cache:'no-store'});
 if(r.status===404){sha[path]=null;return null}if(!r.ok){lastErr='GET '+r.status;throw new Error(lastErr)}
 const j=await r.json();sha[path]=j.sha;const t=b64d(j.content);return t?JSON.parse(t):null}
async function putJSON(path,obj,msg,keep){const body={message:msg||('LernApp: '+path),content:b64e(JSON.stringify(obj))};if(sha[path])body.sha=sha[path];
 const r=await fetch(API+path,{method:'PUT',keepalive:!!keep,headers:Object.assign({'Content-Type':'application/json'},H()),body:JSON.stringify(body)});
 if(r.status===409||r.status===422)return 'conflict';if(!r.ok){lastErr='PUT '+r.status;throw new Error(lastErr)}
 const j=await r.json();sha[path]=j.content&&j.content.sha;lastErr='';return 'ok'}
/* Fortschritt: eine Datei, Schreiben gebündelt (1,2 s), bei Konflikt zusammenführen (neueres _t gewinnt) */
let getProg=()=>({}),timer=null,waiters=[],busy=Promise.resolve();
async function flush(keep){const local=getProg();let r=await putJSON('progress.json',local,'Fortschritt',keep);
 if(r==='conflict'){const remote=await getJSON('progress.json')||{};for(const k in remote){const a=local[k];if(!a||(remote[k]._t||0)>(a._t||0))local[k]=remote[k]}
  r=await putJSON('progress.json',local,'Fortschritt',keep);if(r!=='ok')throw new Error('Konflikt')}}
function queue(){return new Promise((ok,no)=>{waiters.push([ok,no]);clearTimeout(timer);timer=setTimeout(run,1200)})}
function run(keep){timer=null;const w=waiters;waiters=[];busy=busy.catch(()=>{}).then(()=>flush(keep)).then(()=>w.forEach(x=>x[0]()),e=>w.forEach(x=>x[1](e)));return busy}
const db={doc:p=>({set:d=>{if(p.startsWith('progress/'))return queue();if(p.startsWith('reports/'))return putJSON(p+'.json',d,'Meldung '+p.slice(8));if(p.startsWith('diag/'))return putJSON(p+'.json',d,'Diagnose');return Promise.resolve()}})};
window.GH={OWNER,REPO,token,db,
 setToken:t=>{try{t?localStorage.setItem(TK,t.trim()):localStorage.removeItem(TK)}catch(e){}},
 bind:f=>{getProg=f},
 err:()=>lastErr,
 flushNow:()=>{if(timer){clearTimeout(timer);return run(true)}return busy},
 async load(){const [p,o]=await Promise.all([getJSON('progress.json'),getJSON('overrides.json')]);return {progress:p||{},overrides:o||{}}}};
})();
