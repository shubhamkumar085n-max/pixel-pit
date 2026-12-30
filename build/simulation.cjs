const vm=require('vm'),fs=require('fs'),assert=require('assert');
let stop,keys=new Set();
const env=vm.createContext({ctx:{},finish:(...r)=>stop=r,down:(...codes)=>codes.some(k=>keys.has(k)),drag:null,time:0})
vm.runInContext(fs.readFileSync('public/games.js','utf8'),env)
function start(i){env.time=0;stop=null;keys.clear();return vm.runInContext('engines['+i+']()',env)}
function run(n,...ks){keys=new Set(ks);for(let j=0;j<Math.round(120*n)&&!stop;j++){env.time+=1/120;game.step(1/120)}}
function check(name){console.log(stop);assert.equal(stop?.[0],name)}
let game=start(0);run(5);check("Caught")
game=start(1);run(3.1);let a=0;for(let [x,z] of [[-190,100],[-134,-279],[164,-271],[215,100],[260,240],[-135,235]]){let angle=Math.atan2(x,z);let delta=Math.atan2(Math.sin(angle-a),Math.cos(angle-a));run(1.5,'ArrowDown');run(Math.abs(delta)/1.89,'ArrowDown',delta<0?'ArrowLeft':'ArrowRight');a=angle;run(Math.hypot(x,z)/43)}
console.log("Flight",stop)
game=start(2);run(30);check('Lost')
game=start(3);for(let j=0;j<6&&!stop;j++){run(1.45,'KeyD');run(.7,'KeyF');game.key('KeyF',false)}check('Blue wins')
game=start(4);game.key('Space',true);run(3);for(let j=0;j<8&&!stop;j++){run(2,'ArrowLeft');game.key('Space',true);run(2)}check('Splash');assert(stop[2]>=200)
game=start(5);run(1.45,'ArrowLeft');run(6.56);run(.86,'ArrowUp');run(7.15);run(1.48,'ArrowRight');run(.22,'ArrowDown');check('In sync')
