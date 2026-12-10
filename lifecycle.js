'use strict';
/* ================= job lifecycle (start / finish) + crew planning ================= */
Object.assign(L,{
'Start job':'Начать объект','Resume job':'Возобновить объект','Finish job':'Закончить объект','Reopen job':'Открыть объект заново',
'Before you start':'Перед началом','Closing checklist':'Чек-лист закрытия','Job is in progress':'Объект в работе','Job is finished':'Объект закончен',
'Fill in the job data first':'Сначала заполните данные объекта','Not everything is done yet — see the checklist':'Ещё не всё выполнено — смотрите чек-лист',
'Start this job now?':'Начать этот объект сейчас?','Finish this job? It will be marked as completed.':'Закончить объект? Он будет отмечен как завершённый.','Reopen this job?':'Открыть объект заново?',
'Job started':'Объект начат','Job finished':'Объект закончен','Client chosen':'Выбран клиент','Address filled in':'Указан адрес','Contract № and date':'Номер и дата договора','Estimate is filled in':'Смета заполнена',
'All estimate works are done':'Все работы по смете выполнены','Work':'Работы','Papers':'Документы','Money':'Деньги',
'Contract signed':'Договор подписан','All acts (КС-2) signed':'Все акты (КС-2) подписаны','КС-3 certificate signed':'Справка КС-3 подписана','Handover certificate signed':'Акт приёмки-передачи подписан',
'Everything is billed to the client':'Всё выставлено клиенту актами','Client paid in full':'Клиент оплатил полностью','All invoices are paid':'Все счета оплачены','Crew paid in full':'Бригада оплачена полностью',
'tap to mark as signed':'нажмите, чтобы отметить подписанным','of':'из','works':'работ','Client still owes':'Клиент ещё должен','You still owe':'Вы ещё должны','no acts yet':'актов пока нет','acts not signed':'актов не подписано','not billed yet':'не выставлено','unpaid':'не оплачено',
'Started':'Начат','Finished':'Закончен','Quotation / not started':'Не начат',
'Official':'Официально','Unofficial':'Неофициально','Employment':'Оформление','Employment at my ИП':'Оформление в моём ИП','Not set':'Не указано','Official (employed by my ИП)':'Официально (оформлен в моём ИП)','Unofficial (informal work)':'Неофициально (без оформления)',
'Contract / order №':'Договор / приказ №','Employed since':'Оформлен с','Only if official':'Только если оформлен официально',
'Works on jobs':'Работает на объектах','Assign to jobs':'Назначить на объекты','Jobs':'Объекты','days':'дн.','Not assigned to any job yet':'Пока не назначен ни на один объект','not assigned':'не назначен',
'Work calendar':'Календарь выходов','Mark several days':'Отметить несколько дней','Worked on':'Работал на объекте','Add another job this day':'Добавить ещё объект в этот день','Close':'Закрыть',
'From':'С','To':'По','Per day':'За день','Skip Sundays':'Пропустить воскресенья','Days marked':'Дней отмечено','Job for these days':'Объект на эти дни','Total':'Итого','Hours / days / pieces':'Часы / дни / штуки',
'Crew on this job':'Бригада на объекте','Assign crew':'Назначить бригаду','Assigned crew':'Назначенные люди','No crew assigned to this job yet':'На объект пока никто не назначен','Official only':'Только оформленные','Everyone':'Все','On job':'На объекте','All jobs ':'Все объекты',
'Day':'День','this job':'этот объект','Days worked':'Отработано дней','Done':'Выполнено','Reopen':'Открыть заново'
});
const DOCSET=[['contract','Contract signed'],['ks3','КС-3 certificate signed'],['handover','Handover certificate signed']];
const okMark=ok=>ok?'<span class="pos">✓</span>':'<span class="neg">✗</span>';
function startCheck(o){
  return [['Client chosen',!!o.cid],['Address filled in',!!(o.address||'').trim()],['Contract № and date',!!(o.cno&&o.cdate)],['Estimate is filled in',worksOf(o.id).length>0]].map(([l,ok])=>({l,ok}));
}
function workerOwedOn(oid){      // per-job: what this job earned for the worker minus what was paid with this job selected
  const ids=new Set(DB.time.filter(e=>e.oid===oid).map(e=>e.wid)); DB.pays.filter(p=>p.oid===oid).forEach(p=>ids.add(p.wid)); DB.workers.forEach(w=>{if((w.terms||[]).some(x=>x.oid===oid))ids.add(w.id)});
  return [...ids].map(id=>{const w=by('workers',id);return w&&{w,bal:workerJobBal(w,oid).bal}}).filter(x=>x&&x.bal>0.5);
}
function closeCheck(o){
  const ws=worksOf(o.id), f=objFin(o.id), as=actsOf(o.id), dc=o.docs||{}, out=[];
  const undone=ws.filter(w=>doneQty(w.id)<w.qty-1e-6);
  out.push({g:'Work',l:'All estimate works are done',ok:ws.length>0&&undone.length===0,d:ws.length?`${ws.length-undone.length} ${t('of')} ${ws.length} ${t('works')}`:t('Estimate is filled in')});
  out.push({g:'Papers',l:'Contract signed',ok:!!dc.contract,doc:'contract'});
  const unsigned=as.filter(a=>a.status!=='signed');
  out.push({g:'Papers',l:'All acts (КС-2) signed',ok:as.length>0&&unsigned.length===0,d:as.length?(unsigned.length?`${unsigned.length} ${t('acts not signed')}`:''):t('no acts yet')});
  out.push({g:'Papers',l:'КС-3 certificate signed',ok:!!dc.ks3,doc:'ks3'});
  out.push({g:'Papers',l:'Handover certificate signed',ok:!!dc.handover,doc:'handover'});
  out.push({g:'Money',l:'Everything is billed to the client',ok:f.contract>0&&f.billed>=f.contract-1,d:f.billed<f.contract-1?`${t('not billed yet')}: ${fm(f.contract-f.billed)}`:''});
  out.push({g:'Money',l:'Client paid in full',ok:f.billed>0&&f.owed<=0.5,d:f.owed>0.5?`${t('Client still owes')} ${fm(f.owed)}`:''});
  const un=DB.invoices.filter(i=>i.oid===o.id&&!i.paid);
  out.push({g:'Money',l:'All invoices are paid',ok:un.length===0,d:un.length?`${un.length} ${t('unpaid')}`:''});
  const ow=workerOwedOn(o.id);
  out.push({g:'Money',l:'Crew paid in full',ok:ow.length===0,d:ow.map(x=>`${x.w.name} ${fm(x.bal)}`).join(', ')});
  return out;
}
function lifecycleCard(o){
  const st=o.status;
  if(st==='lost') return '';
  if(st==='done'){
    return card('Job is finished',`<p class="mut">${t('Finished')}: ${o.finished?fd(o.finished):''}</p>${forcedBlock(o)}<div class="quick wrap">${btn('reopenObj',t('Reopen job'),`data-id="${o.id}"`,'sm')}${archBtn(o)}${btn('doc','🖨 '+t('Job report'),`data-k="jobrep" data-oid="${o.id}"`,'sm')}</div>`);
  }
  if(st==='quote'||st==='paused'){
    const c=startCheck(o), all=c.every(x=>x.ok);
    return card('Before you start',`${c.map(x=>`<div class="row" style="cursor:default"><div class="rl"><b>${t(x.l)}</b></div><div class="rr">${okMark(x.ok)}</div></div>`).join('')}<div class="quick">${btn('startObj',t(st==='paused'?'Resume job':'Start job'),`data-id="${o.id}"`,all?'pri':'')}${all?'':btn('editObj',t('Edit'),`data-id="${o.id}"`,'sm')}</div>`);
  }
  const c=closeCheck(o), n=c.filter(x=>x.ok).length, all=n===c.length;
  let h='',g='';
  c.forEach(x=>{
    if(x.g!==g){g=x.g;h+=`<div class="sub">${t(g)}</div>`}
    const tap=x.doc?` data-a="toggleDoc" data-id="${o.id}" data-k="${x.doc}"`:'';
    h+=`<div class="row"${tap}${x.doc?'':' style="cursor:default"'}><div class="rl"><b>${t(x.l)}</b>${x.d?`<small>${esc(x.d)}</small>`:(x.doc&&!x.ok?`<small>${t('tap to mark as signed')}</small>`:'')}</div><div class="rr">${okMark(x.ok)}</div></div>`;
  });
  return card('Closing checklist',`<div class="bar big"><i style="width:${Math.round(n/c.length*100)}%"></i></div><p class="mut">${n} ${t('of')} ${c.length}</p>${h}<div class="quick">${btn('finishObj',t('Finish job'),`data-id="${o.id}"`,all?'pri':'')}${btn('startObj',t('Pause'),`data-id="${o.id}" data-pause="1"`,'sm')}${all?'':btn('finishAnyway',t('Finish anyway…'),`data-id="${o.id}"`,'sm')}</div>`);
}
Object.assign(L,{'Pause':'Приостановить','You owe':'Вы должны','Paid up':'Рассчитан'});
A.startObj=d=>{
  const o=by('objects',d.id);
  if(d.pause){put('objects',Object.assign({},o,{status:'paused'}));render(true);return}
  if(!startCheck(o).every(x=>x.ok)){toast(t('Fill in the job data first'));return}
  askConfirm(t('Start this job now?'),()=>{put('objects',Object.assign({},o,{status:'active',started:o.started||today(),start:o.start||today()}));toast(t('Job started'))});
};
A.finishObj=d=>{
  const o=by('objects',d.id);
  if(!closeCheck(o).every(x=>x.ok)){toast(t('Not everything is done yet — see the checklist'));return}
  askConfirm(t('Finish this job? It will be marked as completed.'),()=>{put('objects',Object.assign({},o,{status:'done',finished:today()}));toast(t('Job finished'))});
};
A.reopenObj=d=>{const o=by('objects',d.id);askConfirm(t('Reopen this job?'),()=>{const n=Object.assign({},o,{status:'active',finished:'',archived:false});delete n.forced;put('objects',n)})};
A.toggleDoc=d=>{const o=by('objects',d.id),dc=Object.assign({},o.docs||{});dc[d.k]=!dc[d.k];put('objects',Object.assign({},o,{docs:dc}));render(true)};
const objStatusField=o=>{
  if(o.status==='done') return [];
  const opts=o.status==='active'||o.status==='paused'?['active','paused']:['quote','lost'];
  return [{k:'status',l:'Status',t:'sel',o:()=>OBJ_ST.filter(x=>opts.includes(x[0])).map(([a,b])=>[a,t(b)]),half:1}];
};

/* ---------- employment ---------- */
const empChip=w=>w.emp==='official'?chip(t('Official'),'ok'):w.emp==='unofficial'?chip(t('Unofficial'),'mute'):'';

/* ---------- crew <-> jobs ---------- */
const assignedTo=oid=>DB.workers.filter(w=>(w.oids||[]).includes(oid));
function jobOptsFor(w){   // jobs the worker is assigned to first
  const mine=(w.oids||[]).map(id=>by('objects',id)).filter(o=>o&&o.status!=='done'&&o.status!=='lost');
  const rest=DB.objects.filter(o=>!mine.includes(o)&&o.status!=='lost');
  return [...mine.map(o=>[o.id,'★ '+o.name]),...rest.map(o=>[o.id,o.name]),['',t('General / overhead')]];
}
const objHue=id=>{const i=Math.max(0,DB.objects.findIndex(o=>o.id===id));return [210,150,30,280,0,180,50,320,100,240][i%10]};
const dayUnits=w=>w.payType==='piece'?'':w.payType==='day'?1:8;
function workerPlan(w){
  const jobs=new Map(); (w.oids||[]).forEach(id=>jobs.set(id,{days:new Set(),u:0}));
  DB.time.filter(e=>e.wid===w.id&&e.oid).forEach(e=>{const j=jobs.get(e.oid)||{days:new Set(),u:0};j.days.add(e.date);j.u+=e.units;jobs.set(e.oid,j)});
  const rows=[...jobs.entries()].map(([id,j])=>{const o=by('objects',id);if(!o)return '';const mine=(w.oids||[]).includes(id);
    return `<a class="row" href="#/object/${id}"><span style="width:10px;height:10px;border-radius:50%;background:hsl(${objHue(id)} 70% 50%);flex:none"></span><div class="rl"><b>${esc(o.name)}</b><small>${j.days.size} ${t('days')} · ${fq(j.u)} ${unitLabel(w)}${mine?'':' · '+t('not assigned')}</small></div><div class="rr">${chip(stLabel(OBJ_ST,o.status),stCls[o.status])}</div></a>`}).join('');
  const cm=R.q.cm||today().slice(0,7), [y,m]=cm.split('-').map(Number), nd=new Date(y,m,0).getDate(), first=(new Date(y,m-1,1).getDay()+6)%7;
  const prev=iso(new Date(y,m-2,15)).slice(0,7), next=iso(new Date(y,m,15)).slice(0,7), loc=lang==='ru'?'ru':'en';
  const wd=[0,1,2,3,4,5,6].map(i=>new Intl.DateTimeFormat(loc,{weekday:'short'}).format(new Date(2024,0,1+i)));
  const mon=new Intl.DateTimeFormat(loc,{month:'long',year:'numeric'}).format(new Date(y,m-1,1));
  let cells='<div class="wcal">'+wd.map(x=>`<div class="wh">${x}</div>`).join('')+'<div></div>'.repeat(first);
  const used=new Set(); let tot=0, dd=0;
  for(let d=1;d<=nd;d++){
    const ds=`${cm}-${String(d).padStart(2,'0')}`, es=DB.time.filter(e=>e.wid===w.id&&e.date===ds), u=sum(es,e=>e.units); es.forEach(e=>used.add(e.oid||''));
    if(es.length){tot+=u;dd++}
    const bg=es.length?(es.length>1?`linear-gradient(135deg,${es.map((e,i)=>`hsla(${objHue(e.oid)},70%,50%,.45) ${Math.round(i/es.length*100)}% ${Math.round((i+1)/es.length*100)}%`).join(',')})`:`hsla(${objHue(es[0].oid)},70%,50%,.4)`):'';
    cells+=`<div class="d${ds===today()?' td':''}" data-a="wDay" data-wid="${w.id}" data-date="${ds}"${bg?` style="background:${bg}"`:''}><span>${d}</span>${es.length?`<b>${fq(u)}</b>`:''}</div>`;
  }
  cells+='</div>';
  const legend=[...used].map(id=>`<span class="lg"><i style="background:hsl(${objHue(id)} 70% 50%)"></i>${esc(id?oName(id):t('General / overhead'))}</span>`).join('');
  return card('Works on jobs',(rows||`<p class="mut">${t('Not assigned to any job yet')}</p>`)+`<div class="quick">${btn('wAssign',t('Assign to jobs'),`data-wid="${w.id}"`,'pri')}</div>`)+
  card('Work calendar',`<div class="calnav"><a class="btn sm" href="#/worker/${w.id}?cm=${prev}">←</a><b>${mon}</b><a class="btn sm" href="#/worker/${w.id}?cm=${next}">→</a></div>${cells}<div class="legend">${legend}</div><p class="mut">${t('Days worked')}: ${dd} · ${t('Total')}: ${fq(tot)} ${unitLabel(w)}</p><div class="quick">${btn('wMark',t('Mark several days'),`data-wid="${w.id}"`)}</div>`);
}
A.wAssign=d=>{const w=by('workers',d.wid);
  openForm({title:'Assign to jobs',data:{oids:w.oids||[]},fields:[{k:'oids',l:'Jobs',t:'multi',o:DB.objects.filter(o=>(o.status!=='done'&&o.status!=='lost')||(w.oids||[]).includes(o.id)).map(o=>[o.id,o.name])}],
    onSave:v=>{put('workers',Object.assign({},w,{oids:v.oids}))}})};
A.wAssignObj=d=>{const o=by('objects',d.id);
  openForm({title:'Assign crew',data:{ids:assignedTo(o.id).map(w=>w.id)},fields:[{k:'ids',l:'Assigned crew',t:'multi',o:DB.workers.filter(w=>isAct(w)||(w.oids||[]).includes(o.id)).map(w=>[w.id,w.name])}],
    onSave:v=>{DB.workers.forEach(w=>{const has=(w.oids||[]).includes(o.id),want=v.ids.includes(w.id);if(has!==want)put('workers',Object.assign({},w,{oids:want?[...(w.oids||[]),o.id]:(w.oids||[]).filter(x=>x!==o.id)}))})}})};
function formDayAdd(wid,date,oid){const w=by('workers',wid);
  openForm({title:'Worked on',data:{oid:oid||'',units:dayUnits(w),note:''},fields:[{k:'oid',l:'Job',t:'sel',o:()=>jobOptsFor(w)},{k:'units',l:'Hours / days / pieces',t:'num',req:1,half:1},{k:'note',l:'Note',t:'text',half:1}],
    extra:`<small>${esc(w.name)} · ${fd(date)}</small>`,
    onSave:v=>{put('time',Object.assign({id:uid(),wid,oid:v.oid,date,units:v.units,note:v.note||''},rateFor(w,v.oid,date)))}})}
A.wDay=d=>{
  const w=by('workers',d.wid), es=DB.time.filter(e=>e.wid===w.id&&e.date===d.date);
  if(!es.length){formDayAdd(w.id,d.date,(w.oids||[])[0]);return}
  openForm({title:'Day',data:{},fields:[],saveLabel:'Close',extra:`<p><b>${esc(w.name)}</b> · ${fd(d.date)}</p>${es.map(timeRow).join('')}<div class="quick">${btn('wDayAdd',t('Add another job this day'),`data-wid="${w.id}" data-date="${d.date}"`,'sm')}</div>`,onSave:()=>{}});
};
A.wDayAdd=d=>formDayAdd(d.wid,d.date,'');
A.wMark=d=>{const w=by('workers',d.wid), td=today();
  openForm({title:'Mark several days',data:{oid:(w.oids||[])[0]||'',from:td,to:td,units:dayUnits(w),skip:true},fields:[{k:'oid',l:'Job for these days',t:'sel',o:()=>jobOptsFor(w)},{k:'from',l:'From',t:'date',half:1},{k:'to',l:'To',t:'date',half:1},{k:'units',l:'Per day',t:'num',half:1,req:1},{k:'skip',l:'Skip Sundays',t:'chk'}],
    onSave:v=>{let n=0,ds=v.from||td;const end=v.to||ds;
      for(let i=0;i<92&&ds<=end;i++,ds=addDays(ds,1)){
        if(v.skip&&new Date(ds+'T12:00:00').getDay()===0) continue;
        if(DB.time.some(e=>e.wid===w.id&&e.date===ds&&(e.oid||'')===(v.oid||''))) continue;
        put('time',Object.assign({id:uid(),wid:w.id,oid:v.oid,date:ds,units:v.units,note:''},rateFor(w,v.oid,ds)));n++;
      }
      toast(t('Days marked')+': '+n)}})};
function jobCrewCard(o){
  const ids=new Set(assignedTo(o.id).map(w=>w.id)); DB.time.filter(e=>e.oid===o.id).forEach(e=>ids.add(e.wid));
  const rows=[...ids].map(id=>by('workers',id)).filter(Boolean).map(w=>{const es=DB.time.filter(e=>e.wid===w.id&&e.oid===o.id),jb=workerJobBal(w,o.id);
    return `<div class="row" style="cursor:default"><a class="rl" href="#/worker/${w.id}" style="color:inherit"><b>${esc(w.name)} ${empChip(w)}</b><small>${esc(w.role||'')} · ${new Set(es.map(e=>e.date)).size} ${t('days')} · ${fq(sum(es,e=>e.units))} ${unitLabel(w)}</small></a><div class="rr"><small>${jb.bal>0.5?t('You owe'):t('Paid up')}</small><b class="${jb.bal>0.5?'warnt':''}">${fm(Math.max(0,jb.bal))}</b><span class="mini">${btn('payWorker','₽',`data-wid="${w.id}" data-kind="advance" data-oid="${o.id}"`,'sm')}</span></div></div>`}).join('');
  return card('Crew on this job',(rows||`<p class="mut">${t('No crew assigned to this job yet')}</p>`)+`<div class="quick">${btn('wAssignObj',t('Assign crew'),`data-id="${o.id}"`)}${btn('qHours','⏱ '+t('Log hours'),`data-oid="${o.id}"`)}</div>`);
}
function crewFiltered(){
  const e=R.q.e||'', j=R.q.j||'';
  return DB.workers.filter(w=>(e==='archive'?!!w.archived:(!w.archived&&(!e||w.emp===e)))&&(!j||(w.oids||[]).includes(j)||DB.time.some(x=>x.wid===w.id&&x.oid===j)));
}
function crewBar(){
  const e=R.q.e||'', j=R.q.j||'', q=(k,v)=>'#/people?'+new URLSearchParams(Object.assign({},R.q,{t:'crew',[k]:v}));
  const live=DB.workers.filter(w=>!w.archived), nOff=live.filter(w=>w.emp==='official').length, nUn=live.filter(w=>w.emp==='unofficial').length, nAr=DB.workers.length-live.length;
  return `<div class="chips">${[['','Everyone',live.length],['official','Official',nOff],['unofficial','Unofficial',nUn],['archive','Archive',nAr]].map(([k,l,n])=>`<a class="chip ${e===k?'on':''}" href="${q('e',k)}">${t(l)} · ${n}</a>`).join('')}</div>`+
  (DB.objects.length?`<div class="filter"><select data-c="crewJob">${[['',t('All jobs')],...DB.objects.filter(o=>o.status!=='lost').map(o=>[o.id,t('On job')+': '+o.name])].map(([a,b])=>`<option value="${esc(a)}"${a===j?' selected':''}>${esc(b)}</option>`).join('')}</select></div>`:'');
}
C.crewJob=el=>{const q=Object.assign({},R.q,{t:'crew',j:el.value});location.hash='#/people?'+new URLSearchParams(q)};
