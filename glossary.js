'use strict';
const GLOSSARY_GROUPS=[
 {id:'abreviations',name:'Abréviations et symboles',terms:['δ¹³C (delta 13 C)','CAMP','Ma et ka','K-Pg','GSSP','ICS et CCGM','LKW et UKW','IPBES','UICN et Liste rouge','VU, EN et CR','EX, EW, NT, LC et DD','CO₂ et O₂','% et ‰']},
 {id:'vivant',name:'Êtres vivants et biodiversité',terms:['Biodiversité','Espèce','Population','Taxon, genre et famille','Lignée','Niche écologique','Écosystème','Brachiopodes','Graptolites','Placodermes','Trilobites','Phytosaures','Ammonoïdes et ammonites','Crinoïdes et rudistes','Dinosaure non avien']},
 {id:'crises',name:'Crises et évolution',terms:['Extinction','Extinction de fond','Extinction de masse','Taux d’extinction','Radiation évolutive']},
 {id:'geologie',name:'Mécanismes géologiques et climat',terms:['Sédiment','Roche sédimentaire','Compaction et cimentation','Érosion','Anoxie et hypoxie','Acidification des océans','Glaciation et déglaciation','Régression et transgression marines','Magmatisme et trapps']},
 {id:'fossiles',name:'Fossiles et reconstitution',terms:['Registre fossile','Fossile et fossilisation','Minéralisation et perminéralisation','Empreinte et moulage','Paléoart','Mélanine et mélanosome','Ichnofossile']},
 {id:'methodes',name:'Méthodes et temps géologiques',terms:['Affleurement','Strate et stratigraphie','Datation relative et radiométrique','Isotopes','Iridium','Quartz choqué','Mercure (Hg)','Microscopie','Corrélation et causalité','Ère et période','Incertitude et intervalle de confiance']}
];
const normalizeGlossary=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function glossaryCategory(term){return GLOSSARY_GROUPS.find(g=>g.terms.includes(term))?.id||'methodes';}
function glossaryMatches(entry,query,category){return (!category||glossaryCategory(entry[0])===category)&&normalizeGlossary(entry.join(' ')).includes(normalizeGlossary(query.trim()));}
function initGlossary(){
 if(!GLOSSARY.some(e=>e[0]==='Ichnofossile'))GLOSSARY.push(['Ichnofossile','Trace fossilisée de l’activité d’un organisme : empreinte de pas, piste, terrier… Elle ne correspond pas à un reste de son corps.']);
 const root=document.querySelector('#lexique');
 const entries=[...GLOSSARY].sort((a,b)=>a[0].localeCompare(b[0],'fr',{sensitivity:'base'}));
 root.innerHTML=pageHeading('LES MOTS POUR COMPRENDRE','Lexique','Les termes sont classés par ordre alphabétique. Combine une catégorie et une recherche pour retrouver une définition.')+`<div class="glossary-tools"><label for="glossary-search">Rechercher un terme</label><input id="glossary-search" class="glossary-search" type="search" placeholder="Ex. : anoxie, Ma, mélanosome…" autocomplete="off"></div><div class="glossary-filter-buttons" role="group" aria-label="Filtrer par catégorie"><button data-glossary-filter="" aria-pressed="true">Tous les termes</button>${GLOSSARY_GROUPS.map(g=>`<button data-glossary-filter="${g.id}" aria-pressed="false">${g.name}</button>`).join('')}</div><p id="glossary-count" class="glossary-count" role="status"></p><dl class="glossary-list">${entries.map(([term,definition])=>`<div class="glossary-entry" data-category="${glossaryCategory(term)}"><dt>${term}</dt><dd>${definition}</dd></div>`).join('')}</dl>`;
 let category='';
 function filter(){const query=root.querySelector('#glossary-search').value;let n=0;root.querySelectorAll('.glossary-entry').forEach(e=>{e.hidden=!glossaryMatches([e.querySelector('dt').textContent,e.querySelector('dd').textContent],query,category);if(!e.hidden)n++});root.querySelector('#glossary-count').textContent=n?`${n} définition${n>1?'s':''} · ${category?GLOSSARY_GROUPS.find(g=>g.id===category).name:'Tous les termes'}`:'Aucun terme trouvé. Essaie une autre recherche ou une autre catégorie.';}
 root.querySelector('#glossary-search').addEventListener('input',filter);
 root.querySelectorAll('[data-glossary-filter]').forEach(b=>b.onclick=()=>{category=b.dataset.glossaryFilter;root.querySelectorAll('[data-glossary-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter();});filter();
}
if(typeof document!=='undefined')initGlossary();
if(typeof module!=='undefined')module.exports={GLOSSARY_GROUPS,glossaryCategory,glossaryMatches};
