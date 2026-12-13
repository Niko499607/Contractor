'use strict';
/* ================= v2.2: absence warnings when logging hours, backup check, reading copies hook ================= */
Object.assign(L,{
'has a day off or sick leave on':'отсутствует (выходной/больничный) в день','Absent':'Отсутствует','is out':'не работает','Sick leave':'Больничный','Day off requested':'Выходной по заявке',
'⚠ Hours saved for someone who is marked absent:':'⚠ Часы записаны человеку, у которого отмечено отсутствие:','waiting for your decision':'ждёт вашего решения',
'Check a backup file':'Проверить файл копии','Choose the backup file to check':'Выберите файл копии для проверки','Backup file is OK':'Файл копии в порядке','Backup file checked — nothing was changed in the app.':'Файл проверен — в приложении ничего не изменено.',
'Saved at':'Сохранён','Owner':'Владелец','In the file':'В файле','In the app now':'Сейчас в приложении','Workers':'Работники','Jobs':'Объекты','Clients':'Клиенты','Photos & scans':'Фото и сканы','Protected':'Защищён паролем','Yes':'Да','No':'Нет','Close':'Закрыть',
'Photos in the file are missing or damaged:':'Фото в файле отсутствуют или повреждены:','Newer than your data':'Новее, чем ваши данные','Older than your data':'Старее, чем ваши данные'
});
/* who is away on a date? approved = sure, pending = maybe */
function absOn(wid,date){const w=by('workers',wid);if(!w||!date)return null;return (w.leave||[]).find(x=>!x.del&&x.st!=='no'&&x.from<=date&&date<=x.to)||null}
function absTxt(x){return (x.type==='sick'?t('Sick leave'):t('Day off requested'))+(x.st==='ok'?'':' ('+t('waiting for your decision')+')')}
/* after any hours entry is saved for an absent worker — one warning that lists everyone */
(()=>{
  const _put=window.put; if(typeof _put!=='function')return;
  let pend=[],tm=0;
  window.put=function(col,rec){
    const r=_put.apply(this,arguments);
    try{ if(col==='time'&&rec&&rec.wid&&rec.date&&absOn(rec.wid,rec.date)){const w=by('workers',rec.wid);pend.push((w?w.name:'?')+' · '+fd(rec.date));clearTimeout(tm);tm=setTimeout(()=>{const u=[...new Set(pend)];pend=[];toast(t('⚠ Hours saved for someone who is marked absent:')+' '+u.join('; '),7000)},120)} }catch(e){}
    return r;
  };
})();
/* the "log hours for a day" sheet: show who is out right on the row, and update when the date changes */
(()=>{
  const _q=A.qHours; if(typeof _q!=='function')return;
  A.qHours=function(d){
    const r=_q.apply(this,arguments);
    setTimeout(()=>{
      const f=$('#mf'); if(!f||!f.elements||!f.elements.date)return;
      const mark=()=>{const dt=f.elements.date.value;$$('.prow',f).forEach(row=>{const i=row.querySelector('input[data-wid]');if(!i)return;row.querySelectorAll('.abs').forEach(x=>x.remove());const x=absOn(i.dataset.wid,dt);if(x){const b=row.querySelector('b');if(b){const s=document.createElement('span');s.className='abs chip warn';s.textContent='📅 '+absTxt(x);s.style.marginLeft='6px';b.after(s)}}})};
      mark(); f.elements.date.addEventListener('change',mark);
    },60);
    return r;
  };
})();
/* check a backup file without restoring it */
A.bkCheck=async()=>{
  const fs=await pickFiles('.json,application/json',false); if(!fs.length)return;
  const text=await fs[0].text(); let enc=false; try{enc=JSON.parse(text).app==='stroyka-enc'}catch(e){}
  const show=j=>{
    const cnt=db=>({w:(db.workers||[]).length,o:(db.objects||[]).length,c:(db.clients||[]).length,ph:(db.photos||[]).length,all:COLS.reduce((a,c)=>a+((db[c]||[]).length),0)});
    const a=cnt(j.db),b=cnt(DB),miss=(j.db.photos||[]).filter(p=>!(j.photos&&j.photos[p.id])).length;
    const row=(l,x,y)=>`<tr><td>${t(l)}</td><td class="r"><b>${x}</b></td><td class="r">${y}</td></tr>`;
    openForm({title:'Backup file is OK',saveLabel:'Close',fields:[],extra:`<p class="mut">${t('Backup file checked — nothing was changed in the app.')}</p><p>${t('Saved at')}: <b>${j.exported?new Date(j.exported).toLocaleString():'?'}</b><br>${t('Owner')}: <b>${esc(j.owner||'?')}</b><br>${t('Protected')}: <b>${enc?t('Yes'):t('No')}</b></p><table class="dt"><thead><tr><th></th><th>${t('In the file')}</th><th>${t('In the app now')}</th></tr></thead><tbody>${row('Workers',a.w,b.w)}${row('Jobs',a.o,b.o)}${row('Clients',a.c,b.c)}${row('records',a.all,b.all)}${row('Photos & scans',a.ph,b.ph)}</tbody></table>${miss?`<p class="bad">⚠ ${t('Photos in the file are missing or damaged:')} ${miss}</p>`:''}`,onSave:()=>{}});
  };
  const run=async pw=>{try{show(await readBackup(text,pw))}catch(e){toast(t(e.message==='badbk'||e.message==='needpw'?'Wrong backup password.':'This file is not a Foreman backup'))}};
  if(!enc)return run('');
  openForm({title:'Check a backup file',saveLabel:'Check a backup file',data:{},fields:[{k:'pw',l:'Password of the backup file',t:'pass'}],onSave:v=>{setTimeout(()=>run(v.pw),0)}});
};

/* ================= reading copies (EN / SR) of printed documents ================= */
Object.assign(L,{'Reading copy':'Копия для чтения','Edit text is only for the Russian version':'Правка текста — только в русской версии'});
const RC_NOTE={en:'Reading copy (English) — a translation for reference only. The Russian document is the official one.',sr:'Kopija za čitanje (srpski) — prevod samo radi informacije. Zvanični je ruski dokument.'};
(()=>{
  const _show=window.showDoc; if(typeof _show!=='function')return;
  window.showDoc=function(d){
    _show.apply(this,arguments); d._ru=null; d._lang='ru';
    const bar=document.querySelector('#docview .dv-bar'); if(!bar||typeof trDocHtml!=='function')return;
    const box=document.createElement('span'); box.className='lang rc noprint'; box.title=t('Reading copy');
    box.innerHTML=['ru','en','sr'].map(l=>`<button data-a="docLang" data-l="${l}" class="${l==='ru'?'on':''}">${l.toUpperCase()}</button>`).join('');
    const ttl=bar.querySelector('.dv-t'); if(ttl)ttl.after(box);
  };
  A.docLang=(dd,el)=>{
    const d=window.CUR,sh=$('#sheet'); if(!d||!sh)return; const L2=dd.l; if(L2===d._lang)return;
    sh.contentEditable='false'; sh.classList.remove('editing');
    if(d._lang==='ru') d._ru=sh.innerHTML;            /* keep manual edits of the Russian text */
    sh.innerHTML = L2==='ru' ? (d._ru||d.html) : `<p class="rcnote" style="border:1px solid #888;padding:3px 6px;font-size:11px;margin:0 0 8px"><i>${RC_NOTE[L2]}</i></p>`+trDocHtml(d._ru||d.html,L2);
    d._lang=L2;
    document.querySelectorAll('#docview .lang.rc button').forEach(b=>b.classList.toggle('on',b.dataset.l===L2));
    const ed=document.querySelector('#docview [data-a=docEdit]'); if(ed){ed.disabled=L2!=='ru';ed.style.opacity=L2==='ru'?'':'.4'}
    const dtl=document.querySelector('#docview .dv-t'); if(dtl)dtl.textContent=L2==='ru'?d.title:trDocTitle(d.title,L2);
  };
})();
