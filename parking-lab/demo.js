import {sideText,tailLessons,tailSteps,course} from './courses'
import {advance} from './planner'
import {instruction} from './steering'
const cues={
 43:['沿车道走，右镜找两车间的缺口。','左打死只摆一点，车头离墙还要有余量。','右打死倒，让车尾对着空位，盯左后角。','左打死往前拉一点，别让车头顶墙。','右打死再倒，检查两边车角。','向左前方拉正，两侧车身平行就停。','回正直倒，注意后墙。'],
 44:['先直出，前面是墙，别急着一把转完。','左打死短倒，盯左后角。','右打死前进，注意左前角外摆。','左打死倒一点，给车头留空间。','向右前方驶出，右后轮别切到邻车。','向左倒一点，车身与通道平行就停。','回正驶离，检查车尾。'],
 45:['直退，先看前车后角。','右打死倒入，盯左前角和外墙。','左打死倒，右后角别压上路沿。','右打死往前挪，注意前车。','左打死再倒，车尾靠近路沿就停。','右打死往前挪，检查右前角。','左打死慢退，车身与路沿平行就停。','回正往前挪，平衡前后间距。'],
 46:['先直退一点，留意后车。','左打死前进，检查右前角。','右打死少退，注意后车和路沿。','再向左前挪，让车头离开车位。','向右短倒，盯住右后角。','向左开，确认右前角能绕开前车。','向右收正，注意左前角和对墙。','回正直行，检查右侧车身。'],
 47:['看右侧墙头和左边柱子，先找库口。','往左摆头，给车尾留出入库角度。','向右倒，看右墙，同时防左后角蹭柱。','向左前方拉直，注意对墙。','回正倒入。右侧靠墙，左边给驾驶员留空间。'],
 48:['直行到车尾接近库口，盯住对墙。','向左倒，检查左后角和柱子。','往右开，注意右后轮和墙头。','往左后方挪正，留意车尾。','回正直行，确认车尾已离开墙角。'],
 10:['右侧墙角挡住后轮路线，先向前留足转弯空间。','同时检查右后轮与左前角，转早切墙，转晚顶住前方。','车身沿新通道摆直后回正。'],
 11:['靠右接近掉头位置，检查右后角。','向左转到对墙附近，车头留余量。','停稳再向右倒，盯住车尾。','小幅向左前进，别顶住前墙。','再向右倒，留意车尾和前角。','向左转回通道方向，注意右后角。','回正驶离。'],
 22:['先偏左，给右边的车留空间。','向右收正，别让左前角扫墙。','直行到车尾让开第一辆车。','找右边空隙，盯住右前角。','反打摆直，确认左侧绕过第二辆车。','两边看齐后直行。'],
 39:['前面有车，先确认后方和右侧凹位。','车尾往右进，左前角会向墙摆。','反打摆平，确认车头也退出主路。','看后墙，别让车尾顶到尽头。'],
 40:['沿院门前通道行驶，留意对墙。','小幅向左摆头，车尾对准门口。','向右倒，盯近侧门柱和外摆的车头。','向左前方拉一点，别顶住对墙。','再向右倒，比较两侧门柱。','向左前方修正，让车身平行门框。','回正直退，确认两边都能过。'],
 41:['看前车后角，判断何时开始切入。','向右倒，左前角会靠近对墙。','向左反打，兼顾右前角和后车。','向右前挪，注意前车。','向左倒，把车身摆平，留意后车。','回正向前，平衡前后间距。'],
 42:['观察后方两辆车，先直退。','向左倒，车头向右扫，检查墙面。','向右反打，别让车尾贴到右侧旁车。','回正直退，等车头也让开旁车。','车尾向右挪，检查左前角。','向左收正，车尾接近出口。'],
 14:['看两根柱子之间的入口，留出摆头空间。','车头向左摆，确认外侧空间，停稳再换倒挡。','右后角绕过近柱时，也要检查左侧柱角。','车身平行后回正，看后墙，别只盯一边。'],
 23:['对比两辆邻车，驾驶侧需要多留空。','摆头后停稳，确认车尾指向车位。','观察右镜，别为左侧开门挤掉右侧间距。','车身平行时直退，核对两边实际间距。'],
 25:['邻车前端不齐，先看两车之间的空隙。','看两辆车的侧面判断方向，同时检查左前角。','与邻车平行后回正，检查后墙。'],
 33:['找右侧空位，看通道左边有没有摆头空间。','向左摆出角度，让车尾朝向空位，停稳。','换倒挡，右镜看近侧车角，左前角会向外摆。','两边车身趋于平行，回正并观察后墙。'],
 34:['向后看清通道，左镜找邻车，兼顾尽头墙面。','车尾向左绕开邻车，检查右前角外摆和墙面。','对正后直退，兼顾身侧和后方两面墙。'],
 35:['先看对面墙，判断车头还能摆多少。','小角度摆头，给墙面留余量，停稳。','倒到库口就停，左后角接近邻车，别硬挤。','向左前方调整，盯住前墙，车身摆正就停。','停稳换倒挡，回正后看两侧间隙。'],
 36:['先看后车和路沿。直退给前车留空间，停稳。','确认通道无人无车，注意右前角和前车后角。','车头让开前车后，检查右侧车身。','看右后轮能否绕开前车，回到通道。','沿通道摆直，回正。'],
 37:['倒出时看两侧车角，同时确认后方通道。','车尾向右，左前角向外扫。接近横车前停稳。','重新观察通道，换前进挡，回正驶离。'],
 38:['左后角贴柱，别继续直倒。向左前方拉正，观察两侧车角。','检查左镜，确认柱子旁有余量，再回正倒入。']
}
export function demonstration(initial,path,id,side){
 let tips=cues[id]
 if(tailLessons.includes(id)){
  // A demonstration requested mid-drive may have a different recovery route.
  const ref=course(id,false,side).path
  if(ref.length===path.length&&ref.every((n,i)=>n.dir===path[i].dir&&n.wheel===path[i].wheel&&Math.abs(n.len-path[i].len)<.01))tips=tailSteps(id,path)
 }
 let pose=initial,turn=0,total=0
 const segments=[]
 for(const n of [...path,{wheel:0,len:0,dir:path.at(-1).dir}]){
  const steeringTime=Math.abs(n.wheel-turn)/1.6,travelTime=n.len/1.1
  const duration=.9+steeringTime+travelTime+1
  segments.push({...n,pose,turn,start:total,steeringTime,travelTime,duration})
  total+=duration
  pose=advance(pose,n.len*n.dir,n.wheel);turn=n.wheel
 }
 function sample(seconds){
  const index=Math.max(0,segments.findLastIndex(n=>n.start<=seconds))
  const n=segments[index],dt=seconds-n.start-.9
  const fraction=Math.max(0,Math.min(1,dt/(n.steeringTime||.01)))
  const u=Math.max(0,Math.min(1,(dt-n.steeringTime)/(n.travelTime||.01)))
  const v=u*u*(3-2*u)
  const p=advance(n.pose,v*n.len*n.dir,n.wheel)
  const done=index===segments.length-1,driving=u>0&&u<1
  const op=n.dir>0?'倒车':'前进'
  let tip=n.wheel?(n.dir>0?'看车尾切入，留意另一侧车头外摆。':'看内侧后轮，给外侧车头留空间。'):'观察两边间距，慢慢接近目标。'
  if(id<5){
   const near=side>0?'右':'左',far=side>0?'左':'右'
   tip=['先直倒，留出切入空间。',near+'侧车尾切入，同时看'+far+'前角别碰'+(id===0?'花坛。':'障碍。'),'斜着直退，看车尾离路沿还有多远。','反打让车头进位，看'+near+'前角能否绕开前车。','回正向前挪，留出后车间距。'][index]||tip
  }
  if(id===6||id===12){
   const near=side>0?'右':'左',far=side>0?'左':'右'
   tip=id===6?['先沿通道直退，看'+near+'镜里库口和车尾的相对位置。','看'+near+'镜确认车尾切入，兼顾'+far+'前角外摆。','车身与斜线平行，回正直倒，留意后方路沿。'][index]
    :['先沿通道直行，观察'+near+'侧库口，过早转弯容易蹭邻车。','看'+near+'后轮与邻车的间距，留意'+far+'前角。','车身与斜线平行，回正直行，留意前方路沿。'][index]
  }
  if(id===28||id===29)tip=['先向宽的一侧挪。观察窄侧车尾，避免外摆碰车。','反打，让车头与车尾重新对齐。','两侧间距接近了，回正直倒。'][index]||tip
  if(id===31)tip=['向右前方挪，注意右前角和前车。','反打摆平，前方空间变小，停稳再换挡。','向右后方挪，左前角会向外摆。','反打收正，别让车尾贴近后车。'][index]||tip
  if(id===13||id===16)tip=['直行到弯道入口。','保持弯道角度，观察内墙与外侧车头。','出口处回正，对准终点框。'][index]||tip
  if([17,18,32].includes(id))tip=index===0?'两端距离逐渐接近，准备回正。':'车身平行了，保持直线。'
  if([10,15,20,30].includes(id)&&n.wheel)tip='前轮绕过后，后轮还会向内切。看内后轮与外前角，留意两边间距。'
  if(id===19)tip='看黄、白两个把手与车位线的相对位置，远处的线会因透视收窄。'
  if(id===26)tip='前车后杠会逐渐被遮住。停下后核对间距，别把遮挡位置当作固定距离。'
  if(id===27)tip='右镜看立柱，后方看墙。停车后用测距核对最近障碍。'
  if(id===30||id===9||id===15)tip=['先直行，让后轮离开车位。','看右后轮与内侧间隙，留意左前角。','车身顺直后回正。'][index]||tip
  if(tips?.[index])tip=sideText(tips[index],id,side)
  if(done)tip='看左右间距和车身方向，停稳，方向盘回正。'
  const delta=n.wheel-n.turn
  const command=instruction(n.turn,n.wheel)
  return {index,pose:p,turn:n.turn+fraction*delta,gear:n.dir,speed:driving?6*u*(1-u)*1.1:0,
   title:dt<n.steeringTime?command:done?'停车回正':u>=1?'停车观察':op+' · 剩 '+((1-v)*n.len).toFixed(2)+' 米',
   tip,remaining:segments.slice(index).filter(k=>k.len).map((k,i)=>({wheel:k.wheel,dir:k.dir,len:k.len*(i?1:1-v)})).filter(k=>k.len>.01)}
 }
 return {segments,total,sample,time:0,playing:true,rate:1}
}

// Sample the same motion and collision model used for driving.
export function forecast(from,dir,wheel,distance,collision){
 const steps=Math.ceil(distance/.04)
 for(let i=1;i<=steps;i++){
  const len=distance*i/steps,pose=advance(from,dir*len,wheel)
  const hit=collision(pose)
  if(hit||i===steps)return {pose,hit,len,dir,wheel}
 }
}

// Trace points fixed to the vehicle, in rear-axle coordinates.
export function cornerPaths(ctx,from,step,scale){
 if(!step?.wheel)return
 const sign=Math.sign(step.wheel)
 ctx.save()
 ctx.setLineDash([])
 for(const [x,z,color] of [[sign*.76,0,'#72f3cf'],[-sign*.9,-3.3,'#ff9586']]){
  ctx.beginPath()
  for(let i=0;i<=80;i++){
   const p=advance(from,step.len*step.dir*i/80,step.wheel)
   ctx.lineTo(p.x+x*Math.cos(p.t)+z*Math.sin(p.t),p.z-x*Math.sin(p.t)+z*Math.cos(p.t))
  }
  ctx.strokeStyle=color;ctx.lineWidth=Math.max(.08,2.5/scale);ctx.stroke()
 }
 ctx.restore()
}
