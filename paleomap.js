'use strict';
const GLOBE_RAD=Math.PI/180;
function nearestPaleoFrame(age,frames){if(!Number.isFinite(age)||!frames.length)return null;return frames.reduce((b,f)=>Math.abs(f.age-age)<Math.abs(b.age-age)?f:b,frames[0]);}
function projectGlobe(lat,lon,camera){
 const a=lat*GLOBE_RAD,d=(lon-camera.lon)*GLOBE_RAD,c=camera.lat*GLOBE_RAD;
 const z=Math.sin(a)*Math.sin(c)+Math.cos(a)*Math.cos(c)*Math.cos(d);
 return {x:180+164*Math.cos(a)*Math.sin(d),y:180-164*(Math.cos(c)*Math.sin(a)-Math.sin(c)*Math.cos(a)*Math.cos(d)),visible:z>.12,z};
}
function unprojectGlobe(x,y,camera){
 const z=Math.sqrt(Math.max(0,1-x*x-y*y)),c=camera.lat*GLOBE_RAD;
 return {lat:Math.asin(Math.max(-1,Math.min(1,y*Math.cos(c)+z*Math.sin(c))))/GLOBE_RAD,lon:(Math.atan2(x,Math.cos(c)*z-Math.sin(c)*y)/GLOBE_RAD+camera.lon+540)%360-180};
}
function placePaleoLabels(labels,fontSize=13){
 const placed=[];
 for(const label of labels){const width=label.name.length*fontSize*.54+8,height=fontSize+7;let best=null;
  for(const dy of [-13,18,-34,39,-55,60,-80,85,-105,110])for(const dx of [0,-45,45,-90,90,-140,140]){
   const x=Math.max(width/2+4,Math.min(716-width/2,label.x+dx)),y=Math.max(height,Math.min(354,label.y+dy)),box={left:x-width/2,right:x+width/2,top:y-fontSize,bottom:y+5};
   const overlap=placed.reduce((s,p)=>s+Math.max(0,Math.min(box.right,p.box.right)-Math.max(box.left,p.box.left))*Math.max(0,Math.min(box.bottom,p.box.bottom)-Math.max(box.top,p.box.top)),0),score=overlap*1e6+(x-label.x)**2+(y-label.y)**2;
   if(!best||score<best.score)best={...label,tx:x,ty:y,box,score};
  }placed.push(best);
 }return placed;
}
function initPaleoMap(){
 const root=document.querySelector('#paleo-map');
 root.innerHTML=`<header class="globe-heading"><h2 id="map-title">Les continents au fil du temps</h2></header><div class="globe-age"><strong id="map-age">Chargement…</strong><span id="map-period"></span></div><div class="globe-orbit" id="globe-orbit"><canvas id="globe-canvas" width="360" height="360" role="img" aria-label="Globe paléogéographique en cours de chargement" tabindex="0"></canvas><svg id="globe-labels" viewBox="0 0 360 360" aria-hidden="true"></svg></div><div class="globe-buttons"><button type="button" id="globe-play" aria-label="Lire l’animation depuis le Cambrien" aria-pressed="false"><span aria-hidden="true">▶</span> Lecture</button><button type="button" id="globe-rotate" aria-pressed="false">Rotation libre</button></div><p class="globe-instruction" id="globe-instruction">Déplace le curseur sur l’axe des dates.</p><p id="map-context" class="globe-context"></p>`;
 const get=id=>root.querySelector('#'+id),canvas=get('globe-canvas'),ctx=canvas.getContext('2d',{alpha:true}),size=360,radius=164,cache=new Map();
 let frames=[],pendingAge=538.8,requested=null,displayed=null,camera={lat:0,lon:0},free=false,scheduled=false,drag=null,playing=false,paused=false,playTimer=null,playAge=538.8;
 const pixels=ctx.createImageData(size,size),samples=[];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const nx=(x+.5-size/2)/radius,ny=(size/2-y-.5)/radius,r2=nx*nx+ny*ny;if(r2<=1)samples.push({p:(y*size+x)*4,x:nx,y:ny,z:Math.sqrt(1-r2)});}
 function render(){
  scheduled=false;if(!displayed)return;const texture=cache.get(displayed.age)?.texture;if(!texture)return;
  const c=camera.lat*GLOBE_RAD,cos=Math.cos(c),sin=Math.sin(c),lon=camera.lon*GLOBE_RAD,p=pixels.data;
  for(const s of samples){const latitude=Math.asin(Math.max(-1,Math.min(1,s.y*cos+s.z*sin))),longitude=Math.atan2(s.x,cos*s.z-sin*s.y)+lon;
   const u=((longitude/(2*Math.PI)+.5)%1+1)%1,v=.5-latitude/Math.PI,ix=Math.min(719,Math.floor(u*720)),iy=Math.min(359,Math.max(0,Math.floor(v*360))),value=texture[(iy*720+ix)*4];
   const rgb=value>200?[222,226,194]:value>50?[77,109,91]:[142,195,220],shade=.94+.06*s.z;
   p[s.p]=rgb[0]*shade;p[s.p+1]=rgb[1]*shade;p[s.p+2]=rgb[2]*shade;p[s.p+3]=255;
  }ctx.putImageData(pixels,0,0);
  const placed=[];let html='';
  for(const l of displayed.labels){const pos=projectGlobe(90-l.y/2,l.x/2-180,camera);if(!pos.visible)continue;
   const width=l.name.length*9.5+8;let chosen=null;
   for(const dy of [-13,19,-37,43,-61,67]){const tx=Math.max(width/2+5,Math.min(355-width/2,pos.x)),ty=Math.max(22,Math.min(344,pos.y+dy)),b={x:tx-width/2,y:ty-18,w:width,h:25};
    if(!placed.some(q=>b.x<q.x+q.w&&b.x+b.w>q.x&&b.y<q.y+q.h&&b.y+b.h>q.y)){chosen={tx,ty,b};break;}}
   if(!chosen)continue;placed.push(chosen.b);html+=`<path d="M${pos.x} ${pos.y}L${chosen.tx} ${chosen.ty-5}"/><circle cx="${pos.x}" cy="${pos.y}" r="2"/><text x="${chosen.tx}" y="${chosen.ty}" text-anchor="middle">${l.name}</text>`;
  }get('globe-labels').innerHTML=html;
 }
 const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(render)}};
 function display(frame){displayed=frame;if(!free)camera={...frame.camera};get('map-age').textContent=frame.age===0?'Aujourd’hui':fmt(frame.age)+' Ma';get('map-context').textContent=frame.context;canvas.setAttribute('aria-label',`Globe de ${frame.age} Ma. ${frame.context} ${free?'Rotation libre active.':'Orientation automatique.'}`);schedule();}
 function update(age){
  if(!Number.isFinite(age))return;pendingAge=Math.max(0,Math.min(538.8,age));window.paleoAge=pendingAge;
  const unit=typeof units!=='undefined'?units.find((u,i)=>i<12&&pendingAge<=u.start&&pendingAge>=u.end):null;get('map-period').textContent=unit?NAMES[unit.id]:'';
  const frame=nearestPaleoFrame(pendingAge,frames);if(!frame||requested===frame)return;requested=frame;
  if(cache.get(frame.age)?.texture){display(frame);return;}
  const img=new Image();cache.set(frame.age,{img});img.onload=()=>{const off=document.createElement('canvas');off.width=720;off.height=360;const c=off.getContext('2d');c.drawImage(img,0,0,720,360);cache.get(frame.age).texture=c.getImageData(0,0,720,360).data;if(requested===frame)display(frame);const loaded=[...cache].filter(([age,v])=>v.texture);while(loaded.length>8){const [age]=loaded.shift();if(age!==requested?.age&&age!==displayed?.age)cache.delete(age)}};
  img.onerror=()=>{if(requested===frame){get('map-age').textContent='Globe indisponible';get('map-context').textContent='Recharge la page pour réessayer.';requested=null}};img.src=frame.mask;
 }
 function stop(resume=false){const cursor=document.querySelector('.playback-cursor');if(cursor)cursor.hidden=true;if(!playing&&!paused)return;paused=resume;playing=false;clearTimeout(playTimer);playTimer=null;get('globe-play').setAttribute('aria-pressed','false');get('globe-play').setAttribute('aria-label',resume?'Reprendre l’animation':'Lire l’animation depuis le Cambrien');get('globe-play').innerHTML='<span aria-hidden="true">▶</span> '+(resume?'Reprendre':'Lecture');}
 function explore(age){window.syncTimelineAge?.(age);update(age);const area=document.querySelector('#timeline'),view=document.querySelector('#timeline-scroll');if(!area||!view)return;const x=(538.8-age)/538.8*area.offsetWidth;if(x<view.scrollLeft+20||x>view.scrollLeft+view.clientWidth-20)view.scrollLeft=Math.max(0,x-view.clientWidth/2);const cur=document.querySelector('.playback-cursor');if(cur){cur.hidden=false;cur.style.left=(538.8-age)/538.8*100+'%';const label=cur.querySelector('span');label.textContent=fmt(age)+' Ma';const safe=Math.max(view.scrollLeft+55,Math.min(view.scrollLeft+view.clientWidth-55,x));label.style.left=(safe-x)+'px';}}
 get('globe-play').onclick=()=>{if(playing){stop(true);return;}if(!frames.length)return;if(!paused)playAge=538.8;paused=false;playing=true;get('globe-play').setAttribute('aria-pressed','true');get('globe-play').setAttribute('aria-label','Mettre l’animation en pause');get('globe-play').innerHTML='<span aria-hidden="true">Ⅱ</span> Pause';const tick=()=>{if(!playing)return;explore(playAge);if(playAge<=0){stop();return;}playAge=Math.max(0,playAge-5);playTimer=setTimeout(tick,360)};tick()};
 get('globe-rotate').onclick=()=>{free=!free;get('globe-rotate').setAttribute('aria-pressed',String(free));get('globe-rotate').textContent=free?'Vue automatique':'Rotation libre';get('globe-instruction').textContent=free?'Fais glisser le globe, ou utilise les flèches du clavier.':'Déplace le curseur sur l’axe des dates.';canvas.classList.toggle('is-rotatable',free);if(displayed)canvas.setAttribute('aria-label',`Globe de ${displayed.age} Ma. ${displayed.context} ${free?'Rotation libre active.':'Orientation automatique.'}`);if(!free&&displayed)camera={...displayed.camera};schedule();};
 canvas.addEventListener('pointerdown',e=>{if(!free)return;stop();drag={x:e.clientX,y:e.clientY,lat:camera.lat,lon:camera.lon};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;camera={lon:drag.lon-(e.clientX-drag.x)*.5,lat:Math.max(-85,Math.min(85,drag.lat+(e.clientY-drag.y)*.5))};schedule()});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>drag=null);
 canvas.addEventListener('keydown',e=>{if(!free||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();stop();camera.lon+=(e.key==='ArrowLeft'?10:e.key==='ArrowRight'?-10:0);camera.lat=Math.max(-85,Math.min(85,camera.lat+(e.key==='ArrowUp'?-10:e.key==='ArrowDown'?10:0)));schedule()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});window.addEventListener('hashchange',()=>{if(location.hash!=='#frise')stop()});
 window.updatePaleoMap=update;window.explorePaleoAge=explore;window.stopPaleoPlayback=()=>stop(false);
 fetch('assets/globe/frames.json').then(r=>{if(!r.ok)throw Error('Globe indisponible');return r.json()}).then(data=>{frames=data;update(pendingAge)}).catch(()=>{get('map-age').textContent='Globe indisponible';get('map-context').textContent='Recharge la page pour réessayer. La frise reste accessible.'});
}
if(typeof document!=='undefined')initPaleoMap();
if(typeof module!=='undefined')module.exports={nearestPaleoFrame,placePaleoLabels,projectGlobe,unprojectGlobe};
