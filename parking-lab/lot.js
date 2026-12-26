const {sin,cos,abs}=Math
export const names={ego:'我的车',car:'旁车',bay:'车位',line:'标线',wall:'墙体',pillar:'立柱',curb:'路沿',cone:'锥桶',round:'圆柱',post:'防撞桩',stop:'挡车器',bed:'花坛'}
export const sizes={ego:[1.8,4.4],car:[1.8,4.4],bay:[3.1,5.1],line:[.1,3],wall:[.24,4],pillar:[.65,.65],curb:[.25,6],cone:[.4,.4],round:[.65,.65],post:[.24,.24],stop:[.18,1.85],bed:[1.1,2.6]}
export const obj=(kind,x,z,t=0,w=sizes[kind][0],h=sizes[kind][1])=>({kind,x,z,t,w,h})
export function center(p){return obj('ego',p.x-1.1*sin(p.t),p.z-1.1*cos(p.t),p.t)}
export function axle(o){return {x:o.x+1.1*sin(o.t),z:o.z+1.1*cos(o.t),t:o.t}}
export function local(p,o){
 const x=p.x-o.x,z=p.z-o.z
 return {x:x*cos(o.t)-z*sin(o.t),z:x*sin(o.t)+z*cos(o.t)}
}
export function world(o,x,z){return {x:o.x+x*cos(o.t)+z*sin(o.t),z:o.z-x*sin(o.t)+z*cos(o.t)}}
export function edges(a,b){
 const p=local(a,b),u=abs(sin(a.t-b.t)),v=abs(cos(a.t-b.t))
 const x=(b.w-a.w*v-a.h*u)/2,z=(b.h-a.h*v-a.w*u)/2
 return [x+p.x,x-p.x,z+p.z,z-p.z]
}
export const circular=o=>o.kind==='round'||o.kind==='post'
export function overlaps(a,b){
 if(circular(a)&&circular(b))return Math.hypot(a.x-b.x,a.z-b.z)<(a.w+b.w)/2
 if(circular(a))return overlaps(b,a)
 if(circular(b)){
  const p=local(b,a)
  return Math.hypot(Math.max(0,abs(p.x)-a.w/2),Math.max(0,abs(p.z)-a.h/2))<b.w/2
 }
 if(a.kind==='ego'&&b.kind==='stop'){
  for(const x of [-.76,.76])for(const z of [-1.6,1.1]){
   const p=world(a,x,z)
   if(overlaps(obj('tire',p.x,p.z,a.t,.23,.52),b))return true
  }
  return false
 }
 function separate(o,p){
  const {x,z}=local(o,p),u=abs(sin(o.t-p.t)),v=abs(cos(o.t-p.t))
  return abs(x)*2>=p.w+o.w*v+o.h*u||abs(z)*2>=p.h+o.h*v+o.w*u
 }
 return !separate(a,b)&&!separate(b,a)
}
export const field=obj('bay',0,4,0,28,24)
export const solid=o=>!['ego','line','bay'].includes(o.kind)
export function impact(a,blocks){
 if(Math.min(...edges(a,field))<-.00001)return '碰到场地边界'
 const b=blocks.find(b=>overlaps(a,b))
 return b?'碰到'+names[b.kind]:''
}
export function preset(pose,par,s,cars,cones,walls,slots,target,g){
 const list=[center(pose)]
 for(const [x,z,color] of cars)list.push({...obj('car',x,z),color})
 for(const [x,z] of cones)list.push(obj('cone',x,z))
 for(const [x,z,w,h] of walls)list.push(obj('wall',x,z,0,w,h))
 if(par)list.push(obj('curb',s*4.85,4,0,.26,24))
 else for(let i=-4;i<=4;i++)if(!slots.includes(i*3.1))list.push(obj('bay',i*3.1,4.55))
 for(const x of par?[g.x]:slots)list.push({...obj('bay',x,target[1],0,target[2],target[3]),target:x===g.x,shift:x===g.x?g.z-target[1]:0})
 return list
}
// Left front door: a 1.15 m panel pivoting at the front of the driver's seat.
// Sample the full sweep, not just the final angle. Padding covers the arc step.
const doorLength=1.15,doorAngle=Math.PI/4
function hinge(car){return world(car,-.9,-1.45)}
export function doorClear(car,blocks){
 const pivot=hinge(car)
 for(let i=0;i<=45;i++){
  const t=car.t-i*doorAngle/45
  const mid=world({...pivot,t},0,doorLength/2)
  const panel=obj('door',mid.x,mid.z,t,.08,doorLength+.02)
  if(blocks.some(o=>overlaps(panel,o)))return false
 }
 return true
}
export function drawDoor(c,car,blocks){
 const pivot=hinge(car),ok=doorClear(car,blocks)
 c.save();c.translate(pivot.x,pivot.z);c.rotate(-car.t)
 c.beginPath();c.moveTo(0,0);c.arc(0,0,doorLength,Math.PI/2,Math.PI/2+doorAngle);c.closePath()
 c.fillStyle=ok?'#46ef9fa6':'#ff593eba';c.fill()
 c.setLineDash([]);c.strokeStyle=ok?'#70ffb6':'#ff634d';c.lineWidth=.065;c.stroke();c.restore()
}
export function goalFor(items){
 const o=items.find(o=>o.kind==='bay'&&o.target)
 if(!o)return null
 return {...world(o,o.side||0,o.shift||0),t:o.t+(o.tilt||0),par:o.parallel||o.h>6,box:o,doorBlocks:o.driverDoor?items.filter(solid):undefined}
}
export function drawObject(c,o,scale,selected=false){
 const {kind,x,z,w,h,t}=o
 c.save();c.translate(x,z);c.rotate(-t)
 const rect=(x,z,w,h,col)=>{c.fillStyle=col;c.fillRect(x-w/2,z-h/2,w,h)}
 c.lineWidth=Math.max(.065,1.3/scale)
 if(kind==='bay'){
  if(o.target)rect(0,0,w,h,'#246c64')
  c.strokeStyle=o.target?'#ffce54':'#9daebf';c.strokeRect(-w/2,-h/2,w,h)
  if(o.target){
   if(o.tilt){c.translate(o.side||0,o.shift||0);c.rotate(-o.tilt);c.translate(-(o.side||0),-(o.shift||0))}
   c.strokeStyle='#bbfff0';c.setLineDash([.24,.13]);c.strokeRect((o.side||0)-.9,(o.shift||0)-2.2,1.8,4.4);c.setLineDash([])
   c.fillStyle='#e4fffa';c.font='bold .64px system-ui';c.textAlign='center';c.fillText('▲',o.side||0,(o.shift||0)-1.15)
  }
 }else if(kind==='ego'||kind==='car'){
  c.fillStyle=kind==='ego'?'#42afff':'#'+(o.color??0xe97448).toString(16).padStart(6,'0')
  c.beginPath();c.roundRect(-.9,-2.2,1.8,4.4,.3);c.fill()
  rect(0,-.94,1.47,.73,'#213548');rect(0,1.18,1.44,.5,'#213548')
  for(const j of [-1,1]){rect(.57*j,2,.43,.16,'#ff493b');rect(.57*j,-2,.42,.15,'white')}
  c.fillStyle='#fff';c.textAlign='center';c.font='bold .58px system-ui';c.fillText('▲',0,-.74)
 }else if(circular(o)){
  c.fillStyle=kind==='post'?'#ffb634':'#bdcddd';c.beginPath();c.arc(0,0,w/2,0,Math.PI*2);c.fill()
  c.strokeStyle='#f8c050';c.stroke()
 }else if(kind==='bed'){
  rect(0,0,w,h,'#bcb7a2');rect(0,0,w*.82,h*.9,'#52945d')
 }else if(kind==='stop'){
  rect(0,0,w,h,'#ffbf33')
  for(let j=-1;j<=1;j++)rect(0,j*h*.34,w,h*.15,'#141d24')
 }else rect(0,0,w,h,({cone:'#ff7736',wall:'#acbbca',pillar:'#ffb74b',line:'#ffffff',curb:'#e6bc69'})[kind])
 if(selected){c.strokeStyle='#63eaff';c.lineWidth=2/scale;c.strokeRect(-w/2-.12,-h/2-.12,w+.24,h+.24)}
 c.restore()
}
export function ordered(items){
 const rank=o=>o.kind==='bay'?0:o.kind==='line'?1:o.kind==='ego'?3:2
 return [...items].sort((a,b)=>rank(a)-rank(b))
}
