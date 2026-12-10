'use strict';
/* Прораб — приложение работника. Отдельное и ограниченное: только то, что прораб прислал этому человеку по ссылке. */
const KEY='wk_v1';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)}, today=()=>iso(new Date());
const fd=s=>s?s.split('-').reverse().join('.'):'';const dts=x=>new Date(x).toLocaleDateString(LOCALE[S.lang]||'ru-RU');
const fm=n=>(+n||0).toLocaleString(LOCALE[S.lang]||'ru-RU',{maximumFractionDigits:2})+' ₽';
const dleft=s=>Math.round((new Date(s+'T12:00:00')-new Date(today()+'T12:00:00'))/864e5);
let S={sheets:[],conf:[],cur:'',tab:'home',lang:'ru',langSet:0,req:[]};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.sheets)S=Object.assign(S,r)}catch(e){}

/* ---------- языки: ru / en / sr (latinica) ---------- */
const D={
ru:{},
en:{
'Приложение подключено. Здесь ваши объекты, выданный инструмент, сроки документов и выплаты.':'App connected. Here are your jobs, tools issued to you, document deadlines and payments.',
'Вас назначили на объект: ':'You were assigned to a job: ','Вы больше не назначены на объект: ':'You are no longer assigned to: ','Вам выдали: ':'Issued to you: ','Снято с вас: ':'Returned by you: ','Новая выплата: ':'New payment: ','Новое сообщение от прораба':'New message from the foreman',
'Не удалось сохранить: память заполнена':'Could not save: storage is full','Ссылка повреждена или неполная. Попросите прораба отправить её снова.':'The link is damaged or incomplete. Ask the foreman to send it again.','Данные обновлены':'Data updated','Приложение подключено':'App connected',
'Главная':'Home','Выплаты':'Payments','Объекты':'Jobs','Вещи':'Tools','Документы':'Documents',
'Аванс':'Advance','Зарплата':'Salary','Премия':'Bonus','Выплата':'Payment','исправно':'good','требует ремонта':'needs repair','сломано':'broken','утеряно':'lost',
'Медосмотр':'Medical check','Патент':'Work patent','Миграционный учёт':'Migration registration','Паспорт':'Passport','Полис ДМС':'Health insurance',
'Трудовой договор':'Employment contract','Приказ о приёме':'Hire order','Срочный трудовой договор':'Fixed-term contract','Договор ГПХ':'Civil-law contract','Разовое / временное соглашение':'One-off / temporary agreement','Другой документ':'Other document',
'срок истёк {0} дн. назад ({1})':'expired {0} days ago ({1})','истекает через {0} дн. ({1})':'expires in {0} days ({1})','Нет записи об инструктаже по охране труда — уточните у прораба':'No record of a safety briefing — ask the foreman','Инструктаж по охране труда был {0} — пора пройти повторный':'Last safety briefing was {0} — a repeat one is due',
'Здесь пока пусто.':'Nothing here yet.','Попросите прораба прислать вам ссылку на ваше приложение и откройте её на этом телефоне.':'Ask the foreman to send you the link to your app and open it on this phone.','приложение работника':'worker app',
'Данные обновлялись {0} дн. назад. Попросите прораба прислать свежую ссылку — объекты и выплаты могли измениться.':'Data was last updated {0} days ago. Ask the foreman for a fresh link — jobs and payments may have changed.',
'Сообщение от прораба':'Message from the foreman','💵 Выплат наличными, которые нужно подтвердить: ':'💵 Cash payments you need to confirm: ','Подтвердить':'Confirm','Мои объекты':'My jobs','адрес не указан':'no address','Пока не назначены.':'None assigned yet.','Что нового':'What’s new','Связь':'Contact','Позвонить':'Call','прораб':'foreman',
'Баланс':'Balance','Вам должны: ':'You are owed: ','Выдано сверх заработанного: ':'Paid beyond earned: ','через банк ':'by bank ','наличными ':'in cash ',
'✓ наличные подтверждены':'✓ cash confirmed','отправлено прорабу, ждёт подтверждения':'sent to foreman, awaiting acceptance','нужно подтвердить':'needs confirmation','Подтвердить получение {0}':'Confirm receiving {0}','Отправить файл ещё раз':'Send the file again','Выплат пока нет.':'No payments yet.',
'Наличные вы подтверждаете подписью на экране. Файл подтверждения нужно отправить прорабу (Telegram, WhatsApp).':'You confirm cash with your signature on the screen. The confirmation file must be sent to the foreman (Telegram, WhatsApp).',
'🗺 На карте':'🗺 On the map','Начало: ':'Start: ',' · Окончание по плану: ':' · Planned end: ','Вы пока не назначены на объекты.':'You are not assigned to any jobs yet.','Мои выходы':'My work days','дн.':'d.',
'Выдано мне':'Issued to me','выдано ':'issued ','Если что-то сломалось или потерялось — сообщите прорабу.':'If something is broken or lost, tell the foreman.','Вам ничего не выдано.':'Nothing is issued to you.',
'Мои документы':'My documents','Документы не внесены.':'No documents entered.',' (бессрочно)':' (open-ended)','истёк':'expired','Сроки':'Deadlines','Нет данных.':'No data.','ок':'ok','Инструктаж по охране труда':'Safety briefing','Последний: ':'Latest: ','Записи нет':'No record',
'обновлено ':'updated ','Дни':'Days off','Отпроситься':'Request time off','Выходной / отгул':'Day off','Болезнь':'Sick','С':'From','По':'To','Причина / комментарий (по желанию)':'Reason / comment (optional)','Отправить прорабу':'Send to foreman','Мои заявки':'My requests','Заявок пока нет.':'No requests yet.','Отправлена':'Sent','Одобрено':'Approved','Отклонено':'Declined','Отменена':'Cancelled','Отменить заявку':'Cancel request','Отправить ещё раз':'Send again','Укажите даты: «по» не раньше «с».':'Pick dates: “To” can’t be before “From”.','Заявка сохранена — отправьте файл прорабу':'Request saved — send the file to the foreman','Заявка отправлена':'Request sent','Если вы заболели прямо сегодня — лучше ещё и позвонить прорабу.':'If you are sick today, please also call the foreman.','Заявки не подтверждаются автоматически: ждите ответа прораба. Ответ появится здесь после обновления ссылки.':'Requests are not approved automatically: wait for the foreman’s reply. The reply appears here after you get a fresh link.','Подтверждение получения':'Receipt confirmation','Подтверждение получения наличных':'Cash receipt confirmation','Я, <b>{0}</b>, подтверждаю, что получил(а) наличными <b>{1}</b> от «{2}» ({3} от {4}).':'I, <b>{0}</b>, confirm that I received <b>{1}</b> in cash from “{2}” ({3} of {4}).',
'Распишитесь пальцем:':'Sign with your finger:','Очистить подпись':'Clear signature','📷 Добавить фото (по желанию)':'📷 Add a photo (optional)','Комментарий (по желанию)':'Comment (optional)','Подтвердить и отправить прорабу':'Confirm and send to foreman','Отмена':'Cancel',
'Фото добавлено ✓':'Photo added ✓','Не удалось прочитать фото':'Could not read the photo','Подтверждение получения':'Receipt confirmation','Сначала распишитесь на экране':'Please sign on the screen first','Файл сохранён — отправьте его прорабу':'File saved — send it to the foreman','Отправлено':'Sent','Язык':'Language'
},
sr:{
'Приложение подключено. Здесь ваши объекты, выданный инструмент, сроки документов и выплаты.':'Aplikacija je povezana. Ovde su vaši objekti, izdati alat, rokovi dokumenata i isplate.',
'Вас назначили на объект: ':'Raspoređeni ste na objekat: ','Вы больше не назначены на объект: ':'Više niste raspoređeni na objekat: ','Вам выдали: ':'Izdato vama: ','Снято с вас: ':'Vraćeno: ','Новая выплата: ':'Nova isplata: ','Новое сообщение от прораба':'Nova poruka od poslovođe',
'Не удалось сохранить: память заполнена':'Čuvanje nije uspelo: memorija je puna','Ссылка повреждена или неполная. Попросите прораба отправить её снова.':'Link je oštećen ili nepotpun. Zamolite poslovođu da ga ponovo pošalje.','Данные обновлены':'Podaci su ažurirani','Приложение подключено':'Aplikacija je povezana',
'Главная':'Početna','Выплаты':'Isplate','Объекты':'Objekti','Вещи':'Alat','Документы':'Dokumenta',
'Аванс':'Avans','Зарплата':'Plata','Премия':'Premija','Выплата':'Isplata','исправно':'ispravno','требует ремонта':'treba popravku','сломано':'pokvareno','утеряно':'izgubljeno',
'Медосмотр':'Lekarski pregled','Патент':'Radna dozvola (patent)','Миграционный учёт':'Prijava boravka','Паспорт':'Pasoš','Полис ДМС':'Zdravstveno osiguranje',
'Трудовой договор':'Ugovor o radu','Приказ о приёме':'Nalog o prijemu','Срочный трудовой договор':'Ugovor o radu na određeno','Договор ГПХ':'Ugovor o delu','Разовое / временное соглашение':'Jednokratni / privremeni sporazum','Другой документ':'Drugi dokument',
'срок истёк {0} дн. назад ({1})':'istekao pre {0} dana ({1})','истекает через {0} дн. ({1})':'ističe za {0} dana ({1})','Нет записи об инструктаже по охране труда — уточните у прораба':'Nema zapisa o obuci iz zaštite na radu — pitajte poslovođu','Инструктаж по охране труда был {0} — пора пройти повторный':'Poslednja obuka iz zaštite na radu: {0} — vreme je za ponovnu',
'Здесь пока пусто.':'Ovde još nema ničega.','Попросите прораба прислать вам ссылку на ваше приложение и откройте её на этом телефоне.':'Zamolite poslovođu da vam pošalje link do vaše aplikacije i otvorite ga na ovom telefonu.','приложение работника':'aplikacija za radnika',
'Данные обновлялись {0} дн. назад. Попросите прораба прислать свежую ссылку — объекты и выплаты могли измениться.':'Podaci su poslednji put ažurirani pre {0} dana. Zamolite poslovođu za novi link — objekti i isplate su se možda promenili.',
'Сообщение от прораба':'Poruka od poslovođe','💵 Выплат наличными, которые нужно подтвердить: ':'💵 Isplate u gotovini koje treba potvrditi: ','Подтвердить':'Potvrdi','Мои объекты':'Moji objekti','адрес не указан':'adresa nije navedena','Пока не назначены.':'Još niste raspoređeni.','Что нового':'Šta je novo','Связь':'Kontakt','Позвонить':'Pozovi','прораб':'poslovođa',
'Баланс':'Stanje','Вам должны: ':'Duguju vam: ','Выдано сверх заработанного: ':'Isplaćeno više od zarađenog: ','через банк ':'preko banke ','наличными ':'u gotovini ',
'✓ наличные подтверждены':'✓ gotovina potvrđena','отправлено прорабу, ждёт подтверждения':'poslato poslovođi, čeka potvrdu','нужно подтвердить':'treba potvrditi','Подтвердить получение {0}':'Potvrdi prijem {0}','Отправить файл ещё раз':'Pošalji fajl ponovo','Выплат пока нет.':'Još nema isplata.',
'Наличные вы подтверждаете подписью на экране. Файл подтверждения нужно отправить прорабу (Telegram, WhatsApp).':'Gotovinu potvrđujete potpisom na ekranu. Fajl potvrde treba poslati poslovođi (Telegram, WhatsApp).',
'🗺 На карте':'🗺 Na mapi','Начало: ':'Početak: ',' · Окончание по плану: ':' · Planirani završetak: ','Вы пока не назначены на объекты.':'Još niste raspoređeni ni na jedan objekat.','Мои выходы':'Moji radni dani','дн.':'dana',
'Выдано мне':'Izdato meni','выдано ':'izdato ','Если что-то сломалось или потерялось — сообщите прорабу.':'Ako se nešto pokvari ili izgubi — javite poslovođi.','Вам ничего не выдано.':'Ništa vam nije izdato.',
'Мои документы':'Moja dokumenta','Документы не внесены.':'Nema unetih dokumenata.',' (бессрочно)':' (neograničeno)','истёк':'istekao','Сроки':'Rokovi','Нет данных.':'Nema podataka.','ок':'ok','Инструктаж по охране труда':'Obuka iz zaštite na radu','Последний: ':'Poslednja: ','Записи нет':'Nema zapisa',
'обновлено ':'ažurirano ','Дни':'Slobodni dani','Отпроситься':'Zatraži slobodan dan','Выходной / отгул':'Slobodan dan','Болезнь':'Bolovanje','С':'Od','По':'Do','Причина / комментарий (по желанию)':'Razlog / komentar (opciono)','Отправить прорабу':'Pošalji poslovođi','Мои заявки':'Moji zahtevi','Заявок пока нет.':'Još nema zahteva.','Отправлена':'Poslato','Одобрено':'Odobreno','Отклонено':'Odbijeno','Отменена':'Otkazano','Отменить заявку':'Otkaži zahtev','Отправить ещё раз':'Pošalji ponovo','Укажите даты: «по» не раньше «с».':'Izaberite datume: „Do“ ne može biti pre „Od“.','Заявка сохранена — отправьте файл прорабу':'Zahtev je sačuvan — pošaljite fajl poslovođi','Заявка отправлена':'Zahtev je poslat','Если вы заболели прямо сегодня — лучше ещё и позвонить прорабу.':'Ako ste se razboleli danas — pozovite i poslovođu.','Заявки не подтверждаются автоматически: ждите ответа прораба. Ответ появится здесь после обновления ссылки.':'Zahtevi se ne odobravaju automatski: sačekajte odgovor poslovođe. Odgovor se pojavljuje ovde nakon novog linka.','Подтверждение получения наличных':'Potvrda prijema gotovine','Я, <b>{0}</b>, подтверждаю, что получил(а) наличными <b>{1}</b> от «{2}» ({3} от {4}).':'Ja, <b>{0}</b>, potvrđujem da sam primio/la u gotovini <b>{1}</b> od „{2}“ ({3} od {4}).',
'Распишитесь пальцем:':'Potpišite se prstom:','Очистить подпись':'Obriši potpis','📷 Добавить фото (по желанию)':'📷 Dodaj fotografiju (opciono)','Комментарий (по желанию)':'Komentar (opciono)','Подтвердить и отправить прорабу':'Potvrdi i pošalji poslovođi','Отмена':'Otkaži',
'Фото добавлено ✓':'Fotografija dodata ✓','Не удалось прочитать фото':'Fotografija se ne može pročitati','Подтверждение получения':'Potvrda prijema','Сначала распишитесь на экране':'Prvo se potpišite na ekranu','Файл сохранён — отправьте его прорабу':'Fajl je sačuvan — pošaljite ga poslovođi','Отправлено':'Poslato','Язык':'Jezik'
}};
const UNIT={hour:['ч','h','č'],day:['дн.','d.','dana'],month:['дн.','d.','dana'],lump:['дн.','d.','dana'],piece:['шт.','pcs','kom'],m2:['м²','m²','m²']};
const LOCALE={ru:'ru-RU',en:'en-GB',sr:'sr-Latn-RS'};
const T=(k,...a)=>{let v=((D[S.lang]||{})[k])||k;a.forEach((x,i)=>v=v.split('{'+i+'}').join(x));return v};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(T('Не удалось сохранить: память заполнена'))}};
let _tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(_tt);_tt=setTimeout(()=>e.classList.remove('on'),3000)}
const b64u=s=>s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4);

/* ---------- приём ссылки ---------- */
async function unpack(p){
  const tag=p[0],bin=atob(b64u(p.slice(1))),u8=Uint8Array.from(bin,c=>c.charCodeAt(0));let bytes=u8;
  if(tag==='z'){const ds=new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(ds).arrayBuffer())}
  return JSON.parse(new TextDecoder().decode(bytes));
}
const jkey=(a,f)=>new Map((a||[]).map(x=>[f(x),x]));
function diffNews(o,n){
  const out=[],ts=new Date().toISOString(),add=(k,p,x)=>out.push({k,p,x,ts});
  const oj=jkey(o.jobs,x=>x.id),nj=jkey(n.jobs,x=>x.id);
  nj.forEach((x,id)=>{if(!oj.has(id))add('Вас назначили на объект: ','',x.n+(x.a?' ('+x.a+')':''))});oj.forEach((x,id)=>{if(!nj.has(id))add('Вы больше не назначены на объект: ','',x.n)});
  const oi=jkey(o.inv,x=>x.n+'|'+x.sn),ni=jkey(n.inv,x=>x.n+'|'+x.sn);
  ni.forEach((x,k)=>{if(!oi.has(k))add('Вам выдали: ','',x.n)});oi.forEach((x,k)=>{if(!ni.has(k))add('Снято с вас: ','',x.n)});
  const op=new Set((o.pays||[]).map(x=>x.id));(n.pays||[]).forEach(x=>{if(!op.has(x.id))add('Новая выплата: ','',fm(x.t)+' ('+fd(x.d)+')')});
  if((n.msg||'')&&n.msg!==(o.msg||''))add('Новое сообщение от прораба','','');
  return out;
}
async function ingest(){
  const m=/[#&]d=([^&]+)/.exec(location.hash); if(!m)return;
  try{
    const n=await unpack(m[1]); if(!n||n.v!==1||!n.wid||!n.bid||!n.sec)throw new Error('format');
    const key=n.bid+':'+n.wid, i=S.sheets.findIndex(x=>x.key===key), old=i>=0?S.sheets[i]:null;
    const news=old?[...diffNews(old.snap,n),...(old.news||[])].slice(0,25):[{k:'hi',p:'Приложение подключено. Здесь ваши объекты, выданный инструмент, сроки документов и выплаты.',x:'',ts:new Date().toISOString()}];
    const sh={key,snap:n,recv:new Date().toISOString(),news,seen:old?old.seen:''};
    if(i>=0)S.sheets[i]=sh;else S.sheets.push(sh); S.cur=key; if(!S.langSet){S.lang=n.lg||'ru';S.langSet=1} save(); toast(T(old?'Данные обновлены':'Приложение подключено'));
  }catch(e){console.error(e);toast(T('Ссылка повреждена или неполная. Попросите прораба отправить её снова.'))}
  history.replaceState(null,'',location.pathname);
}
const cur=()=>S.sheets.find(x=>x.key===S.cur)||S.sheets[0];

/* ---------- экраны ---------- */
const TABS=[['home','🏠','Главная'],['pay','💵','Выплаты'],['jobs','🏗','Объекты'],['inv','🧰','Вещи'],['docs','📄','Документы'],['lv','📅','Дни']];
const KIND={advance:'Аванс',salary:'Зарплата',bonus:'Премия'};
const ST={ok:'исправно',repair:'требует ремонта',broken:'сломано',lost:'утеряно'};
const EXPL={med:'Медосмотр',patent:'Патент',mig:'Миграционный учёт',pass:'Паспорт',ins:'Полис ДМС'};
const DOCL={emp:'Трудовой договор',order:'Приказ о приёме',fixed:'Срочный трудовой договор',gph:'Договор ГПХ',once:'Разовое / временное соглашение',other:'Другой документ'};
const dname=d=>d.ty==='other'&&d.l?d.l:T(DOCL[d.ty]||'Другой документ');
const uname=u=>(UNIT[u]||UNIT.hour)[['ru','en','sr'].indexOf(S.lang)];
function warnings(s){
  const w=[],n=s.snap;
  const chk=(l,d)=>{if(!d)return;const k=dleft(d);if(k<0)w.push(['',l+': '+T('срок истёк {0} дн. назад ({1})',-k,fd(d))]);else if(k<=30)w.push(['w',l+': '+T('истекает через {0} дн. ({1})',k,fd(d))])};
  (n.exp||[]).forEach(x=>chk(T(EXPL[x.k]||x.k),x.d)); (n.docs||[]).forEach(x=>chk(dname(x)+(x.no?' № '+x.no:''),x.t));
  if(!n.br)w.push(['w',T('Нет записи об инструктаже по охране труда — уточните у прораба')]);else if(dleft(n.br)<-180)w.push(['w',T('Инструктаж по охране труда был {0} — пора пройти повторный',fd(n.br))]);
  return w;
}
const pending=s=>(s.snap.pays||[]).filter(p=>p.cn&&!p.cc&&!S.conf.some(c=>c.key===s.key&&c.pid===p.id));
function render(){
  const s=cur(),app=$('#app');
  const langSel=`<select class="lang" onchange="S.lang=this.value;S.langSet=1;save();render()" aria-label="${T('Язык')}">${[['ru','RU'],['en','EN'],['sr','SR']].map(([k,l])=>`<option value="${k}"${S.lang===k?' selected':''}>${l}</option>`).join('')}</select>`;
  if(!s){app.innerHTML=`<header><div class="hh"><div><b>Прораб</b><small>${T('приложение работника')}</small></div>${langSel}</div></header><main><div class="card empty">${T('Здесь пока пусто.')}<br><br>${T('Попросите прораба прислать вам ссылку на ваше приложение и откройте её на этом телефоне.')}</div></main>`;return}
  const n=s.snap, age=Math.floor((Date.now()-new Date(s.recv).getTime())/864e5);
  const sel=S.sheets.length>1?`<select onchange="S.cur=this.value;save();render()" style="margin-top:6px">${S.sheets.map(x=>`<option value="${esc(x.key)}"${x.key===s.key?' selected':''}>${esc(x.snap.co||'Прораб')} — ${esc(x.snap.name)}</option>`).join('')}</select>`:'';
  let body='';
  if(S.tab==='home'){
    const pn=pending(s), ws=warnings(s), news=(s.news||[]).slice(0,8);
    body=(age>=7?`<div class="alert w">${T('Данные обновлялись {0} дн. назад. Попросите прораба прислать свежую ссылку — объекты и выплаты могли измениться.',age)}</div>`:'')
     +(n.msg?`<div class="card"><h3>${T('Сообщение от прораба')}</h3><div>${esc(n.msg).replace(/\n/g,'<br>')}</div></div>`:'')
     +(pn.length?`<div class="alert">${T('💵 Выплат наличными, которые нужно подтвердить: ')}<b>${pn.length}</b> <div class="quick"><button class="btn pri" onclick="S.tab='pay';render()">${T('Подтвердить')}</button></div></div>`:'')
     +ws.map(([c,t])=>`<div class="alert ${c}">${esc(t)}</div>`).join('')
     +(n.jobs&&n.jobs.length?`<div class="card"><h3>${T('Мои объекты')}</h3>${n.jobs.map(j=>`<div class="row"><div><b>${esc(j.n)}</b><small>${esc(j.a||T('адрес не указан'))}</small></div></div>`).join('')}</div>`:`<div class="card"><h3>${T('Мои объекты')}</h3><p class="mut">${T('Пока не назначены.')}</p></div>`)
     +(news.length?`<div class="card"><h3>${T('Что нового')}</h3>${news.map(x=>`<div class="row"><div>${esc(T(x.p)+x.x)}<small>${dts(x.ts)}</small></div></div>`).join('')}</div>`:'')
     +(n.ph?`<div class="card"><h3>${T('Связь')}</h3><a class="btn big" href="tel:${esc(n.ph)}">📞 ${T('Позвонить')}: ${esc(n.co||T('прораб'))} ${esc(n.ph)}</a></div>`:'');
  }
  if(S.tab==='pay'){
    const pays=n.pays||[];
    body=(n.bal!=null?`<div class="card"><h3>${T('Баланс')}</h3><b class="${n.bal>0?'warnt':''}">${T(n.bal>=0?'Вам должны: ':'Выдано сверх заработанного: ')}${fm(Math.abs(n.bal))}</b></div>`:'')
     +(pays.length?pays.map(p=>{const sent=S.conf.find(c=>c.key===s.key&&c.pid===p.id);
       const st=p.c>0?(p.cc?`<span class="chip ok">${T('✓ наличные подтверждены')} ${p.cc.length>2?fd(p.cc.slice(0,10)):''}</span>`:sent?`<span class="chip w">${T('отправлено прорабу, ждёт подтверждения')}</span>`:p.cn?`<span class="chip w">${T('нужно подтвердить')}</span>`:''):'';
       return `<div class="card"><div class="row" style="border:0;padding:0"><div><b>${T(KIND[p.k]||'Выплата')}</b> · ${fd(p.d)}<small>${esc(p.o||'')}</small><small>${p.b>0?'🏦 '+T('через банк ')+fm(p.b):''}${p.b>0&&p.c>0?' · ':''}${p.c>0?'💵 '+T('наличными ')+fm(p.c):''}</small></div><div><b>${fm(p.t)}</b></div></div><div>${st}</div>${p.cn&&!p.cc&&!sent?`<div class="quick"><button class="btn pri" onclick="confirmPay('${esc(p.id)}')">${T('Подтвердить получение {0}',fm(p.c))}</button></div>`:''}${sent&&!p.cc?`<div class="quick"><button class="btn" onclick="resend('${esc(p.id)}')">${T('Отправить файл ещё раз')}</button></div>`:''}</div>`}).join(''):`<div class="card empty">${T('Выплат пока нет.')}</div>`)
     +`<p class="mut">${T('Наличные вы подтверждаете подписью на экране. Файл подтверждения нужно отправить прорабу (Telegram, WhatsApp).')}</p>`;
  }
  if(S.tab==='jobs'){
    body=((n.jobs||[]).length?n.jobs.map(j=>`<div class="card"><h3>${esc(j.n)}</h3><div>${esc(j.a||T('адрес не указан'))}</div>${j.a?`<div class="quick"><a class="btn" target="_blank" rel="noopener" href="https://yandex.ru/maps/?text=${encodeURIComponent(j.a)}">${T('🗺 На карте')}</a></div>`:''}<small class="mut">${j.s?T('Начало: ')+fd(j.s):''}${j.e?T(' · Окончание по плану: ')+fd(j.e):''}</small></div>`).join(''):`<div class="card empty">${T('Вы пока не назначены на объекты.')}</div>`)
     +((n.hrs||[]).length?`<div class="card"><h3>${T('Мои выходы')}</h3>${n.hrs.map(h=>`<div class="row"><div>${h.m.slice(5)}.${h.m.slice(0,4)}</div><div><b>${h.d} ${T('дн.')}</b> · ${h.u} ${uname(h.up)}</div></div>`).join('')}</div>`:'');
  }
  if(S.tab==='inv'){
    body=(n.inv||[]).length?`<div class="card"><h3>${T('Выдано мне')}</h3>${n.inv.map(i=>`<div class="row"><div><b>${esc(i.n)}${i.q>1?' × '+i.q:''}</b><small>${i.sn?'№ '+esc(i.sn)+' · ':''}${i.d?T('выдано ')+fd(i.d):''}</small></div><div><span class="chip ${i.st==='ok'?'ok':'w'}">${T(ST[i.st]||'исправно')}</span></div></div>`).join('')}</div><p class="mut">${T('Если что-то сломалось или потерялось — сообщите прорабу.')}</p>`:`<div class="card empty">${T('Вам ничего не выдано.')}</div>`;
  }
  if(S.tab==='docs'){
    const chip=k=>k!=null&&k<0?`<span class="chip w">${T('истёк')}</span>`:k!=null&&k<=30?`<span class="chip w">${k} ${T('дн.')}</span>`:'';
    body=`<div class="card"><h3>${T('Мои документы')}</h3>${(n.docs||[]).length?n.docs.map(d=>{const k=d.t?dleft(d.t):null;return `<div class="row"><div><b>${esc(dname(d))}</b><small>${d.no?'№ '+esc(d.no)+' · ':''}${d.f?fd(d.f):''}${d.t?' → '+fd(d.t):T(' (бессрочно)')}</small></div><div>${chip(k)}</div></div>`}).join(''):`<p class="mut">${T('Документы не внесены.')}</p>`}</div>`
     +`<div class="card"><h3>${T('Сроки')}</h3>${(n.exp||[]).length?n.exp.map(x=>{const k=dleft(x.d);return `<div class="row"><div><b>${T(EXPL[x.k]||x.k)}</b><small>→ ${fd(x.d)}</small></div><div>${k<=30?chip(k):`<span class="chip ok">${T('ок')}</span>`}</div></div>`}).join(''):`<p class="mut">${T('Нет данных.')}</p>`}</div>`
     +`<div class="card"><h3>${T('Инструктаж по охране труда')}</h3>${n.br?T('Последний: ')+fd(n.br):`<span class="warnt">${T('Записи нет')}</span>`}</div>`;
  }
  if(S.tab==='lv'){
    const mine=(S.req||[]).filter(r=>r.key===s.key).sort((a,b)=>b.from.localeCompare(a.from)), dec=new Map((n.lv||[]).map(x=>[x.id,x]));
    const stt=r=>{if(r.del)return ['<span class="chip">'+T('Отменена')+'</span>',0];const d=dec.get(r.id);return d&&d.st==='ok'?['<span class="chip ok">'+T('Одобрено')+'</span>',0]:d&&d.st==='no'?['<span class="chip w">'+T('Отклонено')+'</span>',0]:['<span class="chip w">'+T('Отправлена')+'</span>',1]};
    body=`<div class="card"><h3>${T('Отпроситься')}</h3><div class="quick" style="margin:0 0 8px"><label class="btn"><input type="radio" name="lt" value="off" checked> ${T('Выходной / отгул')}</label><label class="btn"><input type="radio" name="lt" value="sick"> ${T('Болезнь')}</label></div>
<div style="display:flex;gap:8px"><label style="flex:1">${T('С')}<input type="date" id="lf" value="${today()}" min="${today()}" style="width:100%;font:inherit;padding:8px"></label><label style="flex:1">${T('По')}<input type="date" id="lt2" value="${today()}" min="${today()}" style="width:100%;font:inherit;padding:8px"></label></div>
<input type="text" id="lnote" placeholder="${T('Причина / комментарий (по желанию)')}" style="margin:8px 0"><button class="btn pri big" onclick="sendLeave()">${T('Отправить прорабу')}</button><p class="mut">${T('Если вы заболели прямо сегодня — лучше ещё и позвонить прорабу.')}</p></div>
<div class="card"><h3>${T('Мои заявки')}</h3>${mine.length?mine.map(r=>{const [c,open]=stt(r),past=r.to<today();return `<div class="row"><div><b>${fd(r.from)}${r.to!==r.from?' → '+fd(r.to):''}</b><small>${T(r.type==='sick'?'Болезнь':'Выходной / отгул')}${r.note?' · '+esc(r.note):''}</small>${!r.del&&!past?`<div class="quick"><button class="btn" onclick="cancelLeave('${r.id}')">${T('Отменить заявку')}</button>${open?`<button class="btn" onclick="resendLeave('${r.id}')">${T('Отправить ещё раз')}</button>`:''}</div>`:''}</div><div>${c}</div></div>`}).join(''):`<p class="mut">${T('Заявок пока нет.')}</p>`}</div><p class="mut">${T('Заявки не подтверждаются автоматически: ждите ответа прораба. Ответ появится здесь после обновления ссылки.')}</p>`;
  }
  app.innerHTML=`<header><div class="hh"><div><b>${esc(n.name)}</b><small>${esc(n.role||'')}${n.role&&n.co?' · ':''}${esc(n.co||'')} · ${T('обновлено ')}${dts(s.recv)}</small></div>${langSel}</div>${sel}</header><main>${body}</main><nav>${TABS.map(([k,i,l])=>`<button class="${S.tab===k?'on':''}" onclick="S.tab='${k}';render();scrollTo(0,0)"><i>${i}</i>${T(l)}</button>`).join('')}</nav>`;
}

/* ---------- подтверждение наличных ---------- */
async function hmac(secret,s){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const u=new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(s)));let b='';u.forEach(x=>b+=String.fromCharCode(x));return btoa(b)}
function shrink(file,max,q){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',q))};img.onerror=()=>rej(new Error('img'));img.src=u})}
let SIGN={n:0}, PHOTO='';
function closeSheet(){$('#sheet').className='';$('#sheet').innerHTML=''}
window.confirmPay=pid=>{
  const s=cur(),p=(s.snap.pays||[]).find(x=>x.id===pid); if(!p)return; SIGN={n:0}; PHOTO='';
  $('#sheet').innerHTML=`<div class="bk" onclick="closeSheet()"></div><div class="sh"><h3>${T('Подтверждение получения наличных')}</h3>
<p>${T('Я, <b>{0}</b>, подтверждаю, что получил(а) наличными <b>{1}</b> от «{2}» ({3} от {4}).',esc(s.snap.name),fm(p.c),esc(s.snap.co||T('прораб')),T(KIND[p.k]||'Выплата'),fd(p.d))}</p>
<p class="mut" style="margin-bottom:4px">${T('Распишитесь пальцем:')}</p><canvas class="sig" id="sig"></canvas>
<div class="quick"><button class="btn" onclick="clearSig()">${T('Очистить подпись')}</button><label class="btn">${T('📷 Добавить фото (по желанию)')}<input type="file" accept="image/*" capture="environment" hidden onchange="onPhoto(this)"></label></div><p id="phs" class="mut"></p>
<input type="text" id="cnote" placeholder="${T('Комментарий (по желанию)')}" style="margin:6px 0 12px">
<button class="btn pri big" onclick="sendConf('${esc(pid)}')">${T('Подтвердить и отправить прорабу')}</button><div class="quick"><button class="btn" onclick="closeSheet()">${T('Отмена')}</button></div></div>`;
  $('#sheet').className='on'; initSig();
};
function initSig(){
  const c=$('#sig'),r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.scale(d,d);x.lineWidth=2.4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#111';
  let down=false,lx=0,ly=0;const pt=e=>{const b=c.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);down=true;[lx,ly]=pt(e);x.beginPath();x.arc(lx,ly,1.2,0,7);x.fill();SIGN.n+=1};
  c.onpointermove=e=>{if(!down)return;const [px,py]=pt(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();SIGN.n+=1;lx=px;ly=py};
  c.onpointerup=c.onpointercancel=()=>{down=false};
}
window.clearSig=()=>{const c=$('#sig'),x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.restore();SIGN.n=0};
window.onPhoto=async el=>{if(!el.files[0])return;try{PHOTO=await shrink(el.files[0],900,.6);$('#phs').textContent=T('Фото добавлено ✓')}catch(e){toast(T('Не удалось прочитать фото'))}};
window.closeSheet=closeSheet;
async function buildFile(s,items){return {app:'foreman-wconf',v:1,bid:s.snap.bid,wid:s.snap.wid,name:s.snap.name,items}}
async function deliver(obj,name){
  const file=new File([JSON.stringify(obj)],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:T('Подтверждение получения')});return 'shared'}catch(e){if(e&&e.name==='AbortError')return 'cancel'}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return 'downloaded';
}
window.sendConf=async pid=>{
  const s=cur(),p=(s.snap.pays||[]).find(x=>x.id===pid); if(SIGN.n<6){toast(T('Сначала распишитесь на экране'));return}
  const sig=$('#sig').toDataURL('image/png'), ts=new Date().toISOString(), note=$('#cnote').value.trim();
  const it={pid,amt:p.c,ts,sig,photo:PHOTO||'',note}; it.mac=await hmac(s.snap.sec,[s.snap.bid,s.snap.wid,pid,p.c,ts,sig.length].join('|'));
  const r=await deliver(await buildFile(s,[it]),`podtverzhdenie-${pid}.json`); if(r==='cancel')return;
  S.conf.push({key:s.key,pid,ts,item:it}); save(); closeSheet(); render(); toast(T(r==='downloaded'?'Файл сохранён — отправьте его прорабу':'Отправлено'));
};
window.resend=async pid=>{const s=cur(),c=S.conf.find(x=>x.key===s.key&&x.pid===pid);if(!c)return;await deliver(await buildFile(s,[c.item]),`podtverzhdenie-${pid}.json`)};

async function lvFile(s,items){const out=[];for(const r of items){const it={rid:r.id,from:r.from,to:r.to,type:r.type,note:r.note||'',ts:r.ts,del:r.del?1:0};it.mac=await hmac(s.snap.sec,[s.snap.bid,s.snap.wid,it.rid,it.from,it.to,it.type,it.ts,it.del].join('|'));out.push(it)}return {app:'foreman-wreq',v:1,bid:s.snap.bid,wid:s.snap.wid,name:s.snap.name,items:out}}
window.sendLeave=async()=>{
  const s=cur(),f=$('#lf').value,t2=$('#lt2').value; if(!f||!t2||t2<f){toast(T('Укажите даты: «по» не раньше «с».'));return}
  const r={id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),key:s.key,from:f,to:t2,type:(document.querySelector('input[name=lt]:checked')||{}).value||'off',note:$('#lnote').value.trim(),ts:new Date().toISOString(),del:0};
  S.req.push(r);save();render();
  const res=await deliver(await lvFile(s,[r]),`zayavka-${r.id}.json`); toast(T(res==='downloaded'?'Заявка сохранена — отправьте файл прорабу':'Заявка отправлена'));
};
window.cancelLeave=async id=>{const s=cur(),r=S.req.find(x=>x.id===id);if(!r)return;r.del=1;r.ts=new Date().toISOString();save();render();await deliver(await lvFile(s,[r]),`otmena-${r.id}.json`)};
window.resendLeave=async id=>{const s=cur(),r=S.req.find(x=>x.id===id);if(r)await deliver(await lvFile(s,[r]),`zayavka-${r.id}.json`)};
(async()=>{
  await ingest(); render();
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
  window.addEventListener('hashchange',async()=>{await ingest();render()});
})();
