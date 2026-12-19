const pw=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
  p.setDefaultTimeout(8000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   const fetch=window.fetch,delay=window.setTimeout
   window.setTimeout=(fn,ms,...args)=>delay(fn,window.fastTimeout&&ms===30000?150:ms,...args)
   window.jobs=[]
   window.fetch=(url,opts)=>{
    if(!String(url).startsWith('https://api.deepseek.com/'))return fetch(url,opts)
    const job={body:JSON.parse(opts.body),signal:opts.signal}
    jobs.push(job)
    const stream=new ReadableStream({start(c){
     job.send=text=>c.enqueue(new TextEncoder().encode('data: '+JSON.stringify({choices:[{delta:{content:text}}]})+'\n\n'))
     job.end=()=>{c.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));c.close()}
    }})
    return Promise.resolve(new Response(stream,{headers:{'Content-Type':'text/event-stream'}}))
   }
  })
  await p.goto(process.env.PARKING_URL||'file://'+process.cwd()+'/index.html')
  const tap=id=>p.tap('#'+id),snap=async name=>{await p.waitForTimeout(300);await p.screenshot({path:'/tmp/chat-'+name+'.png'})}
  await tap('places');await p.tap('#choices [data-id="19"]');await tap('begin');await snap('drive');await tap('askCoach');await snap('start')
  await p.tap('#quickQuestions button:first-child');await tap('sendQuestion')
  await p.fill('#keyInput','mock-only');await tap('saveKey');await tap('cancel')
  assert.equal(await p.evaluate(()=>jobs.length),0)
  await tap('sendQuestion')
  await p.waitForFunction(()=>jobs.length===1)
  await p.evaluate(()=>jobs[0].send('先看右后视镜。'))
  await p.waitForSelector('text=先看右后视镜。')
  await p.evaluate(()=>{jobs[0].send('再对照两侧车位线，观察车尾有没有偏。');jobs[0].end()})
  await p.waitForFunction(()=>!document.querySelector('#question').readOnly)
  await snap('reply')
  await tap('chatBack');await tap('forward');await tap('askCoach')
  await p.fill('#question','为什么？');await p.press('#question','Enter')
  await p.waitForFunction(()=>jobs.length===2)
  const messages=await p.evaluate(()=>jobs[1].body.messages)
  assert.deepEqual(messages.map(m=>m.role),['system','user','assistant','user'])
  assert.match(messages[1].content,/R 倒挡/)
  assert.match(messages[3].content,/D 前进/)
  assert(!JSON.stringify(messages).includes('mock-only'))
  await p.setViewportSize({width:830,height:350});await snap('wide')
  await tap('sendQuestion');assert(await p.evaluate(()=>jobs[1].signal.aborted))
  await tap('sendQuestion');await p.waitForFunction(()=>jobs.length===3)
  await tap('chatBack');await p.waitForFunction(()=>jobs[2].signal.aborted)
  await tap('askCoach')
  await p.evaluate(()=>window.fastTimeout=true)
  await tap('sendQuestion')
  await p.waitForSelector('text=等待超时，请重试')
  assert(await p.evaluate(()=>jobs[3].signal.aborted))
  await tap('chatClear');assert.equal(await p.inputValue('#question'),'')
  await tap('chatBack')
  await tap('reset');await tap('fullscreen');await tap('askCoach')
  assert.equal(await p.innerText('#chatLog'),'')
  await tap('chatBack');await tap('exitScreen');await tap('homeBtn');await tap('watch')
  await tap('askCoach');await p.waitForTimeout(200)
  const time=await p.inputValue('#seekShow')
  await p.waitForTimeout(600);assert.equal(await p.inputValue('#seekShow'),time)
  await tap('chatBack');await p.waitForFunction(t=>document.querySelector('#seekShow').value!==t,time)
  assert.deepEqual(errors,[])
  console.log('Chat streaming, follow-up, cancellation, reset, fullscreen and demo pause passed')
 }finally{await browser.close()}
})()
