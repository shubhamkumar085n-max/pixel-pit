const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({viewport:{width:1360,height:950}}),errors=[];
p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await p.goto(require('url').pathToFileURL(process.cwd()+'/public/index.html').href);
const shot=async name=>p.screenshot({path:'build/'+name+'.png'});
await shot('home');await p.click('.heart');await p.click('[data-page="1"]');assert.equal(await p.locator('.card').count(),1);await p.click('[data-page="0"]');
await p.fill('#query','sky');assert.equal(await p.locator('.card').count(),1);await p.fill('#query','');
await p.click('#next button:last-child');await shot('feature');
for(let i=0;i<6;i++){
await p.locator('.launch').nth(i).click();await p.click('#start');await p.keyboard.down('ArrowRight');await p.waitForTimeout(300);await p.keyboard.up('ArrowRight');await p.keyboard.press('Space');await p.waitForTimeout(250);await p.locator('canvas').screenshot({path:'build/game'+i+'.png'});
await p.keyboard.press('p');assert(await p.locator('#overlay').isVisible());await p.click('#start');await p.keyboard.press('r');await p.click('#close');
}
await p.setViewportSize({width:390,height:844});await p.click('#logo');await shot('mobile');await p.click('#featured');await shot('smallgame');
console.log(errors);assert.equal(errors.length,0);
}finally{await b.close()}})()

