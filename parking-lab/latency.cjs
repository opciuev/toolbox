const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({viewport:{width:440,height:956},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(10000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  // Simulate a provider that delivers late even after the client cancels.
  await p.addInitScript(()=>{
   const original=window.fetch
   window.pending=[]
   window.fetch=(url,opts)=>{
    if(!String(url).startsWith('https://api.deepseek.com/'))return original(url,opts)
    return new Promise(resolve=>{
     const reply=content=>resolve({ok:true,json:async()=>({choices:[{message:{content}}]})})
     window.pending.push({reply,signal:opts.signal,time:performance.now()})
    })
   }
  })
  await p.goto(process.env.PARKING_URL||'file://'+process.cwd()+'/index.html')
  const tap=id=>p.tap('#'+id)
  await tap('places');await p.tap('#choices [data-id="19"]');await tap('begin');await tap('ai');await p.fill('#keyInput','mock-only')
  await tap('saveKey');await tap('cancel');await p.waitForTimeout(950)
  assert.equal(await p.evaluate(()=>pending.length),0)
  await tap('ai');await tap('enable')
  await p.waitForTimeout(300)
  assert.equal(await p.evaluate(()=>pending.length),0)
  await p.waitForFunction(()=>pending.length===1)
  await p.keyboard.down('ArrowDown')
  await p.waitForFunction(()=>pending[0].signal.aborted)
  await p.evaluate(()=>pending[0].reply('过期'))
  await p.waitForTimeout(850)
  assert.equal(await p.innerText('#comment'),'')
  assert(!/0\.0 km/.test(await p.innerText('#speed')))
  await p.keyboard.up('ArrowDown')
  await p.waitForFunction(()=>pending.length===2)
  assert(await p.evaluate(()=>pending[1].time-pending[0].time>=5950))
  await p.waitForFunction(()=>pending[1].signal.aborted)
  assert.match(await p.innerText('#comment'),/讲解超时/)
  await p.evaluate(()=>pending[1].reply('超时回复'))
  await p.waitForTimeout(300)
  assert(!(await p.innerText('#comment')).includes('超时回复'))
  await tap('forward')
  await p.waitForFunction(()=>pending.length===3)
  await p.evaluate(()=>pending[2].reply('当前解释'))
  await p.waitForFunction(()=>document.querySelector('#comment').textContent.includes('当前解释'))
  await tap('r')
  assert.equal(await p.innerText('#comment'),'')
  assert.deepEqual(errors,[])
  console.log('Save-only, stationary delay, cancellation, timeout, cooldown and recovery passed')
 }finally{await browser.close()}
})()
