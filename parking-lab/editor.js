import {obj,circular,local,world,names,drawObject,ordered,solid,impact,field,edges,overlaps} from './lot'
const $=id=>document.getElementById(id),copy=structuredClone
const {sin,cos,abs,PI,hypot,round}=Math
const storage='parking.lots.1'
const templates=['直线倒车','斜列车位','立柱窄库','车身偏斜','反向入库','尽头车位','圆柱车库','防撞桩车位','靠墙停车']
export function sample(i){
 const t=[0,.58,0,0,PI,.5*PI,0,0,0][i]
 const at=(kind,x,z,r=0)=>{let p=world({x:0,z:4,t},x,z);return obj(kind,p.x,p.z,t+r)}
 const items=[at('ego',i===3?.65:0,-7,i===3?.24:0),{...at('bay',0,0),target:true}]
 for(const j of [-1,1]){
  items.push(at('bay',3.1*j,0),{...at('car',3.1*j,0),color:j<0?0xd6dfeb:0xd56c44})
  if(i===2)items.push(at('pillar',1.58*j,-2.5))
 }
 if(i===6)items.push(at('round',-1.55,-2.6),at('round',1.55,-2.6))
 if(i===7)items.push(at('post',-1.2,-2),at('post',1.2,-2),at('stop',0,1.53,PI/2))
 if(i===8)items.push(at('wall',0,2.68,PI/2),at('bed',-1.55,-4.5))
 if(i===5){const wall=at('wall',0,3.1,PI/2);wall.h=10;items.push(wall)}
 return items
}
function validate(items){
 if(!Array.isArray(items)||items.length>400||items.filter(o=>o.kind==='ego').length!==1||items.filter(o=>o.target).length>1)throw Error()
 return items.map(o=>{
  if(!Object.hasOwn(names,o.kind)||!['x','z','w','h','t'].every(k=>Number.isFinite(o[k])&&abs(o[k])<=100)||o.w<.04||o.h<.04||o.h>40||o.w>40)throw Error()
  const item=obj(o.kind,o.x,o.z,o.t)
  if(!['ego','car','cone'].includes(o.kind))Object.assign(item,{w:o.w,h:o.h})
  if(circular(item))item.h=item.w
  if(o.kind==='car'&&Number.isInteger(o.color)&&o.color>=0&&o.color<=0xffffff)item.color=o.color
  if(o.kind==='bay'&&o.target){item.target=true
   item.shift=Number.isFinite(o.shift)&&abs(o.shift)<=Math.max(0,(o.h-4.4)/2)+.001?o.shift:0
   item.side=Number.isFinite(o.side)&&abs(o.side)<=Math.max(0,(o.w-1.8)/2)+.001?o.side:0}
  return item
 })
}
export function editor(apply){
 const dialog=$('studio'),a=$('draft'),c=a.getContext('2d')
 let objects=[],source,selection=[],tool='pick',past=[],future=[],gesture=null,scale=1,zoom=1,snap=true,ox=0,oz=4,handle,book=[],chain=null
 const chosen=()=>selection.at(-1)
 const note=text=>$('edNote').textContent=text
 function read(){try{book=JSON.parse(localStorage.getItem(storage)||'[]')}catch{book=[]}}
 function menu(){
  $('saved').replaceChildren(new Option('我的场地',''),...book.map((v,i)=>new Option(v.name,i)))
  if(localStorageAvailable())$('saved').append(new Option('恢复草稿','draft'))
 }
 function localStorageAvailable(){try{return !!localStorage.getItem(storage+'.draft')}catch{return false}}
 function writeDraft(){try{localStorage.setItem(storage+'.draft',JSON.stringify({name:$('lotName').value,items:objects}))}catch{note('无法本地保存，请导出文件')}}
 function remember(){past.push(copy(objects));if(past.length>80)past.shift();future=[]}
 function change(fn){remember();fn();sync()}
 function restore(from,to){
  if(!from.length)return
  to.push(objects);objects=from.pop();selection=[];chain=null;sync()
 }
 function pickTool(k){
  tool=k;chain=null
  for(const b of dialog.querySelectorAll('#palette button,#toolsFixed button'))b.classList.toggle('active',b.dataset.kind===k)
  note(k==='pick'?'拖动移位 · 拖圆点旋转 · 点属性改尺寸':k==='line'?'按住拖出直线，点击下一点续画。双击或 Esc 结束':['wall','curb','stop'].includes(k)?'拖出起点和终点，或轻点放置默认长度':k==='pan'?'拖动画布，点全景复位':'点地图放置'+names[k]+'，拖动可指定朝向')
 }
 function reset(items,name){
  objects=copy(items);selection=[objects.find(o=>o.kind==='ego')];$('lotName').value=name
  pickTool('pick');zoom=1;ox=0;oz=4;sync()
 }
 function sync(save=true){
  const v=chosen()
  $('editTabs').children[1].textContent=v?'属性 · '+names[v.kind]:'属性'
  $('delLot').disabled=!v||selection.every(o=>o.kind==='ego')
  $('copyLot').disabled=!v
  $('which').textContent=selection.length>1?'已选 '+selection.length+' 项':v?names[v.kind]+(v.target?' · 目标':''):'请选择物体'
  for(const k of 'xzwht'){
   const input=$('o'+k)
   input.disabled=!v||('wh'.includes(k)&&['ego','car','cone'].includes(v.kind))
   input.value=v?Number((k==='t'?v.t*180/PI:v[k]).toFixed(3)):''
  }
  $('aimFields').hidden=!v?.target
  if(v?.target){$('lateral').value=v.side||0;$('depth').value=v.shift||0}
  $('setGoal').disabled=v?.kind!=='bay'
  $('setGoal').textContent=v?.target?'取消目标 · 自由开':'设为停车目标'
  $('edUndo').disabled=!past.length;$('edRedo').disabled=!future.length
  if(save)writeDraft()
  draw()
 }
 function draw(){
  if(!dialog.open)return
  const w=a.clientWidth,h=a.clientHeight,d=devicePixelRatio||1
  if(!w||!h)return
  a.width=w*d;a.height=h*d
  scale=Math.max(1,Math.min((w-20)/28,(h-24)/24))*zoom
  c.scale(d,d);c.translate(w/2,h/2+5);c.scale(scale,scale);c.translate(-ox,-oz)
  c.fillStyle='#243448';c.fillRect(-14,-8,28,24)
  for(let j=-14;j<=16;j++){
   c.fillStyle=j%5?'#314256':'#3b5065'
   if(j<=14)c.fillRect(j,-8,1/scale,24)
   if(j>=-8)c.fillRect(-14,j,28,1/scale)
  }
  c.strokeStyle='#dcac58';c.lineWidth=1.4/scale;c.strokeRect(-14,-8,28,24)
  for(const o of ordered(objects))drawObject(c,o,scale,selection.includes(o))
  const v=chosen();handle=null
  if(v){
   const start=world(v,0,-v.h/2)
   handle=world(v,0,-v.h/2-26/scale)
   c.lineWidth=2/scale;c.strokeStyle='#78efff';c.beginPath();c.moveTo(start.x,start.z);c.lineTo(handle.x,handle.z);c.stroke()
   c.fillStyle='#62eaff';c.beginPath();c.arc(handle.x,handle.z,7/scale,0,2*PI);c.fill()
  }
  if(chain){c.fillStyle='#ffcc4c';c.beginPath();c.arc(chain.x,chain.z,5/scale,0,2*PI);c.fill()}
 }
 const pos=e=>{const b=a.getBoundingClientRect();return {x:ox+(e.clientX-b.left-b.width/2)/scale,z:oz+(e.clientY-b.top-b.height/2-5)/scale}}
 const grid=x=>snap?round(x*10)/10:x
 const angle=t=>snap?round(t*36/PI)*PI/36:t
 function endpoint(p,skip){
  if(snap)for(const o of objects)if(o!==skip&&o.kind==='line')for(const j of [-1,1]){
   const q=world(o,0,j*o.h/2)
   if(hypot(q.x-p.x,q.z-p.z)*scale<8)return q
  }
  return {x:grid(p.x),z:grid(p.z)}
 }
 function line(o,p,q){o.x=(p.x+q.x)/2;o.z=(p.z+q.z)/2;o.t=Math.atan2(q.x-p.x,q.z-p.z);o.h=hypot(q.x-p.x,q.z-p.z)}
 function rotate(dt,initial=selection.map(o=>({...o}))){
  const pivot=initial.at(-1)
  selection.forEach((o,i)=>{
   const old=initial[i],dx=old.x-pivot.x,dz=old.z-pivot.z
   o.x=pivot.x+dx*cos(dt)+dz*sin(dt);o.z=pivot.z-dx*sin(dt)+dz*cos(dt)
   o.t=Math.atan2(sin(old.t+dt),cos(old.t+dt))
  })
 }
 a.onpointerdown=e=>{
  if(gesture)return
  a.setPointerCapture(e.pointerId)
  const p=pos(e)
  let type=tool,from=p
  if(tool==='pick'){
   if(handle&&hypot(p.x-handle.x,p.z-handle.z)*scale<14)type='rotate'
   else{
    const hit=ordered(objects).reverse().find(o=>{const q=local(p,o);return abs(q.x)<o.w/2+4/scale&&abs(q.z)<o.h/2+4/scale})
    if(!hit){selection=[];sync(false);return}
    if(e.shiftKey){selection=selection.includes(hit)?selection.filter(o=>o!==hit):[...selection,hit];sync(false);return}
    if(!selection.includes(hit))selection=[hit]
    type='move'
   }
  }else if(tool!=='pan'){
   if(objects.length>=400){note('物体数量已达上限');return}
   remember()
   from=chain||endpoint(p)
   let v=obj(tool,from.x,from.z)
   if(tool==='ego'){objects=objects.filter(o=>o.kind!=='ego')}
   if(tool==='bay'&&!objects.some(o=>o.target))v.target=true
   if(tool==='line')v.h=.01
   objects.push(v);selection=[v]
  }
  gesture={type,from,initial:selection.map(o=>({...o})),id:e.pointerId,x:e.clientX,y:e.clientY,ox,oz}
  sync(false)
 }
 a.onpointermove=e=>{
  const m=gesture
  if(!m||m.id!==e.pointerId)return
  const v=chosen(),p=pos(e),dx=p.x-m.from.x,dz=p.z-m.from.z
  if(m.type==='pan'){ox=m.ox-(e.clientX-m.x)/scale;oz=m.oz-(e.clientY-m.y)/scale;draw();return}
  if(!m.changed&&hypot(e.clientX-m.x,e.clientY-m.y)<3)return
  if(!m.changed&&['move','rotate'].includes(m.type))remember()
  m.changed=true
  if(m.type==='move')selection.forEach((o,i)=>{o.x=m.initial[i].x+grid(dx);o.z=m.initial[i].z+grid(dz)})
  else if(m.type==='rotate')rotate(angle(Math.atan2(v.x-p.x,v.z-p.z))-m.initial.at(-1).t,m.initial)
  else if(['line','wall','curb','stop'].includes(m.type))line(v,m.from,endpoint(p,v))
  else v.t=angle(Math.atan2(-dx,-dz))
  sync(false)
 }
 a.onlostpointercapture=e=>{
  if(!gesture||gesture.id!==e.pointerId)return
  const m=gesture;gesture=null
  if(['wall','curb','stop'].includes(m.type)&&chosen().h<.08)Object.assign(chosen(),m.initial[0])
  if(m.type==='line'){
   const v=chosen(),end=endpoint(pos(e),v)
   if(!m.changed&&chain)line(v,m.from,end)
   if(v.h<.08){objects.pop();selection=[];past.pop();chain=m.from}
   else chain=world(v,0,v.h/2)
  }else if(!['pan','rotate','move'].includes(m.type))pickTool('pick')
  sync()
 }
 a.ondblclick=()=>{pickTool('pick');draw()}
 function magnify(f){zoom=Math.max(.75,Math.min(5,zoom*f));draw()}
 a.onwheel=e=>{e.preventDefault();magnify(e.deltaY>0?.9:1.1)}
 $('plus').onclick=()=>magnify(1.3);$('minus').onclick=()=>magnify(1/1.3)
 $('fit').onclick=()=>{zoom=1;ox=0;oz=4;draw()}
 $('snap').onclick=()=>{$('snap').classList.toggle('active',snap=!snap)}
 function buttons(box,options,fn){
  for(const [k,name] of Object.entries(options)){
   const b=document.createElement('button');b.dataset.kind=k;b.textContent=name;b.onclick=()=>fn(k);$(box).append(b)
  }
 }
 function panel(id){
  for(const b of $('editTabs').children){
   const open=b.dataset.panel===id
   $(b.dataset.panel).hidden=!open
   b.setAttribute('aria-pressed',String(open))
  }
  if(id!=='palette'&&tool!=='pick')pickTool('pick')
 }
 for(const b of $('editTabs').children)b.onclick=()=>panel(b.dataset.panel)
 buttons('toolsFixed',{pick:'选择',pan:'平移'},pickTool)
 for(const [title,tools] of [
  ['车位与标线',{bay:'车位',line:'画线'}],
  ['车辆与起点',{ego:'我的起点',car:'旁车'}],
  ['墙柱与路沿',{wall:'墙体',pillar:'方柱',round:'圆柱',curb:'路沿'}],
  ['其他障碍',{cone:'锥桶',post:'防撞桩',stop:'挡车器',bed:'花坛'}]
 ]){
  const heading=document.createElement('h4')
  heading.textContent=title;$('palette').append(heading)
  buttons('palette',tools,pickTool)
 }
 for(const b of $('palette').querySelectorAll('button')){
  const icon=document.createElement('canvas')
  icon.width=54;icon.height=54
  const ctx=icon.getContext('2d'),item=obj(b.dataset.kind,0,0)
  const size=44/Math.max(item.w,item.h)
  ctx.translate(27,27);ctx.scale(size,size)
  drawObject(ctx,item,size)
  b.prepend(icon)
 }
 buttons('samples',templates,k=>{change(()=>reset(sample(+k),templates[k]));panel('palette')})
 $('studioHome').onclick=()=>$('homeBtn').click()
 $('edUndo').onclick=()=>restore(past,future);$('edRedo').onclick=()=>restore(future,past)
 $('ccw').onclick=()=>{if(chosen())change(()=>rotate(PI/12))}
 $('cw').onclick=()=>{if(chosen())change(()=>rotate(-PI/12))}
 $('delLot').onclick=()=>change(()=>{objects=objects.filter(o=>o.kind==='ego'||!selection.includes(o));selection=[];pickTool('pick')})
 $('copyLot').onclick=()=>{
  const v=chosen()
  if(!v||objects.length+selection.length>400)return
  change(()=>{
   const distance=v.kind==='line'?3.1:v.w+(v.kind==='bay'?0:.4)
   selection=selection.map(o=>({...o,kind:o.kind==='ego'?'car':o.kind,target:false,x:o.x+distance*cos(v.t),z:o.z-distance*sin(v.t)}))
   objects.push(...selection);pickTool('pick')
  })
 }
 for(const [id,key,axis,len] of [['lateral','side','w',1.8],['depth','shift','h',4.4]]){
  $(id).onchange=e=>change(()=>{
   const o=chosen(),limit=Math.max(0,(o[axis]-len)/2)
   o[key]=Math.max(-limit,Math.min(limit,e.target.valueAsNumber||0))
  })
 }
 $('setGoal').onclick=()=>change(()=>{const v=chosen(),on=!v.target;for(const o of objects)o.target=false;v.target=on;v.shift=0;v.side=0})
 for(const k of 'xzwht')$('o'+k).onchange=e=>{
  const n=e.target.valueAsNumber
  if(!Number.isFinite(n)||!chosen()){sync(false);return}
  change(()=>{if(k==='t')rotate(n*PI/180-chosen().t)
   else if(circular(chosen())&&'wh'.includes(k))chosen().h=chosen().w=Math.min(40,Math.max(.05,n))
   else chosen()[k]=Math.min(40,Math.max('wh'.includes(k)?.05:-40,n))})
 }
 dialog.onkeydown=e=>{
  if(['INPUT','SELECT'].includes(e.target.tagName))return
  if(e.key==='Escape'&&tool!=='pick'){e.preventDefault();pickTool('pick');draw();return}
  if(e.key==='Backspace'||e.key==='Delete')$('delLot').click()
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'edRedo':'edUndo').click()}
  if(e.key.startsWith('Arrow')&&chosen()){
   e.preventDefault()
   change(()=>selection.forEach(o=>{o.x+=.1*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));o.z+=.1*((e.key==='ArrowDown')-(e.key==='ArrowUp'))}))
  }
 }
 $('blank').onclick=()=>change(()=>reset([obj('ego',0,-3)],'空白场'))
 $('original').onclick=()=>change(()=>reset(source,'当前场地副本'))
 $('leave').onclick=()=>dialog.close()
 $('saveLot').onclick=()=>{
  panel('files')
  let name=$('lotName').value.trim()||'我的场地'
  if(book.some(o=>o.name===name)){
   const base=name
   let i=2
   while(book.some(o=>o.name===name))name=base+' '+i++
   $('lotName').value=name
  }
  try{
   const entry={name,items:validate(objects)}
   book=[entry,...book.filter(o=>o.name!==name)]
   localStorage.setItem(storage,JSON.stringify(book));menu();note('已保存「'+name+'」到本机')
  }catch{note('保存失败，请检查布局或导出文件')}
 }
 $('saved').onchange=e=>{
  if(!e.target.value)return
  try{
   const data=e.target.value==='draft'?JSON.parse(localStorage.getItem(storage+'.draft')):book[+e.target.value]
   const items=validate(data.items);change(()=>reset(items,data.name))
  }catch{note('无法读取布局')}
  e.target.value=''
 }
 $('exportLot').onclick=()=>{
  const b=document.createElement('a')
  b.href=URL.createObjectURL(new Blob([JSON.stringify({name:$('lotName').value,items:objects})],{type:'application/json'}))
  b.download=($('lotName').value||'练习场')+'.json';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),1000)
 }
 $('importLot').onclick=()=>$('fileLot').click()
 $('fileLot').onchange=async e=>{
  try{
   const f=e.target.files[0];if(f.size>500000)throw Error()
   const data=JSON.parse(await f.text()),items=validate(data.items)
   change(()=>reset(items,String(data.name||'导入布局').slice(0,32)))
  }catch{note('无法导入，请选择练习场导出的 JSON 文件')}
  e.target.value=''
 }
 $('tryLot').onclick=()=>{
  const me=objects.find(o=>o.kind==='ego'),blocks=objects.filter(solid),bad=impact(me,blocks)
  if(bad){selection=[blocks.find(o=>overlaps(me,o))||me];sync();note('起点'+bad+'，请移开蓝车');return}
  const goal=objects.find(o=>o.target)
  if(goal&&Math.min(...edges(goal,field))<-.001){note('目标车位超出场地，请移到黄线内');return}
  if(goal){
   const p=world(goal,goal.side||0,goal.shift||0),ideal=obj('ego',p.x,p.z,goal.t)
   if(Math.min(...edges(ideal,goal))<-.001){selection=[goal];sync();note('目标位置放不下车，请调整尺寸或偏移，或取消目标');return}
   const obstacle=blocks.find(b=>overlaps(ideal,b))
   if(obstacle){selection=[obstacle];sync();note('目标被'+names[obstacle.kind]+'占用。移开它或取消停车目标即可自由开');return}
  }
  try{const data=validate(objects);writeDraft();apply(data);dialog.close()}catch(e){note('布局无效，请检查尺寸');console.error(e)}
 }
 new ResizeObserver(draw).observe(a)
 return items=>{
  read();menu();source=copy(items);past=[];future=[];gesture=null
  panel('palette');dialog.showModal();$('palette').scrollTop=0
  objects=copy(source);selection=[objects.find(o=>o.kind==='ego')];$('lotName').value='我的练习场'
  zoom=1;ox=0;oz=4;pickTool('pick');sync(false)
 }
}
