import {local,center,edges,doorClear,impact} from './lot'
// A pose is the rear axle. Positive travel reverses, positive steering turns right.
export function advance(p,d,wheel){
 const k=Math.tan(wheel/1.5*Math.atan(2.7/4))/2.7,t=p.t+d*k
 return {x:p.x+(k?(Math.cos(p.t)-Math.cos(t))/k:d*Math.sin(t)),z:p.z+(k?(Math.sin(t)-Math.sin(p.t))/k:d*Math.cos(t)),t}
}
export function offset(p,g){
 const a=p.t-(g.t||0)
 return {...local(center(p),{...g,t:g.t||0}),t:Math.atan2(Math.sin(a),Math.cos(a))}
}
export function fitsBox(car,box){
 const gaps=edges(car,box)
 return gaps.every((gap,i)=>gap>=(box.minSides?.[i]??0)-1e-8)
}
export function inside(p,g){
 const e=offset(p,g)
 if(g.doorBlocks){
  const car=center(p)
  return Math.abs(e.t)<Math.PI/2&&fitsBox(car,g.box)&&!impact(car,g.doorBlocks)&&doorClear(car,g.doorBlocks)
 }
 return Math.abs(e.x)<.26&&Math.abs(e.z)<(g.par?.24:.22)&&Math.abs(e.t)<.055&&(!g.box||fitsBox(center(p),g.box))
}
const abs=Math.abs
function estimate(p,g){
 const {x:dx,z}=local(p,g),dz=z-1.1,t=p.t-g.t,angle=abs(Math.atan2(Math.sin(t),Math.cos(t)))
 return Math.max(Math.hypot(dx,dz),angle*4)+.95*abs(dx+Math.sin(t)*Math.min(3,abs(dz)*.55))+.45*angle
}
// Bounded hybrid A* for corrections. Test intermediate poses against the game geometry.
export function plan(p,g,hit,limit=5200){
 if(inside(p,g))return []
 const heap=[],seen=new Map()
 function push(n){
  let i=heap.length
  while(i&&heap[(i-1)>>1].rank>n.rank){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
  heap[i]=n
 }
 function pop(){
  const n=heap[0],v=heap.pop()
  if(heap.length){
   let i=0
   while(i*2+1<heap.length){
    let j=i*2+1
    if(heap[j+1]?.rank<heap[j].rank)j++
    if(v.rank<=heap[j].rank)break
    heap[i]=heap[j];i=j
   }
   heap[i]=v
  }
  return n
 }
 push({p,cost:0,rank:0})
 for(let count=0;heap.length&&count<limit;count++){
  let n=pop()
  if(inside(n.p,g)){
   const path=[]
   while(n.prev){
    if(path[0]?.wheel===n.wheel&&path[0].dir===n.dir)path[0].len+=n.len
    else path.unshift({wheel:n.wheel,dir:n.dir,len:n.len})
    n=n.prev
   }
   return path
  }
  const key=[Math.round(n.p.x*5),Math.round(n.p.z*5),Math.round(n.p.t*18),n.dir].join()
  if(seen.has(key))continue
  seen.set(key,true)
  const len=estimate(n.p,g)<1.8?.26:.52
  for(const dir of [1,-1])for(const wheel of [0,1.5,-1.5,.75,-.75]){
   let next=n.p,bad=false
   for(let i=0;i<3;i++){next=advance(next,len*dir/3,wheel);if(hit(next)){bad=true;break}}
   if(bad)continue
   const cost=n.cost+len+(n.dir&&dir!==n.dir?2.1:0)+(n.prev&&wheel!==n.wheel?.36:0)
   push({p:next,cost,rank:cost+1.55*estimate(next,g),dir,wheel,len,prev:n})
  }
 }
 return null
}
