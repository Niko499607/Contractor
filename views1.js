'use strict';
/* ================= UI framework ================= */
const A={},C={}; // click actions, change actions
const ICON={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 objects:'<path d="M3 21V9l7-5 7 5v12M17 21V13h4v8M3 21h18M7 12h6M7 16h6"/>',
 people:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17.5" cy="9" r="2.4"/><path d="M17 14.2c2.4.2 4 2 4 5.3"/>',
 money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
 docs:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
};
const ico=n=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${ICON[n]||''}</svg>`;
const R={page:'home',id:null,q:{}};
const OBJ_ST=[['quote','Quotation'],['active','In progress'],['paused','Paused'],['done','Completed'],['lost','Lost']];
const CL_ST=[['lead','New lead'],['talks','In talks'],['quote','Quotation sent'],['signed','Client'],['lost','Lost']];
const SRC=[['ref','Recommendation'],['avito','Avito / ads'],['site','Website'],['social','Social media'],['repeat','Repeat client'],['other','Other']];
const stLabel=(l,v)=>t((l.find(x=>x[0]===v)||[0,v])[1]);
const chip=(txt,cls='')=>`<span class="chip ${cls}">${esc(txt)}</span>`;
const stCls={quote:'blue',active:'ok',paused:'warn',done:'mute',lost:'bad',lead:'blue',talks:'warn',signed:'ok'};
const money=(n,cls)=>`<span class="m ${cls||(n<0?'neg':'')}">${fm(n)}</span>`;
const empty=(msg,btn)=>`<div class="empty">${t(msg)}${btn||''}</div>`;
const card=(title,body,right)=>`<section class="card">${title?`<div class="ch"><h3>${t(title)}</h3>${right||''}</div>`:''}${body}</section>`;
const btn=(a,label,data='',cls='')=>`<button class="btn ${cls}" data-a="${a}" ${data}>${label}</button>`;
const oName=id=>{const o=by('objects',id);return o?o.name:t('General / overhead')};
const wName=id=>{const w=by('workers',id);return w?w.name:'?'};
const objOpts=(none)=>[...(none?[['',t(none)]]:[]),...DB.objects.filter(o=>!o.archived).map(o=>[o.id,o.name]),...DB.objects.filter(o=>o.archived).map(o=>[o.id,'🗄 '+o.name])];
const cliOpts=()=>[['',t('— none —')],...DB.clients.map(c=>[c.id,c.name])];
const wrkOpts=(onlyActive)=>DB.workers.filter(w=>!onlyActive||isAct(w)).map(w=>[w.id,w.name+(w.archived?' 🗄':'')]);
const kvs=rows=>`<dl class="kv">${rows.filter(r=>r[1]!==''&&r[1]!=null).map(([a,b])=>`<dt>${t(a)}</dt><dd>${b}</dd>`).join('')}</dl>`;

/* ---------- modal forms ---------- */
let MODAL=null;
function closeModal(){$('#modal').innerHTML='';document.body.classList.remove('modal');MODAL=null}
function openForm(o){
  const d=o.data||{};
  const fld=f=>{
    const v=d[f.k]!==undefined?d[f.k]:(f.def!==undefined?f.def:'');
    let inp;
    switch(f.t){
      case 'sel':inp=`<select name="${f.k}">${(typeof f.o==='function'?f.o():f.o).map(([a,b])=>`<option value="${esc(a)}"${a==v?' selected':''}>${esc(b)}</option>`).join('')}</select>`;break;
      case 'area':inp=`<textarea name="${f.k}" rows="${f.rows||3}">${esc(v)}</textarea>`;break;
      case 'chk':return `<label class="fl chk"><input type="checkbox" name="${f.k}"${v?' checked':''}> <span>${t(f.l)}</span></label>`;
      case 'multi':return `<div class="fl"><span>${t(f.l)}</span><div class="multi">${f.o.map(([a,b])=>`<label><input type="checkbox" name="${f.k}" value="${esc(a)}"${(v||[]).includes(a)?' checked':''}> ${esc(b)}</label>`).join('')||'<i>—</i>'}</div></div>`;
      case 'num':inp=`<input name="${f.k}" type="text" inputmode="decimal" value="${v===''||v==null?'':esc(v)}" placeholder="${esc(f.ph||'')}">`;break;
      case 'date':inp=`<input name="${f.k}" type="date" value="${esc(v)}">`;break;
      case 'pass':inp=`<input name="${f.k}" type="password" value="" autocomplete="new-password">`;break;
      default:inp=`<input name="${f.k}" type="text" value="${esc(v)}" placeholder="${esc(f.ph||'')}"${f.t==='tel'?' inputmode="tel"':''}${f.list?` list="${f.list}"`:''}>`;
    }
    return `<label class="fl"><span>${t(f.l)}${f.req?' *':''}</span>${inp}${f.hint?`<small>${t(f.hint)}</small>`:''}</label>`;
  };
  MODAL=o;
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><form class="msheet" id="mf" autocomplete="off"><h3>${t(o.title)}</h3><div class="mgrid">${o.fields.map(f=>`<div class="${f.half?'half':'full'}">${fld(f)}</div>`).join('')}</div>${o.extra||''}<div class="mbtn">${o.onDelete?`<button type="button" class="btn danger" data-a="mdel">${t('Delete')}</button>`:''}<span class="sp"></span><button type="button" class="btn" data-a="mclose">${t('Cancel')}</button><button class="btn pri" type="submit">${t(o.saveLabel||'Save')}</button></div></form>`;
  document.body.classList.add('modal');
  const f=$('#mf'); if(o.after) o.after(f);
  f.onsubmit=e=>{
    e.preventDefault(); const v={}; let bad=null;
    for(const fl of o.fields){
      if(fl.t==='chk'){v[fl.k]=f.elements[fl.k].checked;continue}
      if(fl.t==='multi'){v[fl.k]=$$(`[name="${fl.k}"]:checked`,f).map(x=>x.value);continue}
      let x=f.elements[fl.k].value.trim(); if(fl.req&&x===''&&!bad) bad=f.elements[fl.k];
      v[fl.k]=fl.t==='num'?num(x):(fl.t==='pass'?f.elements[fl.k].value:x);
    }
    if(bad){bad.classList.add('err');bad.focus();toast(t('Fill in the required fields'));return}
    if(o.onSave(v,f)===false) return; closeModal(); render(true);
  };
  setTimeout(()=>{const i=f.querySelector('input[type=text],input:not([type]),select');if(i&&!matchMedia('(pointer:coarse)').matches)i.focus()},50);
}
function askConfirm(msg,ok){
  MODAL={confirm:true};
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet small"><p>${esc(msg)}</p><div class="mbtn"><span class="sp"></span><button class="btn" data-a="mclose">${t('Cancel')}</button><button class="btn danger" id="cok">${t('Yes')}</button></div></div>`;
  document.body.classList.add('modal'); $('#cok').onclick=()=>{closeModal();ok();render(true)};
}
A.mclose=closeModal;
A.mdel=()=>{const o=MODAL;askConfirm(t('Delete this record?'),()=>o.onDelete())};

/* ---------- auth ---------- */
function showAuth(mode){
  if(mode==='restore') return showRestore();
  const has=accts().length>0; mode=mode||(has?'login':'register');
  $('#app').hidden=true; const el=$('#auth'); el.hidden=false;
  const reg=mode==='register';
  el.innerHTML=`<div class="auth-card"><div class="auth-top">${langPill()}</div><div class="logo">${t('Foreman')}</div><p class="tag">${t('Run your jobs, crew and money in one place')}</p>
<h2>${reg?t('Create account'):t('Sign in')}</h2>
<form id="af"><label class="fl"><span>${t('Login')}</span><input name="login" autocomplete="username" value="${esc(accts().length===1&&!reg?accts()[0].login:'')}"></label>
${reg?`<label class="fl"><span>${t('Your name')}</span><input name="name" autocomplete="name"></label>`:''}
<label class="fl"><span>${t('Password')}</span><input type="password" name="pw" autocomplete="${reg?'new-password':'current-password'}"></label>
${reg?`<label class="fl"><span>${t('Repeat password')}</span><input type="password" name="pw2" autocomplete="new-password"></label><p class="warn-note">${t('Your data is encrypted with this password on this device. There is no reset — if you forget it, the data cannot be recovered. Make backups (More → Settings).')}</p>`:''}
<div class="err" id="aerr"></div><button class="btn pri big" type="submit">${reg?t('Create account'):t('Sign in')}</button></form>
<p class="alt"><a href="#" data-a="authMode" data-m="${reg?'login':'register'}">${reg?(has?t('I already have an account'):''):t('Create another account')}</a></p><p class="alt"><a href="#" data-a="authMode" data-m="restore">⬆ ${t('Restore from a backup file')}</a></p></div>`;
  $('#af').onsubmit=async e=>{
    e.preventDefault(); const f=e.target,err=$('#aerr'); err.textContent='';
    if(!window.crypto||!crypto.subtle){err.textContent=t('Secure context required: open the app via https.');return}
    try{
      if(reg){ if(f.pw.value!==f.pw2.value) throw new Error('mismatch'); await register(f.login.value,f.name.value,f.pw.value); }
      else await signIn(f.login.value,f.pw.value);
      await boot();
    }catch(x){ err.textContent=t({weak:'Password must be at least 6 characters, login required.',exists:'This login already exists.',nouser:'No such account on this device.',badpw:'Wrong password.',mismatch:'Passwords do not match.'}[x.message]||'Something went wrong'); }
  };
}
A.authMode=(d)=>showAuth(d.m);
const langPill=()=>`<div class="lang"><button class="${lang==='ru'?'on':''}" data-a="lang" data-l="ru">RU</button><button class="${lang==='en'?'on':''}" data-a="lang" data-l="en">EN</button></div>`;
A.setTheme=d=>{setTheme(d.k);render(true)};
A.lang=d=>{setLang(d.l);if(DB){buildShell();render(true)}else showAuth($('#af')&&!$('#af').name?'login':'register')};

/* ---------- shell / router ---------- */
const NAV=[['home','Home'],['objects','Jobs'],['people','Crew'],['money','Money'],['docs','Documents'],['more','More']];
const NAVMAP={home:'home',objects:'objects',object:'objects',act:'objects',people:'people',worker:'people',money:'money',docs:'docs'};
function buildShell(){
  $('#app').hidden=false;$('#auth').hidden=true;
  $('#app').innerHTML=`<header class="top"><a class="brand" href="#/home">${t('Foreman')}</a><span class="sp"></span>${langPill()}<a class="who" href="#/settings" title="${t('Settings')}">${esc((acct.name||'?').trim()[0]||'?').toUpperCase()}</a></header><div class="tape"></div>
<nav id="nav">${NAV.map(([k,l])=>`<a href="#/${k}" data-n="${k}">${ico(k)}<span>${t(l)}</span></a>`).join('')}</nav><main id="main"></main>`;
}
function parseHash(){const h=location.hash.replace(/^#\/?/,'');const [p,qs]=h.split('?');const seg=p.split('/');R.page=seg[0]||'home';R.id=seg[1]||null;R.q=Object.fromEntries(new URLSearchParams(qs||''))}
const go=p=>{location.hash='#/'+p};
const PAGES={};
let _lastKey='';
function render(keep){
  if(!DB)return; parseHash(); const fn=PAGES[R.page]||PAGES.home; const y=window.scrollY;
  try{ $('#main').innerHTML=fn(); }catch(e){console.error(e);$('#main').innerHTML=`<div class="empty">⚠ ${esc(e.message)}</div>`}
  const nk=NAVMAP[R.page]||'more'; $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.n===nk));
  const key=R.page+'/'+R.id+'/'+(R.q.t||''); window.scrollTo(0,(keep&&key===_lastKey)?y:0); _lastKey=key;
  $$('#main [data-late]').forEach(el=>A[el.dataset.late]&&A[el.dataset.late](el.dataset,el));
}
window.addEventListener('hashchange',()=>{closeModal();$('#docview').innerHTML='';document.body.classList.remove('viewing');render()});
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f){if(el.tagName!=='INPUT')e.preventDefault();f(el.dataset,el,e)}});
document.addEventListener('change',e=>{const el=e.target.closest('[data-c]');if(el&&C[el.dataset.c])C[el.dataset.c](el,el.dataset)});
document.addEventListener('input',e=>{const el=e.target.closest('[data-i]');if(el&&C[el.dataset.i])C[el.dataset.i](el,el.dataset)});
A.go=d=>go(d.p);
A.docClose=()=>{$('#docview').innerHTML='';document.body.classList.remove('viewing')};
A.docPrint=()=>{const s=$('#sheet');if(s)s.contentEditable='false';window.print()};
A.docEdit=(d,el)=>{const s=$('#sheet');const on=s.contentEditable!=='true';s.contentEditable=on;s.classList.toggle('editing',on);el.classList.toggle('pri',on);if(on)s.focus()};
A.doc=d=>openDoc(d.k,{wid:d.wid,mode:d.mode,ids:d.ids,oid:d.oid,aid:d.aid,iid:d.iid,pid:d.pid,month:d.month,from:d.from,to:d.to});

/* ================= HOME ================= */
PAGES.home=()=>{
  const m=today().slice(0,7), inc=sum(DB.incomes.filter(i=>monthOf(i.date)===m),i=>i.amount), exp=sum(DB.expenses.filter(e=>monthOf(e.date)===m),e=>e.amount),
    wages=sum(DB.pays.filter(p=>(p.kind==='advance'||p.kind==='salary')&&monthOf(p.date)===m),p=>p.amount), net=inc-exp-wages;
  const recv=sum(DB.objects,o=>Math.max(0,objFin(o.id).owed)), owe=sum(DB.workers,w=>Math.max(0,wStats(w.id).balance)), tax=inc*(DB.set.taxRate||0)/100;
  const al=[], td=today();
  DB.tasks.filter(x=>!x.done&&x.due&&x.due<=addDays(td,2)).forEach(x=>al.push([x.due<td?'bad':'warn',`${x.due<td?t('Overdue'):t('Due soon')}: ${x.text} (${fd(x.due)})`,'tasks']));
  DB.clients.filter(c=>c.next&&c.next<=td&&c.status!=='signed'&&c.status!=='lost').forEach(c=>al.push(['warn',`${t('Contact client')}: ${c.name}`,'client/'+c.id]));
  DB.acts.filter(a=>a.status==='draft').forEach(a=>al.push(['mute',`${t('Draft act')} №${a.no} — ${oName(a.oid)}`,'act/'+a.id]));
  DB.invoices.filter(i=>!i.paid&&typeof invDue==='function'&&invDue(i)<td).forEach(i=>al.push(['bad',`${t('Invoice overdue')}: №${i.no} — ${oName(i.oid)} (${fm(i.amount)})`,'cash']));
  DB.objects.filter(o=>o.status==='active').forEach(o=>{const f=objFin(o.id);if(f.owed>0&&actsOf(o.id).some(a=>a.status!=='draft'))al.push(['warn',`${t('Client owes')} ${fm(f.owed)} — ${o.name}`,'object/'+o.id+'?t=money']);if(f.contract>0&&f.cost>f.contract)al.push(['bad',`${t('Costs exceed contract')}: ${o.name}`,'object/'+o.id]);});
  DB.workers.filter(isAct).forEach(w=>{const lb=lastBriefing(w.id);if(!lb||lb<addDays(td,-180))al.push(['warn',`${t('Safety briefing due')}: ${w.name}`,'safety']);if(w.med&&w.med<=addDays(td,30))al.push([w.med<td?'bad':'warn',`${t('Medical check expires')}: ${w.name} (${fd(w.med)})`,'worker/'+w.id]);});
  const act=DB.objects.filter(o=>o.status==='active');
  return `<div class="page"><h1>${t('Overview')}</h1>
${sampleCount()?`<p class="mut">🧪 ${t('You are looking at sample data.')} ${btn('removeSample',t('Remove sample data'),'','sm')}</p>`:''}
<div class="quick">${btn('qHours','⏱ '+t('Log hours'))}${btn('qExp','− '+t('Expense'))}${btn('qInc','+ '+t('Income'))}${btn('qTask','✓ '+t('Task'))}</div>
<div class="tiles"><div class="tile"><small>${t('Received this month')}</small><b class="pos">${fm(inc)}</b></div><div class="tile"><small>${t('Spent this month')}</small><b>${fm(exp)}</b></div><div class="tile"><small>${t('Wages paid')}</small><b>${fm(wages)}</b></div><div class="tile ${net<0?'neg':''}"><small>${t('Net cash')}</small><b>${fm(net)}</b></div></div>
<div class="tiles t3"><div class="tile"><small>${t('Clients owe you')}</small><b>${fm(recv)}</b></div><div class="tile"><small>${t('You owe the crew')}</small><b>${fm(owe)}</b></div><div class="tile"><small>${t('Tax reserve (month)')}</small><b>${fm(tax)}</b></div></div>
${al.length?card('Needs attention',`<ul class="al">${al.slice(0,12).map(([c,x,p])=>`<li class="${c}"><a href="#/${p}">${esc(x)}</a></li>`).join('')}</ul>`):''}
${card('Active jobs',act.length?act.map(objRow).join(''):empty('No active jobs yet',btn('newObj',t('Add a job'),'','pri')),btn('go','+',`data-p="objects"`,'sm'))}
${DB.clients.length===0&&DB.objects.length===0?card('Getting started',`<ol class="steps"><li>${t('Fill in your company details')} → <a href="#/settings">${t('Settings')}</a></li><li>${t('Add a client and a job')}</li><li>${t('Build an estimate (use the price list)')}</li><li>${t('Send a quotation (Documents)')}</li><li>${t('Log hours, expenses and payments')}</li><li>${t('Make КС-2 / КС-3 acts and invoices')}</li></ol><p>${btn('sample',t('Load sample data to try the app'))}</p>`):''}</div>`;
};
function objRow(o){
  const f=objFin(o.id), c=by('clients',o.cid);
  return `<a class="row" href="#/object/${o.id}"><div class="rl"><b>${esc(o.name)}</b><small>${esc(c?c.name:'—')}${o.address?' · '+esc(o.address):''}</small><div class="bar"><i style="width:${Math.min(100,Math.round(f.doneShare*100))}%"></i></div></div><div class="rr">${chip(stLabel(OBJ_ST,o.status),stCls[o.status])}<small>${fm(f.contract)}</small></div></a>`;
}

/* ================= JOBS ================= */
PAGES.objects=()=>{
  const flt=R.q.f||'open'; const list=DB.objects.filter(o=>flt==='archive'?!!o.archived:(!o.archived&&(flt==='all'||(flt==='open'?(o.status==='active'||o.status==='quote'||o.status==='paused'):o.status===flt))));
  const nArch=DB.objects.filter(o=>o.archived).length, fl=[['open','Open'],['active','In progress'],['quote','Quotation'],['done','Completed'],['all','All'],['archive','Archive']];
  return `<div class="page"><div class="ph"><h1>${t('Jobs')}</h1>${btn('newObj','+ '+t('New job'),'','pri')}</div>
<div class="chips">${fl.map(([k,l])=>`<a class="chip ${flt===k?'on':''}" href="#/objects?f=${k}">${t(l)}${k==='archive'&&nArch?' · '+nArch:''}</a>`).join('')}</div>
${list.length?list.sort((a,b)=>(b.u||0)-(a.u||0)).map(objRow).join(''):empty('No jobs here yet',btn('newObj',t('Add a job'),'','pri'))}</div>`;
};
function formObject(id,cid){
  const o=id?by('objects',id):{status:'quote',cid:cid||'',mat:'contractor',prepay:30,warranty:DB.set.warranty,penalty:DB.set.penalty};
  openForm({title:id?'Edit job':'New job',data:o,
    fields:[{k:'name',l:'Job name',t:'text',req:1,ph:'Apartment 45, Lenina 12'},{k:'cid',l:'Client',t:'sel',o:cliOpts},{k:'address',l:'Address',t:'text'},...objStatusField(o),{k:'mat',l:'Materials by',t:'sel',half:1,o:()=>[['contractor',t('Contractor')],['client',t('Client')],['mixed',t('Mixed')]]},
      {k:'start',l:'Start',t:'date',half:1},{k:'end',l:'Finish',t:'date',half:1},{k:'price',l:'Agreed contract price, ₽',t:'num',hint:'Leave empty to use the estimate total. Price changes are added on the job page.'},{k:'cno',l:'Contract №',t:'text',half:1},{k:'cdate',l:'Contract date',t:'date',half:1},
      {k:'prepay',l:'Prepayment %',t:'num',half:1},{k:'warranty',l:'Warranty, months',t:'num',half:1},{k:'penalty',l:'Penalty % per day',t:'num'},{k:'inv',l:'Investor (if different from the client)',t:'text'},{k:'invOkpo',l:'Investor ОКПО',t:'text',half:1},{k:'okdp',l:'Activity code ОКДП (КС-2/КС-3)',t:'text',half:1,hint:'Leave empty to use the one from Settings'},{k:'ret',l:'Retention % until final acceptance',t:'num',half:1,hint:'Optional clause 3.6 of the contract'},{k:'cparty',l:'Customer is',t:'sel',half:1,o:()=>[['',t('Company / sole trader')],['person',t('Private person')]]},{k:'note',l:'Notes',t:'area'}],
    onSave:v=>{const r=put('objects',Object.assign({},o,v,{id:o.id||uid()}));if(!id)setTimeout(()=>go('object/'+r.id),0)},
    onDelete:id?()=>{delObject(id);go('objects')}:null});
}
A.newObj=()=>formObject();
A.editObj=d=>formObject(d.id);
function formKP(oid){const o=by('objects',oid);openForm({title:'Quotation settings',data:o,fields:[{k:'kpNo',l:'Quotation №',t:'text',half:1},{k:'kpDate',l:'Date',t:'date',half:1,def:today()},{k:'kpValid',l:'Valid for, days',t:'num',def:14},{k:'kpIntro',l:'Intro text (optional)',t:'area',rows:5,hint:'Leave empty for the standard text'}],onSave:v=>{put('objects',Object.assign({},o,v))}})}
A.kpSet=d=>formKP(d.id);

PAGES.object=()=>{
  const o=by('objects',R.id); if(!o) return empty('Not found'); const tab=R.q.t||'overview', f=objFin(o.id), c=by('clients',o.cid);
  const tabs=[['overview','Overview'],['estimate','Estimate'],['acts','Acts'],['money','Money'],['time','Hours'],['photos','Photos']];
  let body='';
  if(tab==='overview'){
    body=`<div class="tiles"><div class="tile"><small>${t('Contract price')}</small><b>${fm(f.contract)}</b></div><div class="tile"><small>${t('Billed by acts')}</small><b>${fm(f.billed)}</b></div><div class="tile"><small>${t('Received')}</small><b class="pos">${fm(f.received)}</b></div><div class="tile ${f.owed>0?'warnb':''}"><small>${f.owed<0?t('Prepaid'):t('Client owes')}</small><b>${fm(Math.abs(f.owed))}</b></div></div>
<div class="tiles"><div class="tile"><small>${t('Materials & expenses')}</small><b>${fm(f.spent)}</b></div><div class="tile"><small>${t('Labour cost')}</small><b>${fm(f.labor)}</b></div><div class="tile ${f.profit<0?'neg':''}"><small>${t('Profit so far')}</small><b>${fm(f.profit)}</b>${f.margin!=null?`<small>${Math.round(f.margin*100)}%</small>`:''}</div><div class="tile ${f.forecast<0?'neg':''}"><small>${t('Forecast profit')}</small><b>${fm(f.forecast)}</b></div></div>
<div class="bar big"><i style="width:${Math.min(100,Math.round(f.doneShare*100))}%"></i></div><p class="mut">${Math.round(f.doneShare*100)}% ${t('of the estimate is billed')}</p>
${lifecycleCard(o)}
${priceCard(o)}
${card('Quick actions',`<div class="quick wrap">${btn('qHours','⏱ '+t('Log hours'),`data-oid="${o.id}"`)}${btn('qExp','− '+t('Expense'),`data-oid="${o.id}"`)}${btn('qInc','+ '+t('Income'),`data-oid="${o.id}"`)}${btn('newAct','＋ '+t('New act (КС-2)'),`data-oid="${o.id}"`)}${btn('newInv','🧾 '+t('Invoice'),`data-oid="${o.id}"`)}${btn('qBrief','🦺 '+t('Safety briefing'),`data-oid="${o.id}"`)}</div>`)}
${card('Documents',`<div class="quick wrap">${btn('doc','📄 '+t('Contract'),`data-k="contract" data-oid="${o.id}"`)}${btn('doc','📋 '+t('Estimate'),`data-k="estimate" data-oid="${o.id}"`)}${btn('doc','✉ '+t('Quotation (КП)'),`data-k="kp" data-oid="${o.id}"`)}${btn('doc','🦺 '+t('Safety journal'),`data-k="safety" data-oid="${o.id}"`)}${btn('doc','🗓 '+t('Timesheet'),`data-k="timesheet" data-oid="${o.id}" data-month="${today().slice(0,7)}"`)}${btn('doc','💵 '+t('Payroll sheet'),`data-k="payroll" data-oid="${o.id}" data-from="${today().slice(0,7)}-01" data-to="${today()}"`)}</div><p>${btn('kpSet',t('Quotation settings'),`data-id="${o.id}"`,'sm')}</p>`)}
${jobCrewCard(o)}
${card('Details',kvs([['Client',c?`<a href="#/client/${c.id}">${esc(c.name)}</a>`:''],['Phone',c&&c.phone?`<a href="tel:${esc(c.phone)}">${esc(c.phone)}</a>`:''],['Address',esc(o.address||'')],['Status',chip(stLabel(OBJ_ST,o.status),stCls[o.status])+(o.archived?' '+chip('🗄 '+t('Archived'),'mute'):'')],['Contract №',esc(o.cno||'')+(o.cdate?' · '+fd(o.cdate):'')],['Dates',(o.start?fd(o.start):'')+(o.end?' → '+fd(o.end):'')],['Started',o.started?fd(o.started):''],['Finished',o.finished?fd(o.finished):''],['Notes',esc(o.note||'')]]),btn('editObj',t('Edit'),`data-id="${o.id}"`,'sm')+archBtn(o)+btn('doc','🖨 '+t('Job report'),`data-k="jobrep" data-oid="${o.id}"`,'sm'))}`;
  }
  if(tab==='estimate'){
    const ws=worksOf(o.id); let rows='';
    groupBySec(ws).forEach((arr,sec)=>{ rows+=`<div class="sec">${esc(sec||t('(no section)'))} <b>${fm(sum(arr,w=>w.qty*w.price))}</b></div>`+arr.map(w=>{const dn=doneQty(w.id),p=w.qty?Math.min(100,Math.round(dn/w.qty*100)):0;return `<div class="row" data-a="editWork" data-id="${w.id}"><div class="rl"><b>${esc(w.name)}</b><small>${fq(w.qty)} ${esc(w.unit)} × ${fn(w.price)} ₽ · ${t('done')} ${fq(dn)} (${p}%)</small><div class="bar"><i style="width:${p}%"></i></div></div><div class="rr"><b>${fm(w.qty*w.price)}</b></div></div>`}).join('')});
    body=`<div class="quick wrap">${btn('newWork','+ '+t('Add work'),`data-oid="${o.id}"`,'pri')}${btn('fromPrice','☰ '+t('From price list'),`data-oid="${o.id}"`)}${btn('pasteWorks','⎘ '+t('Paste list'),`data-oid="${o.id}"`)}${btn('copyEst','⧉ '+t('Copy from job'),`data-oid="${o.id}"`)}</div>
<div class="tiles t3"><div class="tile"><small>${t('Estimate total')}</small><b>${fm(f.contract)}</b></div><div class="tile"><small>${t('Planned cost')}</small><b>${fm(f.plan)}</b></div><div class="tile"><small>${t('Planned margin')}</small><b>${f.plan?fm(f.contract-f.plan):'—'}</b></div></div>
${rows||empty('The estimate is empty. Add works one by one, from the price list, or paste a list.')}
<div class="quick wrap">${btn('doc','✉ '+t('Quotation (КП)'),`data-k="kp" data-oid="${o.id}"`,'pri')}${btn('doc','📋 '+t('Estimate'),`data-k="estimate" data-oid="${o.id}"`)}</div>`;
  }
  if(tab==='acts'){
    const as=actsOf(o.id);
    body=`<div class="quick">${btn('newAct','＋ '+t('New act (КС-2)'),`data-oid="${o.id}"`,'pri')}</div>`+(as.length?as.map(a=>`<a class="row" href="#/act/${a.id}"><div class="rl"><b>${t('Act')} №${a.no} · ${fd(a.date)}</b><small>${fd(a.from)} – ${fd(a.to)}</small></div><div class="rr">${chip(t(ACT_ST[a.status]||a.status),a.status==='signed'?'ok':a.status==='draft'?'mute':'warn')}<b>${fm(actTotal(a))}</b></div></a>`).join(''):empty('No acts yet. Create one when a stage of work is done.'));
  }
  if(tab==='money'){
    const inv=DB.invoices.filter(i=>i.oid===o.id).sort((a,b)=>b.date.localeCompare(a.date)), ins=DB.incomes.filter(i=>i.oid===o.id).sort((a,b)=>b.date.localeCompare(a.date)), exs=DB.expenses.filter(i=>i.oid===o.id).sort((a,b)=>b.date.localeCompare(a.date));
    body=`<div class="quick wrap">${btn('qInc','+ '+t('Income'),`data-oid="${o.id}"`)}${btn('qExp','− '+t('Expense'),`data-oid="${o.id}"`)}${btn('newInv','🧾 '+t('Invoice'),`data-oid="${o.id}"`)}</div>
${card('Invoices',inv.length?inv.map(invRow).join(''):empty('No invoices'))}
${card('Income from client',ins.length?ins.map(i=>cashRow({id:i.id,col:'incomes',date:i.date,amt:i.amount,kind:'in',title:i.note||t('Payment from client')})).join(''):empty('No payments yet'))}
${card('Expenses',exs.length?exs.map(e=>cashRow({id:e.id,col:'expenses',date:e.date,amt:-e.amount,kind:'exp',title:(e.desc||t(catLabel(e.cat)))+(e.supplier?' · '+e.supplier:'')})).join(''):empty('No expenses'))}`;
  }
  if(tab==='time'){
    const es=DB.time.filter(e=>e.oid===o.id).sort((a,b)=>b.date.localeCompare(a.date));
    const byW={};es.forEach(e=>{(byW[e.wid]=byW[e.wid]||{u:0,c:0});byW[e.wid].u+=e.units;byW[e.wid].c+=timeCost(e)});
    body=`<div class="quick">${btn('qHours','⏱ '+t('Log hours'),`data-oid="${o.id}"`,'pri')}</div>
${Object.keys(byW).length?card('Totals by worker',Object.entries(byW).map(([id,x])=>`<div class="row"><div class="rl"><b>${esc(wName(id))}</b><small>${fq(x.u)} ${unitLabel(by('workers',id))}</small></div><div class="rr"><b>${fm(x.c)}</b></div></div>`).join('')):''}
${es.length?card('Entries',es.slice(0,80).map(timeRow).join('')):empty('No hours logged on this job')}`;
  }
  if(tab==='photos'){
    const ps=DB.photos.filter(p=>p.oid===o.id).sort((a,b)=>b.date.localeCompare(a.date));
    body=`<div class="quick">${btn('addPhoto','📷 '+t('Add photos'),`data-oid="${o.id}"`,'pri')}<input type="file" id="pfile" accept="image/*" multiple hidden></div>${ps.length?`<div class="grid">${ps.map(p=>`<figure data-a="viewPhoto" data-id="${p.id}"><img data-late="loadPh" data-id="${p.id}" alt=""><figcaption>${fd(p.date)}${p.note?' · '+esc(p.note):''}</figcaption></figure>`).join('')}</div>`:empty('No photos yet. Take before / during / after shots and receipts.')}`;
  }
  return `<div class="page"><div class="ph"><a class="back" href="#/objects">←</a><h1>${esc(o.name)}</h1>${chip(stLabel(OBJ_ST,o.status),stCls[o.status])}</div>
<div class="tabs">${tabs.map(([k,l])=>`<a class="${tab===k?'on':''}" href="#/object/${o.id}?t=${k}">${t(l)}</a>`).join('')}</div>${body}</div>`;
};
const ACT_ST={draft:'Draft',submitted:'Submitted',signed:'Signed'};

/* ---------- estimate forms ---------- */
function formWork(id,oid){
  const w=id?by('works',id):{oid,unit:'м²',qty:1,sec:A._lastSec||''}; oid=w.oid;
  const secs=[...new Set(DB.works.filter(x=>x.oid===oid).map(x=>x.sec).filter(Boolean))];
  openForm({title:id?'Edit work':'Add work',data:w,fields:[{k:'sec',l:'Section (room / stage)',t:'text',list:'secs',ph:t('e.g. Kitchen')},{k:'name',l:'Work',t:'text',req:1},{k:'unit',l:'Unit',t:'text',half:1,list:'units'},{k:'qty',l:'Quantity',t:'num',half:1,req:1},{k:'price',l:'Price per unit, ₽',t:'num',half:1,req:1},{k:'cost',l:'Your cost per unit, ₽',t:'num',half:1,hint:'Optional — to forecast margin'},{k:'code',l:'Rate code (for КС-2)',t:'text',half:1},{k:'pos',l:'Estimate position № (for КС-2)',t:'text',half:1,hint:'Leave empty — numbered automatically'},{k:'mats',l:'Materials per unit of work',t:'area',rows:3,hint:'One per line: name; unit; amount per 1 unit of work'}],
    extra:`<datalist id="secs">${secs.map(s=>`<option value="${esc(s)}">`).join('')}</datalist><datalist id="units">${['м²','м.п.','м³','шт','компл','т','кг','л','час','смена','рейс','усл.'].map(s=>`<option value="${s}">`).join('')}</datalist>`,
    onSave:v=>{A._lastSec=v.sec;put('works',Object.assign({},w,v,{id:w.id||uid(),oid}))},onDelete:id?()=>del('works',id):null});
}
A.newWork=d=>formWork(null,d.oid); A.editWork=d=>formWork(d.id);
A.fromPrice=d=>{
  if(!DB.price.length){toast(t('Price list is empty'));return}
  const oid=d.oid;
  openForm({title:'Add from price list',fields:[{k:'sec',l:'Section (room / stage)',t:'text'}],saveLabel:'Add selected',
    extra:`<div class="plist">${DB.price.map(p=>`<div class="prow"><span><b>${esc(p.name)}</b><small>${fn(p.price)} ₽ / ${esc(p.unit)}</small></span><input data-pid="${p.id}" inputmode="decimal" placeholder="0"></div>`).join('')}</div>`,
    onSave:(v,f)=>{let n=0;$$('input[data-pid]',f).forEach(i=>{const q=num(i.value);if(q>0){const p=by('price',i.dataset.pid);put('works',{id:uid(),oid,sec:v.sec,name:p.name,unit:p.unit,qty:q,price:p.price,cost:p.cost||0});n++}});toast(n+' '+t('works added'))}});
};
A.pasteWorks=d=>{const oid=d.oid;openForm({title:'Paste list of works',fields:[{k:'sec',l:'Section (room / stage)',t:'text'},{k:'txt',l:'Lines',t:'area',rows:8,hint:'One work per line: name; unit; quantity; price  (Excel columns pasted also work)'}],
  onSave:v=>{let n=0;v.txt.split('\n').forEach(line=>{const p=line.split(/[;\t]/).map(x=>x.trim());if(p.length>=4&&p[0]){put('works',{id:uid(),oid,sec:v.sec,name:p[0],unit:p[1]||'шт',qty:num(p[2]),price:num(p[3]),cost:0});n++}});toast(n+' '+t('works added'))}})};
A.copyEst=d=>{const oid=d.oid;const others=DB.objects.filter(o=>o.id!==oid&&DB.works.some(w=>w.oid===o.id));if(!others.length){toast(t('No other estimates to copy'));return}
  openForm({title:'Copy estimate from another job',fields:[{k:'src',l:'Job',t:'sel',o:others.map(o=>[o.id,o.name])}],onSave:v=>{DB.works.filter(w=>w.oid===v.src).forEach(w=>put('works',Object.assign({},w,{id:uid(),oid})))}})};

/* ---------- acts ---------- */
A.newAct=d=>{
  const oid=d.oid; if(!DB.works.some(w=>w.oid===oid)){toast(t('Add works to the estimate first'));return}
  const prev=actsOf(oid).pop(); const no=sum(DB.acts.filter(a=>a.oid===oid),a=>1)+1;
  openForm({title:'New act (КС-2)',data:{no,date:today(),from:prev?addDays(prev.to,1):(by('objects',oid).start||today()),to:today()},fields:[{k:'no',l:'Act №',t:'num',half:1,req:1},{k:'date',l:'Date',t:'date',half:1},{k:'from',l:'Period from',t:'date',half:1},{k:'to',l:'Period to',t:'date',half:1}],
    onSave:v=>{const lines=worksOf(oid).map(w=>({wid:w.id,sec:w.sec||'',code:w.code||'',name:w.name,unit:w.unit,price:w.price,qty:0}));const a=put('acts',{id:uid(),oid,no:v.no,date:v.date||today(),from:v.from||v.date,to:v.to||v.date,status:'draft',lines});setTimeout(()=>go('act/'+a.id),0)}});
};
PAGES.act=()=>{
  const a=by('acts',R.id); if(!a)return empty('Not found'); const o=by('objects',a.oid);
  const rows=a.lines.map((l,i)=>{const w=by('works',l.wid),plan=w?w.qty:l.qty,dn=doneQty(l.wid,a.id),rem=Math.max(0,plan-dn);
    return `<div class="arow ${l.qty>0?'has':''}"><div class="an"><b>${esc(l.name)}</b><small>${esc(l.sec||'')}${l.sec?' · ':''}${t('plan')} ${fq(plan)} · ${t('done earlier')} ${fq(dn)} · <u>${t('left')} ${fq(rem)} ${esc(l.unit)}</u></small></div>
<div class="aq"><input data-i="actQty" data-i0="${i}" data-rem="${rem}" inputmode="decimal" value="${l.qty||''}" placeholder="0"><span>${esc(l.unit)}</span></div><div class="as" id="as${i}">${fm(l.qty*l.price)}</div></div>`}).join('');
  return `<div class="page"><div class="ph"><a class="back" href="#/object/${o.id}?t=acts">←</a><h1>${t('Act')} №${a.no}</h1>${chip(t(ACT_ST[a.status]),a.status==='signed'?'ok':'warn')}</div><p class="mut">${esc(o.name)} · ${fd(a.from)} – ${fd(a.to)}</p>
<div class="tiles t3"><div class="tile"><small>${t('This act')}</small><b id="actTot">${fm(actTotal(a))}</b></div><div class="tile"><small>${t('Billed before')}</small><b>${fm(sum(actsOf(o.id).filter(x=>x.id!==a.id&&x.status!=='draft'),actTotal))}</b></div><div class="tile"><small>${t('Estimate')}</small><b>${fm(estTotal(o.id))}</b></div></div>
<div class="quick wrap">${btn('fillRem','⤓ '+t('Fill all remaining'),`data-id="${a.id}"`)}${btn('clearAct','✕ '+t('Clear'),`data-id="${a.id}"`)}${btn('editAct','✎ '+t('Details'),`data-id="${a.id}"`)}</div>
<div class="arows">${rows}</div>
<div class="quick wrap sticky">${btn('doc','КС-2',`data-k="ks2" data-aid="${a.id}"`,'pri')}${btn('doc','КС-3',`data-k="ks3" data-aid="${a.id}"`,'pri')}${btn('doc',t('Simple act'),`data-k="act" data-aid="${a.id}"`)}${btn('invFromAct',t('Invoice'),`data-id="${a.id}"`)}</div></div>`;
};
C.actQty=(el,d)=>{const a=by('acts',R.id),i=+d.i0,l=a.lines[i];l.qty=num(el.value);const rem=+d.rem;el.classList.toggle('over',l.qty>rem+1e-9);a.u=Date.now();save();$('#as'+i).textContent=fm(l.qty*l.price);$('#actTot').textContent=fm(actTotal(a));el.closest('.arow').classList.toggle('has',l.qty>0)};
A.fillRem=d=>{const a=by('acts',d.id);a.lines.forEach(l=>{const w=by('works',l.wid);l.qty=w?Math.max(0,r2(w.qty-doneQty(l.wid,a.id))):l.qty});put('acts',a);render(true)};
A.clearAct=d=>{const a=by('acts',d.id);a.lines.forEach(l=>l.qty=0);put('acts',a);render(true)};
A.editAct=d=>{const a=by('acts',d.id);openForm({title:'Act details',data:a,fields:[{k:'no',l:'Act №',t:'num',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'from',l:'Period from',t:'date',half:1},{k:'to',l:'Period to',t:'date',half:1},{k:'status',l:'Status',t:'sel',o:()=>Object.entries(ACT_ST).map(([k,v])=>[k,t(v)]),hint:'“Submitted/Signed” counts the act as billed'}],
  onSave:v=>{put('acts',Object.assign(a,v))},onDelete:()=>{del('acts',a.id);go('object/'+a.oid+'?t=acts')}})};
A.invFromAct=d=>{const a=by('acts',d.id);newInvoice(a.oid,a)};

/* ---------- invoices ---------- */
function invRow(i){return `<div class="row"><div class="rl" data-a="editInv" data-id="${i.id}"><b>${t('Invoice')} №${esc(i.no)} · ${fd(i.date)}</b><small>${esc(i.title)}</small></div><div class="rr">${chip(i.paid?t('Paid'):t('Unpaid'),i.paid?'ok':'warn')}<b>${fm(i.amount)}</b><span class="mini">${btn('doc','🖨',`data-k="invoice" data-iid="${i.id}"`,'sm')}${i.paid?'':btn('payInv','✓',`data-id="${i.id}"`,'sm')}</span></div></div>`}
function newInvoice(oid,act){
  const o=by('objects',oid),tot=contractPrice(oid),pre=r2(tot*(o.prepay??30)/100);
  const d={no:String(DB.set.nextInv||1),date:today(),amount:act?actTotal(act):pre,title:act?`Оплата выполненных работ по акту № ${act.no} от ${fd(act.date)}`:`Предоплата по договору № ${o.cno||'___'} (объект «${o.name}»)`};
  openForm({title:'New invoice',data:d,fields:[{k:'no',l:'Invoice №',t:'text',half:1,req:1},{k:'date',l:'Date',t:'date',half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1,req:1},{k:'due',l:'Pay by',t:'date',half:1,hint:'Empty — date + days from Settings'},{k:'title',l:'Description',t:'area'}],
    onSave:v=>{const r=put('invoices',{id:uid(),oid,aid:act?act.id:'',no:v.no,date:v.date||today(),due:v.due||'',amount:v.amount,title:v.title,paid:false});if(String(v.no)===String(DB.set.nextInv)){DB.set.nextInv=(+v.no||0)+1;DB.set.u=Date.now()}setTimeout(()=>openDoc('invoice',{iid:r.id}),0)}});
}
A.newInv=d=>newInvoice(d.oid);
A.editInv=d=>{const i=by('invoices',d.id);openForm({title:'Edit invoice',data:i,fields:[{k:'no',l:'Invoice №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1},{k:'due',l:'Pay by',t:'date',half:1,hint:'Empty — date + days from Settings'},{k:'title',l:'Description',t:'area'},{k:'paid',l:'Paid',t:'chk'}],onSave:v=>{put('invoices',Object.assign(i,v))},onDelete:()=>del('invoices',i.id)})};
A.payInv=d=>{const i=by('invoices',d.id);openForm({title:'Mark invoice as paid',data:{date:today(),amount:i.amount},fields:[{k:'date',l:'Date received',t:'date',half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1}],saveLabel:'Record payment',
  onSave:v=>{i.paid=true;i.paidDate=v.date;put('invoices',i);put('incomes',{id:uid(),oid:i.oid,date:v.date,amount:v.amount,note:`${t('Invoice')} №${i.no}`,iid:i.id})}})};
