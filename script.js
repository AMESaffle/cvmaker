const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='cv-verktyg-v1';
const FARGER=[['Skogsgrön','#2f6b4f'],['Marinblå','#1f3a5f'],['Vinröd','#8c2f3b'],['Skiffer','#3d4a57'],['Petrol','#0f7c85'],['Plommon','#6a3d7c']];
const FONT={serif:"Georgia,'Times New Roman',serif",sans:"system-ui,'Segoe UI',Helvetica,Arial,sans-serif",human:"'Gill Sans','Trebuchet MS',Candara,sans-serif"};
const rad=()=>({titel:'',org:'',period:'',text:''});
const EX={stil:'klassisk',farg:'#1f3a5f',font:'sans',foto:'',marg:10,monster:'inget',monsterFro:1,monsterSyn:25,fs:100,gap:0,kompakt:false,smalBoard:false,profilSidospalt:false,ref:'Lämnas på begäran',namn:'Anna Lindgren',titel:'Lagerarbetare',epost:'anna.lindgren@example.se',tel:'070-123 45 67',ort:'Säffle',
profil:'Noggrann och ansvarsfull med fem års erfarenhet av lager och truckkörning. Trivs i team och tar gärna nya uppgifter.',
exp:[{titel:'Lagerarbetare',org:'Värmlands Logistik AB',period:'2020–2024',text:'Plock och packning\nTruckkörning\nInventering'}],
utb:[{titel:'Fordons- och transportprogrammet',org:'Gymnasieskola',period:'2015–2018',text:''}],
komp:'Truckkort A–B\nTrucksäkerhet\nSamarbete',sprak:'Svenska – modersmål\nEngelska – goda kunskaper',kort:'B-körkort'};
const BIB='cv-verktyg-bibliotek-v2';
const nyId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const full=o=>({...structuredClone(EX),...(o&&typeof o==='object'?o:{})});
function ladda(){
  try{const b=JSON.parse(localStorage.getItem(BIB)||'null');
    if(b&&Array.isArray(b.lista)&&b.lista.length)return{aktiv:b.aktiv,lista:b.lista.map(x=>({id:x.id||nyId(),d:full(x.d)}))}}catch(e){}
  let gammal={};try{gammal=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  const id=nyId();return{aktiv:id,lista:[{id,d:full(gammal)}]};
}
function spara(){
  const e=B.lista.find(x=>x.id===B.aktiv);if(e)e.d=D;
  try{localStorage.setItem(BIB,JSON.stringify(B));return true}
  catch(err){setStatus('Kunde inte spara: webbläsarens lagring är full. Ta bort något CV eller spara en säkerhetskopia.');return false}
}
let B=ladda();
if(!B.lista.some(x=>x.id===B.aktiv))B.aktiv=B.lista[0].id;
let D=B.lista.find(x=>x.id===B.aktiv).d;

const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lines=(s,c)=>String(s||'').split(c?/[\n,;]+/:/\n+/).map(x=>x.trim()).filter(Boolean);
const li=a=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'';
const sec=(c,h,b)=>b?`<section class="${c}"><h2>${h}</h2>${b}</section>`:'';
const items=a=>a.filter(i=>i.titel||i.org).map(i=>`<div class="item"><div class="when">${esc(i.period)}</div><div class="what"><h3>${esc(i.titel)}</h3><div class="org">${esc(i.org)}</div>${li(lines(i.text))}</div></div>`).join('');
const ikon=p=>`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IK={tel:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',epost:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',ort:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'};
const kontaktHtml=()=>{const a=[[D.epost,IK.epost],[D.tel,IK.tel],[D.ort,IK.ort]].filter(x=>x[0]);return a.length?'<ul>'+a.map(([t,i])=>`<li>${ikon(i)}<span>${esc(t)}</span></li>`).join('')+'</ul>':''};
const ar=p=>{p=String(p||'');if(/pågår|pågående|\bnu\b|idag|present|nuvarande/i.test(p))return 9999;const y=p.match(/\d{4}/g);return y?Math.max(...y):0};
const fotoHtml=()=>D.foto?`<div class="cv-foto"><img src="${D.foto}" alt="Foto på ${esc(D.namn||'sökande')}"></div>`:'';

function render(){
  const cv=$('#cv');
  const profilSec=sec('profil','Profil',D.profil?'<p>'+esc(D.profil)+'</p>':'');
  const iSida=!!D.profilSidospalt;
  cv.className='cv stil-'+D.stil+(D.kompakt?' kompakt':'')+(D.smalBoard?' smal-board':'')+(iSida?' profil-sida':'');
  cv.style.setProperty('--ac',D.farg);
  cv.style.setProperty('--mx',(+D.marg||10)+'mm');
  const mo=$('#marg-ut');if(mo)mo.textContent=+D.marg||10;
  cv.style.setProperty('--fs',(+D.fs||100)/100);
  cv.style.setProperty('--gap',(+D.gap||0)+'mm');
  const fo=$('#fs-ut');if(fo)fo.textContent=+D.fs||100;
  const go=$('#gap-ut');if(go)go.textContent=+D.gap||0;
  const mn=$('#mon-ut');if(mn)mn.textContent=+D.monsterSyn||25;
  visaBibliotek();
  cv.style.fontFamily=FONT[D.font]||FONT.sans;
  cv.innerHTML=`<header class="head">${D.stil==='modern'?monsterHtml():''}${D.stil==='modern'?fotoHtml():''}<div class="head-text"><h1>${esc(D.namn)||'Ditt namn'}</h1><p>${esc(D.titel)}</p></div>${D.stil==='modern'?'':fotoHtml()}</header>
<div class="cols"><div class="side">${sec('kontakt','Kontakt',kontaktHtml())}${iSida?profilSec:''}${sec('komp','Kompetenser',li(lines(D.komp,1)))}${sec('sprak','Språk',li(lines(D.sprak)))}${sec('kort','Körkort',D.kort?'<p>'+esc(D.kort)+'</p>':'')}${sec('ref','Referenser',D.ref?'<p>'+esc(D.ref)+'</p>':'')}</div>
<div class="main">${iSida?'':profilSec}${sec('erf','Arbetslivserfarenhet',items(D.exp))}${sec('utb','Utbildning',items(D.utb))}</div></div>`;
  document.title=D.namn?'CV – '+D.namn:'CV-verktyg';
  fit();
}
function fit(){$('#cv').style.zoom=Math.min(1,($('.preview').clientWidth-24)/794)}

function lasFoto(file,cb){
  if(!file||!file.type.startsWith('image/'))return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const max=400,scale=Math.min(1,max/Math.max(img.width,img.height));
      const canvas=document.createElement('canvas');
      canvas.width=Math.round(img.width*scale);
      canvas.height=Math.round(img.height*scale);
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      cb(canvas.toDataURL('image/jpeg',0.85));
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
}

function lista(k){
  $('#'+k+'-list').innerHTML=D[k].map((r,i)=>{const a=`data-k="${k}" data-i="${i}"`;
    return `<div class="rad"><input ${a} data-f="titel" placeholder="${k=='exp'?'Yrkestitel':'Utbildning'}" value="${esc(r.titel)}"><input ${a} data-f="org" placeholder="${k=='exp'?'Arbetsgivare':'Skola'}" value="${esc(r.org)}"><input ${a} data-f="period" placeholder="Period, t.ex. 2020–2024" value="${esc(r.period)}"><textarea ${a} data-f="text" placeholder="Beskrivning (en punkt per rad)">${esc(r.text)}</textarea><div class="rad-knappar"><button type="button" class="ghost" data-flytta="${k}" data-i="${i}" data-d="-1" aria-label="Flytta upp"${i==0?' disabled':''}>↑</button><button type="button" class="ghost" data-flytta="${k}" data-i="${i}" data-d="1" aria-label="Flytta ner"${i==D[k].length-1?' disabled':''}>↓</button><button type="button" class="ghost" data-del="${k}" data-i="${i}">Ta bort</button></div></div>`}).join('');
}
function sync(){
  $$('[data-f]:not([data-k])').forEach(e=>{const v=D[e.dataset.f];if(e.type=='checkbox')e.checked=!!v;else e.value=v??''});
  const r=$('[name=stil][value='+D.stil+']');if(r)r.checked=true;
  $$('#farger button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c.toLowerCase()===String(D.farg).toLowerCase()));
  const btn=$('#ta-bort-foto');if(btn)btn.disabled=!D.foto;
}
function tom(){
  Object.assign(D,{foto:'',namn:'',titel:'',epost:'',tel:'',ort:'',profil:'',komp:'',sprak:'',kort:'',ref:'',exp:[rad()],utb:[rad()]});
  const fi=$('#foto-input');if(fi)fi.value='';
  sync();lista('exp');lista('utb');
}

$('#farger').insertAdjacentHTML('afterbegin',FARGER.map(([n,c])=>`<button type="button" title="${n}" aria-label="${n}" data-c="${c}" style="background:${c}"></button>`).join(''));

const BKEY='cv-verktyg-backup-datum';
const dag=()=>new Date().toLocaleDateString('sv-SE');
function setStatus(m){const e=$('#cv-status');if(e)e.textContent=m||''}
function visaBackupInfo(msg){
  const el=$('#backup-info');if(!el)return;
  let d='';try{d=localStorage.getItem(BKEY)||''}catch(e){}
  el.textContent=msg||('Senaste säkerhetskopia: '+(d||'ingen än'));
}

/* ---------- Mönster i Moderns topp ---------- */
const MONTYPER=['kors','ringar','prickar','vagor','natverk','bland'];
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rf=n=>Math.round(n*10)/10;
const MON={
  kors(r){
    const a1=[0,30,45,60,(r()*90)|0][(r()*5)|0],a2=a1+[90,90,40+r()*50][(r()*3)|0],sp=4+r()*7;
    const sc=(a,s)=>{let o=`<g transform="rotate(${rf(a)} 105 35)">`;for(let y=-130;y<=170;y+=s)o+=`<line x1="-130" y1="${rf(y)}" x2="340" y2="${rf(y)}"/>`;return o+'</g>'};
    return `<g stroke="#fff" stroke-width=".6" fill="none">${sc(a1,sp)}${sc(a2,sp*(.8+r()*.8))}</g>`;
  },
  ringar(r){
    let o='';const n=9+((r()*10)|0);
    for(let i=0;i<n;i++){const x=rf(r()*210),y=rf(r()*70),rad=rf(2+r()*r()*20),op=rf(.25+r()*.75);
      o+=r()<.6?`<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff" opacity="${op}"/>`:`<circle cx="${x}" cy="${y}" r="${rad}" fill="none" stroke="#fff" stroke-width=".7" opacity="${op}"/>`}
    return o;
  },
  prickar(r){
    const s=5+((r()*4)|0),cx=r()*210,cy=r()*70,m=60+r()*80;let o='';
    for(let x=s/2;x<210;x+=s)for(let y=s/2;y<70;y+=s){const k=Math.max(0,1-Math.hypot(x-cx,y-cy)/m);o+=`<circle cx="${x}" cy="${y}" r="${rf(.25+k*s*.38)}"/>`}
    return `<g fill="#fff">${o}</g>`;
  },
  vagor(r){
    const n=5+((r()*5)|0),am=2+r()*6,wl=25+r()*60,ph=r()*6.3,dy=70/(n+1),tw=r()*.6;let o='';
    for(let i=1;i<=n;i++){let p='';for(let x=-5;x<=215;x+=3){const y=dy*i+Math.sin(x/wl*6.283+ph+i*tw*2)*am*(.6+i/n*.8);p+=(x<0?'M':'L')+rf(x)+' '+rf(y)}o+=`<path d="${p}"/>`}
    return `<g stroke="#fff" stroke-width=".7" fill="none">${o}</g>`;
  },
  natverk(r){
    const n=18+((r()*14)|0),m=28+r()*18,P=Array.from({length:n},()=>[r()*210,r()*70]);let l='',d='';
    P.forEach((a,i)=>{P.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<m)l+=`<line x1="${rf(a[0])}" y1="${rf(a[1])}" x2="${rf(b[0])}" y2="${rf(b[1])}"/>`});d+=`<circle cx="${rf(a[0])}" cy="${rf(a[1])}" r="${rf(.8+r()*1.8)}"/>`});
    return `<g stroke="#fff" stroke-width=".5" opacity=".8">${l}</g><g fill="#fff">${d}</g>`;
  }
};
function monsterHtml(){
  const t=D.monster;if(!t||t==='inget')return '';
  const r=rng(+D.monsterFro||1);let inner='';
  if(t==='bland'){const n=2+((r()*2)|0),ks=Object.keys(MON),k=[];while(k.length<n)k.push(ks.splice((r()*ks.length)|0,1)[0]);inner=k.map(x=>`<g opacity="${rf(.5+r()*.5)}">${MON[x](r)}</g>`).join('')}
  else if(Object.hasOwn(MON,t))inner=MON[t](r);else return '';
  return `<svg class="monster" viewBox="0 0 210 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="opacity:${(+D.monsterSyn||25)/100}">${inner}</svg>`;
}
function slumpaMonster(){
  D.monsterFro=Math.floor(Math.random()*1e9);
  if(!D.monster||D.monster==='inget')D.monster=MONTYPER[(Math.random()*MONTYPER.length)|0];
  sync();
  if(D.stil!=='modern')setStatus('Mönstret syns i stilen Modern.');
}

/* ---------- Bibliotek med flera CV ---------- */
const etikett=d=>(d.namn||'Namnlöst CV')+(d.titel?' – '+d.titel:'');
function visaBibliotek(){
  const sel=$('#cv-val');if(!sel)return;
  const rader=B.lista.map(x=>({id:x.id,t:etikett(x.d)}));
  rader.sort((a,b)=>a.t.localeCompare(b.t,'sv'));
  const antal={};rader.forEach(r=>{antal[r.t]=(antal[r.t]||0)+1;if(antal[r.t]>1)r.t+=' ('+antal[r.t]+')'});
  sel.innerHTML=rader.map(r=>`<option value="${esc(r.id)}">${esc(r.t)}</option>`).join('');
  sel.value=B.aktiv;
  const n=$('#cv-antal');if(n)n.textContent='('+B.lista.length+')';
}
function valjCv(id){
  const e=B.lista.find(x=>x.id===id);if(!e)return;
  B.aktiv=id;D=e.d;
  const fi=$('#foto-input');if(fi)fi.value='';
  sync();lista('exp');lista('utb');spara();render();
}
function nyttCv(){
  const u={};['stil','farg','font','marg','fs','gap','kompakt','smalBoard','profilSidospalt','monster','monsterFro','monsterSyn'].forEach(k=>u[k]=D[k]);
  const id=nyId();
  B.lista.push({id,d:{...full(),...u,foto:'',namn:'',titel:'',epost:'',tel:'',ort:'',profil:'',komp:'',sprak:'',kort:'',ref:EX.ref,exp:[rad()],utb:[rad()]}});
  valjCv(id);
}
function duplicera(){
  const id=nyId();B.lista.push({id,d:structuredClone(D)});valjCv(id);
  setStatus('CV:t duplicerades. Ändra titel eller innehåll i kopian.');
}
function taBortCv(){
  if(!confirm('Ta bort CV:t "'+etikett(D)+'"? Det går inte att ångra, om du inte har en säkerhetskopia.'))return;
  const ids=[...$('#cv-val').options].map(o=>o.value),k=ids.indexOf(B.aktiv),nasta=ids[k+1]||ids[k-1];
  B.lista=B.lista.filter(x=>x.id!==B.aktiv);
  if(nasta)valjCv(nasta);else nyttCv();
  setStatus('CV:t togs bort.');
}

/* ---------- Säkerhetskopia av hela biblioteket ---------- */
function sparaKopia(){
  spara();
  const fil=`cv-verktyg-sakerhetskopia-${dag()}.json`;
  const blob=new Blob([JSON.stringify({app:'cv-verktyg',version:2,sparad:new Date().toISOString(),aktiv:B.aktiv,cv:B.lista.map(x=>({id:x.id,data:x.d}))},null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fil;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  try{localStorage.setItem(BKEY,dag())}catch(e){}
  visaBackupInfo('Sparade '+B.lista.length+' CV i '+fil+' i din nedladdningsmapp.');
}
const str=(v,max=5000)=>typeof v==='string'?v.slice(0,max):'';
function rensa(o){
  if(!o||typeof o!=='object')return null;
  const r=structuredClone(EX),n=(v,a,b,d)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};
  ['namn','titel','epost','tel','ort','kort'].forEach(k=>{if(k in o)r[k]=str(o[k],200)});
  ['profil','komp','sprak','ref'].forEach(k=>{if(k in o)r[k]=str(o[k])});
  if(['klassisk','modern','tidslinje'].includes(o.stil))r.stil=o.stil;
  if(typeof o.font==='string'&&Object.hasOwn(FONT,o.font))r.font=o.font;
  if(o.monster==='inget'||MONTYPER.includes(o.monster))r.monster=o.monster;
  if(/^#[0-9a-f]{6}$/i.test(o.farg))r.farg=o.farg;
  r.marg=n(o.marg,4,20,EX.marg);r.fs=n(o.fs,80,130,EX.fs);r.gap=n(o.gap,0,12,EX.gap);
  r.monsterFro=Math.floor(n(o.monsterFro,0,1e9,1));r.monsterSyn=n(o.monsterSyn,5,60,25);
  ['kompakt','smalBoard','profilSidospalt'].forEach(k=>{if(k in o)r[k]=!!o[k]});
  r.foto=/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(o.foto||'')?o.foto:'';
  ['exp','utb'].forEach(k=>{if(Array.isArray(o[k]))r[k]=o[k].slice(0,50).map(x=>({titel:str(x&&x.titel,200),org:str(x&&x.org,200),period:str(x&&x.period,100),text:str(x&&x.text)}))});
  return r;
}
let importLage='ersatt';
function lasKopia(file,lage){
  if(!file)return;
  const rd=new FileReader();
  rd.onerror=()=>visaBackupInfo('Kunde inte läsa filen.');
  rd.onload=()=>{
    let j;try{j=JSON.parse(rd.result)}catch(e){}
    if(!j||j.app!=='cv-verktyg'){visaBackupInfo('Filen är ingen giltig säkerhetskopia från CV-verktyget.');return}
    const ok=id=>typeof id==='string'&&/^[a-z0-9-]{1,40}$/i.test(id);
    let nya=[];
    if(Array.isArray(j.cv))nya=j.cv.slice(0,500).map(x=>({id:ok(x&&x.id)?x.id:nyId(),d:rensa(x&&x.data)})).filter(x=>x.d);
    else if(j.data){const d=rensa(j.data);if(d)nya=[{id:nyId(),d}]}
    if(!nya.length){visaBackupInfo('Filen innehåller inga CV.');return}
    const sedda=new Set();nya.forEach(x=>{if(sedda.has(x.id))x.id=nyId();sedda.add(x.id)});
    if(lage==='slaihop'){
      let lagt=0,fanns=0;
      nya.forEach(x=>{
        if(B.lista.some(y=>y.id===x.id&&JSON.stringify(y.d)===JSON.stringify(x.d))){fanns++;return}
        if(B.lista.some(y=>y.id===x.id))x.id=nyId();
        B.lista.push(x);lagt++;
      });
      spara();visaBibliotek();
      visaBackupInfo(lagt+' CV lades till'+(fanns?', '+fanns+' fanns redan':'')+'.');
      return;
    }
    if(!confirm('Hela biblioteket ('+B.lista.length+' CV) ersätts av '+nya.length+' CV från filen. Vill du fortsätta?'))return;
    B={aktiv:(ok(j.aktiv)&&nya.some(x=>x.id===j.aktiv))?j.aktiv:nya[0].id,lista:nya};
    valjCv(B.aktiv);
    visaBackupInfo('Säkerhetskopian lästes in: '+nya.length+' CV.');
  };
  rd.readAsText(file);
}

document.addEventListener('change',e=>{
  if(e.target.id==='cv-val'){valjCv(e.target.value);return}
  if(e.target.id==='backup-in'){lasKopia(e.target.files[0],importLage);e.target.value='';return}
  if(e.target.id==='foto-input'){
    lasFoto(e.target.files[0],dataUrl=>{D.foto=dataUrl;sync();spara();render();});
  }
});
document.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  if(d.k)D[d.k][d.i][d.f]=t.value;
  else if(d.f)D[d.f]=t.type=='checkbox'?t.checked:t.value;
  else if(t.name=='stil')D.stil=t.value;
  else return;
  if(d.f=='farg')sync();
  setStatus('');
  spara();render();
});
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  const d=t.dataset;
  if(d.c){D.farg=d.c;sync()}
  else if(d.add){D[d.add].push(rad());lista(d.add)}
  else if(d.del){D[d.del].splice(d.i,1);lista(d.del)}
  else if(d.flytta){const a=D[d.flytta],i=+d.i,j=i+ +d.d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];lista(d.flytta)}
  else if(d.sort){D[d.sort].sort((a,b)=>ar(b.period)-ar(a.period));lista(d.sort)}
  else if(t.id=='ta-bort-foto'){D.foto='';const fi=$('#foto-input');if(fi)fi.value='';sync()}
  else if(t.id=='backup-ut'){sparaKopia();return}
  else if(t.id=='backup-in-knapp'||t.id=='backup-slaihop'){importLage=t.id=='backup-slaihop'?'slaihop':'ersatt';$('#backup-in').click();return}
  else if(t.id=='cv-ny'){nyttCv();return}
  else if(t.id=='cv-kopia'){duplicera();return}
  else if(t.id=='cv-ta-bort'){taBortCv();return}
  else if(t.id=='monster-slumpa'){slumpaMonster()}
  else if(t.id=='print'){window.print();return}
  else if(t.id=='tom'){if(!confirm('Vill du tömma alla fält?'))return;tom()}
  else return;
  spara();render();
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName!=='DETAILS'||!d.open)return;$$('.panel details').forEach(x=>{if(x!==d)x.open=false})},true);
window.addEventListener('resize',fit);
sync();lista('exp');lista('utb');render();
visaBackupInfo();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
