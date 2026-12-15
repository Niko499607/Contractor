'use strict';
/* ================= v2.2: reading copies of printed documents — English and Serbian (Latin).
   The Russian text stays the official legal version; a copy is a translation for reference only.
   Only the fixed wording of the templates is translated. Names, addresses, work titles, notes and anything you typed stay as they are. ================= */
(function(){
const MO={
 en:['January','February','March','April','May','June','July','August','September','October','November','December'],
 sr:['januara','februara','marta','aprila','maja','juna','jula','avgusta','septembra','oktobra','novembra','decembra']};
const MR=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
/* [Russian, English, Serbian]. {0} {1} … are data slots (kept as is). */
const T=[
/* ---- contract ---- */
['ДОГОВОР ПОДРЯДА №','CONTRACT FOR WORKS No.','UGOVOR O IZVOĐENJU RADOVA br.'],
['на выполнение ремонтно-отделочных работ','for renovation and finishing works','o izvođenju radova na renoviranju i završnoj obradi'],
[', именуемый(ая) в дальнейшем «Подрядчик», в лице {0}, с одной стороны, и',', hereinafter the “Contractor”, represented by {0}, on the one hand, and',', u daljem tekstu „Izvođač“, koga zastupa {0}, s jedne strane, i'],
[', именуемый(ая) в дальнейшем «Заказчик», в лице {0}, с другой стороны, совместно именуемые «Стороны», заключили настоящий договор о нижеследующем:',', hereinafter the “Client”, represented by {0}, on the other hand, together the “Parties”, have concluded this contract as follows:',', u daljem tekstu „Naručilac“, koga zastupa {0}, s druge strane, zajedno „Strane“, zaključile su ovaj ugovor o sledećem:'],
['1. Предмет договора','1. Subject of the contract','1. Predmet ugovora'],
['Подрядчик обязуется по заданию Заказчика выполнить ремонтно-отделочные работы на объекте: «{0}», расположенном по адресу: {1} (далее — Объект), в объёмах и по ценам, указанным в Смете (Приложение № 1), а Заказчик обязуется принять результат работ и оплатить его.','The Contractor undertakes, on the Client’s instructions, to perform renovation and finishing works at the site “{0}”, located at: {1} (the “Site”), in the volumes and at the prices stated in the Estimate (Appendix No. 1), and the Client undertakes to accept the result of the works and pay for it.','Izvođač se obavezuje da, po nalogu Naručioca, izvede radove na renoviranju i završnoj obradi na objektu „{0}“, na adresi: {1} (u daljem tekstu: Objekat), u obimu i po cenama navedenim u predračunu (Prilog br. 1), a Naručilac se obavezuje da primi rezultat radova i plati ga.'],
['Работы выполняются с использованием {0}.','The works are performed using {0}.','Radovi se izvode uz upotrebu {0}.'],
['материалов Подрядчика','the Contractor’s materials','materijala Izvođača'],
['материалов Заказчика','the Client’s materials','materijala Naručioca'],
['материалов, согласованных Сторонами в Смете','materials agreed by the Parties in the Estimate','materijala dogovorenih među Stranama u predračunu'],
['Подрядчик вправе привлекать к выполнению работ третьих лиц, оставаясь ответственным перед Заказчиком за результат работ.','The Contractor may involve third parties in performing the works and remains responsible to the Client for the result.','Izvođač može angažovati treća lica za izvođenje radova, i ostaje odgovoran Naručiocu za rezultat radova.'],
['2. Сроки выполнения работ','2. Time for performance','2. Rokovi izvođenja radova'],
['Начало работ: {0}. Окончание работ: {1}.','Start of works: {0}. End of works: {1}.','Početak radova: {0}. Završetak radova: {1}.'],
['Сроки продлеваются на период задержки, возникшей по вине Заказчика (несвоевременный допуск на Объект, изменение объёма работ, просрочка оплаты или поставки материалов), а также вследствие обстоятельств непреодолимой силы.','The deadlines are extended by the period of delay caused by the Client’s fault (late access to the Site, change in the scope of works, late payment or late supply of materials) and by force majeure.','Rokovi se produžavaju za period kašnjenja nastalog krivicom Naručioca (kasan pristup Objektu, promena obima radova, kašnjenje u plaćanju ili isporuci materijala), kao i usled više sile.'],
['3. Цена и порядок расчётов','3. Price and payment','3. Cena i način plaćanja'],
['Цена работ по Смете составляет','The price of the works under the Estimate is','Cena radova prema predračunu iznosi'],
['. Сумма НДС не выделяется.','. VAT is not itemized.','. PDV nije iskazan posebno.'],
['Цена уточняется по фактически выполненным объёмам, подтверждённым актами приёмки.','The price is adjusted to the volumes actually performed and confirmed by acceptance certificates.','Cena se usklađuje prema stvarno izvedenom obimu, potvrđenom aktima o prijemu.'],
['Заказчик вносит предоплату в размере {0}% от цены работ — {1} руб. в течение 3 (трёх) дней с даты подписания договора.','The Client pays an advance of {0}% of the price of the works — {1} RUB within 3 (three) days from the date the contract is signed.','Naručilac uplaćuje avans u iznosu od {0}% cene radova — {1} RUB u roku od 3 (tri) dana od dana potpisivanja ugovora.'],
['Остальная часть оплачивается поэтапно на основании подписанных Актов о приёмке выполненных работ (форма КС-2) и Справок о стоимости выполненных работ и затрат (форма КС-3) в течение 3 (трёх) рабочих дней с даты подписания.','The remainder is paid in stages on the basis of signed Certificates of Acceptance of Completed Works (form KS-2) and Certificates of Cost of Completed Works and Expenses (form KS-3) within 3 (three) business days from the date of signing.','Preostali deo se plaća po fazama na osnovu potpisanih Akata o prijemu izvršenih radova (obrazac KS-2) i Potvrda o vrednosti izvršenih radova i troškova (obrazac KS-3) u roku od 3 (tri) radna dana od dana potpisivanja.'],
['Дополнительные работы, не включённые в Смету, выполняются после письменного согласования Сторонами их стоимости и сроков (допускается согласование через мессенджер или электронную почту).','Additional works not included in the Estimate are performed after the Parties agree their cost and timing in writing (agreement by messenger or e-mail is allowed).','Dodatni radovi koji nisu obuhvaćeni predračunom izvode se nakon pisanog dogovora Strana o njihovoj ceni i rokovima (dozvoljen je dogovor putem poruka ili e-pošte).'],
['4. Права и обязанности сторон','4. Rights and obligations of the Parties','4. Prava i obaveze Strana'],
['Подрядчик обязан: выполнить работы качественно, в соответствии с условиями договора и требованиями строительных норм; обеспечить соблюдение своими работниками требований охраны труда, техники безопасности и пожарной безопасности; своевременно информировать Заказчика об обстоятельствах, препятствующих выполнению работ; сдать результат работ в установленный срок.','The Contractor must: perform the works with good quality, in accordance with the contract and building standards; ensure that its workers comply with occupational safety, safety and fire-safety requirements; promptly inform the Client of circumstances that prevent the works from being performed; hand over the result of the works on time.','Izvođač je dužan da: radove izvede kvalitetno, u skladu sa ugovorom i građevinskim propisima; obezbedi da njegovi radnici poštuju zahteve zaštite na radu, bezbednosti i zaštite od požara; blagovremeno obavesti Naručioca o okolnostima koje ometaju izvođenje radova; preda rezultat radova u utvrđenom roku.'],
['Заказчик обязан: обеспечить беспрепятственный доступ на Объект, подключение к электроэнергии и воде; принять работы и оплатить их в порядке, предусмотренном договором; при передаче материалов — передавать их надлежащего качества и в согласованные сроки.','The Client must: ensure unobstructed access to the Site and connection to electricity and water; accept the works and pay for them as provided in the contract; when supplying materials — supply them of proper quality and on the agreed dates.','Naručilac je dužan da: obezbedi nesmetan pristup Objektu, priključak na struju i vodu; primi radove i plati ih na način predviđen ugovorom; kada daje materijal — da ga preda odgovarajućeg kvaliteta i u dogovorenim rokovima.'],
['Заказчик вправе проверять ход и качество работ, не вмешиваясь в оперативную деятельность Подрядчика.','The Client may check the progress and quality of the works without interfering in the Contractor’s day-to-day activity.','Naručilac ima pravo da proverava tok i kvalitet radova, bez mešanja u operativni rad Izvođača.'],
['5. Сдача и приёмка работ','5. Handover and acceptance of the works','5. Predaja i prijem radova'],
['По завершении этапа (всех работ) Подрядчик передаёт Заказчику Акт по форме КС-2 и Справку по форме КС-3.','On completion of a stage (all of the works) the Contractor gives the Client a Certificate in form KS-2 and a Statement in form KS-3.','Po završetku faze (svih radova) Izvođač predaje Naručiocu Akt u obrascu KS-2 i Potvrdu u obrascu KS-3.'],
['Заказчик в течение 3 (трёх) рабочих дней обязан принять работы и подписать Акт либо направить мотивированный отказ с перечнем недостатков и разумным сроком их устранения.','Within 3 (three) business days the Client must accept the works and sign the Certificate, or send a reasoned refusal listing the defects and a reasonable period to remedy them.','Naručilac je dužan da u roku od 3 (tri) radna dana primi radove i potpiše Akt, ili da dostavi obrazloženo odbijanje sa spiskom nedostataka i razumnim rokom za njihovo otklanjanje.'],
['Если в указанный срок мотивированный отказ не получен, работы считаются принятыми, а Акт — подписанным.','If no reasoned refusal is received within that period, the works are deemed accepted and the Certificate signed.','Ako u navedenom roku nije primljeno obrazloženo odbijanje, smatra se da su radovi primljeni, a Akt potpisan.'],
['6. Гарантии','6. Warranty','6. Garancije'],
['Гарантийный срок на выполненные работы — {0} мес. с даты подписания итогового Акта. Недостатки, выявленные в гарантийный срок по вине Подрядчика, устраняются безвозмездно в согласованный срок.','The warranty period for the completed works is {0} months from the date of signing the final Certificate. Defects found within the warranty period through the Contractor’s fault are remedied free of charge within an agreed time.','Garantni rok za izvedene radove je {0} meseci od dana potpisivanja završnog Akta. Nedostaci uočeni u garantnom roku krivicom Izvođača otklanjaju se besplatno u dogovorenom roku.'],
['7. Ответственность сторон','7. Liability of the Parties','7. Odgovornost Strana'],
['За просрочку оплаты Заказчик уплачивает неустойку в размере {0}% от суммы просроченного платежа за каждый день просрочки, но не более 10% от этой суммы.','For late payment the Client pays a penalty of {0}% of the overdue amount for each day of delay, but not more than 10% of that amount.','Za kašnjenje u plaćanju Naručilac plaća ugovornu kaznu od {0}% iznosa dospelog plaćanja za svaki dan kašnjenja, ali najviše 10% tog iznosa.'],
['За нарушение срока окончания работ по вине Подрядчика он уплачивает неустойку в размере {0}% от цены работ за каждый день просрочки, но не более 10% от цены работ.','For missing the completion date through the Contractor’s fault, the Contractor pays a penalty of {0}% of the price of the works for each day of delay, but not more than 10% of the price of the works.','Za prekoračenje roka završetka radova krivicom Izvođača, on plaća ugovornu kaznu od {0}% cene radova za svaki dan kašnjenja, ali najviše 10% cene radova.'],
['Стороны освобождаются от ответственности, если неисполнение вызвано обстоятельствами непреодолимой силы.','The Parties are released from liability if non-performance is caused by force majeure.','Strane se oslobađaju odgovornosti ako je neispunjenje izazvano višom silom.'],
['8. Охрана труда','8. Occupational safety','8. Zaštita na radu'],
['Подрядчик самостоятельно организует инструктажи своих работников по охране труда и несёт ответственность за соблюдение правил охраны труда при выполнении работ. Заказчик обеспечивает безопасный доступ к местам производства работ.','The Contractor organizes occupational-safety briefings for its own workers and is responsible for complying with safety rules during the works. The Client provides safe access to the places where the works are carried out.','Izvođač samostalno organizuje instruktaže svojih radnika iz zaštite na radu i odgovara za poštovanje pravila zaštite na radu pri izvođenju radova. Naručilac obezbeđuje bezbedan pristup mestima izvođenja radova.'],
['9. Заключительные положения','9. Final provisions','9. Završne odredbe'],
['Споры решаются путём переговоров, а при недостижении согласия — в суде по месту нахождения ответчика.','Disputes are resolved by negotiation and, failing agreement, in the court at the defendant’s location.','Sporovi se rešavaju pregovorima, a ako se ne postigne saglasnost — pred sudom po sedištu tuženog.'],
['Изменения и дополнения действительны, если составлены в письменной форме и подписаны Сторонами.','Amendments and additions are valid if made in writing and signed by the Parties.','Izmene i dopune važe ako su sačinjene u pisanom obliku i potpisane od strane Strana.'],
['Договор составлен в двух экземплярах, по одному для каждой Стороны. Приложение № 1 — Смета.','The contract is made in two copies, one for each Party. Appendix No. 1 — the Estimate.','Ugovor je sačinjen u dva primerka, po jedan za svaku Stranu. Prilog br. 1 — predračun.'],
['10. Реквизиты и подписи сторон','10. Details and signatures of the Parties','10. Podaci i potpisi Strana'],
['Подрядчик','Contractor','Izvođač'],['Заказчик','Client','Naručilac'],
['ОГРН(ИП)','OGRNIP','OGRNIP'],['ИНН','INN (tax ID)','INN (poreski broj)'],['тел.','tel.','tel.'],['БИК','BIK','BIK'],['р/с','current acc.','tekući račun'],['к/с','corr. acc.','korespondentni račun'],
['г. ________','city ________','grad ________'],
/* ---- estimate / quotation ---- */
['Приложение № 1 к договору подряда № {0} от {1}','Appendix No. 1 to the contract for works No. {0} dated {1}','Prilog br. 1 uz ugovor o izvođenju radova br. {0} od {1}'],
['СМЕТА','ESTIMATE','PREDRAČUN'],
['Объект','Site','Objekat'],
['Наименование работ','Description of works','Naziv radova'],['Ед.','Unit','Jed.'],['Кол-во','Qty','Količ.'],['Цена, руб.','Price, RUB','Cena, RUB'],['Сумма, руб.','Amount, RUB','Iznos, RUB'],
['Итого по разделу «{0}»','Subtotal for section “{0}”','Ukupno za odeljak „{0}“'],
['ИТОГО (без НДС)','TOTAL (excl. VAT)','UKUPNO (bez PDV)'],['Всего:','Total:','Ukupno:'],
['(должность, подпись, расшифровка)','(position, signature, full name)','(funkcija, potpis, ime i prezime)'],['М.П.','Seal','M.P. (pečat)'],
['КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ','COMMERCIAL OFFER','KOMERCIJALNA PONUDA'],
['{0} предлагает выполнить ремонтно-отделочные работы на объекте «{1}» ({2}) для {3}.','{0} offers to carry out renovation and finishing works at the site “{1}” ({2}) for {3}.','{0} nudi izvođenje radova na renoviranju i završnoj obradi na objektu „{1}“ ({2}) za {3}.'],
['{0} предлагает выполнить ремонтно-отделочные работы на объекте «{1}» для {2}.','{0} offers to carry out renovation and finishing works at the site “{1}” for {2}.','{0} nudi izvođenje radova na renoviranju i završnoj obradi na objektu „{1}“ za {2}.'],
['Условия','Terms','Uslovi'],
['Срок выполнения: с {0} по {1}','Time for performance: from {0} to {1}','Rok izvođenja: od {0} do {1}'],
['Предоплата: {0}%, далее — поэтапно по актам','Advance: {0}%, then in stages by certificates','Avans: {0}%, zatim po fazama prema aktima'],
['Гарантия на работы: {0} мес.','Warranty on the works: {0} months','Garancija na radove: {0} meseci'],
['Материалы: {0}','Materials: {0}','Materijal: {0}'],
['Предложение действительно {0} дн. с даты составления','The offer is valid for {0} days from the date it was prepared','Ponuda važi {0} dana od dana sastavljanja'],
['Контакты: {0}','Contacts: {0}','Kontakt: {0}'],
['Контакты:','Contacts:','Kontakt:'],
/* ---- KS-2 / KS-3 ---- */
['Унифицированная форма № КС-2','Unified form No. KS-2','Objedinjeni obrazac br. KS-2'],
['Утверждена постановлением Госкомстата России от 11.11.99 № 100','Approved by Resolution of the Russian State Statistics Committee of 11.11.99 No. 100','Odobreno Rešenjem Državnog komiteta za statistiku Rusije od 11.11.99 br. 100'],
['Унифицированная форма № КС-3','Unified form No. KS-3','Objedinjeni obrazac br. KS-3'],
['Инвестор','Investor','Investitor'],['Форма по ОКУД','Form per OKUD','Obrazac po OKUD'],['по ОКПО','per OKPO','po OKPO'],
['Заказчик (генподрядчик)','Client (general contractor)','Naručilac (generalni izvođač)'],['Подрядчик (субподрядчик)','Contractor (subcontractor)','Izvođač (podizvođač)'],
['Стройка','Construction project','Gradilište'],['Договор подряда (контракт)','Contract for works','Ugovor o izvođenju radova'],
['№ {0} от {1}','No. {0} dated {1}','br. {0} od {1}'],['номер','number','broj'],['дата','date','datum'],['Вид операции','Type of operation','Vrsta operacije'],
['АКТ О ПРИЁМКЕ ВЫПОЛНЕННЫХ РАБОТ','CERTIFICATE OF ACCEPTANCE OF COMPLETED WORKS','AKT O PRIJEMU IZVRŠENIH RADOVA'],
['Номер документа','Document number','Broj dokumenta'],['Дата составления','Date prepared','Datum sastavljanja'],['Отчётный период','Reporting period','Izveštajni period'],
['Сметная (договорная) стоимость, руб.','Estimated (contract) cost, RUB','Predračunska (ugovorena) vrednost, RUB'],['с','from','od'],['по','to','do'],
['Подрядчик сдал, а Заказчик принял следующие выполненные работы:','The Contractor has handed over, and the Client has accepted, the following completed works:','Izvođač je predao, a Naručilac primio sledeće izvršene radove:'],
['№ п/п','No.','Red. br.'],['Номер единичной расценки','Unit rate no.','Broj jedinične cene'],['Ед. изм.','Unit','Jed. mere'],['Количество','Quantity','Količina'],['Цена за ед., руб.','Price per unit, RUB','Cena po jedinici, RUB'],['Стоимость, руб.','Cost, RUB','Vrednost, RUB'],
['Итого','Total','Ukupno'],['Всего по акту (без НДС)','Total per certificate (excl. VAT)','Ukupno po aktu (bez PDV)'],['Всего по акту:','Total per certificate:','Ukupno po aktu:'],
['Сдал (Подрядчик)','Handed over (Contractor)','Predao (Izvođač)'],['Принял (Заказчик)','Accepted (Client)','Primio (Naručilac)'],
['СПРАВКА О СТОИМОСТИ ВЫПОЛНЕННЫХ РАБОТ И ЗАТРАТ','CERTIFICATE OF THE COST OF COMPLETED WORKS AND EXPENSES','POTVRDA O VREDNOSTI IZVRŠENIH RADOVA I TROŠKOVA'],
['Наименование пусковых комплексов, этапов, объектов, видов выполненных работ, оборудования, затрат','Name of start-up complexes, stages, sites, types of completed works, equipment, expenses','Naziv kompleksa, faza, objekata, vrsta izvršenih radova, opreme, troškova'],
['Код','Code','Šifra'],['Стоимость выполненных работ и затрат, руб.','Cost of completed works and expenses, RUB','Vrednost izvršenih radova i troškova, RUB'],
['с начала проведения работ','since the start of the works','od početka radova'],['с начала года','since the start of the year','od početka godine'],['в том числе за отчётный период','of which for the reporting period','od toga za izveštajni period'],
['Всего затрат','Total expenses','Ukupni troškovi'],['Сумма НДС','VAT amount','Iznos PDV'],['без НДС','excl. VAT','bez PDV'],['Всего с учётом НДС','Total including VAT','Ukupno sa PDV'],['Всего за отчётный период:','Total for the reporting period:','Ukupno za izveštajni period:'],
['Вид деятельности по ОКДП','Type of activity per OKDP','Vrsta delatnosti po OKDP'],['Номер позиции по смете','Estimate item no.','Broj stavke predmera'],
['Всего работ и затрат, включаемых в стоимость работ','Total works and expenses included in the cost of works','Ukupno radova i troškova uključenih u vrednost radova'],['в том числе:','of which:','od toga:'],
/* ---- simple certificate ---- */
['АКТ № {0}','CERTIFICATE No. {0}','AKT br. {0}'],['сдачи-приёмки выполненных работ','of handover and acceptance of completed works','o primopredaji izvršenih radova'],
['Исполнитель:','Contractor:','Izvršilac:'],['Заказчик:','Client:','Naručilac:'],
['Основание: договор подряда № {0} от {1}. Объект: «{2}», {3}. Период выполнения работ: {4} — {5}.','Basis: contract for works No. {0} dated {1}. Site: “{2}”, {3}. Period of works: {4} — {5}.','Osnov: ugovor o izvođenju radova br. {0} od {1}. Objekat: „{2}“, {3}. Period izvođenja radova: {4} — {5}.'],
['Исполнитель выполнил, а Заказчик принял следующие работы:','The Contractor has performed, and the Client has accepted, the following works:','Izvršilac je izveo, a Naručilac primio sledeće radove:'],
['Без НДС','Excl. VAT','Bez PDV'],['Всего оказано работ на сумму:','Total value of works performed:','Ukupna vrednost izvedenih radova:'],
['Работы выполнены в полном объёме. Заказчик претензий по объёму, качеству и срокам выполнения работ не имеет.','The works have been completed in full. The Client has no claims regarding the scope, quality or timing of the works.','Radovi su izvedeni u celosti. Naručilac nema primedbi na obim, kvalitet i rokove izvođenja radova.'],
['Исполнитель','Contractor','Izvršilac'],
/* ---- invoice ---- */
['Банк получателя','Beneficiary bank','Banka primaoca'],['БИК','BIK','BIK'],['Сч. №','Acc. No.','Račun br.'],['КПП —','KPP —','KPP —'],['Получатель','Beneficiary','Primalac'],
['Счёт на оплату № {0} от {1}','Invoice No. {0} dated {1}','Račun za plaćanje br. {0} od {1}'],
['Поставщик','Supplier','Dobavljač'],['(Исполнитель):','(Contractor):','(Izvršilac):'],['Покупатель','Buyer','Kupac'],['(Заказчик):','(Client):','(Naručilac):'],
['Основание:','Basis:','Osnov:'],['Договор № {0} от {1}','Contract No. {0} dated {1}','Ugovor br. {0} od {1}'],
['Товары (работы, услуги)','Goods (works, services)','Roba (radovi, usluge)'],['Цена','Price','Cena'],['Сумма','Amount','Iznos'],['усл.','lump sum','paušalno'],
['Предоплата по договору № {0}','Advance payment under contract No. {0}','Avans po ugovoru br. {0}'],
['Итого:','Total:','Ukupno:'],['Без налога (НДС)','No tax (VAT)','Bez poreza (PDV)'],['Всего к оплате:','Total payable:','Ukupno za uplatu:'],
['Всего наименований {0}, на сумму {1} руб.','Total items: {0}, amounting to {1} RUB','Ukupno stavki: {0}, na iznos od {1} RUB'],
['Руководитель ___________________ / {0} /','Manager ___________________ / {0} /','Rukovodilac ___________________ / {0} /'],
/* ---- timesheet / payroll ---- */
['ТАБЕЛЬ УЧЁТА РАБОЧЕГО ВРЕМЕНИ','TIMESHEET','EVIDENCIJA RADNOG VREMENA'],
['Все объекты','All sites','Svi objekti'],
['(отработано часов/дней/единиц по каждому числу; Б — больничный, О — выходной/отгул по заявке)','(hours/days/units worked on each date; Б — sick leave, О — day off by request)','(odrađeni sati/dani/jedinice po datumima; Б — bolovanje, О — slobodan dan po zahtevu)'],
['ФИО','Full name','Ime i prezime'],['Должность','Position','Funkcija'],['№','No.','Br.'],['Нет записей за период','No records for the period','Nema zapisa za period'],
['Ответственный: ___________________ / {0} /','Responsible person: ___________________ / {0} /','Odgovorno lice: ___________________ / {0} /'],
['РАСЧЁТНО-ПЛАТЁЖНАЯ ВЕДОМОСТЬ','PAYROLL SHEET','PLATNI SPISAK'],
['{0} · за период с {1} по {2}','{0} · for the period from {1} to {2}','{0} · za period od {1} do {2}'],
['ФИО, должность','Full name, position','Ime i prezime, funkcija'],['Отработано','Worked','Odrađeno'],['Ставка, руб.','Rate, RUB','Satnica, RUB'],['Начислено, руб.','Accrued, RUB','Obračunato, RUB'],['Премия, руб.','Bonus, RUB','Bonus, RUB'],['Удержано, руб.','Deducted, RUB','Odbijeno, RUB'],['Выплачено (авансы), руб.','Paid (advances), RUB','Isplaćeno (avansi), RUB'],['К выплате, руб.','Payable, RUB','Za isplatu, RUB'],['Подпись о получении','Signature of receipt','Potpis o prijemu'],
['Итого к выплате:','Total payable:','Ukupno za isplatu:'],['Итого','Total','Ukupno'],['Нет данных за период','No data for the period','Nema podataka za period'],
/* ---- receipt ---- */
['РАСПИСКА','RECEIPT','PRIZNANICA'],
['Я,','I,','Ja,'],['получил(а) от','received from','primio/la sam od'],['денежные средства','money','novčana sredstva'],
['Претензий по расчётам за указанный период не имею.','I have no claims regarding payments for the stated period.','Nemam primedbi na obračun za navedeni period.'],
['Подпись','Signature','Potpis'],['Выдал:','Paid out by:','Isplatio:'],['(подписано в приложении {0})','(signed in the app {0})','(potpisano u aplikaciji {0})'],
['аванса за выполняемые работы','an advance for the works being performed','avansa za radove koji se izvode'],['оплаты за выполненные работы','payment for the works performed','plaćanja za izvedene radove'],['премии','a bonus','bonusa'],['оплаты','payment','plaćanja'],
[' наличными',' in cash',' u gotovini'],[' (перечислено на банковский счёт, платёжный документ прилагается)',' (transferred to a bank account, payment document attached)',' (preneto na bankovni račun, platni dokument u prilogu)'],
/* ---- safety journal ---- */
['ЖУРНАЛ РЕГИСТРАЦИИ ИНСТРУКТАЖА ПО ОХРАНЕ ТРУДА','OCCUPATIONAL SAFETY BRIEFING REGISTER','EVIDENCIJA INSTRUKTAŽA IZ ZAŠTITE NA RADU'],
['Дата','Date','Datum'],['ФИО инструктируемого','Full name of person briefed','Ime i prezime instruiranog'],['Профессия, должность','Trade, position','Zanimanje, funkcija'],['Вид инструктажа, тема','Type of briefing, topic','Vrsta instruktaže, tema'],['ФИО инструктирующего','Full name of instructor','Ime i prezime instruktora'],['Подпись инструктирующего','Instructor’s signature','Potpis instruktora'],['Подпись инструктируемого','Signature of person briefed','Potpis instruiranog'],
['Вводный','Introductory','Uvodni'],['Первичный на рабочем месте','Primary at the workplace','Prvi na radnom mestu'],['Повторный','Repeat','Ponovljeni'],['Внеплановый','Unplanned','Vanredni'],['Целевой','Targeted','Ciljani'],
/* ---- job report ---- */
['ОТЧЁТ ПО ОБЪЕКТУ','SITE REPORT','IZVEŠTAJ O OBJEKTU'],['Отчёт по объекту','Site report','Izveštaj o objektu'],
['Адрес','Address','Adresa'],['Договор','Contract','Ugovor'],['Сроки (план)','Dates (plan)','Rokovi (plan)'],['Факт','Actual','Stvarno'],['Статус','Status','Status'],['В работе','In progress','U toku'],['Не начат','Not started','Nije počeo'],['Приостановлен','On hold','Obustavljen'],['Закончен','Finished','Završen'],['Закончен с невыполненными пунктами.','Finished with incomplete items.','Završen sa nezavršenim stavkama.'],
['Финансы','Finances','Finansije'],['Цена договора','Contract price','Cena ugovora'],['Выставлено актами','Invoiced by certificates','Fakturisano aktima'],['Получено от заказчика','Received from the client','Primljeno od naručioca'],['Заказчик должен','The client owes','Naručilac duguje'],['Предоплата сверх выставленного','Advance beyond what is invoiced','Avans preko fakturisanog'],['Материалы и расходы','Materials and expenses','Materijal i troškovi'],['Оплата труда','Labour cost','Troškovi rada'],['Прибыль','Profit','Dobit'],
['Работы по смете','Works per estimate','Radovi po predračunu'],['Работа','Work','Rad'],['План','Plan','Plan'],['Выполнено','Done','Izvršeno'],['Сумма, ₽','Amount, ₽','Iznos, ₽'],
['Акты','Certificates','Akti'],['подписан','signed','potpisan'],['черновик','draft','nacrt'],['выставлен','issued','izdat'],
['Бригада','Crew','Ekipa'],['Дней','Days','Dana'],['Заработано, ₽','Earned, ₽','Zarađeno, ₽'],['Долг, ₽','Owed, ₽','Dug, ₽'],
['Чек-лист закрытия','Closing checklist','Kontrolna lista za zatvaranje'],['Пункт','Item','Stavka'],['Состояние','Status','Stanje'],
['Все работы по смете выполнены','All works in the estimate are done','Svi radovi iz predračuna su izvedeni'],['{0} из {1} работ','{0} of {1} works','{0} od {1} radova'],
['Договор подписан','Contract signed','Ugovor potpisan'],['не выполнено','not done','nije urađeno'],['выполнено','done','urađeno'],
['Все акты (КС-2) подписаны','All certificates (KS-2) signed','Svi akti (KS-2) potpisani'],['{0} актов не подписано','{0} certificate(s) not signed','{0} akt(a) nije potpisano'],
['Справка КС-3 подписана','Certificate KS-3 signed','Potvrda KS-3 potpisana'],['Акт приёмки-передачи подписан','Handover certificate signed','Akt o primopredaji potpisan'],
['Всё выставлено клиенту актами','Everything invoiced to the client by certificates','Sve je fakturisano klijentu aktima'],['не выставлено: {0}','not invoiced: {0}','nije fakturisano: {0}'],
['Клиент оплатил полностью','Client has paid in full','Klijent je platio u celosti'],['Клиент ещё должен {0}','Client still owes {0}','Klijent još duguje {0}'],
['Все счета оплачены','All invoices paid','Svi računi su plaćeni'],['{0} не оплачено','{0} unpaid','{0} neplaćeno'],['Бригада оплачена полностью','Crew paid in full','Ekipa je plaćena u celosti'],
['Дата отчёта: {0}','Report date: {0}','Datum izveštaja: {0}'],
/* ---- crew list ---- */
['СПИСОК БРИГАДЫ','CREW LIST','SPISAK EKIPE'],['СПИСОК БРИГАДЫ (АРХИВ)','CREW LIST (ARCHIVE)','SPISAK EKIPE (ARHIVA)'],['{0} · на {1}','{0} · as of {1}','{0} · na dan {1}'],
['Оформление','Employment status','Status zaposlenja'],['Телефон','Phone','Telefon'],['Оплата','Pay','Plata'],['Договор / документы','Contract / documents','Ugovor / dokumenti'],['Медосмотр до','Medical check valid until','Lekarski pregled važi do'],
['Официально (в ИП)','Official (under the sole proprietorship)','Zvanično (u preduzetništvu)'],['Неофициально','Unofficial','Nezvanično'],
['{0} ₽ /день','{0} ₽ /day','{0} ₽ /dan'],['{0} ₽ /час','{0} ₽ /hour','{0} ₽ /sat'],
/* ---- property register / price list ---- */
['РЕЕСТР ИМУЩЕСТВА','PROPERTY REGISTER','REGISTAR IMOVINE'],['Реестр имущества','Property register','Registar imovine'],
['Название','Name','Naziv'],['Серийный / инв. №','Serial / inventory No.','Serijski / inventarski br.'],['Куплено','Purchased','Kupljeno'],['Стоимость, ₽','Value, ₽','Vrednost, ₽'],['У кого / где','With whom / where','Kod koga / gde'],
['исправно','working','ispravno'],['сломано','broken','pokvareno'],['потеряно','lost','izgubljeno'],['Потерян','Lost','Izgubljen'],['склад','warehouse','magacin'],
['ПРАЙС-ЛИСТ НА РАБОТЫ','PRICE LIST FOR WORKS','CENOVNIK RADOVA'],['Прайс-лист','Price list','Cenovnik'],['Цена, ₽','Price, ₽','Cena, ₽'],
['Ед.','Unit','Jed.'],['рейс','trip','tura'],
['Нет данных за период','No data for the period','Nema podataka za period'],['Смета пуста.','The estimate is empty.','Predračun je prazan.'],['Актов нет.','No certificates.','Nema akata.'],['Никто не назначен.','Nobody is assigned.','Niko nije dodeljen.'],['Документы не внесены.','No documents entered.','Dokumenti nisu uneseni.'],
/* ---- handover / worker card ---- */
['Ведомость','Payroll sheet','Platni spisak'],['Табель','Timesheet','Evidencija radnog vremena'],['Журнал инструктажа','Briefing register','Evidencija instruktaža'],['Расписка','Receipt','Priznanica'],['Договор подряда','Contract for works','Ugovor o izvođenju radova'],['Смета','Estimate','Predračun'],['Коммерческое предложение','Commercial offer','Komercijalna ponuda'],['Список бригады','Crew list','Spisak ekipe'],['Список бригады (архив)','Crew list (archive)','Spisak ekipe (arhiva)'],
['КАРТОЧКА РАБОТНИКА','WORKER CARD','KARTON RADNIKA'],['Карточка работника','Worker card','Karton radnika'],['Личные данные','Personal data','Lični podaci'],['Гражданство','Citizenship','Državljanstvo'],['Должность / профессия','Position / trade','Funkcija / zanimanje'],['Подчиняется','Reports to','Podređen'],['Последний инструктаж','Last briefing','Poslednja instruktaža'],['Приступил к работе','Started work','Počeo sa radom'],
['Договор / приказ','Contract / order','Ugovor / nalog'],['Документы, на основании которых работает','Documents under which he/she works','Dokumenti na osnovu kojih radi'],['Условия оплаты по объектам','Pay terms by site','Uslovi plaćanja po objektima'],['Дата печати:','Print date:','Datum štampe:'],['Примечание:','Note:','Napomena:'],['Причина:','Reason:','Razlog:'],['Не выполнено:','Not done:','Nije urađeno:'],['по согласованию','by agreement','po dogovoru'],['не указано','not specified','nije navedeno'],
['оклад в месяц','monthly salary','mesečna plata'],['почасовая','hourly','po satu'],['посменная (за день)','per shift (daily)','po smeni (dnevno)'],['сдельная','piece-rate','na akord'],['за весь объект','for the whole site','za ceo objekat'],['за день','per day','po danu'],['за час','per hour','po satu'],['за штуку','per piece','po komadu'],['за м²','per m²','po m²'],
['Документ','Document','Dokument'],['Номер','Number','Broj'],['Срок действия','Valid until','Važi do'],['Файлов','Files','Fajlova'],['Ремонтно-отделочные работы по договору','Renovation and finishing works under the contract','Radovi na renoviranju i završnoj obradi po ugovoru'],['Объект','Site','Objekat'],['Вид','Type','Vrsta'],['Ставка','Rate','Satnica'],
['Банк получателя','Beneficiary bank','Banka primaoca'],['Не выполнено','Not done','Nije urađeno'],['Дней','Days','Dana'],['Закончен','Finished','Završen'],
/* ---- slot patterns added after coverage check ---- */
['ДОГОВОР ПОДРЯДА № {0}','CONTRACT FOR WORKS No. {0}','UGOVOR O IZVOĐENJU RADOVA br. {0}'],
['({0}), получил(а) от','({0}), received from','({0}), primio/la sam od'],
['денежные средства в сумме','money in the amount of','novčana sredstva u iznosu od'],
['денежные средства наличными в сумме','money in cash in the amount of','novčana sredstva u gotovini u iznosu od'],
['денежные средства (перечислено на банковский счёт, платёжный документ прилагается) в сумме','money (transferred to a bank account, payment document attached) in the amount of','novčana sredstva (preneta na bankovni račun, platni dokument u prilogu) u iznosu od'],
['в счёт {0} на объекте «{1}».','on account of {0} at the site “{1}”.','na ime {0} na objektu „{1}“.'],
['в счёт {0}.','on account of {0}.','na ime {0}.'],
['Подпись ___________________ / {0} /','Signature ___________________ / {0} /','Potpis ___________________ / {0} /'],
['Выдал: ___________________ / {0} /','Paid out by: ___________________ / {0} /','Isplatio: ___________________ / {0} /'],
['{0} · Объект: «{1}»','{0} · Site: “{1}”','{0} · Objekat: „{1}“'],
['{0} · Объект: «{1}» · {2}','{0} · Site: “{1}” · {2}','{0} · Objekat: „{1}“ · {2}'],
['{0} · Все объекты · {1}','{0} · All sites · {1}','{0} · Svi objekti · {1}'],
['{0} · Все объекты','{0} · All sites','{0} · Svi objekti'],
['Основание: договор подряда № {0} от {1}. Объект: «{2}», {3}. Период выполнения работ: {4} — {5}.','Basis: contract for works No. {0} dated {1}. Site: “{2}”, {3}. Period of works: {4} — {5}.','Osnov: ugovor o izvođenju radova br. {0} od {1}. Objekat: „{2}“, {3}. Period izvođenja radova: {4} — {5}.'],
['Основание: договор подряда № {0} от {1}. Объект: «{2}». Период выполнения работ: {3} — {4}.','Basis: contract for works No. {0} dated {1}. Site: “{2}”. Period of works: {3} — {4}.','Osnov: ugovor o izvođenju radova br. {0} od {1}. Objekat: „{2}“. Period izvođenja radova: {3} — {4}.'],
['Контакты: {0}, тел. {1}','Contacts: {0}, tel. {1}','Kontakt: {0}, tel. {1}'],
];
/* build lookup: exact map + slot patterns */
const EX={en:new Map(),sr:new Map()},PT={en:[],sr:[]};
const esc=s=>s.replace(/[.*+?^$()|[\]\\/]/g,'\\$&');
T.forEach(([ru,en,sr])=>{
  const slot=/\{\d+\}/.test(ru);
  if(!slot){EX.en.set(ru,en);EX.sr.set(ru,sr);return}
  const rx=new RegExp('^'+esc(ru).replace(/\\?\{(\d+)\}/g,'(.+?)').replace(/\{(\d+)\}/g,'(.+?)')+'$');
  const order=[...ru.matchAll(/\{(\d+)\}/g)].map(m=>+m[1]);
  ['en','sr'].forEach((L,i)=>PT[L].push({rx,order,out:[en,sr][i]}));
});
const CYR=/[А-Яа-яЁё]/;
function dateRepl(s,L){
  return s.replace(/«(\d{1,2})»\s+([а-я]+)\s+(\d{4})\s*г\./g,(m,d,mo,y)=>{const i=MR.indexOf(mo);return i<0?m:(L==='en'?`${d} ${MO.en[i]} ${y}`:`${d}. ${MO.sr[i]} ${y}.`)})
          .replace(/(^|\s)([а-я]+)\s+(\d{4})\s*г\./g,(m,pre,mo,y)=>{const i=MR.indexOf(mo);return i<0?m:`${pre}${MO[L][i]} ${y}`});
}
function tr(s,L){
  let lead=(s.match(/^\s*/)||[''])[0];const trail=(s.match(/\s*$/)||[''])[0];let x=s.trim();
  if(!CYR.test(x))return s;
  x=dateRepl(x,L);
  /* amounts in words are dropped: "(Двести рублей 00 копеек)" */
  x=x.replace(/\s*\([^()]*копе[^()]*\)/g,'').trim();
  if(/^[А-ЯЁ][а-яё\s-]+(рубл[ьяей]+|рублей)\s+\d\d\s+копе[а-яё]+$/.test(x))return lead+trail;
  if(!x)return lead+trail;
  let res=lookup(x,L),pre='';
  if(res==null){const nm=x.match(/^(\d+(?:\.\d+)*\.)\s+(.*)$/);if(nm){const r2=lookup(nm[2],L);if(r2!=null){res=r2;pre=nm[1]+' '}}}
  if(res==null)res=x;
  res=res.replace(/(\d)\s*руб\./g,'$1 RUB').replace(/(^|[\s(])руб\./g,'$1RUB').replace(/(\d)\s+ч(?![а-яё])/g,'$1 h').replace(/(\d)\s+дн\./g,L==='en'?'$1 days':'$1 dana').replace(/(\d)\s+мес\./g,L==='en'?'$1 months':'$1 meseci');
  res=res.replace(/(^|[\s,(])тел\./g,'$1tel.').replace(/ИНН/g,L==='en'?'INN':'INN').replace(/БИК/g,'BIK').replace(/(^|[\s,(])р\/с/g,L==='en'?'$1current acc.':'$1tekući račun').replace(/(^|[\s,(])к\/с/g,L==='en'?'$1corr. acc.':'$1korespondentni račun');
  if(/^[.,;:]/.test(res))lead='';
  return lead+pre+res+trail;
}
function lookup(b,L){
  if(EX[L].has(b))return EX[L].get(b);
  for(const p of PT[L]){const m=b.match(p.rx);if(m){const g=m.slice(1);let out=p.out;out=out.replace(/\{(\d+)\}/g,(q,i)=>{const k=p.order.indexOf(+i);const v=k<0?'':g[k];return tr(v,L)});return out}}
  return null;
}
/* HTML in → HTML out */
window.trDocHtml=function(html,L){
  const dd=new DOMParser().parseFromString('<body>'+html+'</body>','text/html');
  const w=document.createTreeWalker(dd.body,NodeFilter.SHOW_TEXT);const nodes=[];let n;while(n=w.nextNode())nodes.push(n);
  nodes.forEach(n=>{n.nodeValue=tr(n.nodeValue,L)});
  /* attributes that carry text */
  dd.body.querySelectorAll('[title],[alt]').forEach(e=>{['title','alt'].forEach(a=>{if(e.hasAttribute(a))e.setAttribute(a,tr(e.getAttribute(a),L))})});
  return dd.body.innerHTML;
};
window.trDocTitle=(s,L)=>tr(s,L);
window.TRN={tr,T};
})();
