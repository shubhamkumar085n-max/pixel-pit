"use strict";
const $=s=>document.querySelector(s);
const games=[
['Shadow Chase','Runner','Leap across rooftops, collect coins and stay ahead of your shadow.','Double jump over spikes. A second hit while the shadow is close ends the run.','Space, ↑ or tap to jump twice','Jump'],
['Skybound','Open world','Pilot a glider through floating islands and find the seven sun crystals.','Fly freely and follow the gold compass marker. Glide close to each of the seven crystals.','A / D or ← / → to steer · W / S to accelerate or brake','←','→','Brake','Boost'],
['Hollow Pines','Horror','Find the lost flames in a haunted forest. Keep the watchers away.','Collect five flames, then return to camp. Face the watchers to drive them back with your flashlight.','WASD, arrows or drag to move and aim','←','↑','↓','→'],
['Mech Clash','Versus','Challenge a friend to a robot boxing match on one device.','Two players on one device. Get close and release a punch to hit. Hold for a bigger windup. First knockout wins.','Blue uses A / D and F · Red uses ← / → and / to punch','←','→','P1 👊','←','→','P2 👊'],
['Duck Launch','Physics','Launch a fearless duck into a lifebuoy with the perfect bounce.','Drag down and left anywhere, then release. Land in the lifebuoy within three shots to advance.','Drag anywhere and release · ↑ ↓ angle · ← → power · Space fires'],
['Echo Orbit','Time puzzle','Team up with your past selves to power a stranded space station.','Stand on a pad until time resets. Your echo repeats your moves. Use a new pad each loop to light all three at once.','WASD, arrows or drag to move · Each loop lasts 8 seconds','←','↑','↓','→']
];
const icons={
game:'M7 6h10q3 0 4 5l1 6q-1 5-5 1l-2-2H9l-2 2q-4 4-5-1l1-6q1-5 4-5z M6 11h4m-2-2v4m7-1h.1m2.9-2h.1',
heart:'M12 21 3.8 13C-2 6.7 6.2.1 12 6.5 17.8.1 26 6.7 20.2 13Z',
trophy:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5m-5 1h10',
shuffle:'M3 6h3q3 0 6 6t6 6h3m-3-3 3 3-3 3M3 18h3q2 0 3.5-2.6M14.5 8.5Q16 6 18 6h3m-3-3 3 3-3 3',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',down:'m6 9 6 6 6-6',
left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',arrow:'M4 12h16m-7-7 7 7-7 7',
play:'M5 3v18l15-9Z',pause:'M7 4h3v16H7zm7 0h3v16h-3z',close:'M5 5l14 14M5 19 19 5',
people:'M15 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM5 20v-2q0-4 6.5-4t6.5 4v2z',
star:'M10 1h4v4h2v3h6v4h-3v3h-2v4h2v3h-5v-3h-4v3H5v-3h2v-4H5v-3H2V8h6V5h2z'};
function icon(k){const solid=['play','pause','star'].includes(k);return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(solid?1:2.3)+'"><path d="'+icons[k]+'"/></svg>'}
// Seven-row display lettering
const type={
A:[62,99,99,127,99,99,99],B:[126,99,99,126,99,99,126],C:[62,99,96,96,96,99,62],D:[124,102,99,99,99,102,124],E:[127,96,96,126,96,96,127],F:[127,96,96,126,96,96,96],G:[62,99,96,111,99,99,62],H:[99,99,99,127,99,99,99],I:[63,12,12,12,12,12,63],J:[31,6,6,6,6,102,60],K:[99,102,108,120,108,102,99],L:[96,96,96,96,96,96,127],M:[99,119,127,107,99,99,99],N:[99,115,123,111,103,99,99],O:[62,99,99,99,99,99,62],P:[126,99,99,126,96,96,96],Q:[62,99,99,99,107,102,61],R:[126,99,99,126,108,102,99],S:[63,96,96,62,3,3,126],T:[63,12,12,12,12,12,12],U:[99,99,99,99,99,99,62],V:[99,99,99,99,99,54,28],W:[99,99,99,107,127,119,99],X:[99,99,54,28,54,99,99],Y:[51,51,51,30,12,12,12],Z:[127,3,6,28,48,96,127]};
function pixel(str,logo=false){
 let x=0,paths='';
 for(const c of str.toUpperCase()){
 if(!type[c]){x+=4;continue}
 let d='',w=Math.max(...type[c])<64?6:7;
 type[c].forEach((row,y)=>{for(let i=0;i<w;i++)if(row&(1<<i))d+='M'+(x+w-i-1)+' '+y+'h1v1h-1Z'});
 paths+='<path fill="'+(logo&&x>=38?'#f4473f':'currentColor')+'" d="'+d+'"/>';x+=w+1
 }
 return '<svg class="pixel" role="img" aria-label="'+str+'" shape-rendering="crispEdges" viewBox="0 0 '+(x-1)+' 7"><title>'+str+'</title>'+paths+'</svg>'
}
const saved=(key,def)=>{try{return JSON.parse(localStorage.getItem('pit-'+key))??def}catch{return def}};
const keep=(k,v)=>{try{localStorage.setItem('pit-'+k,JSON.stringify(v))}catch{}};
let hearts=saved('likes',[]),records=saved('best',{}),page=0,slide=0;
const pos=i=>(i%2)*100+'% '+Math.floor(i/2)*50+'%';
const nav=[...document.querySelectorAll('nav button')];
$('#logo').innerHTML+=pixel('PixelPit',true);
nav.forEach((b,i)=>{b.innerHTML=icon(['game','heart','trophy'][i])+b.innerHTML;b.onclick=()=>browse(i)});
$('#random').innerHTML=icon('shuffle')+'Surprise me';
$('#random').onclick=()=>launch(Math.floor(Math.random()*games.length));
$('#logo').onclick=()=>{feature(0);browse(0)};
$('.search').insertAdjacentHTML('beforeend',icon('search'));
$('.select').insertAdjacentHTML('beforeend',icon('down'));
$('.tag').innerHTML=icon('star')+'FEATURED GAME';
$('#featured').innerHTML=icon('play')+'Play now';
$('#featured').onclick=()=>launch(slide);
games.forEach(([name,genre],i)=>{
 $('#genre').add(new Option(genre,genre));
 const dot=document.createElement('button');dot.ariaLabel='Feature '+name;dot.onclick=()=>feature(i);$('#dots').append(dot)
});
for(const k of ['left','right']){
 let b=document.createElement('button');b.innerHTML=icon(k);b.ariaLabel=k==='left'?'Previous game':'Next game';b.onclick=()=>feature(slide+(k==='left'?-1:1));$('#next').append(b)
}
function feature(i){
 slide=(i+6)%6;$('#hero').classList.toggle('alt',!!slide);
 $('.art').innerHTML=slide?'<span class="sprite" style="--pos:'+pos(slide)+'"></span>':'';
 $('h1').innerHTML=pixel(games[slide][0]);$('.copy p').textContent=games[slide][2];
 Array.from($('#dots').children).forEach((d,j)=>d.classList.toggle('active',slide===j))
}
function browse(i){
 page=i;nav.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});
 $('#hero').hidden=i!==0;$('.library').style.marginTop=i?'38px':'';
 $('h2').innerHTML=pixel(['All Games','Favorites','Records'][i]);$('#genre').value=$('#query').value='';cards()
}
function best(i){return records[i]==null?'No record yet':(['Best · '+records[i]+' pts','Fastest · '+records[i]+'s','Best · '+records[i]+' pts','Matches · '+records[i],'Best · '+records[i]+' pts','Fastest · '+records[i]+'s'][i])}
function cards(){
 const root=$('#cards');root.replaceChildren();
 games.forEach(([name,g],i)=>{
 if(page===1&&!hearts.includes(i)||$('#genre').value&&$('#genre').value!==g||!name.toLowerCase().includes($('#query').value.trim().toLowerCase()))return;
 const item=document.createElement('article');item.className='card';
 item.innerHTML='<button class="launch"><span class="cover"><span class="sprite" style="--pos:'+pos(i)+'"></span></span><span class="cardfoot"><span><strong>'+name+'</strong><span class="meta">'+(page===2?icon("trophy")+best(i):g+'<b></b>'+icon(i===3?'game':'people')+(i===3?'2 Players':'1 Player'))+'</span></span>'+icon('arrow')+'</span></button><button class="heart">'+icon('heart')+'</button>';
 const like=item.lastChild;
 function mark(){const on=hearts.includes(i);like.classList.toggle('on',on);like.ariaLabel=(on?'Remove from favorites · ':'Add to favorites · ')+name;like.setAttribute('aria-pressed',on)}
 mark();like.onclick=()=>{hearts=hearts.includes(i)?hearts.filter(a=>a!==i):[...hearts,i];keep('likes',hearts);if(page===1)cards();else mark()};
 item.firstChild.onclick=()=>launch(i);root.append(item)
 });
 if(!root.children.length)root.innerHTML='<p class="empty">'+(page===1&&!hearts.length?'Tap the heart on a game to save it here.':'No games found. Try another title or genre.')+'</p>'
}
$('#query').oninput=$('#genre').onchange=cards;feature(0);browse(0);
const dialog=$('dialog'),canvas=$('canvas'),ctx=canvas.getContext('2d'),overlay=$('#overlay');
let current,scene,mode='closed',time=0,frame=0,prev=0,pressed=new Set(),drag=null;
const down=(...a)=>a.some(k=>pressed.has(k));
function resetControls(){pressed.clear();drag=null;document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
function show(state,name,info,action,tag){
 mode=state;resetControls();$('#pause').disabled=state!=='paused';$('#pause').innerHTML=icon('play');
 overlay.hidden=false;$('h4').innerHTML=pixel(name);$('.intro p').textContent=info;$('.intro small').textContent=tag;
 $('#start').innerHTML=icon('play')+action;$('#start').focus({preventScroll:true})
}
function launch(i){
 current=i;time=0;const g=games[i];$('#title').textContent=g[0];$('#help').textContent=g[4];$('#pad').replaceChildren();
 const bindings=[['Space'],['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'],['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'],['KeyA','KeyD','KeyF','ArrowLeft','ArrowRight','Slash'],[],['ArrowLeft','ArrowUp','ArrowDown','ArrowRight']];
 g.slice(5).forEach((s,j)=>{
 let b=document.createElement('button'),k=bindings[i][j];b.textContent=s;b.className='padkey';
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(mode==='play'){key(k,true);b.classList.add('held')}};
 b.onlostpointercapture=()=>{key(k,false);b.classList.remove('held')};$('#pad').append(b)
 });
 scene=engines[i]();scene.draw();dialog.showModal();show('ready',g[0],g[3],'Start game',best(i))
}
function play(){
 if(mode==='over'){time=0;scene=engines[current]()}
 mode='play';overlay.hidden=true;$('#pause').disabled=false;$('#pause').innerHTML=icon('pause');$('#pause').ariaLabel='Pause';
 prev=performance.now();cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)
}
function pause(){
 if(mode==='paused')return play();
 if(mode!=='play')return;
 cancelAnimationFrame(frame);show('paused','Paused',games[current][3],'Resume','GAME PAUSED');$('#pause').ariaLabel='Resume'
}
function finish(name,summary,score){
 if(mode!=='play')return;
 const i=current;
 if(score!=null){records[i]=i===3?(records[i]||0)+1:records[i]==null?score:[1,5].includes(i)?Math.min(score,records[i]):Math.max(score,records[i]);keep('best',records)}
 show('over',name,summary,'Play again',best(i))
}
function loop(t){
 if(mode!=='play')return;
 let dt=Math.min(.06,Math.max(0,(t-prev)/1000));prev=t;
 while(dt>0&&mode==='play'){const d=Math.min(dt,1/90);time+=d;scene.step(d);dt-=d}
 scene.draw();if(mode==='play')frame=requestAnimationFrame(loop)
}
function key(k,on){
 if(mode!=='play')return;
 if(on){if(!pressed.has(k)){pressed.add(k);scene.key?.(k,true)}}
 else if(pressed.delete(k))scene.key?.(k,false)
}
window.addEventListener('keydown',e=>{
 if(!dialog.open)return;
 if(e.code==='KeyP'&&!e.repeat){pause();return}
 if(e.code==='KeyR'&&!e.repeat&&['play','paused'].includes(mode)){mode='over';play();return}
 if(mode==='play'&&e.code!=='Escape'){if(['Space','Slash','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();key(e.code,true)}
});
window.addEventListener('keyup',e=>key(e.code,false));
window.addEventListener('blur',()=>{if(mode==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*450/r.height}}
canvas.onpointerdown=e=>{if(mode!=='play'||drag)return;canvas.setPointerCapture(e.pointerId);const p=point(e);drag={...p,start:p,id:e.pointerId};scene.pointer?.(p,'down')};
canvas.onpointermove=e=>{if(drag?.id===e.pointerId){Object.assign(drag,point(e));scene.pointer?.(drag,'move')}};
canvas.onpointerup=e=>{if(drag?.id===e.pointerId){scene.pointer?.(point(e),'up');drag=null}};
canvas.onpointercancel=()=>{drag=null};
$('#start').onclick=play;$('#pause').onclick=pause;$('#restart').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10a9 9 0 1 1 1 7 M3 3v7h7"/></svg>';$('#restart').onclick=()=>{mode='over';play()};$('#close').innerHTML=icon('close');$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{mode='closed';cancelAnimationFrame(frame);resetControls();cards()};

