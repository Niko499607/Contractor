'use strict';
/* ================= printable documents (always in Russian — legal forms) ================= */
const co=()=>{const s=DB.set;return{name:s.company||s.director||'__________',dir:s.director||'__________',inn:s.inn||'',ogrn:s.ogrn||'',addr:s.addr||'',phone:s.phone||'',email:s.email||'',bank:s.bank||'',bik:s.bik||'',rs:s.rs||'',ks:s.ks||'',city:s.city||'',okpo:s.okpo||'',okdp:s.okdp||''}};
const cu=o=>{const c=(o&&by('clients',o.cid))||{};return{name:c.name||'__________',rep:c.rep||c.name||'__________',addr:c.address||'',inn:c.inn||'',phone:c.phone||'',okpo:c.okpo||''}};
const reqLine=(n,a,i,p)=>[n,i?'ИНН '+i:'',a,p?'тел. '+p:''].filter(Boolean).join(', ');
const U=s=>s?esc(s):'__________';
const MATS={contractor:'материалов Подрядчика',client:'материалов Заказчика',mixed:'материалов, согласованных Сторонами в Смете'};
const sigBlock=(l,r)=>`<table class="sg"><tr><td><b>${l}</b><br><br>_____________ / _____________<br><small>(должность, подпись, расшифровка)</small><br><br>М.П.</td><td><b>${r}</b><br><br>_____________ / _____________<br><small>(должность, подпись, расшифровка)</small><br><br>М.П.</td></tr></table>`;
const hdr=(arr)=>`<table class="dkv">${arr.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;

function groupBySec(lines){const m=new Map();lines.forEach(l=>{const k=l.sec||'';if(!m.has(k))m.set(k,[]);m.get(k).push(l)});return m}

function docContract(oid){
  const o=by('objects',oid),c=co(),k=cu(o),tot=contractPrice(oid),s=DB.set;
  const pre=o.prepay??30,warr=o.warranty??s.warranty??12,pen=o.penalty??s.penalty??0.1;
  const no=o.cno||'___',dt=o.cdate;
  return {title:'Договор подряда',orient:'portrait',html:`
<h2 class="c">ДОГОВОР ПОДРЯДА № ${esc(no)}<br><small>на выполнение ремонтно-отделочных работ</small></h2>
<table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(dt)}</td></tr></table>
<p><b>${esc(c.name)}</b>, именуемый(ая) в дальнейшем «Подрядчик», в лице ${esc(c.dir)}, с одной стороны, и <b>${esc(k.name)}</b>, именуемый(ая) в дальнейшем «Заказчик», в лице ${esc(k.rep)}, с другой стороны, совместно именуемые «Стороны», заключили настоящий договор о нижеследующем:</p>
<h3>1. Предмет договора</h3>
<p>1.1. Подрядчик обязуется по заданию Заказчика выполнить ремонтно-отделочные работы на объекте: «${esc(o.name)}», расположенном по адресу: ${U(o.address)} (далее — Объект), в объёмах и по ценам, указанным в Смете (Приложение № 1), а Заказчик обязуется принять результат работ и оплатить его.</p>
<p>1.2. Работы выполняются с использованием ${MATS[o.mat||'contractor']}.</p>
<p>1.3. Подрядчик вправе привлекать к выполнению работ третьих лиц, оставаясь ответственным перед Заказчиком за результат работ.</p>
<h3>2. Сроки выполнения работ</h3>
<p>2.1. Начало работ: ${o.start?longDate(o.start):'__________'}. Окончание работ: ${o.end?longDate(o.end):'__________'}.</p>
<p>2.2. Сроки продлеваются на период задержки, возникшей по вине Заказчика (несвоевременный допуск на Объект, изменение объёма работ, просрочка оплаты или поставки материалов), а также вследствие обстоятельств непреодолимой силы.</p>
<h3>3. Цена и порядок расчётов</h3>
<p>3.1. Цена работ по Смете составляет <b>${f2(tot)} руб.</b> (${rubWords(tot)}). Сумма НДС не выделяется.</p>
<p>3.2. Цена уточняется по фактически выполненным объёмам, подтверждённым актами приёмки.</p>
<p>3.3. Заказчик вносит предоплату в размере ${pre}% от цены работ — ${f2(tot*pre/100)} руб. в течение 3 (трёх) дней с даты подписания договора.</p>
<p>3.4. Остальная часть оплачивается поэтапно на основании подписанных Актов о приёмке выполненных работ (форма КС-2) и Справок о стоимости выполненных работ и затрат (форма КС-3) в течение 3 (трёх) рабочих дней с даты подписания.</p>
<p>3.5. Дополнительные работы, не включённые в Смету, выполняются после письменного согласования Сторонами их стоимости и сроков (допускается согласование через мессенджер или электронную почту).</p>
<h3>4. Права и обязанности сторон</h3>
<p>4.1. Подрядчик обязан: выполнить работы качественно, в соответствии с условиями договора и требованиями строительных норм; обеспечить соблюдение своими работниками требований охраны труда, техники безопасности и пожарной безопасности; своевременно информировать Заказчика об обстоятельствах, препятствующих выполнению работ; сдать результат работ в установленный срок.</p>
<p>4.2. Заказчик обязан: обеспечить беспрепятственный доступ на Объект, подключение к электроэнергии и воде; принять работы и оплатить их в порядке, предусмотренном договором; при передаче материалов — передавать их надлежащего качества и в согласованные сроки.</p>
<p>4.3. Заказчик вправе проверять ход и качество работ, не вмешиваясь в оперативную деятельность Подрядчика.</p>
<h3>5. Сдача и приёмка работ</h3>
<p>5.1. По завершении этапа (всех работ) Подрядчик передаёт Заказчику Акт по форме КС-2 и Справку по форме КС-3.</p>
<p>5.2. Заказчик в течение 3 (трёх) рабочих дней обязан принять работы и подписать Акт либо направить мотивированный отказ с перечнем недостатков и разумным сроком их устранения.</p>
<p>5.3. Если в указанный срок мотивированный отказ не получен, работы считаются принятыми, а Акт — подписанным.</p>
<h3>6. Гарантии</h3>
<p>6.1. Гарантийный срок на выполненные работы — ${warr} мес. с даты подписания итогового Акта. Недостатки, выявленные в гарантийный срок по вине Подрядчика, устраняются безвозмездно в согласованный срок.</p>
<h3>7. Ответственность сторон</h3>
<p>7.1. За просрочку оплаты Заказчик уплачивает неустойку в размере ${pen}% от суммы просроченного платежа за каждый день просрочки, но не более 10% от этой суммы.</p>
<p>7.2. За нарушение срока окончания работ по вине Подрядчика он уплачивает неустойку в размере ${pen}% от цены работ за каждый день просрочки, но не более 10% от цены работ.</p>
<p>7.3. Стороны освобождаются от ответственности, если неисполнение вызвано обстоятельствами непреодолимой силы.</p>
<h3>8. Охрана труда</h3>
<p>8.1. Подрядчик самостоятельно организует инструктажи своих работников по охране труда и несёт ответственность за соблюдение правил охраны труда при выполнении работ. Заказчик обеспечивает безопасный доступ к местам производства работ.</p>
<h3>9. Заключительные положения</h3>
<p>9.1. Споры решаются путём переговоров, а при недостижении согласия — в суде по месту нахождения ответчика.</p>
<p>9.2. Изменения и дополнения действительны, если составлены в письменной форме и подписаны Сторонами.</p>
<p>9.3. Договор составлен в двух экземплярах, по одному для каждой Стороны. Приложение № 1 — Смета.</p>
<h3>10. Реквизиты и подписи сторон</h3>
<table class="sg"><tr>
<td><b>Подрядчик</b><br>${esc(c.name)}<br>${c.inn?'ИНН '+esc(c.inn)+'<br>':''}${c.ogrn?'ОГРН(ИП) '+esc(c.ogrn)+'<br>':''}${c.addr?esc(c.addr)+'<br>':''}${c.phone?'тел. '+esc(c.phone)+'<br>':''}${c.bank?esc(c.bank)+'<br>БИК '+esc(c.bik)+'<br>р/с '+esc(c.rs)+(c.ks?'<br>к/с '+esc(c.ks):'')+'<br>':''}<br>_____________ / ${esc(c.dir)} /</td>
<td><b>Заказчик</b><br>${esc(k.name)}<br>${k.inn?'ИНН '+esc(k.inn)+'<br>':''}${k.addr?esc(k.addr)+'<br>':''}${k.phone?'тел. '+esc(k.phone)+'<br>':''}<br><br>_____________ / ${esc(k.rep)} /</td></tr></table>`};
}

function docEstimate(oid,mode){
  const o=by('objects',oid),c=co(),k=cu(o),ws=worksOf(oid),tot=estTotal(oid),kp=mode==='kp';
  let n=0,body='';
  groupBySec(ws).forEach((arr,sec)=>{
    if(sec) body+=`<tr class="dsec"><td colspan="6">${esc(sec)}</td></tr>`;
    arr.forEach(w=>{n++;body+=`<tr><td class="c">${n}</td><td>${esc(w.name)}</td><td class="c">${esc(w.unit)}</td><td class="r">${fq(w.qty)}</td><td class="r">${f2(w.price)}</td><td class="r">${f2(w.qty*w.price)}</td></tr>`});
    if(sec&&arr.length) body+=`<tr class="dsub"><td colspan="5" class="r">Итого по разделу «${esc(sec)}»</td><td class="r">${f2(sum(arr,w=>w.qty*w.price))}</td></tr>`;
  });
  const head=kp?`<h2 class="c">КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ${o.kpNo?' № '+esc(o.kpNo):''}</h2><p class="r">${longDate(o.kpDate||today())}</p>
<p>${o.kpIntro?esc(o.kpIntro).replace(/\n/g,'<br>'):esc(c.name)+' предлагает выполнить ремонтно-отделочные работы на объекте «'+esc(o.name)+'»'+(o.address?' ('+esc(o.address)+')':'')+' для '+esc(k.name)+'.'}</p>`
  :`<p class="r"><small>Приложение № 1 к договору подряда № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}</small></p><h2 class="c">СМЕТА</h2>
${hdr([['Объект',esc(o.name)+(o.address?', '+esc(o.address):'')],['Заказчик',esc(reqLine(k.name,k.addr,k.inn,k.phone))],['Подрядчик',esc(reqLine(c.name,c.addr,c.inn,c.phone))]])}`;
  const tail=kp?`<h3>Условия</h3><ul><li>Срок выполнения: ${o.start&&o.end?'с '+fd(o.start)+' по '+fd(o.end):'по согласованию'}</li><li>Предоплата: ${o.prepay??30}%, далее — поэтапно по актам</li><li>Гарантия на работы: ${o.warranty??DB.set.warranty??12} мес.</li><li>Материалы: ${MATS[o.mat||'contractor']}</li><li>Предложение действительно ${o.kpValid??14} дн. с даты составления</li></ul><p>Контакты: ${esc(c.dir)}${c.phone?', тел. '+esc(c.phone):''}${c.email?', '+esc(c.email):''}</p>`:sigBlock('Подрядчик','Заказчик');
  return {title:kp?'Коммерческое предложение':'Смета',orient:'portrait',html:`${head}
<table class="dt"><thead><tr><th>№</th><th>Наименование работ</th><th>Ед.</th><th>Кол-во</th><th>Цена, руб.</th><th>Сумма, руб.</th></tr></thead><tbody>${body||'<tr><td colspan="6" class="c">—</td></tr>'}</tbody>
<tfoot><tr><td colspan="5" class="r"><b>ИТОГО (без НДС)</b></td><td class="r"><b>${f2(tot)}</b></td></tr></tfoot></table>
<p>Всего: <b>${rubWords(tot)}</b>.</p>${tail}`};
}

const vatRate=()=>{const v=+DB.set.vat;return v>0?v:0};
/* estimate position numbers, in the same order as the printed estimate (a work can override it with its own "pos") */
function estPos(oid){const m=new Map();let n=0;groupBySec(worksOf(oid)).forEach(arr=>arr.forEach(w=>{n++;m.set(w.id,String(w.pos||n))}));return m}
function ksHeader(a,o,form){
  const c=co(),k=cu(o),s=DB.set;
  const custLine=esc(reqLine(k.name,k.addr,k.inn,k.phone));
  const inv=o.inv?{line:esc(o.inv),okpo:o.invOkpo||''}:{line:custLine,okpo:k.okpo};
  const cd=v=>`<td class="code">${v?esc(v):'&nbsp;'}</td>`, lab=t=>`<td class="code">${t}</td>`, e='<td></td>';
  const okdp=o.okdp||s.okdp||'';
  return `<p class="r"><small>Унифицированная форма № ${form}<br>Утверждена постановлением Госкомстата России от 11.11.99 № 100</small></p>
<table class="dkv"><tr>${e}${e}${lab('&nbsp;')}<td class="code"><b>Код</b></td></tr>
<tr>${e}${e}${lab('Форма по ОКУД')}${cd(form==='КС-2'?'0322005':'0322001')}</tr>
<tr><td>Инвестор</td><td>${inv.line}</td>${lab('по ОКПО')}${cd(inv.okpo)}</tr>
<tr><td>Заказчик (генподрядчик)</td><td>${custLine}</td>${lab('по ОКПО')}${cd(k.okpo)}</tr>
<tr><td>Подрядчик (субподрядчик)</td><td>${esc(reqLine(c.name,c.addr,c.inn,c.phone))}</td>${lab('по ОКПО')}${cd(c.okpo)}</tr>
<tr><td>Стройка</td><td>${esc(o.name)}${o.address?', '+esc(o.address):''}</td>${e}${e}</tr>
${form==='КС-2'?`<tr><td>Объект</td><td>${esc(o.name)}</td>${e}${e}</tr>`:''}
<tr><td>Вид деятельности по ОКДП</td>${e}${lab('&nbsp;')}${cd(okdp)}</tr>
<tr><td>Договор подряда (контракт)</td><td>№ ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}</td>${lab('номер<br>дата')}<td class="code">${esc(o.cno||'')}<br>${o.cdate?fd(o.cdate):''}</td></tr>
<tr><td>Вид операции</td>${e}${e}${e}</tr></table>`;
}
function docKS2(aid){
  const a=by('acts',aid),o=by('objects',a.oid),tot=actTotal(a); let n=0,body='';
  const pm=estPos(o.id);
  const lines=a.lines.filter(l=>l.qty>0);
  groupBySec(lines).forEach((arr,sec)=>{
    if(sec) body+=`<tr class="dsec"><td colspan="8">${esc(sec)}</td></tr>`;
    arr.forEach(l=>{n++;body+=`<tr><td class="c">${n}</td><td class="c">${esc(l.pos||pm.get(l.wid)||'')}</td><td>${esc(l.name)}</td><td class="c">${esc(l.code||'')}</td><td class="c">${esc(l.unit)}</td><td class="r">${fq(l.qty)}</td><td class="r">${f2(l.price)}</td><td class="r">${f2(l.qty*l.price)}</td></tr>`});
  });
  return {title:'КС-2 №'+a.no,orient:'portrait',html:`${ksHeader(a,o,'КС-2')}
<h2 class="c">АКТ О ПРИЁМКЕ ВЫПОЛНЕННЫХ РАБОТ</h2>
<table class="dt small"><thead><tr><th>Номер документа</th><th>Дата составления</th><th colspan="2">Отчётный период</th><th>Сметная (договорная) стоимость, руб.</th></tr><tr><th></th><th></th><th>с</th><th>по</th><th></th></tr></thead>
<tbody><tr><td class="c">${a.no}</td><td class="c">${fd(a.date)}</td><td class="c">${fd(a.from)}</td><td class="c">${fd(a.to)}</td><td class="r">${f2(contractPrice(o.id))}</td></tr></tbody></table>
<p>Подрядчик сдал, а Заказчик принял следующие выполненные работы:</p>
<table class="dt"><thead><tr><th>№ п/п</th><th>Номер позиции по смете</th><th>Наименование работ</th><th>Номер единичной расценки</th><th>Ед. изм.</th><th>Количество</th><th>Цена за ед., руб.</th><th>Стоимость, руб.</th></tr>
<tr class="nums"><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>${body||'<tr><td colspan="8" class="c">—</td></tr>'}</tbody>
<tfoot><tr><td colspan="7" class="r"><b>Итого</b></td><td class="r"><b>${f2(tot)}</b></td></tr><tr><td colspan="7" class="r"><b>Всего по акту (без НДС)</b></td><td class="r"><b>${f2(tot)}</b></td></tr></tfoot></table>
<p>Всего по акту: <b>${rubWords(tot)}</b>.</p>${sigBlock('Сдал (Подрядчик)','Принял (Заказчик)')}`};
}
function docKS3(aid){
  const a=by('acts',aid),o=by('objects',a.oid),tot=actTotal(a);
  const prior=actsOf(o.id).filter(x=>(x.date<a.date)||(x.date===a.date&&x.no<=a.no));
  const year=a.date.slice(0,4), inYear=prior.filter(x=>x.date.slice(0,4)===year);
  const secs=new Set(); prior.forEach(x=>x.lines.forEach(l=>{if(l.qty>0)secs.add(l.sec||'')}));
  const val=(arr,s)=>r2(sum(arr,x=>sum(x.lines.filter(l=>(l.sec||'')===s),l=>l.qty*l.price)));
  let n=0,body='';
  [...secs].forEach(s=>{n++;body+=`<tr><td class="c">${n}</td><td>${esc(s||'Ремонтно-отделочные работы по договору')}</td><td></td><td class="r">${f2(val(prior,s))}</td><td class="r">${f2(val(inYear,s))}</td><td class="r">${f2(val([a],s))}</td></tr>`});
  const A=r2(sum(prior,actTotal)),B=r2(sum(inYear,actTotal));
  const vr=vatRate(), vv=x=>r2(x*vr/100), gr=x=>r2(x+vv(x));
  const vatRow=vr>0?`<td class="r">${f2(vv(A))}</td><td class="r">${f2(vv(B))}</td><td class="r">${f2(vv(tot))}</td>`:`<td class="r">без НДС</td><td class="r">без НДС</td><td class="r">без НДС</td>`;
  return {title:'КС-3 №'+a.no,orient:'portrait',html:`${ksHeader(a,o,'КС-3')}
<h2 class="c">СПРАВКА О СТОИМОСТИ ВЫПОЛНЕННЫХ РАБОТ И ЗАТРАТ</h2>
<table class="dt small"><thead><tr><th>Номер документа</th><th>Дата составления</th><th colspan="2">Отчётный период</th></tr><tr><th></th><th></th><th>с</th><th>по</th></tr></thead><tbody><tr><td class="c">${a.no}</td><td class="c">${fd(a.date)}</td><td class="c">${fd(a.from)}</td><td class="c">${fd(a.to)}</td></tr></tbody></table>
<table class="dt"><thead><tr><th rowspan="2">№ п/п</th><th rowspan="2">Наименование пусковых комплексов, этапов, объектов, видов выполненных работ, оборудования, затрат</th><th rowspan="2">Код</th><th colspan="3">Стоимость выполненных работ и затрат, руб.</th></tr>
<tr><th>с начала проведения работ</th><th>с начала года</th><th>в том числе за отчётный период</th></tr><tr class="nums"><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
<tbody><tr><td></td><td><b>Всего работ и затрат, включаемых в стоимость работ</b><br>в том числе:</td><td></td><td class="r"><b>${f2(A)}</b></td><td class="r"><b>${f2(B)}</b></td><td class="r"><b>${f2(tot)}</b></td></tr>${body||'<tr><td colspan="6" class="c">—</td></tr>'}</tbody>
<tfoot><tr><td colspan="3" class="r"><b>Итого</b></td><td class="r"><b>${f2(A)}</b></td><td class="r"><b>${f2(B)}</b></td><td class="r"><b>${f2(tot)}</b></td></tr>
<tr><td colspan="3" class="r">Сумма НДС</td>${vatRow}</tr>
<tr><td colspan="3" class="r"><b>Всего с учётом НДС</b></td><td class="r"><b>${f2(gr(A))}</b></td><td class="r"><b>${f2(gr(B))}</b></td><td class="r"><b>${f2(gr(tot))}</b></td></tr></tfoot></table>
<p>Всего за отчётный период: <b>${rubWords(gr(tot))}</b>.</p>${sigBlock('Сдал (Подрядчик)','Принял (Заказчик)')}`};
}
function docSimpleAct(aid){
  const a=by('acts',aid),o=by('objects',a.oid),c=co(),k=cu(o),tot=actTotal(a);let n=0;
  const rows=a.lines.filter(l=>l.qty>0).map(l=>{n++;return `<tr><td class="c">${n}</td><td>${esc(l.name)}</td><td class="r">${fq(l.qty)}</td><td class="c">${esc(l.unit)}</td><td class="r">${f2(l.price)}</td><td class="r">${f2(l.qty*l.price)}</td></tr>`}).join('');
  return {title:'Акт №'+a.no,orient:'portrait',html:`<h2 class="c">АКТ № ${a.no}<br><small>сдачи-приёмки выполненных работ</small></h2>
<table class="kv2"><tr><td>${esc(co().city||'г. ________')}</td><td class="r">${longDate(a.date)}</td></tr></table>
<p>Исполнитель: <b>${esc(reqLine(c.name,c.addr,c.inn,c.phone))}</b>.<br>Заказчик: <b>${esc(reqLine(k.name,k.addr,k.inn,k.phone))}</b>.</p>
<p>Основание: договор подряда № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}. Объект: «${esc(o.name)}»${o.address?', '+esc(o.address):''}. Период выполнения работ: ${fd(a.from)} — ${fd(a.to)}.</p>
<p>Исполнитель выполнил, а Заказчик принял следующие работы:</p>
<table class="dt"><thead><tr><th>№</th><th>Наименование работ</th><th>Кол-во</th><th>Ед.</th><th>Цена, руб.</th><th>Сумма, руб.</th></tr></thead><tbody>${rows||'<tr><td colspan="6" class="c">—</td></tr>'}</tbody>
<tfoot><tr><td colspan="5" class="r"><b>Итого</b></td><td class="r"><b>${f2(tot)}</b></td></tr><tr><td colspan="5" class="r">Без НДС</td><td class="r">—</td></tr></tfoot></table>
<p>Всего оказано работ на сумму: <b>${rubWords(tot)}</b>.</p>
<p>Работы выполнены в полном объёме. Заказчик претензий по объёму, качеству и срокам выполнения работ не имеет.</p>${sigBlock('Исполнитель','Заказчик')}`};
}
function docInvoice(iid){
  const inv=by('invoices',iid),o=by('objects',inv.oid),c=co(),k=cu(o);
  return {title:'Счёт №'+inv.no,orient:'portrait',html:`
<table class="dt bank"><tr><td rowspan="2" colspan="2">${esc(c.bank||'Банк получателя')}</td><td>БИК</td><td>${esc(c.bik)}</td></tr><tr><td>Сч. №</td><td>${esc(c.ks)}</td></tr>
<tr><td>ИНН ${esc(c.inn)}</td><td>КПП —</td><td rowspan="2">Сч. №</td><td rowspan="2">${esc(c.rs)}</td></tr><tr><td colspan="2">${esc(c.name)}<br><small>Получатель</small></td></tr></table>
<h2>Счёт на оплату № ${inv.no} от ${longDate(inv.date)}</h2><hr>
<table class="dkv"><tr><td>Поставщик<br>(Исполнитель):</td><td><b>${esc(reqLine(c.name,c.addr,c.inn,c.phone))}</b></td></tr>
<tr><td>Покупатель<br>(Заказчик):</td><td><b>${esc(reqLine(k.name,k.addr,k.inn,k.phone))}</b></td></tr>
<tr><td>Основание:</td><td>Договор № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}</td></tr></table>
<table class="dt"><thead><tr><th>№</th><th>Товары (работы, услуги)</th><th>Кол-во</th><th>Ед.</th><th>Цена</th><th>Сумма</th></tr></thead>
<tbody><tr><td class="c">1</td><td>${esc(inv.title)}</td><td class="r">1</td><td class="c">усл.</td><td class="r">${f2(inv.amount)}</td><td class="r">${f2(inv.amount)}</td></tr></tbody>
<tfoot><tr><td colspan="5" class="r"><b>Итого:</b></td><td class="r"><b>${f2(inv.amount)}</b></td></tr><tr><td colspan="5" class="r"><b>Без налога (НДС)</b></td><td class="r">—</td></tr><tr><td colspan="5" class="r"><b>Всего к оплате:</b></td><td class="r"><b>${f2(inv.amount)}</b></td></tr></tfoot></table>
<p>Всего наименований 1, на сумму ${f2(inv.amount)} руб.<br><b>${rubWords(inv.amount)}</b></p><hr>
<p><br>Руководитель ___________________ / ${esc(c.dir)} /</p>`};
}
function docTimesheet(oid,month){
  const o=oid?by('objects',oid):null, [y,m]=month.split('-').map(Number), days=new Date(y,m,0).getDate();
  const es=DB.time.filter(e=>monthOf(e.date)===month&&(!oid||e.oid===oid));
  const lvOn=(wid,dd)=>{const w=by('workers',wid);return w&&(w.leave||[]).find(x=>!x.del&&x.st==='ok'&&x.from<=dd&&dd<=x.to)};
  const lvIds=DB.workers.filter(w=>(w.leave||[]).some(x=>!x.del&&x.st==='ok'&&x.from.slice(0,7)<=month&&month<=x.to.slice(0,7))&&(!oid||es.some(e=>e.wid===w.id))).map(w=>w.id);
  const ids=[...new Set([...es.map(e=>e.wid),...lvIds])]; let n=0;
  const head=Array.from({length:days},(_,i)=>`<th>${i+1}</th>`).join('');
  const rows=ids.map(id=>{const w=by('workers',id)||{name:'?',role:''};n++;let tot=0;
    const cells=Array.from({length:days},(_,i)=>{const d=`${month}-${String(i+1).padStart(2,'0')}`;const v=sum(es.filter(e=>e.wid===id&&e.date===d),e=>e.units);tot+=v;const lv=!v&&lvOn(id,d);return `<td class="c">${v?fq(v):(lv?(lv.type==='sick'?'Б':'О'):'')}</td>`}).join('');
    return `<tr><td class="c">${n}</td><td>${esc(w.name)}</td><td>${esc(w.role||'')}</td>${cells}<td class="c"><b>${fq(tot)}</b></td></tr>`}).join('');
  return {title:'Табель '+month,orient:'landscape',html:`<h2 class="c">ТАБЕЛЬ УЧЁТА РАБОЧЕГО ВРЕМЕНИ</h2>
<p class="c">${esc(co().name)} · ${o?'Объект: «'+esc(o.name)+'»':'Все объекты'} · ${MONTHS_RU[m-1]} ${y} г.<br><small>(отработано часов/дней/единиц по каждому числу; Б — больничный, О — выходной/отгул по заявке)</small></p>
<table class="dt tiny"><thead><tr><th>№</th><th>ФИО</th><th>Должность</th>${head}<th>Итого</th></tr></thead><tbody>${rows||`<tr><td colspan="${days+4}" class="c">Нет записей за период</td></tr>`}</tbody></table>
<p><br>Ответственный: ___________________ / ${esc(co().dir)} /</p>`};
}
function payRow(w,from,to,oid){
  const inR=d=>d>=from&&d<=to;
  const te=DB.time.filter(e=>e.wid===w.id&&inR(e.date)&&(!oid||e.oid===oid)), pe=DB.pays.filter(p=>p.wid===w.id&&inR(p.date)&&(!oid||p.oid===oid));
  const units=sum(te,e=>e.units),acc=r2(sum(te,timeCost)+termAccr(w,oid||null,from,to)),bon=r2(sum(pe.filter(p=>p.kind==='bonus'),p=>p.amount)),fin=r2(sum(pe.filter(p=>p.kind==='fine'),p=>p.amount)),paid=r2(sum(pe.filter(p=>p.kind==='advance'||p.kind==='salary'),p=>p.amount));
  return {units,acc,bon,fin,paid,due:r2(acc+bon-fin-paid)};
}
function docPayroll(from,to,oid){
  const o=oid?by('objects',oid):null; let n=0,T={acc:0,bon:0,fin:0,paid:0,due:0};
  const rows=DB.workers.map(w=>({w,r:payRow(w,from,to,oid)})).filter(x=>x.r.units||x.r.acc||x.r.bon||x.r.fin||x.r.paid).map(({w,r})=>{n++;for(const k in T)T[k]+=r[k];
    return `<tr><td class="c">${n}</td><td>${esc(w.name)}<br><small>${esc(w.role||'')}</small></td><td class="r">${fq(r.units)} ${w.payType==='day'?'дн.':w.payType==='piece'?'ед.':'ч'}</td><td class="r">${rateTxt(w,oid)}</td><td class="r">${f2(r.acc)}</td><td class="r">${f2(r.bon)}</td><td class="r">${f2(r.fin)}</td><td class="r">${f2(r.paid)}</td><td class="r"><b>${f2(r.due)}</b></td><td></td></tr>`}).join('');
  return {title:'Ведомость',orient:'landscape',html:`<h2 class="c">РАСЧЁТНО-ПЛАТЁЖНАЯ ВЕДОМОСТЬ</h2>
<p class="c">${esc(co().name)} · ${o?'Объект: «'+esc(o.name)+'» · ':''}за период с ${fd(from)} по ${fd(to)}</p>
<table class="dt"><thead><tr><th>№</th><th>ФИО, должность</th><th>Отработано</th><th>Ставка, руб.</th><th>Начислено, руб.</th><th>Премия, руб.</th><th>Удержано, руб.</th><th>Выплачено (авансы), руб.</th><th>К выплате, руб.</th><th>Подпись о получении</th></tr></thead>
<tbody>${rows||'<tr><td colspan="10" class="c">Нет данных за период</td></tr>'}</tbody>
<tfoot><tr><td colspan="4" class="r"><b>Итого</b></td><td class="r"><b>${f2(T.acc)}</b></td><td class="r"><b>${f2(T.bon)}</b></td><td class="r"><b>${f2(T.fin)}</b></td><td class="r"><b>${f2(T.paid)}</b></td><td class="r"><b>${f2(T.due)}</b></td><td></td></tr></tfoot></table>
<p>Итого к выплате: <b>${rubWords(T.due)}</b></p><p><br>Руководитель ___________________ / ${esc(co().dir)} /</p>`};
}
function docReceipt(pid){
  const p=by('pays',pid),w=by('workers',p.wid),o=p.oid&&by('objects',p.oid),c=co();
  const what={advance:'аванса за выполняемые работы',salary:'оплаты за выполненные работы',bonus:'премии'}[p.kind]||'оплаты', rc=(p.cash>0)?p.cash:p.amount, how=p.cash>0?' наличными':(p.bank>0?' (перечислено на банковский счёт, платёжный документ прилагается)':'');
  return {title:'Расписка',orient:'portrait',html:`<h2 class="c">РАСПИСКА</h2>
<table class="kv2"><tr><td>${esc(c.city||'г. ________')}</td><td class="r">${longDate(p.date)}</td></tr></table>
<p>Я, <b>${esc(w.name)}</b>${w.role?' ('+esc(w.role)+')':''}, получил(а) от <b>${esc(c.name)}</b> денежные средства${how} в сумме <b>${f2(rc)} руб.</b> (${rubWords(rc)}) в счёт ${what}${o?' на объекте «'+esc(o.name)+'»':''}.</p>
<p>${p.note?esc(p.note)+'. ':''}Претензий по расчётам за указанный период не имею.</p>
<p><br>Подпись ${window.RCPT_SIG?`<img src="${window.RCPT_SIG}" alt="" style="height:16mm;vertical-align:middle;background:#fff">`+(p.cashConf&&p.cashConf.ts?' <small>(подписано в приложении '+new Date(p.cashConf.ts).toLocaleString('ru-RU')+')</small>':''):'___________________'} / ${esc(w.name)} /</p><p><br>Выдал: ___________________ / ${esc(c.dir)} /</p>`};
}
function docSafety(oid){
  const o=oid?by('objects',oid):null, TY={intro:'Вводный',primary:'Первичный на рабочем месте',repeat:'Повторный',unplanned:'Внеплановый',target:'Целевой'};
  const es=DB.safety.filter(s=>!oid||s.oid===oid).sort((a,b)=>a.date.localeCompare(b.date)); let n=0,rows='';
  es.forEach(s=>(s.wids||[]).forEach(id=>{const w=by('workers',id)||{name:'?',role:''};n++;rows+=`<tr><td class="c">${n}</td><td class="c">${fd(s.date)}</td><td>${esc(w.name)}</td><td>${esc(w.role||'')}</td><td>${TY[s.type]||''}${s.topic?'<br><small>'+esc(s.topic)+'</small>':''}</td><td>${esc(s.instructor||co().dir)}</td><td></td><td></td></tr>`}));
  for(let i=n;i<Math.max(12,n+3);i++) rows+=`<tr class="blank"><td class="c">${i+1}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`;
  return {title:'Журнал инструктажа',orient:'landscape',html:`<h2 class="c">ЖУРНАЛ РЕГИСТРАЦИИ ИНСТРУКТАЖА ПО ОХРАНЕ ТРУДА</h2>
<p class="c">${esc(co().name)}${o?' · Объект: «'+esc(o.name)+'»':''}</p>
<table class="dt"><thead><tr><th>№</th><th>Дата</th><th>ФИО инструктируемого</th><th>Профессия, должность</th><th>Вид инструктажа, тема</th><th>ФИО инструктирующего</th><th>Подпись инструктирующего</th><th>Подпись инструктируемого</th></tr></thead><tbody>${rows}</tbody></table>`};
}

/* ================= viewer ================= */
function showDoc(d){
  window.CUR=d;
  $('#pgs').textContent=`@page{size:A4 ${d.orient};margin:11mm}`;
  $('#docview').innerHTML=`<div class="dv-bar noprint"><button class="btn" data-a="docClose">← ${t('Back')}</button><b class="dv-t">${esc(d.title)}</b><button class="btn" data-a="docEdit">✎ ${t('Edit text')}</button>${['contract','receipt','handover'].includes(d.kind)||d.noxls?'':`<button class="btn" data-a="docXlsx">📊 Excel</button>`}${d.nopdf?'':`<button class="btn pri" data-a="docPdf">📤 PDF</button>`}<button class="btn" data-a="docPrint">🖨 ${t('Print')}</button></div>
<div class="dv-note noprint">${t('Documents are in Russian (legal forms). Check the data, tap “Edit text” to tweak anything. PDF / Excel open the share sheet on a phone (WhatsApp, Telegram, email…) and download on a PC.')} ${t('Templates are for reference — have a lawyer/accountant confirm them.')}</div>
<div class="sheet ${d.orient}" id="sheet">${d.html}</div>`;
  document.body.classList.add('viewing'); $('#docview').scrollTop=0; const sh=$('#sheet'); sh.style.zoom=Math.min(1,(innerWidth-16)/sh.offsetWidth);
}
function openDoc(kind,p){
  try{
    let d;
    switch(kind){
      case 'contract':d=docContract(p.oid);break; case 'estimate':d=docEstimate(p.oid,'est');break; case 'kp':d=docEstimate(p.oid,'kp');break;
      case 'ks2':d=docKS2(p.aid);break; case 'ks3':d=docKS3(p.aid);break; case 'act':d=docSimpleAct(p.aid);break; case 'invoice':d=docInvoice(p.iid);break;
      case 'timesheet':d=docTimesheet(p.oid,p.month);break; case 'payroll':d=docPayroll(p.from,p.to,p.oid);break; case 'receipt':d=docReceipt(p.pid);break; case 'safety':d=docSafety(p.oid);break; case 'handover':d=docHandover(p.wid,p.mode,p.ids,p.date);break;
      default: d=V2DOC[kind](p);
    }
    d.kind=kind; showDoc(d);
  }catch(e){console.error(e);toast(t('Fill in the required data first')+' ('+e.message+')')}
}
