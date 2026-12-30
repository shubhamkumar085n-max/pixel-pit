"use strict";
const C=ctx,PI=Math.PI,{cos,sin,hypot,abs,floor,max,min,round}=Math;
const clamp=(x,a,b)=>min(b,max(x,a)),random=(a,b)=>a+Math.random()*(b-a),distance=(a,b)=>hypot(a.x-b.x,a.y-b.y);
const ink='#1c142e',gold='#ffdc57',red='#ff4766',cyan='#60f4fa';
function box(x,y,w,h,c){C.fillStyle=c;C.fillRect(round(x),round(y),round(w),round(h))}
function ball(x,y,r,c){C.fillStyle=c;C.beginPath();C.arc(x,y,r,0,PI*2);C.fill()}
function poly(c,...a){C.fillStyle=c;C.beginPath();for(let i=0;i<a.length;i+=2)C.lineTo(a[i],a[i+1]);C.closePath();C.fill()}
function line(x,y,a,b,w,c){C.lineWidth=w;C.strokeStyle=c;C.beginPath();C.moveTo(x,y);C.lineTo(a,b);C.stroke()}
function words(s,x,y,size=20,c='white',align='left'){
 C.font='900 '+size+'px monospace';C.textAlign=align;C.textBaseline='middle';C.fillStyle=ink;C.fillText(s,x+2,y+2);C.fillStyle=c;C.fillText(s,x,y)
}
function hud(a,b){box(0,0,800,42,'#100d23bd');words(a,17,22,20,gold);words(b,782,22,19,'white','right')}
function background(...colors){const g=C.createLinearGradient(0,0,0,450);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));box(0,0,800,450,g)}
function glow(x,y,r,c){let g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');box(x-r,y-r,2*r,2*r,g)}
function star(x,y,r,c){poly(c,x,y-r,x+r*.32,y-r*.28,x+r,y,x+r*.32,y+r*.28,x,y+r,x-r*.32,y+r*.28,x-r,y,x-r*.32,y-r*.28)}
function sprite(rows,palette,x,y,size,flip=1){
 C.save();C.translate(round(x),round(y));C.scale(flip,1);
 rows.forEach((row,j)=>[...row].forEach((k,i)=>{if(palette[k])box((i-row.length/2)*size,(j-rows.length/2)*size,size,size,palette[k])}));C.restore()
}
function particles(){
 let list=[];return {burst(x,y,c,n=14){for(let i=0;i<n;i++)list.push({x,y,c,v:random(-130,130),w:random(-190,45),life:random(.16,.58)})},
 step(d){for(let a of list){a.x+=a.v*d;a.y+=a.w*d;a.w+=490*d;a.life-=d}list=list.filter(a=>a.life>0)},
 draw(){for(let a of list)box(a.x,a.y,5,5,a.c)}}
}
function move(p,d,speed){
 let x=+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),y=+down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
 if(drag){x=drag.x-drag.start.x;y=drag.y-drag.start.y;if(hypot(x,y)<6)x=y=0}
 let h=hypot(x,y)||1;p.x=clamp(p.x+speed*d*x/h,17,783);p.y=clamp(p.y+speed*d*y/h,58,432);if(x||y)p.angle=Math.atan2(y,x)
}
function clouds(t){
 for(let i=0;i<9;i++){const x=((i*397-t*13)%1050+1050)%1050-110,y=60+i*59%150;for(let j=-2;j<=2;j++)box(x+29*j,y-25+abs(j)*9,38,33-abs(j)*9,'#ffffff98')}
}
const ninja=['....kkkkkk...','...kppppppk..','..kpppvppppk.','..kppkkkkkkk.','..kpkkwwkkwk.','...kkkkkkkk..','.rrrRRRRRR...','r..kkvvkk.k..','..kkppppkkk..','...kkkkk.....','..kppkkpk....','.kkk...kkk...'];
function shadow(){
 let y=350,v=0,jumps=0,meters=0,coins=0,danger=0,items=[],end=350,fx=particles(),history=[];
 function fill(){while(end<1150){
 let x=end;items.push({x,kind:'trap'});if(meters>1100&&Math.random()<.45)items.push({x:x+42,kind:'trap'});
 for(let i=-1;i<3;i++)items.push({x:x+32*i,y:245+abs(i)*11,kind:'coin'});
 end+=random(315,455)+min(160,meters*.012)
 }}
 fill();
 function jump(){if(jumps<2){v=-490;jumps++;fx.burst(143,y,'#fce3ce',6)}}
 return {key(k){if(['Space','ArrowUp','KeyW'].includes(k))jump()},pointer(p,s){if(s==='down')jump()},
 step(d){
 let speed=min(485,235+time*4),delta=speed*d;meters+=delta;end-=delta;danger=max(0,danger-d);fx.step(d);
 v+=1280*d;y+=v*d;if(y>=350){y=350;v=jumps=0}
 history.push([time,y]);while(history.length>1&&history[1][0]<time-.31)history.shift();
 for(let a of items){
 a.x-=delta;
 if(a.kind==='coin'&&hypot(a.x-142,a.y-y+24)<32){coins++;a.used=true;fx.burst(a.x,a.y,gold,6)}
 if(a.kind==='trap'&&abs(a.x-142)<24&&y>320&&!a.used&&danger<4.25){
 a.used=true;fx.burst(140,y,red,24);
 if(danger>0){let score=floor(meters/10)+coins*10;return finish('Caught',score+' points · '+coins+' coins · '+floor(meters/10)+' m',score)}
 danger=5
 }}
 items=items.filter(a=>a.x>-50&&!a.used);fill()
 },
 draw(){
 background('#802971','#f55575','#ffac67','#6a356d');ball(572,167,83,'#ffe88b');
 for(let i=0;i<21;i++)box((i*183+1000-meters*.08%1000)%1000-100,70+i*17%150,98,6,'#ffb57b88');
 for(let layer=0;layer<3;layer++){
 const c=['#b65480','#73356e','#432356'][layer];
 for(let i=-1;i<10;i++){
 const x=i*148-(meters*(layer+1)*.14)%148;
 const h=198+layer*42+sin((i+floor(meters*(layer+1)*.14/148))*42)*29;
 if(!layer){poly(c,x-100,400,x+55,h,x+229,400);continue}
 box(x,h,110,210,c);for(let j=0;j<3;j++){
 const w=42+j*14;box(x+56-w*.59,h-66+j*32,w*1.2,38,c);
 poly(c,x+53-w,h-53+j*32,x+53,h-95+j*32,x+53+w,h-53+j*32);
 for(let l=-1;l<=1;l++)box(x+51+l*13,h-50+j*32,6,9,'#ff9968')
 }box(x+51,h-118,4,34,c)
 }}
 box(0,350,800,100,ink);for(let i=0;i<24;i++){let x=i*40-meters%40;box(x,350,39,7,'#f78083');box(x+1,358,37,11,'#7c4884');box(x+4,371,31,6,'#522d61');box(x,395,36,55,'#332044')}
 for(let a of items){
 if(a.kind==='trap'){poly(ink,a.x-21,350,a.x,307,a.x+21,350);poly('#fff3ba',a.x-15,348,a.x,315,a.x+15,348);poly(red,a.x,321,a.x,348,a.x+13,348)}
 else{ball(a.x,a.y,11,'#bd5a36');ball(a.x,a.y,9,gold);box(a.x-3,a.y-6,4,11,'#fff7c1')}
 }
 let sy=history[0]?.[1]??350,sx=danger?90:38;
 glow(sx,sy-19,56,'#ff134388');sprite(ninja,{k:'#280f2c',p:'#630d43',w:red,r:red,R:'#ed1754',v:'#850f52'},sx,sy-24,4);
 for(let i=0;i<10;i++)box(122-i*5,y-25+sin(time*15+i*.6)*4,7,7,'#fc1840');
 sprite(ninja,{k:'#140e22',p:'#452964',v:'#8751a7',w:'white',r:red,R:'#fd143a'},142,y-24+(jumps?0:sin(time*22)*3),4);
 fx.draw();hud('COINS '+coins+'   '+floor(meters/10)+' m',danger?'DANGER  '+danger.toFixed(1)+'s':'SCORE '+(floor(meters/10)+coins*10))
 }}
}
// Perspective projection of a free-roaming archipelago. Camera follows the glider.
function sky(){
 let x=0,z=0,yaw=0,speed=32,count=0,fx=particles();
 const targets=[[0,145],[-190,245],[180,270],[315,35],[55,-205],[-160,-305],[-324,-34]].map(([x,z])=>({x,z}));
 const islands=Array.from({length:112},(_,i)=>({x:sin(i*439)*560,z:cos(i*937)*560,y:-22-i%8*5,r:11+i*43%26}));
 function nearest(){let a=targets.filter(p=>!p.got).sort((a,b)=>hypot(x-a.x,z-a.z)-hypot(x-b.x,z-b.z))[0];return a?Math.atan2(sin(Math.atan2(a.x-x,a.z-z)-yaw),cos(Math.atan2(a.x-x,a.z-z)-yaw)):0}
 function steer(){return +down('ArrowRight','KeyD')-down('ArrowLeft','KeyA')}
 return {step(d){
 yaw+=steer()*d*1.89;speed+=((down('ArrowDown','KeyS')?0:down('ArrowUp','KeyW')?97:43)-speed)*d*4;
 x=clamp(x+sin(yaw)*speed*d,-485,485);z=clamp(z+cos(yaw)*speed*d,-485,485);fx.step(d);
 for(let a of targets)if(!a.got&&hypot(a.x-x,a.z-z)<19){a.got=true;count++;fx.burst(400,282,gold,32);
 if(count===7)return finish('Sky clear','All seven crystals recovered in '+time.toFixed(1)+' seconds.',+time.toFixed(1))}
 },draw(){
 background('#327ed8','#8adefa','#fffcd6','#a6eaff');clouds(time+yaw*29);
 for(let i=0;i<24;i++){const a=((i*83-yaw*430)%1100+1100)%1100-150;poly('#f9ffff91',a,219,a+55,135+i*38%80,a+136,219)}
 const s=sin(yaw),c=cos(yaw);
 function project(a,b,h){const u=(a-x)*c-(b-z)*s,w=(a-x)*s+(b-z)*c+36;return [400+440*u/w,178+(14-h)*440/w,w]}
 let faces=[];
 function face(col,...pts){if(pts.some(p=>p[2]<4))return;faces.push({col,pts,z:pts.reduce((v,p)=>v+p[2],0)/pts.length})}
 for(let a of [...islands,...targets.map(p=>({...p,r:24,y:-10}))]){
 let [u,v,w]=project(a.x,a.z,a.y);if(w<5||u<-500||u>1300)continue;
 let ring=[],rim=[];for(let i=0;i<8;i++){
 let xx=a.x+cos(i*PI/4)*a.r,zz=a.z+sin(i*PI/4)*a.r;
 ring.push(project(xx,zz,a.y));rim.push(project(xx,zz,a.y-4))
 }
 const bottom=project(a.x,a.z,a.y-a.r*1.8);
 for(let i=0;i<8;i++){let j=(i+1)%8;face(i%2?'#337466':'#489056',ring[i],ring[j],rim[j],rim[i]);face(['#4a6080','#604b69','#70617f'][i%3],rim[i],rim[j],bottom)}
 face('#9eda58',...ring);
 for(let i=-1;i<=1;i+=2){
 const xx=a.x+i*a.r*.6,zz=a.z+5;
 for(let j=0;j<4;j++){let t=j*PI/2;face(['#268d64','#1c6e60','#42974a','#57ae46'][j],project(xx,zz,a.y+14),project(xx+5*cos(t),zz+5*sin(t),a.y),project(xx-5*sin(t),zz+5*cos(t),a.y))}
 }
 }
 faces.sort((a,b)=>b.z-a.z);for(const f of faces){C.globalAlpha=clamp((640-f.z)/420,.1,1);poly(f.col,...f.pts.flatMap(a=>a.slice(0,2)))}C.globalAlpha=1;
 for(let a of targets)if(!a.got){const [u,v,w]=project(a.x,a.z,3);if(w<34)continue;
 const r=clamp(1950/w,7,58);glow(u,v,r*2.4,'#ffdf37');poly('#ee820f',u,v-r,u+r*.63,v,u,v+r,u-r*.63,v);poly('#ffff91',u,v-r,u,v+r,u-r*.63,v);star(u,v,r*.48,'white')}
 C.save();C.translate(400,315+sin(time*3)*4);C.rotate(steer()*.28);
 poly(ink,-110,14,0,-35,110,14,33,8,0,32,-33,8);poly('#ffc22b',-93,9,0,-29,93,9,30,2,0,20,-30,2);poly('#ef6325',0,-29,30,3,0,21,-30,3);ball(0,8,14,ink);box(-10,4,20,10,'#ab622c');box(-8,19,16,19,'#533149');C.restore();
 fx.draw();hud('CRYSTALS '+count+'/7',time.toFixed(1)+'s');
 let a=nearest();box(291,52,218,34,'#143452c9');words(abs(a)<.15?'STRAIGHT':a<0?'TURN LEFT':'TURN RIGHT',400,69,17,gold,'center');star(400+a*32,91,8,gold);
 ball(723,115,61,'#102d4aba');for(let p of targets)if(!p.got)ball(723+p.x*.09,115-p.z*.09,4,gold);
 let X=723+x*.09,Y=115-z*.09;line(X,Y,X+sin(yaw)*13,Y-cos(yaw)*13,3,'white');ball(X,Y,4,red)
 }}
}
function forest(){
 let p={x:400,y:237,angle:0},camp={...p},fire=[[70,90],[726,105],[670,388],[110,366],[420,79]].map(([x,y])=>({x,y})),n=0,fx=particles();
 let foes=[{x:30,y:260},{x:770,y:230}],health=3,shield=0;
 let trees=Array.from({length:110},(_,i)=>[random(0,800),random(45,468),random(8,26)]);
 function flame(x,y){
 glow(x,y,48,'#ff8c27dc');poly('#ef4722',x-11,y+5,x-6,y-13,x-3,y-9,x+4,y-23+sin(time*9)*4,x+11,y+6,x,y+11);
 ball(x,y+1,6,gold);star(x,y-4,5,'white')
 }
 return {step(d){
 move(p,d,156);fx.step(d);shield=max(0,shield-d);
 for(let f of fire)if(!f.got&&distance(f,p)<25){f.got=true;fx.burst(f.x,f.y,gold);n++;if(n===2||n===4)foes.push({x:p.x<400?780:20,y:200})}
 for(let m of foes){
 let t=Math.atan2(m.y-p.y,m.x-p.x),r=distance(p,m);
 let scared=r<207&&cos(t-p.angle)>.79;
 let v=scared?95:-(38+n*7+min(44,time*.86));
 m.x=clamp(m.x+cos(t)*d*v,10,790);m.y=clamp(m.y+sin(t)*d*v,56,440);
 if(r<20&&shield<=0){health--;shield=2;fx.burst(p.x,p.y,red,18);m.x=p.x<400?780:20;m.y=100;
 if(!health)return finish('Lost','The watchers caught you. You found '+n+' of 5 flames.',n*100)}
 }
 if(n===5&&distance(p,camp)<35){let score=max(501,1500-floor(time*10)+health*50);finish('Escaped','You returned to the campfire in '+time.toFixed(1)+' seconds.',score)}
 },draw(){
 background('#123141','#0d222f','#071321');
 for(let [x,y,r] of trees){box(x-3,y-5,6,13,'#071727');poly('#092030',x-r,y,x,y-r*2.3,x+r,y);poly('#12333c',x-r*.8,y-r*.78,x,y-r*2.8,x+r*.8,y-r*.78)}
 for(let i=0;i<45;i++)box((i*151+time*9)%840-20,48+i*123%395,54,3,'#acdafa0b');
 glow(p.x,p.y,94,'#75e8bc55');
 C.save();C.translate(p.x,p.y);C.rotate(p.angle);C.beginPath();C.moveTo(0,0);C.arc(0,0,207,-.66,.66);C.closePath();C.clip();glow(0,0,218,'#fff2a5e8');C.restore();
 for(let a of fire)if(!a.got)flame(a.x,a.y);
 line(386,245,414,231,6,'#b77847');line(386,231,414,245,6,'#b77847');if(n===5){flame(400,230);words('RETURN',400,266,17,gold,'center')}
 for(let m of foes){let {x,y}=m;glow(x,y,53,'#000619');poly('#060c18',x-18,y+24,x-12,y-16,x+11,y-16,x+19,y+24,x,y+15);
 for(let k of [-1,1]){line(x+k*6,y-10,x+k*19,y-25,4,ink);line(x+k*12,y-18,x+k*11,y-30,3,ink);box(x+k*6-2,y-7,5,4,'#ff1f48');glow(x+k*6,y-5,11,'#ff0c4299')}}
 if(shield<=0||floor(time*9)%2===0){
 C.save();C.translate(p.x,p.y);C.rotate(p.angle);box(-10,-13,18,26,'#994429');box(6,-13,15,7,gold);ball(1,0,10,ink);box(1,-8,9,16,'#f6b565');box(-8,-10,10,19,'#803f22');C.restore()}
 fx.draw();hud(n===5?'BACK TO CAMP':'FLAMES '+n+'/5','LIFE '+'♥ '.repeat(health))
 }}
}
const bot=['...kkkkkk....','..kbbbbbbk...','.kbhhbbbbbk..','.kbbkkkkkkk..','.kbbkwwwwwk..','..kksssssk...','...kkkkkk....','.kkbbhhbbkk..','kbbkbwwbkbk..','kbbkbbbbkbk..','.kkksssskk...','...kkkkkk....','..kbbkkbbk...','..kbbkkbbk...','.kssskksssk..','.kkkkkkkkkk..'];
function duel(){
 let fighters=[{x:205,dir:1,left:'KeyA',right:'KeyD',hit:'KeyF',col:'#318aff',light:'#6bffff'},{x:595,dir:-1,left:'ArrowLeft',right:'ArrowRight',hit:'Slash',col:'#ff415c',light:'#ffd248'}],fx=particles();
 for(let p of fighters)Object.assign(p,{charge:0,cd:0,arm:0,life:100,stun:0});
 function punch(p,o){
 if(p.cd>0||p.stun>0)return;
 const q=p.charge;p.arm=.18;p.cd=.38+.25*q;p.charge=0;let r=abs(o.x-p.x);
 if(r<129+q*39){
 let damage=12+round(q*22);o.life=max(0,o.life-damage);o.stun=.19;o.x=clamp(o.x+p.dir*(20+52*q),52,748);fx.burst(o.x-o.dir*4,240,gold,28);
 if(!o.life)finish(p===fighters[0]?'Blue wins':'Red wins','Knockout in '+time.toFixed(1)+' seconds. Rematch?',1)
 }else fx.burst(p.x+p.dir*118,251,p.light,5)
 }
 return {key(k,on){if(!on)for(let p of fighters)if(k===p.hit)punch(p,fighters.find(a=>a!==p))},
 step(d){fx.step(d);
 for(let p of fighters){
 p.cd=max(0,p.cd-d);p.arm=max(0,p.arm-d);p.stun=max(0,p.stun-d);
 if(p.stun>0)continue;
 if(down(p.hit)&&p.cd<=0)p.charge=min(1,p.charge+d*1.6);else p.charge=0;
 let h=+down(p.right)-down(p.left);p.x=clamp(p.x+h*d*(p.charge?110:215),52,748)
 }
 let [a,b]=fighters;if(b.x-a.x<83){a.x=clamp((a.x+b.x-83)/2,52,665);b.x=a.x+83}
 },draw(){
 background('#171734','#673859','#fd9064');ball(400,235,97,'#ffdb83');
 for(let i=0;i<29;i++){
 let x=i*30,y=125+i*47%150;box(x,y,28,260,'#292347');for(let j=0;j<7;j++)box(x+5,y+9+j*15,12,4,i%2?'#237db6':'#c74464')
 }
 for(let i=0;i<3;i++){box(0,215+i*51,800,8,ink);box(0,215+i*51,800,3,'#9f8ea0')}
 box(0,352,800,98,'#272140');box(0,352,800,8,'#cf95ce');for(let i=0;i<13;i++)line(i*70,360,i*86-100,450,3,'#55376a');
 for(let i=0;i<2;i++){
 let p=fighters[i],x=p.x,y=278+sin(6*time+i)*3,flip=p.dir,u=i?446:24;
 box(u-4,23,338,34,ink);box(u,27,330,26,'#49334f');box(u+(i?(100-p.life)*3.3:0),27,3.3*p.life,26,p.col);
 words((i?'P2 RED':'P1 BLUE')+'   '+p.life+' HP',u,76,20,p.light);box(x-43,345,86,8,ink);
 sprite(bot,{k:ink,b:p.stun?'white':p.col,h:p.light,s:'#adb4ce',w:p.light},x,y,9,flip);
 let ext=p.arm?74:0;box(x+(flip===1?20:-56-ext),y-25,36+ext,23,ink);
 let gx=x+flip*(49+ext-16*p.charge);box(gx-24,y-46,48,51,ink);box(gx-18,y-40,36,39,p.col);box(gx-15,y-39,25,8,p.light);
 if(p.charge){glow(gx,y-20,56,p.light+'aa');box(x-42,176,84,10,ink);box(x-40,178,80*p.charge,6,gold)}
 }
 words('VS',400,43,31,gold,'center');words('HOLD TO CHARGE  /  RELEASE TO PUNCH',400,407,18,'white','center');fx.draw()
 }}
}
function duck(){
 const origin={x:103,y:300};let p={...origin},vx=0,vy=0,angle=.82,power=570,air=false,tries=3,level=1,points=0,goal=619,fx=particles(),roll=0;
 function fire(){
 if(air)return;air=true;vx=power*cos(angle);vy=-power*sin(angle);tries--;fx.burst(p.x,p.y,'#fffada',24)
 }
 function reset(win){
 p={...origin};air=false;roll=0;
 if(win){points+=100+tries*50;tries=3;level++;goal=random(398,745);fx.burst(p.x,p.y,gold)}
 else if(!tries)finish('Splash',points+' points · '+(level-1)+' successful landings.',points)
 }
 function aim(q){let x=origin.x-q.x,y=q.y-origin.y;if(hypot(x,y)<7)return;angle=clamp(Math.atan2(y,x),.1,1.48);power=clamp(hypot(x,y)*(canvas.clientWidth<550?3.6:5.6),180,750)}
 return {key(k,on){if(k==='Space'&&on)fire()},pointer(q,s){if(air)return;
 if(s==='move'||s==='up'){aim({x:origin.x+q.x-drag.start.x,y:origin.y+q.y-drag.start.y});if(s==='up')fire()}},
 step(d){fx.step(d);if(!air){
 angle=clamp(angle+(down('ArrowUp')-down('ArrowDown'))*d,.1,1.48);power=clamp(power+(down('ArrowRight')-down('ArrowLeft'))*d*245,180,750);return}
 const old=p.y;vy+=640*d;p.x+=vx*d;p.y+=vy*d;roll+=d*6;
 if(vy>0&&old<336&&p.y>=336&&abs(p.x-goal)<max(32,59-level*2)){fx.burst(goal,348,gold,40);reset(true);return}
 if(p.y>=367&&vy>0){if(vy<110){reset(false);return}vy*=-.54;vx*=.78;p.y=366;fx.burst(p.x,385,'#dfffff',13)}
 if(p.x>829)reset(false)
 },draw(){
 background('#169ef4','#84ecff','#fdf4af');clouds(time);ball(678,95,42,'#fff698');
 for(let i=0;i<9;i++){let x=i*148-120;poly('#54bdab',x-45,389,x+39,253+i*37%61,x+142,386)}
 box(0,331,800,120,'#208cda');box(0,330,800,7,'#baf9ff');
 for(let i=0;i<60;i++)box((i*87+sin(time+i)*12)%800,345+i*19%109,23,4,'#64deee');
 box(0,357,158,100,'#c77c42');for(let i=0;i<5;i++){box(i*34,350,31,107,'#e19146');box(i*34,350,31,9,'#ffe990')}
 let r=max(32,59-level*2);box(goal-3,297,6,45,ink);poly(red,goal,292,goal+38,303,goal,315);
 box(goal-r-6,345,2*r+12,20,ink);box(goal-r-3,348,2*r+6,14,red);for(let a of [-1,1])box(goal+a*r*.6-7,348,14,14,'white');
 C.save();C.translate(65,340);C.rotate(-angle);box(-23,-29,89,56,ink);box(-19,-24,77,42,'#515272');box(40,-32,24,61,ink);box(43,-27,16,51,'#76799d');C.restore();ball(56,350,28,ink);ball(56,350,18,'#bb6a41');ball(56,350,8,gold);
 if(!air)for(let t=.1;t<1.95;t+=.105){
 let x=103+power*cos(angle)*t,y=300-power*sin(angle)*t+320*t*t;if(y>352)break;ball(x,y,4,ink);ball(x,y,2,'white')
 }
 C.save();C.translate(p.x,p.y);C.rotate(roll);
 sprite(['....kkkkk...','...kyyywyk..','...kyyykyk..','...kyyyykooo','kk.kyyyykoo.','kykyyyyyyk..','.kywwwyyyk..','.kyyyyyyk...','..kkkkkk....'],{y:gold,k:'#592838',o:'#ff792a',w:'#fff8bc'},0,0,4);
 C.restore();fx.draw();hud('ROUND '+level+'   SHOTS '+tries,'SCORE '+points);words('ANGLE '+round(angle*180/PI)+'°    POWER '+round(power/7.5)+'%',460,418,19,'white','center');
 }}
}
function orbit(){
 const home={x:400,y:254},pads=[{x:144,y:279},{x:400,y:101},{x:662,y:290}],colors=[cyan,'#ff74e8',gold],fx=particles();
 let p={...home},path=[],tracks=[],loop=0,n=1,lit=0;
 const ghosts=()=>tracks.map(track=>track[min(track.length-1,floor(loop*60))]);
 function person(q,c,a){
 C.save();C.globalAlpha=a;glow(q.x,q.y,42,c+'88');
 sprite(['..kkkkkk..','.kwwwwwwk.','kwwkkkkwwk','kwkccccckk','kwkcckkckk','.kwwwwwwk.','kkccwwcckk','kwkwwwwkwk','.kkwkkwkk.','..kk..kk..'],{k:ink,w:c,c:'#66569b'},q.x,q.y,4);C.restore()
 }
 return {step(d){
 move(p,d,176);fx.step(d);loop+=d;
 while(path.length<=floor(loop*60))path.push({...p});
 lit=0;for(let a of pads){
 const on=[p,...ghosts()].some(q=>distance(a,q)<32);if(on&&!a.active)fx.burst(a.x,a.y,cyan,9);a.active=on;if(on)lit++
 }
 if(lit===3)return finish('In sync','Station online in '+time.toFixed(1)+' seconds across '+n+' loops.',+time.toFixed(1));
 if(loop>=8){tracks.push(path);if(tracks.length>2)tracks.shift();loop=0;n++;path=[];p={...home};fx.burst(p.x,p.y,'white',24)}
 },draw(){
 background('#0f0c2c','#2a185b','#190f37');
 for(let i=0;i<129;i++){let x=i*173%800,y=i*239%450;box(x,y,2,2,'#c4affa');if(i%19===0)star(x,y,5+sin(time*4+i)*2,'white')}
 glow(400,243,255,'#9144b75a');
 for(let i=0;i<3;i++){
 let a=pads[i],b=pads[(i+1)%3],c=colors[i];
 line(a.x,a.y,b.x,b.y,5,'#595195');line(a.x,a.y,400,254,3,a.active?c:'#695294');
 ball(a.x,a.y,47,ink);ball(a.x,a.y,42,c);ball(a.x,a.y,36,a.active?c:'#40235f');if(a.active)glow(a.x,a.y,87,c+'8a');
 words(String(i+1),a.x,a.y,27,'white','center')
 }
 for(let [i,q] of ghosts().entries()){
 const track=tracks[i];for(let j=0;j<track.length;j+=5)box(track[j].x,track[j].y,3,3,colors[i]+'66');
 person(q,colors[i],.7)
 }
 person(p,'#fffaff',1);fx.draw();hud('LOOP '+n+'   '+(8-loop).toFixed(1)+'s','PADS '+lit+'/3');
 box(0,42,800*(1-loop/8),5,gold);words(n===1?'STAND ON A PAD UNTIL RESET':n===2?'LET YOUR ECHO HOLD THE FIRST PAD':'SYNC ALL THREE PADS',400,406,19,gold,'center')
 }}
}
const engines=[shadow,sky,forest,duel,duck,orbit];

