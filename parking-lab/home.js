import {catalog as chapters,questions,places,sequence,passed} from './curriculum'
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
  objects=course(id,false,side).items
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
export function homeScreen(launch,pause,free,archive,resetDemo){
 const home=$('home'),drive=$('driving')
 let groups=chapters,current=sequence[0],side=1,group=0
 const next=()=>sequence.find(i=>!passed().has(i))??sequence[0]
 function pick(id){
  current=id
  const [,name,description,difficulty]=lessons[id]
  const mirror=(t,i)=>side===1||(i>6&&i!==12)?t:t.replace(/[左右]/g,v=>v==='左'?'右':'左')
  $('courseTitle').textContent=mirror(name,id)
  $('focus').textContent=mirror(description,id)
  $('difficulty').textContent=difficulty
  $('mirrorLot').hidden=id>6&&id!==12
  $('mirrorLot').textContent=mirror('右侧入位 ⇄',id)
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
  diagram($('preview'),id,side)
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
 $('mirrorLot').onclick=()=>{side*=-1;pick(current)}
 for(const k of ['classes','free'])$(k).onclick=()=>space(k)
 for(const k of ['watch','begin'])$(k).onclick=()=>{
  enter((k==='watch'?'示范 · ':'')+$('courseTitle').textContent)
  launch(current,side,k==='watch')
 }
 for(const k of ['createLot','driveFree','bay','parallel'])$(k).onclick=()=>{
  const classic=['bay','parallel'].includes(k)
  enter(classic?$(k).textContent:'自由练习场')
  free(k==='createLot',$('environment').value,classic?k:null)
 }
 $('archive').onclick=archive
 if(location.hash==='#drive')window.history.replaceState(null,'',location.pathname+location.search)
 const requested=new URLSearchParams(location.search).get('lesson')
 const initial=chapters.flatMap(row=>row[2]).find(id=>String(id)===requested)
 diagram($('freeArt'),-1,1);browse(chapters,initial??next());$('boot').remove()
 return enter
}
