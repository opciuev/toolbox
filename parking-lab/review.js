import {cornerFacts,cornerGuide,cornerStatus,routeFacts} from './coaching'
import {center,edges,world,local,goalFor,solid,names,doorClear} from './lot'
import {inside,offset,fitsBox} from './planner'
const abs=Math.abs,cm=v=>Math.round(v*100),gear=g=>g>0?'倒车':'前进'
import {amount,position as wheel,instruction} from './steering'
function clearance(car,object){
 let min=Infinity
 for(const [a,b] of [[car,object],[object,car]])for(const x of [-1,1])for(const z of [-1,1]){
  const p=local(world(a,x*a.w/2,z*a.h/2),b)
  min=Math.min(min,Math.hypot(Math.max(0,abs(p.x)-b.w/2),Math.max(0,abs(p.z)-b.h/2)))
 }
 return min
}
export function analyse(frames,items,goal,routeAt,task){
 const last=frames.at(-1),events=[],counts={},parts=[],me=center(last.pose)
 let summary=task?'方向训练 · 仅记录操作':'自由驾驶 · 仅记录操作',score=null,travel=0
 for(let i=1;i<frames.length;i++)travel+=Math.hypot(frames[i].pose.x-frames[i-1].pose.x,frames[i].pose.z-frames[i-1].pose.z)
 if(goal&&!task){
  const e=offset(last.pose,goal),angle=abs(e.t)*180/Math.PI
  const within=fitsBox(me,goal.box)
  const marks=[['无碰撞',last.stopped?0:25,25],['入位',within?30:0,30],['位置',Math.max(0,20-Math.round(30*abs(e.x)+16*abs(e.z))),20],['朝向',Math.max(0,15-Math.round(angle*1.5)),15],['回正',Math.max(0,10-Math.round(10*abs(last.turn))),10]]
  if(goal.doorBlocks){
   const clear=doorClear(me,goal.doorBlocks)
   marks[2]=['开门',clear?20:0,20]
   marks[3]=['停放位置',inside(last.pose,goal)?15:0,15]
  }
  score=travel<.02&&!within?0:marks.reduce((v,m)=>v+m[1],0)
  summary=travel<.02&&!within?'未行驶 · 0 分':marks.map(([k,v,m])=>k+' '+v+'/'+m).join('　')
  const bed=items.find(o=>o.kind==='bed')
  if(bed){
   let best=Infinity,at=0
   frames.forEach((f,i)=>{const gap=clearance(center(f.pose),bed);if(gap<best){best=gap;at=i}})
   parts.push('距花坛最近约 '+cm(best)+' 厘米（'+frames[at].time.toFixed(1)+' 秒）')
  }
  for(const o of items.filter(o=>o.kind==='curb'||(goal.par&&o.kind==='car'&&abs(o.x-goal.x)<1.5))){
   parts.push((o.kind==='curb'?'路沿':o.z<goal.z?'前车':'后车')+'间距 '+cm(clearance(me,o))+' 厘米')
  }
 }
 let cacheKey='',path
 for(const [index,f] of frames.entries()){
  const kind=f.kind
  if(!kind)continue
  counts[kind]=(counts[kind]||0)+1
  let actual=kind,tip='自由驾驶，未指定目标。'
  if(kind==='起步')actual=gear(f.gear)+'起步 · '+wheel(f.turn)
  if(kind==='换挡')actual='换挡至'+gear(f.to)
  if(kind==='转向')actual=instruction(f.turn,f.to)+(f.to?' · '+wheel(f.to):'')
  if(kind==='刹停')actual=f.stopped+'，自动刹停'
  if(task)tip=task.task
  else if(goal){
   const key=JSON.stringify(f.pose)
   if(key!==cacheKey){path=inside(f.pose,goal)?[]:routeAt(f.pose,650);cacheKey=key}
   const step=path?.[0]
   if(!path)tip='未找到可靠路线。先停下看间距，尝试从上一步重练。'
   else if(!step)tip='已到目标，停车并回正。'
   else{
    const delta=step.wheel-f.turn
    const steer=abs(delta)<.035?'保持方向':instruction(f.turn,step.wheel)
    tip=(step.dir!==f.gear?'停稳换挡，':'')+steer+'，'+gear(step.dir)+'约 '+step.len.toFixed(2)+' 米。'
    if(kind==='转向'&&abs(f.to-step.wheel)>.06)tip+='这次转向与参考相差 '+amount(f.to-step.wheel)+'。'
    if(kind==='起步'&&(step.dir!==f.gear||abs(delta)>.06))tip+='先调整再起步。'
   }
  }
  if(f.stopped)tip='退回刹停前，先缩短上一段行程，检查车角。'
  const next=path?.[0]
  events.push({index,time:+f.time.toFixed(2),actual,tip,kind,step:next,nextWheel:path?.[1]?.dir===next?.dir?path?.[1]?.wheel:undefined})
 }
 return {score,summary,counts,events,extra:parts.join(' · '),distance:travel.toFixed(2)}
}
// Derive measurements from the saved trace, including runs recorded before this feature.
export function evidence({items,events,frames}){
 const goal=goalFor(items)
 if(!goal)return []
 const blocks=items.filter(solid)
 function location(p){
  const e=offset(p,goal)
  return [cm(e.x),cm(e.z),Math.round(e.t*1800/Math.PI)/10]
 }
 let anchor=null
 return events.map((e,i)=>{
  const f=frames[e.index],end=events[i+1]?.index??frames.length-1
  let timing='',distance=0,near
  if(e.kind==='换挡'||f.stopped)anchor=null
  if(e.kind==='起步'&&!anchor&&e.step?.dir===f.gear&&abs(e.step.wheel-f.turn)<.035&&e.nextWheel!=null){
   anchor={number:i+1,step:e.step,next:e.nextWheel,travel:0}
  }
  if(e.kind==='转向'){
   timing='时机依据不足'
   if(anchor){
    const {number,step,next,travel}=anchor
    if(abs(next-step.wheel)>.06&&(f.to-f.turn)*(next-step.wheel)>0&&abs(f.to-next)<.06){
     const diff=cm(travel-step.len)
     const verdict=abs(diff)<=10?'接近参考点':(diff<0?'早':'晚')+abs(diff)+'厘米'
     timing='对照第'+number+'步起步时的路线，'+verdict+'（参考行驶'+cm(step.len)+'厘米，实际'+cm(travel)+'厘米）'
    }
   }
   anchor=null
  }
  for(let j=e.index;j<=end;j++){
   const p=frames[j].pose
   if(j>e.index){
    const prev=frames[j-1].pose
    distance+=Math.hypot(p.x-prev.x,p.z-prev.z)
   }
   if(anchor&&(frames[j].gear!==anchor.step.dir||abs(frames[j].turn-anchor.step.wheel)>=.035))anchor=null
   const obstacle=measure(p,blocks)[0]
   if(obstacle&&(!near||obstacle.gap<near.gap))near=obstacle
  }
  if(anchor)anchor.travel+=distance
  const gap=near?near.direction+names[near.kind]+'约'+cm(near.gap)+'厘米':''
  const margins=edges(center(f.pose),goal.box).map(cm)
  return {margins,start:location(f.pose),finish:location(frames[end].pose),distance:cm(distance),gap,timing,
   gear:gear(e.kind==='换挡'?f.to:f.gear),turn:f.turn,to:e.kind==='转向'?f.to:f.turn}
 })
}
export function describeStep(d){
 if(!d)return ''
 const [x,z,t]=d.start
 const pos=[x?(x>0?'偏右':'偏左')+abs(x)+'厘米':'横向居中',z?(z>0?'偏后':'偏前')+abs(z)+'厘米':'前后居中',t?'车头偏'+(t>0?'左':'右')+abs(t)+'°':'车头对齐']
 return '相对目标，'+pos.join('，')+'。'+(d.distance?'本段行驶'+d.distance+'厘米。':'')+(d.gap?'最近距'+d.gap+'。':'')+(d.timing?d.timing+'。':'')
}
// Only local frame indices determine where playback and practice resume.
export function parseSummary(text,count){
 let data
 try{data=JSON.parse(text)}catch{}
 const validText=(v,n)=>typeof v==='string'&&v.trim()&&v.length<=n
 const step=n=>Number.isInteger(n)&&n>=1&&n<=count
 if(!data||!Number.isInteger(data.score)||data.score<0||data.score>100||
    !validText(data.next,160)||!Array.isArray(data.points)||data.points.length>3||
    !data.points.every(p=>p&&step(p.start)&&step(p.end)&&p.start<=p.end&&
      validText(p.issue,40)&&[p.look,p.action,p.until].every(v=>validText(v,80)))||
    new Set(data.points.map(p=>p.start)).size!==data.points.length)
  throw Error('AI 点评格式或步号有误，请重试')
 for(const p of data.points)p.fix=[p.look,p.action,p.until].join(' · ')
 return data
}
export function legacyPoints(text,count){
 const points=[]
 for(const m of text.matchAll(/(?:步骤\s*|第\s*)(\d+)(?:\s*步?\s*[-~～至—–]\s*(?:第\s*)?(\d+))?\s*步?[：:，、\s]*([^\n]*)/g)){
  const start=+m[1],end=+(m[2]||m[1])
  if(start<1||end>count||end<start||points.some(p=>p.start===start))continue
  const [issue,fix]=m[3].split(/(?:改法|建议)[：:]/)
  points.push({start,end,issue:issue.split(/[。，]/)[0].slice(0,28)||'回看操作',fix:fix?.slice(0,70)||''})
 }
 return points
}
export async function askCoach(key,r,signal,details=evidence(r),batch){
 const data={场景:r.name,结果:r.result,测量:r.detail,分项:r.summary,行驶米:r.distance,次数:r.counts,字段:'步号、秒、动作、参考、执行挡位、方向盘开始圈数、目标圈数（右正）、起点、至下一步或结束时的位置、本段行程厘米、本段采样最近障碍、转向时机、开始时车身距车位左/右/前/后边线的有符号余量厘米（负数表示超出该边，进场途中正常）。位置为[车身中心偏右厘米,偏后厘米,车头偏左度]，以目标停车姿态为准，负数反向。',操作:r.events.map((e,i)=>{
  const d=details[i],row=[i+1,e.time,e.actual,e.tip]
  return d?[...row,d.gear,d.turn,d.to,d.start,d.finish,d.distance,d.gap,d.timing,d.margins]:row
 })}
 if(batch){
  data.仅点评步号=data.操作.slice(batch.from,batch.end).map(row=>row[0])
  data.操作=data.操作.slice(Math.max(0,batch.from-4),batch.end+4)
 }
 if(r.items.some(o=>o.driverDoor))data.停车目标='允许斜停。车身不越界、左前门能开到45度且方向盘回正即达标，不能因未平行或偏离参考角度扣分。'
 const g=cornerGuide(r.items,r.lessonId,r.name)
 data.本车示范路线=routeFacts(r.items,r.frames[0]?.pose,r.reference)
 if(g){
  data.直角弯点位=cornerFacts(g)
  data.各步与示范对照=data.操作.map(([number])=>[number,cornerStatus(g,r.frames[r.events[number-1].index].pose)])
 }
 const content=JSON.stringify(data)
 if(content.length>50000)throw Error('记录过长，已保留完整的本地逐步复盘。')
 const response=await fetch('https://api.deepseek.com/chat/completions',{
  method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal,
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
  body:JSON.stringify({model:'deepseek-flash',thinking:{type:'disabled'},response_format:{type:'json_object'},max_tokens:batch?3000:1400,messages:[
   {role:'system',content:(batch?
    '你是坐在副驾的老司机，直接跟新手说话。对字段“仅点评步号”指定的每一步分别给出判断、依据和下一次具体改法，合理操作也说清应保持什么。结合前后操作说明停车或换挡是否必要，不能仅凭次数扣分。每步用短句说清看哪儿、怎么动、到哪儿停，最多55字。严格返回 JSON 对象，键为十进制步号，值为中文点评字符串，不合并或遗漏，不输出其他内容。':
    '你是坐在副驾的老司机，直接跟新手说话。仅返回 JSON，结构示例 {"score":82,"points":[{"start":5,"end":8,"issue":"打早了","look":"看右侧墙角","action":"先摆直车身","until":"停下确认右后轮的空隙"}],"next":"下次先练摆正再倒入"}。不要照抄示例。score 为0到100整数，未入位最高59，碰撞最高39。points 最多3段，首段是有依据的最关键失误，区分起因和后续补救。start 是应重练的动作开始步号，end 是最后一步，均取实际整数步号，单步两者相同，没有依据则空数组。issue 最多12字说清问题，look 只说看哪边、什么物体、与身体哪里对齐，action 只说此时挡位和方向盘怎么打，until 只说何时停车、回正或换向。每项一句，最多30字。不要说“此时应”“避免过早”“调整时机”，直接说动作。next 用20字内说下次只练什么。')+
    '用日常口语，不写术语或长段推理，不重复步号。给出能照做的参照，优先使用直角弯点位和本车示范路线。示范段号不是操作步号，先核对车位、车头朝向、档位和前后动作。参考距离是沿车身方向量的。已经偏离就先停下重新观察，不能强行套用示范，不承诺一把进。不得把“车头指向车位”当作回正依据。没有可靠点位就直接说看哪两处间距。只在时机字段明确早晚时才说相对参考点早晚，不推断必然因果。依据不足就说明，原地转向结合后续行驶分析。路线仅供参考，允许多种合理走法，不编造距离或观察动作，不把模拟参数当作实车标准。打到头说左打死或右打死，回正直接说回正，其他转动量用数字圈数。'},
   {role:'user',content}]})
 })
 if(!response.ok)throw Error(({'401':'密钥无效','402':'余额不足','429':'请求频繁'})[response.status]||'服务暂不可用')
 const text=(await response.json()).choices?.[0]?.message?.content?.trim()
 if(!text)throw Error('未返回有效讲解')
 if(!batch)return parseSummary(text,r.events.length)
 let notes
 try{notes=JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/gi,''))}catch{}
 if(!notes||Array.isArray(notes)||Object.keys(notes).length!==data.仅点评步号.length||
    data.仅点评步号.some(i=>typeof notes[i]!=='string'||!notes[i].trim()))throw Error('AI 返回的步骤不完整，请继续点评')
 return data.仅点评步号.map(i=>notes[i].trim())
}

// Nearest body-to-object gap in the horizontal collision model.
export function measure(p,blocks){
 const me=center(p),distances=[]
 for(const o of blocks){
  // The midpoint of a long wall can be behind the car while the wall is alongside.
  let q=local(o,me)
  if(['wall','curb','bed'].includes(o.kind)){
   const at=local(me,o),clamp=(x,size)=>Math.max(-size/2,Math.min(size/2,x))
   q=local(world(o,clamp(at.x,o.w),clamp(at.z,o.h)),me)
  }
  const circular=['round','post'].includes(o.kind)
  const gap=circular?Math.max(0,Math.hypot(Math.max(0,abs(q.x)-.9),Math.max(0,abs(q.z)-2.2))-o.w/2):clearance(me,o)
  const direction=abs(q.x)<.9?(q.z<0?'前':'后'):abs(q.z)<2.2?(q.x<0?'左':'右'):(q.x<0?'左':'右')+(q.z<0?'前':'后')
  distances.push({kind:o.kind,direction,gap})
 }
 return distances.sort((a,b)=>a.gap-b.gap)
}
