'use strict';
const REVISION_QCM=[
 {q:'Qu’est-ce qui caractérise une crise biologique majeure ?',a:['Une disparition mondiale de nombreuses espèces, rapide à l’échelle géologique.','La disparition de quelques individus dans une mare.','La migration saisonnière de nombreuses espèces.'],correct:0,why:'Elle touche de nombreux groupes et milieux à l’échelle mondiale, dans un intervalle géologiquement court.'},
 {q:'Une extinction de 75 % des espèces signifie…',a:['Que 75 % de tous les individus meurent.','Que trois espèces sur quatre disparaissent, dans le périmètre étudié.','Que toutes les espèces perdent trois quarts de leur effectif.'],correct:1,why:'On compte des espèces. Ce pourcentage ne décrit pas le nombre d’individus morts.'},
 {q:'Quel mécanisme joue un rôle majeur dans la crise Ordovicien - Silurien ?',a:['Un impact d’astéroïde prouvé à Chicxulub.','La dislocation de la Pangée.','Une glaciation et des variations du niveau marin.'],correct:2,why:'La glaciation puis la déglaciation modifient les habitats marins. Des épisodes d’anoxie interviennent également.'},
 {q:'Dans les océans du Dévonien supérieur, que désigne l’anoxie ?',a:['Une eau sans oxygène dissous.','Une eau sans sel.','Une eau très froide.'],correct:0,why:'Le manque d’oxygène dissous rend le milieu défavorable à de nombreux organismes. Les causes des crises dévoniennes sont multiples et discutées.'},
 {q:'Quel événement est associé à la crise Permien - Trias ?',a:['Un impact prouvé à Chicxulub.','Un volcanisme massif en Sibérie.','La glaciation de fin de l’Ordovicien.'],correct:1,why:'Les trapps de Sibérie témoignent d’un volcanisme massif. Les émissions de gaz entraînent des perturbations climatiques et océaniques.'},
 {q:'Que signifie CAMP dans le dossier Trias - Jurassique ?',a:['Un cratère d’impact.','Une calotte glaciaire.','La province magmatique de l’Atlantique central.'],correct:2,why:'Ce volcanisme accompagne la dislocation de la Pangée. Ses émissions de gaz perturbent le climat et les océans.'},
 {q:'Quel ensemble d’indices soutient l’impact à la fin du Crétacé ?',a:['Des feuilles seules dans une roche.','Le cratère de Chicxulub, des quartz choqués et une anomalie en iridium.','La présence actuelle des continents.'],correct:1,why:'La convergence d’indices indépendants étaye l’impact. Le volcanisme du Deccan est un autre élément du contexte étudié.'},
 {q:'Après une crise, une radiation évolutive correspond…',a:['À la diversification de lignées survivantes en nouvelles espèces.','Au retour des espèces éteintes.','À une transformation volontaire pour survivre.'],correct:0,why:'Elle se déroule au fil de nombreuses générations. Elle ne fait pas réapparaître les espèces disparues.'},
 {q:'Pourquoi les pourcentages d’extinction sont-ils des estimations ?',a:['Parce qu’aucun fossile n’existe.','Parce que tous les organismes se fossilisent aussi bien.','Parce que le registre fossile est incomplet et les méthodes diffèrent.'],correct:2,why:'Conservation, échantillonnage, groupes et intervalles étudiés influencent les résultats. Les fossiles marins sont particulièrement utilisés.'},
 {q:'Peut-on retrouver exactement toutes les couleurs d’un organisme fossile ?',a:['Oui, à partir de la forme d’un os.','Non ; certains fossiles conservent des indices de pigmentation, avec des limites.','Non, aucune information sur la pigmentation ne peut se conserver.'],correct:1,why:'Certains pigments ou mélanosomes renseignent une partie de la pigmentation. Les couleurs non documentées restent des hypothèses.'}
];
const EXTRA_CHOICES=[
 'Une diversification mondiale sans augmentation des extinctions.',
 'Que 75 % des genres disparaissent, quelle que soit la perte d’espèces.',
 'Le volcanisme des trapps de Sibérie à la fin du Permien.',
 'Une eau contenant beaucoup de dioxygène dissous.',
 'La diversification animale du début du Cambrien.',
 'Le nom du supercontinent Pangée.',
 'Un seul fossile d’ammonite dans une couche.',
 'La transformation immédiate de chaque survivant en une nouvelle espèce.',
 'Parce que la conservation serait identique dans tous les milieux.',
 'Oui, car la couleur de la roche est celle de l’animal vivant.'
];
REVISION_QCM.forEach((q,i)=>{q.a.push(EXTRA_CHOICES[i]);if([1,4,8].includes(i)){[q.a[q.correct],q.a[3]]=[q.a[3],q.a[q.correct]];q.correct=3;}});
const REVISION_CLOZES=[
 {title:'Du vivant au fossile',parts:['Après sa mort, un organisme peut être rapidement recouvert par des ','. Les parties ', ' comme les os ou les coquilles se conservent généralement mieux. Le remplacement de matière par des minéraux peut conduire à une ','. Le registre ', ' reste incomplet : la conservation dépend du milieu et de l’organisme. Une trace d’activité conservée, comme une empreinte de pas, est un ','.'],blanks:[{answer:'sédiments',accept:['sediments','sediment']},{answer:'dures',accept:['dures','dure']},{answer:'minéralisation',accept:['mineralisation']},{answer:'fossile',accept:['fossile']},{answer:'ichnofossile',accept:['ichnofossile','fossile de trace','fossile de traces']}]},
 {title:'Lire les traces d’une crise',parts:['La disparition mondiale d’une espèce est une ','. Une disparition observée dans un seul lieu ne suffit pas à la démontrer à l’échelle ','. Pour interpréter une crise, on confronte plusieurs ', ' indépendants. Après la crise, la diversification de lignées survivantes en nouvelles espèces peut constituer une ', ' évolutive. L’abréviation Ma signifie ','.'],blanks:[{answer:'extinction',accept:['extinction']},{answer:'mondiale',accept:['mondiale','globale','planetaire']},{answer:'indices',accept:['indices','preuves','observations']},{answer:'radiation',accept:['radiation']},{answer:'millions d’années',accept:["millions d'annees","million d'annees"]}]}
];
const normalizeRevision=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().replace(/[.!?;]+$/,'');
function gradeRevision(qcm,clozes,order){
 const check=(answered,correct,answer,why)=>({answered,correct:answered&&correct,answer,why});
 const multiple=REVISION_QCM.map((q,i)=>check(Number.isInteger(qcm[i]),qcm[i]===q.correct,q.a[q.correct],q.why));
 const blanks=REVISION_CLOZES.flatMap((c,j)=>c.blanks.map((b,k)=>{const v=normalizeRevision(clozes[j]?.[k]);return check(!!v,b.accept.some(a=>normalizeRevision(a)===v),b.answer,'');}));
 const chronology=['ordovicien','devonien','permien','trias','cretace'].map((id,i)=>check(!!order[i],order[i]===id,id,'Du plus ancien au plus récent.'));
 const all=[...multiple,...blanks,...chronology];return {multiple,blanks,chronology,score:all.filter(x=>x.correct).length,answered:all.filter(x=>x.answered).length,total:all.length};
}
const CLOZE_DISTRACTORS=[
 [['pigments','gaz','mélanosomes'],['molles','liquides','gazeuses'],['respiration','migration','prédation'],['climatique','génétique','volcanique'],['mélanosome','minéral','magma']],
 [['migration','adaptation','sédimentation'],['locale','individuelle','saisonnière'],['individus','objectifs','opinions'],['régression','glaciation','compaction'],['milliers d’années','mètres d’altitude','milliards d’années']]
];
const CLOZE_BANK_EXTRAS=[['respiration','migration','pigments','magma'],['compaction','locale','mélanosomes','milliards d’années']];
function clozeChoices(j,k){return [REVISION_CLOZES[j].blanks[k].answer,...CLOZE_DISTRACTORS[j][k]].sort((a,b)=>a.localeCompare(b,'fr'));}
function placeCrisisBrick(slots,id,index){
 const result=[...slots],from=result.indexOf(id);if(index===null){if(from>=0)result[from]='';return result;}
 if(index<0||index>=5)return result;const displaced=result[index];if(from>=0)result[from]=displaced||'';result[index]=id;return result;
}
function renderRevision(){
 const root=document.querySelector('#revision');
 root.innerHTML=pageHeading('À TOI DE JOUER','Pour réviser à ton rythme','Teste tes connaissances, puis consulte la correction. Tu peux laisser une réponse vide et recommencer autant de fois que tu le souhaites.')+`<form id="revision-form"><section class="revision-section" aria-labelledby="qcm-title"><h3 id="qcm-title">QCM</h3><p>Quatre propositions, une seule bonne réponse par question.</p><div class="qcm-grid">${REVISION_QCM.map((q,i)=>`<fieldset class="revision-question"><legend>${i+1}. ${q.q}</legend>${q.a.map((a,j)=>`<label class="revision-option"><input type="radio" name="q${i}" value="${j}"><span>${a}</span></label>`).join('')}<p class="answer-feedback" id="q-feedback-${i}" hidden></p></fieldset>`).join('')}</div></section><section class="revision-section" aria-labelledby="cloze-title"><h3 id="cloze-title">Textes à trous</h3><fieldset class="cloze-levels"><legend>Choisis ton niveau d’aide</legend><label><input type="radio" name="cloze-level" value="none" checked><span>Sans aide<small>Retrouve les mots toi-même.</small></span></label><label><input type="radio" name="cloze-level" value="bank"><span>Liste avec intrus<small>Certains mots ne servent pas.</small></span></label><label><input type="radio" name="cloze-level" value="guided"><span>Choix par trou<small>Quatre mots dans chaque liste.</small></span></label></fieldset><p class="small">Tu peux changer de niveau en conservant tes réponses. Accents et majuscules ne changent pas la correction.</p>${REVISION_CLOZES.map((c,j)=>`<article class="cloze-card"><h4>${c.title}</h4><div class="cloze-word-bank" data-word-bank="${j}" hidden><strong>Mots proposés — attention aux intrus</strong><p>${[...c.blanks.map(b=>b.answer),...CLOZE_BANK_EXTRAS[j]].sort((a,b)=>a.localeCompare(b,'fr')).join(' · ')}</p></div><p class="cloze-text">${c.parts.map((part,k)=>part+(k<c.blanks.length?`<span data-blank-slot="${j}-${k}"></span>`:'')).join('')}</p><div class="cloze-feedback">${c.blanks.map((b,k)=>`<p class="answer-feedback" id="blank-feedback-${j}-${k}" hidden></p>`).join('')}</div></article>`).join('')}</section><section class="revision-section" aria-labelledby="order-title"><h3 id="order-title">Replace les crises sur la frise</h3><p>Fais glisser chaque brique vers un emplacement, de la plus ancienne à la plus récente. Tu peux aussi sélectionner une brique, puis cliquer sur un emplacement.</p><div class="crisis-brick-bank" id="crisis-brick-bank" aria-label="Briques à placer"></div><div class="brick-axis-ends"><span>La plus ancienne</span><span>La plus récente</span></div><div id="crisis-drop-timeline" class="crisis-drop-timeline" aria-label="Cinq emplacements chronologiques"></div><p class="brick-status" id="brick-status" role="status">Cinq crises, cinq emplacements.</p></section><div class="revision-actions"><button class="primary" type="submit">Vérifier mes réponses</button><button class="secondary" type="reset">Recommencer</button><a href="#frise" data-route="frise">Revoir la frise</a></div><div class="revision-result" id="revision-result" role="status" tabindex="-1" hidden></div></form>`;
 const form=root.querySelector('form'),get=id=>root.querySelector('#'+id);let slots=Array(5).fill(''),selected=null,ignoreClickUntil=0,drag=null;
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function controls(mode,preserve=true){
  REVISION_CLOZES.forEach((c,j)=>c.blanks.forEach((b,k)=>{const slot=root.querySelector(`[data-blank-slot="${j}-${k}"]`),value=preserve?get(`blank-${j}-${k}`)?.value||'':'',attrs=`id="blank-${j}-${k}" name="blank-${j}-${k}" aria-label="${c.title}, trou ${k+1}" aria-describedby="blank-feedback-${j}-${k}"`;
   if(mode==='guided'){const choices=clozeChoices(j,k),match=choices.find(v=>normalizeRevision(v)===normalizeRevision(value));slot.innerHTML=`<select ${attrs}><option value="">Choisir un mot</option>${!match&&value?`<option value="${escape(value)}">${escape(value)} (ma réponse)</option>`:''}${choices.map(v=>`<option value="${escape(v)}">${v}</option>`).join('')}</select>`;get(`blank-${j}-${k}`).value=match||value;}
   else slot.innerHTML=`<input type="text" ${attrs} value="${escape(value)}" autocomplete="off" spellcheck="false">`;
  }));root.querySelectorAll('[data-word-bank]').forEach(e=>e.hidden=mode!=='bank');
 }
 const clear=()=>{root.querySelectorAll('.answer-feedback').forEach(p=>{p.hidden=true;p.textContent='';p.removeAttribute('data-correct')});root.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));get('revision-result').hidden=true;};
 function brick(id){const c=CRISES.find(c=>c.id===id);return `<button type="button" class="crisis-brick" data-brick-id="${id}" style="--brick-color:${c.color}" aria-pressed="${selected===id}" aria-label="Sélectionner la brique ${c.name}">${c.name}<span class="brick-grip" aria-hidden="true">⠿</span></button>`;}
 function renderBricks(){
  get('crisis-brick-bank').innerHTML=[2,4,0,3,1].map(i=>CRISES[i].id).filter(id=>!slots.includes(id)).map(brick).join('')||'<span class="bank-empty">Toutes les briques sont placées. Tu peux encore les déplacer.</span>';
  get('crisis-drop-timeline').innerHTML=slots.map((id,i)=>`<div class="crisis-drop-slot" data-slot="${i}" role="group" aria-label="Emplacement ${i+1}"><span class="slot-number">${i+1}</span>${id?brick(id)+`<button type="button" class="remove-brick" data-remove-slot="${i}" aria-label="Retirer la crise de l’emplacement ${i+1}">×</button>`:`<button type="button" class="slot-target" data-place-slot="${i}" aria-label="Placer la brique sélectionnée dans l’emplacement ${i+1}">Dépose une crise ici</button>`}<input type="hidden" name="order-${i}" value="${id}"><span class="answer-feedback" id="order-feedback-${i}" hidden></span></div>`).join('');
 }
 function place(id,index){slots=placeCrisisBrick(slots,id,index);selected=null;clear();renderBricks();get('brick-status').textContent=index===null?'Brique remise dans la réserve.':`${CRISES.find(c=>c.id===id).name} : emplacement ${index+1}.`;root.querySelector(`[data-brick-id="${id}"]`)?.focus({preventScroll:true});}
 form.addEventListener('input',clear);form.addEventListener('change',e=>{clear();if(e.target.name==='cloze-level')controls(e.target.value)});
 form.addEventListener('click',e=>{
  if(performance.now()<ignoreClickUntil)return;const b=e.target.closest('[data-brick-id]'),target=e.target.closest('[data-place-slot]'),remove=e.target.closest('[data-remove-slot]');
  if(remove){place(slots[Number(remove.dataset.removeSlot)],null);return;}
  if(b){const id=b.dataset.brickId,slot=b.closest('[data-slot]');if(selected&&selected!==id&&slot){place(selected,Number(slot.dataset.slot));return;}selected=selected===id?null:id;renderBricks();root.querySelector(`[data-brick-id="${id}"]`)?.focus({preventScroll:true});get('brick-status').textContent=selected?'Brique sélectionnée. Choisis un emplacement.':'Sélection annulée.';}
  if(target){if(selected)place(selected,Number(target.dataset.placeSlot));else get('brick-status').textContent='Sélectionne d’abord une brique dans la réserve.';}
 });
 form.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-brick-id]');if(!b||e.button!==0)return;drag={id:b.dataset.brickId,node:b,x:e.clientX,y:e.clientY,active:false,ghost:null};b.setPointerCapture(e.pointerId)});
 form.addEventListener('pointermove',e=>{
  if(!drag)return;if(!drag.active&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;e.preventDefault();
  if(!drag.active){drag.active=true;drag.node.classList.add('is-dragging');drag.ghost=drag.node.cloneNode(true);drag.ghost.removeAttribute('data-brick-id');drag.ghost.className='crisis-brick brick-ghost';drag.ghost.setAttribute('aria-hidden','true');document.body.append(drag.ghost)}
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';root.querySelectorAll('.is-drop-target').forEach(n=>n.classList.remove('is-drop-target'));document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot],#crisis-brick-bank')?.classList.add('is-drop-target');
 });
 function finishDrag(e,cancel=false){if(!drag)return;const d=drag;drag=null;d.node.classList.remove('is-dragging');d.ghost?.remove();root.querySelectorAll('.is-drop-target').forEach(n=>n.classList.remove('is-drop-target'));if(!d.active)return;ignoreClickUntil=performance.now()+300;if(cancel)return;const target=document.elementFromPoint(e.clientX,e.clientY),slot=target?.closest('[data-slot]');if(slot)place(d.id,Number(slot.dataset.slot));else if(target?.closest('#crisis-brick-bank'))place(d.id,null);else get('brick-status').textContent='Dépose la brique dans un emplacement de la frise.';}
 form.addEventListener('pointerup',e=>finishDrag(e));form.addEventListener('pointercancel',e=>finishDrag(e,true));
 form.addEventListener('reset',()=>{clear();slots=Array(5).fill('');selected=null;controls('none',false);renderBricks();get('brick-status').textContent='Cinq crises, cinq emplacements.';});
 form.addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(form),qcm=REVISION_QCM.map((q,i)=>data.has('q'+i)?Number(data.get('q'+i)):null),clozes=REVISION_CLOZES.map((c,j)=>c.blanks.map((b,k)=>data.get(`blank-${j}-${k}`))),order=Array.from({length:5},(_,i)=>data.get('order-'+i)),result=gradeRevision(qcm,clozes,order);
  const show=(id,item,text)=>{const p=get(id);p.hidden=false;p.dataset.correct=item.correct;p.textContent=(item.correct?'✓ Bonne réponse. ':item.answered?'À revoir. ':'Sans réponse. ')+text;};
  result.multiple.forEach((v,i)=>show('q-feedback-'+i,v,(v.correct?'':v.answer+' ')+v.why));let n=0;
  REVISION_CLOZES.forEach((c,j)=>c.blanks.forEach((b,k)=>{const v=result.blanks[n++];show(`blank-feedback-${j}-${k}`,v,`Trou ${k+1} : ${v.answer}.`);get(`blank-${j}-${k}`).setAttribute('aria-invalid',String(!v.correct));}));
  result.chronology.forEach((v,i)=>{const c=CRISES.find(c=>c.id===v.answer);show('order-feedback-'+i,v,c.name+' · '+c.date)});
  const out=get('revision-result');out.hidden=false;out.textContent=`${result.score} / ${result.total} réponses justes · ${result.answered} / ${result.total} réponses renseignées. `+(result.score===result.total?'Tout est juste ! Tu peux expliquer les mécanismes avec tes propres mots.':'Lis les explications sous les questions, puis retente les points à revoir.');out.focus();out.scrollIntoView({block:'center',behavior:'smooth'});
 });controls('none',false);renderBricks();
}
if(typeof document!=='undefined')renderRevision();
if(typeof module!=='undefined')module.exports={REVISION_QCM,REVISION_CLOZES,normalizeRevision,gradeRevision,clozeChoices,CLOZE_BANK_EXTRAS,placeCrisisBrick};
