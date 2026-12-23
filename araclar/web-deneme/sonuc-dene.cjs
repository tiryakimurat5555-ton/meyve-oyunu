// Haritadan seviye 31: Harita düğmesinin simgesi, başlığın okuması, imleç iki kez; bot kapatılsa da görev/seri sayılmaz. node sonuc-dene.cjs <web> <çıktı>
const { chromium } = require('playwright');
const W = process.argv[2] || '/tmp/meyve-web', O = process.argv[3] || '/tmp/sonuc'; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
  s.on('pageerror', (e) => console.log('HATA', e.message));
  const yildiz = {}; for (let i = 1; i < 31; i++) yildiz[i] = 1;
  await s.addInitScript((i) => { globalThis.__denemeTahta = { yalnizKanca: true }; if (i.vo) window.__voiceover = true; if (!localStorage.k) { localStorage.k = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); } }, { vo: !!process.env.VO, acik: 31, album: 31, seri: 1, yildizSandik: 1, yildiz, enIyi: {}, bolumOdul: { 10: true, 20: true, 30: true }, basHediye: true, guc: { cekic: 3 }, can: { n: 5, zaman: null }, gunluk: {} });
  await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(4500);
  const kayit = () => s.evaluate(() => ({ gorev: (JSON.parse(localStorage.getItem('meyve-gorev-v1') || '{}')).ilerleme, seri: JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).seri, acik: JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).acik, seriAcik: JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).seriAcik }));
  await s.locator('[aria-label^="Harita"]').first().click({ force: true }); await s.waitForTimeout(2000);
  await s.locator('[aria-label^="Seviye 31"]').first().click({ force: true }); await s.waitForTimeout(1800);
  await s.locator('[aria-label^="Başla"]').last().click({ force: true }); await s.waitForTimeout(2500);
  console.log('önce', JSON.stringify(await kayit()));
  if (!process.env.BOTSUZ) await s.locator('text=/Bot:/').first().click({ force: true });
  await s.waitForTimeout(6000); await s.locator('text=/Bot: Açık/').first().click({ force: true }).catch(() => {});
  await s.locator('[aria-label="Duraklat"]').first().click({ force: true }); await s.waitForTimeout(900); await s.screenshot({ path: `${O}/durakla.png` });
  await s.locator('[aria-label="Devam et"]').last().click({ force: true }); await s.waitForTimeout(500);
  await s.locator('text=/Bot:/').first().click({ force: true });
  let kapandi = 0;
  for (let k = 0; k < 900; k++) {
    await s.waitForTimeout(100);
    const e = await s.locator('[aria-label^="Hedef"]').first().getAttribute('aria-label').catch(() => '');
    if (!kapandi && /tamam/i.test(e || '')) { kapandi = 1; await s.locator('text=/Bot: Açık/').first().click({ force: true }).catch(() => {}); }
    if (await s.locator('[aria-label="Sonraki seviye"], [aria-label="Tekrar dene"]').count()) break;
  }
  await s.waitForTimeout(6500); await s.screenshot({ path: `${O}/sonuc.png` });
  console.log('sonra', JSON.stringify(await kayit()), await s.locator('text=/Bot:/').first().innerText());
  console.log('başlık', await s.$$eval('[aria-label*="tamam!"]', (e) => e.map((x) => x.getAttribute('aria-label'))));
  console.log('son duyurular', await s.evaluate(() => (window.__duyurular || []).slice(-3)), 'odak', await s.evaluate(() => (window.__odaklar || []).slice(-3)));
  await b.close();
})();
