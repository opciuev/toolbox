import {chapters,questions,places,sequence,passed} from './curriculum'
import {lessons,course} from './courses'
import {obj,drawObject,ordered} from './lot'
const $=id=>document.getElementById(id)
function diagram(canvas,id,side){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 c.save()
 c.fillStyle='#253342';c.fillRect(0,0,w,h)
 c.fillStyle='#ffffff16'
 for(let i=0;i<w;i+=28)for(let j=0;j<h;j+=28)c.fillRect(i,j,2,2)
 let objects=[]
 c.translate(w/2,h/2)
 if(id<5&&id>=0){
  c.scale(57,57);c.rotate(-Math.PI/2);c.translate(-1.36*side,-5)
  objects.push({...obj('bay',3.25*side,5.5,0,2.8,7),target:true},obj('curb',4.85*side,4,0,.25,24),obj('ego',0,-1))
  if([0,1,2].includes(id))objects.push({...obj('car',3.25*side,-1.05),color:0xd9e1ea})
  if([0,1,4].includes(id))objects.push(obj('car',3.25*side,11.6))
  if(id===0)objects.push(obj('bed',-2.65*side,4,0,1.1,24))
 }else if(id===5||id===-1){
  c.scale(46,46);c.translate(0,-2.5)
  for(let i=-3;i<=3;i++)objects.push({...obj('bay',i*3.1,4.55),target:i===0&&id===5})
  objects.push(obj('ego',5*side,-.6,-side*Math.PI/2),obj('car',-3.1,4.7),obj('car',3.1,4.9))
  if(id===-1)objects.push(obj('bed',-8,0,Math.PI/2),obj('pillar',-5,1),obj('cone',-1,0))
 }else{
  objects=course(id).items
  const focus=objects.filter(o=>['ego','bay','car'].includes(o.kind))
  const xs=focus.map(o=>o.x),zs=focus.map(o=>o.z)
  const scale=(id===13||id===16)?24:Math.min(w/(Math.max(...xs)-Math.min(...xs)+8),h/(Math.max(...zs)-Math.min(...zs)+6))
  c.scale(scale,scale);if(id===13||id===16)c.translate(0,-4);else c.translate(-(Math.max(...xs)+Math.min(...xs))/2,-(Math.max(...zs)+Math.min(...zs))/2)
 }
 for(const o of ordered(objects)){
  if(!o.unmarked)drawObject(c,o,46)
  if(o.kind==='bed'){
   c.fillStyle='#76ae79'
   for(let j=-o.h/2+.5;j<o.h/2;j+=.85){c.beginPath();c.arc(o.x,o.z+j,.38,0,7);c.fill()}
  }
 }
 c.restore()
}
export function homeScreen(launch,pause,free,archive){
 const home=$('home')
 let groups=chapters,current=19,side=1,group=0
 const done=()=>passed()
 function pick(id){
  current=id
  const [heading,goal,ids]=groups[group],completed=done()
  const [,name,description,difficulty]=lessons[id]
  const mirror=(t,i)=>side===1||i>5?t:t.replace(/[左右]/g,v=>v==='左'?'右':'左')
  $('courseTitle').textContent=mirror(name,id)
  $('focus').textContent=mirror(description,id)
  $('difficulty').textContent=difficulty
  $('mirrorLot').hidden=id>5
  $('mirrorLot').textContent=mirror('右侧入位 ⇄',id)
  $('chapter').textContent=heading
  $('objective').textContent=goal
  $('overall').textContent=completed.size+' / '+sequence.length+' 已通过'
  $('total').textContent=ids.filter(i=>completed.has(i)).length+' / '+ids.length
  const list=$('choices')
  list.replaceChildren()
  ids.forEach((i,j)=>{
   const [,title,,tag]=lessons[i]
   const b=document.createElement('button')
   b.classList.toggle('selected',i===id);b.dataset.id=i
   b.innerHTML='<span>'+(completed.has(i)?'✓':String(j+1).padStart(2,'0'))+'</span>'+mirror(title,i)+'<em>'+tag+'</em>'
   b.onclick=()=>{pick(i);if(innerWidth<731)$('categories').scrollIntoView({block:'start'})};list.append(b)
  })
  diagram($('preview'),id,side)
 }
 function choose(index,id){
  group=index
  Array.from($('categories').children).forEach((b,i)=>b.classList.toggle('chosen',index===i))
  const ids=groups[index][2]
  pick(id??ids.find(i=>!done().has(i))??ids[0])
 }
 function browse(set,id){
  groups=set
  $('categories').replaceChildren()
  for(const [i,[title]] of groups.entries()){
   const b=document.createElement('button')
   b.textContent=(groups===chapters?(i+1)+' · ':'')+title
   b.onclick=()=>choose(i);$('categories').append(b)
  }
  for(const [key,items] of Object.entries({path:chapters,issues:questions,places}))$(key).classList.toggle('selected',items===set)
  choose(Math.max(0,groups.findIndex(row=>row[2].includes(id))),id)
 }
 const next=()=>sequence.find(i=>!done().has(i))??19
 $('path').onclick=()=>browse(chapters,next())
 $('issues').onclick=()=>browse(questions)
 $('places').onclick=()=>browse(places)
 $('nextLesson').onclick=()=>{
  $('report').close()
  browse(chapters,next())
  home.showModal();home.scrollTop=0
 }
 $('mirrorLot').onclick=()=>{side*=-1;pick(current)}
 for(const k of ['classes','free'])$(k).onclick=()=>{
  $('classes').classList.toggle('chosen',k==='classes')
  $('free').classList.toggle('chosen',k==='free')
  $('catalog').hidden=k==='free';$('sandbox').hidden=k==='classes'
 }
 $('homeBtn').onclick=()=>{pause();pick(current);$('continueRun').hidden=false;home.showModal()}
 $('continueRun').onclick=()=>home.close()
 $('watch').onclick=()=>{home.close();launch(current,side,true)}
 $('begin').onclick=()=>{home.close();launch(current,side)}
 $('basics').onclick=()=>{home.close();$('learn').click()}
 $('createLot').onclick=()=>{home.close();free(true,$("environment").value)}
 $('driveFree').onclick=()=>{home.close();free(false,$("environment").value)}
 $('archive').onclick=()=>{archive();setTimeout(()=>{$('archive').textContent='我的复盘'},2000)}
 home.oncancel=e=>{if($('continueRun').hidden)e.preventDefault()}
 diagram($('freeArt'),-1,1);browse(chapters,next());home.showModal()
}
