'use strict';
/* ================= v2.5: letters & requests — guarantee letters, site-access requests, material delivery requests.
   Each one can be made in a free form (built in, editable) or on the site's own .docx form (placeholders like {{object}} are filled in). ================= */
Object.assign(L,{
'Letters & requests':'Письма и заявки','Guarantee letters, site-access and material requests, site forms':'Гарантийные письма, заявки на допуск и на материалы, формы объекта',
'Guarantee letters':'Гарантийные письма','Guarantee of payment':'Гарантия оплаты','Guarantee of quality (warranty)':'Гарантия качества','Guarantee of deadline':'Гарантия сроков','Guarantee: site rules & damage':'Гарантия: правила и ущерб','Guarantee to fix defects':'Гарантия устранения недостатков','Free letter':'Свободное письмо',
'New letter':'Новое письмо','Edit letter':'Правка письма','Letter №':'Исх. №','Addressed to':'Кому','Subject':'Тема','Text (you can edit; {{…}} fills in automatically)':'Текст (можно править; {{…}} подставится сам)','Signed by':'Подписывает','Amount, ₽':'Сумма, ₽','Deadline':'Срок',
'Form':'Форма','Free form (built in)':'Свободная форма (встроенная)','Site-access requests':'Заявки на допуск на объект','New site-access request':'Новая заявка на допуск','Edit site-access request':'Правка заявки на допуск','Material delivery requests':'Заявки на завоз материалов','New material delivery request':'Новая заявка на завоз материалов','Edit material delivery request':'Правка заявки на завоз',
'Arrival date and time':'Дата и время ввоза','Vehicle (make, plate), driver':'Транспорт (марка, номер), водитель','Unloading place':'Место разгрузки','Materials (one per line)':'Материалы (по строке)','Responsible on site':'Ответственный на объекте','Phone':'Телефон','Period from':'Период с','Period to':'Период по','Crew to admit':'Кого допустить','Vehicles (make, plate)':'Транспорт (марка, номер)',
'Site forms (templates)':'Формы объекта (шаблоны)','Upload a form':'Загрузить форму','Form name':'Название формы','Used for':'Для чего','Site-access request ':'Заявка на допуск','Material delivery request':'Заявка на завоз материалов','Other':'Другое','Letter / guarantee':'Письмо / гарантия',
'Word (.docx) forms get filled in automatically: type {{object}}, {{date}}, {{workers}} etc. where the data should go. PDF and photo forms are kept for reference with your data next to them.':'Формы Word (.docx) заполняются автоматически: впишите в нужные места {{object}}, {{date}}, {{workers}} и т. п. PDF и фото хранятся для справки, рядом — ваши данные.',
'No site forms yet':'Форм объекта пока нет','Example form (.docx)':'Пример формы (.docx)','Placeholders':'Подстановки','Delete form?':'Удалить форму?','File saved':'Файл сохранён','Unsupported file':'Этот тип файла не поддерживается','File is too big':'Файл слишком большой','Filled form saved to downloads':'Заполненная форма сохранена в загрузках','Could not fill the form':'Не удалось заполнить форму',
'Open the form':'Открыть форму','Data to copy':'Данные для копирования','Copy data':'Копировать данные','Data copied':'Данные скопированы','Fill the form':'Заполнить форму','No letters yet':'Писем пока нет','Choose the workers':'Выберите работников','Add a job first':'Сначала добавьте объект','Print':'Печать','Delete':'Удалить','Guarantee for workers':'Гарантия по работникам','Workers':'Работники','One letter per worker (separate pages)':'Отдельное письмо на каждого работника (разные листы)'
});
const MONTH_ADD=(s,n)=>{const d=new Date((s||today())+'T12:00:00');d.setMonth(d.getMonth()+n);return d.toISOString().slice(0,10)};
/* ---------- tokens ---------- */
const TOKHELP=[['company','Ваша организация / ИП'],['inn','ИНН'],['director','Руководитель'],['phone','Телефон организации'],['object','Название объекта'],['address','Адрес объекта'],['customer','Заказчик'],['rep','Представитель заказчика'],['cno','№ договора'],['cdate','Дата договора'],['date','Дата документа'],['date_long','Дата словами'],['number','Исходящий №'],['addressee','Кому адресовано'],['subject','Тема'],['text','Основной текст'],['amount','Сумма'],['amount_words','Сумма прописью'],['deadline','Срок'],['warranty','Гарантийный срок, мес.'],['period_from','Период с'],['period_to','Период по'],['workers','Список работников (ФИО, должность)'],['workers_full','Работники с датами медосмотра и инструктажа'],['workers_count','Кол-во работников'],['vehicles','Транспорт'],['arrival','Дата и время ввоза'],['place','Место разгрузки'],['materials','Список материалов'],['responsible','Ответственный на объекте'],['responsible_phone','Телефон ответственного']];
const fillTokens=(s,v)=>String(s||'').replace(/\{\{\s*([a-z_]+)\s*\}\}/gi,(m,k)=>k in v?String(v[k]):m);
function letterVars(r){
  const o=by('objects',r.oid)||{},c=co(),k=cu(o),ws=(r.wids||[]).map(id=>by('workers',id)).filter(Boolean);
  const am=num(r.amount);
  return {company:c.name,inn:c.inn||'',director:c.dir||'',phone:c.phone||'',object:o.name||'',address:o.address||'',customer:k.name||'',rep:k.rep||'',cno:o.cno||'___',cdate:o.cdate?fd(o.cdate):'__________',
    date:fd(r.date||today()),date_long:longDate(r.date||today()),number:r.no||'___',addressee:r.addr||'',subject:r.subject||'',text:r.body?fillTokens(r.body,{}):'',
    amount:am?f2(am):'________',amount_words:am?rubWords(am):'________',deadline:r.deadline?fd(r.deadline):'________',warranty:String(o.warranty??DB.set.warranty??12),
    period_from:r.from?fd(r.from):'',period_to:r.till?fd(r.till):'',workers:ws.map((w,i)=>`${i+1}. ${w.name}${w.role?', '+w.role:''}`).join('\n'),workers_full:ws.map((w,i)=>{const b=lastBriefing(w.id);return `${i+1}. ${w.name}${w.role?', '+w.role:''}${w.med?', медосмотр до '+fd(w.med):''}${b?', инструктаж '+fd(b):''}`}).join('\n'),workers_count:String(ws.length),vehicles:r.veh||'',arrival:r.arr||'',place:r.place||'',materials:r.mats||'',responsible:r.resp||'',responsible_phone:r.rph||''};
}
/* ---------- presets for guarantee letters ---------- */
const PRE={
 crew:{t:'Guarantee for workers',subj:'О гарантиях в отношении работников',body:'{{company}} (ИНН {{inn}}) гарантирует, что работники, направляемые на объект «{{object}}» ({{address}}) для выполнения работ по договору № {{cno}} от {{cdate}}:\n{{workers_full}}\n— состоят в трудовых или гражданско-правовых отношениях с нашей организацией, допущены к работам по состоянию здоровья (медицинский осмотр пройден), обучены по охране труда, обеспечены спецодеждой и СИЗ, имеют документы, удостоверяющие личность и право на осуществление трудовой деятельности в Российской Федерации.\nПросим провести вводный инструктаж и допустить указанных работников на объект.\nОтветственность за соблюдение работниками требований охраны труда, пожарной безопасности и правил внутреннего распорядка на объекте принимаем на себя.'},
 pay:{t:'Guarantee of payment',subj:'О гарантии оплаты',body:'{{company}} (ИНН {{inn}}) настоящим письмом гарантирует оплату [работ / материалов / услуг] по договору № {{cno}} от {{cdate}} (объект «{{object}}», {{address}}) в сумме {{amount}} руб. ({{amount_words}}) в срок до {{deadline}}.\nОплату гарантируем произвести безналичным расчётом по реквизитам, указанным в счёте.'},
 quality:{t:'Guarantee of quality (warranty)',subj:'О гарантии качества выполненных работ',body:'{{company}} гарантирует качество работ, выполненных на объекте «{{object}}» ({{address}}) по договору № {{cno}} от {{cdate}}, и их соответствие требованиям нормативных документов.\nГарантийный срок на выполненные работы составляет {{warranty}} мес. с даты подписания акта приёмки. В течение гарантийного срока недостатки, возникшие по вине подрядчика, устраняются за наш счёт в течение 10 календарных дней с момента получения письменного уведомления.'},
 deadline:{t:'Guarantee of deadline',subj:'О гарантии сроков выполнения работ',body:'{{company}} гарантирует выполнение работ на объекте «{{object}}» ({{address}}) по договору № {{cno}} от {{cdate}} в полном объёме и в срок до {{deadline}}.\nВ случае нарушения срока по нашей вине обязуемся возместить убытки в порядке, предусмотренном договором.'},
 rules:{t:'Guarantee: site rules & damage',subj:'О соблюдении правил на объекте и возмещении ущерба',body:'{{company}} гарантирует соблюдение на объекте «{{object}}» ({{address}}) правил внутреннего распорядка, требований охраны труда, пожарной и электробезопасности, а также уборку и вывоз строительного мусора.\nОбязуемся обеспечить сохранность общего имущества и возместить ущерб, причинённый по нашей вине.\nОтветственный на объекте: {{responsible}}, тел. {{responsible_phone}}.'},
 defects:{t:'Guarantee to fix defects',subj:'Об устранении выявленных недостатков',body:'{{company}} гарантирует устранение выявленных недостатков выполненных работ на объекте «{{object}}» ({{address}}) за свой счёт в срок до {{deadline}}.\nНедостатки: [перечислить].'},
 free:{t:'Free letter',subj:'',body:''}
};
const LKIND=k=>PRE[k]?PRE[k].t:k==='access'?'Site-access request ':k==='matimport'?'Material delivery request':k;
/* ---------- zip helpers (read + store-only write) ---------- */
const _crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=_crcT[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
async function unzip(u8){
  const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength); let e=u8.length-22; while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--; if(e<0)throw new Error('zip');
  const n=dv.getUint16(e+10,true); let p=dv.getUint32(e+16,true); const out=[];
  for(let i=0;i<n;i++){
    if(dv.getUint32(p,true)!==0x02014b50)throw new Error('zip');
    const meth=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl)); p+=46+nl+el+cl;
    if(name.endsWith('/'))continue;
    const ln=dv.getUint16(lo+26,true),le=dv.getUint16(lo+28,true),raw=u8.subarray(lo+30+ln+le,lo+30+ln+le+cs);
    let data; if(meth===0)data=raw; else if(meth===8){const ds=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));data=new Uint8Array(await new Response(ds).arrayBuffer())} else throw new Error('zip method');
    out.push({name,data});
  }
  return out;
}
function zipStore(entries){
  const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  entries.forEach(({name,data})=>{
    const nb=enc.encode(name),crc=crc32(data),h=new Uint8Array(30+nb.length),v=new DataView(h.buffer);
    v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x0800,true);v.setUint16(8,0,true);v.setUint16(10,0,true);v.setUint16(12,0x21,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,nb.length,true);v.setUint16(28,0,true);h.set(nb,30);
    parts.push(h,data);
    const c=new Uint8Array(46+nb.length),w=new DataView(c.buffer);
    w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0x0800,true);w.setUint16(10,0,true);w.setUint16(12,0,true);w.setUint16(14,0x21,true);w.setUint32(16,crc,true);w.setUint32(20,data.length,true);w.setUint32(24,data.length,true);w.setUint16(28,nb.length,true);w.setUint32(42,off,true);c.set(nb,46);
    cd.push(c);off+=h.length+data.length;
  });
  const cdSize=cd.reduce((s,x)=>s+x.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,cdSize,true);ev.setUint32(16,off,true);
  const all=[...parts,...cd,end],tot=all.reduce((s,x)=>s+x.length,0),res=new Uint8Array(tot);let q=0;all.forEach(x=>{res.set(x,q);q+=x.length});return res;
}
/* ---------- fill a .docx ---------- */
const xmlDec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
const xmlEncBr=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">');
function fillXml(xml,vars){
  return xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g,p=>{
    const re=/<w:t(?: [^>]*)?>([\s\S]*?)<\/w:t>/g, ts=[...p.matchAll(re)]; if(!ts.length)return p;
    const full=xmlDec(ts.map(m=>m[1]).join('')); if(!full.includes('{{'))return p;
    const txt=fillTokens(full,vars); let first=true;
    return p.replace(re,()=>{if(first){first=false;return '<w:t xml:space="preserve">'+xmlEncBr(txt)+'</w:t>'}return '<w:t></w:t>'});
  });
}
async function fillDocx(u8,vars){
  const ents=await unzip(u8),dec=new TextDecoder(),enc=new TextEncoder();
  ents.forEach(e=>{if(/^word\/(document|header\d*|footer\d*)\.xml$/.test(e.name))e.data=enc.encode(fillXml(dec.decode(e.data),vars))});
  return zipStore(ents);
}
const dataUrlBytes=async u=>new Uint8Array(await (await fetch(u)).arrayBuffer());
async function exampleDocx(kind){
  const enc=new TextEncoder(),esc2=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const lines={letter:['{{company}}','Исх. № {{number}} от {{date}}','Кому: {{addressee}}','ГАРАНТИЙНОЕ ПИСЬМО','{{subject}}','{{text}}','Руководитель {{company}} ____________ / {{director}} /'],
    access:['Кому: {{addressee}}','ЗАЯВКА на допуск на объект «{{object}}», {{address}}','Прошу допустить в период с {{period_from}} по {{period_to}} следующих работников ({{workers_count}} чел.):','{{workers}}','Транспорт: {{vehicles}}','Ответственный: {{responsible}}, тел. {{responsible_phone}}','{{company}} ____________ / {{director}} /  {{date}}'],
    material:['Кому: {{addressee}}','ЗАЯВКА на ввоз материалов на объект «{{object}}», {{address}}','Дата и время ввоза: {{arrival}}','Транспорт: {{vehicles}}','Место разгрузки: {{place}}','Материалы:','{{materials}}','Ответственный: {{responsible}}, тел. {{responsible_phone}}','{{company}} ____________ / {{director}} /  {{date}}']}[kind]||[];
  const body=lines.map(l=>`<w:p><w:r><w:t xml:space="preserve">${esc2(l)}</w:t></w:r></w:p>`).join('');
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1701" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return zipStore([
    {name:'[Content_Types].xml',data:enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')},
    {name:'_rels/.rels',data:enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')},
    {name:'word/document.xml',data:enc.encode(doc)}]);
}
/* ---------- page ---------- */
const DOCX_MIME='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const tplOpts=kind=>[['',t('Free form (built in)')],...DB.tpls.filter(x=>x.kind===kind).map(x=>[x.id,x.name])];
PAGES.letters=()=>{
  const oid=curOid(), o=by('objects',oid);
  if(!o)return `<div class="page">${pageHead('Letters & requests')}${empty('Add a job first',btn('newObj',t('Add a job'),'','pri'))}</div>`;
  const ls=k=>DB.letters.filter(x=>x.oid===oid&&(Array.isArray(k)?k.includes(x.kind):x.kind===k)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const row=x=>`<div class="row"><div class="rl" data-a="editLetter" data-id="${x.id}"><b>${t(LKIND(x.kind))} №${esc(x.no||'')} · ${fd(x.date)}</b><small>${esc(x.subject||x.addr||'')}</small></div><div class="rr">${btn('printLetter','🖨',`data-id="${x.id}"`,'sm')}${x.tpl&&by('tpls',x.tpl)?btn('fillLetter','📄',`data-id="${x.id}"`,'sm'):''}</div></div>`;
  const gk=['crew','pay','quality','deadline','rules','defects','free'];
  return `<div class="page">${pageHead('Letters & requests')}${objPicker(oid)}
${card('Guarantee letters',`${ls(gk).map(row).join('')||empty('No letters yet')}<div class="quick wrap">${gk.map(k=>btn('newLetter','+ '+t(PRE[k].t),`data-k="${k}" data-oid="${oid}"`,k==='crew'?'pri':'')).join('')}</div>`)}
${card('Site-access requests',`${ls('access').map(row).join('')||empty('No letters yet')}<div class="quick">${btn('newLetter','+ '+t('New site-access request'),`data-k="access" data-oid="${oid}"`,'pri')}</div>`)}
${card('Material delivery requests',`${ls('matimport').map(row).join('')||empty('No letters yet')}<div class="quick wrap">${btn('newLetter','+ '+t('New material delivery request'),`data-k="matimport" data-oid="${oid}"`,'pri')}${btn('go','🛒 '+t('Purchase request'),`data-p="mats?oid=${oid}"`)}</div>`)}
${card('Site forms (templates)',`<p class="mut">${t('Word (.docx) forms get filled in automatically: type {{object}}, {{date}}, {{workers}} etc. where the data should go. PDF and photo forms are kept for reference with your data next to them.')}</p>
${DB.tpls.length?DB.tpls.map(x=>`<div class="row"><div class="rl"><b>${esc(x.name)}</b><small>${t(x.kind==='access'?'Site-access request ':x.kind==='material'?'Material delivery request':x.kind==='letter'?'Letter / guarantee':'Other')} · ${esc(x.fname||'')}</small></div><div class="rr">${btn('openTpl','📂',`data-id="${x.id}" data-oid="${oid}"`,'sm')}${btn('delTpl','✕',`data-id="${x.id}"`,'sm')}</div></div>`).join(''):empty('No site forms yet')}
<div class="quick wrap">${btn('newTpl','⬆ '+t('Upload a form'),'','pri')}${btn('exTpl','⬇ '+t('Example form (.docx)'),'data-k="letter"')}${btn('tokHelp',t('Placeholders'))}</div>`)}</div>`;
};
(()=>{
  const _docs=PAGES.docs; PAGES.docs=()=>{const h=_docs();const x=card('',`<div class="quick wrap">${goBtn('✉️ '+t('Letters & requests'),'letters?oid='+curOid(),'pri')}</div>`);return h.replace(/<\/div>\s*$/,x+'</div>')};
  const _more=PAGES.more; PAGES.more=()=>{const h=_more();return h.replace(/<\/div>\s*$/,`<a class="row big" href="#/letters">${ico('docs')}<div class="rl"><b>${t('Letters & requests')}</b><small>${t('Guarantee letters, site-access and material requests, site forms')}</small></div><span>›</span></a></div>`)};
  const _obj=PAGES.object; PAGES.object=()=>{const h=_obj();if((R.q.t||'overview')!=='overview')return h;return h.replace(/<\/div>\s*$/,`<div class="quick wrap">${goBtn('✉️ '+t('Letters & requests'),'letters?oid='+R.id)}</div></div>`)};
})();
/* ---------- forms ---------- */
function letterFields(k){
  const base=[{k:'no',l:'Letter №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1}];
  if(k==='access')return [...base,{k:'addr',l:'Addressed to',t:'text'},{k:'from',l:'Period from',t:'date',half:1},{k:'till',l:'Period to',t:'date',half:1},{k:'wids',l:'Crew to admit',t:'multi',o:wOpts()},{k:'veh',l:'Vehicles (make, plate)',t:'text'},{k:'resp',l:'Responsible on site',t:'text',half:1},{k:'rph',l:'Phone',t:'text',half:1},{k:'tpl',l:'Form',t:'sel',o:()=>tplOpts('access')}];
  if(k==='matimport')return [...base,{k:'addr',l:'Addressed to',t:'text'},{k:'arr',l:'Arrival date and time',t:'text'},{k:'veh',l:'Vehicle (make, plate), driver',t:'text'},{k:'place',l:'Unloading place',t:'text'},{k:'mats',l:'Materials (one per line)',t:'area',rows:5},{k:'resp',l:'Responsible on site',t:'text',half:1},{k:'rph',l:'Phone',t:'text',half:1},{k:'tpl',l:'Form',t:'sel',o:()=>tplOpts('material')}];
  return [...base,{k:'addr',l:'Addressed to',t:'text'},{k:'subject',l:'Subject',t:'text'},{k:'body',l:'Text (you can edit; {{…}} fills in automatically)',t:'area',rows:9},{k:'amount',l:'Amount, ₽',t:'num',half:1},{k:'deadline',l:'Deadline',t:'date',half:1},...(k==='crew'?[{k:'wids',l:'Workers',t:'multi',o:wOpts()},{k:'each',l:'One letter per worker (separate pages)',t:'chk'}]:[]),{k:'resp',l:'Responsible on site',t:'text',half:1},{k:'rph',l:'Phone',t:'text',half:1},{k:'tpl',l:'Form',t:'sel',o:()=>tplOpts('letter')}];
}
function formLetter(id,k,oid){
  if(!needJob())return;
  const e=id?by('letters',id):(()=>{const o=by('objects',oid),n=DB.letters.filter(x=>x.oid===oid).length+1,p=PRE[k]||{};
    const d={oid,kind:k,no:String(n),date:today(),addr:cu(o).rep?cu(o).rep+', '+cu(o).name:'',subject:p.subj||'',body:p.body||'',resp:DB.set.director||'',rph:co().phone||'',from:today(),till:o.end||addDays(today(),30),wids:DB.workers.filter(isAct).map(w=>w.id),tpl:''};
    if(k==='matimport'){d.mats=matNeeds(oid).filter(r=>r.left>0).map(r=>`${r.name} — ${fq(Math.ceil(r.left*100)/100)} ${r.unit}`).join('\n')}
    return d})();
  openForm({title:id?(e.kind==='access'?'Edit site-access request':e.kind==='matimport'?'Edit material delivery request':'Edit letter'):(k==='access'?'New site-access request':k==='matimport'?'New material delivery request':'New letter'),data:e,fields:letterFields(e.kind),
    onSave:v=>{
      if(e.kind==='access'&&!(v.wids||[]).length){toast(t('Choose the workers'));return}
      const rec=put('letters',Object.assign({},e,v,{id:e.id||uid()}));
      setTimeout(()=>{rec.tpl&&by('tpls',rec.tpl)?A.fillLetter({id:rec.id}):printLetterRec(rec)},0)},
    onDelete:id?()=>del('letters',id):null});
}
A.newLetter=d=>formLetter(null,d.k,d.oid); A.editLetter=d=>formLetter(d.id);
A.newAccess=()=>{if(needJob())formLetter(null,'access',curOid())};   /* the earlier button on the Safety papers page now uses the same form */
const printLetterRec=r=>openDoc('letter',{id:r.id});
A.printLetter=d=>printLetterRec(by('letters',d.id));
V2DOC.letter=p=>{
  const r=by('letters',p.id),v=letterVars(r),c=co(),o=by('objects',r.oid);
  if(r.kind==='access')return Object.assign(V2DOC.access({oid:r.oid,from:r.from,to:r.till,wids:r.wids,veh:r.veh,resp:r.resp,rph:r.rph,to_name:r.addr}),{});
  const mk=vv=>fillTokens(r.body,vv).split(/\n/).map(x=>`<p>${esc(x)}</p>`).join('');
  const body=mk(v);
  if(r.kind==='matimport'){
    const items=String(r.mats||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
    return {title:'Заявка на завоз материалов №'+(r.no||''),orient:'portrait',html:`<p class="r">${esc(r.addr||'')}</p><p class="r">от ${esc(c.name)}${c.phone?'<br>тел. '+esc(c.phone):''}</p>
<h2 class="c">ЗАЯВКА<br><small>на завоз материалов на объект</small></h2>
<p>${esc(c.name)} просит разрешить завоз на объект «${esc(o.name)}»${o.address?' ('+esc(o.address)+')':''} материалов для выполнения работ по договору № ${esc(o.cno||'___')} от ${o.cdate?fd(o.cdate):'__________'}:</p>
${listTable(['№','Наименование материала, количество'],items.map((x,i)=>[i+1,esc(x)]))}
<p>Дата и время ввоза: <b>${esc(r.arr||'__________')}</b>.<br>Транспорт: ${esc(r.veh||'__________')}.<br>Место разгрузки: ${esc(r.place||'__________')}.<br>Ответственный: ${esc(r.resp||c.dir)}${r.rph?', тел. '+esc(r.rph):''}.</p>
<p><br>${esc(c.name)}<br>Руководитель ___________________ / ${esc(c.dir)} /<br>${longDate(r.date)}&nbsp;&nbsp;&nbsp;М.П.</p>`};
  }
  const page=(bd)=>`
<p class="r">${esc(r.addr||'')}</p><p>${esc(c.name)}${c.inn?', ИНН '+esc(c.inn):''}${c.addr?'<br>'+esc(c.addr):''}${c.phone?'<br>тел. '+esc(c.phone):''}<br>Исх. № ${esc(r.no||'___')} от ${fd(r.date)}</p>
<h2 class="c">${r.kind==='free'?'ПИСЬМО':'ГАРАНТИЙНОЕ ПИСЬМО'}${r.subject?'<br><small>'+esc(r.subject)+'</small>':''}</h2>${bd}
<p><br>Руководитель<br>${esc(c.name)} ___________________ / ${esc(c.dir)} /<br>М.П.</p>`;
  if(r.kind==='crew'&&r.each){
    const ws=(r.wids||[]).filter(id=>by('workers',id));
    if(ws.length>1)return {title:'Гарантийные письма по работникам',orient:'portrait',nopdf:true,noxls:true,html:ws.map((id,i)=>`<div style="${i<ws.length-1?'page-break-after:always;break-after:page;':''}">${page(mk(letterVars(Object.assign({},r,{wids:[id]}))))}</div>`).join('')};
  }
  return {title:(PRE[r.kind]?PRE[r.kind].subj||'Письмо':'Письмо')+' №'+(r.no||''),orient:'portrait',html:page(body)};
};
/* ---------- fill the site's own .docx form ---------- */
A.fillLetter=async d=>{
  const r=by('letters',d.id),tp=r&&by('tpls',r.tpl); if(!tp){toast(t('Could not fill the form'));return}
  if(!/\.docx$/i.test(tp.fname||'')){A.openTpl({id:tp.id,oid:r.oid});return}
  toast(t('Preparing…'));
  try{const u=await getPhoto(tp.fid);const bytes=await fillDocx(await dataUrlBytes(u),letterVars(r));
    const res=await deliverFile(bytes,safeName((tp.name||'form')+'_'+fd(r.date||today()))+'.docx',DOCX_MIME);if(res==='downloaded')toast(t('Filled form saved to downloads'))}
  catch(e){console.error(e);toast(t('Could not fill the form')+': '+e.message)}
};
/* ---------- site forms library ---------- */
A.newTpl=async()=>{
  const [f]=await pickFiles('.docx,.pdf,image/*',false); if(!f)return;
  const isDocx=/\.docx$/i.test(f.name),isPdf=f.type==='application/pdf'||/\.pdf$/i.test(f.name),isImg=/^image\//.test(f.type);
  if(!(isDocx||isPdf||isImg)){toast(t('Unsupported file'));return}
  if(f.size>8*1024*1024){toast(t('File is too big'));return}
  openForm({title:'Upload a form',data:{name:f.name.replace(/\.[^.]+$/,''),kind:'access'},fields:[{k:'name',l:'Form name',t:'text',req:1},{k:'kind',l:'Used for',t:'sel',o:()=>[['access',t('Site-access request ')],['material',t('Material delivery request')],['letter',t('Letter / guarantee')],['other',t('Other')]]}],
    onSave:async v=>{try{const id=uid();let url,mime=f.type||'';
      if(isImg){url=await shrinkImage(f,1800,.82);mime='image/jpeg'}else{url=await readDataUrl(f);if(isDocx)mime=DOCX_MIME}
      await putPhoto(id,url);put('photos',{id,date:today(),mime,name:f.name,kind:'tpl'});put('tpls',{id:uid(),name:v.name,kind:v.kind,fid:id,mime,fname:f.name});toast(t('File saved'))}catch(e){console.error(e);toast(e.message)}}});
};
A.delTpl=d=>askConfirm(t('Delete form?'),()=>{const x=by('tpls',d.id);if(!x)return;dropFile(x.fid);del('tpls',x.id)});
A.exTpl=async d=>{const b=await exampleDocx(d.k);const kinds={letter:'letter',access:'access',material:'material'};await deliverFile(b,'example_form.docx',DOCX_MIME)};
A.tokHelp=()=>openForm({title:'Placeholders',data:{},fields:[],extra:`<div style="max-height:55vh;overflow:auto;font-size:.9em"><p class="mut">${t('Word (.docx) forms get filled in automatically: type {{object}}, {{date}}, {{workers}} etc. where the data should go. PDF and photo forms are kept for reference with your data next to them.')}</p><table class="dt">${TOKHELP.map(([k,l])=>`<tr><td><code>{{${k}}}</code></td><td>${esc(l)}</td></tr>`).join('')}</table></div>`,onSave:()=>{}});
A.openTpl=async d=>{
  const x=by('tpls',d.id); if(!x)return;
  try{
    const u=await getPhoto(x.fid);
    if(/^image\//.test(x.mime)){
      const r={oid:d.oid||curOid(),date:today(),wids:DB.workers.filter(isAct).map(w=>w.id),resp:DB.set.director||'',rph:co().phone||'',veh:'',arr:'',place:'',mats:'',no:'',addr:'',subject:'',body:'',from:today(),till:addDays(today(),30)},v=letterVars(r);
      const data=['company','inn','director','phone','object','address','customer','rep','cno','cdate','date','workers'].map(k=>`${(TOKHELP.find(z=>z[0]===k)||[0,k])[1]}: ${v[k]}`).join('\n');
      window._tplData=data;
      showDoc({title:x.name,orient:'portrait',nopdf:true,noxls:true,kind:'tpl',html:`<p><img src="${u}" style="max-width:100%"></p><h3>${t('Data to copy')}</h3><pre style="white-space:pre-wrap;font:inherit">${esc(data)}</pre><p class="noprint">${btn('copyTplData','⧉ '+t('Copy data'))}</p>`});
    }else{
      const b=await dataUrlBytes(u);await deliverFile(b,x.fname||x.name,x.mime||'application/octet-stream');
    }
  }catch(e){console.error(e);toast(e.message)}
};
A.copyTplData=async()=>{try{await navigator.clipboard.writeText(window._tplData||'');toast(t('Data copied'))}catch(e){prompt('',window._tplData||'')}};
