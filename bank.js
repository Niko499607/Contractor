'use strict';
/* ================= bank statement import (1C format, CSV, XLSX) ================= */
Object.assign(L,{
'Import bank statement':'Загрузить выписку из банка','Bank statement':'Выписка из банка','Import selected':'Загрузить выбранное',
'Could not read the statement. Supported: 1C file (.txt), CSV, Excel (.xlsx).':'Не удалось прочитать выписку. Поддерживаются: файл 1С (.txt), CSV, Excel (.xlsx).',
'Nothing found in the file':'В файле ничего не найдено','Already imported earlier':'Уже загружено ранее','Found':'Найдено','possible duplicate':'возможно, дубль','Choose a worker for every wage payment':'Выберите работника для каждой выплаты',
'Wage: advance':'Зарплата: аванс','Wage: salary':'Зарплата: выплата','Expense':'Расход','Income from client':'Приход от клиента','Skip':'Пропустить','Import hint':'Проверьте строки: приложение подобрало работника, клиента и объект по имени, ИНН и назначению платежа. Исправьте, что нужно, и снимите галочки с лишнего.',
'Records created':'Записей создано','Worker':'Работник','Job':'Объект','Category':'Категория','Invoice marked as paid':'Счёт отмечен оплаченным','Out':'Расход','In':'Приход'
});
const bnorm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const bnum=s=>{if(typeof s==='number')return s;let x=String(s||'').replace(/[\s ]/g,'').replace(/[^\d,.\-]/g,'');if(x.includes(',')&&x.includes('.'))x=x.replace(/\./g,'');x=x.replace(',','.');const n=parseFloat(x);return isNaN(n)?0:n};
function bdate(s){
  if(typeof s==='number'&&s>20000&&s<80000){return iso(new Date(Math.round((s-25569)*864e5)+12*3600e3))}
  s=String(s||'').trim(); let m;
  if(m=s.match(/^(\d{2})[.\/](\d{2})[.\/](\d{4})/))return `${m[3]}-${m[2]}-${m[1]}`;
  if(m=s.match(/^(\d{4})-(\d{2})-(\d{2})/))return `${m[1]}-${m[2]}-${m[3]}`;
  if(m=s.match(/^(\d{2})[.\/](\d{2})[.\/](\d{2})$/))return `20${m[3]}-${m[2]}-${m[1]}`;
  return '';
}
function parse1C(text){
  let own='',cur=null;const docs=[];
  for(const ln of text.split(/\r?\n/)){
    if(/^СекцияДокумент/.test(ln)){cur={};continue}
    if(/^КонецДокумента/.test(ln)){if(cur)docs.push(cur);cur=null;continue}
    const i=ln.indexOf('='); if(i<0)continue; const k=ln.slice(0,i).trim(),v=ln.slice(i+1).trim();
    if(cur)cur[k]=v; else if(k==='РасчСчет'&&!own)own=v;
  }
  return docs.map(d=>{
    const out=own?d['ПлательщикСчет']===own:(!!d['ДатаСписано']&&!d['ДатаПоступило']);
    const cp=out?(d['Получатель1']||d['Получатель']):(d['Плательщик1']||d['Плательщик']), inn=out?d['ПолучательИНН']:d['ПлательщикИНН'];
    return {date:bdate(out?(d['ДатаСписано']||d['Дата']):(d['ДатаПоступило']||d['Дата'])),amount:Math.abs(bnum(d['Сумма'])),out,cp:cp||'',inn:inn||'',purpose:d['НазначениеПлатежа']||'',no:d['Номер']||''};
  }).filter(x=>x.date&&x.amount>0);
}
function parseCSVText(text){
  const first=text.split(/\r?\n/).slice(0,5).join('\n'), delim=[';','\t',','].map(d=>[d,first.split(d).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true; else if(c===delim){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);f='';if(row.some(x=>x.trim()))rows.push(row);row=[]}
    else f+=c}
  row.push(f);if(row.some(x=>x.trim()))rows.push(row);return rows;
}
async function readXlsxRows(buf){
  await loadScript('lib/jszip.min.js'); const z=await JSZip.loadAsync(buf);
  const ss=[];const sx=z.file('xl/sharedStrings.xml');
  if(sx){const x=new DOMParser().parseFromString(await sx.async('string'),'text/xml');x.querySelectorAll('si').forEach(si=>ss.push([...si.querySelectorAll('t')].map(t=>t.textContent).join('')))}
  const sh=Object.keys(z.files).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort()[0]; if(!sh)return [];
  const x=new DOMParser().parseFromString(await z.file(sh).async('string'),'text/xml'), rows=[];
  x.querySelectorAll('row').forEach(r=>{const out=[];r.querySelectorAll('c').forEach(c=>{const ref=c.getAttribute('r')||'',col=ref.replace(/\d/g,'').split('').reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,t=c.getAttribute('t'),v=c.querySelector('v'),is=c.querySelector('is t');
    let val=''; if(t==='s'&&v)val=ss[+v.textContent]||''; else if(t==='inlineStr'&&is)val=is.textContent; else if(v)val=t==='str'?v.textContent:(isNaN(+v.textContent)?v.textContent:+v.textContent);
    out[col]=val}); if(out.some(v=>v!==undefined&&v!==''))rows.push(Array.from(out,v=>v===undefined?'':v))});
  return rows;
}
function parseTable(rows){
  let hi=-1,H=[];
  for(let i=0;i<Math.min(rows.length,40);i++){const h=rows[i].map(bnorm); if(h.some(x=>/дата/.test(x))&&h.some(x=>/(сумм|дебет|кредит|списан|поступл|расход|приход)/.test(x))){hi=i;H=h;break}}
  if(hi<0)return null;
  const find=(re,not)=>H.findIndex(x=>re.test(x)&&!(not&&not.test(x)));
  const cDate=find(/дата/), cDeb=find(/(дебет|списан|расход|исходящ)/), cCre=find(/(кредит|поступл|приход|входящ)/), cAmt=find(/^сумма/,/(остат)/),
    cCp=find(/(контрагент|получател|плательщик|наименование|корреспондент)/,/(счет|инн|банк|бик)/), cPur=find(/(назначение|описание|комментар|содержание)/), cInn=find(/инн/);
  const out=[];
  rows.slice(hi+1).forEach(r=>{
    const date=bdate(r[cDate]); if(!date)return; let amount=0,isOut=false;
    if(cDeb>=0||cCre>=0){const d=cDeb>=0?Math.abs(bnum(r[cDeb])):0,c=cCre>=0?Math.abs(bnum(r[cCre])):0; if(d>0){amount=d;isOut=true}else{amount=c}}
    else if(cAmt>=0){const n=bnum(r[cAmt]);amount=Math.abs(n);isOut=n<0}
    if(!(amount>0))return;
    out.push({date,amount,out:isOut,cp:String(cCp>=0?r[cCp]:'').trim(),inn:String(cInn>=0?r[cInn]:'').replace(/\D/g,''),purpose:String(cPur>=0?r[cPur]:'').trim(),no:''});
  });
  return out;
}
async function readStatement(file){
  const buf=await file.arrayBuffer(), name=file.name.toLowerCase();
  if(name.endsWith('.xlsx')){return parseTable(await readXlsxRows(buf))}
  let text; try{text=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){text=new TextDecoder('windows-1251').decode(buf)}
  text=text.replace(/^﻿/,'');
  if(/1CClientBankExchange/.test(text)||/СекцияДокумент/.test(text))return parse1C(text);
  return parseTable(parseCSVText(text));
}
/* ---------- matching ---------- */
function matchWorker(tx){
  const hay=' '+bnorm(tx.cp+' '+tx.purpose)+' ', digits=(tx.cp+tx.purpose+tx.inn).replace(/\D/g,''); let best=null,bs=0,tie=false;
  DB.workers.forEach(w=>{
    const tk=bnorm(w.name).split(' ').filter(x=>x.length>1); let s=0;
    if(w.inn&&tx.inn&&w.inn.replace(/\D/g,'')===tx.inn) s=3;
    const bd=(w.bank||'').replace(/\D/g,''); if(bd.length>=10&&digits.includes(bd)) s=Math.max(s,3);
    if(tk.length>=2&&tk.slice(0,2).every(x=>hay.includes(' '+x))) s=Math.max(s,2);
    else if(tk.length>=2&&hay.includes(' '+tk[0])&&hay.split(' ').some(x=>x===tk[1][0])) s=Math.max(s,1);
    if(s>bs){best=w;bs=s;tie=false}else if(s&&s===bs)tie=true;
  });
  return bs&&!tie?best:null;
}
function matchClient(tx){
  const h=bnorm(tx.cp);
  return DB.clients.find(c=>c.inn&&tx.inn&&c.inn.replace(/\D/g,'')===tx.inn)||DB.clients.find(c=>{const n=bnorm(c.name).split(' ').filter(x=>x.length>2);return n.length&&n.slice(0,2).every(x=>h.includes(x))})||null;
}
function guessTx(tx){
  const p=bnorm(tx.purpose), g={type:'skip',wid:'',oid:'',cat:'other',iid:'',dup:false};
  if(tx.out){
    const w=matchWorker(tx);
    if(w){g.type=/аванс/.test(p)?'advance':'salary';g.wid=w.id;const js=(w.oids||[]).filter(id=>{const o=by('objects',id);return o&&o.status!=='done'});
      g.oid=js.length===1?js[0]:(()=>{const ow=DB.objects.filter(o=>o.status==='active'&&workerJobBal(w,o.id).bal>0.5);return ow.length===1?ow[0].id:''})()}
    else {g.type='exp'; if(/(налог|усн|ндфл|страхов|взнос|фнс|пфр|сфр)/.test(p))g.cat='taxes'; else if(/(топлив|азс|бензин)/.test(p))g.cat='fuel'; else if(/(аренд)/.test(p))g.cat='rent'; else if(/(реклам|авито|яндекс)/.test(p))g.cat='ads'; else if(/(стройматериал|материал|смесь|плитк|гипсокартон|краск)/.test(p))g.cat='materials'}
  } else {
    g.type='inc';
    const m=tx.purpose.match(/сч[её]т[а-я]*\s*(?:№|n|no)?\s*([\wа-яА-Я\-\/]+)/i), inv=m?DB.invoices.find(i=>String(i.no)===m[1].replace(/[.,;]+$/,'')):null;
    if(inv){g.iid=inv.id;g.oid=inv.oid} else {const c=matchClient(tx); if(c){const js=DB.objects.filter(o=>o.cid===c.id&&(o.status==='active'||o.status==='quote'));if(js.length===1)g.oid=js[0].id}}
  }
  return g;
}
const bkey=tx=>`${tx.date}|${tx.amount}|${tx.out?'o':'i'}|${bnorm(tx.cp).slice(0,24)}|${tx.no}`;
/* ---------- review ---------- */
function bankReview(txs){
  const have=new Set([...DB.pays,...DB.expenses,...DB.incomes].map(x=>x.bk).filter(Boolean));
  const fresh=txs.filter(tx=>!have.has(bkey(tx))), skipped=txs.length-fresh.length;
  if(!fresh.length){toast(txs.length?t('Already imported earlier'):t('Nothing found in the file'));return}
  fresh.sort((a,b)=>a.date.localeCompare(b.date));
  const rows=fresh.map((tx,i)=>{
    const g=guessTx(tx);
    if(g.wid) g.dup=DB.pays.some(p=>p.wid===g.wid&&p.date===tx.date&&Math.abs(p.amount-tx.amount)<0.01&&!p.bk);
    else if(g.type==='exp') g.dup=DB.expenses.some(e=>e.date===tx.date&&Math.abs(e.amount-tx.amount)<0.01&&!e.bk);
    else if(g.type==='inc') g.dup=DB.incomes.some(e=>e.date===tx.date&&Math.abs(e.amount-tx.amount)<0.01&&!e.bk&&!g.iid);
    tx._g=g;
    const types=[['advance','Wage: advance'],['salary','Wage: salary'],['exp','Expense'],['inc','Income from client'],['skip','Skip']];
    const on=g.type!=='skip'&&!g.dup;
    return `<div class="brow" data-i="${i}" style="border-bottom:1px solid var(--line);padding:8px 0"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" class="bk-on"${on?' checked':''}><span><b class="${tx.out?'neg':'pos'}">${tx.out?'−':'+'}${fm(tx.amount)}</b> · ${fd(tx.date)}${g.dup?` <span class="neg">(${t('possible duplicate')})</span>`:''}<br><small>${esc(tx.cp)}${tx.purpose?' — '+esc(tx.purpose.slice(0,140)):''}</small></span></label>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px"><select class="bk-type">${types.map(([a,b])=>`<option value="${a}"${a===g.type?' selected':''}>${t(b)}</option>`).join('')}</select>
<select class="bk-w">${[['',t('Worker')],...DB.workers.map(w=>[w.id,w.name])].map(([a,b])=>`<option value="${esc(a)}"${a===g.wid?' selected':''}>${esc(b)}</option>`).join('')}</select>
<select class="bk-j">${[['',t('Job')+': '+t('General / overhead')],...DB.objects.map(o=>[o.id,o.name])].map(([a,b])=>`<option value="${esc(a)}"${a===g.oid?' selected':''}>${esc(b)}</option>`).join('')}</select>
<select class="bk-c">${CATS.map(([a,b])=>`<option value="${a}"${a===g.cat?' selected':''}>${t(b)}</option>`).join('')}</select></div></div>`}).join('');
  openForm({title:'Bank statement',fields:[],saveLabel:'Import selected',
    extra:`<p class="mut">${t('Found')}: ${fresh.length}${skipped?` · ${t('Already imported earlier')}: ${skipped}`:''}. ${t('Import hint')}</p><div style="max-height:55vh;overflow:auto">${rows}</div>`,
    after:f=>{const sync=r=>{const ty=$('.bk-type',r).value;$('.bk-w',r).style.display=(ty==='advance'||ty==='salary')?'':'none';$('.bk-c',r).style.display=ty==='exp'?'':'none';$('.bk-j',r).style.display=ty==='skip'?'none':''};
      $$('.brow',f).forEach(r=>{sync(r);$('.bk-type',r).onchange=()=>{sync(r);$('.bk-on',r).checked=$('.bk-type',r).value!=='skip'}})},
    onSave:(v,f)=>{
      const sel=$$('.brow',f).filter(r=>$('.bk-on',r).checked&&$('.bk-type',r).value!=='skip');
      if(sel.some(r=>['advance','salary'].includes($('.bk-type',r).value)&&!$('.bk-w',r).value)){toast(t('Choose a worker for every wage payment'));return false}
      let n=0,paidInv=0;
      sel.forEach(r=>{const tx=fresh[+r.dataset.i],ty=$('.bk-type',r).value,oid=$('.bk-j',r).value,bk=bkey(tx),note=tx.purpose.slice(0,120);
        if(ty==='advance'||ty==='salary') put('pays',{id:uid(),wid:$('.bk-w',r).value,kind:ty,amount:tx.amount,bank:tx.amount,cash:0,nc:1,date:tx.date,oid,note,bk});
        else if(ty==='exp') put('expenses',{id:uid(),date:tx.date,amount:tx.amount,cat:$('.bk-c',r).value,oid,supplier:tx.cp,desc:note,bk});
        else if(ty==='inc'){const g=tx._g,inv=g.iid?by('invoices',g.iid):null; put('incomes',{id:uid(),oid:inv?inv.oid:oid,date:tx.date,amount:tx.amount,note:inv?`${t('Invoice')} №${inv.no}`:(tx.cp+' '+note).slice(0,120),bk,iid:inv?inv.id:''}); if(inv&&!inv.paid){put('invoices',Object.assign({},inv,{paid:true,paidDate:tx.date}));paidInv++}}
        n++});
      toast(`${t('Records created')}: ${n}${paidInv?' · '+t('Invoice marked as paid')+': '+paidInv:''}`);
    }});
}
A.bankImport=()=>{
  const i=document.createElement('input');i.type='file';i.accept='.txt,.csv,.xlsx,.xls,.1c';
  i.onchange=async()=>{const f=i.files[0];if(!f)return;let txs=null;try{txs=await readStatement(f)}catch(e){console.error(e)}
    if(!txs){toast(t('Could not read the statement. Supported: 1C file (.txt), CSV, Excel (.xlsx).'));return} bankReview(txs)};
  i.click();
};
window.__bank={parse1C,parseTable,parseCSVText,bankReview,guessTx};
