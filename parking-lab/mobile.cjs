const pw=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:440,height:956}})
 page.setDefaultTimeout(7000)
 const errors=[],calls=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await page.route('https://api.deepseek.com/**',route=>{
  calls.push(route.request().headers().authorization)
  return route.fulfill({json:{choices:[{message:{content:'观察右后视镜，留意车尾和车位边线的距离。'}}]}})
 })
 await page.goto(process.env.PARKING_URL||'file://'+process.cwd()+'/index.html')
 const tap=id=>page.tap('#'+id)
 const snap=async name=>{await page.waitForTimeout(450);await page.screenshot({path:'/tmp/park-'+name+'.png'})}
 await snap('portrait')
 await tap('ai');await page.fill('#keyInput','test-one');await tap('enable')
 await page.waitForSelector('#comment:not(:empty)')
 await snap('ai')
 await tap('ai');await tap('disable');await tap('ai');await tap('enable')
 await page.waitForSelector('#comment:not(:empty)')
 await tap('ai');await page.fill('#keyInput','test-two');await tap('saveKey');await tap('enable')
 await page.waitForSelector('#comment:not(:empty)')
 assert.deepEqual(calls,['Bearer test-one','Bearer test-one','Bearer test-two'])
 await tap('ai');await tap('clearKey');await tap('enable')
 assert.match(await page.innerText('#notice'),/请输入/)
 await tap('cancel')
 await tap('edit');await snap('edit');await page.tap('[data-kind=round]');await page.tap('#draft',{position:{x:90,y:130}});await tap('leave')
 for(const [width,height] of [[440,740],[956,440],[830,350]]){
  await page.setViewportSize({width,height});await snap(width)
  for(const id of ['ai','learn','edit','go','grip','center','camera','guide','reverse','fullR']){
   assert(await page.locator('#'+id).evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),width+' '+id)
  }
 }
 assert.deepEqual(errors,[])
 console.log('Mobile controls and simulated AI passed')
 }finally{await browser.close()}
})()
