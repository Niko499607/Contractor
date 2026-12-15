'use strict';
/* ================= v2.6: catalog of every document the app can make (Documents → "All document types") ================= */
const DOCCAT=[
 ['Offer and contract',[
  ['Quotation (КП)','Price offer for the client, from the estimate.','A job with an estimate','docs'],
  ['Estimate','Works, quantities and prices of a job.','A job with works','docs'],
  ['Contract','Work contract with terms, prepayment, warranty and penalty.','A job','docs'],
  ['Amendment','Additional agreement for a price change (and a new end date if needed).','A price change on a job','papers'],
  ['Document package','Contract, estimate, КС-2, КС-3 and invoices of one act in a single print.','A job with an act','papers']]],
 ['Acts and billing',[
  ['КС-2','Act of completed works (unified form).','An act','docs'],
  ['КС-3','Certificate of cost of works, with optional VAT (unified form).','An act','docs'],
  ['Simple act','Short act of completed works.','An act','docs'],
  ['Work log КС-6а','Estimate vs done vs left per work, by month (simplified).','A job with acts','papers'],
  ['Hidden-works act (АОСР)','Certificate of inspection of hidden works.','A job','papers'],
  ['Invoice','Invoice for an act or an advance; the list of invoices is on the Money page.','A job','docs']]],
 ['Letters and requests',[
  ['Guarantee letters','Guarantee for workers (one letter or one per worker, for a general contractor), payment, quality, deadline, site rules, defects, or a free letter.','A job','letters'],
  ['Site-access request','Request to admit your crew to a site, with briefing and medical dates; or filled on the site’s own Word form.','A job and crew','letters'],
  ['Material delivery request','Request to bring materials to the site (time, vehicle, unloading place, list).','A job','letters'],
  ['Purchase request','Shopping list of the materials still to buy, from the estimate.','A job with “Materials per unit”','mats'],
  ['Site forms (templates)','Upload the site’s own Word form once and fill it automatically for any job.','A .docx with {{placeholders}}','letters']]],
 ['Safety',[
  ['Safety journal','Journal of safety briefings.','Briefings recorded','docs'],
  ['Work permit','Permit for work at height or other hazardous work (reference template).','A job and crew','hse'],
  ['PPE issue log','Log of protective equipment issued, and a personal card per worker.','Workers','hse']]],
 ['Crew and pay',[
  ['Timesheet','Hours per worker for a month.','Logged hours','docs'],
  ['Payroll sheet','Payout sheet for a period.','Logged hours and payments','docs'],
  ['Receipt','Receipt for a payout to a worker.','A payment','docs'],
  ['Worker card','Personal card of a worker.','A worker','docs'],
  ['Handover act','Act for tools and equipment issued to or returned by a worker.','Inventory issued','docs'],
  ['Crew list','List of the current or archived crew.','Workers','docs']]],
 ['Reports and lists',[
  ['Job report','Summary of a job: money, costs, progress.','A job','docs'],
  ['Photo report','Before / during / after photos per room.','Tagged photos','papers'],
  ['Price list','Your standard works and prices.','Price list entries','docs'],
  ['Inventory register','Register of tools, machines and tech you own.','Inventory items','docs']]]
];
Object.assign(L,{
'All document types':'Все виды документов','Everything the app can form, fill in and print':'Всё, что умеет формировать, заполнять и печатать приложение','Needs':'Нужно','Open':'Открыть','Search documents':'Найти документ',
'Offer and contract':'Предложение и договор','Acts and billing':'Акты и счета','Letters and requests':'Письма и заявки','Safety':'Охрана труда','Crew and pay':'Бригада и оплата','Reports and lists':'Отчёты и списки',
'Quotation (КП)':'Коммерческое предложение (КП)','Estimate':'Смета','Contract':'Договор подряда','Document package':'Пакет документов','Simple act':'Простой акт','Invoice':'Счёт','Safety journal':'Журнал инструктажа','Work permit':'Наряд-допуск','PPE issue log':'Журнал выдачи СИЗ','Timesheet':'Табель','Payroll sheet':'Ведомость выплат','Receipt':'Расписка о выплате','Worker card':'Карточка работника','Handover act':'Акт передачи инвентаря','Crew list':'Список бригады','Job report':'Отчёт по объекту','Price list':'Прайс-лист','Inventory register':'Реестр имущества','Purchase request':'Заявка на закупку','Guarantee letters':'Гарантийные письма','Site-access request':'Заявка на допуск на объект','Material delivery request':'Заявка на завоз материалов','Site forms (templates)':'Формы объекта (шаблоны)','Amendment':'Доп. соглашение','Work log КС-6а':'Журнал КС-6а','Hidden-works act (АОСР)':'Акт скрытых работ (АОСР)','Photo report':'Фотоотчёт',
'Price offer for the client, from the estimate.':'Ценовое предложение клиенту — из сметы.','Works, quantities and prices of a job.':'Работы, объёмы и цены по объекту.','Work contract with terms, prepayment, warranty and penalty.':'Договор подряда: сроки, аванс, гарантия, неустойка.','Additional agreement for a price change (and a new end date if needed).':'Допсоглашение об изменении цены (и срока при необходимости).','Contract, estimate, КС-2, КС-3 and invoices of one act in a single print.':'Договор, смета, КС-2, КС-3 и счета по одному акту — одним документом.',
'Act of completed works (unified form).':'Акт о приёмке выполненных работ (унифицированная форма).','Certificate of cost of works, with optional VAT (unified form).':'Справка о стоимости работ, с НДС по выбору (унифицированная форма).','Short act of completed works.':'Короткий акт выполненных работ.','Estimate vs done vs left per work, by month (simplified).':'По каждой работе: смета, выполнено, остаток, по месяцам (упрощённо).','Certificate of inspection of hidden works.':'Акт освидетельствования скрытых работ.','Invoice for an act or an advance; the list of invoices is on the Money page.':'Счёт по акту или на аванс; список счетов — на странице «Деньги».',
'Guarantee for workers (one letter or one per worker, for a general contractor), payment, quality, deadline, site rules, defects, or a free letter.':'Гарантия по работникам (общим письмом или на каждого — для генподрядчика), оплата, качество, сроки, правила, недостатки или свободное письмо.','Request to admit your crew to a site, with briefing and medical dates; or filled on the site’s own Word form.':'Заявка на допуск бригады на объект с датами инструктажа и медосмотра; или на собственной Word-форме объекта.','Request to bring materials to the site (time, vehicle, unloading place, list).':'Заявка на ввоз материалов на объект (время, транспорт, место разгрузки, список).','Shopping list of the materials still to buy, from the estimate.':'Список материалов, которые ещё нужно купить, — из сметы.','Upload the site’s own Word form once and fill it automatically for any job.':'Загрузите Word-форму объекта один раз — и заполняйте автоматически для любого объекта.',
'Journal of safety briefings.':'Журнал регистрации инструктажей.','Permit for work at height or other hazardous work (reference template).':'Наряд-допуск на работы на высоте или другие опасные работы (справочный шаблон).','Log of protective equipment issued, and a personal card per worker.':'Журнал выдачи СИЗ и личная карточка на каждого работника.',
'Hours per worker for a month.':'Часы по работникам за месяц.','Payout sheet for a period.':'Ведомость выплат за период.','Receipt for a payout to a worker.':'Расписка о выплате работнику.','Personal card of a worker.':'Личная карточка работника.','Act for tools and equipment issued to or returned by a worker.':'Акт выдачи и возврата инструмента и техники работнику.','List of the current or archived crew.':'Список текущей или архивной бригады.',
'Summary of a job: money, costs, progress.':'Сводка по объекту: деньги, затраты, ход работ.','Before / during / after photos per room.':'Фото «до / в процессе / после» по помещениям.','Your standard works and prices.':'Ваши типовые работы и цены.','Register of tools, machines and tech you own.':'Реестр инструмента, машин и техники.',
'A job with an estimate':'Объект со сметой','A job with works':'Объект с работами','A job':'Объект','A price change on a job':'Изменение цены на объекте','A job with an act':'Объект с актом','An act':'Акт','A job with acts':'Объект с актами','A job and crew':'Объект и бригада','A job with “Materials per unit”':'Объект с заполненным «Материалы на единицу»','A .docx with {{placeholders}}':'Файл .docx с {{подстановками}}','Briefings recorded':'Записанные инструктажи','Workers':'Работники','Logged hours':'Внесённые часы','Logged hours and payments':'Часы и выплаты','A payment':'Выплата','A worker':'Работник','Inventory issued':'Выданный инвентарь','Tagged photos':'Размеченные фото','Price list entries':'Записи прайс-листа','Inventory items':'Позиции инвентаря'});
PAGES.doclist=()=>{
  const n=DOCCAT.reduce((s,g)=>s+g[1].length,0);
  return `<div class="page"><div class="ph"><a class="back" href="#/docs">←</a><h1>${t('All document types')}</h1></div>
<p class="mut">${t('Everything the app can form, fill in and print')} · ${n}</p>
<label class="fl"><input id="dcq" data-i="dcq" placeholder="${esc(t('Search documents'))}"></label>
<div id="dcl">${DOCCAT.map(([g,items])=>`<div class="dcg"><div class="sub">${t(g)}</div>${items.map(([a,b,c,p])=>`<div class="row dci" data-q="${esc((t(a)+' '+a+' '+t(b)).toLowerCase())}"><div class="rl"><b>${t(a)}</b><small>${t(b)}</small><small>${t('Needs')}: ${t(c)}</small></div><div class="rr">${btn('go',t('Open'),`data-p="${p==='docs'?'docs':p+'?oid='+curOid()}"`,'sm')}</div></div>`).join('')}</div>`).join('')}</div></div>`;
};
C.dcq=el=>{const q=el.value.trim().toLowerCase();document.querySelectorAll('#dcl .dci').forEach(r=>{r.style.display=!q||r.dataset.q.includes(q)?'':'none'});document.querySelectorAll('#dcl .dcg').forEach(g=>{g.style.display=[...g.querySelectorAll('.dci')].some(r=>r.style.display!=='none')?'':'none'})};
(()=>{const _d=PAGES.docs;PAGES.docs=()=>{const h=_d();return h.replace(/(<div class="ph"><h1>[^<]*<\/h1><\/div>)/,`$1<div class="quick wrap">${goBtn('📚 '+t('All document types'),'doclist','pri')}</div>`)}})();
