'use strict';
/* ================= v2.4: safety papers (site-access request, work permit, PPE log), hidden-works acts, КС-6а journal,
   materials list, payment reminders & cash outlook, before/after photo report, contract amendments, one-click document package ================= */
Object.assign(L,{
'Safety papers':'Документы по охране труда','Site-access request':'Заявка на допуск на объект','Work permit':'Наряд-допуск','PPE log':'Выдача СИЗ',
'Papers & tools':'Бумаги и инструменты','Contract papers':'Договорные документы','Materials':'Материалы','Payments to chase':'Деньги к получению',
'Hidden-works act (АОСР)':'Акт скрытых работ (АОСР)','Hidden-works acts (АОСР)':'Акты скрытых работ (АОСР)','This week + overdue':'Эта неделя и просрочка','Work log КС-6а':'Журнал учёта работ КС-6а','Amendment':'Доп. соглашение','Document package':'Пакет документов','Photo report':'Фотоотчёт',
'Site-access requests, work permits, PPE issue':'Заявка на допуск, наряд-допуск, выдача СИЗ','АОСР, КС-6а, amendments, document package, photo report':'АОСР, КС-6а, доп. соглашения, пакет документов, фотоотчёт',
'Shopping list from the estimate and purchases':'Список закупок по смете и учёт покупок','Overdue invoices, unbilled acts, money coming in':'Просроченные счета, неоплаченные акты, ожидаемые поступления',
'Job':'Объект','Choose a job first':'Сначала выберите объект','Add a job first':'Сначала добавьте объект',
'Request to admit people to the site':'Заявка: допустить людей на объект','Make the request':'Сформировать заявку','Period from':'Период с','Period to':'Период по','Crew to admit':'Кого допустить',
'Vehicles (make, plate)':'Транспорт (марка, номер)','Responsible person on site':'Ответственный на объекте','Phone of the responsible':'Телефон ответственного','Addressed to (name, position)':'Кому адресована (ФИО, должность)',
'Work permits':'Наряды-допуски','New permit':'Новый наряд-допуск','Edit permit':'Правка наряда-допуска','Permit №':'№ наряда-допуска','Type':'Тип','Work at height':'Работы на высоте','Other hazardous work':'Другие работы повышенной опасности',
'Place of work':'Место производства работ','Work to be done':'Содержание работ','Hazards':'Опасные факторы','Safety measures':'Меры безопасности','Brigade':'Бригада','Issued by (name)':'Наряд выдал (ФИО)',
'Responsible foreman (name)':'Ответственный руководитель работ (ФИО)','Admitting person (name)':'Допускающий (ФИО)','Valid from':'Действует с','Valid to':'Действует по',
'Reference template — check it against the current rules and your site requirements before use.':'Справочный шаблон — перед применением сверьте с действующими правилами и требованиями вашего объекта.',
'No permits yet':'Нарядов пока нет','No PPE issued yet':'СИЗ пока не выдавались','Issue PPE':'Выдать СИЗ','Edit PPE entry':'Правка записи о СИЗ','Workers':'Работники','Item (helmet, harness, gloves…)':'СИЗ (каска, привязь, перчатки…)',
'Size':'Размер','Quantity':'Количество','Wear period, months':'Срок носки, мес.','Date':'Дата','Note':'Заметка','PPE issue log':'Журнал выдачи СИЗ','Personal PPE card':'Личная карточка СИЗ','Print log':'Печать журнала','Worker':'Работник',
'Hidden-works acts':'Акты скрытых работ','New hidden-works act':'Новый акт скрытых работ','Edit hidden-works act':'Правка акта скрытых работ','Act №':'Акт №','Hidden work presented':'Предъявленные скрытые работы','Where (axes, levels, rooms)':'Где (оси, отметки, помещения)',
'Project documents':'Проектная документация','Materials used (with certificates)':'Применённые материалы (с сертификатами)','Supporting documents (schemes, test reports)':'Подтверждающие документы (схемы, протоколы)',
'Work started':'Начало работ','Work finished':'Окончание работ','Standards the work follows':'Нормативы, которым соответствует работа','Next works allowed':'Разрешено производство последующих работ','Extra notes':'Дополнительные сведения',
'Customer representative (name)':'Представитель заказчика (ФИО)','Not needed for most apartment repairs — made for sites that require it.':'Для большинства ремонтов квартир не нужен — для объектов, где требуется.',
'No acts yet':'Актов пока нет','Month':'Месяц','Print КС-6а':'Печать КС-6а','Simplified summary built automatically from the estimate and acts.':'Упрощённая сводка, собирается автоматически из сметы и актов.',
'Price changes → amendment':'Изменения цены → доп. соглашение','No price changes yet. Add one on the job page.':'Изменений цены пока нет. Добавьте на странице объекта.','Amendment №':'Доп. соглашение №','New end date (optional)':'Новый срок окончания (необязательно)','Other changes (text)':'Другие изменения (текст)','Make the amendment':'Сформировать',
'Choose an act':'Выберите акт','Contract, estimate, КС-2, КС-3 and invoices of one act, in one go.':'Договор, смета, КС-2, КС-3 и счета по одному акту — одним документом.','Make the package':'Сформировать пакет','Package is for printing: use Print → Save as PDF.':'Пакет для печати: Печать → Сохранить как PDF.',
'Photo report is for printing: use Print → Save as PDF.':'Фотоотчёт для печати: Печать → Сохранить как PDF.','Tag photos as Before / During / After and give the room, then print the report.':'Отметьте фото как До / В процессе / После и укажите помещение, затем печатайте отчёт.',
'No tagged photos yet':'Нет размеченных фото','Before':'До','During':'В процессе','After':'После','No tag':'Без метки','Room / place':'Помещение / место','Stage':'Этап',
'Materials per unit of work':'Материалы на единицу работы','One per line: name; unit; amount per 1 unit of work':'По строке: название; ед.; расход на 1 ед. работ','Pay by':'Оплатить до','Empty — date + days from Settings':'Пусто — дата + дни из Настроек','Days to pay an invoice':'Дней на оплату счёта',
'Invoice overdue':'Счёт просрочен','Materials list':'Материалы по смете','Reserve, %':'Запас, %','Needed':'Нужно','Bought':'Куплено','To buy':'Купить','Record purchase':'Записать покупку','New purchase':'Новая покупка','Edit purchase':'Правка покупки','Material':'Материал','Unit':'Ед.','Amount, ₽':'Сумма, ₽','Shop / supplier':'Магазин / поставщик','Add to expenses':'Добавить в расходы',
'Purchase request':'Заявка на закупку','Copy list':'Копировать список','List copied':'Список скопирован','Nothing to buy':'Купить нечего','Fill in “Materials per unit of work” in the estimate to get a list.':'Заполните «Материалы на единицу работы» в смете — и появится список.','Purchases':'Покупки','No purchases yet':'Покупок пока нет',
'Overdue':'Просрочено','Due in 7 days':'К оплате в ближайшие 7 дней','Expected in 4 weeks':'Ожидается за 4 недели','Acts without an invoice':'Акты без счёта','Next 4 weeks':'Ближайшие 4 недели','This week':'Эта неделя','Week':'Неделя','Later':'Позже','Remind':'Напомнить','Make invoice':'Выставить счёт','Nothing overdue':'Просрочек нет',
'days late':'дн. просрочки','due':'срок','Mark paid':'Отметить оплату','Open':'Открыть','Not billed':'Не выставлено','Reminder text for the client':'Текст напоминания клиенту',
'Check the data first':'Сначала проверьте данные','Select workers':'Выберите работников','Choose the workers':'Выберите работников','Job report':'Отчёт по объекту'
});
const wDigits=s=>{let d=String(s||'').replace(/\D/g,'');if(d.length===11&&d[0]==='8')d='7'+d.slice(1);return d};
const invDue=i=>i.due||addDays(i.date||today(),(+DB.set.dueDays>0?+DB.set.dueDays:5));
const daysBetween=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const curOid=()=>{const q=R.q.oid;if(q&&by('objects',q))return q;const o=DB.objects.find(x=>!x.archived)||DB.objects[0];return o?o.id:''};
const objPicker=oid=>`<label class="fl"><span>${t('Job')}</span><select data-c="oidSel">${DB.objects.map(o=>`<option value="${o.id}" ${o.id===oid?'selected':''}>${esc(o.name)}${o.archived?' 🗄':''}</option>`).join('')}</select></label>`;
C.oidSel=el=>go(R.page+'?oid='+el.value);
const needJob=()=>{if(!DB.objects.length){toast(t('Add a job first'));return false}return true};
const pageHead=(title,back)=>`<div class="ph"><a class="back" href="#/${back||'more'}">←</a><h1>${t(title)}</h1></div>`;
const goBtn=(label,path,cls)=>btn('go',label,`data-p="${path}"`,cls||'');
const wOpts=()=>DB.workers.filter(isAct).map(w=>[w.id,w.name]);
const objOptsAll=()=>DB.objects.map(o=>[o.id,o.name]);

/* ---------- link buttons: Documents hub, More list, job page ---------- */
(()=>{
  const _docs=PAGES.docs;
  PAGES.docs=()=>{const h=_docs();const oid=curOid();const x=card('Papers & tools',`<div class="quick wrap">${goBtn('🦺 '+t('Safety papers'),'hse?oid='+oid,'pri')}${goBtn('📑 '+t('Contract papers'),'papers?oid='+oid,'pri')}${goBtn('🧱 '+t('Materials'),'mats?oid='+oid)}${goBtn('💰 '+t('Payments to chase'),'cash')}</div>`);return h.replace(/<\/div>\s*$/,x+'</div>')};
  const _more=PAGES.more;
  PAGES.more=()=>{const h=_more();const row=(p,i,a,b)=>`<a class="row big" href="#/${p}">${ico(i)}<div class="rl"><b>${t(a)}</b><small>${t(b)}</small></div><span>›</span></a>`;
    return h.replace(/<\/div>\s*$/,row('hse','objects','Safety papers','Site-access requests, work permits, PPE issue')+row('papers','docs','Contract papers','АОСР, КС-6а, amendments, document package, photo report')+row('mats','objects','Materials','Shopping list from the estimate and purchases')+row('cash','money','Payments to chase','Overdue invoices, unbilled acts, money coming in')+'</div>')};
  const _obj=PAGES.object;
  PAGES.object=()=>{const h=_obj();if((R.q.t||'overview')!=='overview'&&(R.q.t||'')!=='photos')return h;const id=R.id;
    let x='';
    if((R.q.t||'overview')==='overview') x=card('Papers & tools',`<div class="quick wrap">${goBtn('🦺 '+t('Safety papers'),'hse?oid='+id)}${goBtn('📑 '+t('Contract papers'),'papers?oid='+id)}${goBtn('🧱 '+t('Materials'),'mats?oid='+id)}${btn('photoRep','🖼 '+t('Photo report'),`data-oid="${id}"`)}</div>`);
    else x=`<div class="quick wrap">${btn('photoRep','🖼 '+t('Photo report'),`data-oid="${id}"`,'pri')}</div><p class="mut">${t('Tag photos as Before / During / After and give the room, then print the report.')}</p>`;
    return h.replace(/<\/div>\s*$/,x+'</div>')};
})();

/* ================= 1. SAFETY PAPERS ================= */
PAGES.hse=()=>{
  const oid=curOid(), o=by('objects',oid);
  const pm=DB.permits.filter(p=>!oid||p.oid===oid).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const pp=DB.ppe.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,40);
  return `<div class="page">${pageHead('Safety papers')}
${DB.objects.length?objPicker(oid):''}
${card('Site-access request',`<p class="mut">${t('Request to admit people to the site')}</p><div class="quick wrap">${btn('newAccess','📝 '+t('Make the request'),'','pri')}</div>`)}
${card('Work permits',`${pm.length?pm.map(p=>`<div class="row"><div class="rl" data-a="editPermit" data-id="${p.id}"><b>${t('Work permit')} №${esc(p.no||'')} · ${fd(p.date)}</b><small>${esc(p.work||'')}</small></div><div class="rr">${btn('docPermit','🖨',`data-id="${p.id}"`,'sm')}</div></div>`).join(''):empty('No permits yet')}`,btn('newPermit','+',`data-oid="${oid}"`,'sm'))}
${card('PPE log',`${pp.length?pp.map(e=>`<div class="row" data-a="editPpe" data-id="${e.id}"><div class="rl"><b>${esc(wName(e.wid))}</b><small>${fd(e.date)} · ${esc(e.item||'')}${e.size?' ('+esc(e.size)+')':''} × ${esc(e.qty||1)}</small></div></div>`).join(''):empty('No PPE issued yet')}
<div class="quick wrap">${btn('newPpe','+ '+t('Issue PPE'),'','pri')}${btn('docPpeLog','🖨 '+t('Print log'))}</div>${DB.workers.length?`<div class="sub">${t('Personal PPE card')}</div><select id="ppeW">${DB.workers.map(w=>`<option value="${w.id}">${esc(w.name)}</option>`).join('')}</select><div class="quick">${btn('docPpeCard','🪪 '+t('Personal PPE card'))}</div>`:''}`)}</div>`;
};
A.newAccess=()=>{
  if(!needJob())return; const oid=curOid(), o=by('objects',oid);
  openForm({title:'Request to admit people to the site',data:{oid,from:today(),to:o.end||addDays(today(),30),wids:DB.workers.filter(isAct).map(w=>w.id),resp:DB.set.director||'',to_name:(cu(o).rep||'')},
    fields:[{k:'oid',l:'Job',t:'sel',o:objOptsAll},{k:'from',l:'Period from',t:'date',half:1},{k:'to',l:'Period to',t:'date',half:1},{k:'wids',l:'Crew to admit',t:'multi',o:wOpts()},{k:'veh',l:'Vehicles (make, plate)',t:'text'},{k:'resp',l:'Responsible person on site',t:'text',half:1},{k:'rph',l:'Phone of the responsible',t:'text',half:1},{k:'to_name',l:'Addressed to (name, position)',t:'text'}],
    saveLabel:'Make the request',onSave:v=>{if(!(v.wids||[]).length){toast(t('Select workers'));return}setTimeout(()=>openDoc('access',v),0)}});
};
V2DOC.access=p=>{
  const o=by('objects',p.oid),c=co(),k=cu(o),ws=(p.wids||[]).map(id=>by('workers',id)).filter(Boolean);
  const rows=ws.map((w,i)=>{const b=lastBriefing(w.id);return `<tr><td class="c">${i+1}</td><td>${esc(w.name)}</td><td>${esc(w.role||'')}</td><td class="c">${esc(w.phone||'')}</td><td class="c">${b?fd(b):'—'}</td><td class="c">${w.med?fd(w.med):'—'}</td></tr>`}).join('');
  return {title:'Заявка на допуск на объект',orient:'portrait',html:`
<p class="r">${esc(p.to_name||k.rep)}<br>${esc(k.name)}</p><p class="r">от ${esc(c.name)}<br>${c.phone?'тел. '+esc(c.phone):''}</p>
<h2 class="c">ЗАЯВКА<br><small>на допуск на объект</small></h2>
<p>${esc(c.name)} просит допустить на объект «${esc(o.name)}»${o.address?' по адресу: '+esc(o.address):''} в период с <b>${fd(p.from)}</b> по <b>${fd(p.to)}</b> для выполнения работ по договору № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'} следующих работников:</p>
<table class="dt"><thead><tr><th>№</th><th>ФИО</th><th>Должность, профессия</th><th>Телефон</th><th>Последний инструктаж по охране труда</th><th>Медосмотр действителен до</th></tr></thead><tbody>${rows}</tbody></table>
${p.veh?`<p>Транспорт: ${esc(p.veh)}.</p>`:''}
<p>Ответственный за производство работ на объекте: <b>${esc(p.resp||c.dir)}</b>${p.rph?', тел. '+esc(p.rph):''}.</p>
<p>Работники прошли инструктаж по охране труда, обеспечены спецодеждой и средствами индивидуальной защиты, обязуются соблюдать правила внутреннего распорядка и требования безопасности на объекте.</p>
<p><br>${esc(c.name)}<br>Руководитель ___________________ / ${esc(c.dir)} /<br>«___» __________ 20__ г.&nbsp;&nbsp;&nbsp;&nbsp;М.П.</p>`};
};
function formPermit(id,oid){
  const e=id?by('permits',id):{oid:oid||curOid(),date:today(),from:today(),to:today(),type:'height',issuer:DB.set.director||'',resp:'',adm:'',no:String(DB.permits.filter(x=>x.oid===(oid||curOid())).length+1),wids:DB.workers.filter(isAct).map(w=>w.id)};
  openForm({title:id?'Edit permit':'New permit',data:e,fields:[{k:'oid',l:'Job',t:'sel',o:objOptsAll},{k:'no',l:'Permit №',t:'text',half:1},{k:'type',l:'Type',t:'sel',half:1,o:()=>[['height',t('Work at height')],['other',t('Other hazardous work')]]},{k:'date',l:'Date',t:'date'},{k:'from',l:'Valid from',t:'date',half:1},{k:'to',l:'Valid to',t:'date',half:1},{k:'place',l:'Place of work',t:'text'},{k:'work',l:'Work to be done',t:'area',rows:2},{k:'hazards',l:'Hazards',t:'area',rows:2},{k:'measures',l:'Safety measures',t:'area',rows:3},{k:'wids',l:'Brigade',t:'multi',o:wOpts()},{k:'issuer',l:'Issued by (name)',t:'text'},{k:'resp',l:'Responsible foreman (name)',t:'text'},{k:'adm',l:'Admitting person (name)',t:'text'}],
    onSave:v=>{put('permits',Object.assign({},e,v,{id:e.id||uid()}))},onDelete:id?()=>del('permits',id):null});
}
A.newPermit=d=>{if(!needJob())return;formPermit(null,d.oid)}; A.editPermit=d=>formPermit(d.id);
A.docPermit=d=>openDoc('permit',{id:d.id});
V2DOC.permit=p=>{
  const e=by('permits',p.id),o=by('objects',e.oid),c=co(),ws=(e.wids||[]).map(id=>by('workers',id)).filter(Boolean),h=e.type==='height';
  const rows=ws.map((w,i)=>`<tr><td class="c">${i+1}</td><td>${esc(w.name)}</td><td>${esc(w.role||'')}</td><td></td><td></td></tr>`).join('');
  return {title:'Наряд-допуск №'+(e.no||''),orient:'portrait',html:`
<h2 class="c">НАРЯД-ДОПУСК № ${esc(e.no||'___')}<br><small>на производство работ ${h?'на высоте':'повышенной опасности'}</small></h2>
<p class="c"><small>Справочный шаблон. Перед применением сверьте с действующими правилами охраны труда и требованиями вашего объекта.</small></p>
${hdr([['Организация',esc(c.name)],['Объект',esc(o.name)+(o.address?', '+esc(o.address):'')],['Место производства работ',esc(e.place||'')],['Работы',esc(e.work||'')],['Срок действия','с '+fd(e.from)+' по '+fd(e.to)],['Опасные факторы',esc(e.hazards||'')],['Меры безопасности',esc(e.measures||'')]])}
<h3>Состав бригады</h3>
<table class="dt"><thead><tr><th>№</th><th>ФИО</th><th>Профессия, должность${h?', группа по безопасности работ на высоте':''}</th><th>С условиями работ ознакомлен (подпись)</th><th>Дата</th></tr></thead><tbody>${rows||'<tr><td colspan="5" class="c">—</td></tr>'}</tbody></table>
<p>Наряд-допуск выдал: ${esc(e.issuer||'__________')} _____________ «___» __________ 20__ г.<br>
Ответственный руководитель работ: ${esc(e.resp||'__________')} _____________<br>
Допускающий: ${esc(e.adm||'__________')} _____________</p>
<h3>Закрытие наряда-допуска</h3><p>Работы выполнены в полном объёме / не выполнены (нужное отметить), люди выведены, материалы и инструмент убраны.<br>Ответственный руководитель работ _____________ «___» __________ 20__ г. ____:____<br>Допускающий _____________</p>`};
};
function formPpe(id){
  const e=id?by('ppe',id):{date:today(),qty:1,months:12,wids:[]};
  const fields=id?[{k:'wid',l:'Worker',t:'sel',o:()=>DB.workers.map(w=>[w.id,w.name])}]:[{k:'wids',l:'Workers',t:'multi',o:wOpts()}];
  fields.push({k:'item',l:'Item (helmet, harness, gloves…)',t:'text',req:1},{k:'size',l:'Size',t:'text',half:1},{k:'qty',l:'Quantity',t:'num',half:1},{k:'months',l:'Wear period, months',t:'num',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'note',l:'Note',t:'text'});
  openForm({title:id?'Edit PPE entry':'Issue PPE',data:e,fields,onSave:v=>{
    if(id){put('ppe',Object.assign({},e,v))}
    else{const ws=v.wids||[];if(!ws.length){toast(t('Choose the workers'));return}ws.forEach(w=>put('ppe',{id:uid(),wid:w,date:v.date||today(),item:v.item,size:v.size||'',qty:v.qty||1,months:v.months||0,note:v.note||''}))}},
    onDelete:id?()=>del('ppe',id):null});
}
A.newPpe=()=>formPpe(); A.editPpe=d=>formPpe(d.id);
A.docPpeLog=()=>openDoc('ppelog',{});
A.docPpeCard=()=>{const w=$('#ppeW');if(w)openDoc('ppecard',{wid:w.value})};
const ppeEnd=e=>e.months>0?(()=>{const d=new Date((e.date||today())+'T12:00:00');d.setMonth(d.getMonth()+(+e.months));return fd(d.toISOString().slice(0,10))})():'до износа';
V2DOC.ppelog=p=>{const c=co();const es=DB.ppe.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const rows=es.map((e,i)=>{const w=by('workers',e.wid)||{name:'?',role:''};return `<tr><td class="c">${i+1}</td><td class="c">${fd(e.date)}</td><td>${esc(w.name)}</td><td>${esc(w.role||'')}</td><td>${esc(e.item)}${e.size?', размер '+esc(e.size):''}</td><td class="c">${esc(e.qty||1)}</td><td class="c">${ppeEnd(e)}</td><td></td></tr>`}).join('');
  let blank='';for(let i=es.length;i<Math.max(10,es.length+3);i++)blank+=`<tr class="blank"><td class="c">${i+1}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`;
  return {title:'Журнал выдачи СИЗ',orient:'landscape',html:`<h2 class="c">ЖУРНАЛ УЧЁТА ВЫДАЧИ СРЕДСТВ ИНДИВИДУАЛЬНОЙ ЗАЩИТЫ</h2><p class="c">${esc(c.name)}</p>
<table class="dt"><thead><tr><th>№</th><th>Дата выдачи</th><th>ФИО</th><th>Должность, профессия</th><th>Наименование СИЗ</th><th>Кол-во</th><th>Срок носки до</th><th>Подпись получившего</th></tr></thead><tbody>${rows}${blank}</tbody></table>`}};
V2DOC.ppecard=p=>{const w=by('workers',p.wid),c=co();const es=DB.ppe.filter(e=>e.wid===w.id).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const rows=es.map((e,i)=>`<tr><td class="c">${i+1}</td><td>${esc(e.item)}</td><td class="c">${esc(e.size||'')}</td><td class="c">${esc(e.qty||1)}</td><td class="c">${fd(e.date)}</td><td class="c">${ppeEnd(e)}</td><td></td><td></td></tr>`).join('');
  let blank='';for(let i=es.length;i<Math.max(10,es.length+3);i++)blank+=`<tr class="blank"><td class="c">${i+1}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`;
  return {title:'Карточка СИЗ — '+w.name,orient:'portrait',html:`<h2 class="c">ЛИЧНАЯ КАРТОЧКА УЧЁТА ВЫДАЧИ СИЗ</h2><p class="c">${esc(c.name)}</p>
${hdr([['ФИО',esc(w.name)],['Должность, профессия',esc(w.role||'')]])}
<table class="dt"><thead><tr><th>№</th><th>Наименование СИЗ</th><th>Размер</th><th>Кол-во</th><th>Дата выдачи</th><th>Срок носки до</th><th>Подпись получившего</th><th>Возврат (дата, подпись)</th></tr></thead><tbody>${rows}${blank}</tbody></table>`}};

/* ================= 2. CONTRACT PAPERS: АОСР, КС-6а, amendments, package ================= */
PAGES.papers=()=>{
  const oid=curOid(), o=by('objects',oid); if(!o)return `<div class="page">${pageHead('Contract papers')}${empty('Add a job first',btn('newObj',t('Add a job'),'','pri'))}</div>`;
  const ao=DB.aosr.filter(a=>a.oid===oid).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const acts=actsOf(oid), m=today().slice(0,7);
  const ch=(o.changes||[]).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  return `<div class="page">${pageHead('Contract papers')}${objPicker(oid)}
${card('Hidden-works acts (АОСР)',`<p class="mut">${t('Not needed for most apartment repairs — made for sites that require it.')}</p>${ao.length?ao.map(a=>`<div class="row"><div class="rl" data-a="editAosr" data-id="${a.id}"><b>${t('Act №')}${esc(a.no||'')} · ${fd(a.date)}</b><small>${esc(a.work||'')}</small></div><div class="rr">${btn('docAosr','🖨',`data-id="${a.id}"`,'sm')}</div></div>`).join(''):''}`,btn('newAosr','+',`data-oid="${oid}"`,'sm'))}
${card('Work log КС-6а',`<p class="mut">${t('Simplified summary built automatically from the estimate and acts.')}</p><div class="frow"><label>${t('Month')}<input type="month" id="k6m" value="${m}"></label></div><div class="quick">${btn('docKs6a','🖨 '+t('Print КС-6а'),`data-oid="${oid}"`,'pri')}</div>`)}
${card('Price changes → amendment',ch.length?ch.map((c,i)=>`<div class="row"><div class="rl"><b>${fd(c.date)} · ${c.delta<0?'−':'+'}${fm(Math.abs(c.delta))}</b><small>${esc(c.reason||'')}</small></div><div class="rr">${btn('newAmend','🖨',`data-oid="${oid}" data-cid="${c.id}"`,'sm')}</div></div>`).join(''):`<p class="mut">${t('No price changes yet. Add one on the job page.')}</p>`)}
${card('Document package',acts.length?`<p class="mut">${t('Contract, estimate, КС-2, КС-3 and invoices of one act, in one go.')}</p><select id="pkA">${acts.map(a=>`<option value="${a.id}">№${esc(a.no)} · ${fd(a.date)} · ${fm(actTotal(a))}</option>`).join('')}</select><div class="quick">${btn('docPkg','📦 '+t('Make the package'),`data-oid="${oid}"`,'pri')}</div><p class="mut">${t('Package is for printing: use Print → Save as PDF.')}</p>`:empty('No acts yet'))}
${card('Photo report',`<p class="mut">${t('Tag photos as Before / During / After and give the room, then print the report.')}</p><div class="quick">${btn('photoRep','🖼 '+t('Photo report'),`data-oid="${oid}"`,'pri')}</div>`)}</div>`;
};
function formAosr(id,oid){
  const e=id?by('aosr',id):{oid,date:today(),from:today(),to:today(),no:String(DB.aosr.filter(x=>x.oid===oid).length+1),rep:cu(by('objects',oid)).rep||'',next:''};
  openForm({title:id?'Edit hidden-works act':'New hidden-works act',data:e,fields:[{k:'no',l:'Act №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'work',l:'Hidden work presented',t:'area',rows:2},{k:'place',l:'Where (axes, levels, rooms)',t:'text'},{k:'project',l:'Project documents',t:'text'},{k:'mats',l:'Materials used (with certificates)',t:'area',rows:2},{k:'docs',l:'Supporting documents (schemes, test reports)',t:'area',rows:2},{k:'from',l:'Work started',t:'date',half:1},{k:'to',l:'Work finished',t:'date',half:1},{k:'norm',l:'Standards the work follows',t:'text'},{k:'next',l:'Next works allowed',t:'text'},{k:'extra',l:'Extra notes',t:'text'},{k:'rep',l:'Customer representative (name)',t:'text'}],
    onSave:v=>{put('aosr',Object.assign({},e,v,{id:e.id||uid(),oid:e.oid}))},onDelete:id?()=>del('aosr',id):null});
}
A.newAosr=d=>formAosr(null,d.oid); A.editAosr=d=>formAosr(d.id);
A.docAosr=d=>openDoc('aosr',{id:d.id});
V2DOC.aosr=p=>{
  const e=by('aosr',p.id),o=by('objects',e.oid),c=co(),k=cu(o);
  return {title:'АОСР №'+(e.no||''),orient:'portrait',html:`
<h2 class="c">АКТ № ${esc(e.no||'___')}<br><small>освидетельствования скрытых работ</small></h2>
<table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(e.date)}</td></tr></table>
<p><small>Справочный шаблон: сверьте форму с требованиями вашего объекта.</small></p>
${hdr([['Объект',esc(o.name)+(o.address?', '+esc(o.address):'')],['Застройщик / заказчик',esc(reqLine(k.name,k.addr,k.inn,''))],['Лицо, осуществляющее строительство (подрядчик)',esc(reqLine(c.name,c.addr,c.inn,''))]])}
<p>Представители, назначенные для освидетельствования работ: от заказчика — ${esc(e.rep||'__________')}; от подрядчика — ${esc(c.dir)}.</p>
<p>1. К освидетельствованию предъявлены следующие работы: <b>${esc(e.work||'__________')}</b>${e.place?' ('+esc(e.place)+')':''}.</p>
<p>2. Работы выполнены по проектной документации: ${esc(e.project||'__________')}.</p>
<p>3. При выполнении работ применены материалы (с документами о качестве): ${esc(e.mats||'__________')}.</p>
<p>4. Предъявлены документы, подтверждающие соответствие работ: ${esc(e.docs||'__________')}.</p>
<p>5. Даты: начало работ ${e.from?fd(e.from):'__________'}, окончание работ ${e.to?fd(e.to):'__________'}.</p>
<p>6. Работы выполнены в соответствии с: ${esc(e.norm||'__________')}.</p>
<p>7. На основании изложенного разрешается производство последующих работ: ${esc(e.next||'__________')}.</p>
${e.extra?`<p>Дополнительные сведения: ${esc(e.extra)}</p>`:''}
<p>Акт составлен в двух экземплярах.</p>${sigBlock('Представитель подрядчика','Представитель заказчика')}`};
};
A.docKs6a=d=>{const m=($('#k6m')||{}).value||today().slice(0,7);openDoc('ks6a',{oid:d.oid,month:m})};
V2DOC.ks6a=p=>{
  const o=by('objects',p.oid),c=co(),k=cu(o),m=p.month||today().slice(0,7),end=m+'-31',acts=actsOf(o.id); let n=0,body='';
  const dn=(w,f)=>sum(acts.filter(f),a=>sum(a.lines.filter(l=>l.wid===w.id),l=>l.qty));
  groupBySec(worksOf(o.id)).forEach((arr,sec)=>{
    if(sec)body+=`<tr class="dsec"><td colspan="8">${esc(sec)}</td></tr>`;
    arr.forEach(w=>{n++;const up=dn(w,a=>(a.date||'')<=end),mo=dn(w,a=>(a.date||'').slice(0,7)===m),left=Math.max(0,w.qty-up),pc=w.qty?Math.round(up/w.qty*100):0;
      body+=`<tr><td class="c">${n}</td><td>${esc(w.name)}</td><td class="c">${esc(w.unit)}</td><td class="r">${fq(w.qty)}</td><td class="r">${fq(up)}</td><td class="r">${fq(mo)}</td><td class="r">${fq(left)}</td><td class="c">${pc}%</td></tr>`});
  });
  const [y,mm]=m.split('-');
  return {title:'КС-6а '+m,orient:'portrait',html:`<h2 class="c">ЖУРНАЛ УЧЁТА ВЫПОЛНЕННЫХ РАБОТ (форма № КС-6а)<br><small>упрощённая форма, за ${mm}.${y}</small></h2>
${hdr([['Заказчик',esc(reqLine(k.name,k.addr,k.inn,''))],['Подрядчик',esc(reqLine(c.name,c.addr,c.inn,''))],['Объект',esc(o.name)+(o.address?', '+esc(o.address):'')],['Договор','№ '+esc(o.cno||'___')+' от '+(o.cdate?fd(o.cdate):'__________')]])}
<table class="dt"><thead><tr><th>№ п/п</th><th>Наименование работ</th><th>Ед. изм.</th><th>По смете (договору)</th><th>Выполнено с начала работ</th><th>В том числе за месяц</th><th>Остаток</th><th>Готовность</th></tr></thead><tbody>${body||'<tr><td colspan="8" class="c">—</td></tr>'}</tbody></table>${sigBlock('Подрядчик','Заказчик')}`};
};
A.newAmend=d=>{
  const o=by('objects',d.oid); const no=String((o.amendCount||0)+1);
  openForm({title:'Amendment',data:{no,date:today(),newEnd:''},fields:[{k:'no',l:'Amendment №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'newEnd',l:'New end date (optional)',t:'date'},{k:'extra',l:'Other changes (text)',t:'area',rows:3}],saveLabel:'Make the amendment',
    onSave:v=>{setTimeout(()=>openDoc('amend',Object.assign({oid:d.oid,cid:d.cid},v)),0)}});
};
V2DOC.amend=p=>{
  const o=by('objects',p.oid),c=co(),k=cu(o),ch=(o.changes||[]).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const base=o.price>0?+o.price:estTotal(o.id); let run=base,before=base,cur=null;
  for(const x of ch){before=run;run=r2(run+(+x.delta||0));if(x.id===p.cid){cur=x;break}}
  if(!cur)throw new Error('нет изменения цены');
  const up=cur.delta>0,sec=[]; let n=1;
  sec.push(`<p>${n++}. Стороны договорились изменить цену Договора: ${up?'увеличить':'уменьшить'} на <b>${f2(Math.abs(cur.delta))} руб.</b>${cur.reason?' ('+esc(cur.reason)+')':''}. Цена Договора с учётом настоящего Соглашения составляет <b>${f2(run)} руб.</b> (${rubWords(run)}). Прежняя цена: ${f2(before)} руб.</p>`);
  if(p.newEnd)sec.push(`<p>${n++}. Срок окончания работ по Договору устанавливается: <b>${fd(p.newEnd)}</b>.</p>`);
  if(p.extra)sec.push(`<p>${n++}. ${esc(p.extra).replace(/\n/g,'<br>')}</p>`);
  sec.push(`<p>${n++}. Остальные условия Договора остаются неизменными.</p><p>${n++}. Настоящее Соглашение вступает в силу с даты подписания, является неотъемлемой частью Договора и составлено в двух экземплярах, по одному для каждой из Сторон.</p>`);
  return {title:'Доп. соглашение №'+p.no,orient:'portrait',html:`
<h2 class="c">ДОПОЛНИТЕЛЬНОЕ СОГЛАШЕНИЕ № ${esc(p.no)}<br><small>к договору подряда № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}</small></h2>
<table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(p.date)}</td></tr></table>
<p><b>${esc(c.name)}</b>, именуемый(ая) в дальнейшем «Подрядчик», в лице ${esc(c.dir)}, с одной стороны, и <b>${esc(k.name)}</b>, именуемый(ая) в дальнейшем «Заказчик», в лице ${esc(k.rep)}, с другой стороны, заключили настоящее Дополнительное соглашение о нижеследующем:</p>
${sec.join('')}
<h3>Реквизиты и подписи Сторон</h3>${hdr([['Подрядчик',esc(reqLine(c.name,c.addr,c.inn,c.phone))],['Заказчик',esc(reqLine(k.name,k.addr,k.inn,k.phone))]])}${sigBlock('Подрядчик','Заказчик')}`};
};
A.docPkg=d=>{
  const aid=($('#pkA')||{}).value; if(!aid){toast(t('Choose an act'));return}
  openDoc('package',{oid:d.oid,aid});
};
V2DOC.package=p=>{
  const o=by('objects',p.oid),a=by('acts',p.aid),parts=[docContract(o.id),docEstimate(o.id,'est'),docKS2(a.id),docKS3(a.id)];
  DB.invoices.filter(i=>i.aid===a.id).forEach(i=>parts.push(docInvoice(i.id)));
  DB.aosr.filter(x=>x.oid===o.id).forEach(x=>parts.push(V2DOC.aosr({id:x.id})));
  return {title:'Пакет документов — '+o.name,orient:'portrait',nopdf:true,noxls:true,html:parts.map((d,i)=>`<div style="${i<parts.length-1?'page-break-after:always;break-after:page;':''}">${d.html}</div>`).join('')};
};

/* ================= 3. MATERIALS ================= */
function matNeeds(oid){
  const m=new Map();
  worksOf(oid).forEach(w=>(w.mats||'').split('\n').forEach(line=>{const p=line.split(/[;\t]/).map(x=>x.trim());if(p.length>=3&&p[0]){const per=num(p[2]);if(per>0){const key=p[0].toLowerCase()+'|'+(p[1]||'шт').toLowerCase();const r=m.get(key)||{key,name:p[0],unit:p[1]||'шт',need:0,got:0};r.need+=per*w.qty;m.set(key,r)}}}));
  const ob=by('objects',oid)||{},res=ob.matRes==null?5:(+ob.matRes||0);
  DB.mats.filter(x=>x.oid===oid).forEach(x=>{const key=String(x.name||'').toLowerCase()+'|'+String(x.unit||'шт').toLowerCase();const r=m.get(key)||{key,name:x.name,unit:x.unit||'шт',need:0,got:0};r.got+=+x.qty||0;m.set(key,r)});
  return [...m.values()].map(r=>{r.plan=r2(r.need*(1+res/100));r.left=Math.max(0,r2(r.plan-r.got));return r});
}
PAGES.mats=()=>{
  const oid=curOid(), o=by('objects',oid); if(!o)return `<div class="page">${pageHead('Materials')}${empty('Add a job first',btn('newObj',t('Add a job'),'','pri'))}</div>`;
  const ns=matNeeds(oid), ps=DB.mats.filter(x=>x.oid===oid).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const rows=ns.map(r=>{const pc=r.plan?Math.min(100,Math.round(r.got/r.plan*100)):0;return `<div class="row"><div class="rl"><b>${esc(r.name)}</b><small>${t('Needed')} ${fq(r.plan)} ${esc(r.unit)} · ${t('Bought')} ${fq(r.got)} · <u>${t('To buy')} ${fq(r.left)}</u></small><div class="bar"><i style="width:${pc}%"></i></div></div></div>`}).join('');
  return `<div class="page">${pageHead('Materials list')}${objPicker(oid)}
<label class="fl"><span>${t('Reserve, %')}</span><input data-c="matRes" data-oid="${oid}" inputmode="decimal" value="${esc(o.matRes??5)}"></label>
${card('Materials list',ns.length?rows:empty('Fill in “Materials per unit of work” in the estimate to get a list.'),'')}
<div class="quick wrap">${btn('newMat','+ '+t('Record purchase'),`data-oid="${oid}"`,'pri')}${btn('docPurchase','🖨 '+t('Purchase request'),`data-oid="${oid}"`)}${btn('matCopy','⧉ '+t('Copy list'),`data-oid="${oid}"`)}</div>
${card('Purchases',ps.length?ps.map(x=>`<div class="row" data-a="editMat" data-id="${x.id}"><div class="rl"><b>${esc(x.name)}</b><small>${fd(x.date)} · ${fq(x.qty)} ${esc(x.unit||'')}${x.shop?' · '+esc(x.shop):''}</small></div><div class="rr"><b>${x.amount?fm(x.amount):''}</b></div></div>`).join(''):empty('No purchases yet'))}</div>`;
};
C.matRes=(el,d)=>{const o=by('objects',d.oid);o.matRes=num(el.value);put('objects',o);render(true)};
function formMat(id,oid){
  const ns=matNeeds(oid),e=id?by('mats',id):{oid,date:today(),qty:1,rec:true};
  openForm({title:id?'Edit purchase':'New purchase',data:e,fields:[{k:'name',l:'Material',t:'text',req:1,list:'matl'},{k:'unit',l:'Unit',t:'text',half:1},{k:'qty',l:'Quantity',t:'num',half:1,req:1},{k:'amount',l:'Amount, ₽',t:'num',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'shop',l:'Shop / supplier',t:'text'},{k:'rec',l:'Add to expenses',t:'chk'}],
    extra:`<datalist id="matl">${ns.map(r=>`<option value="${esc(r.name)}">`).join('')}</datalist>`,
    onSave:v=>{
      const rec=v.rec; delete v.rec; const m=Object.assign({},e,v,{id:e.id||uid(),oid:e.oid||oid});
      if(!m.unit){const hit=ns.find(r=>r.name.toLowerCase()===String(m.name).toLowerCase());if(hit)m.unit=hit.unit}
      if(rec&&m.amount>0){const ex={id:m.eid||uid(),date:m.date||today(),amount:m.amount,cat:'materials',oid:m.oid,supplier:m.shop||'',desc:`Материалы: ${m.name} × ${fq(m.qty)}${m.unit?' '+m.unit:''}`,mat:m.id};put('expenses',Object.assign(m.eid?by('expenses',m.eid)||{}:{},ex));m.eid=ex.id}
      else if(m.eid){del('expenses',m.eid);m.eid=''}
      put('mats',m)},
    onDelete:id?()=>{if(e.eid)del('expenses',e.eid);del('mats',id)}:null});
}
A.newMat=d=>formMat(null,d.oid); A.editMat=d=>{const m=by('mats',d.id);formMat(d.id,m.oid)};
const matText=oid=>{const o=by('objects',oid),ns=matNeeds(oid).filter(r=>r.left>0);return ns.length?`Заявка на материалы — ${o.name}\n`+ns.map(r=>`• ${r.name}: ${fq(Math.ceil(r.left*100)/100)} ${r.unit}`).join('\n'):''};
A.matCopy=async d=>{const s=matText(d.oid);if(!s){toast(t('Nothing to buy'));return}try{await navigator.clipboard.writeText(s);toast(t('List copied'))}catch(e){prompt('',s)}};
A.docPurchase=d=>{if(!matText(d.oid)){toast(t('Nothing to buy'));return}openDoc('purchase',{oid:d.oid})};
V2DOC.purchase=p=>{
  const o=by('objects',p.oid),c=co(),ns=matNeeds(o.id).filter(r=>r.left>0);
  return {title:'Заявка на материалы',orient:'portrait',html:`<h2 class="c">ЗАЯВКА НА ЗАКУПКУ МАТЕРИАЛОВ</h2><p class="c">${esc(c.name)} · Объект: «${esc(o.name)}»${o.address?', '+esc(o.address):''} · ${fd(today())}</p>`+listTable(['№','Материал','Ед.','Нужно докупить','Цена, ₽','Сумма, ₽'],ns.map((r,i)=>[i+1,esc(r.name),esc(r.unit),fq(Math.ceil(r.left*100)/100),'','']))+`<p><br>Заказал ___________________ / ${esc(c.dir)} /</p>`};
};

/* ================= 4. PAYMENTS TO CHASE ================= */
PAGES.cash=()=>{
  const td=today(), un=DB.invoices.filter(i=>!i.paid);
  const od=un.filter(i=>invDue(i)<td).sort((a,b)=>invDue(a).localeCompare(invDue(b)));
  const soon=un.filter(i=>invDue(i)>=td&&invDue(i)<=addDays(td,7));
  const nb=DB.acts.filter(a=>a.status!=='draft').map(a=>({a,gap:r2(actTotal(a)-sum(DB.invoices.filter(i=>i.aid===a.id),i=>i.amount))})).filter(x=>x.gap>1);
  const wk=[0,0,0,0]; let later=0; un.forEach(i=>{const d=invDue(i),k=d<td?0:Math.floor(daysBetween(td,d)/7);if(k<4)wk[k]+=+i.amount||0;else later+=+i.amount||0});
  const inRange=sum(wk,x=>x);
  const row=i=>{const o=by('objects',i.oid),c=o&&by('clients',o.cid),late=daysBetween(invDue(i),td);
    const msg=`Здравствуйте! Напоминаю об оплате счёта № ${i.no} от ${fd(i.date)} на сумму ${f2(i.amount)} руб. (объект «${o?o.name:''}»). Срок оплаты — ${fd(invDue(i))}. Реквизиты в счёте. Спасибо!`;
    const wa=c&&c.phone?`<a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/${wDigits(c.phone)}?text=${encodeURIComponent(msg)}">💬 ${t('Remind')}</a>`:'';
    return `<div class="row"><div class="rl"><b>${t('Invoice')} №${esc(i.no)} · ${fm(i.amount)}</b><small>${esc(c?c.name:'')} · ${o?esc(o.name):''} · ${t('due')} ${fd(invDue(i))}${late>0?' · '+late+' '+t('days late'):''}</small></div><div class="rr">${wa}${btn('payInv','✓',`data-id="${i.id}"`,'sm')}</div></div>`};
  return `<div class="page">${pageHead('Payments to chase','more')}
<div class="tiles t3"><div class="tile ${od.length?'warnb':''}"><small>${t('Overdue')}</small><b>${fm(sum(od,i=>i.amount))}</b></div><div class="tile"><small>${t('Due in 7 days')}</small><b>${fm(sum(soon,i=>i.amount))}</b></div><div class="tile"><small>${t('Expected in 4 weeks')}</small><b>${fm(inRange)}</b></div></div>
${card('Overdue',od.length?od.map(row).join(''):`<p class="mut">${t('Nothing overdue')}</p>`)}
${soon.length?card('Due in 7 days',soon.map(row).join('')):''}
${nb.length?card('Acts without an invoice',nb.map(x=>`<div class="row"><div class="rl"><b>${t('Act')} №${esc(x.a.no)} · ${esc(oName(x.a.oid))}</b><small>${t('Not billed')}: ${fm(x.gap)}</small></div><div class="rr">${btn('invFromAct',t('Make invoice'),`data-id="${x.a.id}"`,'sm')}</div></div>`).join('')):''}
${card('Next 4 weeks',`<div class="tiles">${wk.map((v,i)=>`<div class="tile"><small>${i===0?t('This week + overdue'):t('Week')+' +'+i}</small><b>${fm(v)}</b></div>`).join('')}${later?`<div class="tile"><small>${t('Later')}</small><b>${fm(later)}</b></div>`:''}</div>`)}</div>`;
};

/* ================= 5. PHOTO REPORT ================= */
(()=>{ /* tag + room right inside the photo window */
  const _v=A.viewPhoto; if(typeof _v!=='function')return;
  A.viewPhoto=async function(d){
    const r=await _v.apply(this,arguments); const p=by('photos',d.id); const lab=document.querySelector('#modal label.fl'); if(!p||!lab||p.mime==='application/pdf'||!p.oid)return r;
    const rooms=[...new Set(DB.photos.filter(x=>x.oid===p.oid&&x.room).map(x=>x.room).concat(DB.works.filter(w=>w.oid===p.oid&&w.sec).map(w=>w.sec)))];
    lab.insertAdjacentHTML('afterend',`<label class="fl"><span>${t('Stage')}</span><select id="ptag"><option value="">${t('No tag')}</option>${[['before','Before'],['during','During'],['after','After']].map(([k,l])=>`<option value="${k}" ${p.tag===k?'selected':''}>${t(l)}</option>`).join('')}</select></label><label class="fl"><span>${t('Room / place')}</span><input id="proom" list="prooms" value="${esc(p.room||'')}"><datalist id="prooms">${rooms.map(x=>`<option value="${esc(x)}">`).join('')}</datalist></label>`);
    const sv=document.getElementById('psave'); if(sv){const old=sv.onclick;sv.onclick=function(){p.tag=$('#ptag').value;p.room=$('#proom').value.trim();return old.apply(this,arguments)}}
    return r;
  };
})();
A.photoRep=async d=>{
  const o=by('objects',d.oid); if(!o){toast(t('Choose a job first'));return}
  const ps=DB.photos.filter(p=>p.oid===o.id&&p.tag&&p.mime!=='application/pdf'); if(!ps.length){toast(t('No tagged photos yet'));return}
  toast(t('Preparing…'));
  const urls={}; for(const p of ps){try{urls[p.id]=await getPhoto(p.id)}catch(e){}}
  const rooms=[...new Set(ps.map(p=>p.room||''))], c=co(); let body='';
  const img=p=>urls[p.id]?`<td style="width:50%;text-align:center;vertical-align:top;padding:4px"><img src="${urls[p.id]}" style="max-width:100%;max-height:240px"><br><small>${fd(p.date)}${p.note?' · '+esc(p.note):''}</small></td>`:'<td></td>';
  rooms.forEach(r=>{
    const bf=ps.filter(p=>(p.room||'')===r&&p.tag==='before'),af=ps.filter(p=>(p.room||'')===r&&p.tag==='after'),dr=ps.filter(p=>(p.room||'')===r&&p.tag==='during');
    body+=`<h3>${esc(r||'—')}</h3>`;
    const n=Math.max(bf.length,af.length);
    if(n){body+=`<table class="dt" style="page-break-inside:avoid"><thead><tr><th>${t('Before')}</th><th>${t('After')}</th></tr></thead><tbody>`+Array.from({length:n},(_,i)=>`<tr>${bf[i]?img(bf[i]):'<td></td>'}${af[i]?img(af[i]):'<td></td>'}</tr>`).join('')+`</tbody></table>`}
    if(dr.length){body+=`<p><b>${t('During')}</b></p><table class="dt"><tbody>`+Array.from({length:Math.ceil(dr.length/2)},(_,i)=>`<tr>${img(dr[2*i])}${dr[2*i+1]?img(dr[2*i+1]):'<td></td>'}</tr>`).join('')+`</tbody></table>`}
  });
  showDoc({title:'Фотоотчёт — '+o.name,orient:'portrait',nopdf:true,noxls:true,kind:'photorep',html:`<h2 class="c">ФОТООТЧЁТ</h2><p class="c">${esc(c.name)} · Объект: «${esc(o.name)}»${o.address?', '+esc(o.address):''} · ${fd(today())}</p>${body}`});
};
