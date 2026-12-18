import { chromium } from 'playwright-core';
const base='https://abdelhay-art.vercel.app';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const shots=[{n:'p-home',u:'/',full:false},{n:'p-design',u:'/design/',full:false},{n:'p-design-full',u:'/design/',full:true},{n:'p-journalism',u:'/journalism/',full:false},{n:'p-journalism-full',u:'/journalism/',full:true}];
for(const s of shots){
  const c=await b.newContext({viewport:{width:1440,height:900},locale:'ar-EG'});
  const p=await c.newPage();
  await p.goto(base+s.u,{waitUntil:'networkidle',timeout:60000});
  await p.evaluate(()=>{document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in'))});
  if(s.full){await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}window.scrollTo(0,0);});}
  await p.waitForTimeout(1200);
  await p.screenshot({path:`/tmp/${s.n}.png`,fullPage:s.full});
  console.log(s.n, p.url());
  await c.close();
}
await b.close();
