import {tightLessons} from './tight-parking'
import {cornerGuide,cornerFacts,cornerStatus,drawLandmark,routeFacts} from './coaching'
import {createChat} from './coach-chat'
import {atLock,amount,position,instruction,wheelColor,wheelArcPercent} from './steering'
import {complete,passed,sequence} from './curriculum'
import {demonstration,cornerPaths,forecast} from './demo'
import {lessons,course,remaining,sideText,randomLessons,tailLessons,mirrorCue,rearGaps,alleyLessons} from './courses'
import {homeScreen} from './home'
import {analyse,askCoach,measure,evidence,describeStep,legacyPoints} from './review'
import {editor,sample} from './editor'
import {names,doorClear,drawDoor,obj,preset,goalFor,center,axle,edges,impact,solid,ordered,drawObject,local,world,overlaps} from './lot'
import {advance,offset,inside,plan,fitsBox} from './planner'
import {createScene} from './scene'
let scene,flat=false
function fallback(){
 faceFront()
 flat=true
 document.body.classList.add('flat')
 if(mirrorOnly)practiceMode(false)
 if(rear)setRear(false)
 setOverview(true,false)
 for(const id of ['blindMode','blindHome','overview'])$(id).disabled=true
 $('homeNotice').textContent='当前浏览器未能启动 3D，仍可用俯视图看示范和练习。'
 dirty=true
}
function layout(...args){
 if(flat)return
 try{
  scene??=createScene($('world'))
  scene.layout(...args)
 }catch(error){console.warn('3D unavailable',error);fallback()}
}
function render(...args){
 if(flat)return
 try{scene.render(...args)}catch(error){console.warn('3D unavailable',error);fallback()}
}
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos,abs}=Math
let demo=null,environment='lot',lessonId=null,training=null,steeringEvent=null
let par=false,s=1,teach=true,pose,turn,gear,cars,target,cones,stopped,history=[],dirty=true
let goal,route,expected,travel=0,scaleInfo,rear=false
const controls=new Map()
const scenes=[['空场倒库','单侧有车','两侧夹车','靠墙车库'],['空位靠边','仅有前车','仅有后车','前后夹车','花坛窄路']]
let submitted=false,drill=null,level='full',guides=true,slow=false,mirrorPitch=[.27,.27],mirrorYaw=[0,0]
let corner=null,replayCorner=null,example=null
let items=[],blocks=[],custom=null,frames=[],clock=0,previous=[]
let mode=0,walls=[],slots=[]
function scenario(isParallel){
 environment=isParallel?'street':'lot';lessonId=training=null
 drill=null;custom=null;par=isParallel;mode=par?3:2
 $('scenario').replaceChildren(...scenes[+par].map((name,i)=>new Option(name,i,i===mode,i===mode)))
 start()
}
$('scenario').onchange=e=>{lessonId=training=null;custom=null;mode=Number(e.target.value);start()}

function record(kind){
 const f={...snapshot(),kind}
 frames.push(f);submitted=false
 return f
}
// A manual camera toggle lasts until the next gear change or restart.
function setGear(g,restart=false){
 if(!restart&&gear===g)return
 gear=g
 setRear(g===1&&!mirrorOnly&&!flat)
}
function shiftGear(g){
 if(gear===g)return
 if(enabled)invalidateAI()
 const event=record('换挡')
 event.to=g
 setGear(g)
}
function release(){
 if([...controls.values()].includes('go'))record(stopped?'刹停':'停车')
 steeringEvent=null
 controls.clear();aim=null;drag=null;document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))}
let previousLevel=null,showAdjustment=false
function start(){
 showAdjustment=false
 const random=randomLessons.includes(lessonId)
 if(random&&!mirrorOnly){
  previousLevel??=level
  changeLevel('none')
 }else if(!random&&previousLevel!==null){
  if(mirrorOnly)prior.level=previousLevel
  else changeLevel(previousLevel)
  previousLevel=null
 }
 faceFront()
 if(training)delete training.resume
 release();stopped='';turn=0;setGear(tailLessons.includes(lessonId)?1:training?.path[0].dir??1,true);history=[];speed=0
 $('learn').classList.toggle('active',!!drill)
 $('edit').classList.toggle('active',!!custom&&!drill&&!training)
 $('driveTitle').textContent=lessonId!==null?sideText(lessons[lessonId][1],lessonId,s):drill?'热身训练':custom?'自由练习场':par?'侧方停车':'倒车入库'
 $('sessionTitle').hidden=true
 $('edit').hidden=lessonId!==null||!!drill
 if(lessonId===51)turn=training.initialTurn
 if(drill)turn=drill.start
 $('edit').disabled=[13,16].includes(lessonId)
 $('fullL').textContent=[13,16].includes(lessonId)?'弯道左打':'左打死'
 $('scenario').hidden=!!custom||lessonId!==null
 $('side').hidden=!!custom
 if(custom){
  $('bay').classList.remove('active');$('parallel').classList.remove('active')
  items=structuredClone(custom)
  pose=axle(items.find(o=>o.kind==='ego'))
  $('mapbox').querySelector('small').textContent=training?'目标位置':'自定义场地'
  mount();return
 }
 const a=40*pi/180,b=(3.25-8*(1-cos(a)))/sin(a)
 pose={x:par?0:5.75*s,z:par?6.6-8*sin(a)-b*cos(a)-1.75:.55,t:par?0:-s*pi/2}
 walls=[];cars=[];slots=[0]
 if(par){
  if(mode&1||mode===4)cars.push([3.25*s,-1.05,0xeaecee])
  if(mode&2||mode===4)cars.push([3.25*s,11.6,0xe56241])
 }else{
  cars.push([9.3*s,5.1,0x26588e],[-9.3*s,4.7,0xf1af34])
  if(mode===1||mode===2)cars.push([-3.1*s,4.7,0xe8e9ea])
  if(mode===2)cars.push([3.1*s,4.9,0xc85738])
  if(mode===3)walls=[[0,7.4,4,.22],[-1.86,5.25,.22,4.1],[1.86,5.25,.22,4.1]]
  if(mode<2)slots.push(3.1*s)
  if(mode===0)slots.push(-3.1*s)
 }
 $('mapbox').querySelector('small').textContent=par?'点选停车位置':slots.length>1?'点空位选目标':'目标车位'
 choose(par?3.25*s:0,par?5.5:4.55)
 $('bay').classList.toggle('active',!par);$('parallel').classList.toggle('active',par)
 $('guide').classList.toggle('on',teach);$('side').innerText=(s>0?'右':'左')+'侧车位 ⇄'
 dirty=true
}
function choose(x,z){
 goal={x,z,par}
 target=par?[3.25*s,5.5,2.8,7]:[x,4.55,3.1,5.1]
 cones=par||mode===3?[]:[[-4.88,3.1],[-4.88,7.2],[4.88,3.1],[4.88,7.2]]
 items=preset(pose,par,s,cars,cones,walls,slots,target,goal)
 if(par&&mode===4)items.push(obj('bed',-s*2.65,3,0,1.1,17))
 mount()
}
function snapshot(){return {pose:{...pose},turn,gear,time:clock,stopped}}
function mount(){
 chat.reset()
 items=ordered(items);blocks=items.filter(solid)
 goal=goalFor(items)
 corner=cornerGuide(items,lessonId)
 submitted=false;clock=0;frames=[snapshot()];previous=[];history=[]
 lastView="";layout(items,environment,s);dirty=true
 route=null;expected=null;travel=0;invalidateAI()
}
function move(p,d){return advance(p,d,turn)}
function collision(p){
 if(!custom&&par&&s*(p.x-1.1*sin(p.t))+.9*abs(cos(p.t))+2.2*abs(sin(p.t))>4.72)return '碰到场地边界'
 return impact(center(p),blocks)
}
function arrived(){return inside(pose,goal)&&abs(turn)<.03}
function findRoute(pose=frames.at(-1).pose,limit){
 if(training){
  const path=remaining(pose,frames[0].pose,training.resume||training.path,goal,collision)
  if(path)return path
  if([13,16].includes(lessonId))return null
 }
 // Prefer a smooth approach if we are on the starting lane.
 const a=40*pi/180,b=(3.25-8*(1-cos(a)))/sin(a)
 const shift=par?6.6-8*sin(a)-b*cos(a)-pose.z:(pose.x-goal.x)*s-4
 const aligned=par?abs(pose.x)<.06&&abs(pose.t)<.015:abs(pose.z-.55)<.06&&abs(pose.t+s*pi/2)<.015
 if(aligned&&abs(goal.t)<.001&&(!custom||drill?.kind>=4)){
  const list=[[0,shift],...(par?[[1.5*s,4*a],[0,b],[-1.5*s,4*a],[0,goal.z-5.5]]:[[1.5*s,2*pi],[0,goal.z+1.1-4.55]])]
  let p=pose,ok=true
  for(const [w,d] of list)for(let j=0;j<55;j++){p=advance(p,d/55,w);if(collision(p))ok=false}
  if(ok&&inside(p,goal))return list.filter(([,d])=>abs(d)>.03).map(([wheel,d])=>({wheel,len:abs(d),dir:Math.sign(d)}))
 }
 return plan(pose,goal,collision,limit)
}
function refresh(){
 expected={...pose};travel=0;route=inside(pose,goal)?[]:findRoute(pose)
}
function follow(dist){
 travel+=dist
 const n=route?.[0]
 if(!n||!expected)return
 expected=advance(expected,dist*n.dir,n.wheel)
 n.len-=dist
 if(n.len<=.025){route.shift();if(!route.length)expected=null}
}
const dir=n=>n>0?'右':'左'
function steer(n){
 if(stopped)return
 if(n!==turn&&!steeringEvent)steeringEvent=record('转向')
 turn=Math.min(1.5,Math.max(-1.5,n));if(abs(turn)<1e-8)turn=0
 if(steeringEvent)steeringEvent.to=turn
 dirty=true
}
let speed=0,aim=null,drag=null,heldTime=0,lastView=""
function update(dt){
 const values=[...controls.values()]
 let d=Number(values.includes('r'))-Number(values.includes('l'))
 if(d&&!drag&&(heldTime+=dt)>.32){heldTime-=.14;aim=Math.max(-1.5,Math.min(1.5,(aim??turn)+d*.25))}
 if(aim!==null){
  const delta=aim-turn
  steer(abs(delta)<=dt*2.5?aim:turn+Math.sign(delta)*dt*2.5)
  if(turn===aim||stopped)aim=null
 }
 const run=values.includes('go')&&!stopped
 if(run){
  speed=Math.min(slow?.5:1.12,speed+dt*2)
  const dist=speed*dt,next=move(pose,gear*dist)
  const hit=collision(next)
  if(hit){stopped=hit;release();speed=0}
  else {pose=next;follow(dist)}
  dirty=true
 }else if(speed){speed=0;dirty=true}
}
function advice(){
 if(drill?.task&&!stopped){
  const delta=drill.target-turn
  if(abs(delta)<.035)return ['方向正确',turn?'继续倒车，车尾会向'+dir(turn)+'偏。':'车轮已回正。']
  return [drill.task,teach?instruction(turn,drill.target)+'。看盘心确认方向。':'自己判断方向和圈数。']
 }
 if(!teach&&!showAdjustment&&!stopped){
  if(level==='risk')for(let i=1;i<=10;i++){
   const hit=collision(move(pose,gear*i*.08))
   if(hit)return ['接近障碍物','按当前方向约 '+(i*.08).toFixed(2)+' 米会'+hit]
  }
  return [position(turn),'自己控制停车点，完成后点「复盘」。']
 }
 if(!goal)return [stopped||'自由驾驶',turn?(gear===1?'倒车，车尾向':'前进，车头向')+dir(turn)+'偏。'+instruction(turn,0)+'。':'可直接开车，或在场地编辑器里指定目标。']
 const e=offset(pose,goal)
 const err='横差 '+Math.round(abs(e.x)*100)+' cm · 纵差 '+Math.round(abs(e.z)*100)+' cm · 夹角 '+Math.round(abs(e.t)*180/pi)+'°'
 if(stopped)return [stopped,'']
 if(inside(pose,goal)){
  if(speed)return ['松开，目标已到',err]
  return [arrived()?'停车成功':'车已到位，请回正',err]
 }
 if(!expected||(!route?.length&&travel>.02&&route!==null)||travel>.25&&(!route||Math.hypot(expected.x-pose.x,expected.z-pose.z)>.12||abs(expected.t-pose.t)>.055))refresh()
 let n=route?.[0]
 for(let i=1;i<=10;i++){
  const hit=collision(move(pose,gear*i*.08))
  if(hit&&(speed||n?.dir===gear&&abs(turn-n.wheel)<.05))return ['先停，接近障碍物','按当前方向约 '+(i*.08).toFixed(2)+' 米会'+hit+'。先松开再调整。']
 }
 if(!n)return ['暂未找到可行路线','换挡调整或点撤回。'+err]
 const diff=n.wheel-turn,op=n.dir>0?'倒车':'前进',delta=n.len.toFixed(1)
 if(tailLessons.includes(lessonId)&&n.dir!==gear){
  const hand=abs(diff)>.035?instruction(turn,n.wheel):'保持方向'
  return [speed?'先松开，停稳':'挂'+(n.dir<0?'前进挡 D':'倒挡 R'),'停稳换挡，'+hand+'，'+op+'约 '+delta+' 米。']
 }
 if(tailLessons.includes(lessonId)&&!n.wheel&&n.dir<0&&route[1]?.dir===1){
  return [abs(diff)>.035?'停稳，方向回正':'直行约 '+delta+' 米','往前拉，停稳后挂倒挡，再'+instruction(0,route[1].wheel)+'。']
 }
 if(tailLessons.includes(lessonId)&&n.dir*n.wheel*e.t<0&&route[1]?.wheel===0&&route[1].dir===1&&gear===n.dir){
  const action=abs(diff)>.035?(speed?'先停，':'')+instruction(turn,n.wheel):n.len<.36?'准备松开':'保持方向，'+op
  return [action,op+'约 '+delta+' 米，平行就停，回正'+(n.dir<0?'换倒挡':'')+'。']
 }
 if(abs(diff)>.035)return [(speed?'先停，':'')+instruction(turn,n.wheel),(turn&&n.wheel?'目标为'+position(n.wheel)+'。':'')+'然后'+op+'约 '+delta+' 米。'+(n.wheel&&n.dir>0?'看'+dir(n.wheel)+'镜，留意车尾。':'注意两侧间距。')]
 const next=route[1]
 if(speed&&n.dir!==gear)return ['先松开，再换挡',op+'约 '+delta+' 米，注意观察两侧。']
 if(speed&&n.len<.36&&next)return ['准备松开 · '+delta+' 米',next.dir!==gear?'停车后换挡调整。':'停车后'+instruction(n.wheel,next.wheel)+'。']
 return [(n.dir!==gear?'换挡':'')+op+'约 '+delta+' 米',next?'到点松开，再'+(n.dir!==next.dir?'换挡，':'')+instruction(n.wheel,next.wheel)+'。':'接近目标时松开，自己控制停车点。']
}
function wallGaps(p){
 const [left,right]=edges(center(p),goal.box)
 // The neighbour and wall sit 17 cm and 6 cm outside the painted lines.
 return '左侧邻车 '+Math.round((left+.17)*100)+' 厘米 · 右墙 '+Math.round((right+.06)*100)+' 厘米'
}
function currentMirrorCue(){
 if(lessonId!==51||mirrorOnly||stopped||!(showAdjustment||teach))return null
 return mirrorCue(pose,goal.box,s)
}
function info(){
 let [msg,tip]=demo?[demo.frame.title,demo.frame.tip]:advice()
 if((demo||teach)&&[6,12].includes(lessonId)&&!stopped){
  const degrees=Math.round(abs(offset(pose,goal).t)*180/pi)
  tip='与车位方向相差 '+degrees+'°。'+tip
 }
 if((demo||teach)&&!mirrorOnly&&!stopped&&(alleyLessons.includes(lessonId)||tightLessons.includes(lessonId)||[5,14,23,24,25,33,34,35,36,37,38].includes(lessonId))){
  const near=measure(pose,blocks)[0]
  if(near&&near.gap<1)tip+=near.direction+names[near.kind]+'约 '+Math.round(near.gap*100)+' 厘米。'
 }
 if((demo||teach)&&lessonId===31)tip+=' 距路沿 '+Math.round(measure(pose,blocks.filter(o=>o.kind==='curb'))[0].gap*100)+' 厘米。'
 if((teach||demo)&&[17,18,19,32].includes(lessonId)&&!stopped){
  const body=center(pose)
  const side=lessonId===32?-1:1
  const diff=z=>Math.round((1.55-side*world(body,side*.9,z).x)*100)
  tip=dir(side)+'边线 · 车头 '+diff(-2.2)+' / 车尾 '+diff(2.2)+' 厘米。'+tip
 }
 if([13,16].includes(lessonId)&&teach&&!stopped&&route?.[0]?.wheel)tip='点「弯道左打」可设参考角度。'+tip
 if(par&&mode===4&&(!custom||lessonId===0)&&teach&&!stopped){
  const gap=2.1+s*pose.x-1.1*s*sin(pose.t)-.9*abs(cos(pose.t))-2.2*abs(sin(pose.t))
  if(gap<.68)tip=dir(-s)+'前角靠近花坛，横向余量约 '+Math.round(gap*100)+' 厘米。'+tip
 }
 if(goal?.box?.minSides&&(teach||demo)&&!mirrorOnly&&!stopped&&abs(offset(pose,goal).z)<1.4)tip=wallGaps(pose)
 if(corner&&(teach||demo)&&!mirrorOnly&&!stopped){
  const state=cornerStatus(corner,pose)
  if(demo)tip=[corner.setup+'。'+corner.look+'时停。',corner.action+'。'+corner.until+'。','看两边墙，保持平行直行。'][demo.frame.index]||tip
  else if(state.startsWith('再直行'))tip=corner.look+'时，停稳后'+corner.hand+'打死。'
  else if(state.startsWith('到打'))tip=abs(turn-1.5*corner.sign)<.025?'保持打死，车身平行出口时停下回正。':state
  else if(state.startsWith('还差'))tip=state+'。平行时停下回正。'
 }
 if(tailLessons.includes(lessonId)&&(teach||showAdjustment||demo)&&!mirrorOnly&&!stopped){
  const cue=currentMirrorCue()
  const gaps=rearGaps(pose,goal.box)
  if(cue){
   const label=cue.kind==='mouth'?'后轮靠近库口横线':cue.kind==='wheel'?'后轮'+(cue.gap<0?'越线':cue.gap<.15?'贴线':'已离线'):
    cue.gap<.25?'库角开口窄':cue.gap>.55?'库角开口宽':'看库角'
   tip=dir(s)+'镜 · '+label+'。'+tip
  }else if(gaps.every(g=>g.corner.z>=goal.box.z-goal.box.h/2)){
   const near=gaps[0].cm<gaps[1].cm?gaps[0]:gaps[1]
   const where=dir(near.side)+'后角'+(near.cm<0?'越线':'距线')+abs(near.cm)+'厘米'
   tip=(abs(gaps[0].cm-gaps[1].cm)<3?'两后角间距接近':where)+'。'+tip
  }
 }
 if(goal?.doorBlocks&&!mirrorOnly&&!stopped){
  const car=center(pose),parked=fitsBox(car,goal.box)
  const clear=doorClear(car,goal.doorBlocks)
  if(!teach&&!showAdjustment){
   msg=parked?(clear?'左前门可打开':'左前门被挡'):'斜停开门'
   tip=parked&&abs(turn)>.03?'方向盘回正':''
  }else if(!clear&&parked)tip='左前门会碰墙。'+tip
  else if(!parked&&route?.length)tip='车尾靠左，车头给左门让位。'+tip
 }
 $('step').textContent=demo?'教练示范':stopped?'已刹停':drill?'专项练习':teach||showAdjustment?'实时提示':level==='risk'?'风险提醒':'独立练习'
 const random=randomLessons.includes(lessonId)&&!demo
 $('shuffle').hidden=!random||showAdjustment
 if(random&&!mirrorOnly&&!teach){
  const label=showAdjustment?'收起提示 ':'怎么调？ '
  if($('guide').firstChild.textContent!==label)$('guide').firstChild.textContent=label
  if(!showAdjustment&&!stopped&&level==='none'&&!goal?.doorBlocks)msg=tip=''
 }
 $('action').classList.toggle('crossTurn',/向[左右]打 [23](?:\.\d+)? 圈/.test(msg))
 $('action').textContent=msg;$('hint').textContent=tip
 if(drill?.task&&msg==='方向正确'){
  const next=document.createElement('button');next.id='nextDrill';next.textContent='下一题'
  next.onclick=()=>beginLesson(drill.kind);$('hint').append(next)
 }
 if(stopped){let btn=document.createElement('button');btn.textContent=stopped==='停车成功'?'再练一次':'退回上一步';btn.onclick=stopped==='停车成功'?start:undo;$('hint').replaceChildren(btn)}
 for(let id of ['l','r'])$(id).querySelector('small').textContent='0.25圈'
 if(enabled&&!($('settings').open))aiStatus()
 if(!demo)explain(msg,tip)
 const color=wheelColor(turn)
 $('steer').style.setProperty('--rim',color)
 $('turnArc').setAttribute('stroke-dasharray',wheelArcPercent(turn)+' 100')
 $('turnArc').setAttribute('transform','rotate(-90) scale(1 '+(turn<0?-1:1)+')')
 $('num').setAttribute('aria-label',position(turn))
 $('num').classList.toggle('longTurn',amount(turn).length>5)
 $('wheel').style.transform='rotate('+turn*360+'deg)'
 $('num').innerHTML=turn&&!atLock(turn)?dir(turn)+'打<span>'+amount(turn)+'</span>':position(turn)
 $('speed').innerHTML=(speed*3.6).toFixed(1)+' <span>km/h</span>'
 $('reverse').classList.toggle('active',gear===1);$('forward').classList.toggle('active',gear===-1)
 $('go').innerHTML=demo?(speed?'示范行驶中':'已停车'):gear===1?'按住倒车 <kbd>↓</kbd>':'按住前进 <kbd>↑</kbd>'
}
function undo(){
 release()
 let m=history.pop();if(!m)return start()
 frames.length=m[3];clock=frames.at(-1).time;route=null;speed=0;
 ;[pose,turn]=m;setGear(m[2]);stopped='';release();dirty=true;expected=null;invalidateAI()
}
let trialWheel='actual',wholeLot=false
$('extent').onclick=()=>{wholeLot=!wholeLot;dirty=true}
$('meters').oninput=()=>{dirty=true}
function trial(value){
 trialWheel=value
 for(const b of $('trial').children){
  b.classList.toggle('active',b.dataset.wheel===value)
  b.setAttribute('aria-pressed',String(b.dataset.wheel===value))
 }
 dirty=true
}
for(const b of $('trial').children)b.onclick=()=>trial(b.dataset.wheel)
function previewPath(c,scale){
 const wheel=trialWheel==='actual'?turn:Number(trialWheel)
 const distance=Number($('meters').value)
 const result=forecast(pose,gear,wheel,distance,collision)
 $('traceLabels').hidden=!wheel
 const car=center(result.pose)
 const color=result.hit?'#ff736c':'#9fe9ff'
 c.save()
 c.translate(car.x,car.z);c.rotate(-car.t)
 c.fillStyle=color+'40';c.fillRect(-.9,-2.2,1.8,4.4)
 c.strokeStyle=color;c.lineWidth=Math.max(.06,3/scale)
 c.strokeRect(-.9,-2.2,1.8,4.4)
 c.fillStyle=color;c.fillRect(-.55,-2.15,1.1,.22)
 c.restore()
 const status=$('forecast')
 status.style.color=color
 status.textContent=(gear===1?'倒车':'前进')+' '+distance.toFixed(1)+' 米 · '+(result.hit?'约 '+result.len.toFixed(2)+' 米'+result.hit:'预计转过 '+Math.round(abs(result.pose.t-pose.t)*180/pi)+'°')
 return result
}
function mapDraw(){
 if($('map').hidden)return
 const g=goal||pose
 const expanded=$('mapbox').classList.contains('large')
 const preview=expanded&&guides&&!demo&&!stopped
 $('pathPreview').hidden=$('extent').hidden=!preview
 $('extent').textContent=wholeLot?'看近处':'看全场'
 const a=$('map'),c=a.getContext('2d'),w=a.width=a.clientWidth*2,h=a.height=a.clientHeight*2
 const closeup=preview&&!wholeLot
 const large=!closeup&&(expanded||[13,16].includes(lessonId))
 const X=closeup?pose.x:large?0:(pose.x+g.x)/2,Z=closeup?pose.z:large?4:par&&!custom?5.2:(pose.z+g.z)/2
 const scale=g.doorBlocks&&!expanded?Math.min(w/9,h/(8+abs(pose.z-g.z))):closeup?Math.min(w,h)/20:large?Math.min(w/30,h/26):Math.min(w/Math.max(16,abs(pose.x-g.x)+9),h/Math.max(par&&!custom?Math.max(19,2*abs(pose.z-Z)+7):13,abs(pose.z-g.z)+8))
 scaleInfo={X,Z,scale,w,h}
 c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-X,-Z)
 c.lineWidth=.08;c.strokeStyle='#b6974d';c.strokeRect(-14,-8,28,24)
 for(const o of items)if(o.kind!=='ego'&&!o.unmarked)drawObject(c,o,scale)
 if(demo){
  const n=demo.segments[demo.frame.index]
  cornerPaths(c,n.pose,n,scale)
 }
 drawObject(c,center(pose),scale)
 if(goal?.doorBlocks)drawDoor(c,center(pose),goal.doorBlocks)
 if(corner&&(demo||teach)&&!mirrorOnly)drawLandmark(c,corner,pose,scale)
 if(!guides||demo)return
 const front=world(center(pose),0,-1.6)
 for(const j of [-1,1]){
  c.save();c.translate(front.x+j*.87*cos(pose.t),front.z-j*.87*sin(pose.t));c.rotate(-pose.t+turn/1.5*Math.atan(2.7/4))
  c.fillStyle='#ffdb60';c.fillRect(-.12,-.36,.24,.72);c.restore()
 }
 const path=preview?previewPath(c,scale):{wheel:turn,len:6.3,dir:gear}
 cornerPaths(c,pose,path,scale)
 c.beginPath();for(let i=0;i<=60;i++){let p=advance(pose,path.len*i/60*gear,path.wheel);c.lineTo(p.x,p.z)}
 c.strokeStyle='#ffdc66';c.setLineDash([.33,.2]);c.lineWidth=.13;c.stroke()
}
function press(key,val,g){
 if(stopped)return
 if(enabled)invalidateAI()
 if(g)shiftGear(g)
 if(['fullL','center','fullR','l','r'].includes(val)){
  heldTime=0
  const d=val==='l'?-1:1
  let target={fullL:[13,16].includes(lessonId)?training.path[1].wheel:-1.5,center:0,fullR:1.5}[val]
  if(target===undefined)target=Math.max(-1.5,Math.min(1.5,(aim??turn)+d*.25))
  if(drag)return
  steeringEvent=null;aim=target
 }
 if(val==='go')submitted=false
 if(val==='go'&&![...controls.values()].includes('go')){history.push([{...pose},turn,gear,frames.length]);record('起步')}
 controls.set(key,val);$(val).classList.add('held');dirty=true
}
function up(k){dirty=true;let v=controls.get(k);controls.delete(k);if(v==='go'&&![...controls.values()].includes('go'))record('停车');if(v)$(v).classList.remove('held')}
for(let id of ['l','r','center','fullL','fullR','go']){
 let el=$(id)
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);press(e.pointerId,id)}
 el.onlostpointercapture=e=>up(e.pointerId)
}
// Use a fixed hit area so a rotating SVG never changes the drag origin.
const wheel=$('grip')
wheel.onpointerdown=e=>{
 if(stopped||drag||e.button!==0)return
 e.preventDefault()
 if(enabled)invalidateAI()
 wheel.setPointerCapture(e.pointerId)
 const b=wheel.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2
 const x=e.clientX-cx,y=e.clientY-cy
 steeringEvent=null;aim=null;dirty=true
 drag={id:e.pointerId,cx,cy,size:b.width,x,y,slide:Math.hypot(x,y)<b.width*.215}
}
function track(e){
 const x=e.clientX-drag.cx,y=e.clientY-drag.cy
 let delta=0
 if(drag.slide)delta=2*(x-drag.x)/drag.size
 else if(Math.min(Math.hypot(x,y),Math.hypot(drag.x,drag.y))>drag.size*.11){
  // Signed angle between successive radii, including across the ±π seam.
  delta=Math.atan2(drag.x*y-drag.y*x,drag.x*x+drag.y*y)/(2*pi)
 }
 drag.x=x;drag.y=y
 steer(turn+delta)
}
wheel.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const points=e.getCoalescedEvents?.()
 if(points?.length)for(const point of points)track(point)
 else track(e)
}
wheel.onlostpointercapture=e=>{
 if(drag?.id!==e.pointerId)return
 drag=null;dirty=true
 steer(abs(turn)<.005?0:turn)
}
$('map').onclick=e=>{
 if(demo||stopped||speed||!scaleInfo)return
 const {X,Z,w,h,scale}=scaleInfo,b=$('map').getBoundingClientRect()
 const x=X+((e.clientX-b.left)/b.width-.5)*w/scale,z=Z+((e.clientY-b.top)/b.height-.5)*h/scale
 if(custom){
  if(training)return
  const bay=items.find(o=>{const p=local({x,z},o);return o.kind==='bay'&&abs(p.x)<o.w/2&&abs(p.z)<o.h/2})
  if(!bay)return
  const pt=world(bay,bay.side||0,bay.shift||0)
  if(blocks.some(o=>overlaps(o,{...pt,w:1.8,h:4.4,t:bay.t})))return
  for(const o of items)if(o.kind==='bay')o.target=o===bay
  for(const o of custom)if(o.kind==='bay')o.target=o.x===bay.x&&o.z===bay.z
  chat.reset();goal=goalFor(items);route=null;expected=null;layout(items,environment,s);invalidateAI();lastView='';dirty=true;return
 }
 if(par&&abs(x-3.25*s)<1.6&&z>=2&&z<=9)choose(3.25*s,Math.max(4.55,Math.min(6.45,z)))
 else if(!par&&z>=2&&z<=7.1){const slot=slots.find(a=>abs(a-x)<=1.55);if(slot!==undefined)choose(slot,4.55)}
}
$('reverse').onclick=()=>{release();shiftGear(1);dirty=true}
$('forward').onclick=()=>{release();shiftGear(-1);dirty=true}
$('side').onclick=()=>{s=-s;start()}
function changeLevel(value){
 showAdjustment=false
 level=value;teach=value==='full';expected=null;route=null;dirty=true;invalidateAI()
 $('guide').firstChild.textContent=level==='risk'?'风险提醒 ':level==='none'?'独立练习 ':'实时提示 ';$('level').value=level;$('guide').classList.toggle('on',teach)
}
$('guide').onclick=()=>{
 if(randomLessons.includes(lessonId)&&!teach&&!mirrorOnly){
  showAdjustment=!showAdjustment
  expected=route=null;dirty=true
 }else changeLevel(teach?'none':'full')
}

$('reset').onclick=start
$('shuffle').onclick=()=>launch(lessonId,Math.random()<.5?-1:1)
$('zoom').onclick=()=>{
 if(!demo){release();speed=0}
 $('mapbox').classList.toggle('large')
 wholeLot=false;trial('actual')
}
$('help').onclick=()=>{release();document.querySelector('dialog').showModal()}
$('ok').onclick=()=>document.querySelector('dialog').close()
onkeydown=e=>{
 if(!$('home').hidden||demo||document.querySelector('dialog[open]'))return
 if($('mapbox').classList.contains('large')){if(e.key==='Escape')$('zoom').click();return}
 let k=e.code,v={ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'center',ArrowDown:'go',ArrowUp:'go'}[k]
 if(v){e.preventDefault();if(!e.repeat)press(k,v,k==='ArrowDown'?1:k==='ArrowUp'?-1:0)}
}
onkeyup=e=>up(e.code);onblur=release;onresize=()=>dirty=true
let last=0
function loop(now){
 const dt=Math.min(.08,(now-last)/1000);last=now
 if(!$('home').hidden||!pose){requestAnimationFrame(loop);return}
 if(demo){if(demo.playing&&!$('chat').open)showFrame(demo.time+dt*demo.rate)}
 else if(!document.querySelector('dialog[open]')){
  update(dt)
  const f=frames.at(-1)
  if(speed||turn!==f.turn||gear!==f.gear||stopped!==f.stopped||pose.x!==f.pose.x||pose.z!==f.pose.z){
   clock+=dt
   if(clock-f.time>=.08||!speed)frames.push(snapshot())
  }
 }
 if(dirty){
 let view=[pose.x,pose.z,pose.t,par,s,turn,rear,headYaw,outside,!!currentMirrorCue(),innerWidth,innerHeight].join()
 if(view!==lastView){render(pose,turn,rear,guides,mirrorPitch,mirrorYaw,headYaw,outside,currentMirrorCue());lastView=view}
 mapDraw();info();dirty=false
 }
 requestAnimationFrame(loop)
}

function immersive(active){
 document.body.classList.toggle('immersive',active)
 $('exitScreen').hidden=!active
 repaint()
}
$('fullscreen').onclick=()=>{
 immersive(true)
 if(document.fullscreenEnabled&&!document.fullscreenElement){
  document.documentElement.requestFullscreen().catch(()=>{/* Keep the in-page layout. */})
 }
}
function exitScreen(){
 immersive(false)
 if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{})
}
$('exitScreen').onclick=exitScreen
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement)immersive(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('exitScreen').hidden&&!document.querySelector('dialog[open]'))exitScreen()
})
let headYaw=0,lookDrag=null,outside=false
const windshield=$('world'),lookFront=$('lookFront')
function look(angle){
 headYaw=Math.max(-pi,Math.min(pi,angle))
 const degrees=Math.round(abs(headYaw)*180/pi)
 document.body.classList.toggle('looking',degrees>0)
 lookFront.hidden=!degrees
 lookFront.textContent=(headYaw>0?'左':'右')+degrees+'° · 回正视线'
 dirty=true
}
function faceFront(){lookDrag=null;look(0)}
lookFront.onclick=faceFront
const viewMode=$('viewMode')
function setOutside(on){
 outside=on
 document.body.classList.toggle('outside',on)
 viewMode.setAttribute('aria-pressed',String(on))
 viewMode.textContent=on?'回驾驶位':'车外视角'
 windshield.setAttribute('aria-label',on?'车外视角，左右拖动绕车观察':'驾驶视角，左右拖动转头')
 faceFront()
}
viewMode.onclick=()=>setOutside(!outside)
windshield.onpointerdown=e=>{
 if(flat||lookDrag||e.button!==0)return
 windshield.setPointerCapture(e.pointerId)
 lookDrag={id:e.pointerId,x:e.clientX,yaw:headYaw,span:Math.min(400,windshield.clientWidth*.42)}
}
windshield.onpointermove=e=>{
 if(e.pointerId!==lookDrag?.id)return
 const dx=e.clientX-lookDrag.x
 if(abs(dx)>4||headYaw!==lookDrag.yaw)look(lookDrag.yaw+dx*pi/lookDrag.span)
}
windshield.onlostpointercapture=e=>{
 if(e.pointerId!==lookDrag?.id)return
 lookDrag=null
 if(abs(headYaw)<pi/36)look(0)
}
function setRear(open){
 rear=open
 $('rear').hidden=!open
 $('camera').setAttribute('aria-expanded',String(open))
 const label=mirrorOnly?'退出盲练，开倒车影像':'倒车影像'
 $('camera').setAttribute('aria-label',open?'关闭倒车影像':label)
 $('cameraLabel').textContent=open?'×':label
 repaint()
}
$('camera').onclick=()=>{
 if(mirrorOnly)practiceMode(false)
 setRear(!rear)
}
$('undo').onclick=()=>{if(!demo&&history.length)undo()}
const settings=$('settings')
let apiKey='',enabled=false,lastCall=-Infinity,calls=0
let request=null,aiTimer,station='',readyAt=0,explained=false
function chatSnapshot(){
 const current=[$('driveTitle').textContent,demo?'示范暂停':'练习暂停',gear===1?'R 倒挡':'D 前进',position(turn)].join(' · ')
 const data={当前:current,本地提示:$('action').textContent,观察要点:$('hint').textContent,视角:flat?'俯视':outside?'车外':'驾驶位',倒车影像:rear}
 if(mirrorOnly)return {...data,盲练:true}
 if(goal?.doorBlocks)data.停车目标={要求:'允许斜停，车身在黄线内，避开墙柱，方向盘回正，左前门能开到45度。斜虚线仅为参考。',左前门能打开:doorClear(center(pose),goal.doorBlocks)}
 data.直角弯示范=cornerFacts(corner,pose)
 data.当前建议路线=routeFacts(items,pose,(demo?demo.frame.remaining:goal?findRoute(pose,650):[])?.slice(0,3))
 if(goal){
  const e=offset(pose,goal)
  data.相对目标={向右偏厘米:Math.round(e.x*100),向后偏厘米:Math.round(e.z*100),车头向左偏度:Math.round(e.t*180/pi)}
 }
 data.最近障碍物厘米=measure(pose,blocks).slice(0,4).map(o=>[o.direction,names[o.kind],Math.round(o.gap*100)])
 if(!demo)data.最近操作=frames.filter(f=>f.kind).slice(-6).map(f=>({
  秒:+f.time.toFixed(1),动作:f.kind,挡位:(f.kind==='换挡'?f.to:f.gear)===1?'倒':'前',方向盘:position(f.kind==='转向'?f.to:f.turn)
 }))
 return data
}
const chat=createChat({
 getKey:()=>apiKey,settings:()=>$('ai').click(),snapshot:chatSnapshot,
 pause:()=>{release();speed=0;invalidateAI();dirty=true}
})
function invalidateAI(){
 clearTimeout(aiTimer)
 request?.abort();request=null
 station='';explained=false;$('comment').textContent=''
}
function stationary(){
 return enabled&&teach&&goal&&!demo&&!stopped&&!speed&&!drag&&aim===null&&!controls.size&&
  $('home').hidden&&!document.hidden&&!document.querySelector('dialog[open]')&&!$('mapbox').classList.contains('large')
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateAI();dirty=true})
document.addEventListener('close',()=>{dirty=true},true)
function aiStatus(){
 $('ai').classList.toggle('on',enabled)
 $('ai').textContent=enabled?(teach&&goal&&!demo?(request?'讲解中':'AI 开'):'AI 暂停'):'AI 讲解'
 $('notice').textContent=(enabled?'已开启 · 本轮 '+calls+'/20':'已关闭')+' · '+(apiKey?'密钥已配置':'未配置密钥')
 $('clearKey').disabled=!apiKey
 $('disable').hidden=!enabled
 $('enable').hidden=enabled
 $('saveKey').textContent=apiKey?'更换密钥':'保存密钥'
}
function stopAI(){
 chat.stop()
 judging?.abort()
 enabled=false;invalidateAI();aiStatus();dirty=true
}
$('ai').onclick=()=>{release();aiStatus();settings.showModal()}
settings.onclose=()=>{$('keyInput').value='';dirty=true}
$('cancel').onclick=()=>settings.close()
$('disable').onclick=()=>{stopAI();settings.close()}
$('clearKey').onclick=()=>{apiKey='';$('keyInput').value='';stopAI()}
function saveKey(){
 const key=$('keyInput').value.trim()
 if(!/^[!-~]+$/.test(key)){$('notice').textContent='请输入有效的 API 密钥';return false}
 apiKey=key;$('keyInput').value='';stopAI()
 return true
}
$('saveKey').onclick=saveKey
$('enable').onclick=()=>{
 if((!apiKey||$('keyInput').value)&&!saveKey())return
 if(!teach&&!mirrorOnly)changeLevel('full')
 enabled=true;calls=0;lastCall=-Infinity;invalidateAI();aiStatus()
 settings.close();dirty=true
}
function explain(msg,tip){
 if(!enabled)return
 if(!stationary()){
  if(station)invalidateAI()
  return
 }
 const sig=[gear,turn,pose.x,pose.z,pose.t,msg,tip].join('|')
 const now=performance.now()
 if(station!==sig){
  invalidateAI();station=sig;readyAt=Math.max(now+700,lastCall+6000)
 }
 if(explained||request)return
 if(calls>=20){$('comment').textContent='本轮 AI 次数已用完，继续本地提示';enabled=false;aiStatus();return}
 if(now<readyAt){
  clearTimeout(aiTimer);aiTimer=setTimeout(()=>{dirty=true},Math.ceil(readyAt-now))
  return
 }
 const nearby=measure(pose,blocks).slice(0,3).map(o=>[o.direction,names[o.kind],Math.round(o.gap*100)])
 const data={直角弯示范:cornerFacts(corner,pose),scene:$('driveTitle').textContent,gear:gear>0?'倒':'前',turn,pose,goal,msg,tip,最近障碍物厘米:nearby}
 lastCall=now;calls++;explained=true
 const controller=request=new AbortController()
 aiStatus()
 const timeout=setTimeout(()=>{
  if(request!==controller)return
  request=null;controller.abort();dirty=true
  if(stationary())$('comment').textContent='讲解超时，继续本地提示'
 },5000)
 fetch('https://api.deepseek.com/chat/completions',{
  method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+apiKey},
  signal:controller.signal,
  body:JSON.stringify({model:'deepseek-flash',thinking:{type:'disabled'},max_tokens:100,messages:[
   {role:'system',content:'你像坐在副驾的老司机一样说大白话。说看哪侧车角、什么时候停。用一句不超过28个汉字的口语解释当前提示的原因或看镜要点。以msg和tip为准，不给新指令，引用圈数时沿用原有阿拉伯数字和左右方向，只根据给定数据解释观察重点，不复述提示。只输出解释。'},
   {role:'user',content:JSON.stringify(data)}]})
 }).then(async r=>{
  if(!r.ok)throw Error(String(r.status))
  const text=(await r.json()).choices[0].message.content.trim()
  if(!text)throw Error()
  if(request===controller&&stationary()&&!controller.signal.aborted&&performance.now()-now<5000)$('comment').textContent='AI · '+text.slice(0,45)
 }).catch(e=>{
  if(request!==controller||!stationary())return
  const message=({'401':'密钥无效，请更换','402':'AI 余额不足','429':'请求频繁，请稍后开启'})[e.message]
  if(message){stopAI();$('comment').textContent=message}
  else $('comment').textContent='本次讲解不可用，继续本地提示'
 }).finally(()=>{
  clearTimeout(timeout)
  if(request===controller){request=null;dirty=true}
 })
}
const openEditor=editor(data=>{training=lessonId=null;drill=null;custom=data;start()})
$('edit').onclick=()=>{
 release();speed=0;dirty=true
 openEditor(items.map(o=>o.kind==='ego'?center(pose):o))
}

const report=$('report'),slider=$('timeline')
let run,judging,archived=false
const savedRun='parking.replays.1'
let runId=0,stepDetails=[]
function saved(){
 try{return JSON.parse(localStorage.getItem(savedRun)||'[]')}catch{return []}
}
function storeRun(){
 const records=saved()
 const i=records.findIndex(o=>o.id===run.id)
 if(i===-1)records.unshift(run)
 else records[i]=run
 records.splice(8)
 while(records.length){
  try{localStorage.setItem(savedRun,JSON.stringify(records));return}
  catch{if(records.at(-1).id===run.id)break;records.pop()}
 }
 $('detail').textContent+=' 存储空间不足，本次仅在页面内可回看。'
}
function openLast(){
 const records=saved()
 if(!records.length){$('homeNotice').textContent='还没有练习记录。驾驶后点「结束复盘」，就可以在这里回看。';return}
 const menu=$('savedRuns')
 menu.replaceChildren(...records.map((r,i)=>new Option(new Date(r.id).toLocaleString('zh-CN')+' · '+r.name+(r.score===null?'':' · '+r.score+' 分'),i)))
 menu.onchange=()=>{stopReplay();judging?.abort();judging=null;showRun(records[+menu.value],true)}
 showRun(records[0],true)
}
function showRun(data,old=false){
 invalidateAI()
 $('resultDetails').open=$('measureDetails').open=false
 example=null
 replayCorner=cornerGuide(data.items,data.lessonId,data.name)
 $('pointsGuide').hidden=!replayCorner
 if(replayCorner){
  $('setupPoint').textContent='起步 · '+replayCorner.setup
  $('turnPoint').textContent='① '+replayCorner.look+'，'+replayCorner.action
  $('outPoint').textContent='② '+replayCorner.until
 }
 stepDetails=evidence(data)
 run=data;archived=old;$('savedRuns').hidden=!old
 $('grade').textContent=(run.score===null?'':run.score+' 分 · ')+run.result
 $('summary').textContent=run.summary
 $('detail').textContent=run.name+' · '+run.detail
 $('counts').textContent=run.events.length+' 次操作 · '+run.distance+' 米　'+Object.entries(run.counts).map(([k,v])=>k+v).join(' ')
 $('events').replaceChildren()
 run.events.forEach((e,i)=>{
  const b=document.createElement('button')
  b.textContent=(i+1)+'　'+e.actual+'　'+e.time.toFixed(1)+'s'
  b.onclick=()=>{stopReplay();slider.value=e.index;review()}
  $('events').append(b)
 })
 $('branch').hidden=$('retry').hidden=old
 $('nextLesson').hidden=old||!run.passed||sequence.every(id=>passed().has(id))
 $('reviewHome').hidden=old
 $('resume').textContent=old?'返回首页':'继续驾驶'
 reviewingSteps=false;$('stepStatus').textContent=''
 $('judge').hidden=run.score===null||!run.events.length
 $('judgeStatus').textContent=''
 showSummary(run.ai||'')
 slider.max=String(run.frames.length-1);slider.value=slider.max
 if(!report.open)report.showModal()
 report.scrollTop=0;review();updateNotes()
 if($('keyStep'))$('keyStep').click()
}
let clip=null
function showSummary(data){
 const legacy=typeof data==='string',points=legacy?legacyPoints(data,run.events.length):data.points
 const score=legacy?data.match(/评分\s*(\d+)\s*\/100/)?.[1]:data.score
 $('judgement').textContent=legacy?data:'AI 评分 '+score+'/100\n'+points.map(p=>'第 '+p.start+'–'+p.end+' 步 · '+p.issue+'\n'+p.fix).join('\n')+'\n下次练习 · '+data.next
 $('fullSummary').open=false
 $('fullSummary').hidden=!data
 $('aiResult').textContent=legacy?'':data.next
 $('aiScore').textContent=score!=null?'AI '+score+'/100':'AI 复盘'
 $('aiMap').hidden=!data
 $('clipTabs').replaceChildren()
 clip=null
 for(const [i,p] of points.entries()){
  const b=document.createElement('button')
  if(!i)b.id='keyStep'
  b.textContent=(i?'':'重点 · ')+'第 '+p.start+(p.end===p.start?'':'–'+p.end)+' 步'
  b.onclick=()=>focusClip(p,b)
  $('clipTabs').append(b)
 }
 $('clipInfo').hidden=!points.length
 if(!points.length&&legacy)$('aiResult').textContent=data.slice(0,72)
}
function focusClip(point,button){
 stopReplay()
 const first=run.events[point.start-1].index
 const last=(run.events[point.end]?.index??run.frames.length)-1
 clip={...point,first,last}
 for(const b of $('clipTabs').children)b.setAttribute('aria-pressed',String(b===button))
 $('issue').textContent=point.issue
 $('correction').replaceChildren()
 if(point.look&&point.action&&point.until){
  for(const [title,words] of [['看哪里',point.look],['怎么做',point.action],['下一步',point.until]]){
   const row=document.createElement('div'),tag=document.createElement('b')
   tag.textContent=title;row.append(tag,words);$('correction').append(row)
  }
 }else $('correction').textContent=point.fix
 $('retryClip').textContent='从第 '+point.start+' 步重练'
 slider.value=first
 review()
 $('aiMap').scrollIntoView({block:'start'})
}
$('retryClip').onclick=()=>retryAt(clip.first)
$('playClip').onclick=()=>{
 if(replay)return stopReplay()
 slider.value=clip.first
 review()
 playTo(clip.last)
}
const batchSize=12
let reviewingSteps=false
function updateNotes(){
 const done=run.notes?.length||0,total=run.events.length
 const button=$('judgeSteps')
 button.hidden=$('judge').hidden
 button.disabled=!reviewingSteps&&(!!judging||done===total)
 button.textContent=reviewingSteps?'暂停点评 '+done+'/'+total:done===total?'已点评全部 '+total+' 步':(done?'继续点评':'AI 逐步点评')+' · '+Math.ceil((total-done)/batchSize)+' 次请求'
 $('judge').disabled=!!judging
 for(let i=0;i<done;i++)$('events').children[i].classList.add('annotated')
 const selected=run.events.findLastIndex(e=>e.index<=+slider.value)
 showNote(selected)
}
function showNote(i){
 const note=run.notes?.[i]
 $('stepNote').hidden=!note
 $('stepNote').textContent=note?'AI 第 '+(i+1)+' 步 · '+note:''
}
$('judgeSteps').onclick=async()=>{
 if(reviewingSteps){judging?.abort();return}
 if(!apiKey){$('stepStatus').textContent='请先保存密钥，再点逐步点评。';$('ai').click();return}
 const current=run,notes=current.notes??=[]
 reviewingSteps=true
 while(notes.length<current.events.length){
  const controller=judging=new AbortController()
  const timer=setTimeout(()=>controller.abort('timeout'),60000)
  const from=notes.length,end=Math.min(from+batchSize,current.events.length)
  $('stepStatus').textContent='正在点评第 '+(from+1)+' 至 '+end+' 步，点已标记的步骤可查看。'
  updateNotes()
  try{
   const batch=await askCoach(apiKey,current,controller.signal,stepDetails,{from,end})
   if(judging!==controller)return
   notes.push(...batch)
   storeRun()
  }catch(error){
   if(judging!==controller)return
   $('stepStatus').textContent=(controller.signal.aborted?(controller.signal.reason==='timeout'?'请求超时':'已暂停'):error.message)+'，已完成 '+notes.length+' 步。'
   break
  }finally{clearTimeout(timer)}
 }
 judging=null;reviewingSteps=false
 if(notes.length===current.events.length)$('stepStatus').textContent='全部点评完成。点击任一步，查看 AI 建议。'
 updateNotes()
}
$('judge').onclick=async()=>{
 if(!apiKey){$('judgeStatus').textContent='请先保存密钥，返回复盘后再点评。';$('ai').click();return}
 const controller=judging=new AbortController(),current=run
 const timer=setTimeout(()=>controller.abort(),35000)
 updateNotes();$('judgeStatus').textContent='正在分析操作与转向时机…'
 try{
  const answer=await askCoach(apiKey,current,controller.signal,stepDetails)
  if(judging!==controller)return
  current.ai=answer;$('judgeStatus').textContent='';showSummary(answer);storeRun()
  if($('keyStep'))$('keyStep').click()
  else{review();$('aiMap').scrollIntoView({block:'start'})}
 }catch(e){
  if(judging===controller)$('judgeStatus').textContent='点评未完成，'+(controller.signal.aborted?'请求超时':e.message)+'。本地复盘可继续使用。'
 }finally{clearTimeout(timer);if(judging===controller){judging=null;updateNotes()}}
}
function stepAction(direction){
 const i=direction>0?run.events.findIndex(e=>e.index>+slider.value):run.events.findLastIndex(e=>e.index<+slider.value)
 if(i<0){stopReplay();slider.value=direction>0?slider.max:0;review()}
 else $('events').children[i].click()
}
$('prevAction').onclick=()=>stepAction(-1)
$('nextAction').onclick=()=>stepAction(1)
for(const [id,key] of [['turnPoint','turn'],['outPoint','out'],['actualPoint',null]]){
 $(id).onclick=()=>{stopReplay();review(key)}
}
function review(key=null){
 example=key
 for(const [id,value] of [['turnPoint','turn'],['outPoint','out'],['actualPoint',null]])$(id).setAttribute('aria-pressed',String(key===value))
 const {frames,items}=run,oldTrace=archived?[]:previous
 const selected=run.events.findLastIndex(e=>e.index<=+slider.value)
 showNote(selected)
 const e=run.events[selected]
 $('compare').textContent=e?'第 '+(selected+1)+' 步 · '+e.actual:'起点 · 点击操作可定位到动作开始前。'
 $('measureDetails').hidden=!e
 $('measureText').textContent=e?describeStep(stepDetails[selected])+'参考操作：'+e.tip:''
 $('branch').hidden=archived||clip?.first===+slider.value
 const list=$('events')
 if(list.dataset.active!==String(selected)||!list.querySelector('.selected')){
  list.querySelector('.selected')?.classList.remove('selected')
  const b=list.children[selected]
  if(b){b.classList.add('selected');list.scrollTop=b.offsetTop-list.clientHeight/2+b.offsetHeight/2}
  list.dataset.active=selected
 }

 const f=frames[+slider.value],a=$('trace'),c=a.getContext('2d')
 const w=a.width=a.clientWidth*2,h=a.height=a.clientHeight*2
 const focus=!example&&clip&&+slider.value>=clip.first&&+slider.value<=clip.last
 const shown=example?replayCorner[example]:f.pose,car=center(shown)
 let scale=Math.min(w/30,h/26),cx=0,cz=4
 if(items.some(o=>o.driverDoor)){
  scale=Math.min(w/10,h/11);cz=3.3
 }else if(replayCorner){
  scale=Math.min(w/16,h/12);cx=0;cz=example?3.9:Math.max(3.9,car.z-3)
 }else if(focus){
  const goal=items.find(o=>o.target)||car
  cx=(goal.x+car.x)/2;cz=(goal.z+car.z)/2
  scale=Math.min(w/(abs(goal.x-car.x)+9),h/(abs(goal.z-car.z)+9))
 }
 c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-cx,-cz)
 c.strokeStyle='#aa8c51';c.lineWidth=.08;c.strokeRect(-14,-8,28,24)
 for(const o of items)if(o.kind!=='ego')drawObject(c,o,scale)
 for(const [line,col] of [[oldTrace,'#e68878'],[frames,'#86aabc'],[frames.slice(0,+slider.value+1),'#ffd059']]){
  c.beginPath();for(const k of line)c.lineTo(k.pose.x,k.pose.z)
  c.lineWidth=.14;c.strokeStyle=col;c.stroke()
 }
 if(focus){
  c.beginPath()
  for(let i=clip.first;i<=clip.last;i++)c.lineTo(frames[i].pose.x,frames[i].pose.z)
  c.strokeStyle='#ff8268';c.lineWidth=.25;c.stroke()
 }
 if(!example&&e?.step){
  const n=e.step,p=frames[e.index].pose
  c.beginPath()
  for(let i=0;i<=50;i++){const q=advance(p,n.len*n.dir*i/50,n.wheel);c.lineTo(q.x,q.z)}
  c.setLineDash([.28,.14]);c.strokeStyle='#64f6c9';c.lineWidth=.15;c.stroke();c.setLineDash([])
 }
 if(replayCorner){
  c.save();c.setLineDash([.2,.12]);c.strokeStyle='#74f2d2';c.lineWidth=.11;c.beginPath()
  for(let j=0;j<=60;j++){
   const q=advance(replayCorner.turn,-2*pi*j/60,1.5*replayCorner.sign)
   c.lineTo(q.x,q.z)
  }
  c.stroke();c.restore()
 }
 drawObject(c,car,scale)
 if(items.some(o=>o.driverDoor))drawDoor(c,car,items.filter(solid))
 if(replayCorner)drawLandmark(c,replayCorner,shown,scale)
 if(focus){
  c.save();c.translate(car.x,car.z);c.rotate(-car.t)
  c.strokeStyle='#ff9676';c.lineWidth=.11;c.strokeRect(-1.04,-2.34,2.08,4.68);c.restore()
  c.save();c.resetTransform()
  const x=w/2+(car.x-cx)*scale,y=h/2+(car.z-cz)*scale
  const tx=Math.max(54,Math.min(w-54,x+(x>w/2?-1:1)*3.3*scale)),ty=Math.max(26,y-2.7*scale)
  c.strokeStyle='#ff987c';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke()
  c.fillStyle='#ff987c';c.beginPath();c.roundRect(tx-48,ty-21,96,42,12);c.fill()
  c.fillStyle='#181f28';c.font='bold 24px system-ui';c.textAlign='center';c.fillText('第'+(selected+1)+'步',tx,ty+8,88);c.restore()
 }
 if(run.ghost&&+slider.value===frames.length-1){
  c.save();c.translate(run.ghost.x,run.ghost.z);c.rotate(-run.ghost.t)
  c.fillStyle='#c997ff55';c.fillRect(-.9,-2.2,1.8,4.4)
  c.strokeStyle='#dcafff';c.lineWidth=.14;c.setLineDash([.3,.14]);c.strokeRect(-.9,-2.2,1.8,4.4);c.restore()
 }
 if(replayCorner){
  $('livePoint').textContent=example?'示范位置 · 重练会回到你自己的记录':cornerStatus(replayCorner,f.pose)
  $('branch').hidden=!!example||archived||clip?.first===+slider.value
 }
 $('moment').textContent=example?(example==='turn'?'① 示范打方向点':'② 示范回正点'):f.time.toFixed(1)+' 秒 · '+(f.gear===1?'倒挡':'前进')+' · '+position(f.turn)+(f.stopped?' · '+f.stopped:'')
}
let mirrorOnly=false,prior,ghost,answer=''
function practiceMode(on){
 if(flat&&on)return
 if(mirrorOnly===on)return
 if(on)prior={level,guides,map:!$('map').hidden}
 if(on)setOutside(false)
 mirrorOnly=on
 document.body.classList.toggle('blind',on)
 $('blindMode').checked=$('blindHome').checked=on
 setRear(false)
 for(const id of ['level','guides','overview'])$(id).disabled=on
 setOverview(on?false:prior.map,false)
 guides=$('guides').checked=on?false:prior.guides
 changeLevel(on?'none':prior.level);repaint()
}
$('blindMode').onchange=e=>practiceMode(e.target.checked)
function guess(){
 release();speed=0;dirty=true
 for(const k of ['guessX','guessT','guessGap'])$(k).value=''
 for(const k of ['guessX','guessT'])$(k).parentNode.hidden=!goal
 $('measured').textContent=answer=''
 $('guess').showModal()
}
function reveal(){
 let lines=[]
 ghost=null
 if(goal){
  const e=offset(pose,goal)
  const gx=$('guessX').value,gt=$('guessT').value
  if(gx!==''||gt!==''){
   const q=world(goal,gx===''?e.x:+gx*.52,e.z)
   ghost=obj('ego',q.x,q.z,gt===''?pose.t:goal.t-gt*.18)
   lines.push('复盘末帧紫色虚框示意你的判断，蓝车为实际位置')
  }
  for(const [id,name,v,band,unit] of [['guessX','中心',e.x*100,10,' 厘米'],['guessT','车头',-e.t*180/pi,2,'°']]){
   const estimated=$(id).value,sign=abs(v)<=band?0:Math.sign(v)
   const actual=sign?'偏'+dir(v)+' '+abs(v).toFixed(1)+unit:(id==='guessX'?'居中':'平行')
   lines.push(name+actual+(estimated===''?'':Number(estimated)===sign?' · 判断正确':' · 再对照两侧镜子'))
  }
 }
 const distances=measure(pose,blocks)
 const estimate=$('guessGap').value
 if(distances.length){
  lines.push('最近间隙约 '+Math.round(distances[0].gap*100)+' 厘米'+(estimate!==''?'，估计误差 '+Math.round(abs(Number(estimate)-distances[0].gap*100))+' 厘米':''))
  lines.push(distances.slice(0,3).map(o=>o.direction+'侧'+names[o.kind]+' '+Math.round(o.gap*100)+' 厘米').join(' · '))
 }else lines.push('场内没有可测障碍物')
 answer=$('measured').textContent=lines.join('。\n')
}
$('measure').onclick=guess
$('finish').onclick=()=>{answer='';ghost=null;if(mirrorOnly)guess();else finishRun()}
$('reveal').onclick=reveal
$('backDrive').onclick=()=>$('guess').close()
$('toReport').onclick=()=>{reveal();$('guess').close();finishRun()}
function finishRun(){
 release();speed=0;dirty=true
 frames.push(snapshot())
 const me=center(pose),box=goal?.box
 let result=stopped||'自由驾驶',detail=''
 if(box){
  const gaps=edges(me,box),angle=abs(offset(pose,goal).t)*180/pi
  const wrong=items.some(o=>o.kind==='bay'&&!o.target&&Math.min(...edges(me,o))>=0)
  result=stopped||(wrong?'停错车位':Math.min(...gaps)<0?'车身未完全入位':angle>5?'已入位，调整朝向':'停车成功')
  const e=offset(pose,goal)
  if(lessonId===31&&!inside(pose,goal)&&!stopped&&Math.min(...gaps)>=0&&e.x<-.26)result='已在车位内，仍需靠右'
  detail='车位左、右、前、后余量（厘米） '+gaps.map(d=>Math.round(d*100)).join(' / ')+'。夹角 '+angle.toFixed(1)+'°。'+(abs(e.x)>.05?'距期望位置偏'+dir(e.x)+' '+Math.round(abs(e.x)*100)+' 厘米。':'')+(Math.min(...gaps)<0?'负数为越界。':'')+(abs(turn)>.03?'注意回正。':'')
 }
 if(drill?.task&&!stopped){result=abs(turn-drill.target)<.035?'方向正确':'再试一次';detail='目标为'+(drill.target?position(drill.target):'回正')+'。'}
 if(!submitted){
  runId=Date.now()
  try{
   const log=JSON.parse(localStorage.getItem('parking.sessions')||'[]')
   log.unshift({result,time:Date.now(),level,scene:drill?drill.kind:custom?'自定义':scenes[+par][mode]})
   localStorage.setItem('parking.sessions',JSON.stringify(log.slice(0,100)));submitted=true
  }catch{}
 }
 const metrics=analyse(frames,items,goal,findRoute,drill?.task?drill:null)
 const name=lessonId!==null?sideText(lessons[lessonId][1],lessonId,s):drill?'专项练习':custom?'自由练习':scenes[+par][mode]
 detail+=' '+metrics.extra+' '+answer+(previous.length?' 砖红色为上次轨迹。':'')
 if(goal&&!goal.doorBlocks&&!drill?.task&&Math.abs(offset(pose,goal).t)<.35&&Math.abs(offset(pose,goal).z)<2.6){
  const e=offset(pose,goal)
  if(Math.abs(e.t)>.055)detail+=' 先调直。车头偏'+dir(-e.t)+'，停车观察两侧，确认有空间后小幅修正。'
  else if(Math.abs(e.x)>.26)detail+=' 车身已平行，整体偏'+dir(e.x)+'。可练向'+dir(-e.x)+'平移。'
  else if(Math.abs(turn)>.03)detail+=' 车身方向已对齐，方向盘还需回正。'
 }
 if(goal?.box?.minSides&&!stopped&&Math.min(...edges(me,goal.box))>=0){
  detail+=' '+wallGaps(pose)+'。'
  if(!fitsBox(me,goal.box))result=edges(me,goal.box)[0]<goal.box.minSides[0]?'驾驶侧空间不足':'太靠近右墙'
 }
 if(lessonId===23&&Math.abs(offset(pose,goal).z)<1){
  const neighbor=items.find(o=>o.kind==='car'&&o.x<0)
  detail+=' 驾驶侧邻车最近间隙 '+Math.round(measure(pose,[neighbor])[0].gap*100)+' 厘米。'
 }
 if(goal?.doorBlocks){
  const clear=doorClear(me,goal.doorBlocks)
  if(!stopped&&fitsBox(me,goal.box))result=!clear?'驾驶门被挡':!inside(pose,goal)?'需调整停车位置':abs(turn)>.03?'请回正方向盘':'停车成功'
  detail='允许斜停。左前门'+(clear?'可开到 45°。':'打开到 45° 前会碰到障碍。')+'车位左、右、前、后余量（厘米） '+edges(me,goal.box).map(v=>Math.round(v*100)).join(' / ')+'。'
 }
 const success=lessonId!==null&&goal&&!stopped&&arrived()&&Number(metrics.distance)>.02
 if(success)complete(lessonId)
 const cached=run?.id===runId?{notes:run.notes,ai:run.ai}:{}
 showRun({...metrics,...cached,lessonId,environment,side:s,reference:training?.resume||training?.path,frames,items,name,result,detail,ghost,id:runId,passed:success})
 if(metrics.events.length)storeRun()
}
$('retry').onclick=()=>{report.close();start()}
$('resume').onclick=()=>report.close()
$('branch').onclick=()=>retryAt(+slider.value)
function retryAt(i){
 stopReplay()
 if(archived){
  enterDrive('重练 · '+run.name)
  lessonId=training=drill=null
  environment=run.environment||'lot';s=run.side||1
  custom=structuredClone(run.items);par=!!goalFor(custom)?.par
  if(run.reference?.length)training={path:run.reference}
  start()
  frames=run.frames;corner=replayCorner
  $('driveTitle').textContent='重练 · '+run.name
 }
 release();steeringEvent=null
 chat.reset();answer='';ghost=null
 while(i>0&&frames[i].stopped)i--
 const f=frames[i]
 submitted=false;previous=frames;frames=frames.slice(0,i+1);if(f.kind)frames[i]={...f,kind:undefined,to:undefined};clock=f.time
 pose={...f.pose};turn=f.turn;setGear(f.gear);speed=0;stopped='';history=[]
 expected=null;route=null;invalidateAI();report.close();dirty=true
}
function beginLesson(kind){
 environment="lot"
 lessonId=training=null
 $('lesson').close()
 enterDrive('热身训练')
 const sign=Math.random()<.5?-1:1
 drill={kind,start:0}
 if(kind<2){
  const amount=[.5,1,1.5][Math.floor(Math.random()*3)]
  custom=sample(0).filter(o=>o.kind==='ego')
  custom[0].z=0
  drill.target=sign*amount
  drill.task=position(drill.target)+'，车尾向'+dir(sign)
  if(kind===1){
   drill.start=-sign*[.5,1,1.5][Math.floor(Math.random()*3)]
   if(Math.random()<.5){drill.target=0;drill.task='把车轮回正'}
   else drill.task='目标为'+position(drill.target)
  }
 }else if(kind<4)custom=sample(kind===2?0:3)
 else{
  scenario(false);mode=2;s=sign;start()
  custom=structuredClone(items);drill={kind,start:0}
  const me=custom.find(o=>o.kind==='ego')
  me.x=sign*(kind===4?4.15:5+Math.random()*5)
 }
 start()
}
$('learn').onclick=()=>{
 release()
 try{
  const log=JSON.parse(localStorage.getItem('parking.sessions')||'[]')
  $('stats').textContent='本机最近 '+log.length+' 次提交，停车成功 '+log.filter(o=>o.result==='停车成功').length+' 次，方向答对 '+log.filter(o=>o.result==='方向正确').length+' 次。'
 }catch{}
 $('lesson').showModal()
}
Array.from($('drills').children).forEach((b,i)=>b.onclick=()=>beginLesson(i))
$('closeLesson').onclick=()=>$('lesson').close()
$('assist').onclick=()=>{release();$('aids').showModal()}
$('level').onchange=e=>changeLevel(e.target.value)
$('aidsDone').onclick=()=>$('aids').close()
function repaint(){lastView='';dirty=true}
$('guides').onchange=e=>{guides=e.target.checked;repaint()}
const overviewPreference='parking.overview'
function setOverview(visible,save=true){
 const box=$('mapbox'),button=$('toggleMap')
 box.classList.remove('large')
 box.classList.toggle('collapsed',!visible)
 $('map').hidden=!visible
 $('overview').checked=visible
 button.textContent=visible?'隐藏':mirrorOnly?'退出盲练，显示俯视图':'显示俯视图'
 if(demo?.frame)updateTrackKey()
 button.setAttribute('aria-expanded',String(visible))
 if(save){
  try{localStorage.setItem(overviewPreference,String(visible))}catch{}
 }
 dirty=true
}
$('overview').onchange=e=>setOverview(e.target.checked)
$('toggleMap').onclick=()=>{
 const visible=$('map').hidden
 if(mirrorOnly)practiceMode(false)
 setOverview(visible)
}
try{setOverview(localStorage.getItem(overviewPreference)!=='false',false)}catch{}
$('slow').onchange=e=>slow=e.target.checked
for(const [i,id] of ['leftYaw','rightYaw'].entries())$(id).oninput=e=>{mirrorYaw[i]=Number(e.target.value)*pi/180;repaint()}
for(const [i,id] of ['leftPitch','rightPitch'].entries()){
 $(id).oninput=e=>{mirrorPitch[i]=Number(e.target.value)*pi/180;repaint()}
 const el=document.querySelectorAll('.mirror')[i]
 el.onclick=()=>{el.classList.toggle('enlarged');repaint()}
}
let replay=0,rate=1
function stopReplay(){clearInterval(replay);replay=0;$('playTrace').textContent='播放';$('playClip').textContent='▶ 只看这段'}
report.onclose=()=>{stopReplay();judging?.abort();judging=null;dirty=true}
new ResizeObserver(()=>{if(report.open&&run)review()}).observe($('trace'))
$('playTrace').onclick=()=>{
 const frames=run.frames
 if(replay)return stopReplay()
 if(+slider.value===frames.length-1)slider.value=0
 playTo(frames.length-1)
}
function playTo(last){
 const frames=run.frames
 $('playTrace').textContent='暂停'
 $('playClip').textContent='暂停'
 let time=frames[+slider.value].time
 replay=setInterval(()=>{
  time+=.04*rate
  while(+slider.value<last&&frames[+slider.value+1].time<=time)slider.value=+slider.value+1
  review();if(+slider.value===last)stopReplay()
 },40)
}
$('slower').onclick=()=>{rate=rate===1?.5:1;$('slower').textContent=rate+'×'}
slider.oninput=()=>{stopReplay();review()}
function updateTrackKey(){
 $('trackKey').textContent=demo.segments[demo.frame.index].wheel&&!$('map').hidden?'绿 · 内后轮　橙 · 外前角':''
}
function showFrame(seconds){
 demo.time=Math.max(0,Math.min(demo.total,seconds))
 if(demo.time>=demo.total)demo.playing=false
 const f=demo.sample(demo.time)
 pose=f.pose;setGear(f.gear);turn=f.turn;speed=demo.playing?f.speed:0
 demo.frame=f;dirty=true
 updateTrackKey()
 $('progress').textContent=(f.index+1)+' / '+demo.segments.length
 $('showTime').textContent=demo.time.toFixed(1)+' s'
 $('seekShow').value=demo.time
 $('pauseShow').textContent=demo.playing?'暂停':demo.time>=demo.total?'再看':'播放'
}
function demonstrate(){
 const path=findRoute(pose)
 if(!path?.length)return
 demo=demonstration({...pose},path,lessonId,s)
 document.body.classList.add('showing')
 $('showBar').hidden=false
 $('showRate').textContent='1×'
 $('seekShow').max=demo.total
 showFrame(0);lastView=''
}
function leaveDemo(take){
 const remainingPath=demo.frame.remaining
 demo=null;document.body.classList.remove('showing');$('showBar').hidden=true
 speed=0;lastView='';dirty=true
 $('mapbox').classList.remove('large')
 if(take){
  clock=0;history=[];frames=[snapshot()];submitted=false
  expected={...pose};travel=0;route=remainingPath
  if(training)training={...training,resume:remainingPath}
 }else start()
}
$('pauseShow').onclick=()=>{
 demo.playing=!demo.playing
 showFrame(demo.time>=demo.total?0:demo.time)
}
$('seekShow').oninput=e=>{demo.playing=false;showFrame(+e.target.value)}
function jump(d){
 demo.playing=false
 const i=Math.max(0,Math.min(demo.segments.length-1,demo.frame.index+d))
 showFrame(demo.segments[i].start)
}
$('prevStep').onclick=()=>jump(-1)
$('nextStep').onclick=()=>jump(1)
$('showRate').onclick=()=>{demo.rate=demo.rate===1?2:demo.rate===2?.5:1;$('showRate').textContent=demo.rate+'×'}
$('take').onclick=()=>leaveDemo(true)
$('own').onclick=()=>leaveDemo(false)
$('demoHome').onclick=()=>$('homeBtn').click()
function launch(id,side,watch=false){
 if(id===52)side=1
 practiceMode($("blindHome").checked)
 s=side
 par=id<5;mode=par?3:2
 drill=custom=training=null
 environment=par?'street':'lot'
 $('scenario').replaceChildren(...scenes[+par].map((name,i)=>new Option(name,i)))
 lessonId=id
 if([14,15,20,24,30,34,35,38,47,48,52].includes(id))environment='garage'
 if(id===13||id===16||id===21)environment=({13:'ramp',16:'roof',21:'hill'})[id]
 if([8,26,31,36,39,41,45,46].includes(id))environment="street"
 if(id<5){mode=[4,3,1,0,2][id];$('scenario').value=mode}
 if(id>=5||id===0||id===1){training=course(id,false,side);custom=training.items}
 if(id===51)training.initialTurn=side*(Math.random()<.5?1:1.5)
 start()
 if(watch)demonstrate()
}
$('world').addEventListener('webglcontextlost',fallback)
const enterDrive=homeScreen(launch,()=>{
 if(!$('exitScreen').hidden)exitScreen()
 if(demo){demo.playing=false;showFrame(demo.time)}
 release();speed=0;invalidateAI();repaint()
 $('mapbox').classList.remove('large')
 document.querySelectorAll('.enlarged').forEach(el=>el.classList.remove('enlarged'))
},(edit,env,classic)=>{
 if(classic){scenario(classic==='parallel');return}
 environment=env;training=lessonId=null;drill=null;custom=[obj('ego',0,0)];start()
 if(edit)$('edit').click()
},openLast,()=>{if(demo)leaveDemo(false)})
requestAnimationFrame(loop)
