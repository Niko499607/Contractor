'use strict';
/* ================= PDF + Excel export (no external services) ================= */
const _ld={};
const loadScript=src=>_ld[src]||(_ld[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)}));
const _enc8=new TextEncoder();
const u8cat=a=>{const n=a.reduce((s,x)=>s+x.length,0),o=new Uint8Array(n);let p=0;a.forEach(x=>{o.set(x,p);p+=x.length});return o};
async function deflate(u8){if(typeof CompressionStream==='undefined')return null;try{const cs=new CompressionStream('deflate');const w=cs.writable.getWriter();w.write(u8);w.close();return new Uint8Array(await new Response(cs.readable).arrayBuffer())}catch(e){return null}}

/* ---- minimal TrueType reader (cmap + metrics) ---- */
function parseTTF(buf){
  const dv=new DataView(buf),n=dv.getUint16(4),T={};
  for(let i=0;i<n;i++){const o=12+i*16,tag=String.fromCharCode(dv.getUint8(o),dv.getUint8(o+1),dv.getUint8(o+2),dv.getUint8(o+3));T[tag]=dv.getUint32(o+8)}
  const upm=dv.getUint16(T.head+18),bbox=[0,1,2,3].map(i=>Math.round(dv.getInt16(T.head+36+i*2)*1000/upm));
  const nhm=dv.getUint16(T.hhea+34);
  const adv=g=>dv.getUint16(T.hmtx+Math.min(g,nhm-1)*4)*1000/upm;
  const cm=T.cmap,nt=dv.getUint16(cm+2);let sub=-1,fmt=0;
  for(let i=0;i<nt;i++){const pid=dv.getUint16(cm+4+i*8),eid=dv.getUint16(cm+6+i*8),off=cm+dv.getUint32(cm+8+i*8),f=dv.getUint16(off);if(pid===3&&eid===1&&f===4){sub=off;fmt=4;break}if(f===4&&sub<0){sub=off;fmt=4}}
  if(fmt!==4)throw new Error('cmap');
  const sc=dv.getUint16(sub+6)/2,endP=sub+14,startP=endP+sc*2+2,deltaP=startP+sc*2,roP=deltaP+sc*2,cache=new Map();
  const glyph=cp=>{if(cache.has(cp))return cache.get(cp);let g=0;if(cp<0x10000)for(let i=0;i<sc;i++){if(cp<=dv.getUint16(endP+i*2)){const st=dv.getUint16(startP+i*2);if(cp>=st){const d=dv.getInt16(deltaP+i*2),ro=dv.getUint16(roP+i*2);if(ro===0)g=(cp+d)&0xFFFF;else{const gg=dv.getUint16(roP+i*2+ro+2*(cp-st));g=gg?(gg+d)&0xFFFF:0}}break}}cache.set(cp,g);return g};
  return {glyph,adv,bbox};
}
const FONTFILES={r:'LiberationSerif-Regular',b:'LiberationSerif-Bold',i:'LiberationSerif-Italic',bi:'LiberationSerif-BoldItalic'};
const _fb={};
const fontBytes=async k=>_fb[k]||(_fb[k]=await (await fetch('fonts/'+FONTFILES[k]+'.ttf')).arrayBuffer());

/* ---- PDF writer ---- */
async function buildPdf(pages,fonts){
  const out=[];let off=0;const offs=[];const push=b=>{const u=typeof b==='string'?_enc8.encode(b):b;out.push(u);off+=u.length};
  let nid=1;const id=()=>nid++;const cat=id(),pgs=id();
  const F=Object.values(fonts);F.forEach(f=>{f.ids={t0:id(),cid:id(),ds:id(),ff:id(),tu:id()}});
  const P=pages.map(()=>({p:id(),c:id()}));
  push(u8cat([_enc8.encode('%PDF-1.4\n%'),new Uint8Array([0xE2,0xE3,0xCF,0xD3,10])]));
  const obj=(i,b)=>{offs[i]=off;push(`${i} 0 obj\n${b}\nendobj\n`)};
  const strm=async(i,dict,bytes,z)=>{let d=bytes,x='';if(z){const c=await deflate(bytes);if(c){d=c;x=' /Filter /FlateDecode'}}offs[i]=off;push(`${i} 0 obj\n<< ${dict}${x} /Length ${d.length} >>\nstream\n`);push(d);push('\nendstream\nendobj\n')};
  obj(cat,`<< /Type /Catalog /Pages ${pgs} 0 R >>`);
  obj(pgs,`<< /Type /Pages /Kids [${P.map(x=>x.p+' 0 R').join(' ')}] /Count ${P.length} >>`);
  for(const f of F){
    const nm='LiberationSerif-'+f.key,gids=[...f.used.keys()].sort((a,b)=>a-b),I=f.ids;
    obj(I.t0,`<< /Type /Font /Subtype /Type0 /BaseFont /${nm} /Encoding /Identity-H /DescendantFonts [${I.cid} 0 R] /ToUnicode ${I.tu} 0 R >>`);
    obj(I.cid,`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${nm} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${I.ds} 0 R /CIDToGIDMap /Identity /DW 500 /W [${gids.map(g=>`${g} [${Math.round(f.ttf.adv(g))}]`).join(' ')}] >>`);
    obj(I.ds,`<< /Type /FontDescriptor /FontName /${nm} /Flags 34 /FontBBox [${f.ttf.bbox.join(' ')}] /ItalicAngle ${f.key.includes('i')?-12:0} /Ascent 891 /Descent -216 /CapHeight 662 /StemV ${f.key.includes('b')?140:80} /FontFile2 ${I.ff} 0 R >>`);
    await strm(I.ff,`/Length1 ${f.bytes.byteLength}`,new Uint8Array(f.bytes),true);
    let cm='/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def /CMapName /Adobe-Identity-UCS def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange\n';
    for(let k=0;k<gids.length;k+=100){const ch=gids.slice(k,k+100);cm+=`${ch.length} beginbfchar\n`+ch.map(g=>`<${g.toString(16).padStart(4,'0')}> <${f.used.get(g).toString(16).padStart(4,'0')}>`).join('\n')+'\nendbfchar\n'}
    cm+='endcmap CMapName currentdict /CMap defineresource pop end end';
    await strm(I.tu,'',_enc8.encode(cm),false);
  }
  const res=`/Font << ${F.map(f=>`/${f.res} ${f.ids.t0} 0 R`).join(' ')} >>`;
  for(let k=0;k<pages.length;k++){
    obj(P[k].p,`<< /Type /Page /Parent ${pgs} 0 R /MediaBox [0 0 ${pages[k].w.toFixed(2)} ${pages[k].h.toFixed(2)}] /Resources << ${res} >> /Contents ${P[k].c} 0 R >>`);
    await strm(P[k].c,'',_enc8.encode(pages[k].content),true);
  }
  const xr=off;let x=`xref\n0 ${nid}\n0000000000 65535 f \n`;for(let i=1;i<nid;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(x+`trailer\n<< /Size ${nid} /Root ${cat} 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return u8cat(out);
}

/* ---- render the on-screen document into vector PDF pages ---- */
const _rgb=s=>{const m=/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(s||'');return m?{r:+m[1]/255,g:+m[2]/255,b:+m[3]/255,a:m[4]===undefined?1:+m[4]}:{r:0,g:0,b:0,a:1}};
async function sheetToPdf(sheetEl,orient){
  const land=orient==='landscape',PW=land?841.89:595.28,PH=land?595.28:841.89,M=31.18,K=0.75,wpx=(PW-2*M)/K,hpx=(PH-2*M)/K;
  const host=document.createElement('div');host.className='sheet pdfhost '+orient;host.style.cssText=`position:absolute;left:-99999px;top:0;width:${wpx}px;padding:0;margin:0;box-shadow:none;zoom:1;background:#fff`;
  host.innerHTML=sheetEl.innerHTML;document.body.appendChild(host);
  try{
    host.offsetHeight;await document.fonts.ready;host.offsetHeight;await document.fonts.ready;
    const base=host.getBoundingClientRect(),boxes=[],lines=[],words=[],units=[];
    host.querySelectorAll('*').forEach(el=>{
      const cs=getComputedStyle(el);if(cs.display==='none')return;const r=el.getBoundingClientRect(),b={x:r.left-base.left,y:r.top-base.top,w:r.width,h:r.height};
      const bg=_rgb(cs.backgroundColor);if(bg.a>0.05&&b.w>0&&b.h>0)boxes.push({...b,c:bg});
      for(const [s,pw,ps,pc] of [['t','borderTopWidth','borderTopStyle','borderTopColor'],['b','borderBottomWidth','borderBottomStyle','borderBottomColor'],['l','borderLeftWidth','borderLeftStyle','borderLeftColor'],['r','borderRightWidth','borderRightStyle','borderRightColor']]){const w=parseFloat(cs[pw]);if(w>0&&cs[ps]!=='none')lines.push({s,bw:w,c:_rgb(cs[pc]),...b})}
      if(el.tagName==='TD'||el.tagName==='TH')units.push({top:b.y,bottom:b.y+b.h});
    });
    const tw=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);const rg=document.createRange();const liDone=new Set();
    for(let nd=tw.nextNode();nd;nd=tw.nextNode()){
      const txt=nd.data;if(!/\S/.test(txt))continue;const pe=nd.parentElement,cs=getComputedStyle(pe);if(cs.display==='none')continue;
      const fs=parseFloat(cs.fontSize),bold=parseInt(cs.fontWeight)>=600,it=cs.fontStyle==='italic',col=_rgb(cs.color),key=(bold?'b':'')+(it?'i':'')||'r';
      let cur=null;const flush=()=>{if(cur){words.push(cur);units.push({top:cur.y,bottom:cur.y+cur.h});cur=null}};
      for(let i=0;i<txt.length;i++){
        const ch=txt[i];rg.setStart(nd,i);rg.setEnd(nd,i+1);const r=rg.getBoundingClientRect();
        if(/\s/.test(ch)||(r.width===0&&r.height===0)){flush();continue}
        const y=r.top-base.top;
        if(cur&&Math.abs(y-cur.y)>2)flush();
        if(!cur){cur={t:'',x:r.left-base.left,x2:r.right-base.left,y,h:r.height,fs,key,col};
          const li=pe.closest('li');if(li&&!liDone.has(li)){liDone.add(li);words.push({t:'•',x:li.getBoundingClientRect().left-base.left-10,y,h:r.height,fs,key:'r',col})}}
        cur.t+=ch;cur.x2=Math.max(cur.x2,r.right-base.left);
      }
      flush();
    }
    const total=host.scrollHeight,breaks=[];let y0=0;
    while(y0<total-1){let E=y0+hpx;if(E>=total){breaks.push([y0,total+1]);break}
      for(let g=0;g<60;g++){let m=null;for(const u of units)if(u.top<E-0.5&&u.bottom>E+0.5&&u.top>y0+1)m=m===null?u.top:Math.min(m,u.top);if(m===null)break;E=m}
      if(E<=y0+hpx*0.25)E=y0+hpx;breaks.push([y0,E]);y0=E}
    /* fonts */
    const used={};const ttfs={};
    const need=k=>{if(!used[k])used[k]=null;return k};
    words.forEach(w=>need(w.key));
    const fonts={};let fi=0;
    for(const k of Object.keys(used)){const bytes=await fontBytes(k);fonts[k]={key:k,bytes,ttf:parseTTF(bytes),used:new Map(),res:'F'+(fi++)}}
    const X=x=>(M+x*K).toFixed(2);
    const pages=breaks.map(([ya,yb])=>{
      const inP=t=>t>=ya-0.01&&t<yb-0.01,Y=y=>(PH-M-(y-ya)*K).toFixed(2);let c='';
      boxes.forEach(b=>{if(inP(b.y)){c+=`${b.c.r.toFixed(3)} ${b.c.g.toFixed(3)} ${b.c.b.toFixed(3)} rg ${X(b.x)} ${Y(b.y+b.h)} ${(b.w*K).toFixed(2)} ${(b.h*K).toFixed(2)} re f\n`}});
      lines.forEach(l=>{if(!inP(l.y+(l.s==='b'?l.h-0.5:0)))return;const lw=Math.max(0.4,l.bw*K);c+=`${l.c.r.toFixed(3)} ${l.c.g.toFixed(3)} ${l.c.b.toFixed(3)} RG ${lw.toFixed(2)} w `;
        let x1,y1,x2,y2;if(l.s==='t'){x1=l.x;x2=l.x+l.w;y1=y2=l.y+l.bw/2}else if(l.s==='b'){x1=l.x;x2=l.x+l.w;y1=y2=l.y+l.h-l.bw/2}else if(l.s==='l'){x1=x2=l.x+l.bw/2;y1=l.y;y2=l.y+l.h}else{x1=x2=l.x+l.w-l.bw/2;y1=l.y;y2=l.y+l.h}
        c+=`${X(x1)} ${Y(y1)} m ${X(x2)} ${Y(y2)} l S\n`});
      words.forEach(w=>{if(!inP(w.y))return;const f=fonts[w.key];let hex='',pw=0,n=0;for(const ch of w.t){const cp=ch.codePointAt(0),g=f.ttf.glyph(cp);hex+=g.toString(16).padStart(4,'0');pw+=f.ttf.adv(g)*w.fs/1000;n++;if(g&&!f.used.has(g))f.used.set(g,cp)}
        let tc=0;if(w.x2&&n>1){tc=((w.x2-w.x)-pw)*K/(n-1);if(Math.abs(tc)>1.2)tc=0}
        c+=`${w.col.r.toFixed(3)} ${w.col.g.toFixed(3)} ${w.col.b.toFixed(3)} rg BT /${f.res} ${(w.fs*K).toFixed(2)} Tf ${tc.toFixed(3)} Tc ${X(w.x)} ${Y(w.y+0.891*w.fs)} Td <${hex}> Tj ET\n`});
      return {w:PW,h:PH,content:c};
    });
    return await buildPdf(pages,fonts);
  }finally{host.remove()}
}

/* ---- Excel (.xlsx) from the document's tables and text ---- */
const xe=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
const colL=n=>{let s='';n++;while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
const NUMRE=/^-?\d{1,3}(?:[\s ]\d{3})*(?:,\d+)?$|^-?\d+(?:,\d+)?$/;
async function sheetToXlsx(sheetEl,orient,title){
  await loadScript('lib/jszip.min.js');
  const rows=[],merges=[],colMax=[];let ncols=1;
  const txt=el=>(el.innerText||el.textContent||'').replace(/ /g,' ').replace(/[ \t]+\n/g,'\n').trim();
  const ensureRow=r=>rows[r]||(rows[r]={cells:[],ht:null});
  /* styles: 0 plain wrap,1 title,2 bold wrap,3 box text,4 box header,5 box num2,6 box num3,7 box int,8 box bold text,9 box bold num2 */
  const tables=[];
  const blocks=[...sheetEl.children];let r=0;const textRows=[];
  const place=(row,col,v,s,num)=>{const R=ensureRow(row);R.cells[col]={v,s,num}};
  for(const el of blocks){
    const tag=el.tagName;
    if(tag==='TABLE'){
      const dt=el.classList.contains('dt'),occ=[];let rr=r;
      const trs=[...el.querySelectorAll('tr')];
      trs.forEach((tr,ri)=>{const row=r+ri;occ[ri]=occ[ri]||[];let c=0;const inFoot=!!tr.closest('tfoot'),sec=tr.classList.contains('dsec');
        [...tr.children].forEach(td=>{while(occ[ri][c])c++;const cs=Math.max(1,+td.colSpan||1),rs=Math.max(1,+td.rowSpan||1);const t=txt(td);
          const hd=td.tagName==='TH';let s=dt?(hd?4:(inFoot||sec?8:3)):0,num=null;
          if(dt&&!hd&&NUMRE.test(t)){const n=parseFloat(t.replace(/[\s ]/g,'').replace(',','.'));if(isFinite(n)){num=n;s=/,\d{2}$/.test(t)?(inFoot?9:5):(/,\d+$/.test(t)?6:7)}}
          if(!dt&&td.tagName==='TD'&&td.classList.contains('code'))s=0;
          place(row,c,num===null?t:num,s,num!==null);
          for(let a=0;a<rs;a++){occ[ri+a]=occ[ri+a]||[];for(let b=0;b<cs;b++){occ[ri+a][c+b]=1;if(a||b)place(row+a,c+b,'',s,false)}}
          if(cs>1||rs>1)merges.push([row,c,row+rs-1,c+cs-1]);
          if(cs===1){colMax[c]=Math.max(colMax[c]||0,Math.min(60,Math.max(...t.split('\n').map(x=>x.length))))}
          ncols=Math.max(ncols,c+cs);c+=cs});
      });
      r+=trs.length;
      tables.push({from:r-trs.length,to:r});
      r++;
    }else if(tag==='HR'){r++}
    else{
      const items=tag==='UL'?[...el.children].map(li=>'• '+txt(li)):[txt(el)];
      const cls=el.className||'';
      for(const t of items){if(!t)continue;const s=/^H2$/.test(tag)?1:(/^H3$/.test(tag)?2:0);place(r,0,t,s,false);textRows.push({row:r,len:t.length,nl:(t.match(/\n/g)||[]).length,s});r++}
      if(/^H2$/.test(tag))r++;
    }
  }
  const widths=Array.from({length:ncols},(_,i)=>Math.max(6,Math.min(55,Math.round((colMax[i]||8)*1.1+2))));
  const totalW=widths.reduce((a,b)=>a+b,0);
  textRows.forEach(t=>{if(ncols>1)merges.push([t.row,0,t.row,ncols-1]);const lines=Math.max(t.nl+1,Math.ceil(t.len/(totalW*0.95)));ensureRow(t.row).ht=Math.max(15,lines*(t.s===1?20:15))});
  rows.forEach((R,ri)=>{if(!R||R.ht)return;let mx=1;R.cells.forEach((c,ci)=>{if(!c||c.num||c.v==='')return;const m=merges.find(m=>m[0]===ri&&m[1]===ci);const w=m?widths.slice(ci,m[3]+1).reduce((a,b)=>a+b,0):widths[ci];String(c.v).split('\n').forEach(()=>{});const ln=String(c.v).split('\n').reduce((a,p)=>a+Math.max(1,Math.ceil(p.length/(w*0.95))),0);mx=Math.max(mx,ln)});R.ht=Math.max(15,mx*15)});
  let sd='';
  for(let ri=0;ri<rows.length;ri++){const R=rows[ri];if(!R||!R.cells.length)continue;sd+=`<row r="${ri+1}" ht="${R.ht||15}" customHeight="1">`;
    R.cells.forEach((c,ci)=>{if(!c)return;const ref=colL(ci)+(ri+1);sd+=c.num?`<c r="${ref}" s="${c.s}"><v>${c.v}</v></c>`:(c.v===''?`<c r="${ref}" s="${c.s}"/>`:`<c r="${ref}" s="${c.s}" t="inlineStr"><is><t xml:space="preserve">${xe(c.v)}</t></is></c>`)});sd+='</row>'}
  const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${sd}</sheetData>${merges.length?`<mergeCells count="${merges.length}">${merges.map(m=>`<mergeCell ref="${colL(m[1])}${m[0]+1}:${colL(m[3])}${m[2]+1}"/>`).join('')}</mergeCells>`:''}<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${orient}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  const bd='<border><left style="thin"><color rgb="FF000000"/></left><right style="thin"><color rgb="FF000000"/></right><top style="thin"><color rgb="FF000000"/></top><bottom style="thin"><color rgb="FF000000"/></bottom><diagonal/></border>';
  const xf=(font,fill,border,fmt,h,v='top')=>`<xf numFmtId="${fmt}" fontId="${font}" fillId="${fill}" borderId="${border}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="${h}" vertical="${v}" wrapText="1"/></xf>`;
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.00"/><numFmt numFmtId="165" formatCode="#,##0.###"/></numFmts><fonts count="3"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font><font><b/><sz val="14"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F1F1"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${bd}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10">${xf(0,0,0,0,'left')}${xf(2,0,0,0,'center','center')}${xf(1,0,0,0,'left')}${xf(0,0,1,0,'left')}${xf(1,2,1,0,'center','center')}${xf(0,0,1,164,'right')}${xf(0,0,1,165,'right')}${xf(0,0,1,0,'center')}${xf(1,0,1,0,'left')}${xf(1,0,1,164,'right')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const name=xe((title||'Лист').replace(/[:\\\/?*\[\]]/g,'-').slice(0,31)||'Лист');
  const z=new JSZip();
  z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
  z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  z.file('xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets></workbook>`);
  z.file('xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
  z.file('xl/styles.xml',styles);z.file('xl/worksheets/sheet1.xml',sheet);
  return await z.generateAsync({type:'uint8array',compression:'DEFLATE'});
}

/* ---- share (phones) or download (PC) ---- */
async function deliverFile(bytes,filename,mime){
  const file=new File([bytes],filename,{type:mime});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:filename});return 'shared'}catch(e){if(e&&e.name==='AbortError')return 'cancel'}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return 'downloaded';
}
const safeName=s=>s.replace(/[\\\/:*?"<>|]+/g,'-').replace(/\s+/g,'_');
A.docPdf=async()=>{const d=window.CUR;if(!d)return;toast(t('Preparing…'));try{const b=await sheetToPdf($('#sheet'),d.orient);const r=await deliverFile(b,safeName(d.title+'_'+today())+'.pdf','application/pdf');if(r==='downloaded')toast(t('PDF saved to downloads'))}catch(e){console.error(e);toast(t('Could not create the file')+': '+e.message)}};
A.docXlsx=async()=>{const d=window.CUR;if(!d)return;toast(t('Preparing…'));try{const b=await sheetToXlsx($('#sheet'),d.orient,d.title);const r=await deliverFile(b,safeName(d.title+'_'+today())+'.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');if(r==='downloaded')toast(t('Excel file saved to downloads'))}catch(e){console.error(e);toast(t('Could not create the file')+': '+e.message)}};
