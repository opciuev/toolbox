import {previewPlayer,previewRoute,fitRoute} from './preview'
import {tightLessons,pairedLesson} from './tight-parking'
import {catalog as chapters,questions,places,sequence,passed} from './curriculum'
import {lessons,course,sideText,reversible,randomLessons,tailLessons,alleyLessons} from './courses'
import {obj,drawObject,ordered} from './lot'
const $=id=>document.getElementById(id)
// Show the clear opening on the course card. Labels stay upright on rotated maps.
function dimension(c,id,side){
 const spans={
  43:[-4.9,-2.3,-4.9,2.3],44:[-4.9,-2.3,-4.9,2.3],
  45:[-1.65,2.1,-1.65,7.9],46:[-1.65,2.1,-1.65,7.9],
  47:[-1.58,2.2,1.18,2.2],48:[-1.58,2.2,1.18,2.2],
  10:[-5.23,6.1,-2.1,6.1],11:[-3.35,4.9,3.35,4.9],
  22:[-2.42,6.7,.37,6.7],42:[-.37,-5,2.42,-5],
  39:[1.32,7.3,3.56,7.3],40:[-1.3,2.4,1.3,2.4],41:[-1.75,2,-1.75,8]
 }
 if(!spans[id])return
 const [x,z,u,v]=spans[id],m=c.getTransform()
 const a=m.transformPoint({x:x*side,y:z}),b=m.transformPoint({x:u*side,y:v})
 const vertical=Math.abs(a.y-b.y)>Math.abs(a.x-b.x)
 const label=Number(Math.hypot(u-x,v-z).toFixed(2))+' m'
 c.save();c.resetTransform()
 c.strokeStyle='#ffcf76';c.lineWidth=4
 c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y)
 for(const p of [a,b]){
  const dx=vertical?11:0,dy=vertical?0:11
  c.moveTo(p.x-dx,p.y-dy);c.lineTo(p.x+dx,p.y+dy)
 }
 const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2
 let tx=cx,ty=cy
 if(vertical&&!tightLessons.includes(id)){
  ty=cy+Math.sign(cy-310)*(Math.abs(a.y-b.y)/2+52)
  if(ty<165&&cx>720)tx=cx-168
 }
 else if(id===47||id===48){tx=Math.max(a.x,b.x)+125}
 else if(id!==11&&id!==41&&!tightLessons.includes(id)){tx=cx+side*(Math.abs(a.x-b.x)/2+104)}
 c.moveTo(cx,cy);c.lineTo(tx,ty);c.stroke()
 c.font='bold 36px system-ui';c.textAlign='center';c.textBaseline='middle'
 const w=c.measureText(label).width+34
 c.fillStyle='#162130';c.beginPath();c.roundRect(tx-w/2,ty-29,w,58,13);c.fill()
 c.fillStyle='#ffcf76';c.fillText(label,tx,ty);c.restore()
}
function diagram(canvas,id,side,items,animation){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 c.save()
 c.fillStyle='#253342';c.fillRect(0,0,w,h)
 c.fillStyle='#ffffff16'
 for(let i=0;i<w;i+=28)for(let j=0;j<h;j+=28)c.fillRect(i,j,2,2)
 let objects=[]
 c.translate(w/2,h/2)
 if(id>=2&&id<=4){
  c.scale(57,57);c.rotate(-Math.PI/2);c.translate(-1.36*side,-5)
  objects=items
 }else if(id===-1){
  c.scale(46,46);c.translate(0,-2.5)
  for(let i=-3;i<=3;i++)objects.push({...obj('bay',i*3.1,4.55),target:false})
  objects.push(obj('ego',5*side,-.6,-side*Math.PI/2),obj('car',-3.1,4.7),obj('car',3.1,4.9))
  if(id===-1)objects.push(obj('bed',-8,0,Math.PI/2),obj('pillar',-5,1),obj('cone',-1,0))
 }else{
  objects=items
  const focus=objects.filter(o=>['ego','bay','car'].includes(o.kind))
  const xs=focus.map(o=>o.x),zs=focus.map(o=>o.z)
  const across=[22,39,41,42,45,46].includes(id)
  const spanX=Math.max(...xs)-Math.min(...xs),spanZ=Math.max(...zs)-Math.min(...zs)
  const scale=(id===13||id===16)?24:across?Math.min(w/(spanZ+7),h/(spanX+9)):Math.min(w/(spanX+8),h/(spanZ+(id===10||id===11||tightLessons.includes(id)?10:6)))
  if(across)c.rotate(Math.PI/2)
  c.scale(scale,scale)
  if(id===13||id===16)c.translate(0,-4)
  else c.translate(-(Math.max(...xs)+Math.min(...xs))/2,-(Math.max(...zs)+Math.min(...zs))/2+(id===10||id===11?1:0))
 }
 if(animation)fitRoute(c,animation.bounds)
 for(const o of ordered(objects)){
  if(animation&&o.kind==='ego')continue
  if(!o.unmarked)drawObject(c,o,46)
  if(o.kind==='bed'){
   c.fillStyle='#76ae79'
   for(let j=-o.h/2+.5;j<o.h/2;j+=.85){c.beginPath();c.arc(o.x,o.z+j,.38,0,7);c.fill()}
  }
 }
 dimension(c,id,reversible(id)?side:1)
 const transform=c.getTransform()
 c.restore()
 return transform
}
export function homeScreen(launch,pause,free,archive,resetDemo){
 const home=$('home'),drive=$('driving')
 const preview=previewPlayer($('preview'),$('previewToggle'),$('previewProgress'))
 let groups=chapters,current=sequence[0],side=1,group=0
 const next=()=>sequence.find(i=>!passed().has(i))??sequence[0]
 function pick(id){
  current=id
  const [,name,description,difficulty]=lessons[id]
  const mirror=(t,i)=>sideText(t,i,side)
  $('courseTitle').textContent=mirror(name,id)
  const random=randomLessons.includes(id)
  const {items,path}=course(id,false,side)
  $('preview').setAttribute('aria-label',random?'随机练习示意图':'课程路线动画')
  $('watch').hidden=random
  $('begin').firstChild.textContent=random?'随机练习 ':'自己练 '
  $('focus').textContent=mirror(description,id)
  $('difficulty').textContent=difficulty
  $('mirrorLot').hidden=random||!reversible(id)
  $('mirrorDrill').hidden=!random||id===51
  $('pairLesson').hidden=!random&&!tightLessons.includes(id)
  $('pairLesson').textContent=random?(id===50?'只练半库纠偏 →':'从库外倒入 →'):id%2?'同场地练出库 →':'同场地练入库 →'
  $('mirrorLot').textContent=alleyLessons.includes(id)||tightLessons.includes(id)?(side>0?'左右互换 ⇄':'恢复原向 ⇄'):mirror('右侧入位 ⇄',id)
  $('breadcrumb').textContent=groups[group][0]+'　/　第 '+(groups[group][2].indexOf(id)+1)+' 课'
  const completed=passed()
  $('overall').textContent='主线 '+sequence.filter(k=>completed.has(k)).length+' / '+sequence.length
  const list=$('categories')
  list.replaceChildren()
  groups.forEach(([title,goal,ids],i)=>{
   const row=document.createElement('button')
   row.className='chapterRow'
   row.setAttribute('aria-label',title)
   row.setAttribute('aria-expanded',String(group===i))
   const num=String(i+1).padStart(2,'0')
   row.innerHTML='<span>'+num+'</span>'+title+'<em>'+ids.filter(k=>completed.has(k)).length+' / '+ids.length+'　'+(i===group?'−':'+')+'</em>'
   row.onclick=()=>{group=i;pick(ids.find(k=>!completed.has(k))??ids[0]);list.querySelector('[aria-expanded=true]').scrollIntoView({block:'nearest'})}
   list.append(row)
   if(group!==i)return
   const panel=document.createElement('div')
   panel.id='choices'
   const objective=document.createElement('p');objective.id='objective';objective.textContent=goal
   panel.append(objective)
   for(const k of ids){
    const b=document.createElement('button')
    b.classList.toggle('selected',k===id);b.dataset.id=k
    b.innerHTML='<span>'+(completed.has(k)?'✓':'○')+'</span>'+mirror(lessons[k][1],k)+'<em>'+lessons[k][3]+'</em>'
    b.onclick=()=>{pick(k);if(innerWidth<731)home.scrollTop=0}
    panel.append(b)
   }
   list.append(panel)
  })
  const animation=random?null:previewRoute(items,path,id,side)
  preview(animation,background=>diagram(background,id,side,items,animation))
 }
 function browse(set,id=set[0][2][0]){
  groups=set;group=Math.max(0,set.findIndex(row=>row[2].includes(id)))
  for(const [key,items] of Object.entries({path:chapters,issues:questions,places}))$(key).classList.toggle('selected',items===set)
  pick(id)
 }
 function space(k){
  $('classes').classList.toggle('chosen',k==='classes')
  $('free').classList.toggle('chosen',k==='free')
  $('catalog').hidden=k==='free';$('sandbox').hidden=k==='classes'
 }
 function enter(title){
  if(title){resetDemo();$('resumeTitle').textContent=title}
  if(!home.hidden&&location.hash!=='#drive')window.history.pushState(null,'','#drive')
  home.hidden=true;drive.hidden=false
 }
 function back(){
  for(const d of document.querySelectorAll('dialog[open]'))d.close()
  pause();drive.hidden=true;home.hidden=false;space('classes')
  $('continueRun').hidden=false
  if(location.hash==='#drive')window.history.replaceState(null,'',location.pathname+location.search)
  home.scrollTop=0
  pick(current)
 }
 window.addEventListener('popstate',()=>{
  if(location.hash==='#drive'&&$('resumeTitle').textContent)enter()
  else if(home.hidden)back()
 })
 $('homeBtn').onclick=e=>{e.preventDefault();back()}
 $('reviewHome').onclick=back
 $('continueRun').onclick=()=>enter()
 $('path').onclick=()=>browse(chapters,next())
 $('issues').onclick=()=>browse(questions)
 $('places').onclick=()=>browse(places)
 $('nextLesson').onclick=()=>{space('classes');browse(chapters,next());back()}
 $('mirrorDrill').onclick=()=>browse(chapters,51)
 $('pairLesson').onclick=()=>browse(chapters,randomLessons.includes(current)?tailLessons.find(i=>i!==current):pairedLesson(current))
 $('mirrorLot').onclick=()=>{side*=-1;pick(current)}
 for(const k of ['classes','free'])$(k).onclick=()=>space(k)
 for(const k of ['watch','begin'])$(k).onclick=()=>{
  enter((k==='watch'?'示范 · ':'')+$('courseTitle').textContent)
  launch(current,tailLessons.includes(current)?(Math.random()<.5?-1:1):side,k==='watch')
 }
 for(const k of ['createLot','driveFree','bay','parallel'])$(k).onclick=()=>{
  const classic=['bay','parallel'].includes(k)
  enter(classic?$(k).textContent:'自由练习场')
  free(k==='createLot',$('environment').value,classic?k:null)
 }
 $('archive').onclick=archive
 if(location.hash==='#drive')window.history.replaceState(null,'',location.pathname+location.search)
 const params=new URLSearchParams(location.search)
 const raw=params.get('lesson')
 const requested=/^5[3-4]$/.test(raw)?'49':raw
 const initial=chapters.flatMap(row=>row[2]).find(id=>String(id)===requested)
 diagram($('freeArt'),-1,1);browse(chapters,initial??next());$('boot').remove()
 if(randomLessons.includes(initial)&&params.get('practice')==='1')queueMicrotask(()=>$('begin').click())
 return enter
}
