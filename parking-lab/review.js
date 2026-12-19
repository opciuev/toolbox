import {center,edges,world,local} from './lot'
import {inside,offset} from './planner'
const abs=Math.abs,cm=v=>Math.round(v*100),gear=g=>g>0?'倒车':'前进'
const wheel=w=>abs(w)<.02?'回正':(w>0?'右打':'左打')+Number(abs(w).toFixed(2))+' 圈'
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
  const within=Math.min(...edges(me,goal.box))>=0
  const marks=[['无碰撞',last.stopped?0:25,25],['入位',within?30:0,30],['位置',Math.max(0,20-Math.round(30*abs(e.x)+16*abs(e.z))),20],['朝向',Math.max(0,15-Math.round(angle*1.5)),15],['回正',Math.max(0,10-Math.round(10*abs(last.turn))),10]]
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
  if(kind==='转向')actual=wheel(f.turn)+' → '+wheel(f.to)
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
    const steer=abs(delta)<.035?'保持方向':(delta>0?'向右转 ':'向左转 ')+Number(abs(delta).toFixed(2))+' 圈至'+wheel(step.wheel)
    tip=(step.dir!==f.gear?'停稳换挡，':'')+steer+'，'+gear(step.dir)+'约 '+step.len.toFixed(2)+' 米。'
    if(kind==='转向'&&abs(f.to-step.wheel)>.06)tip+='这次转向与参考相差 '+abs(f.to-step.wheel).toFixed(2)+' 圈。'
    if(kind==='起步'&&(step.dir!==f.gear||abs(delta)>.06))tip+='先调整再起步。'
   }
  }
  if(f.stopped)tip='退回刹停前，先缩短上一段行程，检查车角。'
  const next=path?.[0]
  events.push({index,time:+f.time.toFixed(2),actual,tip,kind,step:next})
 }
 return {score,summary,counts,events,extra:parts.join(' · '),distance:travel.toFixed(2)}
}
export async function askCoach(key,r,signal){
 const data={场景:r.name,结果:r.result,测量:r.detail,分项:r.summary,行驶米:r.distance,次数:r.counts,操作:r.events.map((e,i)=>[i+1,e.time,e.actual,e.tip])}
 const content=JSON.stringify(data)
 if(content.length>50000)throw Error('记录过长，已保留完整的本地逐步复盘。')
 const response=await fetch('https://api.deepseek.com/chat/completions',{
  method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal,
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
  body:JSON.stringify({model:'deepseek-flash',thinking:{type:'disabled'},max_tokens:900,messages:[
   {role:'system',content:'你是中文模拟驾驶教练。根据结果、测量和操作独立打分，第一行写 AI 评分 xx/100 和扣分依据。按安全、入位、调整时机评价，未入位最高59，碰撞最高39。随后按步骤编号指出最多三个关键操作的实际动作、原因和具体改法，最后给一条下轮练习建议。路线仅供参考，允许多种合理走法，不编造距离或观察动作，不把模拟参数当作实车标准。纯文本，限350字。'},
   {role:'user',content}]})
 })
 if(!response.ok)throw Error(({'401':'密钥无效','402':'余额不足','429':'请求频繁'})[response.status]||'服务暂不可用')
 const text=(await response.json()).choices?.[0]?.message?.content?.trim()
 if(!text)throw Error('未返回有效讲解')
 return text
}

// Nearest body-to-object gap in the horizontal collision model.
export function measure(p,blocks){
 const me=center(p),distances=[]
 for(const o of blocks){
  const q=local(o,me)
  const circular=['round','post'].includes(o.kind)
  const gap=circular?Math.max(0,Math.hypot(Math.max(0,abs(q.x)-.9),Math.max(0,abs(q.z)-2.2))-o.w/2):clearance(me,o)
  const direction=abs(q.x)<.9?(q.z<0?'前':'后'):abs(q.z)<2.2?(q.x<0?'左':'右'):(q.x<0?'左':'右')+(q.z<0?'前':'后')
  distances.push({kind:o.kind,direction,gap})
 }
 return distances.sort((a,b)=>a.gap-b.gap)
}
