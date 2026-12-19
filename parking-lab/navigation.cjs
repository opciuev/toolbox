const pw=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 for(const flat of [false,true]){
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:440,height:956}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(6500)
  if(flat)await p.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:get.call(this,type,...args)}
  })
  await p.goto(process.env.PARKING_URL||'file://'+process.cwd()+'/index.html')
  const tap=id=>p.tap('#'+id)
  await tap('begin')
  if(flat)await p.waitForSelector('#flatNotice')
  for(const [width,height] of [[440,956],[956,440],[390,720],[1280,800]]){
   await p.setViewportSize({width,height})
   await tap('homeBtn');await p.waitForSelector('#home');await tap('continueRun')
  }
  await p.goBack();await p.waitForSelector('#home')
  await tap('watch');await tap('demoHome');await tap('continueRun');await tap('own')
  await tap('finish');await tap('reviewHome')
  await tap('free');await tap('createLot')
  for(const [width,height] of [[956,440],[440,780]]){
   await p.setViewportSize({width,height})
   const panel=name=>p.tap('[data-panel="'+name+'"]')
   await panel('palette');await p.tap('[data-kind=round]')
   await p.tap('#draft',{position:{x:100,y:108}})
   await panel('inspect');assert.equal(await p.innerText('#which'),'圆柱')
   await p.fill('#ow','1.1');await p.locator('#ow').blur();assert.equal(await p.inputValue('#oh'),'1.1')
   await tap('edUndo');await tap('edRedo')
   await panel('templates');await p.tap('#samples [data-kind="2"]')
   await panel('files');await p.fill('#lotName','柱位');await tap('saveLot')
   assert.match(await p.innerText('#edNote'),/已保存/)
  }
  await tap('tryLot');await p.waitForSelector('#homeBtn')
  await tap('edit');await tap('studioHome');await p.waitForSelector('#home')
  assert.deepEqual(errors,[])
  console.log(flat?'Fallback':'3D','navigation, editing and save/load controls passed')
  await p.close()
 }
 }finally{await b.close()}
})()
