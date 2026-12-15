'use strict';
/* ================= v2.7: contracts — subcontract, short contract, supplementary agreement, material supply,
   civil-law contract with a worker (+ act), fixed-term employment contract (+ hire order); extra options on the main contract ================= */
if(!COLS.includes('agreements'))COLS.push('agreements');

Object.assign(L,{
'Contracts':'Договоры','Contract with the client':'Договор с клиентом','Contracts & agreements':'Договоры и соглашения','Subcontract':'Договор субподряда','Short contract (small job)':'Короткий договор (мелкая работа)','Supplementary agreement':'Дополнительное соглашение','Material supply contract':'Договор поставки материалов','Contract with a worker (civil-law, ГПХ)':'Договор с работником (ГПХ)','Fixed-term employment contract':'Срочный трудовой договор',
'Subcontracts, short contracts, amendments and supplier contracts for a job':'Субподряд, короткий договор, допсоглашения и договоры поставки по объекту','Worker contracts':'Договоры с работниками','Agreement №':'Договор №','New agreement':'Новый договор','Edit agreement':'Изменить договор','Counterparty (name)':'Контрагент (название)','Represented by':'В лице','Counterparty TIN (ИНН)':'ИНН контрагента','Counterparty address':'Адрес контрагента','Counterparty bank details':'Реквизиты контрагента','Price, ₽':'Цена, ₽','Retention %':'Удержание, %','Retention % (held until final acceptance)':'Удержание, % (до окончательной приёмки)','Payment term, working days':'Срок оплаты, раб. дней','Materials':'Материалы','Contractor supplies':'Материалы подрядчика','Client supplies':'Материалы заказчика','As agreed in the estimate':'Как в смете','Main contract (if any)':'Основной договор (если есть)','Scope of work':'Состав работ','Goods (list, quantity)':'Товар (перечень, количество)','Delivery':'Доставка','Supplier delivers':'Доставка поставщиком','Buyer picks up':'Самовывоз','Delivery date':'Срок поставки','Delivery address':'Адрес поставки','Payment terms':'Условия оплаты','New price, ₽':'Новая цена, ₽','New end date':'Новый срок окончания','Add / change in scope':'Дополнение / изменение объёма','Worker':'Работник','Work to be done':'Работа','Work from':'Работа с','Work to':'Работа по','Payment, ₽':'Оплата, ₽','Payment procedure':'Порядок оплаты','Self-employed (НПД, pays own tax)':'Самозанятый (НПД, сам платит налог)','Passport / ID details (optional)':'Паспорт / данные (необязательно)','Position':'Должность','Start date':'Дата начала','End date':'Дата окончания','Basis for fixed term (ТК РФ ст. 59)':'Основание срочности (ТК РФ ст. 59)','Pay (salary), ₽ per month':'Оклад, ₽ в месяц','Probation, months':'Испытание, мес.','Place of work':'Место работы','Act of completed work':'Акт выполненных работ','Hire order':'Приказ о приёме','Customer is':'Заказчик —','Company / sole trader':'Организация / ИП','Private person':'Физическое лицо','Retention % until final acceptance':'Удержание % до окончательной приёмки','Choose a worker':'Выберите работника','Add a worker first':'Сначала добавьте работника','No agreements yet':'Договоров пока нет','Contracts for a job':'Договоры по объекту','Draft for you to check — have a lawyer or accountant approve the template before using it with real people.':'Черновик для проверки — перед использованием юрист или бухгалтер должен утвердить шаблон.'
});

const AKIND={sub:'Subcontract',short:'Short contract (small job)',supp:'Supplementary agreement',supply:'Material supply contract',gph:'Contract with a worker (civil-law, ГПХ)',fixed:'Fixed-term employment contract'};
const AKB={sub:'🏗',short:'📄',supp:'➕',supply:'🧱',gph:'👷',fixed:'🧾'};
const SELP=[['yes','Yes']];
const sect=a=>a.map(([h,ps],i)=>`<h3>${i+1}. ${h}</h3>`+ps.filter(Boolean).map((p,j)=>`<p>${i+1}.${j+1}. ${p}</p>`).join('')).join('');
const amtB=x=>`<b>${f2(x)} руб.</b> (${rubWords(x)})`;
const reqCell=(role,name,lines)=>`<td><b>${role}</b><br>${esc(name)}<br>${lines.filter(Boolean).join('<br>')}<br><br>_____________ / ${'_____________'} /</td>`;
const myReq=c=>[c.inn?'ИНН '+esc(c.inn):'',c.ogrn?'ОГРН(ИП) '+esc(c.ogrn):'',esc(c.addr),c.phone?'тел. '+esc(c.phone):'',c.bank?esc(c.bank)+'<br>БИК '+esc(c.bik)+'<br>р/с '+esc(c.rs)+(c.ks?'<br>к/с '+esc(c.ks):''):''];
const theirReq=r=>[r.pinn?'ИНН '+esc(r.pinn):'',esc(r.paddr||''),r.pph?'тел. '+esc(r.pph):'',esc(r.pbank||'').replace(/\n/g,'<br>')];
const signT=(a,b)=>`<table class="sg"><tr>${a}${b}</tr></table>`;
const agHead=(r,title,sub)=>{const c=co();return `<h2 class="c">${title} № ${esc(r.no||'___')}${sub?'<br><small>'+sub+'</small>':''}</h2><table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(r.date)}</td></tr></table>`};
const objLine=o=>`«${esc(o.name)}»${o.address?', расположенном по адресу: '+esc(o.address):''}`;
const mtxt=m=>m==='client'?'Материалы и оборудование, необходимые для выполнения работ, предоставляются '+'Заказчиком в необходимом количестве и надлежащего качества.':m==='mixed'?'Перечень материалов, предоставляемых каждой из Сторон, определяется в Смете.':'Работы выполняются из материалов и с использованием инструмента Подрядчика; стоимость материалов включена в цену работ.';
const stat=()=>'';
const PERS='паспорт серия ______ № __________, выдан ____________________________, дата выдачи «___».___.______ г., зарегистрирован(а) по адресу: ______________________________';

/* ---------- documents ---------- */
function agrSub(r){
  const o=by('objects',r.oid)||{},c=co(),price=num(r.price),pre=num(r.prepay),ret=num(r.ret),pd=num(r.payd)||10;
  const mt=mtxt(r.mat==='client'?'client':r.mat).replace('Подрядчика','Субподрядчика').replace('Заказчиком','Генподрядчиком').replace('Заказчика','Генподрядчика').replace('Подрядчик','Субподрядчик').replace('Стороны','Стороны');
  const body=sect([
   ['Предмет договора',[
    `Субподрядчик обязуется по заданию Генподрядчика выполнить ${r.scope?esc(r.scope).replace(/\n/g,'; '):'строительные (ремонтно-отделочные) работы'} на объекте ${objLine(o)} (далее — Объект), а Генподрядчик обязуется создать условия для выполнения работ, принять их результат и оплатить.`,
    r.gc?`Работы выполняются в рамках договора, заключённого Генподрядчиком с Заказчиком: ${esc(r.gc)}. Субподрядчик обязан соблюдать условия основного договора в части, относящейся к его работам.`:'',
    'Объём и состав работ определяются Сметой (Приложение № 1), которая является неотъемлемой частью настоящего договора.']],
   ['Сроки',[`Начало работ: ${r.start?longDate(r.start):'__________'}. Окончание работ: ${r.end?longDate(r.end):'__________'}.`,'Сроки продлеваются на период задержки, возникшей по вине Генподрядчика или по причинам, не зависящим от Субподрядчика (отсутствие фронта работ, допуска на Объект, поставки материалов Генподрядчика и т. п.), при условии уведомления об этом.']],
   ['Цена и порядок расчётов',[
    `Цена работ по Смете составляет ${amtB(price)}${DB.set.vat?'':', НДС не облагается'}.`,
    pre?`Генподрядчик перечисляет аванс в размере ${pre}% (${f2(price*pre/100)} руб.) в течение ${pd} рабочих дней с даты подписания договора.`:'',
    `Оплата выполненных работ производится на основании подписанных Сторонами актов о приёмке (КС-2) и справок о стоимости (КС-3) в течение ${pd} рабочих дней с даты подписания.`,
    ret?`Из каждого платежа Генподрядчик удерживает ${ret}% стоимости принятых работ в качестве обеспечения гарантийных обязательств. Удержанная сумма выплачивается в течение ${pd} рабочих дней после подписания итогового акта приёмки всех работ и устранения замечаний.`:'',
    'Дополнительные работы, не включённые в Смету, выполняются только после письменного согласования объёма и цены.']],
   ['Материалы и инструмент',[mt]],
   ['Права и обязанности',[
    'Субподрядчик обязан: выполнить работы качественно, в соответствии со Сметой, проектной документацией, строительными нормами и правилами; своевременно устранять выявленные недостатки за свой счёт; вести исполнительную документацию (акты скрытых работ и др.); содержать участок работ в чистоте.',
    'Генподрядчик обязан: передать фронт работ и допуск на Объект; обеспечить подключение к электроэнергии и воде, бытовые помещения и хранение материалов; принять результат работ и оплатить его.',
    'Субподрядчик направляет на Объект только работников, оформленных надлежащим образом, прошедших медицинский осмотр, обучение и обеспеченных спецодеждой и СИЗ. По требованию Генподрядчика Субподрядчик предоставляет гарантийное письмо и список работников для оформления допуска и вводного инструктажа.',
    'Субподрядчик несёт ответственность за действия своих работников и соблюдение ими требований охраны труда, пожарной безопасности и внутреннего распорядка на Объекте.']],
   ['Сдача и приёмка',['По завершении работ (этапа) Субподрядчик передаёт Генподрядчику акт КС-2, справку КС-3 и исполнительную документацию.','Генподрядчик в течение 5 (пяти) рабочих дней рассматривает документы и подписывает их либо направляет мотивированный отказ с перечнем недостатков и сроками устранения. Если отказ не получен в этот срок, работы считаются принятыми.']],
   ['Гарантии',[`Гарантийный срок на выполненные работы — ${num(r.warranty)||12} мес. с даты подписания итогового акта. Недостатки, выявленные в гарантийный срок, устраняются Субподрядчиком за свой счёт в согласованный срок.`]],
   ['Ответственность сторон',[
    `За просрочку оплаты Генподрядчик уплачивает неустойку ${num(r.penalty)||0.1}% от неоплаченной суммы за каждый день просрочки.`,
    `За просрочку окончания работ по вине Субподрядчика он уплачивает неустойку ${num(r.penalty)||0.1}% от стоимости невыполненных работ за каждый день просрочки.`,
    'Стороны освобождаются от ответственности при наступлении обстоятельств непреодолимой силы.']],
   ['Охрана труда',['Субподрядчик самостоятельно организует инструктажи своих работников и несёт ответственность за их безопасность. Генподрядчик проводит вводный инструктаж по правилам Объекта и согласовывает допуск и наряды-допуски на опасные виды работ.']],
   ['Заключительные положения',['Споры решаются переговорами, а при недостижении согласия — в арбитражном суде (по месту ответчика), после претензионного порядка (срок ответа на претензию — 10 календарных дней).','Изменения и дополнения действительны, если оформлены в письменном виде и подписаны обеими Сторонами. Договор составлен в двух экземплярах, по одному для каждой Стороны.']]
  ]);
  return `${agHead(r,'ДОГОВОР СУБПОДРЯДА','на выполнение строительных (ремонтно-отделочных) работ')}
<p><b>${esc(r.pname||'__________')}</b>, именуемое в дальнейшем «Генподрядчик», в лице ${esc(r.prep||'__________')}, с одной стороны, и <b>${esc(c.name)}</b>, именуемый(ая) в дальнейшем «Субподрядчик», в лице ${esc(c.dir)}, с другой стороны, заключили настоящий договор о нижеследующем:</p>${body}
<h3>${11}. Реквизиты и подписи сторон</h3>${signT(reqCell('Генподрядчик',r.pname||'__________',theirReq(r)).replace('_____________ / _____________ /','_____________ / '+esc(r.prep||'_____________')+' /'),reqCell('Субподрядчик',c.name,myReq(c)).replace('_____________ / _____________ /','_____________ / '+esc(c.dir)+' /'))}`;
}
function agrShort(r){
  const o=by('objects',r.oid)||{},c=co(),k=cu(o),price=num(r.price),pre=num(r.prepay);
  const pers=o.cparty==='person';
  const body=sect([
   ['Предмет',[`Подрядчик выполняет по заданию Заказчика следующие работы: ${r.scope?esc(r.scope).replace(/\n/g,'; '):'__________'} на объекте ${objLine(o)}, а Заказчик принимает и оплачивает их.`]],
   ['Сроки',[`Начало: ${r.start?longDate(r.start):'__________'}. Окончание: ${r.end?longDate(r.end):'__________'}.`]],
   ['Цена и оплата',[`Цена работ — ${amtB(price)}.${pre?` Предоплата ${pre}% (${f2(price*pre/100)} руб.) вносится до начала работ, остаток — после подписания акта.`:' Оплата — после подписания акта.'}`,'Дополнительные работы выполняются только после согласия Заказчика на цену.']],
   ['Приёмка и гарантия',['Работы принимаются по акту. Если Заказчик в течение 3 рабочих дней не подписал акт и не заявил обоснованных замечаний, работы считаются принятыми.',`Гарантия на работы — ${num(r.warranty)||12} мес.; недостатки по гарантии устраняются бесплатно.`]],
   ['Ответственность и споры',[`За просрочку оплаты или окончания работ виновная Сторона уплачивает ${num(r.penalty)||0.1}% в день от соответствующей суммы. Споры решаются переговорами, затем в суде.`]]
  ]);
  return `${agHead(r,'ДОГОВОР ПОДРЯДА','на выполнение работ (краткая форма)')}
<p><b>${esc(c.name)}</b>, именуемый(ая) «Подрядчик», в лице ${esc(c.dir)}, и <b>${esc(k.name)}</b>${pers?', '+PERS:', в лице '+esc(k.rep)}, именуемый(ая) «Заказчик», заключили договор о нижеследующем:</p>${body}
<h3>6. Реквизиты и подписи</h3>${signT(reqCell('Подрядчик',c.name,myReq(c)).replace('_____________ / _____________ /','_____________ / '+esc(c.dir)+' /'),reqCell('Заказчик',k.name,[k.inn?'ИНН '+esc(k.inn):'',esc(k.addr),k.phone?'тел. '+esc(k.phone):'']))}`;
}
function agrSupp(r){
  const o=by('objects',r.oid)||{},c=co(),k=cu(o),items=[];
  if(num(r.price))items.push(`Цена работ по договору изложить в следующей редакции: ${amtB(num(r.price))}.`);
  if(r.end)items.push(`Срок окончания работ изложить в следующей редакции: ${longDate(r.end)}.`);
  if(r.scope)items.push(`Объём работ изменить (дополнить): ${esc(r.scope).replace(/\n/g,'; ')}.`);
  if(!items.length)items.push('__________________________________________.');
  const base=`договору подряда № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}`;
  return `${agHead(r,'ДОПОЛНИТЕЛЬНОЕ СОГЛАШЕНИЕ','к '+base)}
<p><b>${esc(c.name)}</b>, именуемый(ая) «Подрядчик», в лице ${esc(c.dir)}, и <b>${esc(k.name)}</b>, именуемый(ая) «Заказчик», в лице ${esc(k.rep)}, заключили настоящее дополнительное соглашение к ${base} (объект «${esc(o.name||'')}») о нижеследующем:</p>
${items.map((x,i)=>`<p>${i+1}. ${x}</p>`).join('')}${r.reason?`<p>${items.length+1}. Основание изменений: ${esc(r.reason)}.</p>`:''}
<p>${items.length+(r.reason?2:1)}. Остальные условия договора остаются без изменений. Соглашение вступает в силу с даты подписания, составлено в двух экземплярах и является неотъемлемой частью договора.</p>
${signT(reqCell('Подрядчик',c.name,[]).replace('_____________ / _____________ /','_____________ / '+esc(c.dir)+' /'),reqCell('Заказчик',k.name,[]).replace('_____________ / _____________ /','_____________ / '+esc(k.rep)+' /'))}`;
}
function agrSupply(r){
  const c=co(),o=by('objects',r.oid)||{},am=num(r.amount);
  const dl=r.deliv==='buyer'?'Самовывоз: Покупатель забирает товар со склада Поставщика.':`Доставка осуществляется Поставщиком${r.place?' по адресу: '+esc(r.place):''}${o.name&&!r.place?' на объект «'+esc(o.name)+'»':''}.`;
  const body=sect([
   ['Предмет',[`Поставщик обязуется передать в собственность Покупателя, а Покупатель принять и оплатить товар: ${r.goods?esc(r.goods).replace(/\n/g,'; '):'согласно спецификации/накладной'}.`,'Наименование, количество, ассортимент и цена товара указываются в спецификации и/или товарной накладной (УПД).']],
   ['Цена и оплата',[`Общая стоимость товара — ${amtB(am)}.`,r.payt?esc(r.payt):'Оплата производится по выставленному счёту в течение 5 рабочих дней с даты получения товара.']],
   ['Поставка',[`Срок поставки: ${r.date2?longDate(r.date2):'__________'}.`,dl,'Риск случайной гибели товара переходит к Покупателю с момента его передачи по накладной.']],
   ['Качество',['Товар должен соответствовать ГОСТ/ТУ и сопровождаться документами о качестве (сертификаты, паспорта) по запросу Покупателя.','Покупатель вправе заявить о недостатках в течение 5 рабочих дней после получения; Поставщик заменяет товар ненадлежащего качества или возвращает деньги.']],
   ['Ответственность и прочее',['За просрочку поставки Поставщик уплачивает 0,1% от стоимости непоставленного товара за каждый день просрочки; за просрочку оплаты Покупатель — 0,1% от неоплаченной суммы за каждый день.','Споры решаются переговорами, затем в суде. Договор составлен в двух экземплярах.']]
  ]);
  return `${agHead(r,'ДОГОВОР ПОСТАВКИ','материалов')}
<p><b>${esc(r.pname||'__________')}</b>, именуемое в дальнейшем «Поставщик», в лице ${esc(r.prep||'__________')}, и <b>${esc(c.name)}</b>, именуемый(ая) «Покупатель», в лице ${esc(c.dir)}, заключили договор о нижеследующем:</p>${body}
<h3>6. Реквизиты и подписи</h3>${signT(reqCell('Поставщик',r.pname||'__________',theirReq(r)).replace('_____________ / _____________ /','_____________ / '+esc(r.prep||'_____________')+' /'),reqCell('Покупатель',c.name,myReq(c)).replace('_____________ / _____________ /','_____________ / '+esc(c.dir)+' /'))}`;
}
function agrGph(r,part){
  const w=by('workers',r.wid)||{name:'__________'},c=co(),o=by('objects',r.oid)||{},pay=num(r.pay);
  const who=`<b>${esc(w.name)}</b>, ${r.pasp?esc(r.pasp):PERS}`;
  const note=`<p class="noprint mut">⚠ ${t('Draft for you to check — have a lawyer or accountant approve the template before using it with real people.')} Если работа постоянная, с графиком и подчинением, суд или инспекция могут признать отношения трудовыми — тогда оформляйте трудовой договор.</p>`;
  if(part==='act')return `${note}<h2 class="c">АКТ СДАЧИ-ПРИЁМКИ РАБОТ<br><small>к договору № ${esc(r.no||'___')} от ${fd(r.date)}</small></h2><table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(r.end||today())}</td></tr></table>
<p>${who}, именуемый(ая) «Исполнитель», и <b>${esc(c.name)}</b>, именуемый(ая) «Заказчик», в лице ${esc(c.dir)}, составили настоящий акт о том, что Исполнитель выполнил, а Заказчик принял следующую работу: ${esc(r.work||'__________').replace(/\n/g,'; ')}${o.name?' на объекте «'+esc(o.name)+'»':''}.</p>
<p>Работа выполнена в полном объёме, в установленный срок, качественно. Стоимость работы — ${amtB(pay)}. Заказчик претензий по объёму, качеству и срокам не имеет.</p>
${r.self?'<p>Исполнитель является плательщиком налога на профессиональный доход и передаёт Заказчику чек, сформированный в приложении «Мой налог».</p>':''}
${signT(`<td><b>Исполнитель</b><br>${esc(w.name)}<br><br>_____________ / _____________ /</td>`,`<td><b>Заказчик</b><br>${esc(c.name)}<br><br>_____________ / ${esc(c.dir)} /</td>`)}`;
  const body=sect([
   ['Предмет договора',[`Исполнитель обязуется по заданию Заказчика выполнить работу: ${esc(r.work||'__________').replace(/\n/g,'; ')}${o.name?' на объекте '+objLine(o):''}, а Заказчик обязуется принять результат и оплатить его.`,'Работа выполняется лично Исполнителем; привлечение третьих лиц допускается только с согласия Заказчика.']],
   ['Сроки',[`Начало работы: ${r.start?longDate(r.start):'__________'}. Окончание: ${r.end?longDate(r.end):'__________'}.`,'Исполнитель самостоятельно определяет порядок и время работы в пределах срока; правила внутреннего трудового распорядка на него не распространяются, за исключением требований безопасности и пропускного режима на Объекте.']],
   ['Стоимость и порядок оплаты',[`Стоимость работы — ${amtB(pay)}.`,r.payn?esc(r.payn):'Оплата производится после подписания акта сдачи-приёмки, на карту/счёт Исполнителя или наличными.',r.self?'Исполнитель является плательщиком налога на профессиональный доход (самозанятым), самостоятельно уплачивает налог и передаёт Заказчику чек в день расчёта. Заказчик не является налоговым агентом.':'Заказчик, как налоговый агент, удерживает НДФЛ и уплачивает страховые взносы в соответствии с законодательством РФ.']],
   ['Безопасность',['Исполнитель обязан пройти инструктаж по охране труда, соблюдать требования безопасности и использовать выданные средства защиты. Исполнитель подтверждает, что не имеет медицинских противопоказаний для выполнения работы.']],
   ['Приёмка',['Результат передаётся по акту сдачи-приёмки. При обнаружении недостатков Исполнитель устраняет их за свой счёт в согласованный срок.']],
   ['Ответственность и прочее',['За неисполнение обязательств Стороны несут ответственность по законодательству РФ. Споры решаются переговорами, затем в суде. Договор составлен в двух экземплярах.']]
  ]);
  return `${note}${agHead(r,'ДОГОВОР ПОДРЯДА','на выполнение работ физическим лицом')}
<p>${esc(c.name)}, именуемый(ая) «Заказчик», в лице ${esc(c.dir)}, и ${who}, именуемый(ая) «Исполнитель», заключили договор о нижеследующем:</p>${body}
<h3>7. Подписи сторон</h3>${signT(`<td><b>Заказчик</b><br>${esc(c.name)}<br>${myReq(c).filter(Boolean).slice(0,3).join('<br>')}<br><br>_____________ / ${esc(c.dir)} /</td>`,`<td><b>Исполнитель</b><br>${esc(w.name)}<br>${esc(w.phone?'тел. '+w.phone:'')}<br><br><br>_____________ / _____________ /</td>`)}`;
}
function agrFixed(r,part){
  const w=by('workers',r.wid)||{name:'__________'},c=co(),sal=num(r.salary);
  const note=`<p class="noprint mut">⚠ ${t('Draft for you to check — have a lawyer or accountant approve the template before using it with real people.')} Срочный договор допустим только на основаниях ст. 59 ТК РФ (например, на время выполнения определённой работы); при отсутствии основания договор считается бессрочным. Работника нужно оформить в течение 3 дней (приказ, сведения в СФР, трудовая книжка / ЕФС-1).</p>`;
  if(part==='order')return `${note}<h2 class="c">ПРИКАЗ № ${esc(r.no||'___')}<br><small>о приёме работника на работу</small></h2><table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(r.date)}</td></tr></table>
<p>1. Принять <b>${esc(w.name)}</b> на работу ${r.place?'в '+esc(r.place):''} на должность <b>${esc(r.pos||w.role||'__________')}</b>, по срочному трудовому договору, с ${r.start?longDate(r.start):'__________'}${r.end?' по '+longDate(r.end):''}.</p>
<p>2. Установить оклад ${amtB(sal)} в месяц${num(r.prob)?`, испытательный срок ${num(r.prob)} мес.`:', без испытательного срока'}.</p>
<p>Основание: трудовой договор № ${esc(r.no||'___')} от ${fd(r.date)}.</p>
<p><br>Руководитель ______________ / ${esc(c.dir)} /</p><p>С приказом ознакомлен(а): ______________ / ${esc(w.name)} / «___».___.______ г.</p>`;
  const body=sect([
   ['Предмет договора',[`Работодатель принимает Работника на должность ${esc(r.pos||w.role||'__________')}${r.place?', место работы: '+esc(r.place):''}. Работа по настоящему договору является основной.`,'Работник обязуется лично выполнять трудовую функцию, соблюдать правила внутреннего трудового распорядка и требования охраны труда.']],
   ['Срок договора',[`Договор заключается на срок: с ${r.start?longDate(r.start):'__________'}${r.end?' по '+longDate(r.end):' на время выполнения определённой работы'}.`,`Основание срочного характера договора: ${esc(r.basis||'ст. 59 ТК РФ')}.`,num(r.prob)?`Работнику устанавливается испытание ${num(r.prob)} мес.`:'Испытание не устанавливается.']],
   ['Оплата труда',[`Работнику устанавливается оклад ${amtB(sal)} в месяц.`,'Заработная плата выплачивается не реже чем каждые полмесяца: ____ и ____ числа каждого месяца. Из заработной платы удерживаются налоги в порядке, установленном законодательством.']],
   ['Режим работы и отдых',['Продолжительность рабочей недели — ____ часов; выходные дни: ____________. Время начала и окончания работы определяется правилами внутреннего трудового распорядка.','Работнику предоставляется ежегодный оплачиваемый отпуск, при срочном договоре — пропорционально отработанному времени (ТК РФ).']],
   ['Условия труда и охрана труда',['Условия труда — в соответствии с результатами специальной оценки условий труда. Работодатель обеспечивает инструктаж, обучение по охране труда, спецодежду и СИЗ, медицинские осмотры.','Работник подлежит обязательному социальному страхованию в соответствии с законодательством.']],
   ['Заключительные положения',['Договор может быть изменён или расторгнут по основаниям и в порядке, предусмотренном Трудовым кодексом РФ.','Договор составлен в двух экземплярах, имеющих одинаковую силу, по одному для каждой Стороны.']]
  ]);
  return `${note}${agHead(r,'ТРУДОВОЙ ДОГОВОР','срочный')}
<p><b>${esc(c.name)}</b>, именуемый(ая) «Работодатель», в лице ${esc(c.dir)}, и <b>${esc(w.name)}</b>, ${r.pasp?esc(r.pasp):PERS}, именуемый(ая) «Работник», заключили договор о нижеследующем:</p>${body}
<h3>7. Реквизиты и подписи</h3>${signT(`<td><b>Работодатель</b><br>${esc(c.name)}<br>${myReq(c).filter(Boolean).join('<br>')}<br><br>_____________ / ${esc(c.dir)} /</td>`,`<td><b>Работник</b><br>${esc(w.name)}<br>${r.pasp?esc(r.pasp):'паспорт: ____________'}<br><br><br>_____________ / _____________ /<br><small>Один экземпляр получил(а): «___».___.______ г.</small></td>`)}`;
}
V2DOC.agr=p=>{
  const r=by('agreements',p.id);if(!r)return {title:'—',orient:'portrait',html:''};
  const f={sub:agrSub,short:agrShort,supp:agrSupp,supply:agrSupply,gph:agrGph,fixed:agrFixed}[r.kind];
  return {title:t(AKIND[r.kind])+' №'+(r.no||''),orient:'portrait',html:f(r,p.part)};
};

/* ---------- forms ---------- */
const partyF=()=>[{k:'pname',l:'Counterparty (name)',t:'text'},{k:'prep',l:'Represented by',t:'text',half:1},{k:'pinn',l:'Counterparty TIN (ИНН)',t:'text',half:1},{k:'paddr',l:'Counterparty address',t:'text'},{k:'pbank',l:'Counterparty bank details',t:'area'}];
function agrFields(k){
  const b=[{k:'no',l:'Agreement №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1}];
  const matSel={k:'mat',l:'Materials',t:'sel',o:()=>[['contractor',t('Contractor supplies')],['client',t('Client supplies')],['mixed',t('As agreed in the estimate')]]};
  if(k==='sub')return [...b,...partyF(),{k:'gc',l:'Main contract (if any)',t:'text'},{k:'scope',l:'Scope of work',t:'area'},{k:'price',l:'Price, ₽',t:'num',half:1},{k:'prepay',l:'Prepayment %',t:'num',half:1},{k:'ret',l:'Retention % (held until final acceptance)',t:'num',half:1},{k:'payd',l:'Payment term, working days',t:'num',half:1},{k:'start',l:'Start date',t:'date',half:1},{k:'end',l:'End date',t:'date',half:1},{k:'warranty',l:'Warranty, months',t:'num',half:1},{k:'penalty',l:'Penalty % per day',t:'num',half:1},matSel];
  if(k==='short')return [...b,{k:'scope',l:'Scope of work',t:'area'},{k:'price',l:'Price, ₽',t:'num',half:1},{k:'prepay',l:'Prepayment %',t:'num',half:1},{k:'start',l:'Start date',t:'date',half:1},{k:'end',l:'End date',t:'date',half:1},{k:'warranty',l:'Warranty, months',t:'num',half:1},{k:'penalty',l:'Penalty % per day',t:'num',half:1}];
  if(k==='supp')return [...b,{k:'price',l:'New price, ₽',t:'num',half:1,hint:'Leave empty if the price does not change'},{k:'end',l:'New end date',t:'date',half:1},{k:'scope',l:'Add / change in scope',t:'area'},{k:'reason',l:'Reason',t:'text'}];
  if(k==='supply')return [...b,...partyF(),{k:'goods',l:'Goods (list, quantity)',t:'area'},{k:'amount',l:'Price, ₽',t:'num',half:1},{k:'date2',l:'Delivery date',t:'date',half:1},{k:'deliv',l:'Delivery',t:'sel',o:()=>[['supplier',t('Supplier delivers')],['buyer',t('Buyer picks up')]]},{k:'place',l:'Delivery address',t:'text'},{k:'payt',l:'Payment terms',t:'area'}];
  const wk={k:'wid',l:'Worker',t:'sel',o:()=>[['',t('Choose a worker')],...wOpts()]};
  if(k==='gph')return [...b,wk,{k:'work',l:'Work to be done',t:'area'},{k:'start',l:'Work from',t:'date',half:1},{k:'end',l:'Work to',t:'date',half:1},{k:'pay',l:'Payment, ₽',t:'num',half:1},{k:'self',l:'Self-employed (НПД, pays own tax)',t:'chk'},{k:'payn',l:'Payment procedure',t:'area'},{k:'pasp',l:'Passport / ID details (optional)',t:'text'}];
  return [...b,wk,{k:'pos',l:'Position',t:'text',half:1},{k:'place',l:'Place of work',t:'text',half:1},{k:'start',l:'Start date',t:'date',half:1},{k:'end',l:'End date',t:'date',half:1},{k:'basis',l:'Basis for fixed term (ТК РФ ст. 59)',t:'text'},{k:'salary',l:'Pay (salary), ₽ per month',t:'num',half:1},{k:'prob',l:'Probation, months',t:'num',half:1},{k:'pasp',l:'Passport / ID details (optional)',t:'text'}];
}
function formAgr(id,k,oid){
  const e=id?by('agreements',id):(()=>{
    const o=by('objects',oid)||{},cl=cu(o),n=DB.agreements.filter(x=>x.kind===k).length+1,s=DB.set;
    const d={kind:k,oid:oid||'',no:String(n),date:today(),start:o.start||today(),end:o.end||addDays(today(),30),warranty:o.warranty??s.warranty??12,penalty:o.penalty??s.penalty??0.1,prepay:o.prepay??30,mat:o.mat||'contractor',payd:10,basis:'ст. 59 ТК РФ — на время выполнения определённой работы',prob:0};
    if(k==='sub'){Object.assign(d,{pname:cl.name==='__________'?'':cl.name,prep:cl.rep==='__________'?'':cl.rep,pinn:cl.inn,paddr:cl.addr,pph:cl.phone,price:oid?contractPrice(oid):0,ret:5,scope:oid?[...new Set(worksOf(oid).map(w=>w.sec).filter(Boolean))].join('\n'):''})}
    if(k==='short'){Object.assign(d,{price:oid?contractPrice(oid):0,scope:oid?[...new Set(worksOf(oid).map(w=>w.sec).filter(Boolean))].join('\n'):''})}
    if(k==='supp'){d.price=0;d.end=o.end||'';d.reason=''}
    if(k==='supply'){d.place=o.address||'';d.date2=addDays(today(),3);d.deliv='supplier';d.amount=0}
    if(k==='gph'){d.pay=0;d.work='';d.self=true;d.pasp=''}
    return d})();
  openForm({title:id?'Edit agreement':'New agreement',data:e,fields:agrFields(e.kind),
    onSave:v=>{
      if((e.kind==='gph'||e.kind==='fixed')&&!v.wid){toast(t('Choose a worker'));return}
      const rec=put('agreements',Object.assign({},e,v,{id:e.id||uid()}));
      if(e.kind==='fixed'&&!rec.pos){const w=by('workers',rec.wid);if(w&&w.role)rec.pos=w.role}
      setTimeout(()=>openDoc('agr',{id:rec.id}),0)},
    onDelete:id?()=>del('agreements',id):null});
}
A.newAgr=d=>{
  if(d.k==='gph'||d.k==='fixed'){if(!DB.workers.length){toast(t('Add a worker first'));return}return formAgr(null,d.k,d.oid||'')}
  if(!DB.objects.length&&d.k!=='supply'){toast(t('Add a job first'));return}
  formAgr(null,d.k,d.oid||'')};
A.editAgr=d=>formAgr(d.id);
A.printAgr=d=>openDoc('agr',{id:d.id,part:d.part||''});

/* ---------- page ---------- */
PAGES.agreements=()=>{
  const oid=curOid(),o=by('objects',oid);
  const list=ks=>DB.agreements.filter(x=>ks.includes(x.kind)&&(x.kind==='gph'||x.kind==='fixed'||!x.oid||x.oid===oid||x.kind==='supply')).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const row=x=>{const w=by('workers',x.wid),ob=by('objects',x.oid);
    const sub=[w?w.name:'',ob?ob.name:'',x.pname||'',num(x.price)||num(x.pay)||num(x.amount)||num(x.salary)?f2(num(x.price)||num(x.pay)||num(x.amount)||num(x.salary))+' ₽':''].filter(Boolean).join(' · ');
    return `<div class="row"><div class="rl" data-a="editAgr" data-id="${x.id}"><b>${AKB[x.kind]} ${t(AKIND[x.kind])} №${esc(x.no||'')} · ${fd(x.date)}</b><small>${esc(sub)}</small></div><div class="rr">${btn('printAgr','🖨',`data-id="${x.id}"`,'sm')}${x.kind==='gph'?btn('printAgr','📝',`data-id="${x.id}" data-part="act"`,'sm'):''}${x.kind==='fixed'?btn('printAgr','📋',`data-id="${x.id}" data-part="order"`,'sm'):''}</div></div>`};
  const sec=(title,ks)=>card(title,`${list(ks).map(row).join('')||empty('No agreements yet')}<div class="quick wrap">${ks.map(k=>btn('newAgr','+ '+t(AKIND[k]),`data-k="${k}" data-oid="${oid||''}"`,k===ks[0]?'pri':'')).join('')}</div>`);
  return `<div class="page">${pageHead('Contracts & agreements')}${o?objPicker(oid):''}
<p class="mut">${t('Draft for you to check — have a lawyer or accountant approve the template before using it with real people.')}</p>
${card('Contract with the client',`<p class="mut">${t('Contract')}: ${t('Documents')} → ${t('Contract')}</p><div class="quick wrap">${goBtn('📄 '+t('Contract'),'docs?oid='+oid)}</div>`)}
${sec('Contracts for a job',['sub','short','supp','supply'])}
${sec('Worker contracts',['gph','fixed'])}</div>`;
};
(()=>{
  const _docs=PAGES.docs;PAGES.docs=()=>{const h=_docs();return h.replace(/<\/div>\s*$/,card('',`<div class="quick wrap">${goBtn('🤝 '+t('Contracts & agreements'),'agreements?oid='+curOid(),'pri')}</div>`)+'</div>')};
  const _more=PAGES.more;PAGES.more=()=>{const h=_more();return h.replace(/<\/div>\s*$/,`<a class="row big" href="#/agreements">${ico('docs')}<div class="rl"><b>${t('Contracts & agreements')}</b><small>${t('Subcontracts, short contracts, amendments and supplier contracts for a job')}</small></div><span>›</span></a></div>`)};
  if(typeof DOCCAT!=='undefined'){DOCCAT[0][1].push(
   ['Subcontract','Contract with a general contractor, with retention and safety clauses.','A job','agreements'],
   ['Short contract (small job)','One-page work contract for a small private job.','A job','agreements'],
   ['Supplementary agreement','Change the price, deadline or scope of a contract.','A job','agreements'],
   ['Material supply contract','Contract with a supplier of materials.','—','agreements'],
   ['Contract with a worker (civil-law, ГПХ)','Contract with an individual / self-employed worker, plus the act of completed work.','A worker','agreements'],
   ['Fixed-term employment contract','Employment contract with a hire order.','A worker','agreements'])}
  Object.assign(L,{'A worker':'Работник','—':'—'});
  /* extra options on the main contract with the client */
  const _dc=docContract;
  docContract=function(oid){
    const d=_dc(oid),o=by('objects',oid),k=cu(o),ret=num(o.ret);
    if(ret)d.html=d.html.replace('<h3>4. ',`<p>3.6. Из каждого платежа Заказчик вправе удерживать ${ret}% стоимости принятых работ в качестве обеспечения гарантийных обязательств; удержанная сумма выплачивается в течение 10 рабочих дней после подписания итогового акта и устранения замечаний.</p><h3>4. `);
    if(o.cparty==='person'){const a=`<b>${esc(k.name)}</b>, именуемый(ая) в дальнейшем «Заказчик», в лице ${esc(k.rep)},`;d.html=d.html.replace(a,()=>`<b>${esc(k.name)}</b>, ${PERS}, именуемый(ая) в дальнейшем «Заказчик»,`)}
    return d};
})();

/* ---------- discreet home screen: open jobs only, no money (full overview moved to More → Financial overview) ---------- */
(()=>{
  const full=PAGES.home;
  PAGES.overview=()=>full().replace(/<div class="page"><h1>/,`<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>`).replace(/<\/h1>/,'</h1></div>');
  Object.assign(L,{'Financial overview':'Финансовая сводка','Money, tax and alerts — kept off the home screen':'Деньги, налоги и напоминания — убраны с главного экрана','Open jobs':'Открытые объекты','New job':'Новый объект'});
  PAGES.home=()=>{
    const open=DB.objects.filter(o=>!o.archived&&(o.status==='active'||o.status==='quote'||o.status==='paused'));
    const row=o=>{const f=objFin(o.id),c=by('clients',o.cid);return `<a class="row" href="#/object/${o.id}"><div class="rl"><b>${esc(o.name)}</b><small>${esc(c?c.name:'—')}${o.address?' · '+esc(o.address):''}</small><div class="bar"><i style="width:${Math.min(100,Math.round(f.doneShare*100))}%"></i></div></div><div class="rr">${chip(stLabel(OBJ_ST,o.status),stCls[o.status])}</div></a>`};
    return `<div class="page"><div class="ph"><h1>${t('Open jobs')}</h1>${btn('newObj','+ '+t('New job'),'','pri')}</div>
${sampleCount()?`<p class="mut">🧪 ${t('You are looking at sample data.')} ${btn('removeSample',t('Remove sample data'),'','sm')}</p>`:''}
<div class="quick">${btn('qHours','⏱ '+t('Log hours'))}${btn('qTask','✓ '+t('Task'))}</div>
${open.length?`<div class="card">${open.map(row).join('')}</div>`:card('',empty('No active jobs yet',btn('newObj',t('Add a job'),'','pri')))}</div>`;
  };
  const _more=PAGES.more;PAGES.more=()=>{const h=_more();return h.replace(/<\/div>\s*$/,`<a class="row big" href="#/overview">${ico('docs')}<div class="rl"><b>${t('Financial overview')}</b><small>${t('Money, tax and alerts — kept off the home screen')}</small></div><span>›</span></a></div>`)};
})();
