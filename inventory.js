'use strict';
/* ================= inventory: everything the business owns ================= */
Object.assign(L,{
'Inventory':'Имущество','Tools, machines and tech you own':'Инструмент, техника и всё, чем владеете','Add item':'Добавить вещь','Edit item':'Изменить вещь','Items':'Вещей','Total paid':'Куплено на сумму','In use':'В работе',
'Hand tools':'Ручной инструмент','Power tools':'Электроинструмент','Machines & equipment':'Станки и оборудование','Vehicles & trailers':'Транспорт и прицепы','Tech & electronics':'Техника и электроника','Site gear (scaffolds, cabins, ladders)':'Оснастка (леса, бытовки, лестницы)','Safety gear (PPE)':'СИЗ и безопасность','Other things':'Прочее',
'Item name':'Название','Quantity':'Количество','Price paid (total), ₽':'Цена покупки (всего), ₽','Purchase date':'Дата покупки','Shop / seller':'Магазин / продавец','Serial / inventory №':'Серийный / инв. №','Condition':'Состояние','On a job':'Где используется','Warehouse / not on a job':'Склад / не на объекте','Responsible worker':'Ответственный','— nobody —':'— никто —',
'Record the purchase in Expenses':'Записать покупку в Расходы','Leave off for things you already owned':'Не отмечайте для вещей, которые уже были у вас','Working':'Исправно','Needs repair':'Требует ремонта','Broken':'Сломано','Sold / written off':'Продано / списано','Lost':'Потеряно',
'Nothing here yet. Add the tools, machines and tech you own.':'Пока пусто. Добавьте инструмент, технику и всё, чем владеете.','Search':'Поиск','Inventory purchase':'Покупка имущества','Deleting this item also removes its purchase from Expenses.':'При удалении вещи её покупка тоже удалится из Расходов.','Bought':'Куплено','Value of things in use':'Стоимость вещей в работе'
});
const INV_CATS=[['tool','Hand tools','tools'],['power','Power tools','tools'],['machine','Machines & equipment','tools'],['vehicle','Vehicles & trailers','other'],['tech','Tech & electronics','tools'],['gear','Site gear (scaffolds, cabins, ladders)','tools'],['ppe','Safety gear (PPE)','tools'],['other','Other things','other']];
const INV_ST=[['ok','Working'],['repair','Needs repair'],['broken','Broken'],['gone','Sold / written off'],['lost','Lost']];
const invCatL=k=>t((INV_CATS.find(x=>x[0]===k)||INV_CATS[7])[1]);
PAGES.inventory=()=>{
  const c=R.q.c||'', s=(R.q.s||'').toLowerCase(), all=DB.inventory, live=all.filter(i=>i.st!=='gone'&&i.st!=='lost');
  const list=all.filter(i=>(!c||i.cat===c)&&(!s||(i.name+' '+(i.shop||'')+' '+(i.sn||'')).toLowerCase().includes(s)));
  const grp={};list.forEach(i=>(grp[i.cat||'other']=grp[i.cat||'other']||[]).push(i));
  const q=(k,v)=>'#/inventory?'+new URLSearchParams(Object.assign({},R.q,{[k]:v}));
  const body=INV_CATS.filter(([k])=>grp[k]).map(([k])=>`<div class="sub">${invCatL(k)} · ${fm(sum(grp[k],i=>+i.price||0))}</div>`+grp[k].sort((a,b)=>a.name.localeCompare(b.name,lang)).map(i=>{
    const loc=i.oid?oName(i.oid):(i.wid?wName(i.wid):''); 
    return `<div class="row ${i.st==='gone'||i.st==='lost'?'dim':''}" data-a="editItem" data-id="${i.id}"><div class="rl"><b>${esc(i.name)}${i.qty>1?` × ${fq(i.qty)}`:''}</b><small>${[i.st&&i.st!=='ok'?stLabel(INV_ST,i.st):'',loc,i.sn?'№ '+esc(i.sn):'',i.date?fd(i.date):''].filter(Boolean).join(' · ')}</small></div><div class="rr"><b>${i.price?fm(i.price):'—'}</b></div></div>`}).join('')).join('');
  return `<div class="page"><div class="ph"><a class="back" href="#/more">←</a><h1>${t('Inventory')}</h1>${btn('newItem','+ '+t('Add item'),'','pri')}</div>
<div class="tiles t3"><div class="tile"><small>${t('Items')}</small><b>${fq(sum(live,i=>+i.qty||1))}</b></div><div class="tile"><small>${t('Value of things in use')}</small><b>${fm(sum(live,i=>+i.price||0))}</b></div><div class="tile"><small>${t('Total paid')}</small><b>${fm(sum(all,i=>+i.price||0))}</b></div></div>
<div class="filter"><input type="search" placeholder="${t('Search')}" value="${esc(R.q.s||'')}" data-c="invSearch"></div>
<div class="chips"><a class="chip ${c===''?'on':''}" href="${q('c','')}">${t('All')}</a>${INV_CATS.filter(([k])=>all.some(i=>i.cat===k)).map(([k])=>`<a class="chip ${c===k?'on':''}" href="${q('c',k)}">${invCatL(k)}</a>`).join('')}</div>
${body||empty('Nothing here yet. Add the tools, machines and tech you own.',btn('newItem',t('Add item'),'','pri'))}</div>`;
};
C.invSearch=el=>{location.hash='#/inventory?'+new URLSearchParams(Object.assign({},R.q,{s:el.value}))};
function formItem(id){
  const it=id?by('inventory',id):{cat:'tool',qty:1,st:'ok',date:today(),rec:true};
  const d=Object.assign({},it,id?{rec:!!it.eid}:{});
  openForm({title:id?'Edit item':'Add item',data:d,fields:[{k:'name',l:'Item name',t:'text',req:1,ph:'Перфоратор Makita HR2470'},{k:'cat',l:'Category',t:'sel',o:()=>INV_CATS.map(([a,b])=>[a,t(b)]),half:1},{k:'qty',l:'Quantity',t:'num',half:1},{k:'price',l:'Price paid (total), ₽',t:'num',half:1},{k:'date',l:'Purchase date',t:'date',half:1},{k:'shop',l:'Shop / seller',t:'text',half:1},{k:'sn',l:'Serial / inventory №',t:'text',half:1},{k:'st',l:'Condition',t:'sel',o:()=>INV_ST.map(([a,b])=>[a,t(b)]),half:1},{k:'oid',l:'On a job',t:'sel',o:()=>objOpts('Warehouse / not on a job'),half:1},{k:'wid',l:'Responsible worker',t:'sel',o:()=>[['',t('— nobody —')],...wrkOpts()],half:1},{k:'note',l:'Notes',t:'area'},{k:'rec',l:'Record the purchase in Expenses',t:'chk',hint:'Leave off for things you already owned'}],
    extra:id&&it.eid?`<small>${t('Deleting this item also removes its purchase from Expenses.')}</small>`:'',
    onDelete:id?()=>{if(it.eid)del('expenses',it.eid);del('inventory',id)}:null,
    onSave:v=>{
      const rec=v.rec; delete v.rec; const item=Object.assign({},it,v,{id:it.id||uid(),qty:v.qty||1,price:v.price||0});
      const cat=(INV_CATS.find(x=>x[0]===item.cat)||INV_CATS[7])[2];
      if(rec&&item.price>0){
        const ex={id:item.eid||uid(),date:item.date||today(),amount:item.price,cat,oid:'',supplier:item.shop||'',desc:`${t('Inventory purchase')}: ${item.name}${item.qty>1?' × '+item.qty:''}`,inv:item.id};
        put('expenses',Object.assign(item.eid?by('expenses',item.eid)||{}:{},ex)); item.eid=ex.id;
      } else if(item.eid){del('expenses',item.eid);item.eid=''}
      put('inventory',item);
    }});
}
A.newItem=()=>formItem(); A.editItem=d=>formItem(d.id);
