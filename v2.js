'use strict';
/* ================= v2.0: finish anyway, archive, worker card (photo + documents), extra printouts, backup / restore ================= */
Object.assign(L,{
'Finish anyway…':'Закончить всё равно…','Finish anyway':'Закончить всё равно','Reason for finishing with open items':'Причина завершения с невыполненными пунктами',
'Explain why the job is closed although the checklist is not complete (e.g. client refused to continue, work taken over by another contractor, client will pay later).':'Объясните, почему объект закрывается, хотя чек-лист не выполнен (например: заказчик отказался продолжать, работы передали другому подрядчику, заказчик доплатит позже).',
'Still open:':'Не выполнено:','Describe the reason (at least a few words)':'Опишите причину (хотя бы несколько слов)','Finished with open items':'Закончен с невыполненными пунктами','Reason':'Причина','Open items':'Невыполненные пункты',
'Archive':'Архив','Archived':'В архиве','Move to archive':'В архив','Restore from archive':'Вернуть из архива',
'Move this job to the archive? It will be hidden from lists, but nothing is deleted and you can restore it any time.':'Переместить объект в архив? Он пропадёт из списков, но ничего не удалится — вернуть можно в любой момент.',
'Move this worker to the archive? He will disappear from the daily log and lists, but all his history and papers stay.':'Переместить работника в архив? Он пропадёт из ежедневного учёта и списков, но вся история и документы сохранятся.',
'You still owe this worker':'Вы ещё должны этому работнику','Job moved to the archive':'Объект в архиве','Worker moved to the archive':'Работник в архиве','Restored from archive':'Возвращено из архива',
'Only finished, lost or not-started jobs can be archived':'В архив можно отправить только законченные, потерянные или не начатые объекты',
'Photo':'Фото','Change photo':'Сменить фото','Take / choose photo':'Сфотографировать / выбрать','Remove photo':'Убрать фото','Worker photo':'Фото работника',
'Documents':'Документы','Documents of this worker':'Документы работника','Add document':'Добавить документ','No documents yet':'Документов пока нет','Edit document':'Изменить документ','New document':'Новый документ',
'Document type':'Тип документа','Employment contract':'Трудовой договор','Hire order':'Приказ о приёме на работу','Fixed-term employment contract':'Срочный трудовой договор','Civil-law contract (services / work)':'Договор ГПХ (услуги / подряд)','One-off / temporary agreement':'Разовый / временный договор','Other document':'Иное',
'If “Other” — what is this document':'Если «Иное» — что это за документ','Fill this in for “Other”':'Заполните для типа «Иное»','Document №':'Номер документа','Valid from':'Действует с','Valid until':'Действует до','Leave empty if open-ended':'Оставьте пустым, если бессрочный',
'Scans / photos':'Сканы / фото','Add scan / photo':'Добавить скан / фото','files':'файл(ов)','No files attached':'Файлы не приложены','Add the signed paper as a photo or PDF':'Добавьте подписанный документ фото или PDF',
'Delete this document and its files?':'Удалить документ и его файлы?','Delete file':'Удалить файл','Open PDF':'Открыть PDF','File is too big (max 8 MB)':'Файл слишком большой (макс. 8 МБ)','Could not open the file':'Не удалось открыть файл','files added':'файлов добавлено',
'No employment contract on file':'Нет трудового договора в карточке','No agreement on file':'Нет договора в карточке','Expired':'Истёк','expires':'истекает','Close':'Закрыть','Print':'Печать',
'Print worker card':'Печать карточки','Worker card':'Карточка работника','Job report':'Отчёт по объекту','Crew list':'Список бригады','Archived crew':'Архив бригады','Equipment register':'Реестр имущества','Price list':'Прайс-лист','Print list':'Печать списка',
'Registers & reports':'Реестры и отчёты','Print a worker card':'Печать карточки работника','Print a job report':'Печать отчёта по объекту','Lists':'Списки','Pick a worker first':'Сначала выберите работника','Invoice':'Счёт','Handover act':'Акт приёма-передачи','No workers yet':'Работников пока нет',
'Backup & restore':'Резервная копия и восстановление','Back up now':'Сохранить копию сейчас','Restore from file':'Восстановить из файла','Restore from a backup file':'Восстановить из файла резервной копии',
'Last backup':'Последняя копия','never':'никогда','days ago':'дн. назад','today':'сегодня','In the backup':'В копию попадает','records':'записей','photos & scans':'фото и сканов',
'The backup is one file with ALL your data: jobs, crew, money, documents, photos and scans. Send it to yourself (Telegram “Saved messages”, Google Drive, email) — then a lost or broken phone costs you nothing.':'Копия — это один файл со ВСЕМИ вашими данными: объекты, бригада, деньги, документы, фото и сканы. Отправьте его себе (Telegram «Избранное», Google Диск, почта) — и потеря или поломка телефона ничего не стоит.',
'New phone: open the app, on the sign-in screen tap “Restore from a backup file”, pick the file, create a login and password — everything comes back.':'Новый телефон: откройте приложение, на экране входа нажмите «Восстановить из файла резервной копии», выберите файл, придумайте логин и пароль — всё вернётся.',
'Protect the file with a password (recommended)':'Защитить файл паролем (рекомендуется)','The file contains passports and other personal data. Write the password down — without it the file cannot be opened.':'В файле паспорта и другие личные данные. Запишите пароль — без него файл не открыть.','Repeat password':'Повторите пароль','Leave both empty for an unprotected file.':'Оставьте оба поля пустыми, чтобы сохранить файл без пароля.',
'Backup saved':'Копия сохранена','Backup ready — share it or save it':'Копия готова','Preparing backup…':'Готовлю копию…','Password of the backup file':'Пароль файла копии','Wrong backup password.':'Неверный пароль копии.','Open':'Открыть','Backup password (only if the file is protected)':'Пароль копии (только если файл защищён)',
'Choose the backup file':'Выберите файл копии','Restore':'Восстановить','Restored':'Восстановлено','Your name':'Ваше имя','Login':'Логин','Password':'Пароль',
'Back up your data':'Сделайте резервную копию','You have never saved a backup.':'Вы ещё ни разу не сохраняли копию.','Your last backup is':'Последней копии','days old.':'дней.','Later':'Позже',
'Open items printed in the report':'Незавершённое попадает в отчёт','Estimate':'Смета','Acts':'Акты','Crew':'Бригада'
});
const ru=k=>L[k]||k;
const fdr=s=>s?fd(s):'';
const daysAgo=s=>Math.floor((Date.now()-new Date(s).getTime())/864e5);

/* ================= finish anyway ================= */
const forcedBlock=o=>o.forced?`<div class="warnbox"><b>⚠ ${t('Finished with open items')}</b><ul>${(o.forced.missing||[]).map(m=>`<li>${esc(t(m.l))}${m.d?' — '+esc(m.d):''}</li>`).join('')}</ul><p><b>${t('Reason')}:</b> ${esc(o.forced.reason)}</p></div>`:'';
A.finishAnyway=d=>{
  const o=by('objects',d.id), miss=closeCheck(o).filter(x=>!x.ok);
  openForm({title:'Finish anyway',data:{},saveLabel:'Finish job',
    fields:[{k:'reason',l:'Reason for finishing with open items',t:'area',rows:4,req:1,hint:'Explain why the job is closed although the checklist is not complete (e.g. client refused to continue, work taken over by another contractor, client will pay later).'}],
    extra:`<div class="warnbox"><b>${t('Still open:')}</b><ul>${miss.map(x=>`<li>${esc(t(x.l))}${x.d?' — '+esc(x.d):''}</li>`).join('')}</ul></div>`,
    onSave:v=>{
      if((v.reason||'').trim().length<5){toast(t('Describe the reason (at least a few words)'));return false}
      put('objects',Object.assign({},o,{status:'done',finished:today(),forced:{date:today(),reason:v.reason.trim(),missing:miss.map(x=>({l:x.l,d:x.d||''}))}}));
      toast(t('Job finished'));
    }});
};

/* ================= archive: jobs ================= */
const archOk=o=>['done','lost','quote'].includes(o.status);
const archBtn=o=>o.archived?btn('unarchObj','↩ '+t('Restore from archive'),`data-id="${o.id}"`,'sm'):(archOk(o)?btn('archObj','🗄 '+t('Move to archive'),`data-id="${o.id}"`,'sm'):'');
A.archObj=d=>{const o=by('objects',d.id);if(!archOk(o)){toast(t('Only finished, lost or not-started jobs can be archived'));return}
  askConfirm(t('Move this job to the archive? It will be hidden from lists, but nothing is deleted and you can restore it any time.'),()=>{put('objects',Object.assign({},o,{archived:true,archivedAt:today()}));toast(t('Job moved to the archive'));go('objects')})};
A.unarchObj=d=>{const o=by('objects',d.id);put('objects',Object.assign({},o,{archived:false}));toast(t('Restored from archive'));render(true)};

/* ================= archive: workers ================= */
A.archWorker=d=>{const w=by('workers',d.id),bal=wStats(w.id).balance;
  askConfirm((bal>0.5?t('You still owe this worker')+' '+fm(bal)+'. ':'')+t('Move this worker to the archive? He will disappear from the daily log and lists, but all his history and papers stay.'),()=>{put('workers',Object.assign({},w,{archived:true,archivedAt:today()}));toast(t('Worker moved to the archive'));go('people')})};
A.unarchWorker=d=>{const w=by('workers',d.id);put('workers',Object.assign({},w,{archived:false}));toast(t('Restored from archive'));render(true)};

/* ================= worker card: photo ================= */
const initials=w=>(w.name||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const avatar=(w,big)=>`<span class="av${big?' big':''}">${w.photoId?`<img alt="" data-late="loadPh" data-id="${w.photoId}">`:esc(initials(w))}</span>`;
const wHead=w=>`<div class="whead"><button class="avbtn" data-a="wPhoto" data-id="${w.id}" aria-label="${t('Worker photo')}">${avatar(w,1)}<small>${w.photoId?t('Change photo'):'📷 '+t('Take / choose photo')}</small></button>
<div class="wmeta">${w.archived?`<p>${btn('unarchWorker','↩ '+t('Restore from archive'),`data-id="${w.id}"`,'sm')}</p>`:`<p>${btn('archWorker','🗄 '+t('Move to archive'),`data-id="${w.id}"`,'sm')}</p>`}<p>${btn('wCardPrint','🖨 '+t('Print worker card'),`data-id="${w.id}"`,'sm')}</p></div></div>`;
async function pickFiles(accept,multi){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=!!multi;i.onchange=()=>res([...i.files]);i.oncancel=()=>res([]);i.click()})}
const readDataUrl=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(f)});
async function storeFile(f,meta){   // image → shrunk jpeg, pdf → as is; returns file record
  let url,mime=f.type||'';
  if(/^image\//.test(mime)||/\.(jpe?g|png|webp|heic)$/i.test(f.name)){url=await shrinkImage(f,meta.max||1800,.8);mime='image/jpeg'}
  else if(mime==='application/pdf'||/\.pdf$/i.test(f.name)){if(f.size>8*1024*1024)throw new Error('big');url=await readDataUrl(f);mime='application/pdf'}
  else throw new Error('type');
  const id=uid();await putPhoto(id,url);put('photos',Object.assign({id,date:today(),mime,name:f.name||'',wid:meta.wid},meta.extra||{}));return {id,name:f.name||'',mime};
}
function dropFile(id){delPhoto(id);del('photos',id)}
A.wPhoto=async d=>{
  const w=by('workers',d.id),u=w.photoId?await getPhoto(w.photoId):null;MODAL={};
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet photo"><h3>${t('Worker photo')}</h3>${u?`<img src="${u}" alt="">`:''}<div class="mbtn">${u?`<button class="btn danger" id="phdel">${t('Remove photo')}</button>`:''}<span class="sp"></span><button class="btn" data-a="mclose">${t('Close')}</button><button class="btn pri" id="phnew">📷 ${t('Take / choose photo')}</button></div></div>`;
  document.body.classList.add('modal');
  $('#phnew').onclick=async()=>{const fs=await pickFiles('image/*',false);if(!fs.length)return;try{const url=await shrinkImage(fs[0],900,.82),id=uid();await putPhoto(id,url);put('photos',{id,wid:w.id,kind:'wphoto',date:today(),mime:'image/jpeg'});if(w.photoId)dropFile(w.photoId);put('workers',Object.assign({},by('workers',w.id),{photoId:id}));closeModal();render(true)}catch(e){console.error(e);toast(t('Could not open the file'))}};
  if(u)$('#phdel').onclick=()=>{dropFile(w.photoId);put('workers',Object.assign({},by('workers',w.id),{photoId:''}));closeModal();render(true)};
};

/* ================= worker card: documents ================= */
const WDOC_T=[['emp','Employment contract'],['order','Hire order'],['fixed','Fixed-term employment contract'],['gph','Civil-law contract (services / work)'],['once','One-off / temporary agreement'],['other','Other document']];
const wdTitle=dc=>dc.type==='other'?(dc.title||t('Other document')):t((WDOC_T.find(x=>x[0]===dc.type)||WDOC_T[5])[1]);
const wdTitleRu=dc=>dc.type==='other'?(dc.title||ru('Other document')):ru((WDOC_T.find(x=>x[0]===dc.type)||WDOC_T[5])[1]);
function wDocWarn(w){   // short reason string or ''
  const ds=w.docs||[]; if(w.emp==='official'&&!ds.some(d=>d.type==='emp'))return 'No employment contract on file';
  if(w.emp==='unofficial'&&!ds.length)return 'No agreement on file';
  const bad=ds.find(d=>d.to&&d.to<=addDays(today(),30)); return bad?(bad.to<today()?'Expired':'expires'):'';
}
function wDocsCard(w){
  const ds=(w.docs||[]).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')), warn=wDocWarn(w);
  const rows=ds.map(d=>{const exp=d.to&&d.to<=addDays(today(),30);return `<div class="row" data-a="wDocOpen" data-wid="${w.id}" data-id="${d.id}"><div class="rl"><b>${esc(wdTitle(d))}</b><small>${d.no?'№ '+esc(d.no):''}${d.date?' · '+fd(d.date):''}${d.from||d.to?' · '+(d.from?fd(d.from):'…')+' → '+(d.to?fd(d.to):'∞'):''}</small></div><div class="rr">${exp?`<span class="neg">⚠ ${d.to<today()?t('Expired'):t('expires')}</span>`:''}<small>📎 ${(d.files||[]).length}</small></div></div>`}).join('');
  return card('Documents of this worker',(warn&&warn.length>8&&!['Expired','expires'].includes(warn)?`<p class="neg">⚠ ${t(warn)}</p>`:'')+(rows||`<p class="mut">${t('No documents yet')}</p>`)+`<div class="quick">${btn('wDocNew','+ '+t('Add document'),`data-wid="${w.id}"`,'pri')}</div>`);
}
function formWDoc(wid,id){
  const w=by('workers',wid), ex=id?(w.docs||[]).find(d=>d.id===id):null;
  const order=w.emp==='official'?['emp','order','other','fixed','gph','once']:['once','gph','fixed','other','emp','order'];
  const d=ex?Object.assign({},ex,{otherTitle:ex.type==='other'?ex.title:''}):{type:order[0],date:today(),from:today()};
  openForm({title:ex?'Edit document':'New document',data:d,saveLabel:ex?'Save':'Save',
    fields:[{k:'type',l:'Document type',t:'sel',o:()=>order.map(k=>[k,t(WDOC_T.find(x=>x[0]===k)[1])])},{k:'otherTitle',l:'If “Other” — what is this document',t:'text',hint:'Fill this in for “Other”'},{k:'no',l:'Document №',t:'text',half:1},{k:'date',l:'Date',t:'date',half:1},{k:'from',l:'Valid from',t:'date',half:1},{k:'to',l:'Valid until',t:'date',half:1,hint:'Leave empty if open-ended'},{k:'note',l:'Notes',t:'area',rows:2}],
    onDelete:ex?()=>{A.wDocDel({wid,id,noask:1})}:null,
    onSave:v=>{
      if(v.type==='other'&&!(v.otherTitle||'').trim()){toast(t('Fill this in for “Other”'));return false}
      const rec=Object.assign({},ex||{id:uid(),files:[]},{type:v.type,title:v.type==='other'?v.otherTitle.trim():'',no:v.no,date:v.date,from:v.from,to:v.to,note:v.note});
      const ds=ex?(w.docs||[]).map(x=>x.id===rec.id?rec:x):[...(w.docs||[]),rec];
      put('workers',Object.assign({},by('workers',wid),{docs:ds}));
      if(!ex) setTimeout(()=>A.wDocOpen({wid,id:rec.id}),60);
    }});
}
A.wDocNew=d=>formWDoc(d.wid);
A.wDocEdit=d=>formWDoc(d.wid,d.id);
A.wDocDel=d=>{const go2=()=>{const w=by('workers',d.wid),dc=(w.docs||[]).find(x=>x.id===d.id);if(!dc)return;(dc.files||[]).forEach(f=>dropFile(f.id));put('workers',Object.assign({},w,{docs:(w.docs||[]).filter(x=>x.id!==d.id)}));closeModal();render(true)};
  if(d.noask){closeModal();go2();return} askConfirm(t('Delete this document and its files?'),go2)};
A.wDocOpen=async d=>{
  const w=by('workers',d.wid),dc=(w.docs||[]).find(x=>x.id===d.id); if(!dc)return; MODAL={};
  const rows=[['Document type',esc(wdTitle(dc))],['Document №',esc(dc.no||'')],['Date',dc.date?fd(dc.date):''],['Valid from',dc.from?fd(dc.from):''],['Valid until',dc.to?fd(dc.to):''],['Notes',esc(dc.note||'')]];
  const files=(dc.files||[]).map(f=>f.mime==='application/pdf'?`<button class="fthumb pdf" data-a="wFile" data-wid="${w.id}" data-did="${dc.id}" data-id="${f.id}">📄<small>${esc(f.name||'PDF')}</small></button>`:`<button class="fthumb" data-a="wFile" data-wid="${w.id}" data-did="${dc.id}" data-id="${f.id}"><img alt="" data-fid="${f.id}"></button>`).join('');
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet"><h3>${esc(wdTitle(dc))}</h3><p class="mut">${esc(w.name)}</p>${kvs(rows)}<div class="sub">${t('Scans / photos')}</div><div class="fgrid">${files||`<p class="mut">${t('No files attached')}. ${t('Add the signed paper as a photo or PDF')}.</p>`}</div>
<div class="quick wrap">${btn('wDocAdd','＋ '+t('Add scan / photo'),`data-wid="${w.id}" data-id="${dc.id}"`,'pri')}${btn('wDocPrint','🖨 '+t('Print'),`data-wid="${w.id}" data-id="${dc.id}"`)}${btn('wDocEdit','✎',`data-wid="${w.id}" data-id="${dc.id}"`)}</div><div class="mbtn"><button class="btn danger" data-a="wDocDel" data-wid="${w.id}" data-id="${dc.id}">${t('Delete')}</button><span class="sp"></span><button class="btn" data-a="mclose">${t('Close')}</button></div></div>`;
  document.body.classList.add('modal');
  $$('#modal img[data-fid]').forEach(async im=>{try{const u=await getPhoto(im.dataset.fid);if(u)im.src=u}catch(e){}});
};
A.wDocAdd=async d=>{
  const fs=await pickFiles('image/*,application/pdf',true); if(!fs.length)return; toast(t('Preparing…'));
  let n=0; const rec=[];
  for(const f of fs){try{rec.push(await storeFile(f,{wid:d.wid,extra:{kind:'wdoc',did:d.id}}));n++}catch(e){toast(t(e.message==='big'?'File is too big (max 8 MB)':'Could not open the file'))}}
  const w=by('workers',d.wid);put('workers',Object.assign({},w,{docs:(w.docs||[]).map(x=>x.id===d.id?Object.assign({},x,{files:[...(x.files||[]),...rec]}):x)}));
  if(n)toast(n+' '+t('files added')); A.wDocOpen({wid:d.wid,id:d.id}); render(true);
};
A.wFile=async d=>{
  const u=await getPhoto(d.id); const w=by('workers',d.wid),dc=(w.docs||[]).find(x=>x.id===d.did),f=(dc.files||[]).find(x=>x.id===d.id);
  if(f.mime==='application/pdf'){openPdf(u,f.name);return}
  MODAL={};$('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet photo"><img src="${u||''}" alt=""><div class="mbtn"><button class="btn danger" id="fdel">${t('Delete file')}</button><span class="sp"></span><button class="btn pri" id="fback">${t('Close')}</button></div></div>`;document.body.classList.add('modal');
  $('#fback').onclick=()=>A.wDocOpen({wid:d.wid,id:d.did});
  $('#fdel').onclick=()=>{dropFile(d.id);put('workers',Object.assign({},by('workers',d.wid),{docs:(by('workers',d.wid).docs||[]).map(x=>x.id===d.did?Object.assign({},x,{files:(x.files||[]).filter(y=>y.id!==d.id)}):x)}));A.wDocOpen({wid:d.wid,id:d.did});render(true)};
};
function openPdf(dataUrl,name){
  try{const b=atob(dataUrl.split(',')[1]),u8=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u8[i]=b.charCodeAt(i);const url=URL.createObjectURL(new Blob([u8],{type:'application/pdf'}));
    const w=window.open(url,'_blank'); if(!w){const a=document.createElement('a');a.href=url;a.download=name||'document.pdf';document.body.appendChild(a);a.click();a.remove()} setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){toast(t('Could not open the file'))}
}
A.wDocPrint=async d=>{
  const w=by('workers',d.wid),dc=(w.docs||[]).find(x=>x.id===d.id); closeModal();
  const imgs=[],pdfs=[]; for(const f of dc.files||[]){const u=await getPhoto(f.id); if(!u)continue; if(f.mime==='application/pdf')pdfs.push(f.name||'PDF'); else imgs.push(u)}
  const html=`<h2 class="c">${esc(wdTitleRu(dc)).toUpperCase()}</h2><p class="c">${esc(w.name)}${w.role?' · '+esc(w.role):''}</p>`+hdr([['Номер',esc(dc.no||'—')],['Дата',dc.date?longDate(dc.date):'—'],['Действует',(dc.from?'с '+fd(dc.from):'')+(dc.to?' по '+fd(dc.to):'')||'—'],['Примечание',esc(dc.note||'—')]])
   +(pdfs.length?`<p>PDF-файлы (откройте и распечатайте из просмотра файла): ${pdfs.map(esc).join(', ')}</p>`:'')
   +imgs.map((u,i)=>`<div class="scan pb"><img src="${u}" alt=""></div>`).join('');
  showDoc({title:wdTitleRu(dc)+' — '+w.name,orient:'portrait',kind:'wdoc',noxls:1,nopdf:1,html});
};

/* ================= printable documents (always Russian) ================= */
const V2DOC={};
const EMPRU={official:'Официально (в ИП)',unofficial:'Неофициально'};
const PTRU={hour:'почасовая',day:'посменная (за день)',piece:'сдельная'};
function listTable(heads,rows,widths){return `<table class="dt"><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' class="c"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
V2DOC.jobrep=p=>{
  const o=by('objects',p.oid),f=objFin(o.id),c=by('clients',o.cid),ws=worksOf(o.id),as=actsOf(o.id),ch=closeCheck(o);
  const crew=[...new Set([...assignedTo(o.id).map(w=>w.id),...DB.time.filter(e=>e.oid===o.id).map(e=>e.wid)])].map(id=>by('workers',id)).filter(Boolean);
  const wr=ws.map((w,i)=>{const dn=doneQty(w.id);return [i+1,esc(w.name),esc(w.unit||''),fq(w.qty),fq(dn),f2(w.qty*w.price)]});
  return {title:'Отчёт по объекту — '+o.name,orient:'portrait',kind:'jobrep',html:`<h2 class="c">ОТЧЁТ ПО ОБЪЕКТУ</h2><p class="c"><b>«${esc(o.name)}»</b></p>`
  +hdr([['Заказчик',esc(c?c.name:'—')],['Адрес',esc(o.address||'—')],['Договор',(o.cno?'№ '+esc(o.cno):'—')+(o.cdate?' от '+fd(o.cdate):'')],['Сроки (план)',(o.start?fd(o.start):'—')+' → '+(o.end?fd(o.end):'—')],['Факт',(o.started?fd(o.started):'—')+' → '+(o.finished?fd(o.finished):'—')],['Статус',esc(({quote:'Не начат',active:'В работе',paused:'Приостановлен',done:'Закончен',lost:'Потерян'})[o.status]||o.status)+(o.archived?' (в архиве)':'')]])
  +(o.forced?`<p><b>Закончен с невыполненными пунктами.</b><br>Причина: ${esc(o.forced.reason)}<br>Не выполнено: ${(o.forced.missing||[]).map(m=>esc(ru(m.l))+(m.d?' ('+esc(m.d)+')':'')).join('; ')}</p>`:'')
  +`<h3>Финансы</h3>`+hdr([['Цена договора',f2(f.contract)+' ₽'],['Выставлено актами',f2(f.billed)+' ₽'],['Получено от заказчика',f2(f.received)+' ₽'],[f.owed<0?'Предоплата сверх выставленного':'Заказчик должен',f2(Math.abs(f.owed))+' ₽'],['Материалы и расходы',f2(f.spent)+' ₽'],['Оплата труда',f2(f.labor)+' ₽'],['Прибыль',f2(f.profit)+' ₽'+(f.margin!=null?' ('+Math.round(f.margin*100)+'%)':'')]])
  +`<h3>Работы по смете</h3>`+(wr.length?listTable(['№','Работа','Ед.','План','Выполнено','Сумма, ₽'],wr):'<p>Смета пуста.</p>')
  +`<h3>Акты</h3>`+(as.length?listTable(['№','Дата','Сумма, ₽','Статус'],as.map(a=>[a.no,fd(a.date),f2(actTotal(a)),a.status==='signed'?'подписан':a.status==='draft'?'черновик':'выставлен'])):'<p>Актов нет.</p>')
  +`<h3>Бригада</h3>`+(crew.length?listTable(['№','ФИО','Должность','Дней','Заработано, ₽','Долг, ₽'],crew.map((w,i)=>{const es=DB.time.filter(e=>e.wid===w.id&&e.oid===o.id),jb=workerJobBal(w,o.id);return [i+1,esc(w.name),esc(w.role||''),new Set(es.map(e=>e.date)).size,f2(jb.earned),f2(Math.max(0,jb.bal))]})):'<p>Никто не назначен.</p>')
  +`<h3>Чек-лист закрытия</h3>`+listTable(['','Пункт','Состояние'],ch.map(x=>[x.ok?'✓':'✗',esc(ru(x.l)),x.ok?'выполнено':esc(x.d||'не выполнено')]))
  +`<p><br>Дата отчёта: ${longDate(today())}</p>`};
};
async function workerCardDoc(w){
  const photo=w.photoId?await getPhoto(w.photoId):null, c=w.citizen||'RU', secret=false;
  const pf=personalFields(c).filter(x=>x.k!=='citizen'&&x.k!=='note');
  const prow=[['Гражданство',cLabelRu(c)]].concat(pf.map(x=>{let v=w[x.k];if(!v)return [ru(x.l),'—'];if(x.t==='date')v=fd(v);return [ru(x.l),esc(v)]}));
  const terms=(w.terms||[]).map(tm=>{const o=by('objects',tm.oid);return [esc(o?o.name:'—'),esc(({month:'оклад в месяц',lump:'за весь объект',hour:'за час',day:'за день',piece:'за штуку',m2:'за м²'})[tm.type]||tm.type),f2(tm.rate),(tm.from?fd(tm.from):'')+(tm.to?' — '+fd(tm.to):'')]});
  const lb=lastBriefing(w.id), ds=(w.docs||[]).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const html=`<h2 class="c">КАРТОЧКА РАБОТНИКА</h2><table class="dkv"><tr><td style="width:62%;vertical-align:top"><table class="dkv">${[['ФИО','<b>'+esc(w.name)+'</b>'],['Должность / профессия',esc(w.role||'—')],['Телефон',esc(w.phone||'—')],['Оформление',esc(EMPRU[w.emp]||'не указано')],['Договор / приказ №',esc(w.empDoc||'—')+(w.empDate?' от '+fd(w.empDate):'')],['Приступил к работе',w.hired?fd(w.hired):'—'],['Оплата',esc(PTRU[w.payType]||'')+', '+f2(w.rate||0)+' ₽'],['Медосмотр до',w.med?fd(w.med):'—'],['Последний инструктаж',lb?fd(lb):'—'],['Подчиняется',esc(w.chief&&by('workers',w.chief)?by('workers',w.chief).name:'—')],['Статус',w.archived?'в архиве':w.active===false?'не работает':'работает']].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></td><td style="text-align:center;vertical-align:top">${photo?`<img src="${photo}" alt="" style="width:38mm;height:50mm;object-fit:cover;border:1px solid #444">`:'<div style="width:38mm;height:50mm;border:1px dashed #888;margin:auto"></div>'}</td></tr></table>`
   +`<h3>Личные данные</h3>`+hdr(prow)
   +(terms.length?`<h3>Условия оплаты по объектам</h3>`+listTable(['Объект','Вид','Ставка, ₽','Период'],terms):'')
   +`<h3>Документы, на основании которых работает</h3>`+(ds.length?listTable(['№','Документ','Номер','Дата','Срок действия','Файлов'],ds.map((d,i)=>[i+1,esc(wdTitleRu(d)),esc(d.no||'—'),d.date?fd(d.date):'—',(d.from?'с '+fd(d.from):'')+(d.to?' по '+fd(d.to):'')||'—',(d.files||[]).length])):'<p>Документы не внесены.</p>')
   +(w.note?`<p><b>Примечание:</b> ${esc(w.note)}</p>`:'')+`<p><br>Дата печати: ${longDate(today())}</p>`;
  return {title:'Карточка работника — '+w.name,orient:'portrait',kind:'wcard',noxls:1,nopdf:1,html};
}
const cLabelRu=c=>ru((COUNTRIES.find(x=>x[0]===c)||COUNTRIES[0])[1]);
A.wCardPrint=async d=>{if(!d.id){toast(t('Pick a worker first'));return}const w=by('workers',d.id);toast(t('Preparing…'));try{showDoc(await workerCardDoc(w))}catch(e){console.error(e);toast('⚠ '+e.message)}};
V2DOC.crewlist=p=>{
  const arch=p.mode==='archive', ws=DB.workers.filter(w=>arch?w.archived:!w.archived).sort((a,b)=>a.name.localeCompare(b.name,'ru'));
  return {title:arch?'Список бригады (архив)':'Список бригады',orient:'landscape',kind:'crewlist',html:`<h2 class="c">${arch?'АРХИВ БРИГАДЫ':'СПИСОК БРИГАДЫ'}</h2><p class="c">${esc(co().name)} · на ${fd(today())}</p>`
   +listTable(['№','ФИО','Должность','Оформление','Телефон','Оплата','Договор / документы','Медосмотр до'],ws.map((w,i)=>[i+1,esc(w.name),esc(w.role||''),esc(EMPRU[w.emp]||'—'),esc(w.phone||''),f2(w.rate||0)+' ₽ '+({hour:'/час',day:'/день',piece:'/шт'}[w.payType]||''),(w.docs||[]).length?(w.docs||[]).map(d=>esc(wdTitleRu(d))+(d.no?' № '+esc(d.no):'')).join('; '):'—',w.med?fd(w.med):'—']))};
};
V2DOC.invlist=p=>{
  const its=DB.inventory.filter(i=>!isCons(i)&&i.st!=='gone').sort((a,b)=>(a.name||'').localeCompare(b.name||'','ru')), ST={ok:'исправно',repair:'ремонт',broken:'сломано',lost:'потеряно'};
  const tot=sum(its,i=>+i.price||0);
  return {title:'Реестр имущества',orient:'landscape',kind:'invlist',html:`<h2 class="c">РЕЕСТР ИМУЩЕСТВА</h2><p class="c">${esc(co().name)} · на ${fd(today())}</p>`
   +listTable(['№','Название','Серийный / инв. №','Кол-во','Куплено','Стоимость, ₽','Состояние','У кого / где'],its.map((i,k)=>{const w=i.wid&&by('workers',i.wid),o=i.oid&&by('objects',i.oid);return [k+1,esc(i.name),esc(i.sn||'—'),fq(i.qty||1),i.date?fd(i.date):'—',i.price?f2(i.price):'—',ST[i.st||'ok']||'',esc(w?w.name:(o?o.name:'склад'))]}))+`<p><b>Итого:</b> ${f2(tot)} ₽</p>`};
};
V2DOC.pricelist=p=>{
  const ps=DB.price.slice().sort((a,b)=>a.name.localeCompare(b.name,'ru'));
  return {title:'Прайс-лист',orient:'portrait',kind:'pricelist',html:`<h2 class="c">ПРАЙС-ЛИСТ НА РАБОТЫ</h2><p class="c">${esc(co().name)} · на ${fd(today())}</p>`+listTable(['№','Наименование работ','Ед.','Цена, ₽'],ps.map((x,i)=>[i+1,esc(x.name),esc(x.unit||''),f2(x.price)]))};
};

/* hub: one place to print everything */
const _docs=PAGES.docs;
PAGES.docs=()=>{
  let h=_docs();
  const wopts=DB.workers.map(w=>`<option value="${w.id}">${esc(w.name)}${w.archived?' 🗄':''}</option>`).join(''), oopts=DB.objects.map(o=>`<option value="${o.id}">${esc(o.name)}${o.archived?' 🗄':''}</option>`).join('');
  const inv=DB.invoices.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,60).map(i=>`<option value="${i.id}">№${esc(i.no)} · ${fd(i.date)} · ${esc(oName(i.oid))}</option>`).join('');
  const extra=card('Registers & reports',`
${DB.objects.length?`<select name="oid2">${oopts}</select><div class="quick wrap">${btn('hub2','📊 '+t('Job report'),'data-k="jobrep" data-need="oid2"','pri')}</div>`:''}
${DB.workers.length?`<select name="wid2">${wopts}</select><div class="quick wrap">${btn('hub2','🪪 '+t('Worker card'),'data-k="wcard" data-need="wid2"','pri')}${btn('hub2','🧾 '+t('Handover act'),'data-k="handover" data-need="wid2"')}</div>`:''}
${DB.invoices.length?`<select name="iid2">${inv}</select><div class="quick wrap">${btn('hub2','🧾 '+t('Invoice'),'data-k="invoice" data-need="iid2"')}</div>`:''}
<div class="sub">${t('Lists')}</div><div class="quick wrap">${btn('doc','👷 '+t('Crew list'),'data-k="crewlist" data-mode="active"')}${btn('doc','🗄 '+t('Archived crew'),'data-k="crewlist" data-mode="archive"')}${btn('doc','🧰 '+t('Equipment register'),'data-k="invlist"')}${btn('doc','☰ '+t('Price list'),'data-k="pricelist"')}</div>`);
  return h.replace(/<\/div>\s*$/,extra+'</div>');
};
A.hub2=(d,el)=>{const c=el.closest('.card'),v=n=>{const x=c.querySelector(`[name="${n}"]`);return x?x.value:''},val=v(d.need);
  if(!val){toast(t('Choose an item first'));return}
  if(d.k==='wcard')return A.wCardPrint({id:val});
  if(d.k==='handover'){if(!heldBy(val).length){toast(t('Nothing is issued to this worker'));return}return openDoc('handover',{wid:val,mode:'issue'})}
  if(d.k==='invoice')return openDoc('invoice',{iid:val});
  openDoc(d.k,{oid:val})};
/* print buttons on list pages */
const _people=PAGES.people;
PAGES.people=()=>{let h=_people();return h.replace('<div class="tabs">',`<div class="quick wrap">${btn('doc','🖨 '+t('Crew list'),'data-k="crewlist" data-mode="'+(R.q.e==='archive'?'archive':'active')+'"','sm')}</div><div class="tabs">`)};
function wipeWorkerFiles(id){DB.photos.filter(p=>p.wid===id).forEach(p=>dropFile(p.id))}

/* ================= backup / restore ================= */
const BK_KEY=()=>'st_bk_'+(acct&&acct.id), SNOOZE=()=>'st_bks_'+(acct&&acct.id);
const lastBackup=()=>{try{return localStorage.getItem(BK_KEY())||''}catch(e){return ''}};
async function buildBackup(pw){
  const out={app:'stroyka',v:2,exported:new Date().toISOString(),owner:acct.name,db:DB,photos:{}};
  for(const p of DB.photos){const d=await getPhoto(p.id);if(d)out.photos[p.id]=d}
  let text=JSON.stringify(out);
  if(pw){const salt=crypto.getRandomValues(new Uint8Array(16)),key=await deriveKey(pw,salt);text=JSON.stringify({app:'stroyka-enc',v:1,salt:b2s(salt),data:await encStr(key,text)})}
  return new TextEncoder().encode(text);
}
async function readBackup(text,pw){
  let j; try{j=JSON.parse(text)}catch(e){throw new Error('format')}
  if(j&&j.app==='stroyka-enc'){ if(!pw) throw new Error('needpw'); try{j=JSON.parse(await decStr(await deriveKey(pw,s2b(j.salt)),j.data))}catch(e){throw new Error('badbk')} }
  if(!j||j.app!=='stroyka'||!j.db) throw new Error('format');
  return j;
}
A.backupNow=()=>openForm({title:'Back up now',saveLabel:'Back up now',data:{},
  fields:[{k:'pw',l:'Protect the file with a password (recommended)',t:'pass',hint:'The file contains passports and other personal data. Write the password down — without it the file cannot be opened.'},{k:'pw2',l:'Repeat password',t:'pass',hint:'Leave both empty for an unprotected file.'}],
  onSave:v=>{
    if(v.pw!==v.pw2){toast(t('Passwords do not match.'));return false}
    if(v.pw&&v.pw.length<4){toast(t('Password must be at least 6 characters, login required.'));return false}
    (async()=>{toast(t('Preparing backup…'));try{await persistNow();const bytes=await buildBackup(v.pw||''),name=`foreman-backup-${today()}${v.pw?'-protected':''}.json`,r=await deliverFile(bytes,name,'application/json');
      if(r!=='cancel'){try{localStorage.setItem(BK_KEY(),new Date().toISOString())}catch(e){}toast(t('Backup saved'));render(true)}}catch(e){console.error(e);toast('⚠ '+e.message)}})();
  }});
A.exportData=()=>A.backupNow();
async function importFlow(file,after){
  const text=await file.text(); let pw='';
  const run=async()=>{try{const j=await readBackup(text,pw);const n=mergeDB(j.db);for(const id in (j.photos||{}))await putPhoto(id,j.photos[id]);await persistNow();toast(n+' '+t('records merged'));render(true);after&&after()}catch(e){toast(t(e.message==='badbk'||e.message==='needpw'?'Wrong backup password.':'This file is not a Foreman backup'))}};
  let enc=false; try{enc=JSON.parse(text).app==='stroyka-enc'}catch(e){}
  if(!enc) return run();
  openForm({title:'Restore from file',saveLabel:'Restore',data:{},fields:[{k:'pw',l:'Password of the backup file',t:'pass'}],onSave:v=>{pw=v.pw;setTimeout(run,0)}});
}
A.importData=async()=>{const fs=await pickFiles('.json,application/json',false);if(fs.length)importFlow(fs[0])};
function backupCard(){
  const lb=lastBackup(), n=COLS.reduce((a,c)=>a+DB[c].length,0), ph=DB.photos.length, ago=lb?daysAgo(lb):null;
  return card('Backup & restore',`<p class="mut">${t('The backup is one file with ALL your data: jobs, crew, money, documents, photos and scans. Send it to yourself (Telegram “Saved messages”, Google Drive, email) — then a lost or broken phone costs you nothing.')}</p>
<div class="tiles t3"><div class="tile ${ago==null||ago>7?'warnb':''}"><small>${t('Last backup')}</small><b>${lb?(ago===0?t('today'):ago+' '+t('days ago')):t('never')}</b></div><div class="tile"><small>${t('records')}</small><b>${n}</b></div><div class="tile"><small>${t('photos & scans')}</small><b>${ph}</b></div></div>
<div class="quick wrap">${btn('backupNow','⬇ '+t('Back up now'),'','pri')}${btn('importData','⬆ '+t('Restore from file'))}${btn('bkCheck','✔ '+t('Check a backup file'),'','sm')}</div>
<p class="mut">${t('New phone: open the app, on the sign-in screen tap “Restore from a backup file”, pick the file, create a login and password — everything comes back.')}</p>`);
}
const _home2=PAGES.home;
PAGES.home=()=>{
  let h=_home2(); if(!(DB.workers.length||DB.objects.length||DB.clients.length))return h;
  const lb=lastBackup(), ago=lb?daysAgo(lb):null; let snooze=0; try{snooze=+localStorage.getItem(SNOOZE())||0}catch(e){}
  if((ago!=null&&ago<=7)||Date.now()<snooze)return h;
  const banner=`<section class="card warnbox"><b>💾 ${t('Back up your data')}</b><p>${ago==null?t('You have never saved a backup.'):t('Your last backup is')+' '+ago+' '+t('days old.')}</p><div class="quick">${btn('backupNow',t('Back up now'),'','pri')}${btn('bkLater',t('Later'),'','sm')}</div></section>`;
  return h.replace('<div class="page">','<div class="page">'+banner);
};
A.bkLater=()=>{try{localStorage.setItem(SNOOZE(),String(Date.now()+2*864e5))}catch(e){}render(true)};

/* restore on a fresh phone (from the sign-in screen) */
function showRestore(){
  $('#app').hidden=true;const el=$('#auth');el.hidden=false;
  el.innerHTML=`<div class="auth-card"><div class="auth-top">${langPill()}</div><div class="logo">${t('Foreman')}</div><h2>${t('Restore from a backup file')}</h2>
<form id="af"><label class="fl"><span>${t('Choose the backup file')}</span><input type="file" name="file" accept=".json,application/json"></label>
<label class="fl"><span>${t('Backup password (only if the file is protected)')}</span><input type="password" name="bpw" autocomplete="off"></label>
<label class="fl"><span>${t('Login')}</span><input name="login" autocomplete="username"></label><label class="fl"><span>${t('Your name')}</span><input name="name"></label>
<label class="fl"><span>${t('Password')}</span><input type="password" name="pw" autocomplete="new-password"></label><label class="fl"><span>${t('Repeat password')}</span><input type="password" name="pw2" autocomplete="new-password"></label>
<div class="err" id="aerr"></div><button class="btn pri big" type="submit">${t('Restore')}</button></form><p class="alt"><a href="#" data-a="authMode" data-m="login">←</a></p></div>`;
  $('#af').onsubmit=async e=>{e.preventDefault();const f=e.target,err=$('#aerr');err.textContent='';
    try{
      if(!window.crypto||!crypto.subtle){err.textContent=t('Secure context required: open the app via https.');return}
      if(!f.file.files.length){err.textContent=t('Choose the backup file');return}
      if(f.pw.value!==f.pw2.value)throw new Error('mismatch');
      const j=await readBackup(await f.file.files[0].text(),f.bpw.value);
      await register(f.login.value,f.name.value||j.owner||f.login.value,f.pw.value);
      mergeDB(j.db); Object.assign(DB.set,j.db.set||{}); COLS.forEach(c=>DB[c]=DB[c]||[]);
      for(const id in (j.photos||{}))await putPhoto(id,j.photos[id]);
      await persistNow(); try{localStorage.setItem(BK_KEY(),new Date().toISOString())}catch(_){}
      await boot(); toast(t('Restored'));
    }catch(x){err.textContent=t({weak:'Password must be at least 6 characters, login required.',exists:'This login already exists.',mismatch:'Passwords do not match.',badbk:'Wrong backup password.',needpw:'Wrong backup password.',format:'This file is not a Foreman backup'}[x.message]||'Something went wrong')}
  };
}
