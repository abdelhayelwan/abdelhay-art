import { chromium } from 'playwright-core';
const base='http://127.0.0.1:4321';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const shots=[{n:'f-home',u:'/',w:1440,h:900},{n:'f-mobile-home',u:'/',w:390,h:844,d:2},{n:'f-mobile-design',u:'/design/',w:390,h:844,d:2},{n:'f-journalism',u:'/journalism/',w:1440,h:900}];
for(const s of shots){const c=await b.newContext({viewport:{width:s.w,height:s.h},deviceScaleFactor:s.d||1,locale:'ar-EG'});const p=await c.newPage();await p.goto(base+s.u,{waitUntil:'networkidle'});await p.evaluate(()=>{document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in'))});await p.waitForTimeout(800);await p.screenshot({path:`/tmp/${s.n}.png`});await c.close();}
await b.close();
