'use strict';
/* ================= pay terms per job, personal data, contract price changes ================= */
Object.assign(L,{
'Pay terms by job':'Условия оплаты по объектам','Add pay terms':'Добавить условия','Edit pay terms':'Изменить условия','Transfer to another job':'Перевести на другой объект','Pay by job':'Расчёты по объектам',
'Fixed salary per month':'Оклад за месяц','Fixed amount for the whole job':'Фиксированная сумма за весь объект','Per hour':'За час','Per day / shift':'За день / смену','Per piece / unit':'За штуку / единицу','Per m² of work':'За м² работ',
'Pay type':'Тип оплаты','Rate / amount, ₽':'Ставка / сумма, ₽','Valid from':'Действует с','Valid until (optional)':'Действует по (необязательно)','Recalculate already logged days in this period':'Пересчитать уже отмеченные дни за этот период',
'Pay terms by job explain':'Для каждого объекта можно задать свои условия: оклад, ставка за час/день/штуку/м² или сумма за весь объект. Если условий нет — действует ставка из карточки работника.',
'Default rate (no terms for this job)':'Ставка по умолчанию (для объекта нет условий)','No pay terms yet':'Условий оплаты пока нет','Earned':'Начислено','Paid':'Выплачено','Left to pay':'Осталось выплатить','Payments without a job':'Выплаты без объекта','Open-ended':'бессрочно',
'New job':'Новый объект','From date':'С даты','End previous job assignment':'Снять назначение с прежних объектов','Transfer':'Перевести','Worker transferred':'Работник переведён','Pay terms apply from this date':'Условия действуют с этой даты','Choose a job first':'Сначала выберите объект','Add a job first':'Сначала добавьте объект',
'Personal data':'Личные данные','Edit personal data':'Изменить личные данные','Show':'Показать','Hide':'Скрыть','Not filled in':'Не заполнено','Citizenship':'Гражданство','Date of birth':'Дата рождения','Place of birth':'Место рождения','Registration address':'Адрес регистрации','Actual address':'Адрес проживания',
'INN':'ИНН','SNILS':'СНИЛС','Passport series':'Серия паспорта','Passport number':'Номер паспорта','Issued by':'Кем выдан','Issue date':'Дата выдачи','Department code':'Код подразделения','Valid until':'Действует до','Passport (RF)':'Паспорт РФ','Passport':'Паспорт',
'Migration registration valid until':'Миграционный учёт до','Patent №':'Патент №','Patent valid until':'Патент действует до','Insurance (ДМС) valid until':'Полис ДМС до','Migration card №':'Миграционная карта №','Work permit / right to work':'Разрешение на работу',
'Emergency contact':'Контакт на крайний случай','Payment details':'Реквизиты для выплат','Card / bank / SBP phone':'Карта / счёт / телефон для СБП','Check current rules for foreign workers yourself — this form only stores the data.':'Актуальные правила для иностранных работников проверяйте сами — форма только хранит данные.',
'Foreign citizens':'Иностранные граждане','Personal data is stored only in this account on this device.':'Личные данные хранятся только в этом аккаунте на этом устройстве.',
'Russia':'Россия','Belarus':'Беларусь','Kazakhstan':'Казахстан','Kyrgyzstan':'Киргизия','Armenia':'Армения','Uzbekistan':'Узбекистан','Tajikistan':'Таджикистан','Ukraine':'Украина','Moldova':'Молдова','Azerbaijan':'Азербайджан','Georgia':'Грузия','Other country':'Другая страна',
'Contract price':'Цена договора','Agreed contract price, ₽':'Согласованная цена договора, ₽','Leave empty to use the estimate total. Price changes are added on the job page.':'Если пусто — берётся итог сметы. Изменения цены добавляются на странице объекта.',
'Price changes':'Изменения цены','Change price':'Изменить цену','New contract price, ₽':'Новая цена договора, ₽','Reason / agreement №':'Причина / доп. соглашение №','Original price':'Первоначальная цена','from the estimate':'по смете','Estimate total':'Итог сметы','Current price':'Текущая цена','No changes yet':'Изменений пока нет','Remove this price change?':'Удалить это изменение цены?',
'Does not match the estimate':'Не совпадает со сметой','Date':'Дата','Change':'Изменение','Official only':'Только оформленные'
});
const PTYPES=[['month','Fixed salary per month'],['hour','Per hour'],['day','Per day / shift'],['piece','Per piece / unit'],['m2','Per m² of work'],['lump','Fixed amount for the whole job']];
const ptLabel=k=>t((PTYPES.find(x=>x[0]===k)||[0,k])[1]);
const ptShort=k=>({month:'/мес',hour:'/ч',day:'/день',piece:'/ед.',m2:'/м²',lump:' за объект'}[k]||'');
const ptShortT=k=>({month:t('/month'),hour:'/'+t('h'),day:'/'+t('day'),piece:'/'+t('pcs'),m2:'/m²',lump:' '+t('per job')}[k]||'');
Object.assign(L,{'/month':'/мес','day':'день','per job':'за объект'});
function termFor(w,oid,date){
  if(!oid) return null;
  const c=(w.terms||[]).filter(x=>x.oid===oid&&(!x.from||x.from<=date)&&(!x.to||x.to>=date)).sort((a,b)=>(b.from||'').localeCompare(a.from||''));
  return c[0]||null;
}
function rateFor(w,oid,date){   // rate + unit type for a new time entry
  const tm=termFor(w,oid,date);
  if(!tm) return {rate:+w.rate||0,pt:w.payType||'hour'};
  if(tm.type==='month'||tm.type==='lump') return {rate:0,pt:'day'};        // accrues by date, entries only mark attendance
  return {rate:+tm.rate||0,pt:tm.type};
}
function rateTxt(w,oid){          // short Russian text for the payroll sheet
  const tm=oid?termFor(w,oid,today()):null, nf=x=>new Intl.NumberFormat('ru-RU').format(x);
  return tm?`${nf(tm.rate)}${ptShort(tm.type)}`:nf(w.rate||0);
}
const termTxt=tm=>`${fm(tm.rate)}${ptShortT(tm.type)}`;
/* ---------- pay terms ---------- */
function termsCard(w){
  const rows=(w.terms||[]).slice().sort((a,b)=>(b.from||'').localeCompare(a.from||'')).map(tm=>{const o=by('objects',tm.oid),cur=termFor(w,tm.oid,today())===tm;
    return `<div class="row" data-a="editTerm" data-wid="${w.id}" data-id="${tm.id}"><div class="rl"><b>${esc(o?o.name:'?')}</b><small>${ptLabel(tm.type)} · ${tm.from?fd(tm.from):''} → ${tm.to?fd(tm.to):t('Open-ended')}${tm.note?' · '+esc(tm.note):''}</small></div><div class="rr">${cur?chip('●','ok'):''}<b>${termTxt(tm)}</b></div></div>`}).join('');
  const jobs=new Set([...(w.oids||[]),...(w.terms||[]).map(x=>x.oid),...DB.time.filter(e=>e.wid===w.id&&e.oid).map(e=>e.oid),...DB.pays.filter(p=>p.wid===w.id&&p.oid).map(p=>p.oid)]);
  const bal=[...jobs].map(id=>{const o=by('objects',id);if(!o)return '';const b=workerJobBal(w,id);
    return `<a class="row" href="#/object/${id}"><div class="rl"><b>${esc(o.name)}</b><small>${t('Earned')} ${fm(b.earned)} · ${t('Paid')} ${fm(b.paid)}</small></div><div class="rr"><small>${t('Left to pay')}</small><b class="${b.bal>0.5?'warnt':''}">${fm(b.bal)}</b></div></a>`}).join('');
  const free=sum(DB.pays.filter(p=>p.wid===w.id&&!p.oid&&(p.kind==='advance'||p.kind==='salary')),p=>p.amount);
  return card('Pay terms by job',`<p class="mut">${t('Pay terms by job explain')}</p><div class="mut">${t('Default rate (no terms for this job)')}: ${fn(w.rate)} ₽/${unitLabel(w)}</div>${rows||`<p class="mut">${t('No pay terms yet')}</p>`}<div class="quick wrap">${btn('editTerm',t('Add pay terms'),`data-wid="${w.id}"`,'pri')}${btn('wTransfer',t('Transfer to another job'),`data-wid="${w.id}"`)}</div>`)+
  (bal?card('Pay by job',bal+(free>0?`<p class="mut">${t('Payments without a job')}: ${fm(free)}</p>`:'')):'');
}
function formTerm(wid,id){
  const w=by('workers',wid), tm=id?(w.terms||[]).find(x=>x.id===id):{type:'month',from:today(),oid:(w.oids||[])[0]||''};
  if(!DB.objects.length){toast(t('Add a job first'));return}
  openForm({title:id?'Edit pay terms':'Add pay terms',data:Object.assign({apply:true},tm),fields:[{k:'oid',l:'Job',t:'sel',o:()=>jobOptsFor(w).filter(x=>x[0])},{k:'type',l:'Pay type',t:'sel',o:()=>PTYPES.map(([a,b])=>[a,t(b)])},{k:'rate',l:'Rate / amount, ₽',t:'num',req:1},{k:'from',l:'Valid from',t:'date',half:1},{k:'to',l:'Valid until (optional)',t:'date',half:1},{k:'note',l:'Note',t:'text'},{k:'apply',l:'Recalculate already logged days in this period',t:'chk'}],
    onDelete:id?()=>{put('workers',Object.assign({},w,{terms:w.terms.filter(x=>x.id!==id)}))}:null,
    onSave:v=>{
      const nt={id:id||uid(),oid:v.oid,type:v.type,rate:v.rate,from:v.from||today(),to:v.to||'',note:v.note||''};
      let terms=(w.terms||[]).filter(x=>x.id!==nt.id).map(x=>(x.oid===nt.oid&&!x.to&&x.from<nt.from)?Object.assign({},x,{to:addDays(nt.from,-1)}):x);   // new terms close the previous open ones for the same job
      terms.push(nt); const oids=(w.oids||[]).includes(nt.oid)?w.oids:[...(w.oids||[]),nt.oid];
      const w2=put('workers',Object.assign({},w,{terms,oids}));
      if(v.apply) DB.time.filter(e=>e.wid===w.id&&e.oid===nt.oid&&e.date>=nt.from&&(!nt.to||e.date<=nt.to)).forEach(e=>{const r=rateFor(w2,e.oid,e.date);put('time',Object.assign({},e,r))});
    }});
}
A.editTerm=d=>formTerm(d.wid,d.id);
A.wTransfer=d=>{const w=by('workers',d.wid);
  if(DB.objects.filter(o=>o.status!=='lost').length<1){toast(t('Add a job first'));return}
  openForm({title:'Transfer to another job',data:{type:'day',from:today(),end:true},fields:[{k:'oid',l:'New job',t:'sel',o:()=>DB.objects.filter(o=>o.status!=='lost'&&o.status!=='done').map(o=>[o.id,o.name])},{k:'type',l:'Pay type',t:'sel',o:()=>PTYPES.map(([a,b])=>[a,t(b)])},{k:'rate',l:'Rate / amount, ₽',t:'num',req:1},{k:'from',l:'From date',t:'date',hint:'Pay terms apply from this date'},{k:'end',l:'End previous job assignment',t:'chk'}],
    onSave:v=>{
      if(!v.oid){toast(t('Choose a job first'));return false}
      const from=v.from||today(), prev=addDays(from,-1);
      let terms=(w.terms||[]).map(x=>(!x.to&&x.oid!==v.oid&&x.from<=prev)?Object.assign({},x,{to:prev}):x);
      terms.push({id:uid(),oid:v.oid,type:v.type,rate:v.rate,from,to:'',note:''});
      let oids=(w.oids||[]).filter(x=>!v.end||x===v.oid); if(!oids.includes(v.oid)) oids.push(v.oid);
      put('workers',Object.assign({},w,{terms,oids})); toast(t('Worker transferred'));
    }});
};
/* ---------- personal data ---------- */
const COUNTRIES=[['RU','Russia'],['BY','Belarus'],['KZ','Kazakhstan'],['KG','Kyrgyzstan'],['AM','Armenia'],['UZ','Uzbekistan'],['TJ','Tajikistan'],['UA','Ukraine'],['MD','Moldova'],['AZ','Azerbaijan'],['GE','Georgia'],['XX','Other country']];
const EAEU=['RU','BY','KZ','KG','AM'];
const cLabel=c=>t((COUNTRIES.find(x=>x[0]===c)||COUNTRIES[0])[1]);
function personalFields(c){
  const f=[{k:'citizen',l:'Citizenship',t:'sel',o:()=>COUNTRIES.map(([a,b])=>[a,t(b)])},{k:'bd',l:'Date of birth',t:'date',half:1},{k:'bplace',l:'Place of birth',t:'text',half:1}];
  if(c==='RU') f.push({k:'pSer',l:'Passport series',t:'text',half:1,ph:'46 05'},{k:'pNum',l:'Passport number',t:'text',half:1,ph:'123456'},{k:'pBy',l:'Issued by',t:'area',rows:2},{k:'pDate',l:'Issue date',t:'date',half:1},{k:'pCode',l:'Department code',t:'text',half:1,ph:'230-001'});
  else f.push({k:'pNum',l:'Passport number',t:'text',half:1},{k:'pSer',l:'Passport series',t:'text',half:1},{k:'pBy',l:'Issued by',t:'area',rows:2},{k:'pDate',l:'Issue date',t:'date',half:1},{k:'pExp',l:'Valid until',t:'date',half:1});
  f.push({k:'regAddr',l:'Registration address',t:'text'},{k:'addr',l:'Actual address',t:'text'},{k:'inn',l:'INN',t:'text',half:1},{k:'snils',l:'SNILS',t:'text',half:1});
  if(c!=='RU'){ f.push({k:'migCard',l:'Migration card №',t:'text',half:1},{k:'migTo',l:'Migration registration valid until',t:'date',half:1});
    if(!EAEU.includes(c)) f.push({k:'patent',l:'Patent №',t:'text',half:1},{k:'patentTo',l:'Patent valid until',t:'date',half:1});
    f.push({k:'insTo',l:'Insurance (ДМС) valid until',t:'date'}); }
  f.push({k:'emName',l:'Emergency contact',t:'text',half:1},{k:'emPhone',l:'Phone',t:'tel',half:1},{k:'bank',l:'Card / bank / SBP phone',t:'text',hint:'Payment details'});
  return f;
}
function formPersonal(wid,draft){
  const w=by('workers',wid), d=Object.assign({citizen:'RU'},w,draft||{}), c=d.citizen||'RU';
  openForm({title:'Edit personal data',data:d,fields:personalFields(c),
    extra:`<small>${t('Personal data is stored only in this account on this device.')}${c!=='RU'?' '+t('Check current rules for foreign workers yourself — this form only stores the data.'):''}</small>`,
    after:f=>{f.elements.citizen.onchange=()=>{const cur={};[...f.elements].forEach(el=>{if(el.name&&el.type!=='submit')cur[el.name]=el.value});formPersonal(wid,cur)}},
    onSave:v=>{put('workers',Object.assign({},w,v))}});
}
A.editPersonal=d=>formPersonal(d.wid);
let PII=null; A.togglePII=d=>{PII=PII===d.wid?null:d.wid;render(true)};
const maskV=(s,show)=>!s?'':show?esc(s):'•'.repeat(Math.max(0,String(s).length-3))+esc(String(s).slice(-3));
function personalCard(w){
  const c=w.citizen||'', show=PII===w.id, f=personalFields(c||'RU').filter(x=>x.k!=='citizen'&&x.k!=='note'), secret=['pSer','pNum','inn','snils','migCard','patent','bank'];
  const rows=[['Citizenship',c?cLabel(c):'']].concat(f.map(x=>{let v=w[x.k];if(!v)return [x.l,''];if(x.t==='date')v=fd(v);return [x.l,secret.includes(x.k)?maskV(v,show):esc(v)]}));
  const filled=rows.filter(r=>r[1]!=='').length>1;
  const exp=[['patentTo','Patent valid until'],['migTo','Migration registration valid until'],['pExp','Passport valid until'],['insTo','Insurance (ДМС) valid until']].filter(([k])=>w[k]&&w[k]<=addDays(today(),30)).map(([k,l])=>`<span class="neg">⚠ ${t(l)}: ${fd(w[k])}</span>`).join('<br>');
  return card('Personal data',(filled?kvs(rows):`<p class="mut">${t('Not filled in')}</p>`)+(exp?`<p>${exp}</p>`:'')+`<div class="quick">${btn('editPersonal',t('Edit personal data'),`data-wid="${w.id}"`,'pri')}${filled?btn('togglePII',show?t('Hide'):t('Show'),`data-wid="${w.id}"`,'sm'):''}</div>`);
}
/* ---------- contract price ---------- */
function priceCard(o){
  const f=objFin(o.id), ch=(o.changes||[]).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')), base=o.price>0?+o.price:f.estimate;
  const rows=ch.map(c=>`<div class="row" data-a="delPrice" data-id="${o.id}" data-cid="${c.id}"><div class="rl"><b>${fd(c.date)}</b><small>${esc(c.reason||'')}</small></div><div class="rr"><b class="${c.delta<0?'neg':'pos'}">${c.delta<0?'−':'+'}${fm(Math.abs(c.delta))}</b></div></div>`).join('');
  return card('Contract price',`<div class="tiles t3"><div class="tile"><small>${t('Original price')}</small><b>${fm(base)}</b><small>${o.price>0?'':t('from the estimate')}</small></div><div class="tile"><small>${t('Current price')}</small><b>${fm(f.contract)}</b></div><div class="tile ${Math.abs(f.contract-f.estimate)>1?'warnb':''}"><small>${t('Estimate total')}</small><b>${fm(f.estimate)}</b></div></div>
${ch.length?`<div class="sub">${t('Price changes')}</div>${rows}`:`<p class="mut">${t('No changes yet')}</p>`}<div class="quick">${btn('chgPrice',t('Change price'),`data-id="${o.id}"`)}</div>`);
}
A.chgPrice=d=>{const o=by('objects',d.id), cur=contractPrice(o.id);
  openForm({title:'Change price',data:{date:today(),newPrice:cur},fields:[{k:'date',l:'Date',t:'date',half:1},{k:'newPrice',l:'New contract price, ₽',t:'num',half:1,req:1},{k:'reason',l:'Reason / agreement №',t:'text'}],
    onSave:v=>{const delta=r2(v.newPrice-cur); if(!delta) return; put('objects',Object.assign({},o,{changes:[...(o.changes||[]),{id:uid(),date:v.date||today(),delta,reason:v.reason||''}]}))}})};
A.delPrice=d=>{const o=by('objects',d.id);askConfirm(t('Remove this price change?'),()=>{put('objects',Object.assign({},o,{changes:(o.changes||[]).filter(c=>c.id!==d.cid)}))})};
Object.assign(L,{'Change price':'Изменить цену'});
