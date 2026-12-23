const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const [no,vo] of [[35,1]]) { const s = await (await b.newContext({ viewport:{width:390,height:844}, locale:'tr-TR', deviceScaleFactor:2 })).newPage();
 s.on('pageerror', e=>console.log('HATA', e.message));
 const yildiz={}; for (let i=1;i<no;i++) yildiz[i]=2;
 await s.addInitScript(([i,vo])=>{ if(vo){window.__voiceover=true;} localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); }, [{ acik:no, seri:3, album:no, yildizSandik:99, yildiz, enIyi:{}, bolumOdul:{}, basHediye:true, guc:{cekic:9,basCizgili:1}, can:{n:5,zaman:null}, gunluk:{} },vo]);
 await s.goto('file:///tmp/meyve-web/index.html'); await s.waitForTimeout(4500); await s.locator('[aria-label^="Oyna"]').last().click({force:true}); await s.waitForTimeout(2500); if(no==35) await s.screenshot({path:`/tmp/kg.png`}); await s.locator('[aria-label^="Başla"]').last().click({force:true}); await s.waitForTimeout(1500);
 console.log(no,vo, await s.locator('[aria-label*="başladı"]').evaluateAll(l=>l.map(x=>x.getAttribute('aria-label')))); await s.waitForTimeout(1500); await s.screenshot({path:`/tmp/k_${no}_${vo}.png`}); }
 await b.close(); })();
