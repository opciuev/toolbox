import {tailLessons,tailLabel} from './courses'
import {position} from './steering'
import {demonstration} from './demo'
import {axle,center,drawObject,world} from './lot'

// Use the same steering and travel segments as the full demonstration.
// Shorten stationary explanations but retain a pause at each gear change.
export function previewRoute(items,path,id,side){
 const initial=axle(items.find(o=>o.kind==='ego'))
 const demo=demonstration(initial,path,id,side)
 const bounds=[]
 let total=0
 const moves=demo.segments.slice(0,-1).map((n,i)=>{
  const pause=i===0?.45:n.dir!==path[i-1].dir?.48:.24
  const duration=Math.max(.55,n.travelTime*.45)
  const from=total,go=from+pause,end=go+duration
  total=end
  const t=n.start+.9+n.steeringTime
  for(let j=0;j<=32;j++){
   const car=center(demo.sample(t+n.travelTime*j/32).pose)
   for(const x of [-.9,.9])for(const z of [-2.2,2.2])bounds.push(world(car,x,z))
  }
  return {from,go,end,t,n}
 })
 total+=1.15
 function sample(seconds){
  const move=moves.find(m=>seconds<m.end)
  if(!move)return demo.sample(demo.total)
  const {from,go,end,t,n}=move
  const time=seconds<go?t-n.steeringTime*(go-seconds)/(go-from):t+n.travelTime*(seconds-go)/(end-go)
  return demo.sample(time)
 }
 return {bounds,total,sample,tail:tailLessons.includes(id)}
}

// Expand the static framing only when the vehicle swings outside the card.
export function fitRoute(c,bounds){
 const {width,height}=c.canvas,m=c.getTransform()
 let factor=1
 for(const point of bounds){
  const {x,y}=m.transformPoint(point)
  factor=Math.min(factor,(width/2-18)/Math.abs(x-width/2),(height/2-20)/Math.abs(y-height/2))
 }
 if(factor<1){
  c.resetTransform();c.translate(width/2,height/2);c.scale(factor,factor);c.translate(-width/2,-height/2)
  c.transform(m.a,m.b,m.c,m.d,m.e,m.f)
 }
}

export function previewPlayer(canvas,button,progress){
 const c=canvas.getContext('2d'),background=document.createElement('canvas')
 background.width=canvas.width;background.height=canvas.height
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduced.matches,visible=false,frame=0,last=null,elapsed=0,route,transform
 function paint(){
  const f=route.sample(elapsed)
  c.drawImage(background,0,0)
  c.save();c.setTransform(transform)
  drawObject(c,center(f.pose),Math.hypot(transform.a,transform.b))
  c.translate(f.pose.x,f.pose.z);c.rotate(-f.pose.t)
  for(const x of [-.89,.89]){
   c.save();c.translate(x,-2.7);c.rotate(-f.turn/1.5*Math.atan(2.7/4))
   c.fillStyle='#0b2032';c.fillRect(-.105,-.33,.21,.66);c.restore()
  }
  c.restore()
  const label=route.tail&&elapsed<route.total-1.15?tailLabel(f.pose.t)+' · '+position(Math.round(f.turn*100)/100):elapsed>=route.total-1.15?'到位':f.gear===1?'倒车':'前进'
  if(button.textContent!==label)button.textContent=label
  progress.style.transform='scaleX('+Math.min(1,elapsed/(route.total-1.15))+')'
 }
 function tick(now){
  if(last===null)last=now
  if(now-last>=1000/30-1){
   elapsed=(elapsed+Math.min(now-last,100)/1000)%route.total
   last=now;paint()
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=null
  button.setAttribute('aria-label',paused?'播放课程预览':'暂停课程预览')
  button.classList.toggle('paused',paused)
  if(route&&visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 button.onclick=canvas.onclick=()=>{paused=!paused;sync()}
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync()})
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
 return (animation,draw)=>{
  route=animation;elapsed=0
  transform=draw(background)
  paint();sync()
 }
}
