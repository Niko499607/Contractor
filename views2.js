'use strict';
/* ================= money rows / quick forms ================= */
function cashRow(c){const o=c.oid?oName(c.oid):'';return `<div class="row" data-a="editCash" data-col="${c.col}" data-id="${c.id}"><div class="rl"><b>${esc(c.title)}</b><small>${fd(c.date)}${o?' · '+esc(o):''}</small></div><div class="rr"><b class="${c.amt<0?'neg':'pos'}">${c.amt<0?'−':'+'}${fm(Math.abs(c.amt))}</b></div></div>`}
function timeRow(e){const w=by('workers',e.wid);return `<div class="row" data-a="editTime" data-id="${e.id}"><div class="rl"><b>${esc(wName(e.wid))}</b><small>${fd(e.date)} · ${esc(oName(e.oid))}${e.note?' · '+esc(e.note):''}</small></div><div class="rr"><b>${fq(e.units)} ${unitLabel(w,e.pt)}</b><small>${fm(timeCost(e))}</small></div></div>`}
A.editCash=d=>({incomes:formIncome,expenses:formExpense,pays:formPay}[d.col])(d.id);
function formExpense(id,oid){const e=id?by('expenses',id):{date:today(),oid:oid||'',cat:'materials'};
  openForm({title:id?'Edit expense':'New expense',data:e,fields:[{k:'date',l:'Date',t:'date',half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1,req:1},{k:'cat',l:'Category',t:'sel',o:()=>CATS.map(([a,b])=>[a,t(b)])},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('General / overhead')},{k:'supplier',l:'Supplier / shop',t:'text'},{k:'desc',l:'What for',t:'text'}],
    onSave:v=>{put('expenses',Object.assign({},e,v,{id:e.id||uid(),date:v.date||today()}))},onDelete:id?()=>del('expenses',id):null})}
function formIncome(id,oid){const e=id?by('incomes',id):{date:today(),oid:oid||''};
  openForm({title:id?'Edit income':'New income',data:e,fields:[{k:'date',l:'Date',t:'date',half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1,req:1},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('General / overhead')},{k:'note',l:'Note',t:'text',ph:t('Prepayment, stage 1, …')}],
    onSave:v=>{put('incomes',Object.assign({},e,v,{id:e.id||uid(),date:v.date||today()}))},onDelete:id?()=>del('incomes',id):null})}
const PAYK=()=>[['advance',t('Advance')],['salary',t('Salary')],['bonus',t('Bonus (adds to owed)')],['fine',t('Deduction (reduces owed)')]];
function formPay(id,wid,kind,oid){const w0=wid?by('workers',wid):null, e=id?by('pays',id):{date:today(),wid:wid||'',kind:kind||'advance',oid:oid||(w0&&(w0.oids||[]).length===1?w0.oids[0]:'')};
  if(!DB.workers.length){toast(t('Add a worker first'));return}
  openForm({title:id?'Edit payment':'Payment to worker',data:e,fields:[{k:'wid',l:'Worker',t:'sel',o:()=>wrkOpts()},{k:'kind',l:'Type',t:'sel',o:PAYK,half:1},{k:'amount',l:'Amount, ₽',t:'num',half:1,req:1},{k:'date',l:'Date',t:'date',half:1},{k:'oid',l:'Job (counts toward that job’s payroll)',t:'sel',o:()=>objOpts('— any —'),half:1},{k:'note',l:'Note',t:'text'}],
    onSave:v=>{put('pays',Object.assign({},e,v,{id:e.id||uid(),date:v.date||today()}))},onDelete:id?()=>del('pays',id):null})}
A.payWorker=d=>formPay(null,d.wid,d.kind,d.oid);
function formTask(id,oid,cid){const e=id?by('tasks',id):{oid:oid||'',cid:cid||'',due:''};
  openForm({title:id?'Edit task':'New task',data:e,fields:[{k:'text',l:'Task',t:'text',req:1},{k:'due',l:'Due date',t:'date',half:1},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('— none —'),half:1},{k:'done',l:'Done',t:'chk'}],
    onSave:v=>{put('tasks',Object.assign({},e,v,{id:e.id||uid()}))},onDelete:id?()=>del('tasks',id):null})}
A.qExp=d=>formExpense(null,d.oid); A.qInc=d=>formIncome(null,d.oid); A.qTask=d=>formTask(null,d.oid,d.cid);
A.editTime=d=>formTime(d.id);
function formTime(id){const e=by('time',id);openForm({title:'Edit hours',data:e,fields:[{k:'wid',l:'Worker',t:'sel',o:()=>wrkOpts()},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('General / overhead')},{k:'date',l:'Date',t:'date',half:1},{k:'units',l:'Hours / days / pieces',t:'num',half:1,req:1},{k:'rate',l:'Rate, ₽',t:'num',half:1},{k:'note',l:'Note',t:'text'}],onSave:v=>{put('time',Object.assign(e,v))},onDelete:()=>del('time',id)})}
A.qHours=d=>{
  const ws=DB.workers.filter(isAct); if(!ws.length){toast(t('Add a worker first'));return}
  openForm({title:'Log hours for a day',data:{date:today(),oid:d.oid||''},fields:[{k:'date',l:'Date',t:'date',half:1},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('General / overhead'),half:1}],
    extra:`<div class="plist">${ws.map(w=>`<div class="prow"><span><b>${esc(w.name)}</b><small>${esc(w.role||'')} · ${fn(w.rate)} ₽/${unitLabel(w)}</small></span><input data-wid="${w.id}" inputmode="decimal" placeholder="${w.payType==='day'?1:w.payType==='piece'?'':8}"></div>`).join('')}</div><small>${t('Leave empty for people who did not work. Use “h” for hourly, days for daily, pieces for piece-rate.')}</small>`,
    onSave:(v,f)=>{let n=0;$$('input[data-wid]',f).forEach(i=>{const u=num(i.value);if(u>0){const w=by('workers',i.dataset.wid);put('time',Object.assign({id:uid(),wid:w.id,oid:v.oid,date:v.date||today(),units:u,note:''},rateFor(w,v.oid,v.date||today())));n++}});toast(n+' '+t('entries saved'))}});
};
A.qBrief=d=>formSafety(null,d.oid);
function formSafety(id,oid){const e=id?by('safety',id):{date:today(),oid:oid||'',type:'primary',instructor:DB.set.director||'',wids:[]};
  openForm({title:id?'Edit briefing':'Safety briefing',data:e,fields:[{k:'date',l:'Date',t:'date',half:1},{k:'oid',l:'Job',t:'sel',o:()=>objOpts('— none —'),half:1},{k:'type',l:'Type',t:'sel',o:()=>[['intro',t('Introductory')],['primary',t('Primary at workplace')],['repeat',t('Repeat')],['unplanned',t('Unplanned')],['target',t('Targeted')]]},{k:'topic',l:'Topic',t:'text',ph:t('Work at height, electrical safety, PPE…')},{k:'instructor',l:'Instructor',t:'text'},{k:'wids',l:'Briefed workers',t:'multi',o:wrkOpts(true)}],
    onSave:v=>{put('safety',Object.assign({},e,v,{id:e.id||uid()}))},onDelete:id?()=>del('safety',id):null})}

/* ================= PEOPLE ================= */
PAGES.people=()=>{
  const tab=R.q.t||'crew', m=today().slice(0,7); let body='';
  if(tab==='crew'){
    body=crewBar()+(DB.workers.length?crewFiltered().sort((a,b)=>(b.active!==false)-(a.active!==false)||a.name.localeCompare(b.name,lang)).map(w=>{const s=wStats(w.id),sm=wStats(w.id,m+'-01',m+'-31'),lb=lastBriefing(w.id);const warn=[];if(w.active!==false&&(!lb||lb<addDays(today(),-180)))warn.push('🦺');if(w.med&&w.med<=addDays(today(),30))warn.push('⚕');if(isAct(w)&&wDocWarn(w))warn.push('📄');if(['patentTo','migTo','pExp','insTo'].some(k=>w[k]&&w[k]<=addDays(today(),30)))warn.push('🛂');
      return `<a class="row ${w.active===false||w.archived?'dim':''}" href="#/worker/${w.id}">${avatar(w)}<div class="rl"><b>${esc(w.name)} ${warn.join(' ')} ${empChip(w)}</b><small>${esc(w.role||'')} · ${fn(w.rate)} ₽/${unitLabel(w)} · ${t('this month')}: ${fq(sm.units)} ${unitLabel(w)}</small></div><div class="rr"><small>${s.balance>=0?t('you owe'):t('advanced')}</small><b class="${s.balance>0?'warnt':''}">${fm(Math.abs(s.balance))}</b></div></a>`}).join(''):empty('No workers yet. Add the people who work for you.'));
  }
  if(tab==='time'){
    const mm=R.q.m||m, es=DB.time.filter(e=>monthOf(e.date)===mm).sort((a,b)=>b.date.localeCompare(a.date));
    body=`<div class="filter"><input type="month" value="${mm}" data-c="monthF" data-k="m"></div><div class="tiles t3"><div class="tile"><small>${t('Entries')}</small><b>${es.length}</b></div><div class="tile"><small>${t('Labour cost')}</small><b>${fm(sum(es,timeCost))}</b></div><div class="tile"><small>${t('People')}</small><b>${new Set(es.map(e=>e.wid)).size}</b></div></div>${es.length?es.map(timeRow).join(''):empty('No hours logged this month')}`;
  }
  if(tab==='pays'){
    const ps=DB.pays.filter(p=>R.q.c!=='unconf'||needsConf(p)).sort((a,b)=>b.date.localeCompare(a.date));
    body=ps.length?ps.map(p=>`<div class="row" data-a="editCash" data-col="pays" data-id="${p.id}"><div class="rl"><b>${esc(wName(p.wid))} · ${PAYK().find(x=>x[0]===p.kind)[1].split(' (')[0]}</b><small>${fd(p.date)}${p.oid?' · '+esc(oName(p.oid)):''}${p.note?' · '+esc(p.note):''}${payBadge(p)}</small></div><div class="rr"><b>${fm(p.amount)}</b>${p.kind!=='fine'?`<span class="mini">${btn('doc','🧾',`data-k="receipt" data-pid="${p.id}"`,'sm')}</span>`:''}</div></div>`).join(''):empty('No payments yet');
  }
  return `<div class="page"><div class="ph"><h1>${t('Crew')}</h1></div><div class="quick wrap">${btn('qHours','⏱ '+t('Log hours'),'','pri')}${btn('newWorker','+ '+t('Worker'))}${btn('payWorker','₽ '+t('Payment'))}</div>
<div class="tabs">${[['crew','People'],['time','Hours'],['pays','Payments']].map(([k,l])=>`<a class="${tab===k?'on':''}" href="#/people?t=${k}">${t(l)}</a>`).join('')}</div>${body}</div>`;
};
C.monthF=(el,d)=>{const q=Object.assign({},R.q,{[d.k]:el.value});location.hash='#/'+R.page+(R.id?'/'+R.id:'')+'?'+new URLSearchParams(q)};
function formWorker(id){const w=id?by('workers',id):{active:true,payType:'hour',hired:today()};
  openForm({title:id?'Edit worker':'New worker',data:w,fields:[{k:'name',l:'Full name',t:'text',req:1},{k:'role',l:'Trade / position',t:'text',ph:t('Plasterer, tiler, helper…')},{k:'chief',l:'Reports to (chief / foreman)',t:'sel',o:()=>[['',t('— nobody —')],...wrkOpts().filter(x=>x[0]!==id)],hint:'Signs for the employer on handover acts; empty = you'},{k:'payType',l:'Pay is per',t:'sel',half:1,o:()=>[['hour',t('Hour')],['day',t('Day / shift')],['piece',t('Piece / unit')]]},{k:'rate',l:'Rate, ₽',t:'num',half:1},{k:'phone',l:'Phone',t:'tel'},{k:'emp',l:'Employment at my ИП',t:'sel',o:()=>[['',t('Not set')],['official',t('Official (employed by my ИП)')],['unofficial',t('Unofficial (informal work)')]]},{k:'empDoc',l:'Contract / order №',t:'text',half:1,hint:'Only if official'},{k:'empDate',l:'Employed since',t:'date',half:1},{k:'hired',l:'Started',t:'date',half:1},{k:'med',l:'Medical check valid until',t:'date',half:1},{k:'active',l:'Active (shows in daily log)',t:'chk'},{k:'note',l:'Notes',t:'area'}],
    onSave:v=>{const r=put('workers',Object.assign({},w,v,{id:w.id||uid()}));if(!id)setTimeout(()=>go('worker/'+r.id),0)},onDelete:id?()=>{if(DB.time.some(e=>e.wid===id)||DB.pays.some(p=>p.wid===id)){toast(t('Has history — mark as not active instead'));return}wipeWorkerFiles(id);del('workers',id);go('people')}:null})}
A.newWorker=()=>formWorker(); A.editWorker=d=>formWorker(d.id);
PAGES.worker=()=>{
  const w=by('workers',R.id); if(!w)return empty('Not found'); const s=wStats(w.id), m=today().slice(0,7), sm=wStats(w.id,m+'-01',m+'-31'), lb=lastBriefing(w.id);
  const es=DB.time.filter(e=>e.wid===w.id).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,40), ps=DB.pays.filter(p=>p.wid===w.id).sort((a,b)=>b.date.localeCompare(a.date));
  return `<div class="page"><div class="ph"><a class="back" href="#/people">←</a><h1>${esc(w.name)}</h1>${w.active===false?chip(t('not active'),'mute'):''}${w.archived?chip('🗄 '+t('Archived'),'mute'):''}</div>${wHead(w)}<p class="mut">${esc(w.role||'')} · ${fn(w.rate)} ₽/${unitLabel(w)}${w.phone?` · <a href="tel:${esc(w.phone)}">${esc(w.phone)}</a>`:''}</p>
<div class="tiles"><div class="tile"><small>${t('Earned (all time)')}</small><b>${fm(s.accrued+s.bonus-s.fine)}</b></div><div class="tile"><small>${t('Paid (all time)')}</small><b>${fm(s.paid)}</b></div><div class="tile ${s.balance>0?'warnb':''}"><small>${s.balance>=0?t('You owe'):t('Advanced extra')}</small><b>${fm(Math.abs(s.balance))}</b></div><div class="tile"><small>${t('This month')}</small><b>${fq(sm.units)} ${unitLabel(w)}</b></div></div>
<div class="quick wrap">${btn('payWorker','₽ '+t('Advance'),`data-wid="${w.id}" data-kind="advance"`,'pri')}${btn('payWorker','₽ '+t('Salary'),`data-wid="${w.id}" data-kind="salary"`)}${btn('payWorker','+ '+t('Bonus'),`data-wid="${w.id}" data-kind="bonus"`)}${btn('payWorker','− '+t('Deduction'),`data-wid="${w.id}" data-kind="fine"`)}${btn('editWorker','✎',`data-id="${w.id}"`)}</div>
${workerPlan(w)}
${personalCard(w)}
${wDocsCard(w)}
${wAppCard(w)}${wLeaveCard(w)}
${termsCard(w)}
${kitCard(w)}
${card('Safety & papers',kvs([['Employment',empChip(w)+(w.empDoc?' '+esc(w.empDoc):'')+(w.empDate?' · '+fd(w.empDate):'')],['Last safety briefing',lb?fd(lb):`<span class="neg">${t('never')}</span>`],['Medical check until',w.med?fd(w.med):''],['Started',w.hired?fd(w.hired):''],['Notes',esc(w.note||'')]]),btn('qBrief','🦺 '+t('Briefing'),'','sm'))}
${card('Payments',ps.length?ps.map(p=>`<div class="row" data-a="editCash" data-col="pays" data-id="${p.id}"><div class="rl"><b>${PAYK().find(x=>x[0]===p.kind)[1].split(' (')[0]}</b><small>${fd(p.date)}${p.oid?' · '+esc(oName(p.oid)):''}${p.note?' · '+esc(p.note):''}${payBadge(p)}</small></div><div class="rr"><b>${fm(p.amount)}</b>${p.kind!=='fine'?`<span class="mini">${btn('doc','🧾',`data-k="receipt" data-pid="${p.id}"`,'sm')}</span>`:''}</div></div>`).join(''):empty('No payments yet'))}
${card('Recent hours',es.length?es.map(timeRow).join(''):empty('No hours yet'))}</div>`;
};

/* ================= MONEY ================= */
PAGES.money=()=>{
  const tab=R.q.t||'book', m=today().slice(0,7); let body='';
  if(tab==='book'){
    const mm=R.q.m===undefined?m:R.q.m, k=R.q.k||'all'; let es=cashEntries().filter(e=>(!mm||monthOf(e.date)===mm)&&(k==='all'||e.kind===k));
    const ins=sum(es.filter(e=>e.amt>0),e=>e.amt), outs=sum(es.filter(e=>e.amt<0),e=>-e.amt);
    body=`<div class="filter"><input type="month" value="${mm}" data-c="monthF" data-k="m"> <a class="chip" href="#/money?t=book&m=&k=${k}">${t('All time')}</a></div>
<div class="chips">${[['all','All'],['in','Income'],['exp','Expenses'],['pay','Wages']].map(([a,b])=>`<a class="chip ${k===a?'on':''}" href="#/money?t=book&m=${mm}&k=${a}">${t(b)}</a>`).join('')}</div>
<div class="tiles t3"><div class="tile"><small>${t('In')}</small><b class="pos">${fm(ins)}</b></div><div class="tile"><small>${t('Out')}</small><b>${fm(outs)}</b></div><div class="tile ${ins-outs<0?'neg':''}"><small>${t('Net')}</small><b>${fm(ins-outs)}</b></div></div>
${es.length?es.map(cashRow).join(''):empty('Nothing here for this period')}`;
  }
  if(tab==='inv'){
    const iv=DB.invoices.slice().sort((a,b)=>b.date.localeCompare(a.date));
    body=`<div class="tiles t3"><div class="tile"><small>${t('Unpaid')}</small><b>${fm(sum(iv.filter(i=>!i.paid),i=>i.amount))}</b></div><div class="tile"><small>${t('Paid')}</small><b class="pos">${fm(sum(iv.filter(i=>i.paid),i=>i.amount))}</b></div><div class="tile"><small>${t('Invoices')}</small><b>${iv.length}</b></div></div>${iv.length?iv.map(i=>`<div class="sub">${esc(oName(i.oid))}</div>`+invRow(i)).join(''):empty('No invoices yet. Create one from a job or an act.')}`;
  }
  if(tab==='rep'){
    const ms=[];for(let i=11;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);ms.push(iso(d).slice(0,7))}
    const rows=ms.map(mm=>{const inc=sum(DB.incomes.filter(i=>monthOf(i.date)===mm),i=>i.amount),ex=sum(DB.expenses.filter(i=>monthOf(i.date)===mm),i=>i.amount),wg=sum(DB.pays.filter(p=>(p.kind==='advance'||p.kind==='salary')&&monthOf(p.date)===mm),p=>p.amount);return {mm,inc,ex,wg,net:inc-ex-wg,tax:inc*(DB.set.taxRate||0)/100}}).filter(r=>r.inc||r.ex||r.wg).reverse();
    const T=k=>sum(rows,r=>r[k]);
    body=`${card('By month (cash basis)',rows.length?`<div class="tw"><table class="tb"><thead><tr><th>${t('Month')}</th><th>${t('In')}</th><th>${t('Expenses')}</th><th>${t('Wages')}</th><th>${t('Net')}</th><th>${t('Tax')}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.mm}</td><td>${fn(r.inc)}</td><td>${fn(r.ex)}</td><td>${fn(r.wg)}</td><td class="${r.net<0?'neg':''}">${fn(r.net)}</td><td>${fn(r.tax)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Σ</td><td>${fn(T('inc'))}</td><td>${fn(T('ex'))}</td><td>${fn(T('wg'))}</td><td>${fn(T('net'))}</td><td>${fn(T('tax'))}</td></tr></tfoot></table></div>`:empty('No data yet'))}
${card('By job',DB.objects.length?`<div class="tw"><table class="tb"><thead><tr><th>${t('Job')}</th><th>${t('Billed')}</th><th>${t('Received')}</th><th>${t('Costs')}</th><th>${t('Profit')}</th></tr></thead><tbody>${DB.objects.map(o=>{const f=objFin(o.id);return `<tr><td><a href="#/object/${o.id}">${esc(o.name)}</a></td><td>${fn(f.billed)}</td><td>${fn(f.received)}</td><td>${fn(f.cost)}</td><td class="${f.profit<0?'neg':''}">${fn(f.profit)}</td></tr>`}).join('')}</tbody></table></div>`:empty('No jobs'))}
${card('Expenses by category',(()=>{const m={};DB.expenses.forEach(e=>m[e.cat]=(m[e.cat]||0)+e.amount);const e=Object.entries(m).sort((a,b)=>b[1]-a[1]);return e.length?e.map(([c,v])=>`<div class="row"><div class="rl"><b>${t(catLabel(c))}</b></div><div class="rr"><b>${fm(v)}</b></div></div>`).join(''):empty('No expenses')})())}
<p class="mut">${t('Tax column = income × the tax rate from Settings. It is only a reserve estimate — confirm with your accountant.')}</p>`;
  }
  return `<div class="page"><div class="ph"><h1>${t('Money')}</h1></div><div class="quick wrap">${btn('qInc','+ '+t('Income'),'','pri')}${btn('qExp','− '+t('Expense'))}${btn('payWorker','₽ '+t('Pay worker'))}${btn('bankImport','📥 '+t('Import bank statement'))}</div>
<div class="tabs">${[['book','Cash book'],['inv','Invoices'],['rep','Reports']].map(([k,l])=>`<a class="${tab===k?'on':''}" href="#/money?t=${k}">${t(l)}</a>`).join('')}</div>${body}</div>`;
};

/* ================= DOCUMENTS HUB ================= */
PAGES.docs=()=>{
  const objs=DB.objects.map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join(''), objs0=`<option value="">${t('All jobs')}</option>`+objs;
  const acts=DB.acts.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(a=>`<option value="${a.id}">№${a.no} · ${esc(oName(a.oid))} · ${fd(a.date)}</option>`).join('');
  const pays=DB.pays.filter(p=>p.kind!=='fine').sort((a,b)=>b.date.localeCompare(a.date)).slice(0,60).map(p=>`<option value="${p.id}">${fd(p.date)} · ${esc(wName(p.wid))} · ${fm(p.amount)}</option>`).join('');
  const m=today().slice(0,7);
  return `<div class="page"><div class="ph"><h1>${t('Documents')}</h1></div><p class="mut">${t('Everything is generated from your jobs, estimates, acts and crew data. Pick, review, print.')}</p>
${card('Quotation, estimate, contract',DB.objects.length?`<select name="oid">${objs}</select><div class="quick wrap">${btn('hub','✉ '+t('Quotation (КП)'),'data-k="kp" data-need="oid"','pri')}${btn('hub','📋 '+t('Estimate'),'data-k="estimate" data-need="oid"')}${btn('hub','📄 '+t('Contract'),'data-k="contract" data-need="oid"')}${btn('hub','🦺 '+t('Safety journal'),'data-k="safety"')}</div>`:empty('Create a job first',btn('newObj',t('Add a job'),'','pri')))}
${card('Acts: КС-2, КС-3',DB.acts.length?`<select name="aid">${acts}</select><div class="quick wrap">${btn('hub','КС-2','data-k="ks2" data-need="aid"','pri')}${btn('hub','КС-3','data-k="ks3" data-need="aid"','pri')}${btn('hub',t('Simple act'),'data-k="act" data-need="aid"')}</div>`:empty('No acts yet. Make one on the job page → Acts.'))}
${card('Invoices',`<p>${DB.invoices.length} ${t('invoices')} · ${t('create from a job or an act')}</p><div class="quick wrap">${btn('go','🧾 '+t('All invoices'),'data-p="money?t=inv"')}</div>`)}
${card('Crew papers',`<select name="oid">${objs0}</select><div class="frow"><label>${t('Month')}<input type="month" name="month" value="${m}"></label></div><div class="quick wrap">${btn('hub','🗓 '+t('Timesheet'),'data-k="timesheet"')}</div><div class="frow"><label>${t('From')}<input type="date" name="from" value="${m}-01"></label><label>${t('To')}<input type="date" name="to" value="${today()}"></label></div><div class="quick wrap">${btn('hub','💵 '+t('Payroll sheet'),'data-k="payroll"')}</div>`)}
${card('Receipt for a payout',pays?`<select name="pid">${pays}</select><div class="quick wrap">${btn('hub','🧾 '+t('Receipt'),'data-k="receipt" data-need="pid"')}</div>`:empty('No payments yet'))}</div>`;
};
A.hub=(d,el)=>{const c=el.closest('.card'),v=n=>{const x=c.querySelector(`[name="${n}"]`);return x?x.value:''};
  if(d.need&&!v(d.need)){toast(t('Choose an item first'));return}
  openDoc(d.k,{oid:v('oid'),aid:v('aid'),pid:v('pid'),month:v('month')||today().slice(0,7),from:v('from')||today(),to:v('to')||today()})};

/* ================= MORE / CLIENTS / TASKS / SAFETY / PRICE / GLOSSARY ================= */
PAGES.more=()=>{
  const L2=[['clients','people','Clients & leads','Pipeline from first call to signed contract'],['tasks','docs','Tasks & reminders','Tasks & reminders'],['safety','objects','Safety briefings','Journal of instructions for your crew'],['inventory','objects','Inventory','Tools, machines and tech you own'],['price','money','Price list','Your standard works and prices'],['glossary','docs','Glossary RU ⇄ EN','Construction terms and document names'],['settings','more','Settings & backup','Company details, language, account, backup']];
  return `<div class="page"><div class="ph"><h1>${t('More')}</h1></div>${L2.map(([p,i,a,b])=>`<a class="row big" href="#/${p}">${ico(i)}<div class="rl"><b>${t(a)}</b><small>${t(b)}</small></div><span>›</span></a>`).join('')}</div>`;
};
PAGES.clients=()=>{
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Clients')}</h1>${btn('newClient','+ '+t('Client'),'','pri')}</div>
${CL_ST.map(([k,l])=>{const cs=DB.clients.filter(c=>c.status===k);return cs.length?`<div class="sub">${t(l)} · ${cs.length}</div>`+cs.map(c=>`<a class="row" href="#/client/${c.id}"><div class="rl"><b>${esc(c.name)}</b><small>${esc(c.phone||'')}${c.next?' · '+t('contact')+' '+fd(c.next):''}</small></div><div class="rr"><small>${DB.objects.filter(o=>o.cid===c.id).length} ${t('jobs')}</small></div></a>`).join(''):''}).join('')||empty('No clients yet. Add everyone who asked you for a job — even a first phone call.',btn('newClient',t('Add client'),'','pri'))}</div>`;
};
function formClient(id){const c=id?by('clients',id):{status:'lead',type:'person',source:'ref'};
  openForm({title:id?'Edit client':'New client',data:c,fields:[{k:'name',l:'Name / company',t:'text',req:1},{k:'type',l:'Type',t:'sel',half:1,o:()=>[['person',t('Individual')],['company',t('Company')]]},{k:'status',l:'Stage',t:'sel',half:1,o:()=>CL_ST.map(([a,b])=>[a,t(b)])},{k:'phone',l:'Phone',t:'tel',half:1},{k:'email',l:'Email',t:'text',half:1},{k:'rep',l:'Contact / signatory',t:'text'},{k:'address',l:'Address',t:'text'},{k:'inn',l:'ИНН (companies)',t:'text',half:1},{k:'okpo',l:'ОКПО (companies)',t:'text',half:1},{k:'source',l:'Where from',t:'sel',half:1,o:()=>SRC.map(([a,b])=>[a,t(b)])},{k:'next',l:'Next contact',t:'date'},{k:'note',l:'Notes',t:'area'}],
    onSave:v=>{const r=put('clients',Object.assign({},c,v,{id:c.id||uid()}));if(!id)setTimeout(()=>go('client/'+r.id),0)},onDelete:id?()=>{if(DB.objects.some(o=>o.cid===id)){toast(t('Client has jobs — cannot delete'));return}del('clients',id);go('clients')}:null})}
A.newClient=()=>formClient(); A.editClient=d=>formClient(d.id);
PAGES.client=()=>{
  const c=by('clients',R.id); if(!c)return empty('Not found'); const os=DB.objects.filter(o=>o.cid===c.id), wa=(c.phone||'').replace(/\D/g,'');
  return `<div class="page"><div class="ph"><a class="back" href="#/clients">←</a><h1>${esc(c.name)}</h1>${chip(stLabel(CL_ST,c.status),stCls[c.status])}</div>
<div class="quick wrap">${btn('newQuote','✉ '+t('New quotation'),`data-cid="${c.id}"`,'pri')}${c.phone?`<a class="btn" href="tel:${esc(c.phone)}">📞</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa}">💬</a>`:''}${btn('qTask','✓ '+t('Task'),`data-cid="${c.id}"`)}${btn('editClient','✎',`data-id="${c.id}"`)}</div>
<div class="chips">${CL_ST.map(([k,l])=>`<button class="chip ${c.status===k?'on':''}" data-a="clStage" data-id="${c.id}" data-s="${k}">${t(l)}</button>`).join('')}</div>
${card('Details',kvs([['Phone',esc(c.phone||'')],['Email',esc(c.email||'')],['Contact / signatory',esc(c.rep||'')],['Address',esc(c.address||'')],['ИНН (companies)',esc(c.inn||'')],['ОКПО (companies)',esc(c.okpo||'')],['Where from',stLabel(SRC,c.source)],['Next contact',c.next?fd(c.next):''],['Notes',esc(c.note||'')]]))}
${card('Jobs',os.length?os.map(objRow).join(''):empty('No jobs yet. Start with a quotation.'),btn('newObjFor','+',`data-cid="${c.id}"`,'sm'))}</div>`;
};
A.clStage=d=>{const c=by('clients',d.id);c.status=d.s;put('clients',c);render(true)};
A.newObjFor=d=>formObject(null,d.cid);
A.newQuote=d=>{const c=by('clients',d.cid);const o=put('objects',{id:uid(),name:c.name,cid:c.id,address:c.address||'',status:'quote',mat:'contractor',prepay:30,warranty:DB.set.warranty,penalty:DB.set.penalty,kpDate:today(),kpValid:14});if(c.status==='lead'||c.status==='talks'){c.status='quote';put('clients',c)}go('object/'+o.id+'?t=estimate')};
PAGES.tasks=()=>{
  const ts=DB.tasks.slice().sort((a,b)=>(a.done-b.done)||((a.due||'9')).localeCompare(b.due||'9'));
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Tasks')}</h1>${btn('qTask','+ '+t('Task'),'','pri')}</div>${ts.length?ts.map(x=>`<div class="row ${x.done?'dim':''}"><label class="chk"><input type="checkbox" data-c="taskDone" data-id="${x.id}" ${x.done?'checked':''}></label><div class="rl" data-a="editTask" data-id="${x.id}"><b>${esc(x.text)}</b><small>${x.due?fd(x.due):''}${x.oid?' · '+esc(oName(x.oid)):''}</small></div>${x.due&&!x.done&&x.due<today()?chip(t('Overdue'),'bad'):''}</div>`).join(''):empty('No tasks. Add calls to make, materials to buy, inspections…')}</div>`;
};
C.taskDone=(el,d)=>{const x=by('tasks',d.id);x.done=el.checked;put('tasks',x);render(true)};
A.editTask=d=>formTask(d.id);
PAGES.safety=()=>{
  const ss=DB.safety.slice().sort((a,b)=>b.date.localeCompare(a.date)), TY={intro:'Introductory',primary:'Primary at workplace',repeat:'Repeat',unplanned:'Unplanned',target:'Targeted'};
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Safety briefings')}</h1>${btn('qBrief','+ '+t('Briefing'),'','pri')}</div>
<div class="quick wrap">${btn('doc','🖨 '+t('Print journal (all jobs)'),'data-k="safety" data-oid=""')}</div><p class="mut">${t('Re-brief people at least every 6 months (check the rules that apply to your type of work).')}</p>
${ss.length?ss.map(s=>`<div class="row" data-a="editBrief" data-id="${s.id}"><div class="rl"><b>${t(TY[s.type]||s.type)}${s.topic?' · '+esc(s.topic):''}</b><small>${fd(s.date)} · ${esc(oName(s.oid))} · ${(s.wids||[]).map(wName).join(', ')}</small></div></div>`).join(''):empty('No briefings logged yet')}</div>`;
};
A.editBrief=d=>formSafety(d.id);
PAGES.price=()=>`<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Price list')}</h1>${btn('newPrice','+ '+t('Item'),'','pri')}</div><p class="mut">${t('Approximate starting prices — edit them to your region and your own costs.')}</p>${DB.price.length?DB.price.slice().sort((a,b)=>a.name.localeCompare(b.name,lang)).map(p=>`<div class="row" data-a="editPrice" data-id="${p.id}"><div class="rl"><b>${esc(p.name)}</b><small>${esc(p.unit)}${p.cost?' · '+t('cost')+' '+fn(p.cost)+' ₽':''}</small></div><div class="rr"><b>${fn(p.price)} ₽</b></div></div>`).join(''):empty('Empty')}</div>`;
function formPrice(id){const p=id?by('price',id):{unit:'м²'};openForm({title:id?'Edit item':'New item',data:p,fields:[{k:'name',l:'Work',t:'text',req:1},{k:'unit',l:'Unit',t:'text',half:1},{k:'price',l:'Price, ₽',t:'num',half:1,req:1},{k:'cost',l:'Your cost, ₽',t:'num'}],onSave:v=>{put('price',Object.assign({},p,v,{id:p.id||uid()}))},onDelete:id?()=>del('price',id):null})}
A.newPrice=()=>formPrice(); A.editPrice=d=>formPrice(d.id);
const GLOSS=[['Договор подряда','Construction (work) contract'],['Подрядчик','Contractor'],['Субподрядчик','Subcontractor'],['Заказчик','Client / customer / owner'],['Генподрядчик','General contractor'],['Объект','Site / project'],['Смета','Estimate / bill of quantities (BOQ)'],['Коммерческое предложение (КП)','Quotation / proposal'],['Локальная смета','Itemized estimate'],['Единичная расценка','Unit rate'],['Накладные расходы','Overheads'],['Сметная прибыль','Profit margin (estimated)'],['Акт о приёмке выполненных работ (КС-2)','Certificate of work completed / work acceptance report'],['Справка о стоимости работ (КС-3)','Payment certificate / interim payment application'],['Акт скрытых работ','Concealed works inspection report'],['Журнал работ (КС-6а)','Work log / site diary'],['Предоплата / аванс','Advance payment / down payment'],['Поэтапная оплата','Progress payments / stage payments'],['Удержание (гарантийное)','Retention'],['Счёт на оплату','Invoice'],['Накладная','Delivery note / waybill'],['Расписка','Receipt (written acknowledgement)'],['Табель учёта рабочего времени','Timesheet'],['Расчётная ведомость','Payroll sheet'],['Ставка','Rate'],['Сдельная оплата','Piece-rate pay'],['Повременная оплата','Time-based pay'],['Бригадир / прораб','Foreman / site manager'],['Разнорабочий','Laborer / general hand'],['Отделочник','Finisher / finishing worker'],['Штукатур','Plasterer'],['Маляр','Painter'],['Плиточник','Tiler'],['Электрик','Electrician'],['Сантехник','Plumber'],['Шпаклёвка','Skim coat / putty'],['Грунтовка','Primer'],['Стяжка пола','Floor screed'],['Гипсокартон (ГКЛ)','Drywall / plasterboard'],['Откосы','Window reveals'],['Демонтаж','Demolition / strip-out'],['Охрана труда','Occupational safety and health (OSH)'],['Инструктаж по охране труда','Safety briefing / induction'],['Вводный / первичный / повторный','Induction / initial / repeat'],['СИЗ','PPE (personal protective equipment)'],['Работы на высоте','Work at height'],['Гарантийный срок','Warranty period'],['Неустойка','Penalty / liquidated damages'],['Непреодолимая сила','Force majeure'],['ИП (индивидуальный предприниматель)','Sole proprietor'],['Самозанятый (НПД)','Self-employed (professional income tax)'],['УСН','Simplified tax system'],['НДС','VAT'],['ИНН','Taxpayer ID (INN)'],['Расчётный счёт','Bank (current) account'],['БИК','Bank ID code (BIK)'],['Дебиторская задолженность','Receivables (client owes you)'],['Кредиторская задолженность','Payables (you owe)'],['Рентабельность','Profit margin']];
PAGES.glossary=()=>`<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Glossary RU ⇄ EN')}</h1></div><div class="filter"><input type="search" placeholder="${t('Search…')}" data-i="gsearch"></div><div id="gl">${GLOSS.map(([a,b])=>`<div class="row gl"><div class="rl"><b>${a}</b><small>${b}</small></div></div>`).join('')}</div></div>`;
C.gsearch=el=>{const q=el.value.toLowerCase();$$('#gl .gl').forEach(r=>r.hidden=q&&!r.textContent.toLowerCase().includes(q))};

/* ================= SETTINGS ================= */
PAGES.settings=()=>{
  const s=DB.set, inp=(k,l,ph,ty)=>`<label class="fl"><span>${t(l)}</span><input data-c="set" data-k="${k}" ${ty==='n'?'inputmode="decimal"':''} value="${esc(s[k]??'')}" placeholder="${esc(ph||'')}"></label>`;
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Settings')}</h1></div>
${card('Appearance',`<div class="swatches">${THEMES.map(([k,l,c])=>`<button class="sw ${theme===k?'on':''}" data-a="setTheme" data-k="${k}"><i><b style="background:${c[0]}"></b><b style="background:${c[1]}"></b><b style="background:${c[2]}"></b></i>${t(l)}</button>`).join('')}</div>`)}
${card('Your company (appears on documents)',`<label class="fl"><span>${t('Form')}</span><select data-c="set" data-k="form"><option value="ip" ${s.form==='ip'?'selected':''}>ИП</option><option value="ooo" ${s.form==='ooo'?'selected':''}>ООО</option><option value="self" ${s.form==='self'?'selected':''}>${t('Self-employed')}</option></select></label>
${inp('company','Full name as on documents','ИП Иванов Иван Иванович')}${inp('director','Signer (full name)','Иванов И. И.')}${inp('city','City for documents','г. Сочи')}${inp('inn','ИНН')}${inp('ogrn','ОГРНИП / ОГРН')}${inp('okpo','ОКПО (for КС-2 / КС-3)')}${inp('okdp','Activity code ОКДП (for КС-2 / КС-3)')}${inp('addr','Address')}${inp('phone','Phone')}${inp('email','Email')}`)}
${card('Bank details (for invoices)',`${inp('bank','Bank name')}${inp('bik','БИК')}${inp('rs','Settlement account (р/с)')}${inp('ks','Correspondent account (к/с)')}`)}
${card('Defaults',`${inp('taxRate','Tax rate on income, %  (reserve estimate)','6','n')}${inp('warranty','Warranty, months','12','n')}${inp('penalty','Penalty, % per day','0.1','n')}${inp('nextInv','Next invoice №','1','n')}${inp('dueDays','Days to pay an invoice','5','n')}<label class="fl"><span>${t('VAT on КС-3')}</span><select data-c="set" data-k="vat">${[['','No VAT'],['5','5%'],['7','7%'],['10','10%'],['20','20%']].map(([v,l])=>`<option value="${v}" ${String(s.vat||'')===v?'selected':''}>${t(l)}</option>`).join('')}</select></label>`)}
${card('Language',`<p>${langPill()}</p><p class="mut">${t('Documents always print in Russian; the app interface switches.')}</p>`)}
${backupCard()}
${card('Account',`<p>${t('Signed in as')} <b>${esc(acct.login)}</b></p><div class="quick wrap">${btn('chPw','🔑 '+t('Change password'))}${btn('logout','⎋ '+t('Sign out'),'','pri')}</div><div class="quick wrap">${btn('sample',t('Load sample data'))}${sampleCount()?btn('removeSample',t('Remove sample data')):''}${btn('eraseData',t('Erase all business data'),'','danger')}${btn('delAcct',t('Delete account'),'','danger')}</div>`)}
<p class="mut c">Foreman v2.1</p></div>`;
};
C.set=(el,d)=>{const k=d.k;let v=el.value.trim();if(['taxRate','warranty','penalty','nextInv','dueDays'].includes(k))v=num(v);DB.set[k]=v;DB.set.u=Date.now();save();toast(t('Saved'))};
A.exportData=async d=>{await exportAll(!!d.p);toast(t('Backup downloaded'))};
A.importData=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const n=await importAll(await i.files[0].text());toast(n+' '+t('records merged'));render(true)}catch(e){toast(t('This file is not a Foreman backup'))}};i.click()};
A.logout=()=>signOut();
A.chPw=()=>openForm({title:'Change password',fields:[{k:'o',l:'Current password',t:'pass'},{k:'n',l:'New password',t:'pass'},{k:'n2',l:'Repeat new password',t:'pass'}],onSave:v=>{if(v.n!==v.n2){toast(t('Passwords do not match.'));return false}changePassword(v.o,v.n).then(()=>{closeModal();toast(t('Password changed'))}).catch(e=>toast(t(e.message==='badpw'?'Wrong password.':'Password must be at least 6 characters, login required.')));return false}});
A.eraseData=()=>askConfirm(t('Erase ALL jobs, clients, crew and money data in this account? This cannot be undone.'),()=>{const s=DB.set;if(s.smp){if(s.smp.co)Object.assign(s,s.smp.prevCo);delete s.smp}s.nextInv=1;s.u=Date.now();DB=emptyDB(acct.name);DB.set=s;seedPrice();save();photoKeys().then(k=>k.forEach(x=>idbReq('readwrite',st=>st.delete(x))));go('home')});
A.delAcct=()=>askConfirm(t('Delete this account and ALL its data from this device?'),()=>deleteAccount());
const sampleCount=()=>COLS.reduce((n,c)=>n+DB[c].filter(x=>x.smp).length,0);
A.removeSample=()=>askConfirm(t('Remove all sample data? Anything you added yourself stays.'),()=>{
  const gone=new Set();COLS.forEach(c=>DB[c].filter(x=>x.smp).forEach(x=>gone.add(x.id)));
  const objs=new Set(DB.objects.filter(o=>gone.has(o.id)).map(o=>o.id)), wrk=new Set(DB.workers.filter(w=>gone.has(w.id)).map(w=>w.id)), cls=new Set(DB.clients.filter(c=>gone.has(c.id)).map(c=>c.id));
  ['works','acts','invoices','time','pays','expenses','incomes','safety','tasks','photos'].forEach(c=>DB[c].slice().forEach(x=>{
    if(gone.has(x.id)||(x.oid&&objs.has(x.oid))||(['time','pays'].includes(c)&&wrk.has(x.wid))){ if(c==='photos')delPhoto(x.id); del(c,x.id) } }));
  DB.safety.forEach(s=>{if(s.wids)s.wids=s.wids.filter(w=>!wrk.has(w))});
  DB.inventory.forEach(i=>{if(i.oid&&objs.has(i.oid))i.oid='';if(i.wid&&wrk.has(i.wid)){i.wid='';i.idate=''}});
  DB.workers.forEach(w=>{if(w.oids)w.oids=w.oids.filter(o=>!objs.has(o));if(w.terms)w.terms=w.terms.filter(x=>!objs.has(x.oid))});
  DB.objects.forEach(o=>{if(o.cid&&cls.has(o.cid))o.cid=''});
  ['workers','objects','clients','inventory'].forEach(c=>DB[c].slice().forEach(x=>{if(gone.has(x.id))del(c,x.id)}));
  const sm=DB.set.smp; if(sm){ if(sm.co) Object.assign(DB.set,sm.prevCo); DB.set.nextInv=sm.inv; delete DB.set.smp; DB.set.u=Date.now() }
  save(); toast(t('Sample data removed')); go('home');
});
A.sample=()=>{loadSample();toast(t('Sample data loaded'));if(location.hash==='#/home')render();else go('home')};

/* ================= photos ================= */
A.addPhoto=d=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.onchange=async()=>{let n=0;for(const f of i.files){try{const url=await shrinkImage(f);const id=uid();await putPhoto(id,url);put('photos',{id,oid:d.oid,date:today(),note:''});n++}catch(e){console.error(e)}}toast(n+' '+t('photos added'));render(true)};i.click()};
A.loadPh=async(d,el)=>{try{const u=await getPhoto(d.id);if(u)el.src=u}catch(e){}};
A.viewPhoto=async d=>{const p=by('photos',d.id);const u=await getPhoto(d.id);if(p&&p.mime==='application/pdf'){openPdf(u,p.name);return}MODAL={};$('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet photo"><img src="${u||''}" alt=""><label class="fl"><span>${t('Note')}</span><input id="pn" value="${esc(p.note||'')}"></label><div class="mbtn"><button class="btn danger" id="pdel">${t('Delete')}</button><span class="sp"></span><button class="btn" data-a="mclose">${t('Close')}</button><button class="btn pri" id="psave">${t('Save')}</button></div></div>`;document.body.classList.add('modal');$('#psave').onclick=()=>{p.note=$('#pn').value;put('photos',p);closeModal();render(true)};$('#pdel').onclick=()=>{delPhoto(p.id);del('photos',p.id);closeModal();render(true)}};

/* ================= price seed & sample ================= */
const PRICE0=[['Демонтаж обоев','м²',80],['Демонтаж плитки','м²',450],['Штукатурка стен по маякам','м²',700],['Шпаклёвка стен под покраску (2 слоя)','м²',450],['Грунтовка стен','м²',70],['Покраска стен (2 слоя)','м²',280],['Покраска потолка (2 слоя)','м²',320],['Оклейка стен обоями','м²',350],['Стяжка пола','м²',600],['Наливной пол','м²',350],['Укладка плитки','м²',1500],['Укладка ламината','м²',450],['Укладка линолеума','м²',300],['Монтаж потолка из ГКЛ','м²',1300],['Монтаж перегородки из ГКЛ','м²',1200],['Установка плинтуса','м.п.',200],['Установка межкомнатной двери','шт',3500],['Отделка откосов','м.п.',600],['Монтаж розетки / выключателя','шт',350],['Монтаж светильника','шт',400],['Прокладка кабеля','м.п.',120],['Монтаж смесителя','шт',1200],['Монтаж унитаза','шт',2500],['Уборка после ремонта','м²',150],['Вывоз мусора','рейс',4000]];
function seedPrice(){if(DB.set.priceSeeded)return;PRICE0.forEach(([name,unit,price])=>DB.price.push({id:uid(),name,unit,price,cost:0,u:Date.now()}));DB.set.priceSeeded=1;save()}
function loadSample(){
  const d=n=>addDays(today(),n), id=()=>uid(), P=(col,o)=>{o.id=o.id||id();o.smp=1;return put(col,o)};
  const s=DB.set, CK=['form','company','director','city','inn','phone','bank','bik','rs','ks'], prevCo={};CK.forEach(k=>prevCo[k]=s[k]);const prevInv=s.nextInv||1,setCo=!s.company; if(!s.company){Object.assign(s,{form:'ip',company:'ИП Ромич Никита (образец)',director:'Ромич Н.',city:'г. Сочи',inn:'230000000000',phone:'+7 900 000-00-00',bank:'АО «Банк» (образец)',bik:'044525000',rs:'40802810000000000000',ks:'30101810000000000000',u:Date.now()})}
  const c1=P('clients',{name:'Иванова Мария Петровна',type:'person',phone:'+7 900 111-22-33',address:'г. Сочи, Курортный пр., 50, кв. 12',status:'signed',source:'ref'});
  const c2=P('clients',{name:'ООО «Бриз»',type:'company',rep:'Сидоров А. В.',inn:'2320123456',phone:'+7 918 222-33-44',address:'г. Сочи, ул. Горького, 8',status:'quote',source:'avito',next:d(-1)});
  P('clients',{name:'Олег Петров',type:'person',phone:'+7 988 555-66-77',status:'lead',source:'social',next:d(2)});
  const o1=P('objects',{name:'Квартира, Курортный 50-12',cid:c1.id,address:'г. Сочи, Курортный пр., 50, кв. 12',status:'active',start:d(-30),end:d(20),cno:'12/2026',cdate:d(-33),mat:'client',prepay:30,warranty:12,penalty:0.1});
  const o2=P('objects',{name:'Офис «Бриз», Горького 8',cid:c2.id,address:'г. Сочи, ул. Горького, 8',status:'quote',mat:'contractor',prepay:30,kpDate:today(),kpValid:14});
  const W=(o,sec,name,unit,qty,price,cost)=>P('works',{oid:o.id,sec,name,unit,qty:o===o1?qty*2:qty,price,cost:cost||0});
  const w=[W(o1,'Кухня','Штукатурка стен по маякам','м²',34,700,420),W(o1,'Кухня','Шпаклёвка стен под покраску (2 слоя)','м²',34,450,250),W(o1,'Кухня','Покраска стен (2 слоя)','м²',34,280,150),W(o1,'Ванная','Укладка плитки','м²',18,1500,900),W(o1,'Ванная','Монтаж унитаза','шт',1,2500,1200),W(o1,'Комната','Стяжка пола','м²',22,600,350),W(o1,'Комната','Укладка ламината','м²',22,450,250),W(o1,'Комната','Установка плинтуса','м.п.',20,200,100),W(o1,'Комната','Покраска потолка (2 слоя)','м²',22,320,170)];
  W(o2,'Офис','Монтаж перегородки из ГКЛ','м²',40,1200,700);W(o2,'Офис','Покраска стен (2 слоя)','м²',120,280,150);W(o2,'Офис','Укладка линолеума','м²',60,300,160);W(o2,'Офис','Монтаж светильника','шт',16,400,150);
  const line=(wk,q)=>({wid:wk.id,sec:wk.sec||'',code:'',name:wk.name,unit:wk.unit,price:wk.price,qty:q*2});
  P('acts',{oid:o1.id,no:1,date:d(-12),from:d(-30),to:d(-13),status:'signed',lines:[line(w[0],34),line(w[1],34),line(w[2],10),line(w[3],0),line(w[4],0),line(w[5],22),line(w[6],0),line(w[7],0),line(w[8],0)]});
  P('acts',{oid:o1.id,no:2,date:d(-1),from:d(-12),to:d(-1),status:'draft',lines:[line(w[0],0),line(w[1],0),line(w[2],24),line(w[3],12),line(w[4],0),line(w[5],0),line(w[6],22),line(w[7],10),line(w[8],0)]});
  const ws=[P('workers',{name:'Сергей Козлов',role:'Маляр-штукатур',payType:'hour',rate:350,phone:'+7 900 100-00-01',active:true,hired:d(-40),med:d(200)}),P('workers',{name:'Андрей Белов',role:'Плиточник',payType:'day',rate:3500,phone:'+7 900 100-00-02',active:true,hired:d(-35),med:d(12)}),P('workers',{name:'Руслан Ахмедов',role:'Разнорабочий',payType:'hour',rate:250,active:true,hired:d(-20)}),P('workers',{name:'Дмитрий Орлов',role:'Электрик',payType:'hour',rate:400,active:false,hired:d(-60)})];
  for(let i=16;i>=1;i--){ if(new Date(d(-i)+'T12:00:00').getDay()===0) continue; P('time',{wid:ws[0].id,oid:o1.id,date:d(-i),units:8,rate:350}); if(i%2) P('time',{wid:ws[1].id,oid:o1.id,date:d(-i),units:1,rate:3500}); if(i<15) P('time',{wid:ws[2].id,oid:o1.id,date:d(-i),units:7,rate:250}); }
  P('pays',{wid:ws[0].id,kind:'advance',amount:15000,date:d(-14),oid:o1.id});P('pays',{wid:ws[0].id,kind:'salary',amount:30000,date:d(-5)});P('pays',{wid:ws[1].id,kind:'advance',amount:20000,date:d(-10)});P('pays',{wid:ws[2].id,kind:'advance',amount:5000,date:d(-7)});P('pays',{wid:ws[2].id,kind:'bonus',amount:1000,date:d(-3),oid:o1.id,note:'За срочную работу'});P('pays',{wid:ws[2].id,kind:'fine',amount:500,date:d(-2),note:'Порча инструмента'});
  P('expenses',{date:d(-28),amount:18400,cat:'materials',oid:o1.id,supplier:'Леруа Мерлен',desc:'Штукатурка, грунтовка'});P('expenses',{date:d(-15),amount:9600,cat:'materials',oid:o1.id,supplier:'Строймаркет',desc:'Шпаклёвка'});P('expenses',{date:d(-9),amount:3200,cat:'transport',oid:o1.id,desc:'Доставка материалов'});P('expenses',{date:d(-6),amount:2400,cat:'fuel',oid:'',desc:'Бензин'});P('expenses',{date:d(-4),amount:4500,cat:'tools',oid:'',supplier:'Инструмент',desc:'Валики, кисти'});P('expenses',{date:d(-3),amount:1500,cat:'ads',oid:'',desc:'Объявление на Авито'});
  P('incomes',{date:d(-33),amount:30000,oid:o1.id,note:'Предоплата 30%'});
  const k1=P('invoices',{oid:o1.id,no:'1',date:d(-33),amount:30000,title:'Предоплата по договору № 12/2026',paid:true,paidDate:d(-33)});
  P('invoices',{oid:o1.id,no:'2',date:d(-11),amount:46000,title:'Оплата работ по акту № 1',paid:false});DB.set.nextInv=3;DB.set.smp={co:setCo,prevCo,inv:prevInv};
  P('safety',{date:d(-40),oid:o1.id,type:'primary',topic:'Работа с электроинструментом, СИЗ',instructor:s.director,wids:[ws[0].id,ws[1].id]});
  P('safety',{date:d(-20),oid:o1.id,type:'primary',topic:'Работы на лестницах и подмостях',instructor:s.director,wids:[ws[2].id]});
  P('tasks',{text:'Позвонить Сидорову по КП',due:d(-1),oid:o2.id,done:false});P('tasks',{text:'Купить плиточный клей',due:d(1),oid:o1.id,done:false});P('tasks',{text:'Подписать акт №1',due:d(3),oid:o1.id,done:false});
  seedPrice(); save();
}
