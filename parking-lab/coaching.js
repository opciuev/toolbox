import {world,local,center,axle,solid,impact,names} from './lot'
import {advance} from './planner'
import {instruction} from './steering'

// Offsets from the rear axle. The eye marker and cockpit use the same camera origin.
export const eye={x:-.28,z:-1.6}
const cm=m=>Math.round(m*100)
const side=x=>x>0?'右':'左'
const angle=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))
const endOf=(p,n)=>advance(p,n.dir*n.len,n.wheel)
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)

// Use the actual wall face from the recording, including the earlier wider layout.
export function cornerGuide(items,id,name=''){
 if(id!==10&&!name.includes('直角转弯')&&!name.includes('窄巷 · 直角弯'))return null
 const start=items.find(o=>o.kind==='ego'),goal=items.find(o=>o.target)
 if(!start||!goal)return null
 const walls=items.filter(o=>o.kind==='wall'&&o.h>o.w).sort((a,b)=>Math.abs(a.x)-Math.abs(b.x))
 if(walls.length!==2)return null
 const [inner,outer]=walls,sign=Math.sign(goal.x-start.x),hand=side(sign)
 const corner={x:inner.x-sign*inner.w/2,z:inner.z-inner.h/2}
 const p=axle(start),approach=p.z-goal.z-4
 if(approach<=0)return null
 const turn=advance(p,-approach,0),out=advance(turn,-2*Math.PI,1.5*sign)
 const blocks=items.filter(solid)
 for(let j=0;j<=160;j++){
  const q=j<40?advance(p,-j*approach/40,0):j<=120?advance(turn,-(j-40)*Math.PI/40,1.5*sign):advance(out,-(j-120)/8,0)
  if(impact(center(q),blocks))return null
 }
 const driver=world(turn,eye.x,eye.z),before=cm(driver.z-corner.z)
 const outerGap=cm(Math.abs(p.x-outer.x)-outer.w/2-.9)
 const look=before>0?hand+'侧墙角在你肩膀前约'+before+'厘米':before<0?'肩膀刚过'+hand+'侧墙角约'+(-before)+'厘米':'肩膀与'+hand+'侧墙角齐平'
 const action='停稳后'+hand+'打死，慢慢往前开'
 const until='车身跟出口两侧的墙平行时，停稳回正，再直走'
 const setup='车身摆直，'+side(-sign)+'侧车身离墙约'+outerGap+'厘米'
 return {turn,out,corner,sign,hand,look,action,until,setup}
}
export function cornerStatus(g,p){
 if(!g)return null
 const diff=angle(p.t,g.out.t),degrees=Math.round(diff*180/Math.PI)
 if(angle(p.t,0)<.012&&Math.abs(p.x-g.turn.x)<.05){
  const left=cm(p.z-g.turn.z)
  if(left>4)return '再直行约'+left+'厘米到示范打方向点'
  if(left>=-4)return '到打方向的位置了，停稳再向'+g.hand+'打死'
  return '已经过了示范打方向的位置，先停下看间距'
 }
 if(diff<.025)return '车身已和出口平行，检查方向盘是否回正'
 const ideal=advance(g.turn,-4*p.t*g.sign,g.sign*1.5)
 if(p.t*g.sign>0&&p.t*g.sign<Math.PI/2&&distance(p,ideal)<.08)
  return '还差约'+degrees+'°摆直，注意'+g.hand+'后轮和'+side(-g.sign)+'前角'
 return '已偏离示范路线，别照搬原来的打方向点'
}
export function cornerFacts(g,p){
 if(!g)return undefined
 return {仅限本模拟车示范:g.setup,看哪里:g.look,怎么打:g.action,何时回正:g.until,当前:p?cornerStatus(g,p):undefined}
}

// Pick a visible landmark at a planned change of steering. All distances are
// measured along the car's axis, never straight-line distance to the object.
function landmark(p,items){
 let best=Infinity,label=''
 for(const o of items){
  if(!['pillar','post','round','car','wall'].includes(o.kind))continue
  const points=o.kind==='car'||o.kind==='wall'?[-1,1].flatMap(x=>[-1,1].map(z=>[x*o.w/2,z*o.h/2])):[[0,0]]
  for(const [x,z] of points){
   const q=local(world(o,x,z),p)
   if(Math.abs(q.x)<.95||Math.abs(q.x)>3.5)continue
   const object=side(q.x)+'侧'+(o.kind==='car'?'邻车'+(z<0?'车头':'车尾'):o.kind==='wall'?'墙角':names[o.kind]+'中心')
   for(const [offset,part] of [[eye.z,'肩膀'],[0,'后轮中心'],[1.1,'车尾']]){
    const d=q.z-offset,score=Math.abs(d)+.08*Math.abs(q.x)
    if(Math.abs(d)>.65||score>=best)continue
    best=score
    label=Math.abs(d)<.04?part+'与'+object+'齐平':object+'在'+part+(d<0?'前':'后')+'方约'+Math.abs(cm(d))+'厘米'
   }
  }
 }
 return label
}
export function routeFacts(items,initial,path){
 if(!initial||!path?.length)return undefined
 let p=initial,w=0
 const goal=items.find(o=>o.target)
 return path.map((n,i)=>{
  const start=p,op=instruction(w,n.wheel),next=path[i+1]
  p=endOf(start,n);w=n.wheel
  const aligned=goal&&angle(p.t,goal.t)<.02
  return {段:i+1,起点参照:landmark(start,items)||undefined,动作:op+'，'+(n.dir>0?'倒车':'前进')+'约'+cm(n.len)+'厘米',
   结束参照:aligned?'车身与目标方向平行':landmark(p,items)||undefined,到点:next?(n.dir!==next.dir?'停稳换挡，':'')+instruction(w,next.wheel):'停车回正'}
 })
}

export function drawLandmark(c,g,p,scale){
 const d=world(p,eye.x,eye.z)
 c.save()
 c.lineWidth=Math.max(.055,2.5/scale);c.strokeStyle='#ffe491';c.setLineDash([.18,.13])
 c.beginPath();c.moveTo(d.x,g.corner.z);c.lineTo(g.corner.x,g.corner.z);c.stroke()
 c.beginPath();c.moveTo(d.x,d.z);c.lineTo(d.x,g.corner.z);c.stroke()
 c.setLineDash([])
 for(const [q,color] of [[g.corner,'#ffca56'],[d,'#6cffe5']]){
  c.beginPath();c.arc(q.x,q.z,Math.max(.16,6/scale),0,2*Math.PI)
  c.fillStyle=color;c.fill();c.strokeStyle='#142637';c.stroke()
 }
 c.restore()
}
