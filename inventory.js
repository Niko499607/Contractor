'use strict';
/* ================= inventory: everything the business owns ================= */
Object.assign(L,{
'Inventory':'Имущество','Tools, machines and tech you own':'Инструмент, техника и всё, чем владеете','Add item':'Добавить вещь','Edit item':'Изменить вещь','Items':'Вещей','Total paid':'Куплено на сумму','In use':'В работе',
'Hand tools':'Ручной инструмент','Power tools':'Электроинструмент','Machines & equipment':'Станки и оборудование','Vehicles & trailers':'Транспорт и прицепы','Tech & electronics':'Техника и электроника','Site gear (scaffolds, cabins, ladders)':'Оснастка (леса, бытовки, лестницы)','Safety gear (PPE)':'СИЗ и безопасность','Other things':'Прочее',
'Item name':'Название','Quantity':'Количество','Price paid (total), ₽':'Цена покупки (всего), ₽','Purchase date':'Дата покупки','Shop / seller':'Магазин / продавец','Serial / inventory №':'Серийный / инв. №','Condition':'Состояние','On a job':'Где используется','Warehouse / not on a job':'Склад / не на объекте','Responsible worker':'Ответственный','— nobody —':'— никто —',
'Record the purchase in Expenses':'Записать покупку в Расходы','Leave off for things you already owned':'Не отмечайте для вещей, которые уже были у вас','Working':'Исправно','Needs repair':'Требует ремонта','Broken':'Сломано','Sold / written off':'Продано / списано','Lost':'Потеряно',
'Nothing here yet. Add the tools, machines and tech you own.':'Пока пусто. Добавьте инструмент, технику и всё, чем владеете.','Search':'Поиск','Inventory purchase':'Покупка имущества','Deleting this item also removes its purchase from Expenses.':'При удалении вещи её покупка тоже удалится из Расходов.','Bought':'Куплено','Value of things in use':'Стоимость вещей в работе'
});
const INV_CATS=[['tool','Hand tools','tools'],['power','Power tools','tools'],['machine','Machines & equipment','tools'],['vehicle','Vehicles & trailers','other'],['tech','Tech & electronics','tools'],['gear','Site gear (scaffolds, cabins, ladders)','tools'],['ppe','Safety gear (PPE)','tools'],['other','Other things','other']];
const INV_ST=[['ok','Working'],['repair','Needs repair'],['broken','Broken'],['gone','Sold / written off'],['lost','Lost']];
const invCatL=k=>t((INV_CATS.find(x=>x[0]===k)||INV_CATS[7])[1]);

Object.assign(L,{
'Consumables':'Расходники','Durable':'Постоянное','Consumables explain':'Купили — и сразу ушло в работу, без возврата. Записывается в Расходы (на объект, если выбран).','Durable explain':'Всё, что используется многократно: инструмент, техника, оснастка. Можно выдать работнику и распечатать акт.',
'Add consumable':'Добавить расходник','Edit consumable':'Изменить расходник','Used on job':'Куда ушло (объект)','General / overhead ':'Общие расходы','Unit':'Ед. изм.','Spent this month':'Потрачено в этом месяце','Spent in total':'Потрачено всего','Records':'Записей',
'Consumable purchase':'Расходники','Issued to':'У кого','Issue to worker':'Выдать работнику','Equipment issued':'Выданное имущество','Print handover act':'Печать акта приёма-передачи','Handover act':'Акт приёма-передачи','Return':'Вернуть','Nothing is issued to this worker':'Работнику ничего не выдано',
'Nothing free to issue — add durable items first':'Нечего выдавать — сначала добавьте постоянное имущество','Items to issue':'Что выдать','Issue date':'Дата выдачи','Return date':'Дата возврата','Condition on return':'Состояние при возврате','Return item':'Возврат имущества','Issued':'Выдано','Returned':'Возвращено','Choose a worker':'Выберите работника',
'Reports to (chief / foreman)':'Подчиняется (прораб / бригадир)','Signs for the employer on handover acts; empty = you':'Подписывает акты за работодателя; пусто — вы','Worker':'Работник','Issued on':'Выдано'
});
const isCons=i=>i.kind==='cons';
const monthName=m=>new Intl.DateTimeFormat(lang==='ru'?'ru':'en',{month:'long',year:'numeric'}).format(new Date(+m.slice(0,4),+m.slice(5,7)-1,1));
PAGES.inventory=()=>{
  const k=R.q.k||'dur', q=(key,v)=>'#/inventory?'+new URLSearchParams(Object.assign({},R.q,{[key]:v}));
  const tabs=`<div class="tabs">${[['dur','Durable'],['cons','Consumables']].map(([a,b])=>`<a class="${k===a?'on':''}" href="#/inventory?k=${a}">${t(b)}</a>`).join('')}</div>`;
  const s=(R.q.s||'').toLowerCase();
  if(k==='cons'){
    const all=DB.inventory.filter(isCons).filter(i=>!s||(i.name+' '+(i.shop||'')).toLowerCase().includes(s)), m=today().slice(0,7);
    const by_m={};all.forEach(i=>(by_m[monthOf(i.date)||'—']=by_m[monthOf(i.date)||'—']||[]).push(i));
    const body=Object.keys(by_m).sort().reverse().map(mm=>`<div class="sub">${mm==='—'?mm:monthName(mm)} · ${fm(sum(by_m[mm],i=>+i.price||0))}</div>`+by_m[mm].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(i=>`<div class="row" data-a="editItem" data-id="${i.id}" data-k="cons"><div class="rl"><b>${esc(i.name)}${i.qty?` · ${fq(i.qty)}${i.unit?' '+esc(i.unit):''}`:''}</b><small>${[i.date?fd(i.date):'',i.oid?oName(i.oid):'',i.shop].filter(Boolean).map(x=>esc(x)).join(' · ')}</small></div><div class="rr"><b>${i.price?fm(i.price):'—'}</b></div></div>`).join('')).join('');
    return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Inventory')}</h1>${btn('scanReceipt','🧾',`data-k="cons"`)}${btn('newItem','+ '+t('Add consumable'),'data-k="cons"','pri')}</div>${tabs}<p class="mut">${t('Consumables explain')}</p>
<div class="tiles t3"><div class="tile"><small>${t('Spent this month')}</small><b>${fm(sum(DB.inventory.filter(i=>isCons(i)&&monthOf(i.date)===m),i=>+i.price||0))}</b></div><div class="tile"><small>${t('Spent in total')}</small><b>${fm(sum(DB.inventory.filter(isCons),i=>+i.price||0))}</b></div><div class="tile"><small>${t('Records')}</small><b>${DB.inventory.filter(isCons).length}</b></div></div>
<div class="filter"><input type="search" placeholder="${t('Search')}" value="${esc(R.q.s||'')}" data-c="invSearch"></div>${body||empty('Nothing here yet. Add the tools, machines and tech you own.',btn('newItem',t('Add consumable'),'data-k="cons"','pri'))}</div>`;
  }
  const c=R.q.c||'', all=DB.inventory.filter(i=>!isCons(i)), live=all.filter(i=>i.st!=='gone'&&i.st!=='lost');
  const list=all.filter(i=>(!c||i.cat===c)&&(!s||(i.name+' '+(i.shop||'')+' '+(i.sn||'')).toLowerCase().includes(s)));
  const grp={};list.forEach(i=>(grp[i.cat||'other']=grp[i.cat||'other']||[]).push(i));
  const body=INV_CATS.filter(([kk])=>grp[kk]).map(([kk])=>`<div class="sub">${invCatL(kk)} · ${fm(sum(grp[kk],i=>+i.price||0))}</div>`+grp[kk].sort((a,b)=>a.name.localeCompare(b.name,lang)).map(i=>{
    const loc=i.wid?t('Issued to')+': '+wName(i.wid):(i.oid?oName(i.oid):'');
    return `<div class="row ${i.st==='gone'||i.st==='lost'?'dim':''}" data-a="editItem" data-id="${i.id}"><div class="rl"><b>${esc(i.name)}${i.qty>1?` × ${fq(i.qty)}`:''}</b><small>${[i.st&&i.st!=='ok'?stLabel(INV_ST,i.st):'',esc(loc),i.sn?'№ '+esc(i.sn):'',i.date?fd(i.date):''].filter(Boolean).join(' · ')}</small></div><div class="rr"><b>${i.price?fm(i.price):'—'}</b></div></div>`}).join('')).join('');
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Inventory')}</h1>${btn('scanReceipt','🧾',`data-k="dur"`)}${btn('newItem','+ '+t('Add item'),'data-k="dur"','pri')}</div>${tabs}<p class="mut">${t('Durable explain')}</p>
<div class="tiles t3"><div class="tile"><small>${t('Items')}</small><b>${fq(sum(live,i=>+i.qty||1))}</b></div><div class="tile"><small>${t('Value of things in use')}</small><b>${fm(sum(live,i=>+i.price||0))}</b></div><div class="tile"><small>${t('Total paid')}</small><b>${fm(sum(all,i=>+i.price||0))}</b></div></div>
<div class="quick wrap">${btn('kitPick','📄 '+t('Handover act'))}</div>
<div class="filter"><input type="search" placeholder="${t('Search')}" value="${esc(R.q.s||'')}" data-c="invSearch"></div>
<div class="chips"><a class="chip ${c===''?'on':''}" href="${q('c','')}">${t('All')}</a>${INV_CATS.filter(([kk])=>all.some(i=>i.cat===kk)).map(([kk])=>`<a class="chip ${c===kk?'on':''}" href="${q('c',kk)}">${invCatL(kk)}</a>`).join('')}</div>
${body||empty('Nothing here yet. Add the tools, machines and tech you own.',btn('newItem',t('Add item'),'data-k="dur"','pri'))}</div>`;
};
C.invSearch=el=>{location.hash='#/inventory?'+new URLSearchParams(Object.assign({},R.q,{s:el.value}))};
let PREPHOTO=null,PREMIME='image/jpeg';
function formItem(id,kind,pre){
  const it=id?by('inventory',id):Object.assign({kind:kind||'dur',cat:'tool',qty:1,st:'ok',date:today(),rec:true},pre||{}); if(!id) PREPHOTO=(pre&&pre._photo)||null; delete it._photo;
  if(isCons(it)){
    openForm({title:id?'Edit consumable':'Add consumable',data:Object.assign({},it,id?{rec:!!it.eid}:{}),fields:[{k:'name',l:'Item name',t:'text',req:1,ph:'Диски отрезные 125 мм'},{k:'qty',l:'Quantity',t:'num',half:1},{k:'unit',l:'Unit',t:'text',half:1,ph:'шт, кг, уп.'},{k:'price',l:'Price paid (total), ₽',t:'num',half:1,req:1},{k:'date',l:'Purchase date',t:'date',half:1},{k:'oid',l:'Used on job',t:'sel',o:()=>objOpts('General / overhead')},{k:'shop',l:'Shop / seller',t:'text'},{k:'rec',l:'Record the purchase in Expenses',t:'chk'}],
      extra:`${rcptExtra(id,it)}${!id&&PREPHOTO?`<small>🧾 ${t('Receipt attached')}</small>`:''}`,
      onDelete:id?()=>delItem(it):null,
      onSave:v=>saveItem(it,v)});return;
  }
  openForm({title:id?'Edit item':'Add item',data:Object.assign({},it,id?{rec:!!it.eid}:{}),fields:[{k:'name',l:'Item name',t:'text',req:1,ph:'Перфоратор Makita HR2470'},{k:'cat',l:'Category',t:'sel',o:()=>INV_CATS.map(([a,b])=>[a,t(b)]),half:1},{k:'qty',l:'Quantity',t:'num',half:1},{k:'price',l:'Price paid (total), ₽',t:'num',half:1},{k:'date',l:'Purchase date',t:'date',half:1},{k:'shop',l:'Shop / seller',t:'text',half:1},{k:'sn',l:'Serial / inventory №',t:'text',half:1},{k:'st',l:'Condition',t:'sel',o:()=>INV_ST.map(([a,b])=>[a,t(b)]),half:1},{k:'oid',l:'On a job',t:'sel',o:()=>objOpts('Warehouse / not on a job'),half:1},{k:'wid',l:'Responsible worker',t:'sel',o:()=>[['',t('— nobody —')],...wrkOpts()],half:1},{k:'note',l:'Notes',t:'area'},{k:'rec',l:'Record the purchase in Expenses',t:'chk',hint:'Leave off for things you already owned'}],
    extra:`${rcptExtra(id,it)}${!id&&PREPHOTO?`<small>🧾 ${t('Receipt attached')}</small> `:''}${id&&it.eid?`<small>${t('Deleting this item also removes its purchase from Expenses.')}</small>`:''}`,
    onDelete:id?()=>delItem(it):null,
    onSave:v=>saveItem(it,v)});
}
function delItem(it){if(it.eid)del('expenses',it.eid);if(it.pid){delPhoto(it.pid);del('photos',it.pid)}del('inventory',it.id)}
function saveItem(it,v){
  const rec=v.rec; delete v.rec; const item=Object.assign({},it,v,{id:it.id||uid(),qty:v.qty||1,price:v.price||0});
  if(!isCons(item)&&item.wid&&!item.idate) item.idate=today(); if(!item.wid) item.idate='';
  if(isCons(item)){
    if(rec&&item.price>0){ const ex={id:item.eid||uid(),date:item.date||today(),amount:item.price,cat:'materials',oid:item.oid||'',supplier:item.shop||'',desc:`${t('Consumable purchase')}: ${item.name}${item.qty>1?' × '+item.qty+(item.unit?' '+item.unit:''):''}`,inv:item.id}; put('expenses',Object.assign(item.eid?by('expenses',item.eid)||{}:{},ex)); item.eid=ex.id }
    else if(item.eid){del('expenses',item.eid);item.eid=''}
  } else {
    const cat=(INV_CATS.find(x=>x[0]===item.cat)||INV_CATS[7])[2];
    if(rec&&item.price>0){ const ex={id:item.eid||uid(),date:item.date||today(),amount:item.price,cat,oid:'',supplier:item.shop||'',desc:`${t('Inventory purchase')}: ${item.name}${item.qty>1?' × '+item.qty:''}`,inv:item.id}; put('expenses',Object.assign(item.eid?by('expenses',item.eid)||{}:{},ex)); item.eid=ex.id }
    else if(item.eid){del('expenses',item.eid);item.eid=''}
  }
  if(!it.id&&PREPHOTO){const pid=uid();putPhoto(pid,PREPHOTO);put('photos',{id:pid,oid:'',date:item.date||today(),note:'Чек: '+item.name,mime:PREMIME,name:'receipt'});item.pid=pid;PREPHOTO=null;PREMIME='image/jpeg'}
  put('inventory',item);
}
A.newItem=d=>formItem(null,d&&d.k); A.editItem=d=>formItem(d.id);
/* ---------- issuing to workers + handover act ---------- */
const heldBy=wid=>DB.inventory.filter(i=>!isCons(i)&&i.wid===wid&&i.st!=='gone'&&i.st!=='lost');
function kitCard(w){
  const its=heldBy(w.id);
  return card('Equipment issued',(its.length?its.map(i=>`<div class="row" style="cursor:default"><div class="rl"><b>${esc(i.name)}${i.qty>1?' × '+fq(i.qty):''}</b><small>${i.sn?'№ '+esc(i.sn)+' · ':''}${t('Issued on')} ${i.idate?fd(i.idate):''}</small></div><div class="rr"><span class="mini">${btn('kitReturn',t('Return'),`data-id="${i.id}"`,'sm')}</span></div></div>`).join(''):`<p class="mut">${t('Nothing is issued to this worker')}</p>`)+`<div class="quick wrap">${btn('kitIssue','+ '+t('Issue to worker'),`data-wid="${w.id}"`,'pri')}${its.length?btn('doc','📄 '+t('Print handover act'),`data-k="handover" data-wid="${w.id}"`):''}</div>`);
}
A.kitIssue=d=>{
  const free=DB.inventory.filter(i=>!isCons(i)&&!i.wid&&i.st!=='gone'&&i.st!=='lost'); if(!free.length){toast(t('Nothing free to issue — add durable items first'));return}
  openForm({title:'Issue to worker',data:{date:today(),ids:[]},fields:[{k:'ids',l:'Items to issue',t:'multi',o:free.map(i=>[i.id,i.name+(i.sn?' · '+i.sn:'')])},{k:'date',l:'Issue date',t:'date'}],
    onSave:v=>{if(!v.ids.length)return false; v.ids.forEach(id=>put('inventory',Object.assign({},by('inventory',id),{wid:d.wid,idate:v.date||today()}))); setTimeout(()=>openDoc('handover',{wid:d.wid,mode:'issue',ids:v.ids.join(',')}),0)}});
};
A.kitReturn=d=>{const it=by('inventory',d.id),wid=it.wid;
  openForm({title:'Return item',data:{date:today(),st:it.st||'ok'},fields:[{k:'date',l:'Return date',t:'date',half:1},{k:'st',l:'Condition on return',t:'sel',o:()=>INV_ST.filter(x=>x[0]!=='gone').map(([a,b])=>[a,t(b)]),half:1}],
    onSave:v=>{put('inventory',Object.assign({},it,{wid:'',idate:'',st:v.st,hist:[...(it.hist||[]),{wid,from:it.idate,to:v.date||today(),st:v.st}]})); setTimeout(()=>openDoc('handover',{wid,mode:'return',ids:it.id,date:v.date}),0)}});
};
A.kitPick=()=>{
  const ws=DB.workers.filter(w=>heldBy(w.id).length); if(!ws.length){toast(t('Nothing is issued to this worker'));return}
  openForm({title:'Handover act',data:{wid:ws[0].id},fields:[{k:'wid',l:'Worker',t:'sel',o:()=>ws.map(w=>[w.id,w.name+' ('+heldBy(w.id).length+')'])}],saveLabel:'Print handover act',onSave:v=>{setTimeout(()=>openDoc('handover',{wid:v.wid,mode:'issue'}),0)}});
};
function docHandover(wid,mode,ids,date){
  const w=by('workers',wid), c=co(), chief=w.chief&&by('workers',w.chief), ret=mode==='return', idl=ids?String(ids).split(','):null;
  const its=idl?idl.map(id=>by('inventory',id)).filter(Boolean):heldBy(wid);
  if(!its.length) throw new Error('нет имущества');
  const ST={ok:'исправно',repair:'требует ремонта',broken:'неисправно',lost:'утрачено',gone:'списано'};
  let n=0,tot=0; const rows=its.map(i=>{n++;tot+=+i.price||0;return `<tr><td class="c">${n}</td><td>${esc(i.name)}</td><td>${esc(i.sn||'—')}</td><td class="c">${fq(i.qty||1)}</td><td class="c">${ST[i.st||'ok']}</td><td class="r">${i.price?f2(i.price):'—'}</td></tr>`}).join('');
  const dt=ret?(date||today()):(its.map(i=>i.idate).filter(Boolean).sort().pop()||today());
  const eName=chief?chief.name:(c.dir||'__________'), ePos=chief?(chief.role||'бригадир'):'Индивидуальный предприниматель / руководитель';
  const who=`<b>${esc(w.name)}</b>${w.role?' ('+esc(w.role)+')':''}`;
  return {title:ret?'Акт возврата имущества':'Акт приёма-передачи имущества',orient:'portrait',html:`<h2 class="c">АКТ ${ret?'ВОЗВРАТА':'ПРИЁМА-ПЕРЕДАЧИ'} ИНСТРУМЕНТА И ОБОРУДОВАНИЯ № ____</h2>
<table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(dt)}</td></tr></table>
<p>${ret?`Работник ${who} возвращает, а <b>${esc(c.name)}</b> в лице ${esc(ePos)} ${esc(eName)} принимает`:`<b>${esc(c.name)}</b> в лице ${esc(ePos)} ${esc(eName)} передаёт, а работник ${who} принимает во временное пользование для выполнения работ`} следующее имущество:</p>
<table class="dt"><thead><tr><th>№</th><th>Наименование</th><th>Серийный / инв. №</th><th>Кол-во</th><th>Состояние</th><th>Стоимость, руб.</th></tr></thead><tbody>${rows}<tr><td colspan="5" class="r"><b>Итого</b></td><td class="r"><b>${f2(tot)}</b></td></tr></tbody></table>
${ret?`<p>Имущество возвращено в состоянии, указанном в таблице. Замечания: ______________________________________________.</p>`:`<p>Имущество передано в указанном состоянии, комплектность проверена, претензий нет. Работник обязуется использовать имущество только по назначению, обеспечивать его сохранность, немедленно сообщать о неисправностях, не передавать третьим лицам и вернуть его по первому требованию, а также при прекращении работы. Ответственность за утрату или повреждение определяется договором с работником и действующим законодательством.</p>`}
<table class="sg"><tr><td><b>${ret?'Принял':'Передал'}:</b><br>${esc(ePos)}<br><br>_____________ / ${esc(eName)} /<br><small>(подпись, расшифровка)</small><br><br>Дата: _____________</td><td><b>${ret?'Передал':'Принял'}:</b><br>${esc(w.role||'Работник')}<br><br>_____________ / ${esc(w.name)} /<br><small>(подпись, расшифровка)</small><br><br>Дата: _____________</td></tr></table>`};
}
