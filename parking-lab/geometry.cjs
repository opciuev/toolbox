const assert=require('node:assert/strict')
const build=require('esbuild')
function moduleFor(name){return new Function('module',build.buildSync({entryPoints:[name],bundle:true,write:false,format:'cjs'}).outputFiles[0].text+';return module.exports')({})}
const {doorClear,obj,world,local,edges,overlaps,impact,center,axle,goalFor,solid}=moduleFor('lot.js')
const {inside,advance,plan}=moduleFor('planner.js')
const {sample}=moduleFor('editor.js')
for(const angle of [0,45,90,180,-45,-90]){
 const t=angle*Math.PI/180
 const bay={...obj('bay',0,4,t),target:true,side:.23,shift:-.17},g=goalFor([bay])
 const pos=world(bay,.23,-.17),a=obj('ego',pos.x,pos.z,t),p=axle(a)
 assert(inside(p,g));assert(!inside({...p,t:t+Math.PI},g))
 assert(Math.abs(local(center(p),bay).x-.23)<.0001)
 for(const sign of [-1,1]){
  let q=world(a,sign*1.81,0)
  assert(!overlaps(a,obj('car',q.x,q.z,t)))
  q=world(a,sign*1.79,0)
  assert(overlaps(a,obj('car',q.x,q.z,t)))
  q=world(bay,sign*.75,0)
  assert(Math.min(...edges(obj('ego',q.x,q.z,t),bay))<0)
 }
 const route=plan(advance(p,-3,0),g,()=>false)
 assert(route?.length)
}
for(let i=0;i<9;i++){
 const items=sample(i),g=goalFor(items),me=items.find(o=>o.kind==='ego')
 const hit=p=>impact(center(p),items.filter(solid))
 let p=axle(me);assert(!hit(p))
 const route=plan(p,g,hit)
 assert(route?.length,'no path '+i)
 for(const step of route)for(let j=0;j<80;j++){p=advance(p,step.len*step.dir/80,step.wheel);assert(!hit(p))}
 assert(inside(p,g))
}
console.log('6 orientations and 9 template routes passed')
const {course,remaining,lessons,tailLessons,mirrorCue,rearGaps}=moduleFor('courses.js')
for(const id of tailLessons)for(const side of [1,-1]){
 const angles=new Set(),cases=new Set()
 for(let i=0;i<300;i++){
  const {items,path}=course(id,false,side),goal=goalFor(items),blocks=items.filter(solid)
  let p=axle(items.find(o=>o.kind==='ego'))
  angles.add(p.t)
  assert.equal(Math.sign(p.t),id===49?side:-side)
  const bay=goal.box,mouth=bay.z-bay.h/2
  if(id===50)assert(rearGaps(p,bay).every(g=>g.corner.z<mouth))
  else if(id===51){
   const cue=mirrorCue(p,bay,side)
   assert(cue.gap>.049&&cue.gap<.96)
   cases.add(cue.kind==='corner'?(cue.gap<.25?'narrow':'wide'):cue.kind)
  }else assert(rearGaps(p,bay).every(g=>g.corner.z-mouth>1.2))
  for(const n of path)for(let j=0;j<50;j++){
   assert(!impact(center(p),blocks))
   p=advance(p,n.dir*n.len/50,n.wheel)
  }
  assert(inside(p,goal))
 }
 assert(angles.size>250)
 if(id===51)assert.equal(cases.size,4)
}
for(let id=6;id<lessons.length;id++){
 const {items,path}=course(id),goal=goalFor(items),hit=p=>impact(center(p),items.filter(solid))
 let p=axle(items.find(o=>o.kind==='ego'))
 for(const step of path){
  assert(remaining(p,axle(items.find(o=>o.kind==='ego')),path,goal,hit), 'route '+id)
  for(let i=0;i<150;i++){
   p=advance(p,step.dir*step.len/150,step.wheel)
   assert(!hit(p),id+' '+JSON.stringify(p)+' '+hit(p))
  }
 }
 assert(inside(p,goal))
}
const {demonstration}=moduleFor('demo.js')
const {analyse,measure}=moduleFor('review.js')
for(const id of [6,12])for(const side of [1,-1]){
 const {items,path}=course(id,false,side),goal=goalFor(items),blocks=items.filter(solid)
 const start=axle(items.find(o=>o.kind==='ego')),dir=id===6?1:-1
 assert(Math.abs(Math.abs(goal.t-start.t)-Math.PI/3)<1e-8)
 assert.deepEqual(path.map(n=>n.wheel),[0,1.5*side,0])
 assert(path.every(n=>n.dir===dir))
 for(const wheel of [0,side*1.5]){
  for(let j=0;j<=500;j++){
   const p=advance(start,j*.04*dir,wheel)
   if(impact(center(p),blocks))break
   assert(!inside(p,goal),'constant steering must not pass angled parking')
  }
 }
 const demo=demonstration(start,path,id,side)
 let gap=Infinity
 for(let j=0;j<=500;j++){
  const p=demo.sample(demo.total*j/500).pose
  assert(!impact(center(p),blocks))
  gap=Math.min(gap,measure(p,blocks)[0].gap)
 }
 assert(inside(demo.sample(demo.total).pose,goal))
 console.log('Angled parking',id,side,'minimum gap (cm)',Math.round(gap*100))
}
for(let i=6;i<lessons.length;i++){
 const {items,path}=course(i),goal=goalFor(items),blocks=items.filter(solid)
 const initial=axle(items.find(o=>o.kind==='ego'))
 const demo=demonstration(initial,path,i,1)
 const f=demo.sample(demo.total)
 assert(inside(f.pose,goal)&&f.turn===0)
 for(let j=0;j<400;j++)assert(!impact(center(demo.sample(demo.total*j/400).pose),blocks))
 const a=analyse([{pose:initial},f],items,goal,()=>path)
 assert.equal(a.score,100,i)
}
assert(Math.abs(measure({x:0,z:0,t:0},[obj('wall',0,-4,0,7,.2)])[0].gap-.6)<.001)
console.log(lessons.length+' lessons, animated routes, full scores and bumper distance checked')

const {sequence,catalog,places}=moduleFor('curriculum.js')
const all=lessons.map((_,i)=>i)
for(const ids of [catalog.flatMap(row=>row[2]),places.flatMap(row=>row[2])])assert.deepEqual([...ids].sort((a,b)=>a-b),all)

const {advance:moduleForAdvance}=moduleFor('planner.js')
const {forecast}=moduleFor('demo.js')
const origin={x:0,z:0,t:0}
for(const dir of [-1,1])for(const wheel of [-1.5,0,1.5]){
 const result=forecast(origin,dir,wheel,3,()=>'')
 assert.deepEqual(result.pose,moduleForAdvance(origin,dir*3,wheel))
}
const blocked=forecast(origin,1,0,5,p=>p.z>=1.02?'wall':'')
assert.equal(blocked.hit,'wall')
assert(Math.abs(blocked.len-1.02)<=.04)
assert.deepEqual(origin,{x:0,z:0,t:0})
console.log('Trajectory endpoints and first contact passed')

const steeringText=moduleFor('steering.js')
assert.deepEqual([.075,.25,.5,.75,1,1.5,2,2.5,3].map(steeringText.amount),['0.075 圈','0.25 圈','0.5 圈','0.75 圈','1 圈','1.5 圈','2 圈','2.5 圈','3 圈'])
for(const [n,label] of [[-1.5,'左打死'],[1.5,'右打死']]){
 assert.equal(steeringText.position(n),label)
 assert.equal(steeringText.instruction(0,n),label)
 assert.equal(steeringText.instruction(n,n),'保持方向')
}
assert.equal(steeringText.position(1.499),'右打 1.499 圈')
assert.equal(steeringText.position(-.75),'左打 0.75 圈')
assert.equal(steeringText.instruction(-.5,1.5),'向右打 2 圈，打死')
assert.equal(steeringText.instruction(1.5,0),'向左回 1.5 圈，回正')
assert.equal(steeringText.instruction(1.5,-1.5),'向左打 3 圈，打死')
assert.equal(new Set([0,.25,.5,1,1.5].map(steeringText.wheelColor)).size,5)
console.log('Steering labels, lock-to-lock travel and rim colors passed')

for(const sign of [-1,1]){
 for(const [n,percent] of [[0,100],[.265,26.5],[.5,50],[.75,75],[1,100],[1.001,.1],[1.25,25],[1.5,50]]){
  assert(Math.abs(steeringText.wheelArcPercent(sign*n)-percent)<1e-9)
 }
 assert.notEqual(steeringText.wheelColor(sign*.999),steeringText.wheelColor(sign*1.001))
}
console.log('Steering arc alignment passed in both directions')

{
 const {analyse,evidence}=moduleFor('review.js')
 const bay={...obj('bay',0,5,Math.PI/4),target:true},items=[bay],goal=goalFor(items)
 for(const [travel,expected] of [[.7,'早30厘米'],[1,'接近参考点'],[1.3,'晚30厘米']]){
  const start=axle({...obj('ego',0,0,bay.t),...world(bay,.4,-5)})
  const f={pose:start,time:0,gear:1,turn:0,kind:'起步'}
  const frames=[f,{...f,pose:advance(start,travel,0),time:1,kind:'转向',to:1.5}]
  const route=()=>[{dir:1,wheel:0,len:1},{dir:1,wheel:1.5,len:2}]
  const {events}=analyse(frames,items,goal,route)
  const run={frames,items,events},rows=evidence(run)
  assert.deepEqual(rows[0].start,[40,-500,0])
  assert.equal(rows[0].finish[1],-500+travel*100)
  assert(rows[1].timing.includes(expected))
  delete events[0].nextWheel
  assert.equal(evidence(run)[1].timing,'时机依据不足')
 }
 console.log('Angled bay measurements and steering timing passed')
}

// The lesson constraint must matter. Try a plausible mistake from the starting pose.
for(const [id,wheel,dir,obstacle] of [[34,0,1,'墙体'],[35,-1.5,-1,'墙体'],[36,-1.5,-1,'旁车'],[37,1.5,1,'旁车'],[38,0,1,'立柱']]){
 const {items}=course(id),start=axle(items.find(o=>o.kind==='ego'))
 let hit=''
 for(let j=1;j<=400&&!hit;j++)hit=impact(center(advance(start,dir*j*.02,wheel)),items.filter(solid))
 assert.equal(hit,'碰到'+obstacle,'missing constraint '+id)
}
for(const id of [14,23,25,33,34,35,36,37,38]){
 const {items,path}=course(id),goal=goalFor(items),blocks=items.filter(solid)
 const start=axle(items.find(o=>o.kind==='ego'))
 for(const dir of [-1,1])for(let j=0;j<=500;j++){
  const p=advance(start,dir*j*.04,0)
  if(impact(center(p),blocks))break
  assert(!inside(p,goal),'straight shortcut '+id)
 }
 const demo=demonstration(start,path,id,1)
 for(let j=0;j<=600;j++){
  const f=demo.sample(demo.total*j/600)
  assert(measure(f.pose,blocks)[0].gap>.2,'tight demo '+id)
  assert(f.tip)
 }
}
assert.equal(new Set(sequence).size,36)
console.log('Practical courses: constraints, clearances and straight shortcuts passed')
{
 const {parseSummary,legacyPoints}=moduleFor('review.js')
 const point={start:5,end:8,issue:'反复打死',look:'看右侧',action:'回正',until:'平行时停',fix:'看右侧 · 回正 · 平行时停'}
 const parse=points=>parseSummary(JSON.stringify({score:72,next:'练习',points}),65)
 assert.deepEqual(parse([point]).points,[point])
 for(const bad of [{start:0},{end:66},{end:4},{start:2.5},{action:''}])assert.throws(()=>parse([{...point,...bad}]))
 assert.throws(()=>parse([point,point]))
 assert.deepEqual(legacyPoints('1. 步骤5-8：转向。改法：看间距。\n2. 步骤14–18：换挡。\n3. 步骤62-65：回正。',65).map(p=>[p.start,p.end]),[[5,8],[14,18],[62,65]])
}

// A small change at the critical turn must be enough to expose the obstacle.
// Keep a usable reference route on both layouts and forbid straight shortcuts.
for(const [id,segment] of [[0,0],[1,0],[5,0],[6,1],[10,0],[11,1],[12,0],[22,0],[39,1],[40,1],[41,0],[42,1]]){
 for(const side of [1,-1]){
  const {items,path}=course(id,false,side),goal=goalFor(items),blocks=items.filter(solid)
  const initial=axle(items.find(o=>o.kind==='ego'))
  function drive(error){
   let p=initial,min=Infinity
   for(const [i,n] of path.entries()){
    const d=n.dir*(n.len+(i===segment?error:0)),count=Math.ceil(Math.abs(d)/.02)
    for(let j=0;j<count;j++){
     p=advance(p,d/count,n.wheel)
     if(impact(center(p),blocks))return true
     if(!error)min=Math.min(min,measure(p,blocks)[0].gap)
    }
   }
   if(!error){
    assert(inside(p,goal))
    assert(min>.15&&min<.35,'clearance '+[id,side,min])
   }
   return false
  }
  assert(!drive(0),'blocked route '+[id,side])
  const failures=[-.35,.35].filter(error=>drive(error)).length
  assert(failures>=([10,11,22,40,41,42].includes(id)?2:1),'turn window '+[id,side])
  for(const dir of [-1,1])for(let j=0;j<600;j++){
   const p=advance(initial,dir*j*.04,0)
   if(impact(center(p),blocks))break
   assert(!inside(p,goal),'straight path '+id)
  }
 }
}
console.log('Both orientations passed clearance and 35 cm timing tests')
assert.equal(measure({x:0,z:10,t:0},[obj('wall',1.3,4,0,.2,24)])[0].direction,'右')
{
 const {cornerGuide,cornerStatus,routeFacts,eye}=moduleFor('coaching.js')
 for(const side of [-1,1]){
  const {items,path}=course(10,false,side)
  const g=cornerGuide(items,10),p=axle(items.find(o=>o.kind==='ego'))
  assert.equal(g.hand,side===1?'右':'左')
  assert.match(g.look,/40厘米/)
  assert.match(g.setup,/33厘米/)
  assert(Math.abs(world(g.turn,eye.x,eye.z).z-g.corner.z-.4)<.0001)
  assert.match(cornerStatus(g,g.turn),/到打方向/)
  assert.match(cornerStatus(g,g.out),/平行/)
  assert.match(cornerStatus(g,{...g.turn,x:g.turn.x+.5}),/偏离/)
  assert(Math.abs(g.turn.z-advance(p,-path[0].len,0).z)<1e-8)
  assert.equal(routeFacts(items,p,path)[1].结束参照,'车身与目标方向平行')
  assert(inside(advance(g.out,-path[2].len,0),goalFor(items)))
  const old=items.map(o=>o.kind==='wall'&&o.h>o.w&&Math.abs(o.x)<3?{...o,h:11}:o)
  assert.match(cornerGuide(old,null,'直角转弯 · 90°').look,/刚过.*10厘米/)
 }
 console.log('Driver eye, turn and unwind markers passed in both directions')
}
{
 const {pairedLesson}=moduleFor('tight-parking.js')
 const {fitsBox}=moduleFor('planner.js')
 for(const id of [43,45,47])for(const side of id===47?[1]:[1,-1]){
  const entry=course(id,false,side),exit=course(pairedLesson(id),false,side)
  assert.equal(pairedLesson(id+1),id)
  assert.deepEqual(entry.items.filter(solid),exit.items.filter(solid))
  assert(inside(axle(exit.items.find(o=>o.kind==='ego')),goalFor(entry.items)))
  for(const {items,path} of [entry,exit]){
   const start=axle(items.find(o=>o.kind==='ego')),blocks=items.filter(solid)
   const turns=path.filter((n,i)=>i&&n.dir!==path[i-1].dir)
   assert(turns.length>=2)
   const drive=error=>{
    let p=start,gap=Infinity
    for(const [i,n] of path.entries()){
     const len=n.len+(i===0?error:0),steps=Math.ceil(len/.02)
     for(let j=0;j<steps;j++){
      p=advance(p,n.dir*len/steps,n.wheel)
      if(impact(center(p),blocks))return true
      if(!error)gap=Math.min(gap,measure(p,blocks)[0].gap)
     }
    }
    if(!error){
     assert(inside(p,goalFor(items)))
     assert(gap>.15&&gap<.3)
    }
    return false
   }
   assert(!drive(0))
   assert(drive(.35))
   for(const dir of [1,-1])for(let i=0;i<600;i++){
    const p=advance(start,i*.04*dir,0)
    if(impact(center(p),blocks))break
    assert(!inside(p,goalFor(items)))
   }
  }
 }
 const goal=goalFor(course(47).items)
 for(const x of [-.24,.16]){
  const me=obj('ego',x,goal.z)
  assert(Math.min(...edges(me,goal.box))>0)
  assert(!fitsBox(me,goal.box))
  assert(!inside(axle(me),goal))
 }
 assert(inside(axle(obj('ego',0,goal.z)),goal))
 console.log('Paired tight parking, exit routes and driver clearance passed')
}
{
 const {previewRoute}=moduleFor('preview.js')
 const {reversible}=moduleFor('courses.js')
 for(let id=0;id<lessons.length;id++)for(const s of reversible(id)?[1,-1]:[1]){
  const {items,path}=course(id,false,s),anim=previewRoute(items,path,id,s)
  const blocks=items.filter(solid)
  for(let k=0;k<=300;k++){
   const f=anim.sample(anim.total*k/300)
   assert(!impact(center(f.pose),blocks),'preview collision '+[id,s,k])
  }
  assert(inside(anim.sample(anim.total).pose,goalFor(items)),'preview endpoint '+[id,s])
 }
 console.log('All '+lessons.length+' course previews and mirrored routes passed')
}

{
 const {items}=course(52),goal=goalFor(items),blocks=goal.doorBlocks
 const straight=obj('ego',0,5),angled=obj('ego',.19,5,-.105)
 assert(!impact(straight,blocks)&&!doorClear(straight,blocks))
 assert(!inside(axle(straight),goal))
 assert(inside(axle(angled),goal))
 const grade=car=>analyse([{pose:axle(items.find(o=>o.kind==='ego'))},{pose:axle(car),turn:0}],items,goal,()=>[]).score
 assert.equal(grade(angled),100)
 assert(grade(straight)<100)
 assert(!inside(axle(obj('ego',.5,5,-.105)),goal))
 // A thin obstacle in the middle of the sweep must block the door.
 assert(!doorClear(straight,[obj('pillar',-1.28,4.47,0,.08,.08)]))
 for(let i=0;i<150;i++){
  const {items,path}=course(52),g=goalFor(items)
  let p=axle(items.find(o=>o.kind==='ego'))
  for(const n of path)for(let j=0;j<80;j++){
   p=advance(p,n.dir*n.len/80,n.wheel)
   assert(!impact(center(p),g.doorBlocks))
  }
  assert(inside(p,g))
 }
 console.log('Driver door sweep, alternate diagonal finish and random routes passed')
}
