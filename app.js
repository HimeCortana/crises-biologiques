'use strict';
const $ = s=>document.querySelector(s);
const NAMES={Cambrian:'Cambrien',Ordovician:'Ordovicien',Silurian:'Silurien',Devonian:'Dévonien',Carboniferous:'Carbonifère',Permian:'Permien',Triassic:'Trias',Jurassic:'Jurassique',Cretaceous:'Crétacé',Paleogene:'Paléogène',Neogene:'Néogène',Quaternary:'Quaternaire',Paleozoic:'Paléozoïque',Mesozoic:'Mésozoïque',Cenozoic:'Cénozoïque'};
const ABBR={Carboniferous:'Carb.',Quaternary:'Q.',Neogene:'Néog.',Silurian:'Sil.'};
const fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:3});
let units=[],current=0,activeTab=0,opener=null;
const tabs=['Causes','Indices géologiques','Organismes disparus','Impacts de la crise sur la biodiversité'];
const dossier=$('#dossier');
const TAB_ICONS=['volcano','layers','fossil','chart','branch'];
const icon=(name,cls='tab-icon')=>`<svg class="${cls}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
const UNIT_NOTES={
Cambrian:'Une forte diversification des animaux marque les archives marines. Les trilobites sont abondants ; des organismes à coquille ou à carapace deviennent fréquents.',
Ordovician:'La vie marine se diversifie : brachiopodes, céphalopodes et trilobites peuplent les mers. Une glaciation accompagne la crise de fin de période.',
Silurian:'Après la crise, les communautés marines se renouvellent. Les récifs se développent et des plantes vasculaires sont attestées sur les continents.',
Devonian:'Les poissons se diversifient et les premières forêts s’étendent. Les premiers tétrapodes apparaissent. Plusieurs épisodes d’extinction touchent les milieux marins à la fin de la période.',
Carboniferous:'De vastes forêts marécageuses contribuent aux futurs dépôts de charbon. Les insectes et les tétrapodes se diversifient ; les premiers amniotes sont connus.',
Permian:'Les continents sont réunis dans la Pangée. Des amniotes, dont des parents des mammifères, occupent les terres. La période se termine par une extinction majeure.',
Triassic:'La vie se diversifie à nouveau après la crise permienne. Les premiers dinosaures et mammifères sont connus. La dislocation de la Pangée commence.',
Jurassic:'Les dinosaures sont très diversifiés sur les continents. Ammonites et grands reptiles peuplent les mers ; les premiers oiseaux sont connus.',
Cretaceous:'Les plantes à fleurs se diversifient. Dinosaures non aviens et ammonites persistent jusqu’à la crise qui termine la période.',
Paleogene:'Après la crise de fin du Crétacé, de nombreuses lignées de mammifères et d’oiseaux se diversifient. Les milieux et les communautés se renouvellent.',
Neogene:'Les mammifères poursuivent leur diversification. Les milieux ouverts se développent dans de nombreuses régions ; des homininés apparaissent en Afrique.',
Quaternary:'Des cycles glaciaires et interglaciaires rythment le climat. Homo sapiens apparaît ; de nombreuses espèces de grands mammifères disparaissent vers la fin du Pléistocène.',
Paleozoic:'La vie animale se diversifie dans les océans, puis plantes et animaux occupent progressivement les continents. Cette ère s’achève avec la crise Permien - Trias.',
Mesozoic:'La Pangée se disloque. Les dinosaures se diversifient, ainsi que les mammifères et les oiseaux. L’ère s’achève avec la crise Crétacé - Paléogène.',
Cenozoic:'Après la crise de fin du Crétacé, mammifères et oiseaux se diversifient. Le climat se refroidit à long terme ; les cycles glaciaires marquent le Quaternaire.'
};
const EMBLEMS={ordovicien:'Graptolite · Orthograptus',devonien:'Placoderme',permien:'Trilobite',trias:'Phytosaure',cretace:'Tricératops'};
function emblem(c){const label=EMBLEMS[c.id];const file=c.id==='ordovicien'?'ordovicien-living':c.id;return `<span class="card-species"><img src="assets/emblems/${file}.png" alt="${label}" loading="lazy"><span class="species-tooltip" id="specimen-tooltip-${c.id}" role="tooltip">${label}</span></span>`;}
function colorText(hex){const rgb=hex.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.179?'#12383c':'#ffffff'}
function renderTimeline(){
 const timeline=$('#timeline');
 timeline.innerHTML='<div class="time-area"><div class="axis"></div><input id="time-position" class="axis-scrubber" type="range" min="0" max="538.8" step="0.01" value="0" aria-label="Date à explorer sur la frise"><div class="time-cursor" hidden><span class="cursor-date"></span></div><div class="period-row" aria-label="Périodes géologiques"></div><div class="era-row" aria-label="Ères géologiques"></div><div class="markers"></div></div>';
 const axis=timeline.querySelector('.axis');axis.style.left='0';axis.style.width='100%';
 units.forEach((u,i)=>{
 const width=(u.start-u.end)/538.8*100;
 const row=timeline.querySelector(i<12?'.period-row':'.era-row');
 const b=document.createElement('button');b.className='time-unit';b.style.width=width+'%';b.style.background=u.color;b.style.color=colorText(u.color);b.title=`${NAMES[u.id]} : de ${fmt(u.start)} à ${fmt(u.end)} Ma`;b.setAttribute('aria-label',b.title);b.dataset.unit=u.id;b.textContent=NAMES[u.id];
 b.onclick=()=>{showUnitInfo(u,i)};row.append(b);
 });
 CRISES.forEach((c,i)=>{
 const marker=document.createElement('button');marker.className='crisis-marker';marker.style.left=(538.8-c.age)/538.8*100+'%';marker.setAttribute('aria-label',`Ouvrir le dossier ${c.name}, ${c.date}`);marker.innerHTML=`<span class="marker-label">${c.name.replace(' - ',' -<br>').replace('Dévonien supérieur','Dévonien<br>supérieur')}</span><span class="marker-age">${c.date}</span><span class="rupture" aria-hidden="true"><img src="assets/skull.svg" alt=""></span><span class="marker-stem" aria-hidden="true"></span>`;marker.onclick=()=>openCrisis(i,marker);timeline.querySelector('.markers').append(marker);
 if(c.interval){const interval=document.createElement('span');interval.className='interval';interval.title=c.date;interval.style.left=(538.8-c.interval[0])/538.8*100+'%';interval.style.width=(c.interval[0]-c.interval[1])/538.8*100+'%';timeline.querySelector('.markers').append(interval)}
 });
 $('#time-position').oninput=e=>{window.stopPaleoPlayback?.();const age=538.8-Number(e.target.value);syncTimelineAge(age);window.updatePaleoMap?.(age)};
 syncTimelineAge(window.paleoAge??538.8);
 updateAxis();
}
let selectedUnit=null;
function positionUnitInfo(){
 const info=$('#period-info'),stage=$('#timeline-stage');if(info.hidden||!selectedUnit)return;
 const segment=document.querySelector(`[data-unit="${selectedUnit.id}"]`),r=segment.getBoundingClientRect(),v=stage.getBoundingClientRect();
 const center=r.left+r.width/2-v.left;
 info.style.left=Math.max(8,Math.min(v.width-info.offsetWidth-8,center-info.offsetWidth/2))+'px';
 info.style.setProperty('--tail-x',Math.max(25,Math.min(info.offsetWidth-25,center-parseFloat(info.style.left)))+'px');
 stage.classList.add('has-unit-info');
}
function showUnitInfo(u,i){
 selectedUnit=u;const info=$('#period-info');info.hidden=false;info.style.setProperty('--unit-color',u.color);
 info.innerHTML=`<button class="unit-info-close" aria-label="Fermer les informations">×</button><div role="status"><strong>${NAMES[u.id]} <small>${i<12?'Période':'Ère'}</small></strong><span>De ${fmt(u.start)} à ${fmt(u.end)} Ma · ${fmt(u.start-u.end)} millions d’années</span><p>${UNIT_NOTES[u.id]}</p></div>`;
 info.querySelector('button').onclick=closeUnitInfo;positionUnitInfo();
}
function closeUnitInfo(){$('#period-info').hidden=true;$('#timeline-stage').style.removeProperty('--timeline-inset');$('#timeline-stage').classList.remove('has-unit-info');}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dossier.open)closeUnitInfo();});
function renderIndex(){
 $('#crisis-index').innerHTML=CRISES.map(c=>`<button class="crisis-card" data-open="${c.id}" aria-label="Ouvrir le dossier ${c.name}" aria-describedby="specimen-tooltip-${c.id}" style="--c:${c.color}"><div class="card-heading"><div><h3>${c.short}</h3><span class="card-date">${c.date}</span></div>${emblem(c)}</div><p class="crisis-caption">${c.subtitle}</p><span class="card-action">Explorer le dossier</span></button>`).join('');
 $('#comparison-chart').innerHTML=CRISES.map(extinctionBarHTML).join('');
 $('#source-list').innerHTML=Object.values(SOURCES).map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`).join('');
}
function strataDiagram(c){
 return `<figure><svg class="strata" viewBox="0 0 640 190" role="img" aria-label="Schéma de principe : comparer les assemblages de fossiles avant et après une crise dans une succession de couches"><rect x="30" y="20" width="230" height="50" fill="#d5e0c3"/><rect x="30" y="70" width="230" height="15" fill="#944f3c"/><rect x="30" y="85" width="230" height="80" fill="#d9c396"/><path d="M30 45 Q85 40 140 46 T260 42 M30 115 Q110 123 180 114 T260 119 M30 140 Q90 134 165 141 T260 139" fill="none" stroke="#8d9c87"/><g fill="#173e43"><circle cx="70" cy="42" r="6"/><circle cx="170" cy="42" r="6"/><circle cx="70" cy="110" r="6"/><circle cx="170" cy="110" r="6"/><path d="m110 107 7 11h-14z m100 20 7 11h-14z"/></g><path d="M263 43 H305 M263 78 H305 M263 123 H305" stroke="#173e43"/><text x="318" y="48">Après : assemblage différent</text><text x="318" y="83">Intervalle de crise</text><text x="318" y="128">Avant : assemblage initial</text><text x="31" y="185" style="font-size:13px">Couches récentes en haut</text></svg><figcaption class="small">Schéma de principe, pas une coupe mesurée de ${c.name}. Une absence locale de fossile ne suffit pas à démontrer une extinction mondiale.</figcaption></figure>`;
}
function recoveryDiagram(c){
 return `<figure><svg class="recovery-svg" viewBox="0 0 770 280" role="img" aria-label="Schéma de diversification : après une crise, des lignées survivantes donnent naissance à de nouvelles espèces au cours du temps"><rect x="260" y="35" width="33" height="190" fill="#b3452918"/><text x="276" y="25" text-anchor="middle">Crise</text><g fill="none" stroke="#b34529" stroke-width="3"><path d="M40 65 H270 M40 103 H270 M40 183 H270"/><path d="m262 58 16 14m-16 0 16-14m-16 38 16 14m-16 0 16-14m-16 74 16 14m-16 0 16-14"/></g><g fill="none" stroke="#356954" stroke-width="4"><path d="M40 145 H370 M370 145 L440 65 H720 M370 145 H520 L570 113 H720 M520 145 L570 178 H720 M370 145 L440 220 H720"/></g><text x="45" y="251">Lignées avant la crise</text><text x="458" y="251">Diversification des survivants</text><path d="M40 272 H720" stroke="#718b7c"/><text x="40" y="267" class="minor">Le temps s’écoule vers la droite</text></svg><figcaption class="small">Schéma conceptuel : les traits ne représentent pas des espèces identifiées ni un arbre de parenté réel. La durée varie selon les groupes.</figcaption></figure>`;
}
function coreTabHTML(c,index){
 if(index===0)return causesHTML(c);
 if(index===1)return richEvidenceHTML(c);
 if(index===2)return extinctOrganismsHTML(c);
 return impactsHTML(c);
}
function setTab(i,focus=false){activeTab=i;const c=CRISES[current];$('#tab-panel').innerHTML=coreTabHTML(c,i);$('#tab-panel').setAttribute('aria-labelledby','tab-'+i);document.querySelectorAll('.detail-tabs button').forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1;if(j===i&&focus)b.focus()})}
function renderDossier(){const c=CRISES[current];$('#dossier-position').textContent=`DOSSIER ${current+1} / 5`;$('#dossier-content').innerHTML=`<header class="dossier-intro" style="border-top:5px solid ${c.color}"><div class="dossier-heading"><div><h2 id="dossier-title">${c.name} <span class="inline-crisis-date">(${c.date})</span></h2></div><button class="paleo-invitation" data-paleo="${c.id}" aria-haspopup="dialog"><svg viewBox="0 0 32 28" aria-hidden="true"><path d="M3 7h7l3-4h7l3 4h6v18H3z"/><circle cx="16" cy="15" r="6"/></svg><span>La Terre avant la crise<small>Ouvrir le paysage reconstitué</small></span></button></div><p class="dossier-subtitle">${c.subtitle}</p><p>${c.hook}</p></header><div class="detail-tabs" role="tablist" aria-label="Rubriques du dossier">${tabs.map((t,i)=>`<button id="tab-${i}" role="tab" aria-controls="tab-panel" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" data-tab="${i}">${icon(TAB_ICONS[i])}<span>${t}</span></button>`).join('')}</div><section id="tab-panel" class="tab-content" role="tabpanel" tabindex="0" aria-labelledby="tab-0"></section>`;setTab(0);$('#previous').disabled=current===0;$('#next').disabled=current===4;dossier.scrollTop=0;}
function openCrisis(i,trigger){current=i;opener=trigger||document.activeElement;renderDossier();if(!dossier.open){dossier.showModal();document.body.style.overflow='hidden'}$('#close-dossier').focus();typeof recordCrisisRoute==='function'?recordCrisisRoute(CRISES[i].id):history.replaceState(null,'','#crise-'+CRISES[i].id)}
function closeCrisis(){dossier.close()}
dossier.addEventListener('close',()=>{document.body.style.overflow='';if(typeof restorePageAfterCrisis==='function')restorePageAfterCrisis();else history.replaceState(null,'','#frise');opener?.focus({preventScroll:true})});
$('#close-dossier').onclick=closeCrisis;
$('#previous').onclick=()=>openCrisis(Math.max(0,current-1),opener);
$('#next').onclick=()=>openCrisis(Math.min(4,current+1),opener);
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b){const i=CRISES.findIndex(c=>c.id===b.dataset.open);if(i>=0)openCrisis(i,b)}const tab=e.target.closest('[data-tab]');if(tab)setTab(Number(tab.dataset.tab))});
dossier.addEventListener('keydown',e=>{if(e.target.getAttribute('role')==='tab'){let n=activeTab;if(e.key==='ArrowRight')n=(n+1)%tabs.length;else if(e.key==='ArrowLeft')n=(n+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();setTab(n,true)}});
let timelineZoom=1;
const timelineViewport=$('#timeline-scroll');
const clampZoom=n=>Math.min(256,Math.max(1,n));
function updateTimeLabels(){
 document.querySelectorAll('.time-unit[data-unit]').forEach(b=>{
  const name=NAMES[b.dataset.unit];
  const needed=name.length*6.3+6;
  const short={Neogene:'N.',Quaternary:'Q.',Silurian:'Sil.',Carboniferous:'Carb.'};
  b.textContent=b.clientWidth>=needed?name:(short[b.dataset.unit]||name);
  b.classList?.toggle('is-tiny-unit',b.clientWidth<25&&['Neogene','Quaternary'].includes(b.dataset.unit));
 });
}
function setTimelineZoom(value,clientX,frozenFraction){
 const area=$('#timeline');
 const rect=timelineViewport.getBoundingClientRect();
 const anchor=Math.max(0,Math.min(rect.width,(clientX??rect.left+rect.width/2)-rect.left));
 const oldWidth=area.offsetWidth||Math.max(760,timelineViewport.clientWidth);
 const fraction=frozenFraction??((timelineViewport.scrollLeft+anchor)/oldWidth);
 timelineZoom=clampZoom(value);
 area.style.width=Math.max(760,timelineViewport.clientWidth)*timelineZoom+'px';
 timelineViewport.scrollLeft=fraction*area.offsetWidth-anchor;
 $('#zoom').value=timelineZoom;
 $('#zoom').setAttribute('aria-valuetext',timelineZoom.toFixed(1)+' fois');
 $('#zoom-less').disabled=timelineZoom<=1;
 $('#zoom-more').disabled=timelineZoom>=256;
 updateTimeLabels();
 updateAxis();
 if(typeof positionUnitInfo==='function')positionUnitInfo();
}
function ageAtClientX(clientX){
 const rect=$('#timeline').getBoundingClientRect();
 return Math.max(0,Math.min(538.8,538.8*(1-(clientX-rect.left)/rect.width)));
}
function updateAxis(){
 const axis=document.querySelector('#timeline .axis');if(!axis)return;
 const width=$('#timeline').offsetWidth,view=timelineViewport.clientWidth;
 const low=Math.max(0,538.8*(1-(timelineViewport.scrollLeft+view)/width));
 const high=Math.min(538.8,538.8*(1-timelineViewport.scrollLeft/width));
 const raw=(high-low)/Math.max(2,Math.floor(view/90));
 const power=10**Math.floor(Math.log10(raw));
 const step=[1,2,5,10].map(n=>n*power).find(n=>n>=raw)||power*10;
 const ages=[];for(let age=Math.ceil(low/step)*step;age<=high;age+=step)ages.push(Number(age.toFixed(5)));
 if(timelineViewport.scrollLeft<2){if(ages.length&&538.8-ages.at(-1)<step*.6)ages.pop();ages.push(538.8);}
 axis.innerHTML=ages.sort((a,b)=>b-a).map(age=>`<span class="tick ${age===538.8?'tick-start':age===0?'tick-end':''}" style="left:${(538.8-age)/538.8*100}%"><span>${age===0?'Aujourd’hui':fmt(age)}</span></span>`).join('');
}
let selectedTimelineAge=538.8;
function clearTimeCursor(){}
function syncTimelineAge(age){
 selectedTimelineAge=Math.max(0,Math.min(538.8,age));const input=document.querySelector('#time-position');
 if(input){input.value=538.8-selectedTimelineAge;input.setAttribute('aria-valuetext',fmt(selectedTimelineAge)+' millions d’années avant le présent');}
 updateTimeCursor();
}
window.syncTimelineAge=syncTimelineAge;
function updateTimeCursor(){
 const cursor=document.querySelector('.time-cursor');if(!cursor)return;
 const width=$('#timeline').offsetWidth,pos=(538.8-selectedTimelineAge)/538.8*width;
 cursor.hidden=false;cursor.style.left=pos+'px';const bubble=cursor.querySelector('.cursor-date');bubble.textContent=fmt(selectedTimelineAge)+' Ma';
 const safe=Math.max(timelineViewport.scrollLeft+60,Math.min(timelineViewport.scrollLeft+timelineViewport.clientWidth-60,pos));bubble.style.left=safe-pos+'px';
}
timelineViewport.addEventListener('keydown',e=>{if(e.target!==timelineViewport||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();window.stopPaleoPlayback?.();const age=e.key==='Home'?538.8:e.key==='End'?0:Math.max(0,Math.min(538.8,selectedTimelineAge+(e.key==='ArrowLeft'?5:-5)));syncTimelineAge(age);window.explorePaleoAge?.(age);});
timelineViewport.addEventListener('scroll',()=>{updateAxis();updateTimeCursor();if(typeof positionUnitInfo==='function')positionUnitInfo();},{passive:true});
function zoom(){setTimelineZoom(Number($('#zoom').value));}
$('#zoom').oninput=zoom;
$('#zoom-more').onclick=()=>setTimelineZoom(timelineZoom*1.35);
$('#zoom-less').onclick=()=>setTimelineZoom(timelineZoom/1.35);
$('#zoom-reset').onclick=()=>{setTimelineZoom(1);timelineViewport.scrollLeft=0;};
timelineViewport.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey)return;
 if(!e.deltaY)return;
 e.preventDefault();
 const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?timelineViewport.clientHeight:1);
 setTimelineZoom(timelineZoom*Math.exp(-Math.max(-180,Math.min(180,dy))*(e.ctrlKey ? 0.008 : 0.0025)),e.clientX);
},{passive:false});
let gesture=null;
const distance=touches=>Math.hypot(touches[1].clientX-touches[0].clientX,touches[1].clientY-touches[0].clientY);
function beginTouch(e){
 if(e.touches.length===2){
  const center=(e.touches[0].clientX+e.touches[1].clientX)/2;
  gesture={type:'pinch',distance:distance(e.touches),zoom:timelineZoom,fraction:(timelineViewport.scrollLeft+center-timelineViewport.getBoundingClientRect().left)/$('#timeline').offsetWidth};
 }else if(e.touches.length===1){gesture={type:'pan',x:e.touches[0].clientX,y:e.touches[0].clientY,left:timelineViewport.scrollLeft};}
}
timelineViewport.addEventListener('touchstart',beginTouch,{passive:true});
timelineViewport.addEventListener('touchmove',e=>{
 if(e.touches.length===2){
  if(gesture?.type!=='pinch')beginTouch(e);
  e.preventDefault();
  const center=(e.touches[0].clientX+e.touches[1].clientX)/2;
  if(gesture.distance>0)setTimelineZoom(gesture.zoom*distance(e.touches)/gesture.distance,center,gesture.fraction);
 }else if(e.touches.length===1&&gesture?.type==='pan'){
  const dx=e.touches[0].clientX-gesture.x,dy=e.touches[0].clientY-gesture.y;
  if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>4){e.preventDefault();timelineViewport.scrollLeft=gesture.left-dx;}
 }
},{passive:false});
timelineViewport.addEventListener('touchend',e=>{gesture=null;if(e.touches.length)beginTouch(e);},{passive:true});
timelineViewport.addEventListener('touchcancel',()=>gesture=null,{passive:true});
window.addEventListener('resize',()=>{setTimelineZoom(timelineZoom);if(!$('#period-info').hidden)positionUnitInfo();});
document.fonts?.ready.then(updateTimeLabels);

const sd=$('#sources-dialog');let sourceOpener;
function sources(){sourceOpener=document.activeElement;sd.showModal();document.body.style.overflow='hidden';$('#close-sources').focus()}
document.addEventListener('click',e=>{if(e.target.closest('[data-sources-open]'))sources()});$('#close-sources').onclick=()=>sd.close();sd.addEventListener('close',()=>{document.body.style.overflow='';sourceOpener?.focus()});
[dossier,sd].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
renderIndex();
fetch('timescale.json').then(r=>{if(!r.ok)throw Error('Échelle indisponible');return r.json()}).then(data=>{units=data;renderTimeline();setTimelineZoom(1);window.updatePaleoMap?.(538.8)}).catch(()=>{$('#timeline').innerHTML='<p>La frise n’a pas pu être chargée. Les cinq dossiers restent accessibles ci-dessous. Recharge la page pour réessayer.</p>'});
