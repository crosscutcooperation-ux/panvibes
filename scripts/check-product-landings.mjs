// Checks intercept third-party requests and do not submit enquiries.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base=process.env.SITE_URL || 'http://localhost:3100';
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_PATH ? {executablePath:process.env.BROWSER_PATH} : {})});
try {
 for(const width of [390,1440]) {
  const page=await browser.newPage({viewport:{width,height:width===390?844:1000},reducedMotion:'reduce'});
  await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
  for(const slug of ['makhana','ginger','moringa','turmeric-powder']) {
   await page.goto(`${base}/products/${slug}?gclid=PV-VERIFY`);
   if(await page.getByRole('button',{name:'Accept all',exact:true}).isVisible()) await page.getByRole('button',{name:'Accept all',exact:true}).click();
   await page.locator('.product-certification-logos img').last().waitFor();
   await page.waitForFunction(() => [...document.querySelectorAll('.buyer-hero-photo img, .product-certification-logos img')].every(img => img.complete && img.naturalWidth > 0));
   assert.equal(await page.locator('.product-certification-logos img').count(),7);
   const wa=new URL(await page.locator('.support-whatsapp').getAttribute('href'));
   assert.ok(wa.searchParams.get('text').includes("Hi, I'd like a quote for"));
   assert.ok(page.url().includes('gclid=PV-VERIFY'));
   assert.ok(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');

   await page.locator('.enquiry-global-button').click();
   await page.getByLabel('Your name').waitFor();
   assert.equal(await page.locator('.enquiry-dialog label').count(),7);
   assert.ok(await page.getByLabel('Product required').inputValue());
   assert.ok(await page.getByLabel('Company name').getAttribute('required') !== null);
   assert.deepEqual(await page.getByLabel('Business type').locator('option').allTextContents(), ['Select your business type', 'Importer', 'Distributor', 'Manufacturer', 'Retailer', 'Other']);
   await page.getByText('Request an evaluation sample and a bulk quote.', { exact: false }).waitFor();
   await page.getByText('Evaluation samples are available to registered importers, distributors and manufacturers.', { exact: false }).waitFor();
   assert.equal(await page.getByRole('button', { name: 'Get Free Sample + Quote' }).count(), 0);
   assert.ok(await page.locator('.enquiry-dialog input[name="website"]').count(),'Honeypot retained');
   await page.getByRole('button',{name:'Close enquiry form'}).click();
   console.log('PASS',slug,width,await page.locator('.buyer-hero h1').innerText());
  }
  await page.goto(base+'/contact');
  await page.getByLabel('Company',{exact:true}).waitFor();
  assert.ok(await page.locator('form label').count()>5,'Contact form remains full');
  await page.close();
 }
 const response=await fetch(base+'/products/turmeric?gclid=PV-VERIFY',{redirect:'manual'});
 assert.equal(response.status,308);assert.ok(response.headers.get('location').includes('gclid=PV-VERIFY'));
 console.log('PASS full contact form, consented GA script and turmeric redirect preserves gclid; no real leads sent.');
} finally {await browser.close();}
