'use strict';
/* ================= v3.0: Work speed (how long a job takes for my crew) + Material prices (stores compared by hand) ================= */
['wtypes','mgroups','mitems'].forEach(c=>{if(!COLS.includes(c))COLS.push(c)});

Object.assign(L,{
/* menu */
'Work speed':'Скорость работ','How long a job takes for your crew':'За сколько дней бригада сделает работу','Material prices':'Цены на материалы','Compare stores, delivery and terms':'Сравнение магазинов, доставки и условий',
/* speed page */
'Work hours':'Часов работы','Working days':'Рабочих дней','Finish':'Окончание','Plan':'План','Start':'Начало','Who works':'Кто работает','Pick the workers who will do this plan':'Отметьте работников, которые будут делать этот план',
'Add work to the plan':'Добавить работу в план','Edit plan line':'Изменить строку плана','Work type':'Вид работы','Quantity':'Количество','+ Work':'+ Работа','From a job':'Из объекта','Clear plan':'Очистить план','Clear the whole plan?':'Очистить весь план?',
'Choose the crew first':'Сначала выберите бригаду','No rate for:':'Нет нормы для:','Set a rate in “Work types” below':'Укажите норму в «Видах работ» ниже','Add work types first':'Сначала добавьте виды работ',
'The plan is empty. Add works and pick the crew — you will see days and a finish date.':'План пуст. Добавьте работы и выберите бригаду — появятся дни и дата окончания.','h':'ч','days':'дн.',
'Crew speed':'Скорость бригады','1 = average worker, 1.2 = 20% faster, 0.8 = 20% slower':'1 = средний работник, 1,2 = на 20% быстрее, 0,8 = на 20% медленнее','Speed of this worker':'Скорость работника','Speed (1 = average)':'Скорость (1 = средний)',
'Work types':'Виды работ','Rate = how much an average worker does in one hour.':'Норма = сколько делает средний работник за один час.','+ Work type':'+ Вид работы','From price list':'Из прайса','Added from the price list':'Добавлено из прайса','Nothing new in the price list':'В прайсе нет новых работ',
'New work type':'Новый вид работы','Edit work type':'Изменить вид работы','Name':'Название','Unit':'Единица','Rate per worker-hour':'Норма на человеко-час','e.g. 1.5 m² per hour for plastering':'например, 1,5 м² в час для штукатурки','Use my own logged results when there are any':'Брать мои записанные результаты, если они есть',
'no rate':'нет нормы','my results':'мои результаты','set by hand':'задана вручную','per worker-hour':'на человеко-час','Results logged':'Записано результатов','Log a finished job':'Записать результат','Log a result':'Записать результат','Quantity done':'Сделано (кол-во)','Worker-hours spent (all workers together)':'Затрачено человеко-часов (всеми вместе)','Who did it (optional, adjusts for their speed)':'Кто делал (необязательно, учитывает скорость)',
'Note':'Заметка','Date':'Дата','Real speed (average)':'Реальная скорость (в среднем)','Your own results':'Ваши результаты','No results logged yet. After a job, log how much was done and how many worker-hours it took — the app learns your real speed.':'Результатов пока нет. После работы запишите, сколько сделано и сколько человеко-часов ушло — приложение узнает вашу реальную скорость.',
'Delete this result?':'Удалить этот результат?','Planning settings':'Настройки планирования','Hours in a working day':'Часов в рабочем дне','Working days per week':'Рабочих дней в неделю','7, 6 (Sunday off) or 5 (weekends off)':'7, 6 (воскресенье выходной) или 5 (выходные)','Take works from a job':'Взять работы из объекта','Job':'Объект','Replace the current plan':'Заменить текущий план','Added':'Добавлено','works without a matching work type':'работ без подходящего вида','This job has no works':'В этом объекте нет работ','No jobs yet':'Объектов пока нет',
'Planning is only as good as the rates: log real results after each job.':'План настолько точен, насколько точны нормы: записывайте реальные результаты после каждой работы.',
/* materials */
'Prices are typed in by you after calling or visiting the stores. The app compares them, it does not read shop websites.':'Цены вводите вы — после звонка или визита в магазин. Приложение сравнивает их, но сайты магазинов само не читает.',
'All':'Все','+ Group':'+ Группа','+ Material':'+ Материал','New group':'Новая группа','Rename group':'Переименовать группу','Group name':'Название группы','e.g. Plaster and putty':'например, Штукатурка и шпатлёвка','Delete group':'Удалить группу','Move or delete its materials first':'Сначала перенесите или удалите материалы группы','Delete this group?':'Удалить эту группу?',
'Add a group first (cement, drywall, paint…)':'Сначала создайте группу (цемент, гипсокартон, краска…)','Search materials…':'Поиск материалов…','No materials here yet.':'Материалов пока нет.','Group':'Группа','Material':'Материал','New material':'Новый материал','Edit material':'Изменить материал','Need (quantity)':'Нужно (кол-во)','Set the quantity so the totals include delivery':'Укажите количество — итоги будут с учётом доставки',
'no quotes':'нет предложений','quotes':'предложений','best':'лучшее','old prices':'цены устарели','Copy list':'Копировать список','Copied':'Скопировано','Nothing to copy':'Нечего копировать','Shopping list':'Список покупок','Best offer':'Лучшее предложение',
'Offers':'Предложения','+ Offer':'+ Предложение','New offer':'Новое предложение','Edit offer':'Изменить предложение','Store / supplier':'Магазин / поставщик','Price per unit, ₽':'Цена за единицу, ₽','Delivery, ₽':'Доставка, ₽','Free delivery from, ₽':'Бесплатная доставка от, ₽','Delivery time, days':'Срок доставки, дней','Minimum order (units)':'Минимальный заказ (ед.)','Checked on':'Проверено','Link to the page (optional)':'Ссылка на страницу (необязательно)','Set the date to today (prices re-checked)':'Поставить сегодняшнюю дату (цены перепроверены)',
'cheapest':'дешевле всех','fastest':'быстрее всех','free delivery':'доставка бесплатно','delivery':'доставка','min order':'мин. заказ','below the minimum order — total counts the minimum':'меньше минимального заказа — в итоге учтён минимум','checked':'проверено','days ago':'дн. назад','today':'сегодня','was':'было','pickup':'самовывоз','per unit':'за единицу','total':'итого','Open page':'Открыть страницу','Add the first offer: call or visit a store and type in the price.':'Добавьте первое предложение: позвоните или зайдите в магазин и введите цену.','Prices older than (days)':'Цены старше (дней)','are marked as old':'считаются устаревшими','Material settings':'Настройки материалов','Delete':'Удалить','units':'ед.'
});

(function(){
  const st=document.createElement('style');
  st.textContent=`.sp-in{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surf);color:inherit;font:inherit;box-sizing:border-box}
.sp-ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0}.sp-ctl label{font-size:13px;color:var(--mut)}
.sp-chip{cursor:pointer;text-decoration:none}.sp-chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.q-best{border-left:4px solid var(--ok);padding-left:10px}.q-old{opacity:.8}.q-old .age{color:var(--warn);font-weight:600}
.badge2{display:inline-block;font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:99px;border:1px solid currentColor;margin-right:4px;white-space:nowrap}
.badge2.ok{color:var(--ok)}.badge2.warn{color:var(--warn)}.badge2.mut{color:var(--mut)}
.rl .sub{display:block;color:var(--mut);font-size:12.5px;overflow-wrap:anywhere}
.mini-note{font-size:12.5px;color:var(--mut);margin:6px 0}`;
  document.head.appendChild(st);
})();

/* ---------- shared helpers ---------- */
const setSet=(k,v)=>{DB.set[k]=v;DB.set.u=Date.now();save()};
const hpd=()=>DB.set.hpd>0?DB.set.hpd:8, dpw=()=>DB.set.dpw>0?DB.set.dpw:6;
const wSpd=wid=>{const v=(DB.set.wspd||{})[wid];return v>0?v:1};
const crewAct=()=>DB.workers.filter(isAct).sort((a,b)=>a.name.localeCompare(b.name,lang));
const nameSort=(a,b)=>a.name.localeCompare(b.name,lang);
const r1=n=>Math.round((+n||0)*10)/10;
const r2n=n=>Math.round((+n||0)*100)/100;
const ageDays=ds=>ds?Math.max(0,Math.floor((Date.parse(today())-Date.parse(ds))/864e5)):9999;
const dOff=ds=>{const d=new Date(ds+'T12:00:00').getDay(),w=dpw();return w>=7?false:(w===6?d===0:(d===0||d===6))};
function addWorkdays(start,n){let d=start,left=n,guard=0;while(guard++<4000){if(!dOff(d)){left--;if(left<=0)return d}d=addDays(d,1)}return d}
const httpUrl=u=>/^https?:\/\//i.test(u)?u:'https://'+u;

/* ================= WORK SPEED ================= */
function wtActual(wt){const g=wt.logs||[],h=sum(g,x=>x.nh||0);return h>0?sum(g,x=>x.qty||0)/h:0}
function wtRate(wt){const a=wtActual(wt);return(wt.useActual&&a>0)?a:(wt.rate||0)}
function wtSource(wt){const a=wtActual(wt);return(wt.useActual&&a>0)?'my results':((wt.rate||0)>0?'set by hand':'no rate')}
const getPlan=()=>{const p=DB.set.wplan||{};return{lines:p.lines||[],crew:p.crew||[],start:p.start||today()}};
const savePlan=p=>setSet('wplan',p);
function planCalc(){
  const p=getPlan(), crew=p.crew.filter(id=>{const w=by('workers',id);return w&&isAct(w)}), f=sum(crew,id=>wSpd(id));
  let hours=0; const missing=[];
  const rows=p.lines.map(l=>{const wt=by('wtypes',l.tid),r=wt?wtRate(wt):0;let h=0;
    if(wt&&r>0&&f>0)h=l.qty/(r*f);else if(!wt||!(r>0))missing.push(wt?wt.name:'?');
    hours+=h;return{l,wt,r,h}});
  const days=hours>0?Math.ceil(hours/hpd()-1e-9):0;
  return{p,crew,f,rows,hours,days,end:days?addWorkdays(p.start,days):'',missing:[...new Set(missing)]};
}
PAGES.speed=()=>{
  const c=planCalc(), p=c.p, ppl=crewAct(), wts=DB.wtypes.slice().sort(nameSort);
  const tiles=`<div class="tiles t3"><div class="tile"><small>${t('Work hours')}</small><b>${c.hours?fn(r1(c.hours)):'—'}</b></div><div class="tile"><small>${t('Working days')}</small><b>${c.days||'—'}</b></div><div class="tile"><small>${t('Finish')}</small><b>${c.end?c.end.slice(8)+'.'+c.end.slice(5,7)+'.'+c.end.slice(2,4):'—'}</b></div></div>`;
  const warn=[];
  if(p.lines.length&&!c.crew.length)warn.push(t('Choose the crew first'));
  if(c.missing.length)warn.push(t('No rate for:')+' '+c.missing.map(esc).join(', ')+'. '+t('Set a rate in “Work types” below'));
  const planCard=card('Plan',`
<div class="sp-ctl"><label>${t('Start')}</label><input class="sp-in" style="width:auto" type="date" value="${esc(p.start)}" data-c="plStart"></div>
<p class="mini-note">${t('Pick the workers who will do this plan')}</p>
<div class="chips">${ppl.length?ppl.map(w=>`<a href="#" class="chip sp-chip ${p.crew.includes(w.id)?'on':''}" data-a="plCrew" data-id="${w.id}">${esc(w.name)} ×${fn(wSpd(w.id))}</a>`).join(''):`<span class="mut">—</span>`}</div>
${warn.length?`<div class="warnbox">${warn.map(x=>`<div>${x}</div>`).join('')}</div>`:''}
${c.rows.length?c.rows.map(x=>`<div class="row" data-a="plEdit" data-id="${x.l.id}"><div class="rl"><b>${esc(x.wt?x.wt.name:'?')}</b><small>${fn(x.l.qty)} ${esc(x.wt?x.wt.unit:'')}</small></div><div class="rr"><b>${x.h?fn(r1(x.h))+' '+t('h'):'—'}</b></div></div>`).join(''):`<p class="mut">${t('The plan is empty. Add works and pick the crew — you will see days and a finish date.')}</p>`}
<div class="quick wrap">${btn('plAdd',t('+ Work'),'','pri')}${btn('plJob',t('From a job'))}${p.lines.length?btn('plClear',t('Clear plan'),'','danger'):''}</div>`);
  const crewCard=card('Crew speed',`<p class="mini-note">${t('1 = average worker, 1.2 = 20% faster, 0.8 = 20% slower')}</p>${ppl.length?ppl.map(w=>`<div class="row" data-a="spdEdit" data-id="${w.id}"><div class="rl"><b>${esc(w.name)}</b><small>${esc(w.role||'')}</small></div><div class="rr"><b>×${fn(wSpd(w.id))}</b></div></div>`).join(''):empty('Empty')}`);
  const wtCard=card('Work types',`<p class="mini-note">${t('Rate = how much an average worker does in one hour.')}</p>${wts.length?wts.map(w=>{const r=wtRate(w);return `<a class="row" href="#/wtype/${w.id}"><div class="rl"><b>${esc(w.name)}</b><small>${t(wtSource(w))}${(w.logs||[]).length?' · '+(w.logs||[]).length+' '+t('Results logged').toLowerCase():''}</small></div><div class="rr"><b class="${r>0?'':'warnt'}">${r>0?fn(r2n(r))+' '+esc(w.unit)+'/'+t('h'):t('no rate')}</b></div></a>`}).join(''):empty('Add work types first')}
<div class="quick wrap">${btn('newWt',t('+ Work type'),'','pri')}${btn('wtFromPrice',t('From price list'))}</div>`);
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Work speed')}</h1>${btn('speedSet','⚙','','sm')}</div>${tiles}${planCard}${crewCard}${wtCard}<p class="mini-note">${t('Planning is only as good as the rates: log real results after each job.')} · ${hpd()} ${t('h')} × ${dpw()}</p></div>`;
};
C.plStart=el=>{const p=getPlan();p.start=el.value||today();savePlan(p);render(true)};
A.plCrew=d=>{const p=getPlan();p.crew=p.crew.includes(d.id)?p.crew.filter(x=>x!==d.id):[...p.crew,d.id];savePlan(p);render(true)};
function formLine(id){
  if(!DB.wtypes.length){toast(t('Add work types first'));return}
  const p=getPlan(),l=id?p.lines.find(x=>x.id===id):{tid:DB.wtypes[0].id,qty:''};
  openForm({title:id?'Edit plan line':'Add work to the plan',data:l,fields:[{k:'tid',l:'Work type',t:'sel',o:()=>DB.wtypes.slice().sort(nameSort).map(w=>[w.id,w.name+' ('+w.unit+')'])},{k:'qty',l:'Quantity',t:'num',req:1}],
    onSave:v=>{const q=getPlan();if(id){q.lines=q.lines.map(x=>x.id===id?Object.assign({},x,{tid:v.tid,qty:v.qty}):x)}else q.lines=[...q.lines,{id:uid(),tid:v.tid,qty:v.qty}];savePlan(q)},
    onDelete:id?()=>{const q=getPlan();q.lines=q.lines.filter(x=>x.id!==id);savePlan(q)}:null});
}
A.plAdd=()=>formLine(); A.plEdit=d=>formLine(d.id);
A.plClear=()=>askConfirm(t('Clear the whole plan?'),()=>{const p=getPlan();p.lines=[];savePlan(p);render(true)});
const wtMatch=name=>{const n=String(name||'').toLowerCase().trim();if(!n)return null;let best=null;DB.wtypes.forEach(w=>{const m=w.name.toLowerCase().trim();if(m&&(m===n||n.includes(m)||m.includes(n))&&(!best||m.length>best.name.length))best=w});return best};
A.plJob=()=>{
  if(!DB.objects.length){toast(t('No jobs yet'));return}
  if(!DB.wtypes.length){toast(t('Add work types first'));return}
  const os=DB.objects.slice().sort((a,b)=>(a.status==='active'?0:1)-(b.status==='active'?0:1)||a.name.localeCompare(b.name,lang));
  openForm({title:'Take works from a job',data:{oid:os[0].id,rep:true},fields:[{k:'oid',l:'Job',t:'sel',o:()=>os.map(o=>[o.id,o.name])},{k:'rep',l:'Replace the current plan',t:'chk'}],
    onSave:v=>{
      const ws=DB.works.filter(x=>x.oid===v.oid);
      if(!ws.length){toast(t('This job has no works'));return false}
      const add={};let un=0;
      ws.forEach(w=>{const m=wtMatch(w.name);if(m)add[m.id]=(add[m.id]||0)+(+w.qty||0);else un++});
      const p=getPlan();const keep=v.rep?[]:p.lines;
      const merged=keep.slice();
      Object.entries(add).forEach(([tid,q])=>merged.push({id:uid(),tid,qty:r2n(q)}));
      p.lines=merged;savePlan(p);
      toast(t('Added')+': '+Object.keys(add).length+(un?' · '+un+' '+t('works without a matching work type'):''),4200);
    }});
};
A.spdEdit=d=>{const w=by('workers',d.id);if(!w)return;
  openForm({title:'Speed of this worker',data:{s:wSpd(w.id)},fields:[{k:'s',l:'Speed (1 = average)',t:'num',req:1,hint:'1 = average worker, 1.2 = 20% faster, 0.8 = 20% slower'}],
    onSave:v=>{const m=Object.assign({},DB.set.wspd||{});m[w.id]=v.s>0?v.s:1;setSet('wspd',m)}})};
A.speedSet=()=>openForm({title:'Planning settings',data:{hpd:hpd(),dpw:dpw()},fields:[{k:'hpd',l:'Hours in a working day',t:'num',half:1},{k:'dpw',l:'Working days per week',t:'num',half:1,hint:'7, 6 (Sunday off) or 5 (weekends off)'}],
  onSave:v=>{setSet('hpd',v.hpd>0?v.hpd:8);setSet('dpw',v.dpw>0?Math.round(v.dpw):6)}});

/* work types */
function formWt(id){
  const w=id?by('wtypes',id):{unit:'м²',useActual:true};
  openForm({title:id?'Edit work type':'New work type',data:w,fields:[{k:'name',l:'Name',t:'text',req:1},{k:'unit',l:'Unit',t:'text',half:1,req:1,list:'wt-units'},{k:'rate',l:'Rate per worker-hour',t:'num',half:1,ph:t('e.g. 1.5 m² per hour for plastering')},{k:'useActual',l:'Use my own logged results when there are any',t:'chk'}],
    extra:`<datalist id="wt-units">${['м²','м.п.','м³','шт','компл','т','кг','л'].map(s=>`<option value="${s}">`).join('')}</datalist>`,
    onSave:v=>{put('wtypes',Object.assign({},w,v,{id:w.id||uid(),logs:w.logs||[]}))},
    onDelete:id?()=>{del('wtypes',id);const p=getPlan();p.lines=p.lines.filter(x=>x.tid!==id);savePlan(p);go('speed')}:null});
}
A.newWt=()=>formWt(); A.editWt=d=>formWt(d.id);
A.wtFromPrice=()=>{
  let n=0;const have=new Set(DB.wtypes.map(w=>w.name.toLowerCase().trim()));
  DB.price.forEach(p=>{const k=(p.name||'').toLowerCase().trim();if(k&&!have.has(k)){have.add(k);put('wtypes',{id:uid(),name:p.name,unit:p.unit||'шт',rate:0,useActual:true,logs:[]});n++}});
  toast(n?t('Added from the price list')+': '+n:t('Nothing new in the price list'));render(true);
};
PAGES.wtype=()=>{
  const w=by('wtypes',R.id);if(!w)return empty('Not found');
  const a=wtActual(w),g=(w.logs||[]).slice().sort((x,y)=>y.date.localeCompare(x.date)),r=wtRate(w);
  return `<div class="page"><div class="ph"><a class="back" href="#/speed">←</a><h1>${esc(w.name)}</h1>${btn('editWt','✎',`data-id="${w.id}"`,'sm')}</div>
<div class="tiles"><div class="tile"><small>${t('Rate per worker-hour')}</small><b>${r>0?fn(r2n(r))+' '+esc(w.unit):'—'}</b><small>${t(wtSource(w))}</small></div><div class="tile"><small>${t('Real speed (average)')}</small><b>${a>0?fn(r2n(a))+' '+esc(w.unit):'—'}</b><small>${g.length} ${t('Results logged').toLowerCase()}</small></div></div>
${card('Your own results',(g.length?g.map(x=>`<div class="row" data-a="wtLogDel" data-id="${w.id}" data-lid="${x.id}"><div class="rl"><b>${fn(x.qty)} ${esc(w.unit)}</b><small>${fd(x.date)} · ${fn(x.hours)} ${t('h')}${x.f&&x.f!==1?' · ×'+fn(r2n(x.f)):''}${x.note?' · '+esc(x.note):''}</small></div><div class="rr"><b>${x.nh>0?fn(r2n(x.qty/x.nh)):'—'}</b><small>/${t('h')}</small></div></div>`).join(''):`<p class="mut">${t('No results logged yet. After a job, log how much was done and how many worker-hours it took — the app learns your real speed.')}</p>`)+`<div class="quick wrap">${btn('wtLog',t('Log a finished job'),`data-id="${w.id}"`,'pri')}</div>`)}</div>`;
};
A.wtLog=d=>{
  const w=by('wtypes',d.id);if(!w)return;
  openForm({title:'Log a result',data:{date:today()},fields:[{k:'qty',l:'Quantity done',t:'num',half:1,req:1},{k:'hours',l:'Worker-hours spent (all workers together)',t:'num',half:1,req:1},{k:'date',l:'Date',t:'date',half:1},{k:'ids',l:'Who did it (optional, adjusts for their speed)',t:'multi',o:crewAct().map(x=>[x.id,x.name+' ×'+fn(wSpd(x.id))])},{k:'note',l:'Note',t:'text'}],
    onSave:v=>{
      if(!(v.qty>0&&v.hours>0)){toast(t('Fill in the required fields'));return false}
      const f=v.ids.length?sum(v.ids,id=>wSpd(id))/v.ids.length:1;
      const logs=[...(w.logs||[]),{id:uid(),date:v.date||today(),qty:v.qty,hours:v.hours,f:r2n(f),nh:v.hours*f,note:v.note||''}];
      put('wtypes',Object.assign({},w,{logs}));
    }});
};
A.wtLogDel=d=>askConfirm(t('Delete this result?'),()=>{const w=by('wtypes',d.id);if(!w)return;put('wtypes',Object.assign({},w,{logs:(w.logs||[]).filter(x=>x.id!==d.lid)}));render(true)});

/* ================= MATERIAL PRICES ================= */
const staleDays=()=>DB.set.staleDays>0?DB.set.staleDays:30;
function qtCalc(it,q){
  const need=+it.qty||0,mn=+q.min||0,price=+q.price||0,buy=Math.max(need,mn),perUnit=!need&&!mn;
  const goods=price*(perUnit?1:buy),free=(+q.free>0)&&goods>=+q.free,dl=free?0:(+q.deliv||0);
  return{buy,goods,dl,total:goods+dl,free,perUnit,belowMin:mn>0&&need>0&&need<mn};
}
function itemOffers(it){
  const qs=(it.quotes||[]).map(q=>Object.assign({q},qtCalc(it,q)));
  qs.sort((a,b)=>a.total-b.total||((a.q.days||99)-(b.q.days||99)));
  const dd=qs.filter(x=>x.q.days>0).map(x=>x.q.days),fast=dd.length?Math.min(...dd):0;
  qs.forEach((x,i)=>{x.best=i===0;x.fast=fast>0&&x.q.days===fast&&qs.length>1;x.age=ageDays(x.q.date);x.old=x.age>staleDays()});
  return qs;
}
const mgSel=()=>R.q.g||'';
PAGES.matprices=()=>{
  const gs=DB.mgroups.slice().sort(nameSort),g=mgSel(),cur=gs.find(x=>x.id===g)||null;
  const items=DB.mitems.filter(x=>!cur||x.gid===cur.id).sort(nameSort);
  const chips=`<div class="chips"><a class="chip ${!cur?'on':''}" href="#/matprices">${t('All')} (${DB.mitems.length})</a>${gs.map(x=>`<a class="chip ${cur&&cur.id===x.id?'on':''}" href="#/matprices?g=${x.id}">${esc(x.name)} (${DB.mitems.filter(i=>i.gid===x.id).length})</a>`).join('')}</div>`;
  const rows=items.map(it=>{
    const o=itemOffers(it),b=o[0],gn=(by('mgroups',it.gid)||{}).name||'';
    const bt=b?`<b>${fn(r2n(b.q.price))} ₽</b><small>${esc(b.q.store)}${it.qty?' · '+t('total')+' '+fm(b.total):''}</small>`:`<small class="warnt">${t('no quotes')}</small>`;
    const old=o.length&&o.every(x=>x.old);
    return `<a class="row mprow" href="#/matitem/${it.id}" data-s="${esc((it.name+' '+gn).toLowerCase())}"><div class="rl"><b>${esc(it.name)}</b><small>${esc(gn)} · ${o.length} ${t('quotes')}${it.qty?' · '+fn(it.qty)+' '+esc(it.unit||''):''}${old?` · <span class="warnt">${t('old prices')}</span>`:''}</small></div><div class="rr">${bt}</div></a>`}).join('');
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Material prices')}</h1>${btn('matSet','⚙','','sm')}</div>
<p class="mini-note">${t('Prices are typed in by you after calling or visiting the stores. The app compares them, it does not read shop websites.')}</p>
${chips}
<div class="quick wrap">${btn('newMg',t('+ Group'))}${cur?btn('editMg',t('Rename group'),`data-id="${cur.id}"`):''}${btn('newMi',t('+ Material'),cur?`data-g="${cur.id}"`:'','pri')}${items.length?btn('mpCopy',t('Copy list'),cur?`data-g="${cur.id}"`:''):''}</div>
${items.length>5?`<input class="sp-in" type="search" placeholder="${t('Search materials…')}" data-i="mpSearch" style="margin:6px 0">`:''}
${gs.length?(rows||`<div class="empty">${t('No materials here yet.')}</div>`):empty('Add a group first (cement, drywall, paint…)')}</div>`;
};
C.mpSearch=el=>{const q=el.value.toLowerCase().trim();$$('.mprow').forEach(r=>{r.hidden=q&&!(r.dataset.s||'').includes(q)})};
A.newMg=()=>openForm({title:'New group',data:{},fields:[{k:'name',l:'Group name',t:'text',req:1,ph:t('e.g. Plaster and putty')}],onSave:v=>{const r=put('mgroups',{id:uid(),name:v.name});setTimeout(()=>go('matprices?g='+r.id),0)}});
A.editMg=d=>{const g=by('mgroups',d.id);if(!g)return;
  openForm({title:'Rename group',data:g,fields:[{k:'name',l:'Group name',t:'text',req:1}],onSave:v=>{put('mgroups',Object.assign({},g,{name:v.name}))},
    onDelete:()=>{if(DB.mitems.some(i=>i.gid===g.id)){toast(t('Move or delete its materials first'));return}del('mgroups',g.id);go('matprices')}})};
function formMi(id,gid){
  if(!DB.mgroups.length){toast(t('Add a group first (cement, drywall, paint…)'));return}
  const it=id?by('mitems',id):{gid:gid||mgSel()||DB.mgroups[0].id,unit:'шт',quotes:[]};
  openForm({title:id?'Edit material':'New material',data:it,fields:[{k:'gid',l:'Group',t:'sel',o:()=>DB.mgroups.slice().sort(nameSort).map(g=>[g.id,g.name])},{k:'name',l:'Material',t:'text',req:1},{k:'unit',l:'Unit',t:'text',half:1,list:'mi-units'},{k:'qty',l:'Need (quantity)',t:'num',half:1,hint:'Set the quantity so the totals include delivery'},{k:'note',l:'Note',t:'text'}],
    extra:`<datalist id="mi-units">${['шт','м²','м.п.','м³','т','кг','л','меш.','компл','рулон','лист'].map(s=>`<option value="${s}">`).join('')}</datalist>`,
    onSave:v=>{const r=put('mitems',Object.assign({},it,v,{id:it.id||uid(),quotes:it.quotes||[]}));if(!id)setTimeout(()=>go('matitem/'+r.id),0)},
    onDelete:id?()=>{del('mitems',id);go('matprices?g='+it.gid)}:null});
}
A.newMi=d=>formMi(null,d.g); A.editMi=d=>formMi(d.id);
PAGES.matitem=()=>{
  const it=by('mitems',R.id);if(!it)return empty('Not found');
  const o=itemOffers(it),g=by('mgroups',it.gid)||{};
  const rows=o.map(x=>{const q=x.q,last=(q.hist||[]).slice(-1)[0];
    const bits=[];
    bits.push(x.free?`<span class="badge2 ok">${t('free delivery')}</span>`:(q.deliv>0?`${t('delivery')} ${fm(q.deliv)}`:t('pickup')));
    if(q.days>0)bits.push(q.days+' '+t('days'));
    if(q.min>0)bits.push(t('min order')+' '+fn(q.min)+' '+esc(it.unit||''));
    if(q.free>0&&!x.free)bits.push(t('Free delivery from, ₽')+' '+fn(q.free));
    return `<div class="row ${x.best?'q-best':''} ${x.old?'q-old':''}" data-a="editQt" data-id="${it.id}" data-qid="${q.id}"><div class="rl"><b>${esc(q.store)}</b>
<small>${x.best&&o.length>1?`<span class="badge2 ok">${t('cheapest')}</span>`:''}${x.fast?`<span class="badge2 mut">${t('fastest')}</span>`:''}${bits.join(' · ')}</small>
<small>${t('checked')} ${q.date?fd(q.date):'—'}${q.date?` · <span class="age">${x.age?x.age+' '+t('days ago'):t('today')}</span>`:''}${last&&last.p!==q.price?` · ${t('was')} ${fn(r2n(last.p))} ₽`:''}${x.belowMin?` · ${t('below the minimum order — total counts the minimum')}`:''}</small>
${q.note?`<small>${esc(q.note)}</small>`:''}${q.url?`<small><a href="${esc(httpUrl(q.url))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${t('Open page')}</a></small>`:''}</div>
<div class="rr"><b>${x.perUnit?fn(r2n(q.price))+' ₽':fm(x.total)}</b><small>${x.perUnit?t('per unit'):fn(r2n(q.price))+' ₽ × '+fn(x.buy)}</small></div></div>`}).join('');
  return `<div class="page"><div class="ph"><a class="back" href="#/matprices${it.gid?'?g='+it.gid:''}">←</a><h1>${esc(it.name)}</h1>${btn('editMi','✎',`data-id="${it.id}"`,'sm')}</div>
<p class="mut">${esc(g.name||'')}${it.qty?' · '+t('Need (quantity)')+': '+fn(it.qty)+' '+esc(it.unit||''):''}${it.note?' · '+esc(it.note):''}</p>
${!it.qty?`<p class="mini-note">${t('Set the quantity so the totals include delivery')}</p>`:''}
${card('Offers',(rows||`<p class="mut">${t('Add the first offer: call or visit a store and type in the price.')}</p>`)+`<div class="quick wrap">${btn('newQt',t('+ Offer'),`data-id="${it.id}"`,'pri')}</div>`)}</div>`;
};
function formQt(iid,qid){
  const it=by('mitems',iid);if(!it)return;
  const q=qid?it.quotes.find(x=>x.id===qid):{date:today(),fresh:true};
  openForm({title:qid?'Edit offer':'New offer',data:q,fields:[{k:'store',l:'Store / supplier',t:'text',req:1,list:'qt-stores'},{k:'price',l:'Price per unit, ₽',t:'num',half:1,req:1},{k:'deliv',l:'Delivery, ₽',t:'num',half:1},{k:'free',l:'Free delivery from, ₽',t:'num',half:1},{k:'days',l:'Delivery time, days',t:'num',half:1},{k:'min',l:'Minimum order (units)',t:'num',half:1},{k:'date',l:'Checked on',t:'date',half:1},{k:'url',l:'Link to the page (optional)',t:'text'},{k:'note',l:'Note',t:'text'},{k:'fresh',l:'Set the date to today (prices re-checked)',t:'chk'}],
    extra:`<datalist id="qt-stores">${[...new Set(DB.mitems.flatMap(i=>(i.quotes||[]).map(x=>x.store)))].map(s=>`<option value="${esc(s)}">`).join('')}</datalist>`,
    onSave:v=>{
      const fresh=v.fresh;delete v.fresh;
      const nq=Object.assign({},q,v,{id:q.id||uid()});delete nq.fresh;
      if(fresh)nq.date=today();
      if(!nq.date)nq.date=today();
      if(qid&&+q.price!==+nq.price&&q.price>0)nq.hist=[...(q.hist||[]),{d:q.date||'',p:q.price}].slice(-12);
      const quotes=qid?it.quotes.map(x=>x.id===qid?nq:x):[...(it.quotes||[]),nq];
      put('mitems',Object.assign({},it,{quotes}));
    },
    onDelete:qid?()=>{put('mitems',Object.assign({},it,{quotes:it.quotes.filter(x=>x.id!==qid)}))}:null});
}
A.newQt=d=>formQt(d.id); A.editQt=d=>formQt(d.id,d.qid);
A.matSet=()=>openForm({title:'Material settings',data:{s:staleDays()},fields:[{k:'s',l:'Prices older than (days)',t:'num',hint:'are marked as old'}],onSave:v=>{setSet('staleDays',v.s>0?Math.round(v.s):30)}});
A.mpCopy=d=>{
  const items=DB.mitems.filter(i=>!d.g||i.gid===d.g).sort(nameSort);
  const lines=items.map(it=>{const b=itemOffers(it)[0];return `${it.name}${it.qty?' — '+fn(it.qty)+' '+(it.unit||''):''}${b?' — '+b.q.store+', '+(b.perUnit?fn(r2n(b.q.price))+' ₽':fm(b.total)):''}`});
  if(!lines.length){toast(t('Nothing to copy'));return}
  const txt=t('Shopping list')+':\n'+lines.join('\n');
  (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast(t('Copied'))).catch(()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast(t('Copied'))}catch(_){toast(txt)}ta.remove()});
};

/* ---------- menu ---------- */
{const _more=PAGES.more;PAGES.more=()=>{const h=_more();return h.replace(/<\/div>\s*$/,`<a class="row big" href="#/speed">${ico('people')}<div class="rl"><b>${t('Work speed')}</b><small>${t('How long a job takes for your crew')}</small></div><span>›</span></a><a class="row big" href="#/matprices">${ico('money')}<div class="rl"><b>${t('Material prices')}</b><small>${t('Compare stores, delivery and terms')}</small></div><span>›</span></a></div>`)}}
