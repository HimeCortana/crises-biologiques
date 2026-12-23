'use strict';
const PAGE_TITLES={frise:'Les cinq grandes crises biologiques','crise-definition':'C’est quoi une crise ?', 'donnees-generales':'Données générales','sixieme-crise':'6ème crise biologique ?', 'formation-fossiles':'Formation des fossiles',reconstitution:'Reconstituer un organisme',lexique:'Lexique',revision:'Pour réviser à ton rythme'};
const PAGE_ALIASES={fossiles:'formation-fossiles',comparaison:'donnees-generales'};
let activePage='frise',closingForNavigation=false;
const navGroups=[...document.querySelectorAll('.nav-group')];
function closeNavigation(except){navGroups.forEach(group=>{if(group===except)return;group.querySelector('.nav-toggle').setAttribute('aria-expanded','false');group.querySelector('.nav-dropdown').hidden=true;});}
navGroups.forEach(group=>{
 const toggle=group.querySelector('.nav-toggle'),menu=group.querySelector('.nav-dropdown');
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';closeNavigation();toggle.setAttribute('aria-expanded',String(open));menu.hidden=!open;});
 toggle.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();closeNavigation(group);toggle.setAttribute('aria-expanded','true');menu.hidden=false;menu.querySelector('a').focus();}});
 group.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeNavigation();toggle.focus();}});
 group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget)){toggle.setAttribute('aria-expanded','false');menu.hidden=true;}});
});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-group'))closeNavigation();const link=e.target.closest('a[data-route]');if(!link)return;e.preventDefault();navigatePage(link.dataset.route,true,true);});
function updateNavigation(route){
 document.querySelectorAll('.site-nav a[data-route]').forEach(a=>{if(a.dataset.route===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const crisisActive=route.startsWith('crise-')||['donnees-generales','sixieme-crise'].includes(route);
 document.querySelector('#crises-toggle').classList.toggle('is-current',crisisActive);
 document.querySelector('#fossiles-toggle').classList.toggle('is-current',['formation-fossiles','reconstitution'].includes(route));
}
function showPage(route,focus=false){
 activePage=route;
 document.querySelectorAll('[data-page]').forEach(section=>section.hidden=section.dataset.page!==route);
 document.title=PAGE_TITLES[route]+' · SVT - M. Heurtevent';updateNavigation(route);
 if(route==='frise')setTimelineZoom(timelineZoom);
 if(focus){window.scrollTo({top:0,behavior:'instant'});const heading=document.querySelector(`[data-page="${route}"] h1,[data-page="${route}"] h2`);if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
}
function recordCrisisRoute(id){
 const hash='#crise-'+id;if(location.hash!==hash)history.pushState(null,'',hash);
 document.title=CRISES.find(c=>c.id===id).name+' · SVT - M. Heurtevent';updateNavigation('crise-'+id);closeNavigation();
}
function restorePageAfterCrisis(){
 if(closingForNavigation){closingForNavigation=false;return;}
 history.replaceState(null,'','#'+activePage);document.title=PAGE_TITLES[activePage]+' · SVT - M. Heurtevent';updateNavigation(activePage);
}
function navigatePage(raw,push=false,focus=false){
 const route=PAGE_ALIASES[raw]||raw||'frise';closeNavigation();
 if(route.startsWith('crise-')){
  const index=CRISES.findIndex(c=>'crise-'+c.id===route);
  if(index>=0){openCrisis(index,document.querySelector('#crises-toggle'));return;}
 }
 const page=Object.hasOwn(PAGE_TITLES,route)?route:'frise';
 if(dossier.open){closingForNavigation=true;dossier.close();}
 if(push&&location.hash!=='#'+page)history.pushState(null,'','#'+page);
 else if(!push&&route!==page)history.replaceState(null,'','#'+page);
 showPage(page,focus);
}
window.addEventListener('popstate',()=>navigatePage(location.hash.slice(1),false,true));
window.addEventListener('hashchange',()=>navigatePage(location.hash.slice(1),false,true));
navigatePage(location.hash.slice(1),false,false);
