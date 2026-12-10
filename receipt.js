'use strict';
/* ================= receipt scan (fiscal QR → date + total; photo kept as proof) ================= */
Object.assign(L,{
'Scan receipt':'Сканировать чек','Scan the QR code on the receipt':'Наведите камеру на QR-код на чеке','Receipt photo':'Фото чека','Take a photo of the receipt':'Сфотографировать чек','Choose photo':'Выбрать фото',
'Receipt scanned: date and total filled in. Type the name.':'Чек считан: дата и сумма заполнены. Впишите название.','No QR code found on the photo. The photo is attached — fill in the data by hand.':'QR-код на фото не найден. Фото приложено — заполните данные вручную.',
'This browser cannot read QR codes. Take a photo and fill in the data by hand.':'Этот браузер не умеет читать QR-коды. Сфотографируйте чек и заполните данные вручную.','Camera is not available':'Камера недоступна','View receipt':'Посмотреть чек','Receipt attached':'Чек приложен',
'Not a store receipt QR code':'Это не QR-код кассового чека','Cancel':'Отмена','Point at the QR code':'Наведите на QR-код'
});
function parseFiscalQR(txt){
  const m=String(txt||'').match(/(?:^|[?&])t=(\d{8})T?(\d{4})?/); const sm=String(txt||'').match(/(?:^|[?&])s=([\d.,]+)/); if(!m||!sm) return null;
  const d=m[1], g=k=>{const x=String(txt).match(new RegExp('(?:^|[?&])'+k+'=([^&]+)'));return x?x[1]:''};
  return {date:`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}`,amount:parseFloat(sm[1].replace(',','.')),fn:g('fn'),i:g('i'),fp:g('fp')};
}
const canQR=()=>'BarcodeDetector' in window;
let SCAN=null;
function stopScan(){if(SCAN){SCAN.stop=true;try{SCAN.stream&&SCAN.stream.getTracks().forEach(x=>x.stop())}catch(e){}SCAN=null}$('#modal').innerHTML='';document.body.classList.remove('modal');MODAL=null}
function afterReceipt(kind,rc,photo){
  const pre={};
  if(rc){pre.date=rc.date;pre.price=rc.amount;pre.rcp={fn:rc.fn,i:rc.i,fp:rc.fp}}
  pre._photo=photo||null;
  stopScan(); formItem(null,kind,pre);
  if(rc) toast(t('Receipt scanned: date and total filled in. Type the name.'));
}
async function decodePhoto(file,kind){
  let dataUrl=null,rc=null; try{dataUrl=await shrinkImage(file,1600,.8)}catch(e){}
  if(canQR()){ try{ const bmp=await createImageBitmap(file), det=new BarcodeDetector({formats:['qr_code']}), r=await det.detect(bmp); for(const x of r){rc=parseFiscalQR(x.rawValue);if(rc)break} }catch(e){console.error(e)} }
  if(!rc) toast(canQR()?t('No QR code found on the photo. The photo is attached — fill in the data by hand.'):t('This browser cannot read QR codes. Take a photo and fill in the data by hand.'));
  afterReceipt(kind,rc,dataUrl);
}
function pickPhoto(kind){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{if(i.files[0])decodePhoto(i.files[0],kind)};i.click()}
A.scanReceipt=async d=>{
  const kind=d.k||'dur';
  const ui=`<div class="mbk" data-a="scanStop"></div><div class="msheet"><h3>${t('Scan receipt')}</h3>${canQR()?`<video id="scv" playsinline muted style="width:100%;border-radius:10px;background:#000;max-height:50vh"></video><p class="mut" id="scm">${t('Scan the QR code on the receipt')}</p>`:`<p class="mut">${t('This browser cannot read QR codes. Take a photo and fill in the data by hand.')}</p>`}<p style="text-align:center"><button class="btn" data-a="scanFile" data-k="${kind}">📁 ${t('Choose a file (photo or PDF)')}</button></p><div class="mbtn"><button class="btn" data-a="scanStop">${t('Cancel')}</button><span class="sp"></span><button class="btn pri" data-a="scanPhoto" data-k="${kind}">📷 ${t('Take a photo of the receipt')}</button></div></div>`;
  MODAL={scan:true}; $('#modal').innerHTML=ui; document.body.classList.add('modal');
  if(!canQR()) return;
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}}), v=$('#scv'); SCAN={stream,stop:false}; v.srcObject=stream; await v.play();
    const det=new BarcodeDetector({formats:['qr_code']}), sc=SCAN;
    const loop=async()=>{ if(sc.stop)return; try{const r=await det.detect(v);for(const x of r){const rc=parseFiscalQR(x.rawValue);if(rc){afterReceipt(kind,rc,null);return} else if($('#scm')) $('#scm').textContent=t('Not a store receipt QR code')}}catch(e){} setTimeout(loop,250)};
    loop();
  }catch(e){ if($('#scm'))$('#scm').textContent=t('Camera is not available') }
};
A.scanStop=stopScan;
A.scanPhoto=d=>{stopScan();pickPhoto(d.k)};
window.__receipt={parseFiscalQR,canQR,afterReceipt};
