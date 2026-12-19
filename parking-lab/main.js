import {editor,sample} from './editor'
import {preset,goalFor,center,axle,edges,impact,solid,ordered,drawObject,local,world,overlaps} from './lot'
import {advance,offset,inside,plan} from './planner'
import {layout,render} from './scene'
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos,abs}=Math
let par=false,s=1,teach=true,pose,turn,gear,cars,target,cones,stopped,history=[],dirty=true
let goal,route,expected,travel=0,scaleInfo,rear=false
const controls=new Map()
const scenes=[['空场倒库','单侧有车','两侧夹车','靠墙车库'],['空位靠边','仅有前车','仅有后车','前后夹车']]
let submitted=false,drill=null,level='full',guides=true,slow=false,mirrorPitch=[.27,.27]
let items=[],blocks=[],custom=null,frames=[],clock=0,previous=[]
let mode=0,walls=[],slots=[]
function scenario(isParallel){
 drill=null;custom=null;par=isParallel;mode=par?3:2
 $('scenario').replaceChildren(...scenes[+par].map((name,i)=>new Option(name,i,i===mode,i===mode)))
 start()
}
$('scenario').onchange=e=>{custom=null;mode=Number(e.target.value);start()}

function release(){controls.clear();aim=null;drag=null;document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))}
function start(){
 release();stopped='';turn=0;gear=1;history=[];speed=0
 $('learn').classList.toggle('active',!!drill)
 $('edit').classList.toggle('active',!!custom&&!drill)
 if(drill)turn=drill.start
 $('scenario').hidden=$('side').hidden=!!custom
 if(custom){
  $('bay').classList.remove('active');$('parallel').classList.remove('active')
  items=structuredClone(custom)
  pose=axle(items.find(o=>o.kind==='ego'))
  $('mapbox').querySelector('small').textContent='自定义场地'
  mount();return
 }
 const a=40*pi/180,b=(3.25-8*(1-cos(a)))/sin(a)
 pose={x:par?0:5.75*s,z:par?6.6-8*sin(a)-b*cos(a)-1.75:.55,t:par?0:-s*pi/2}
 walls=[];cars=[];slots=[0]
 if(par){
  if(mode&1)cars.push([3.25*s,-1.05,0xeaecee])
  if(mode&2)cars.push([3.25*s,11.6,0xe56241])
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
 mount()
}
function snapshot(){return {pose:{...pose},turn,gear,time:clock,stopped}}
function mount(){
 items=ordered(items);blocks=items.filter(solid)
 goal=goalFor(items)
 submitted=false;clock=0;frames=[snapshot()];previous=[];history=[]
 lastView="";layout(items);dirty=true
 route=null;expected=null;travel=0;invalidateAI()
}
function move(p,d){return advance(p,d,turn)}
function collision(p){
 if(!custom&&par&&s*(p.x-1.1*sin(p.t))+.9*abs(cos(p.t))+2.2*abs(sin(p.t))>4.72)return '碰到场地边界'
 return impact(center(p),blocks)
}
function arrived(){return inside(pose,goal)&&abs(turn)<.03}
function findRoute(){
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
 return plan(pose,goal,collision)
}
function refresh(){
 expected={...pose};travel=0;route=inside(pose,goal)?[]:findRoute()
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
const fmt=n=>Number(abs(n).toFixed(2))
function steer(n){
 if(stopped)return
 turn=Math.min(1.5,Math.max(-1.5,n));if(abs(turn)<1e-8)turn=0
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
  return [drill.task,teach?'向'+dir(delta)+'转 '+fmt(delta)+' 圈。'+(drill.target===0?'看中央圈数归零。':'观察方向盘中央读数。'):'自己判断方向和圈数。']
 }
 if(!teach&&!stopped){
  if(level==='risk')for(let i=1;i<=10;i++){
   const hit=collision(move(pose,gear*i*.08))
   if(hit)return ['接近障碍物','按当前方向约 '+(i*.08).toFixed(2)+' 米会'+hit]
  }
  return [turn?'方向盘向'+dir(turn)+' '+fmt(turn)+' 圈':'车轮已回正','自己控制停车点，完成后点「停好了」。']
 }
 if(!goal)return [stopped||'自由驾驶',turn?(gear===1?'倒车，车尾向':'前进，车头向')+dir(turn)+'偏。向'+dir(-turn)+'转 '+fmt(turn)+' 圈回正。':'可直接开车，或在场地编辑器里指定目标。']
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
 const steering=n.wheel===0?'回正':dir(n.wheel)+(abs(n.wheel)===1.5?'打满':'打 0.75 圈')
 if(abs(diff)>.035)return [(speed?'先停，':'')+'向'+dir(diff)+'打 '+fmt(diff)+' 圈',steering+'后'+op+'约 '+delta+' 米。'+(n.wheel&&n.dir>0?'看'+dir(n.wheel)+'镜，留意车尾。':'注意两侧间距。')]
 const next=route[1]
 if(speed&&n.dir!==gear)return ['先松开，再换挡',op+'约 '+delta+' 米，注意观察两侧。']
 if(speed&&n.len<.36&&next)return ['准备松开 · '+delta+' 米',next.dir!==gear?'停车后换挡调整。':next.wheel===0?'停车后回正。':'停车后向'+dir(next.wheel-n.wheel)+'打 '+fmt(next.wheel-n.wheel)+' 圈。']
 return [(n.dir!==gear?'换挡':'')+op+'约 '+delta+' 米',next?'到点松开，再'+(n.dir!==next.dir?'换挡，':'')+(next.wheel===n.wheel?'保持方向':next.wheel===0?'回正':'向'+dir(next.wheel-n.wheel)+'打 '+fmt(next.wheel-n.wheel)+' 圈')+'。':'接近目标时松开，自己控制停车点。']
}
function info(){
 const [msg,tip]=advice()
 $('step').textContent=stopped?'已刹停':drill?'专项练习':teach?'实时提示':level==='risk'?'风险提醒':'独立练习'
 $('action').textContent=msg;$('hint').textContent=tip
 if(drill?.task&&msg==='方向正确'){
  const next=document.createElement('button');next.id='nextDrill';next.textContent='下一题'
  next.onclick=()=>beginLesson(drill.kind);$('hint').append(next)
 }
 if(stopped){let btn=document.createElement('button');btn.textContent=stopped==='停车成功'?'再练一次':'退回上一步';btn.onclick=stopped==='停车成功'?start:undo;$('hint').replaceChildren(btn)}
 for(let id of ['l','r'])$(id).querySelector('small').textContent='¼ 圈'
 if(enabled&&!($('settings').open))aiStatus()
 explain(msg,tip)
 $('wheel').style.transform='rotate('+turn*360+'deg)'
 $('num').innerHTML=turn?fmt(turn).toFixed(2)+'<span>'+dir(turn)+'打 · 圈</span>':'0.00<span>已回正</span>'
 $('speed').innerHTML=(speed*3.6).toFixed(1)+' <span>km/h</span>'
 $('reverse').classList.toggle('active',gear===1);$('forward').classList.toggle('active',gear===-1)
 $('go').innerHTML=gear===1?'按住倒车 <kbd>↓</kbd>':'按住前进 <kbd>↑</kbd>'
}
function undo(){
 let m=history.pop();if(!m)return start()
 frames.length=m[3];clock=frames.at(-1).time;route=null;speed=0;
 ;[pose,turn,gear]=m;stopped='';release();dirty=true;expected=null;invalidateAI()
}
function mapDraw(){
 if($('map').hidden)return
 let a=$('map'),c=a.getContext('2d'),w=a.width=a.clientWidth*2,h=a.height=a.clientHeight*2
 const g=goal||pose
 const large=$('mapbox').classList.contains('large')
 const X=large?0:(pose.x+g.x)/2,Z=large?4:par&&!custom?5.2:(pose.z+g.z)/2
 const scale=large?Math.min(w/30,h/26):Math.min(w/Math.max(16,abs(pose.x-g.x)+9),h/Math.max(par&&!custom?Math.max(19,2*abs(pose.z-Z)+7):13,abs(pose.z-g.z)+8))
 scaleInfo={X,Z,scale,w,h}
 c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-X,-Z)
 c.lineWidth=.08;c.strokeStyle='#b6974d';c.strokeRect(-14,-8,28,24)
 for(const o of items)if(o.kind!=='ego')drawObject(c,o,scale)
 drawObject(c,center(pose),scale)
 if(!guides)return
 const front=world(center(pose),0,-1.6)
 for(const j of [-1,1]){
  c.save();c.translate(front.x+j*.87*cos(pose.t),front.z-j*.87*sin(pose.t));c.rotate(-pose.t+turn/1.5*Math.atan(2.7/4))
  c.fillStyle='#ffdb60';c.fillRect(-.12,-.36,.24,.72);c.restore()
 }
 c.beginPath();for(let i=0;i<61;i++){let p=move(pose,i*.105*gear);c.lineTo(p.x,p.z)}
 c.strokeStyle='#ffdc66';c.setLineDash([.33,.2]);c.lineWidth=.13;c.stroke()
}
function press(key,val,g){
 if(stopped)return
 if(g)gear=g
 if(['fullL','center','fullR','l','r'].includes(val)){
  heldTime=0
  const d=val==='l'?-1:1
  let target={fullL:-1.5,center:0,fullR:1.5}[val]
  if(target===undefined)target=Math.max(-1.5,Math.min(1.5,(aim??turn)+d*.25))
  if(drag)return
  aim=target
 }
 if(val==='go')submitted=false
 if(val==='go'&&!controls.has(key))history.push([{...pose},turn,gear,frames.length])
 controls.set(key,val);$(val).classList.add('held');dirty=true
}
function up(k){let v=controls.get(k);controls.delete(k);if(v)$(v).classList.remove('held')}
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
 wheel.setPointerCapture(e.pointerId)
 const b=wheel.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2
 const x=e.clientX-cx,y=e.clientY-cy
 aim=null;dirty=true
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
 drag=null
 steer(abs(turn)<.005?0:turn)
}
$('map').onclick=e=>{
 if(stopped||speed||!scaleInfo)return
 const {X,Z,w,h,scale}=scaleInfo,b=$('map').getBoundingClientRect()
 const x=X+((e.clientX-b.left)/b.width-.5)*w/scale,z=Z+((e.clientY-b.top)/b.height-.5)*h/scale
 if(custom){
  const bay=items.find(o=>{const p=local({x,z},o);return o.kind==='bay'&&abs(p.x)<o.w/2&&abs(p.z)<o.h/2})
  if(!bay)return
  const pt=world(bay,bay.side||0,bay.shift||0)
  if(blocks.some(o=>overlaps(o,{...pt,w:1.8,h:4.4,t:bay.t})))return
  for(const o of items)if(o.kind==='bay')o.target=o===bay
  for(const o of custom)if(o.kind==='bay')o.target=o.x===bay.x&&o.z===bay.z
  goal=goalFor(items);route=null;expected=null;layout(items);invalidateAI();lastView='';dirty=true;return
 }
 if(par&&abs(x-3.25*s)<1.6&&z>=2&&z<=9)choose(3.25*s,Math.max(4.55,Math.min(6.45,z)))
 else if(!par&&z>=2&&z<=7.1){const slot=slots.find(a=>abs(a-x)<=1.55);if(slot!==undefined)choose(slot,4.55)}
}
$('reverse').onclick=()=>{release();gear=1;dirty=true}
$('forward').onclick=()=>{release();gear=-1;dirty=true}
$('side').onclick=()=>{s=-s;start()}
function changeLevel(value){
 level=value;teach=value==='full';expected=null;route=null;dirty=true;invalidateAI()
 $('guide').firstChild.textContent=level==='risk'?'风险提醒 ':level==='none'?'独立练习 ':'实时提示 ';$('level').value=level;$('guide').classList.toggle('on',teach)
}
$('guide').onclick=()=>changeLevel(teach?'none':'full')
$('bay').onclick=()=>scenario(false)
$('parallel').onclick=()=>scenario(true)
$('reset').onclick=start
$('zoom').onclick=()=>{$('mapbox').classList.toggle('large');dirty=true}
$('help').onclick=()=>{release();document.querySelector('dialog').showModal()}
$('ok').onclick=()=>document.querySelector('dialog').close()
onkeydown=e=>{
 if(document.querySelector('dialog[open]'))return
 let k=e.code,v={ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'center',ArrowDown:'go',ArrowUp:'go'}[k]
 if(v){e.preventDefault();if(!e.repeat)press(k,v,k==='ArrowDown'?1:k==='ArrowUp'?-1:0)}
}
onkeyup=e=>up(e.code);onblur=release;onresize=()=>dirty=true
let last=0
function loop(now){
 const dt=Math.min(.08,(now-last)/1000);last=now
 if(!document.querySelector('dialog[open]')){
  update(dt)
  const f=frames.at(-1)
  if(speed||turn!==f.turn||gear!==f.gear||stopped!==f.stopped||pose.x!==f.pose.x||pose.z!==f.pose.z){
   clock+=dt
   if(clock-f.time>=.08||!speed)frames.push(snapshot())
  }
 }
 if(dirty){
 let view=[pose.x,pose.z,pose.t,par,s,turn,rear,innerWidth,innerHeight].join()
 if(view!==lastView){render(pose,turn,rear,guides,mirrorPitch);lastView=view}
 mapDraw();info();dirty=false
 }
 requestAnimationFrame(loop)
}

$('camera').onclick=()=>{
 rear=!rear;document.body.classList.toggle('back',rear)
 $('camera').textContent=rear?'左右镜':'倒车影像';dirty=true
}
$('undo').onclick=()=>{if(history.length)undo()}
const settings=$('settings')
let apiKey='',enabled=false,version=0,latest='',spoken='',lastCall=-Infinity,calls=0,awaiting=false
function invalidateAI(){
 version++;latest=spoken='';$('comment').textContent=''
}
let waiting=false,request=null
function aiStatus(){
 $('ai').classList.toggle('on',enabled)
 $('ai').textContent=enabled?(teach&&goal?'AI 开':'AI 暂停'):'AI 讲解'
 $('notice').textContent=(enabled?'已开启 · 本轮 '+calls+'/20':'已关闭')+' · '+(apiKey?'密钥已配置':'未配置密钥')
 $('clearKey').disabled=!apiKey
 $('disable').hidden=!enabled
 $('enable').hidden=enabled
 $('saveKey').textContent=apiKey?'更换密钥':'保存密钥'
}
function stopAI(){
 enabled=false;request?.abort();invalidateAI();aiStatus();dirty=true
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
 if(!teach)changeLevel('full')
 enabled=true;calls=0;lastCall=-Infinity;invalidateAI();aiStatus()
 settings.close();dirty=true
}
function explain(msg,tip){
 if(!enabled||!teach||!goal||document.querySelector('dialog[open]'))return
 const sig=[mode,s,par,gear,route?.[0]?.wheel,route?.[0]?.dir,msg.replace(/[0-9.]+/g,'')].join()
 if(latest!==sig){latest=sig;version++;$('comment').textContent=''}
 if(spoken===sig||stopped||awaiting||drag||aim!==null)return
 if(calls>=20){$('comment').textContent='本轮 AI 次数已用完，继续本地提示';enabled=false;aiStatus();return}
 if(performance.now()-lastCall<6000){
  if(!waiting){waiting=true;setTimeout(()=>{waiting=false;dirty=true},6100-performance.now()+lastCall)}
  return
 }
 const id=version
 const data={scene:custom?"自定义场地":scenes[+par][mode],side:dir(s),gear:gear>0?'倒':'前',turn,pose,goal,msg,tip}
 lastCall=performance.now();calls++;awaiting=true;spoken=sig
 const controller=request=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),14000)
 fetch('https://api.deepseek.com/chat/completions',{
  method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+apiKey},
  signal:controller.signal,
  body:JSON.stringify({model:'deepseek-flash',thinking:{type:'disabled'},max_tokens:100,messages:[
   {role:'system',content:'你是网页停车模拟教练。用一句不超过28个汉字的口语解释当前提示的原因或看镜要点。以msg和tip为准，不给新指令或数字，不推测障碍物，不复述提示。只输出解释。'},
   {role:'user',content:JSON.stringify(data)}]})
 }).then(async r=>{
  if(!r.ok)throw Error(String(r.status))
  const text=(await r.json()).choices[0].message.content.trim()
  if(!text)throw Error()
  if(enabled&&id===version)$('comment').textContent='AI · '+text.slice(0,45)
 }).catch(e=>{
  if(!enabled||id!==version)return
  stopAI()
  $('comment').textContent=({'401':'密钥无效，请更换','402':'AI 余额不足','429':'请求频繁，请稍后开启'})[e.message]||'AI 暂不可用，继续本地提示'
 }).finally(()=>{clearTimeout(timeout);request=null;awaiting=false;dirty=true})
}
const openEditor=editor(data=>{drill=null;custom=data;start()})
$('edit').onclick=()=>{
 release();speed=0;dirty=true
 openEditor(items.map(o=>o.kind==='ego'?center(pose):o))
}

const report=$('report'),slider=$('timeline')
function review(){
 const f=frames[+slider.value],a=$('trace'),c=a.getContext('2d')
 const w=a.width=a.clientWidth*2,h=a.height=a.clientHeight*2
 const scale=Math.min(w/30,h/26)
 c.translate(w/2,h/2);c.scale(scale,scale);c.translate(0,-4)
 c.strokeStyle='#aa8c51';c.lineWidth=.08;c.strokeRect(-14,-8,28,24)
 for(const o of items)if(o.kind!=='ego')drawObject(c,o,scale)
 for(const [line,col] of [[previous,'#e68878'],[frames,'#86aabc'],[frames.slice(0,+slider.value+1),'#ffd059']]){
  c.beginPath();for(const k of line)c.lineTo(k.pose.x,k.pose.z)
  c.lineWidth=.14;c.strokeStyle=col;c.stroke()
 }
 drawObject(c,center(f.pose),scale)
 $('moment').textContent=f.time.toFixed(1)+' 秒 · '+(f.gear===1?'倒挡':'前进')+' · '+(f.turn?dir(f.turn)+'打 '+fmt(f.turn)+' 圈':'已回正')+(f.stopped?' · '+f.stopped:'')
}
$('finish').onclick=()=>{
 release();speed=0;dirty=true
 frames.push(snapshot())
 const me=center(pose),box=goal?.box
 let result=stopped||'自由驾驶',detail=''
 if(box){
  const gaps=edges(me,box),angle=abs(offset(pose,goal).t)*180/pi
  const wrong=items.some(o=>o.kind==='bay'&&!o.target&&Math.min(...edges(me,o))>=0)
  result=stopped||(wrong?'停错车位':Math.min(...gaps)<0?'车身未完全入位':angle>5?'已入位，调整朝向':'停车成功')
  const e=offset(pose,goal)
  detail='车位左、右、前、后余量（厘米） '+gaps.map(d=>Math.round(d*100)).join(' / ')+'。夹角 '+angle.toFixed(1)+'°。'+(abs(e.x)>.05?'距期望位置偏'+dir(e.x)+' '+Math.round(abs(e.x)*100)+' 厘米。':'')+(Math.min(...gaps)<0?'负数为越界。':'')+(abs(turn)>.03?'注意回正。':'')
 }
 if(drill?.task&&!stopped){result=abs(turn-drill.target)<.035?'方向正确':'再试一次';detail='目标为'+(drill.target?dir(drill.target)+'打 '+abs(drill.target)+' 圈':'回正')+'。'}
 if(!submitted){
  try{
   const log=JSON.parse(localStorage.getItem('parking.sessions')||'[]')
   log.unshift({result,time:Date.now(),level,scene:drill?drill.kind:custom?'自定义':scenes[+par][mode]})
   localStorage.setItem('parking.sessions',JSON.stringify(log.slice(0,100)));submitted=true
  }catch{}
 }
 $('grade').textContent=result
 $('detail').textContent=detail+' 拖动回放进度，选择重试位置。'+(previous.length?'红线为上次轨迹。':'')
 slider.max=slider.value=String(frames.length-1);slider.value=slider.max
 report.showModal();review()
}
slider.oninput=review
$('retry').onclick=()=>{report.close();start()}
$('resume').onclick=()=>report.close()
$('branch').onclick=()=>{
 stopReplay()
 let i=+slider.value
 while(i>0&&frames[i].stopped)i--
 const f=frames[i]
 submitted=false;previous=frames;frames=frames.slice(0,i+1);clock=f.time
 pose={...f.pose};turn=f.turn;gear=f.gear;speed=0;stopped='';history=[]
 expected=null;route=null;invalidateAI();report.close();dirty=true
}
function beginLesson(kind){
 $('lesson').close()
 const sign=Math.random()<.5?-1:1
 drill={kind,start:0}
 if(kind<2){
  const amount=[.5,1,1.5][Math.floor(Math.random()*3)]
  custom=sample(0).filter(o=>o.kind==='ego')
  custom[0].z=0
  drill.target=sign*amount
  drill.task='车尾向'+dir(sign)+' · 打 '+amount+' 圈'
  if(kind===1){
   drill.start=-sign*[.5,1,1.5][Math.floor(Math.random()*3)]
   if(Math.random()<.5){drill.target=0;drill.task='把车轮回正'}
   else drill.task='反打到'+dir(sign)+' '+amount+' 圈'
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
 button.textContent=visible?'隐藏':'显示俯视图'
 button.setAttribute('aria-expanded',String(visible))
 if(save){
  try{localStorage.setItem(overviewPreference,String(visible))}catch{}
 }
 dirty=true
}
$('overview').onchange=e=>setOverview(e.target.checked)
$('toggleMap').onclick=()=>setOverview($('map').hidden)
try{setOverview(localStorage.getItem(overviewPreference)!=='false',false)}catch{}
$('slow').onchange=e=>slow=e.target.checked
for(const [i,id] of ['leftPitch','rightPitch'].entries()){
 $(id).oninput=e=>{mirrorPitch[i]=Number(e.target.value)*pi/180;repaint()}
 const el=document.querySelectorAll('.mirror')[i]
 el.onclick=()=>{el.classList.toggle('enlarged');repaint()}
}
let replay=0,rate=1
function stopReplay(){clearInterval(replay);replay=0;$('playTrace').textContent='播放'}
report.onclose=stopReplay
$('playTrace').onclick=()=>{
 if(replay)return stopReplay()
 if(+slider.value===frames.length-1)slider.value=0
 $('playTrace').textContent='暂停'
 let time=frames[+slider.value].time
 replay=setInterval(()=>{
  time+=.04*rate
  while(+slider.value<frames.length-1&&frames[+slider.value+1].time<=time)slider.value=+slider.value+1
  review();if(+slider.value===frames.length-1)stopReplay()
 },40)
}
$('slower').onclick=()=>{rate=rate===1?.5:1;$('slower').textContent=rate+'×'}
slider.oninput=()=>{stopReplay();review()}
scenario(false);requestAnimationFrame(loop)
