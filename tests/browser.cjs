const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.join(__dirname,'..');
const routes={'/':['index.html','text/html'],'/script.js':['script.js','text/javascript'],'/style.css':['style.css','text/css']};
const server=http.createServer(async(req,res)=>{
  if(!routes[req.url]){res.writeHead(404);res.end();return;}
  try{const [file,type]=routes[req.url];res.setHeader('Content-Type',type+'; charset=utf-8');res.end(await fs.readFile(path.join(root,file)));}
  catch{res.writeHead(500);res.end();}
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch();
    const page=await browser.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('http://127.0.0.1:'+server.address().port);
    assert.equal(await page.locator('.camp-card').count(),6,'All example camps should render');
    assert.deepEqual(errors,[]);
    await page.locator('#locationFilter').fill(' 444605 ');
    assert.equal(await page.locator('.camp-card').count(),2);
    await page.locator('#locationFilter').fill('does-not-exist');
    assert.equal(await page.locator('.camp-card').count(),0);
    assert(await page.locator('.no-results').isVisible());
    await page.locator('#locationFilter').fill('');
    const opener=page.getByRole('button',{name:'Preview registration'}).first();
    await opener.click();
    const dialog=page.getByRole('dialog');
    assert(await dialog.isVisible());
    assert.match(await page.locator('#selectedCamp').innerText(),/Amravati Life Saver/);
    await page.locator('#donorName').fill('<img src=x onerror=alert(1)>');
    await page.locator('#donorEmail').fill('demo@example.com');
    await page.locator('#donorPhone').fill('1234567890');
    await page.getByRole('button',{name:'Preview details'}).click();
    assert.match(await page.locator('#thankYou').innerText(),/not been sent/i);
    assert.match(await page.locator('#thankYou').innerText(),/<img/);
    assert.equal(await page.locator('#thankYou img').count(),0);
    await page.keyboard.press('Escape');
    assert(!(await dialog.isVisible()));
    assert(await opener.evaluate(node=>node===document.activeElement));
    await opener.click();
    assert.equal(await page.locator('#donorName').inputValue(),'');
    assert(!(await page.locator('#thankYou').isVisible()));
    await page.getByRole('button',{name:'Close registration preview'}).click();
    assert(!(await dialog.isVisible()));
    await page.setViewportSize({width:390,height:844});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log('PASS: startup, filters, empty results, selected camp, safe preview, dialog reset/focus, mobile layout');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});
