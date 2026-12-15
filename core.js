'use strict';
/* ================= utils ================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-5);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};
const today=()=>iso(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const fd=s=>s?s.split('-').reverse().join('.'):'';
const num=v=>{v=parseFloat(String(v??'').replace(',','.').replace(/\s/g,''));return isFinite(v)?v:0};
const r2=n=>Math.round((n+Number.EPSILON)*100)/100;
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const monthOf=s=>(s||'').slice(0,7);
const MONTHS_RU=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const longDate=s=>{if(!s)return '«___» __________ 20__ г.';const [y,m,d]=s.split('-');return `«${d}» ${MONTHS_RU[+m-1]} ${y} г.`};

/* ================= i18n ================= */
let lang=(()=>{try{return localStorage.getItem('st_lang')||'ru'}catch(e){return 'ru'}})();
const L={};
function t(k){ if(lang==='ru'){ if(!(k in L)) (window.__missing=window.__missing||new Set()).add(k); return L[k]??k;} return k; }
const THEMES=[['auto','Auto (system)',['#e6e8e4','#f6f7f4','#f2b705']],['light','Light',['#e6e8e4','#f6f7f4','#f2b705']],['sand','Warm sand',['#ebe6df','#f8f5f0','#9a6433']],['dark','Dark',['#14181b','#1d2327','#f2b705']],['midnight','Midnight blue',['#0f161f','#172130','#6b9bd1']],['forest','Night forest',['#101813','#18241d','#6fb08a']],['steel','Steel blue',['#13171c','#1b2128','#7da4cf']],['plum','Soft plum',['#161320','#201c2e','#b39ad4']],['ember','Ember',['#1a1411','#251d18','#e5894a']],['teal','Deep teal',['#0f1a1b','#172628','#4fbdb9']]];
let theme=(()=>{try{const v=localStorage.getItem('st_theme')||'auto';return v==='sage'?'forest':v}catch(e){return 'auto'}})();
function applyTheme(){const el=document.documentElement;if(theme==='auto')el.removeAttribute('data-theme');else el.setAttribute('data-theme',theme);
  const top=getComputedStyle(el).getPropertyValue('--top').trim()||'#1d2327';const m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',top)}
function setTheme(k){theme=k;try{localStorage.setItem('st_theme',k)}catch(e){}applyTheme()}
function setLang(l){lang=l;try{localStorage.setItem('st_lang',l)}catch(e){} document.documentElement.lang=l;}
const loc=()=>lang==='ru'?'ru-RU':'en-US';
const fm=n=>(+n||0).toLocaleString(loc(),{maximumFractionDigits:0})+' ₽';
const f2=n=>(+n||0).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
const fq=n=>(+n||0).toLocaleString('ru-RU',{maximumFractionDigits:3});
const fn=n=>(+n||0).toLocaleString(loc(),{maximumFractionDigits:2});

/* number to words (rubles) */
const _OM=['','один','два','три','четыре','пять','шесть','семь','восемь','девять'],_OF=['','одна','две','три','четыре','пять','шесть','семь','восемь','девять'];
const _TE=['десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
const _TN=['','','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'];
const _HU=['','сто','двести','триста','четыреста','пятьсот','шестьсот','семьсот','восемьсот','девятьсот'];
function _tri(n,fem){const s=[],h=Math.floor(n/100),d=Math.floor(n/10)%10,o=n%10;if(h)s.push(_HU[h]);if(d===1)s.push(_TE[o]);else{if(d)s.push(_TN[d]);if(o)s.push((fem?_OF:_OM)[o]);}return s.join(' ')}
function _pl(n,f){n=Math.abs(n)%100;const d=n%10;if(n>10&&n<20)return f[2];if(d>1&&d<5)return f[1];if(d===1)return f[0];return f[2]}
function intWords(n,fem){ if(n===0)return 'ноль'; const U=[[null,false],[['тысяча','тысячи','тысяч'],true],[['миллион','миллиона','миллионов'],false],[['миллиард','миллиарда','миллиардов'],false]]; const out=[]; let i=0; while(n>0&&i<4){const tr=n%1000; if(tr){const w=_tri(tr,i===0?fem:U[i][1]); out.unshift(w+(U[i][0]?' '+_pl(tr,U[i][0]):''));} n=Math.floor(n/1000); i++;} return out.join(' ');}
function rubWords(v){ v=r2(Math.abs(v)); const r=Math.floor(v), k=Math.round((v-r)*100); let w=intWords(r,false)+' '+_pl(r,['рубль','рубля','рублей']); w=w[0].toUpperCase()+w.slice(1); return w+' '+String(k).padStart(2,'0')+' '+_pl(k,['копейка','копейки','копеек']); }

/* ================= crypto / accounts ================= */
const _enc=new TextEncoder(),_dec=new TextDecoder();
const b2s=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
const s2b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function deriveKey(pw,salt){const km=await crypto.subtle.importKey('raw',_enc.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},true,['encrypt','decrypt'])}
async function encStr(key,str){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,_enc.encode(str)));return b2s(iv)+'.'+b2s(ct)}
async function decStr(key,s){const [a,b]=s.split('.');return _dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:s2b(a)},key,s2b(b)))}

const accts=()=>{try{return JSON.parse(localStorage.getItem('st_accounts')||'[]')}catch(e){return[]}};
const setAccts=a=>localStorage.setItem('st_accounts',JSON.stringify(a));
let acct=null,KEY=null,DB=null,_saveT=null;

const COLS=['clients','objects','works','acts','invoices','workers','time','pays','expenses','incomes','safety','tasks','photos','price','inventory','permits','ppe','aosr','mats','letters','tpls'];
function emptyDB(owner){const d={v:1,tomb:{},set:{u:0,owner:owner||'',form:'ip',company:'',director:'',inn:'',ogrn:'',addr:'',phone:'',email:'',bank:'',bik:'',rs:'',ks:'',taxRate:6,nextInv:1,warranty:12,penalty:0.1}};COLS.forEach(c=>d[c]=[]);return d}

async function persistNow(){ if(!acct||!DB||!KEY)return; try{localStorage.setItem('st_d_'+acct.id,await encStr(KEY,JSON.stringify(DB)))}catch(e){console.error('save failed',e);toast(t('Could not save: storage full?'))} }
function save(){ clearTimeout(_saveT); _saveT=setTimeout(persistNow,350); }
window.addEventListener('pagehide',()=>{clearTimeout(_saveT);persistNow()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(_saveT);persistNow()}});

async function register(login,name,pw){
  login=login.trim().toLowerCase(); if(!login||pw.length<6) throw new Error('weak');
  const list=accts(); if(list.some(a=>a.login===login)) throw new Error('exists');
  const salt=crypto.getRandomValues(new Uint8Array(16)); const key=await deriveKey(pw,salt);
  const a={id:uid(),login,name:name||login,salt:b2s(salt),check:await encStr(key,'ok')};
  list.push(a); setAccts(list); acct=a; KEY=key; DB=emptyDB(a.name); await persistNow(); await startSession(); return a;
}
async function signIn(login,pw){
  login=login.trim().toLowerCase(); const a=accts().find(x=>x.login===login); if(!a) throw new Error('nouser');
  const key=await deriveKey(pw,s2b(a.salt)); try{ if(await decStr(key,a.check)!=='ok') throw 0 }catch(e){ throw new Error('badpw') }
  acct=a; KEY=key; await loadData(); await startSession(); return a;
}
async function loadData(){ const raw=localStorage.getItem('st_d_'+acct.id); DB=raw?JSON.parse(await decStr(KEY,raw)):emptyDB(acct.name); COLS.forEach(c=>DB[c]=DB[c]||[]); DB.tomb=DB.tomb||{}; DB.set=Object.assign(emptyDB().set,DB.set||{}); }
async function startSession(){ const jwk=await crypto.subtle.exportKey('jwk',KEY); sessionStorage.setItem('st_sess',JSON.stringify({id:acct.id,jwk})); }
async function resume(){ try{ const s=JSON.parse(sessionStorage.getItem('st_sess')||'null'); if(!s) return false; const a=accts().find(x=>x.id===s.id); if(!a) return false; KEY=await crypto.subtle.importKey('jwk',s.jwk,{name:'AES-GCM'},true,['encrypt','decrypt']); acct=a; await loadData(); return true;}catch(e){ sessionStorage.removeItem('st_sess'); acct=KEY=DB=null; return false } }
function signOut(){ clearTimeout(_saveT); persistNow().finally(()=>{sessionStorage.removeItem('st_sess');acct=KEY=DB=null;location.hash='';location.reload()}) }
async function changePassword(oldPw,newPw){
  if(newPw.length<6) throw new Error('weak');
  const okey=await deriveKey(oldPw,s2b(acct.salt)); try{ if(await decStr(okey,acct.check)!=='ok') throw 0 }catch(e){ throw new Error('badpw') }
  const salt=crypto.getRandomValues(new Uint8Array(16)); const nkey=await deriveKey(newPw,salt);
  const keys=await photoKeys(); const ph={}; for(const k of keys){ const v=await idbReq('readonly',s=>s.get(k)); if(v) ph[k]=await decStr(KEY,v); }
  const list=accts(); const a=list.find(x=>x.id===acct.id); a.salt=b2s(salt); a.check=await encStr(nkey,'ok'); setAccts(list); acct=a; KEY=nkey;
  await persistNow(); for(const k in ph){ const e=await encStr(KEY,ph[k]); await idbReq('readwrite',s=>s.put(e,k)); } await startSession();
}
async function deleteAccount(){ const keys=await photoKeys(); for(const k of keys) await idbReq('readwrite',s=>s.delete(k)); localStorage.removeItem('st_d_'+acct.id); setAccts(accts().filter(a=>a.id!==acct.id)); sessionStorage.removeItem('st_sess'); location.hash=''; location.reload(); }

/* ---------- photos in IndexedDB (encrypted) ---------- */
let _idb; const idb=()=>_idb||(_idb=new Promise((res,rej)=>{const r=indexedDB.open('stroy',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const idbReq=async(mode,fn)=>{const d=await idb();return new Promise((res,rej)=>{const tx=d.transaction('p',mode);const rq=fn(tx.objectStore('p'));tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})};
const photoKeys=async()=>{const all=await idbReq('readonly',s=>s.getAllKeys());return (all||[]).filter(k=>String(k).startsWith(acct.id+':'))};
async function putPhoto(id,dataUrl){const e=await encStr(KEY,dataUrl);await idbReq('readwrite',s=>s.put(e,acct.id+':'+id))}
async function getPhoto(id){const v=await idbReq('readonly',s=>s.get(acct.id+':'+id));return v?decStr(KEY,v):null}
async function delPhoto(id){await idbReq('readwrite',s=>s.delete(acct.id+':'+id))}
function shrinkImage(file,max=1280,q=.72){return new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',q))};img.onerror=rej;img.src=u})}

/* ================= data helpers ================= */
function put(col,o){o.u=Date.now();const a=DB[col];const i=a.findIndex(x=>x.id===o.id);if(i<0)a.push(o);else a[i]=o;save();return o}
function del(col,id){DB[col]=DB[col].filter(x=>x.id!==id);DB.tomb[id]=Date.now();save()}
const by=(col,id)=>DB[col].find(x=>x.id===id);
const isAct=w=>w.active!==false&&!w.archived;
function delObject(oid){
  ['works','acts','invoices','time','expenses','incomes','safety','tasks','pays'].forEach(c=>DB[c].filter(x=>x.oid===oid).forEach(x=>{ if(c==='pays'){x.oid='';x.u=Date.now()} else del(c,x.id)}));
  DB.photos.filter(p=>p.oid===oid).forEach(p=>{delPhoto(p.id);del('photos',p.id)}); del('objects',oid);
}
function mergeDB(inc){
  Object.entries(inc.tomb||{}).forEach(([id,ts])=>{ if((DB.tomb[id]||0)<ts) DB.tomb[id]=ts; });
  let n=0;
  COLS.forEach(c=>{
    (inc[c]||[]).forEach(it=>{ const tb=DB.tomb[it.id]; if(tb&&tb>=(it.u||0)) return; const i=DB[c].findIndex(x=>x.id===it.id); if(i<0){DB[c].push(it);n++} else if((it.u||0)>(DB[c][i].u||0)){DB[c][i]=it;n++} });
    DB[c]=DB[c].filter(x=>!(DB.tomb[x.id]&&DB.tomb[x.id]>=(x.u||0)));
  });
  if(inc.set&&(inc.set.u||0)>(DB.set.u||0)){DB.set=Object.assign(DB.set,inc.set);n++}
  save(); return n;
}
async function exportAll(withPhotos){
  const out={app:'stroyka',v:1,exported:new Date().toISOString(),db:DB,photos:{}};
  if(withPhotos) for(const p of DB.photos){ const d=await getPhoto(p.id); if(d) out.photos[p.id]=d; }
  const blob=new Blob([JSON.stringify(out)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`stroyka-backup-${today()}.json`; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}
async function importAll(text){ const j=JSON.parse(text); if(j.app!=='stroyka'||!j.db) throw new Error('format'); const n=mergeDB(j.db); for(const id in (j.photos||{})) await putPhoto(id,j.photos[id]); await persistNow(); return n; }

/* ================= calculations ================= */
const worksOf=oid=>DB.works.filter(w=>w.oid===oid);
const estTotal=oid=>r2(sum(DB.works.filter(w=>w.oid===oid),w=>w.qty*w.price));
const estCost=oid=>r2(sum(DB.works.filter(w=>w.oid===oid),w=>w.qty*(w.cost||0)));
const actsOf=oid=>DB.acts.filter(a=>a.oid===oid).sort((a,b)=>(a.date||'').localeCompare(b.date||'')||(a.no||0)-(b.no||0));
const actTotal=a=>r2(sum(a.lines,l=>l.qty*l.price));
const doneQty=(wid,exceptId)=>sum(DB.acts.filter(a=>a.id!==exceptId),a=>sum(a.lines.filter(l=>l.wid===wid),l=>l.qty));
const billed=oid=>r2(sum(actsOf(oid).filter(a=>a.status!=='draft'),actTotal));
const received=oid=>r2(sum(DB.incomes.filter(i=>i.oid===oid),i=>i.amount));
const spentOn=oid=>r2(sum(DB.expenses.filter(e=>e.oid===oid),e=>e.amount));
const timeCost=e=>e.units*e.rate;
/* --- contract price: agreed amount (or the estimate) + signed changes --- */
const contractPrice=oid=>{const o=by('objects',oid);if(!o)return 0;return r2((o.price>0?+o.price:estTotal(oid))+sum(o.changes||[],c=>+c.delta||0))};
/* --- pay terms per worker per job: fixed monthly salary / lump sum accrue by date; hour/day/piece/m2 work through logged entries --- */
const dim=(y,m)=>new Date(y,m,0).getDate();
function termAccr(w,oid,from,to){
  let tot=0; const td=today();
  for(const tm of (w.terms||[])){
    if(oid&&tm.oid!==oid) continue; if(tm.type!=='month'&&tm.type!=='lump') continue;
    const o=by('objects',tm.oid), a=tm.from||td; let b=tm.to||(o&&o.finished)||td; if(b>td) b=td;
    if(tm.type==='lump'){ if(a<=td&&(!from||a>=from)&&(!to||a<=to)) tot+=+tm.rate||0; continue }
    let lo=from&&from>a?from:a, hi=to&&to<b?to:b; if(lo>hi) continue;
    let y=+lo.slice(0,4), m=+lo.slice(5,7);
    for(;;){ const ms=`${y}-${String(m).padStart(2,'0')}-01`, me=`${y}-${String(m).padStart(2,'0')}-${String(dim(y,m)).padStart(2,'0')}`; if(ms>hi) break;
      const s=lo>ms?lo:ms, e=hi<me?hi:me; const days=Math.round((new Date(e+'T12:00:00')-new Date(s+'T12:00:00'))/864e5)+1;
      tot+=(+tm.rate||0)*days/dim(y,m); m++; if(m>12){m=1;y++} }
  }
  return r2(tot);
}
function workerJobBal(w,oid){
  const te=DB.time.filter(e=>e.wid===w.id&&e.oid===oid), pe=DB.pays.filter(p=>p.wid===w.id&&p.oid===oid);
  const earned=r2(sum(te,timeCost)+termAccr(w,oid)+sum(pe.filter(p=>p.kind==='bonus'),p=>p.amount)-sum(pe.filter(p=>p.kind==='fine'),p=>p.amount));
  const paid=r2(sum(pe.filter(p=>p.kind==='advance'||p.kind==='salary'),p=>p.amount));
  return {earned,paid,bal:r2(earned-paid)};
}
const laborOf=oid=>r2(sum(DB.time.filter(e=>e.oid===oid),timeCost)+sum(DB.pays.filter(p=>p.oid===oid&&p.kind==='bonus'),p=>p.amount)-sum(DB.pays.filter(p=>p.oid===oid&&p.kind==='fine'),p=>p.amount)+sum(DB.workers,w=>termAccr(w,oid)));
function objFin(oid){
  const contract=contractPrice(oid), bl=billed(oid), rc=received(oid), ex=spentOn(oid), lb=laborOf(oid), plan=estCost(oid);
  const cost=r2(ex+lb), profit=r2(bl-cost), forecast=r2(contract-Math.max(cost,plan));
  return {contract,estimate:estTotal(oid),billed:bl,received:rc,owed:r2((contract>0?Math.min(bl,contract):bl)-rc),spent:ex,labor:lb,cost,profit,plan,forecast,margin:bl>0?profit/bl:null,doneShare:contract>0?bl/contract:0};
}
function wStats(wid,from,to){
  const w0=by('workers',wid)||{};
  const inR=d=>(!from||d>=from)&&(!to||d<=to);
  const te=DB.time.filter(e=>e.wid===wid&&inR(e.date)), pe=DB.pays.filter(p=>p.wid===wid&&inR(p.date));
  const units=sum(te,e=>e.units), accrued=r2(sum(te,timeCost)+termAccr(w0,null,from,to)), bonus=r2(sum(pe.filter(p=>p.kind==='bonus'),p=>p.amount)), fine=r2(sum(pe.filter(p=>p.kind==='fine'),p=>p.amount));
  const advance=r2(sum(pe.filter(p=>p.kind==='advance'),p=>p.amount)), salary=r2(sum(pe.filter(p=>p.kind==='salary'),p=>p.amount));
  return {units,accrued,bonus,fine,advance,salary,paid:r2(advance+salary),balance:r2(accrued+bonus-fine-advance-salary)};
}
const unitLabel=(w,pt)=>({hour:t('h'),day:t('days'),month:t('days'),lump:t('days'),piece:t('pcs'),m2:'м²'}[pt||(w?w.payType:'hour')]||t('h'));
const lastBriefing=wid=>DB.safety.filter(s=>(s.wids||[]).includes(wid)).map(s=>s.date).sort().pop()||'';
function cashEntries(){
  const out=[];
  DB.incomes.forEach(i=>out.push({id:i.id,col:'incomes',date:i.date,amt:i.amount,kind:'in',title:i.note||t('Payment from client'),oid:i.oid}));
  DB.expenses.forEach(e=>out.push({id:e.id,col:'expenses',date:e.date,amt:-e.amount,kind:'exp',title:(e.desc||t(catLabel(e.cat)))+(e.supplier?' · '+e.supplier:''),oid:e.oid,cat:e.cat}));
  DB.pays.filter(p=>p.kind==='advance'||p.kind==='salary').forEach(p=>{const w=by('workers',p.wid);out.push({id:p.id,col:'pays',date:p.date,amt:-p.amount,kind:'pay',title:(w?w.name:'?')+' · '+t(p.kind==='advance'?'Advance':'Salary'),oid:p.oid})});
  return out.sort((a,b)=>b.date.localeCompare(a.date));
}
const CATS=[['materials','Materials'],['tools','Tools & equipment'],['rent','Equipment rental'],['transport','Transport'],['fuel','Fuel'],['food','Food for crew'],['subcontract','Subcontractors'],['taxes','Taxes & fees'],['ads','Advertising / finding clients'],['other','Other']];
const catLabel=c=>(CATS.find(x=>x[0]===c)||CATS[9])[1];

/* ================= toast / confirm ================= */
let _tt; function toast(m,ms){const e=$("#toast");if(!e)return;e.textContent=m;e.classList.add("on");clearTimeout(_tt);_tt=setTimeout(()=>e.classList.remove("on"),ms||2600)}
