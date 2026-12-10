'use strict';
/* ================= v2.1: receipts from files/PDF, bank + cash payments with confirmation, worker app link ================= */
Object.assign(L,{
'Choose a file (photo or PDF)':'Выбрать файл (фото или PDF)','Attach receipt (photo / PDF)':'Прикрепить чек (фото / PDF)','Replace receipt (photo / PDF)':'Заменить чек (фото / PDF)','View receipt':'Открыть чек','Receipt attached':'Чек прикреплён',
'Paid via bank, ₽':'Оплачено через банк, ₽','Paid in cash, ₽':'Оплачено наличными, ₽','Cash part needs the worker’s confirmation':'Наличную часть должен подтвердить работник','Enter the amount paid by bank and/or in cash':'Укажите сумму: через банк и/или наличными',
'For bonus / deduction just enter the total in either field.':'Для премии / удержания впишите сумму в любое из полей.',
'Bank receipts':'Банковские чеки','Add bank receipt':'Добавить банковский чек','Paid via bank':'Через банк','Paid in cash':'Наличными','Total':'Итого','Type':'Тип','Worker':'Работник','Job':'Объект','Date':'Дата','Notes':'Заметки',
'Cash part':'Наличная часть','cash confirmed':'наличные подтверждены','cash not confirmed':'наличные не подтверждены','Not confirmed yet':'Пока не подтверждено',
'Confirmed in the worker app':'Подтверждено в приложении работника','Signed paper uploaded':'Загружена подписанная расписка','Marked as confirmed by you':'Отмечено вами вручную','Remove confirmation':'Снять подтверждение',
'Upload signed paper (расписка)':'Загрузить подписанную расписку','Print receipt for the cash part':'Печать расписки на наличную часть','Mark as confirmed':'Отметить подтверждённым','Signature':'Подпись','Photo proof':'Фото-подтверждение',
'Or give the worker his app link (worker page) — he confirms with a signature on his phone.':'Или отправьте работнику ссылку на его приложение (страница работника) — он подтвердит подписью на телефоне.',
'Cash payments waiting for confirmation':'Наличные выплаты ждут подтверждения','cash payments':'выплат наличными','Show':'Показать','Not confirmed only':'Только неподтверждённые',
'Worker app':'Приложение работника','Send app link':'Отправить ссылку','Message & options':'Сообщение и настройки','Preview':'Предпросмотр','Never sent':'Ещё не отправляли','Sent':'Отправлено','Changes since last sent — send the link again':'Есть изменения после отправки — отправьте ссылку снова',
'A small separate app for this worker: he sees his jobs, tools issued to him, document deadlines and his own payments, and confirms cash with a signature. Nothing else from your data.':'Маленькое отдельное приложение для работника: его объекты, выданный ему инструмент, сроки документов и его собственные выплаты; наличные он подтверждает подписью. Больше ничего из ваших данных.',
'Language of the worker app':'Язык приложения работника','He can switch it himself in the app.':'Он сможет сам переключить язык в приложении.','Message for the worker':'Сообщение работнику','Shown on his home screen (e.g. “Tomorrow 8:00, bring PPE”).':'Показывается на главном экране (например: «Завтра в 8:00, возьмите СИЗ»).','Show the worker his balance (earned / owed)':'Показывать работнику его баланс (заработано / долг)',
'Link copied — paste it to the worker in Telegram / WhatsApp':'Ссылка скопирована — отправьте её работнику в Telegram / WhatsApp','Link for the worker':'Ссылка для работника','Copy link':'Скопировать ссылку','Open':'Открыть',
'Import files from workers':'Загрузить файлы от работников','Import worker confirmations':'Загрузить подтверждения работников','confirmations accepted':'подтверждений принято','already confirmed':'уже было подтверждено','rejected':'отклонено','This file is not a worker confirmation':'Это не файл подтверждения работника',
'Your Foreman app — open the link, then “Add to Home screen”:':'Ваше приложение «Прораб» — откройте ссылку и выберите «Добавить на главный экран»:'
});

/* ================= inventory: receipt from a file (photo or PDF) ================= */
function rcptExtra(id,it){
  return `${id&&it.pid?`<p>${btn('viewPhoto','🧾 '+t('View receipt'),`data-id="${it.pid}"`,'sm')}</p>`:''}${id?`<p>${btn('itemRcpt','📎 '+t(it.pid?'Replace receipt (photo / PDF)':'Attach receipt (photo / PDF)'),`data-id="${id}"`,'sm')}</p>`:''}`;
}
async function pickReceiptFile(kind){
  const fs=await pickFiles('image/*,application/pdf',false); if(!fs.length)return; const f=fs[0];
  if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
    if(f.size>8*1024*1024){toast(t('File is too big (max 8 MB)'));return}
    PREMIME='application/pdf'; stopScan(); afterReceipt(kind,null,await readDataUrl(f)); toast(t('Receipt attached'));
  } else { PREMIME='image/jpeg'; decodePhoto(f,kind) }
}
A.scanFile=d=>{stopScan();pickReceiptFile(d.k)};
A.itemRcpt=async d=>{
  const it=by('inventory',d.id); const fs=await pickFiles('image/*,application/pdf',false); if(!fs.length)return;
  try{const r=await storeFile(fs[0],{wid:'',max:1600,extra:{kind:'itemrcpt',note:'Чек: '+it.name}}); const old=it.pid; put('inventory',Object.assign({},by('inventory',d.id),{pid:r.id})); if(old)dropFile(old); closeModal(); formItem(d.id); toast(t('Receipt attached'))}
  catch(e){toast(t(e.message==='big'?'File is too big (max 8 MB)':'Could not open the file'))}
};

/* ================= worker payments: bank + cash, receipts, confirmation ================= */
const isPayOut=p=>p.kind==='advance'||p.kind==='salary';
const needsConf=p=>isPayOut(p)&&(+p.cash||0)>0&&!p.nc&&!p.cashConf;
function payBadge(p){
  let s=''; if(p.bank>0)s+=' · 🏦 '+fm(p.bank); if(p.cash>0)s+=' · 💵 '+fm(p.cash); if((p.files||[]).length)s+=' · 📎'+p.files.length;
  if(isPayOut(p)&&p.cash>0&&!p.nc)s+=p.cashConf?' · ✓ '+t('cash confirmed'):' · ⏳ '+t('cash not confirmed'); return s;
}
function formPay(id,wid,kind,oid){
  const w0=wid?by('workers',wid):null, e=id?by('pays',id):{date:today(),wid:wid||'',kind:kind||'advance',oid:oid||(w0&&(w0.oids||[]).length===1?w0.oids[0]:'')};
  if(!DB.workers.length){toast(t('Add a worker first'));return}
  const legacy=id&&e.bank==null&&e.cash==null, d=Object.assign({},e,{bank:legacy?0:(e.bank||''),cash:legacy?e.amount:(e.cash||''),needConf:id?!e.nc:true});
  openForm({title:id?'Edit payment':'Payment to worker',data:d,
    fields:[{k:'wid',l:'Worker',t:'sel',o:()=>wrkOpts()},{k:'kind',l:'Type',t:'sel',o:PAYK,half:1},{k:'date',l:'Date',t:'date',half:1},
      {k:'bank',l:'Paid via bank, ₽',t:'num',half:1},{k:'cash',l:'Paid in cash, ₽',t:'num',half:1,hint:'For bonus / deduction just enter the total in either field.'},
      {k:'oid',l:'Job (counts toward that job’s payroll)',t:'sel',o:()=>objOpts('— any —')},{k:'needConf',l:'Cash part needs the worker’s confirmation',t:'chk'},{k:'note',l:'Note',t:'text'}],
    onDelete:id?()=>{wipePayFiles(e);del('pays',id)}:null,
    onSave:v=>{
      const bank=v.bank||0,cash=v.cash||0,total=r2(bank+cash); if(total<=0){toast(t('Enter the amount paid by bank and/or in cash'));return false}
      const out=isPayOutK(v.kind), p=Object.assign({},e,{wid:v.wid,kind:v.kind,date:v.date||today(),oid:v.oid,note:v.note,amount:total,bank:out?bank:0,cash:out?cash:0,nc:out?!v.needConf:true});
      if(!out){p.bank=0;p.cash=0}
      if(p.cashConf&&Math.abs((p.cashConf.amt||0)-p.cash)>0.5){(p.cashConf.files||[]).forEach(f=>dropFile(f.id));[p.cashConf.sig,p.cashConf.photo].forEach(x=>x&&dropFile(x));delete p.cashConf}
      p.id=e.id||uid(); put('pays',p); if(!id&&out&&(p.bank>0||p.cash>0))setTimeout(()=>A.payOpen({id:p.id}),60);
    }});
}
const isPayOutK=k=>k==='advance'||k==='salary';
function wipePayFiles(p){(p.files||[]).forEach(f=>dropFile(f.id));const c=p.cashConf;if(c){(c.files||[]).forEach(f=>dropFile(f.id));[c.sig,c.photo].forEach(x=>x&&dropFile(x))}}
const _editCash=A.editCash; A.editCash=d=>{if(d.col==='pays')return A.payOpen(d);return _editCash(d)};
A.payEdit=d=>{closeModal();formPay(d.id)};
const thumbs=(files,pid,src)=>files.map(f=>f.mime==='application/pdf'?`<button class="fthumb pdf" data-a="payFile" data-pid="${pid}" data-id="${f.id}" data-src="${src}">📄<small>${esc(f.name||'PDF')}</small></button>`:`<button class="fthumb" data-a="payFile" data-pid="${pid}" data-id="${f.id}" data-src="${src}"><img alt="" data-fid="${f.id}"></button>`).join('');
A.payOpen=async d=>{
  const p=by('pays',d.id); if(!p)return; const w=by('workers',p.wid)||{name:'?'}, c=p.cashConf; MODAL={};
  const kindL=(PAYK().find(x=>x[0]===p.kind)||[0,p.kind])[1].split(' (')[0];
  const rows=[['Worker',esc(w.name)],['Type',esc(kindL)],['Date',fd(p.date)],['Job',p.oid?esc(oName(p.oid)):''],['Paid via bank',p.bank>0?fm(p.bank):''],['Paid in cash',p.cash>0?fm(p.cash):''],['Total','<b>'+fm(p.amount)+'</b>'],['Notes',esc(p.note||'')]];
  const bankSec=isPayOut(p)?`<div class="sub">${t('Bank receipts')}</div><div class="fgrid">${thumbs(p.files||[],p.id,'b')||`<p class="mut">${t('No files attached')}</p>`}</div><div class="quick">${btn('payAddRcpt','＋ '+t('Add bank receipt'),`data-id="${p.id}"`,p.bank>0&&!(p.files||[]).length?'pri':'')}</div>`:'';
  let cashSec='';
  if(isPayOut(p)&&p.cash>0){
    const how=c?({app:'Confirmed in the worker app',paper:'Signed paper uploaded',manual:'Marked as confirmed by you'})[c.via]:'Not confirmed yet';
    const imgs=c?`<div class="fgrid">${c.sig?`<button class="fthumb" data-a="payFile" data-pid="${p.id}" data-id="${c.sig}" data-src="s"><img alt="" data-fid="${c.sig}"></button>`:''}${c.photo?`<button class="fthumb" data-a="payFile" data-pid="${p.id}" data-id="${c.photo}" data-src="p"><img alt="" data-fid="${c.photo}"></button>`:''}${thumbs(c.files||[],p.id,'c')}</div>`:'';
    cashSec=`<div class="sub">${t('Cash part')}: ${fm(p.cash)}</div><p class="${c?'pos':'warnt'}">${c?'✓':'⏳'} ${t(how)}${c&&c.ts?' · '+esc(new Date(c.ts).toLocaleString(loc())):''}</p>${imgs}
<div class="quick wrap">${btn('payAddPaper','🖋 '+t('Upload signed paper (расписка)'),`data-id="${p.id}"`,c?'':'pri')}${btn('payRcptPrint','🖨 '+t('Print receipt for the cash part'),`data-id="${p.id}"`)}${c?btn('payConfUnset',t('Remove confirmation'),`data-id="${p.id}"`,'sm'):btn('payConfManual','✓ '+t('Mark as confirmed'),`data-id="${p.id}"`,'sm')}</div>${c?'':`<p class="mut">${t('Or give the worker his app link (worker page) — he confirms with a signature on his phone.')}</p>`}`;
  }
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet"><h3>${t('Payment to worker')}</h3>${kvs(rows)}${bankSec}${cashSec}<div class="mbtn"><button class="btn danger" data-a="payDel" data-id="${p.id}">${t('Delete')}</button><span class="sp"></span><button class="btn" data-a="payEdit" data-id="${p.id}">✎ ${t('Edit')}</button><button class="btn pri" data-a="mclose">${t('Close')}</button></div></div>`;
  document.body.classList.add('modal');
  $$('#modal img[data-fid]').forEach(async im=>{try{const u=await getPhoto(im.dataset.fid);if(u)im.src=u}catch(e){}});
};
A.payDel=d=>{const p=by('pays',d.id);askConfirm(t('Delete this record?'),()=>{wipePayFiles(p);del('pays',p.id)})};
A.payAddRcpt=async d=>{
  const fs=await pickFiles('image/*,application/pdf',true); if(!fs.length)return; toast(t('Preparing…')); const rec=[];
  for(const f of fs){try{rec.push(await storeFile(f,{wid:'',max:1800,extra:{kind:'payrcpt',pid:d.id}}))}catch(e){toast(t(e.message==='big'?'File is too big (max 8 MB)':'Could not open the file'))}}
  const p=by('pays',d.id); put('pays',Object.assign({},p,{files:[...(p.files||[]),...rec]})); A.payOpen(d); render(true);
};
A.payAddPaper=async d=>{
  const fs=await pickFiles('image/*,application/pdf',true); if(!fs.length)return; toast(t('Preparing…')); const rec=[];
  for(const f of fs){try{rec.push(await storeFile(f,{wid:'',max:1800,extra:{kind:'cashpaper',pid:d.id}}))}catch(e){toast(t(e.message==='big'?'File is too big (max 8 MB)':'Could not open the file'))}}
  if(!rec.length)return; const p=by('pays',d.id), c=p.cashConf||{via:'paper',ts:new Date().toISOString(),amt:p.cash};
  put('pays',Object.assign({},p,{cashConf:Object.assign({},c,{files:[...(c.files||[]),...rec]})})); A.payOpen(d); render(true);
};
A.payConfManual=d=>{const p=by('pays',d.id);put('pays',Object.assign({},p,{cashConf:{via:'manual',ts:new Date().toISOString(),amt:p.cash}}));A.payOpen(d);render(true)};
A.payConfUnset=d=>{const p=by('pays',d.id),n=Object.assign({},p);const c=n.cashConf;if(c){(c.files||[]).forEach(f=>dropFile(f.id));[c.sig,c.photo].forEach(x=>x&&dropFile(x))}delete n.cashConf;put('pays',n);A.payOpen(d);render(true)};
A.payFile=async d=>{
  const u=await getPhoto(d.id), p=by('pays',d.pid); const list=d.src==='b'?(p.files||[]):d.src==='c'?((p.cashConf||{}).files||[]):[]; const f=list.find(x=>x.id===d.id);
  if(f&&f.mime==='application/pdf'){openPdf(u,f.name);return}
  const canDel=d.src==='b'||d.src==='c'; MODAL={};
  $('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet photo"><img src="${u||''}" alt="" style="${d.src==='s'?'background:#fff':''}"><div class="mbtn">${canDel?`<button class="btn danger" id="pfdel">${t('Delete file')}</button>`:''}<span class="sp"></span><button class="btn pri" id="pfback">${t('Close')}</button></div></div>`;document.body.classList.add('modal');
  $('#pfback').onclick=()=>A.payOpen({id:d.pid});
  if(canDel)$('#pfdel').onclick=()=>{dropFile(d.id);const q=by('pays',d.pid);if(d.src==='b')put('pays',Object.assign({},q,{files:(q.files||[]).filter(x=>x.id!==d.id)}));else{const c=Object.assign({},q.cashConf,{files:(q.cashConf.files||[]).filter(x=>x.id!==d.id)});put('pays',Object.assign({},q,{cashConf:c}))}A.payOpen({id:d.pid});render(true)};
};
A.payRcptPrint=async d=>{const p=by('pays',d.id);window.RCPT_SIG=null;if(p.cashConf&&p.cashConf.sig){try{window.RCPT_SIG=await getPhoto(p.cashConf.sig)}catch(e){}}closeModal();openDoc('receipt',{pid:d.id});window.RCPT_SIG=null};
const _home3=PAGES.home;
PAGES.home=()=>{
  let h=_home3(), n=DB.pays.filter(needsConf); if(!n.length)return h;
  const card2=`<section class="card"><div class="ch"><h3>💵 ${t('Cash payments waiting for confirmation')}</h3></div><p>${n.length} ${t('cash payments')} · ${fm(sum(n,p=>+p.cash))}</p><div class="quick">${btn('go',t('Show'),'data-p="people?t=pays&c=unconf"','sm')}</div></section>`;
  return h.replace('<div class="page">','<div class="page">'+card2);
};

/* ================= worker app (separate limited PWA, fed by a link) ================= */
const _cyrb=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
function ensureSecret(w){if(w.wsec)return w;const a=crypto.getRandomValues(new Uint8Array(18));return put('workers',Object.assign({},w,{wsec:b2s(a)}))}
function workerSnapshot(w){
  const td=today(), mo=[0,1,2].map(i=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);return iso(d).slice(0,7)});
  const jobs=DB.objects.filter(o=>!o.archived&&['active','paused','quote'].includes(o.status)&&(w.oids||[]).includes(o.id)).map(o=>({id:o.id,n:o.name,a:o.address||'',s:o.start||'',e:o.end||'',st:o.status}));
  const exp=[['med','med'],['patentTo','patent'],['migTo','mig'],['pExp','pass'],['insTo','ins']].filter(([k])=>w[k]).map(([k,c])=>({k:c,d:w[k]}));
  const docs=(w.docs||[]).map(d=>({ty:d.type,l:d.type==='other'?(d.title||''):'',no:d.no||'',f:d.from||'',t:d.to||''}));
  const hrs=mo.map(m=>{const es=DB.time.filter(e=>e.wid===w.id&&monthOf(e.date)===m);return {m,d:new Set(es.map(e=>e.date)).size,u:r2(sum(es,e=>e.units)),up:w.payType||'hour'}}).filter(x=>x.d||x.u);
  const inv=heldBy(w.id).map(i=>({n:i.name,sn:i.sn||'',q:i.qty||1,st:i.st||'ok',d:i.idate||''}));
  const all=DB.pays.filter(p=>p.wid===w.id&&(isPayOut(p)||p.kind==='bonus')).sort((a,b)=>b.date.localeCompare(a.date)), keep=[...all.slice(0,14),...all.slice(14).filter(needsConf)];
  const pays=keep.map(p=>({id:p.id,d:p.date,k:p.kind,t:p.amount,b:p.bank||0,c:p.cash||0,o:p.oid?oName(p.oid):'',cn:needsConf(p)?1:0,cc:p.cashConf?(p.cashConf.ts||'1'):''}));
  const o={v:1,bid:acct.id,co:DB.set.company||DB.set.director||'',ph:DB.set.phone||'',wid:w.id,name:w.name,role:w.role||'',msg:w.wmsg||'',jobs,exp,docs,br:lastBriefing(w.id)||'',hrs,inv,pays,sec:w.wsec,lg:w.wlang||'ru',lv:(w.leave||[]).filter(x=>!x.del&&x.st!=='new'&&x.to>=iso(new Date(Date.now()-30*864e5))).map(x=>({id:x.id,st:x.st}))};
  if(w.wbal)o.bal=wStats(w.id).balance; return o;
}
const snapHash=o=>_cyrb(JSON.stringify(o));
async function packSnap(o){
  const raw=new TextEncoder().encode(JSON.stringify(o)); let bytes=raw,tag='r';
  try{if(window.CompressionStream){const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(cs).arrayBuffer());tag='z'}}catch(e){bytes=raw;tag='r'}
  let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
  return tag+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
const wBase=()=>location.href.replace(/[#?].*$/,'').replace(/[^\/]*$/,'')+'worker.html';
async function workerLink(w){w=ensureSecret(w);return wBase()+'#d='+await packSnap(workerSnapshot(w))}
function wAppCard(w){
  const cur=snapHash(workerSnapshot(ensureSecret(w))), changed=w.whash&&w.whash!==cur;
  const st=!w.wsent?`<p class="mut">${t('Never sent')}</p>`:`<p class="${changed?'warnt':'mut'}">${t('Sent')}: ${fd(w.wsent)}${changed?' · ⚠ '+t('Changes since last sent — send the link again'):''}</p>`;
  return card('Worker app',`<p class="mut">${t('A small separate app for this worker: he sees his jobs, tools issued to him, document deadlines and his own payments, and confirms cash with a signature. Nothing else from your data.')}</p>${st}<div class="quick wrap">${btn('wSend','📲 '+t('Send app link'),`data-id="${w.id}"`,!w.wsent||changed?'pri':'')}${btn('wMsg','✎ '+t('Message & options'),`data-id="${w.id}"`,'sm')}${btn('wPreview','👁 '+t('Preview'),`data-id="${w.id}"`,'sm')}</div>`);
}
A.wSend=async d=>{
  const w=ensureSecret(by('workers',d.id)); toast(t('Preparing…'));
  try{
    const url=await workerLink(w), h=snapHash(workerSnapshot(w)); put('workers',Object.assign({},by('workers',w.id),{wsent:today(),whash:h}));
    const text=t('Your Foreman app — open the link, then “Add to Home screen”:');
    if(navigator.share){try{await navigator.share({title:'Прораб',text,url});render(true);return}catch(e){if(e&&e.name==='AbortError'){render(true);return}}}
    try{await navigator.clipboard.writeText(text+' '+url);toast(t('Link copied — paste it to the worker in Telegram / WhatsApp'))}catch(e){}
    MODAL={};$('#modal').innerHTML=`<div class="mbk" data-a="mclose"></div><div class="msheet"><h3>${t('Link for the worker')}</h3><textarea readonly rows="5" style="width:100%" onclick="this.select()">${esc(url)}</textarea><div class="mbtn"><span class="sp"></span><button class="btn pri" data-a="mclose">${t('Close')}</button></div></div>`;document.body.classList.add('modal');render(true);
  }catch(e){console.error(e);toast('⚠ '+e.message)}
};
A.wPreview=async d=>{const url=await workerLink(by('workers',d.id));window.open(url,'_blank')};
A.wMsg=d=>{const w=by('workers',d.id);
  openForm({title:'Message & options',data:w,fields:[{k:'wlang',l:'Language of the worker app',t:'sel',o:()=>[['ru','Русский'],['en','English'],['sr','Srpski']],hint:'He can switch it himself in the app.'},{k:'wmsg',l:'Message for the worker',t:'area',rows:3,hint:'Shown on his home screen (e.g. “Tomorrow 8:00, bring PPE”).'},{k:'wbal',l:'Show the worker his balance (earned / owed)',t:'chk'}],onSave:v=>{put('workers',Object.assign({},w,{wmsg:v.wmsg,wbal:v.wbal,wlang:v.wlang||'ru'}))}})};

/* confirmations coming back from workers */
async function hmacB64(secret,s){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b2s(new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(s))))}
async function importConf(files){
  let ok=0,dup=0,bad=0,fmt=0;
  for(const f of files){
    let j; try{j=JSON.parse(await f.text())}catch(e){fmt++;continue}
    if(!j||j.app!=='foreman-wconf'||!Array.isArray(j.items)||j.bid!==acct.id){fmt++;continue}
    const w=by('workers',j.wid); if(!w||!w.wsec){bad+=j.items.length;continue}
    for(const it of j.items){
      const p=by('pays',it.pid); if(!p||p.wid!==w.id||Math.abs((+p.cash||0)-(+it.amt||0))>0.5){bad++;continue}
      const mac=await hmacB64(w.wsec,[j.bid,j.wid,it.pid,it.amt,it.ts,(it.sig||'').length].join('|')); if(mac!==it.mac){bad++;continue}
      if(p.cashConf&&p.cashConf.via==='app'){dup++;continue}
      let sig='',photo='';
      if(it.sig){sig=uid();await putPhoto(sig,it.sig);put('photos',{id:sig,pid:p.id,kind:'cashsig',date:today(),mime:'image/png'})}
      if(it.photo){photo=uid();await putPhoto(photo,it.photo);put('photos',{id:photo,pid:p.id,kind:'cashproof',date:today(),mime:'image/jpeg'})}
      put('pays',Object.assign({},p,{cashConf:{via:'app',ts:it.ts,amt:p.cash,sig,photo,note:it.note||'',files:(p.cashConf&&p.cashConf.files)||[]}})); ok++;
    }
  }
  toast(fmt&&!ok&&!dup&&!bad?t('This file is not a worker confirmation'):`${ok} ${t('confirmations accepted')}${dup?` · ${dup} ${t('already confirmed')}`:''}${bad?` · ${bad} ${t('rejected')}`:''}`); render(true);
}
A.confImport=async()=>{const fs=await pickFiles('.json,application/json',true);if(!fs.length)return;const cf=[],rq=[];for(const f of fs){let j={};try{j=JSON.parse(await f.text())}catch(e){}(j.app==='foreman-wreq'?rq:cf).push(f)}if(cf.length)await importConf(cf);if(rq.length)await importReq(rq)};
const _people2=PAGES.people;
PAGES.people=()=>{let h=_people2();return h.replace('<div class="tabs">',`<div class="quick wrap">${btn('confImport','📥 '+t('Import files from workers'),'','sm')}${btn('go','📅 '+t('Absences'),'data-p="absent"','sm')}</div><div class="tabs">`)};

/* ================= absences: day-off / sick requests from the worker app ================= */
Object.assign(L,{
'Absences':'Отсутствия','Days off & sick':'Выходные и больничные','Day off':'Выходной / отгул','Sick':'Болезнь','Approve':'Одобрить','Decline':'Отклонить','Approved':'Одобрено','Declined':'Отклонено','Waiting for your decision':'Ждёт вашего решения','Cancelled by worker':'Отменено работником',
'No requests':'Заявок нет','Leave requests waiting':'Заявки на отсутствие ждут решения','requests':'заявок','Next 14 days':'Ближайшие 14 дней','Nobody is out':'Все на месте','Requests':'Заявки','Add absence':'Добавить отсутствие','Reply goes to the worker with the next link you send him.':'Ответ попадёт к работнику со следующей отправленной ему ссылкой.',
'request(s) imported':'заявок загружено','Check the dates':'Проверьте даты','Delete':'Удалить','Reason':'Причина','Type':'Тип','From':'С','To':'По','Note':'Заметка','Edit':'Изменить'
});
const lvOf=w=>(w.leave||[]).filter(x=>!x.del);
const lvLab=x=>t(x.type==='sick'?'Sick':'Day off');
const lvRange=x=>fd(x.from)+(x.to!==x.from?' – '+fd(x.to):'');
const lvSt=x=>x.st==='ok'?`<span class="chip ok">${t('Approved')}</span>`:x.st==='no'?`<span class="chip">${t('Declined')}</span>`:`<span class="chip warn">${t('Waiting for your decision')}</span>`;
function lvRow(w,x,showName){return `<div class="row"><div><b>${showName?esc(w.name)+' · ':''}${lvRange(x)}</b><br><small>${lvLab(x)}${x.note?' · '+esc(x.note):''}</small></div><div>${lvSt(x)}</div></div>${x.st==='new'?`<div class="quick">${btn('lvOk','✓ '+t('Approve'),`data-w="${w.id}" data-id="${x.id}"`,'pri')}${btn('lvNo',t('Decline'),`data-w="${w.id}" data-id="${x.id}"`,'sm')}</div>`:`<div class="quick">${btn('lvDel',t('Delete'),`data-w="${w.id}" data-id="${x.id}"`,'sm')}</div>`}`}
function wLeaveCard(w){
  const l=lvOf(w).sort((a,b)=>b.from.localeCompare(a.from)).slice(0,8);
  return card('Days off & sick',(l.length?l.map(x=>lvRow(w,x)).join(''):`<p class="mut">${t('No requests')}</p>`)+`<div class="quick">${btn('lvAdd','＋ '+t('Add absence'),`data-id="${w.id}"`,'sm')}</div><p class="mut">${t('Reply goes to the worker with the next link you send him.')}</p>`);
}
function setLeave(wid,id,fn){const w=by('workers',wid); if(!w)return; put('workers',Object.assign({},w,{leave:(w.leave||[]).map(x=>x.id===id?fn(x):x).filter(Boolean)}))}
A.lvOk=d=>{setLeave(d.w,d.id,x=>Object.assign({},x,{st:'ok'}));render(true)};
A.lvNo=d=>{setLeave(d.w,d.id,x=>Object.assign({},x,{st:'no'}));render(true)};
A.lvDel=d=>{askConfirm(t('Delete this record?'),()=>{setLeave(d.w,d.id,()=>null);render(true)})};
A.lvAdd=d=>openForm({title:'Add absence',data:{type:'off',from:today(),to:today()},fields:[{k:'type',l:'Type',t:'sel',o:()=>[['off',t('Day off')],['sick',t('Sick')]]},{k:'from',l:'From',t:'date',half:1,req:1},{k:'to',l:'To',t:'date',half:1,req:1},{k:'note',l:'Note',t:'text'}],
  onSave:v=>{if(!v.from||!v.to||v.to<v.from){toast(t('Check the dates'));return false}const w=by('workers',d.id);put('workers',Object.assign({},w,{leave:[...(w.leave||[]),{id:uid(),from:v.from,to:v.to,type:v.type,note:v.note||'',ts:new Date().toISOString(),st:'ok'}]}))}});
async function importReq(files){
  let ok=0,bad=0,fmt=0;
  for(const f of files){
    let j; try{j=JSON.parse(await f.text())}catch(e){fmt++;continue}
    if(!j||j.app!=='foreman-wreq'||!Array.isArray(j.items)||j.bid!==acct.id){fmt++;continue}
    const w=by('workers',j.wid); if(!w||!w.wsec){bad+=j.items.length;continue}
    for(const it of j.items){
      const mac=await hmacB64(w.wsec,[j.bid,j.wid,it.rid,it.from,it.to,it.type,it.ts,it.del].join('|')); if(mac!==it.mac||!it.from||!it.to||it.to<it.from){bad++;continue}
      const cur=by('workers',w.id), ex=(cur.leave||[]).find(x=>x.id===it.rid);
      if(ex&&ex.ts>=it.ts)continue;
      const rec={id:it.rid,from:it.from,to:it.to,type:it.type==='sick'?'sick':'off',note:String(it.note||'').slice(0,200),ts:it.ts,st:ex?ex.st:'new',del:it.del?1:0};
      put('workers',Object.assign({},cur,{leave:[...(cur.leave||[]).filter(x=>x.id!==it.rid),rec]})); ok++;
    }
  }
  toast(fmt&&!ok&&!bad?t('This file is not a worker confirmation'):`${ok} ${t('request(s) imported')}${bad?` · ${bad} ${t('rejected')}`:''}`); render(true);
}
PAGES.absent=()=>{
  const td=today(), all=[]; DB.workers.filter(isAct).forEach(w=>lvOf(w).forEach(x=>all.push([w,x])));
  const pend=all.filter(([w,x])=>x.st==='new').sort((a,b)=>a[1].from.localeCompare(b[1].from));
  const days=[...Array(14)].map((_,i)=>{const d=new Date(td+'T12:00:00');d.setDate(d.getDate()+i);return iso(d)});
  const drows=days.map(d=>{const who=all.filter(([w,x])=>x.st!=='no'&&x.from<=d&&x.to>=d).map(([w,x])=>`${x.type==='sick'?'🤒':'🏖'} ${esc(w.name)}${x.st==='new'?' ?':''}`); return `<div class="row"><div><b>${fd(d)}</b></div><div style="text-align:right">${who.length?who.join('<br>'):'<span class="mut">—</span>'}</div></div>`}).join('');
  const past=all.filter(([w,x])=>x.st!=='new'&&x.to>=td).sort((a,b)=>a[1].from.localeCompare(b[1].from));
  return `<div class="page"><div class="ph"><a class="back" href="#/people">←</a><h1>${t('Absences')}</h1></div>
${card('Requests',pend.length?pend.map(([w,x])=>lvRow(w,x,1)).join(''):`<p class="mut">${t('No requests')}</p>`)}
${card('Next 14 days',drows)}
${past.length?card('Approved',past.map(([w,x])=>lvRow(w,x,1)).join('')):''}</div>`;
};
{const _home4=PAGES.home; PAGES.home=()=>{let h=_home4(),n=DB.workers.reduce((a,w)=>a+lvOf(w).filter(x=>x.st==='new').length,0); if(!n)return h;
  return h.replace('<div class="page">','<div class="page">'+`<section class="card"><div class="ch"><h3>📅 ${t('Leave requests waiting')}</h3></div><p>${n} ${t('requests')}</p><div class="quick">${btn('go',t('Show'),'data-p="absent"','sm')}</div></section>`)}}
