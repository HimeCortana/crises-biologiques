'use strict';
SOURCES.taphonomy={label:'A. K. Behrensmeyer / Smithsonian (2019) · Les différentes voies de fossilisation',url:'https://www.smithsonianmag.com/smithsonian-institution/how-do-fossils-form-1-180972340/'};
const FOSSIL_STEPS=[
 {title:'Un organisme meurt',text:'Un reste arrive au fond de l’eau. Il peut être consommé, dispersé ou décomposé : la conservation ne commence pas automatiquement à la mort.'},
 {title:'Un enfouissement protecteur',text:'Du sable ou de la vase recouvre les restes. Un enfouissement rapide limite souvent leur destruction. Le transport peut cependant déplacer ou désarticuler les éléments.'},
 {title:'Des transformations',text:'Les sédiments s’accumulent. Selon le milieu, des minéraux remplissent les pores, remplacent certains matériaux, ou un moulage se forme après dissolution. Une partie de la matière initiale peut aussi subsister.'},
 {title:'Une archive dans la roche',text:'La compaction et la cimentation transforment le dépôt. La pression et les transformations chimiques peuvent aplatir ou déformer le fossile. Il conserve donc une information partielle, parfois modifiée.'},
 {title:'Une découverte à étudier',text:'L’érosion peut remettre les couches à l’affleurement. Le fossile est documenté dans son contexte, préparé et étudié. Son emplacement dans les couches compte autant que son aspect.'}
];
let fossilStep=0,reconstructionStep=0;
const fishOutline='M100 124 Q155 65 270 72 Q365 76 447 118 L580 70 L560 124 L580 180 L447 137 Q355 192 245 176 Q156 176 100 124Z';
function fossilFish(mode='body',color='#89b3a7'){
 if(mode==='body')return `<path d="${fishOutline}" fill="${color}" stroke="#794b56" stroke-width="3"/><path d="m259 75 55-42 42 46m-111 96 45 34 47-31" fill="#d3d8ba" stroke="#794b56" stroke-width="2"/><circle cx="143" cy="115" r="8" fill="#794b56"/><path d="M176 93q-22 37 0 62" fill="none" stroke="#794b56" stroke-width="2"/>`;
 return `<g fill="none" stroke="#794b56" stroke-width="4" stroke-linecap="round"><path d="M115 124H450L568 83M450 124l118 44M115 124l39-26 22 17-11 38-42-10z"/>${[190,220,250,280,310,340,370,400,430].map((x,i)=>`<path d="M${x} 124q15 -${30-i*2} 7 -${39-i*2}m-7 ${39-i*2}q15 ${30-i*2} 7 ${39-i*2}"/>`).join('')}</g>`;
}
function fossilDiagram(value){
 const progress=Math.max(0,Math.min(1,value/100)),stage=Math.min(4,Math.floor(value/20));
 const burial=Math.min(1,progress/.48),decay=Math.max(0,Math.min(1,(progress-.12)/.28));
 const mineral=Math.max(0,Math.min(1,(progress-.35)/.35)),erosion=Math.max(0,(progress-.8)/.2);
 const surface=243-180*burial;
 const landscape=`M0 ${surface+erosion*181} L140 ${surface+erosion*162} L280 ${surface+erosion*150} L420 ${surface+erosion*144} L550 ${surface+erosion*177} L720 ${surface+erosion*177} V310 H0Z`;
 const layers=['#dcc89f','#cabb9d','#cfb794','#c2ab8e','#d1c3ac'];
 const scene=`<defs><clipPath id="sediment-cut"><path d="${landscape}"/></clipPath><pattern id="sediment-grain" width="35" height="25" patternUnits="userSpaceOnUse"><circle cx="7" cy="9" r="1" fill="#794b56" opacity=".17"/><circle cx="25" cy="19" r="1.3" fill="#fff" opacity=".3"/></pattern></defs>
 <rect width="720" height="310" fill="#d5e8e4"/><rect width="720" height="310" fill="#eff2e7" opacity="${erosion}"/>
 <g opacity="${1-erosion}" stroke="#93b8b2" stroke-width="2" fill="none"><path d="M0 24q90 15 180 0t180 0 180 0 180 0M0 48q90 15 180 0t180 0 180 0 180 0"/><path d="M40 232q-30-29-8-50m8 42q22-30 4-49" opacity="${1-burial}"/></g>
 <g clip-path="url(#sediment-cut)"><rect width="720" height="310" fill="${layers[0]}"/>${[95,130,165,200,240,278].map((y,i)=>`<path d="M0 ${y}q170 -8 350 0t370 0v42H0Z" fill="${layers[i%5]}" stroke="#9b896e" stroke-width="1"/>`).join('')}<rect width="720" height="310" fill="url(#sediment-grain)"/></g>
 <path d="${landscape}" fill="none" stroke="#99816b" stroke-width="2"/>
 <g transform="translate(60 126) scale(.67)"><g opacity="${1-decay}">${fossilFish('body')}</g><g opacity="${decay}">${fossilFish('skeleton')}</g><g fill="none" stroke="#c69a50" stroke-width="5" opacity="${mineral}"><path d="M183 124H441"/>${[210,250,290,330,370,410].map(x=>`<circle cx="${x}" cy="124" r="5"/>`).join('')}</g></g>
 <g opacity="${Math.max(0,(progress-.9)*10)}" transform="translate(420 194) rotate(-25)"><rect width="75" height="18" rx="6" fill="#a27b60" stroke="#794b56"/><path d="M0 0h-24v18H0Z" fill="#d6c6a4" stroke="#794b56"/><path d="M-24 3h-14m14 6h-16m16 6h-13" stroke="#794b56" stroke-width="2"/></g>
 <text x="25" y="${Math.max(32,surface-15)}" fill="#426f68" font-family="Dosis,sans-serif" font-size="18">${erosion>.4?'Érosion et affleurement':'Eau'}</text>
 <text x="505" y="282" fill="#633944" font-family="Dosis,sans-serif" font-size="18">${progress>.65?'Roche sédimentaire':'Sédiments'}</text>`;
 return `<svg class="fossil-svg" viewBox="0 0 720 310" role="img" aria-label="Coupe schématique : ${FOSSIL_STEPS[stage].title}. Les couches s’accumulent autour des restes.">${scene}</svg>`;
}
function reconstructionDiagram(step,color='#b99568'){
 const complete=step>0,volume=step>1;
 return `<svg class="fossil-svg" viewBox="0 0 720 290" role="img" aria-label="Schéma de reconstitution d’un poisson fictif : restes, squelette complété, volume et coloration"><rect width="720" height="290" fill="#f6f0df"/>${volume?`<path d="${fishOutline}" fill="${color}" fill-opacity=".65" stroke="#598a83" stroke-width="3" stroke-dasharray="8 5"/>`:''}<g opacity="${step===3?'.45':'1'}">${fossilFish('skeleton')}</g>${complete?'<path d="m226 79 58-43 50 47m-98 92 42 37 48-36" stroke="#598a83" fill="none" stroke-width="3" stroke-dasharray="6 5"/>':''}${step===0?'<rect x="255" y="68" width="80" height="109" fill="#f6f0df"/><path d="m262 124 64 0" stroke="#598a83" stroke-width="3" stroke-dasharray="6 6"/>':''}${step===3?'<path d="M145 100q120-40 270 17" fill="none" stroke="#633944" stroke-width="10" opacity=".35"/>':''}<path d="M100 225H580m-480-7v14m480-14v14" stroke="#794b56" stroke-width="2"/><text x="340" y="249" text-anchor="middle">Longueur représentée : 8 cm (exemple fictif)</text><path d="M100 269h120m-120-5v10m120-10v10" stroke="#794b56" stroke-width="3"/><text x="234" y="275">Échelle : 2 cm</text></svg>`;
}
const RECONSTRUCTION=[
 ['Observer les restes','On relève les éléments réellement conservés, leur position, leurs dimensions et l’échelle. Une partie manquante reste une partie inconnue : on ne la mesure pas directement.'],
 ['Compléter avec des comparaisons','Les articulations, la symétrie et les fossiles de proches parents aident à proposer un squelette complet. Les éléments ajoutés sont distingués des pièces observées.'],
 ['Proposer un volume et une taille','Les os et leurs surfaces d’attache contraignent certains muscles. Des comparaisons anatomiques et des modèles proposent les tissus manquants. Longueur totale et masse sont estimées, avec une incertitude plus grande pour un fossile incomplet.'],
 ['Confronter les couleurs possibles','La teinte actuelle d’un fossile n’est généralement pas celle de l’animal vivant. Sans trace de pigmentation, plusieurs couleurs restent possibles : le paléoart doit montrer qu’il s’agit d’hypothèses.']
];
let lastFossilStage=-1;
function renderFossilProgress(value){
 fossilStep=Math.min(4,Math.floor(value/20));
 document.querySelector('#fossil-stage-image').innerHTML=fossilDiagram(value);
 const title=FOSSIL_STEPS[fossilStep].title;
 document.querySelector('#fossil-time').setAttribute('aria-valuetext',title);
 document.querySelector('#fossil-time-label').textContent=title;
 if(lastFossilStage!==fossilStep){document.querySelector('#fossil-stage-copy').innerHTML=`<h4>${title}</h4><p>${FOSSIL_STEPS[fossilStep].text}</p>`;lastFossilStage=fossilStep;}
}
function renderReconstruction(i){reconstructionStep=i;const color=document.querySelector('[name="fish-color"]:checked')?.value||'#b99568';document.querySelector('#reconstruction-image').innerHTML=reconstructionDiagram(i,color);document.querySelector('#reconstruction-copy').innerHTML=`<h4>${RECONSTRUCTION[i][0]}</h4><p>${RECONSTRUCTION[i][1]}</p>`;document.querySelectorAll('[data-reconstruction-step]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));document.querySelector('#color-hypotheses').hidden=i!==3;}
const fossilSection=document.querySelector('#fossiles');
fossilSection.innerHTML=`<header><p class="eyebrow">LES ARCHIVES DU VIVANT</p><h2 id="fossils-title" tabindex="-1">Formation des fossiles</h2><p>Un fossile est un reste ou une trace d’un organisme ancien. C’est une archive à interpréter : il ne conserve pas forcément tout l’organisme ni son aspect d’origine.</p></header>
<article class="fossil-workshop"><h3>Comment se forme un fossile ?</h3><p>Explore un scénario courant en milieu sédimentaire. Les étapes peuvent se chevaucher ; il existe d’autres voies de conservation.</p><div class="fossil-time-control"><label for="fossil-time">Fais avancer le temps <output id="fossil-time-label" for="fossil-time">Un organisme meurt</output></label><input id="fossil-time" type="range" min="0" max="100" step="0.25" value="0" aria-label="Passage du temps dans le scénario de fossilisation"><div class="fossil-time-ends"><span>Mort de l’organisme</span><span>Découverte du fossile</span></div></div><div class="workshop-grid"><figure><div id="fossil-stage-image"></div><figcaption>Vue en coupe : les restes restent visibles dans les couches pour comprendre les transformations. Le curseur représente une succession d’événements, sans échelle de durée. La fossilisation n’est pas toujours un remplacement complet par des minéraux.</figcaption></figure><div id="fossil-stage-copy" aria-live="polite" aria-atomic="true"></div></div><details class="fossil-read-all"><summary>Lire toutes les étapes sans déplacer le curseur</summary><ol>${FOSSIL_STEPS.map(step=>`<li><h4>${step.title}</h4><p>${step.text}</p></li>`).join('')}</ol></details></article>
<div class="preservation-types"><article><h4>Restes minéralisés</h4><p>Os, dents ou coquilles : la matière initiale peut être partiellement conservée et des minéraux peuvent remplir les pores ou remplacer certains composants.</p></article><article><h4>Moulages et empreintes</h4><p>Une coquille peut se dissoudre et laisser un creux ; son remplissage donne un moulage. Une empreinte de pas est une trace d’activité, pas un fragment du corps.</p></article><article><h4>Conservations exceptionnelles</h4><p>Des films carbonés, de l’ambre ou des conditions particulières conservent parfois des détails de tissus mous. Cela reste très inégal selon les organismes et les milieux.</p></article></div>
<aside class="note"><strong>Pourquoi le registre est incomplet</strong>Les parties dures, certains milieux de dépôt et certains événements de conservation sont surreprésentés. Une absence de fossile ne prouve donc pas automatiquement l’absence de l’organisme.</aside>
<article class="fossil-workshop reconstruction-workshop"><h3>Comment retrouver la forme d’un organisme ?</h3><p>Le travail associe observation, mesure, comparaison et modèles. Ce poisson fictif sert uniquement à montrer la méthode.</p><div class="workshop-buttons" role="group" aria-label="Étapes de reconstitution">${RECONSTRUCTION.map((s,i)=>`<button data-reconstruction-step="${i}" aria-pressed="${i===0}">${['Restes observés','Squelette complété','Volume et taille','Couleurs possibles'][i]}</button>`).join('')}</div><div class="workshop-grid"><figure><div id="reconstruction-image"></div><figcaption>Traits bordeaux : éléments représentés comme observés. Traits verts discontinus et volume coloré : propositions. Exemple fictif : 4 longueurs de la barre d’échelle de 2 cm correspondent à 8 cm.</figcaption></figure><div><div id="reconstruction-copy" aria-live="polite"></div><fieldset id="color-hypotheses" hidden><legend>Comparer des hypothèses artistiques</legend><label><input type="radio" name="fish-color" value="#b99568" checked> Ocre</label><label><input type="radio" name="fish-color" value="#89aaa5"> Gris-vert</label><label><input type="radio" name="fish-color" value="#9b777b"> Brun-roux</label><p>Aucune de ces couleurs n’est démontrée pour cet exemple fictif.</p></fieldset></div></div></article>
<article class="fossil-colors"><h3>Et les couleurs : peut-on vraiment les connaître ?</h3><div class="color-evidence"><article><span class="media-label">LE PLUS SOUVENT</span><h4>La couleur reste inconnue</h4><p>Un squelette ne révèle généralement pas la couleur de la peau. La couleur d’un fossile peut venir des minéraux ou des transformations après l’enfouissement.</p></article><article><span class="media-label">DANS DES CAS EXCEPTIONNELS</span><h4>Des indices de pigmentation subsistent</h4><p>Certains fossiles conservent des mélanosomes, structures contenant de la mélanine, ou des signatures chimiques de pigments. Microscopie, chimie et comparaison avec le vivant peuvent contraindre certaines teintes et certains motifs.</p></article></div><div class="melanosome-chain" role="img" aria-label="Méthode : détail préservé dans un fossile, observation microscopique, analyse chimique et comparaison au vivant, hypothèse de coloration"><span>Fossile avec détails préservés</span><span>Microscopie et analyses chimiques</span><span>Comparaison avec le vivant</span><span>Coloration proposée avec incertitudes</span></div><p><strong>Un exemple réel :</strong> chez <em>Sinosauropteryx</em>, les données de mélanosomes ont permis de proposer des bandes brun-roux sur la queue. Ce résultat ne permet pas de retrouver toutes les couleurs de tous les dinosaures.</p><p><strong>Autre exemple :</strong> un fossile exceptionnel de <em>Psittacosaurus</em> a permis de reconstituer un contraste entre un dessus sombre et un ventre plus clair.</p><aside class="note"><strong>Ce qu’on peut affirmer</strong>La forme des structures microscopiques seule n’est pas une palette universelle. Leur origine, leur chimie et leurs transformations doivent être étudiées. Les nuances exactes et certains motifs restent parfois indéterminés.</aside></article>
`;
renderFossilProgress(0);renderReconstruction(0);
document.querySelector('#fossil-time').addEventListener('input',e=>renderFossilProgress(Number(e.target.value)));
document.querySelector('#reconstitution').addEventListener('click',e=>{const r=e.target.closest('[data-reconstruction-step]');if(r)renderReconstruction(Number(r.dataset.reconstructionStep));});
document.querySelector('#reconstitution').addEventListener('change',e=>{if(e.target.name==='fish-color')renderReconstruction(reconstructionStep);});
// app.js already rendered the source list; extend it with the fossilisation reference.
const sourceItem=document.createElement('li');sourceItem.innerHTML=`<a href="${SOURCES.taphonomy.url}" target="_blank" rel="noopener noreferrer">${SOURCES.taphonomy.label}</a>`;document.querySelector('#source-list').append(sourceItem);

// Separate the two learning pages while preserving the original interactive nodes.
const reconstructionSection=document.querySelector('#reconstitution');
reconstructionSection.innerHTML='<header><p class="eyebrow">DES INDICES À LA RECONSTITUTION</p><h2 tabindex="-1">Reconstituer un organisme</h2><p>Que sait-on de sa forme, de sa taille et de ses couleurs ? On distingue les observations, les comparaisons et les hypothèses.</p></header>';
['.reconstruction-workshop','.fossil-colors'].forEach(selector=>reconstructionSection.append(fossilSection.querySelector(selector)));

const fossilControl=document.querySelector('#fossil-time');
fossilControl.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const before=Number(fossilControl.value),after=Math.max(0,Math.min(100,before+(e.deltaY>0?4:-4)));
 if(after===before)return;
 e.preventDefault();fossilControl.value=after;renderFossilProgress(after);
},{passive:false});
