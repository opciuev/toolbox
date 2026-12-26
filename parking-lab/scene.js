import {eye} from './coaching'
import {advance} from './planner'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export function createScene(world){
const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.07,180)
scene.fog=new T.FogExp2(0xbfe1f3,.012)
const renderer=new T.WebGLRenderer({canvas:world,antialias:true,alpha:true})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
renderer.shadowMap.autoUpdate=false
const sun=new T.DirectionalLight(0xfff2df,2.25)
sun.position.set(-18,28,-12);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:90})
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03
scene.add(sun,new T.HemisphereLight(0xe9f6ff,0xb5c2d4,1.68))
const base=new T.Group(),course=new T.Group(),body=new T.Group()
scene.add(base,course,body)
let group=base,parts=[]
const cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(1),cone=new T.CylinderGeometry(.045,.19,.61,10)
function shape(x,y,z,w,h,d,c,geo=cube,rot=0){
 let g=geo.index?geo.toNonIndexed():geo.clone()
 g.scale(w,h,d);g.rotateY(rot);g.translate(x,y,z)
 const colors=new Float32Array(g.attributes.position.count*3),col=new T.Color(c)
 for(let i=0;i<colors.length;i+=3)col.toArray(colors,i)
 g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)
}
const mat=new T.MeshLambertMaterial({vertexColors:true})
function flush(){
 const mesh=new T.Mesh(mergeGeometries(parts),mat);parts=[]
 mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
}
function label(str,x,y,z,w,h,bg='#126bb8',fg='white',ry=0){
 let a=document.createElement('canvas');a.width=512;a.height=256
 let ctx=a.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,256);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 184px Arial';ctx.fillText(str,256,139,465)
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace
 let plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}))
 plane.position.set(x,y,z);plane.rotation.y=ry;group.add(plane)
}
let seed=86
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const white=0xf7f5ec,black=0x243547,yellow=0xffb21c
shape(0,-.12,0,100,.22,100,0x858f9b)
for(let i=0;i<16500;i++)shape(random()*48-24,-.009,random()*46-23,.02+random()*.07,.002,.02,i%2?0x778390:0x939ca6)
for(let i=-5;i<=5;i++){
 let x=i*10,h=7+random()*11,z=-39-random()*12
 shape(x,h/2,z,9,h,9,i%2?0xc5d4df:0xe0ded5)
 shape(x,h,z,9.4,.45,9.5,0x869fae)
 for(let j=2;j<h-1;j+=2.3)for(let k=-3;k<4;k+=1.5)shape(x+k,j,z+4.51,.83,1.28,.08,0x6993b0)
 shape(x,3,-70,19,8+random()*15,15,0x70a6ac,ball)
}
for(let i=0;i<18;i++){
 let x=random()*110-55,y=10+random()*11
 for(let j=0;j<6;j++)shape(x+j*1.8,y,-53,3,1+random()*1.8,2,0xffffff,ball)
}
function tree(x,z){
 let h=2.7+random()*1.5
 shape(x,h/2,z,.32,h,.32,0x765339)
 for(let i=0;i<6;i++)shape(x+random()*2-1,h+random()*2,z+random()*2-1,1.35,1.55,1.3,[0x549746,0x79b644,0x98c550][i%3],ball)
}
for(let i=-9;i<=9;i++){
 tree(i*4,-22-random()*3);tree(i*4,21)
 for(let s of [-1,1])tree(21*s,i*4)
}
for(let s of [-1,1]){
 shape(0,.54,18*s,42,1.1,.4,0xdcdcd2)
 shape(0,1.13,18*s,42,.12,.54,0xeff0e4)
 for(let i=-20;i<20;i++){
 shape(i,.17,17.5*s,1,.34,.42,i%2?yellow:black)
 shape(i,.94,18.8*s,1.4,1.3,1.5,0x619a42,ball)
 }
 for(let i=-16;i<17;i+=8){
 shape(i,2.9,16.7*s,.12,5.8,.12,black)
 shape(i,5.8,16.1*s,.16,.15,1.3,black)
 shape(i,5.72,15.5*s,.48,.16,.86,0xe5e7ed)
 }
}
for(let i=-5;i<=5;i++){
 let x=i*3.2
 shape(x,.002,-12,.1,.012,5,white)
 shape(x+1.6,.08,-14,1.7,.16,.24,black)
 for(let j of [-.56,.56])shape(x+1.6+j,.09,-14,.29,.17,.26,yellow)
}
for(let i=-20;i<20;i+=4)shape(i,.003,-9,2,.01,.14,white)
for(let x of [-11,10]){
 shape(x,1.6,-13,.13,3.2,.13,black)
 label('P',x,3,-12.9,1.35,1.42)
}
const tire=new T.CylinderGeometry(1,1,1,20).rotateZ(Math.PI/2)
for(let s of [-1,1]){
 for(let i=-20;i<=20;i++){
 shape(s*17.6,.16,i,.55,.32,1,i%2?yellow:black)
 shape(s*18.5,.72,i,1.5,1.44,1.32,0x679d43,ball)
 }
 for(let i=-4;i<=4;i++){
 let h=7+random()*8,z=i*10
 shape(s*38,h/2,z,8,h,9,0xd2dee1)
 for(let j=2;j<h;j+=2)for(let k=-3;k<=3;k+=1.5)shape(s*33.96,j,z+k,.1,1,.93,0x7093ad)
 }
 shape(s*16,2.05,-3,.15,4.1,.15,black)
 shape(s*16,3.76,-3,.17,1.95,3.68,white)
 label('P  01',s*15.9,3.76,-3,3.5,1.78,'#1765ab','white',-s*Math.PI/2)
 for(let z of [-8,6]){shape(s*17,3,z,.15,6,.15,black);shape(s*16.4,6,z,1.4,.14,.23,black);shape(s*15.8,5.9,z,.9,.14,.52,white)}
}
function car(x,z,c){
 shape(x,.016,z,1.94,.015,4.51,0x505968)

 shape(x,.61,z,1.8,.83,4.4,c);shape(x,1.17,z+.15,1.57,.62,2.6,0x294354)
 for(let i=0;i<8;i++)shape(x,1.04+.05*i,z+.12,1.58,.06,3.32-.09*i,0x314959)
 shape(x,1.48,z+.15,1.65,.13,2.65,c)
 for(let s of [-1,1]){
 shape(x+s*.8,1.21,z,.07,.58,.15,c)
 for(let v of [-1,1]){
 shape(x+s*.83,.34,z+v*1.36,.24,.34,.34,0x202531,tire)
 shape(x+s*.96,.34,z+v*1.36,.02,.19,.19,0x939fa8,tire)
 shape(x+s*.62,.78,z+v*2.2,.44,.19,.04,v===1?0xea3226:white)
 shape(x+s*.775,1.22,z+.15+v*1.26,.1,.53,.1,c)
 }
 }
 shape(x,.62,z-2.21,.75,.23,.04,black);shape(x,.53,z-2.24,.46,.12,.03,white)
 shape(x,.42,z+2.21,1.55,.18,.04,black)
}
car(-15,-12,0x427dab);car(14,-12,white);car(6,-12,0xda5435)
function marker(x,z){
 shape(x,.045,z,.45,.09,.45,0x303641);shape(x,.37,z,1,1,1,0xff5919,cone)
 shape(x,.39,z,.245,.115,.245,white)
}
for(let i=-2;i<=2;i++)marker(i*1.7,-10)
flush()
const exterior=new T.Group()
scene.add(exterior);group=exterior
car(0,-1.3,0x337dca)
shape(0,.7,.91,.46,.14,.04,white)
shape(0,1.554,-1.44,1.27,.012,1.58,0x203d51)
flush();exterior.children[0].castShadow=false
group=body
shape(0,.64,-1.3,1.8,.97,4.4,0x337dca)
shape(0,1.25,-1.25,1.64,.74,2.82,0x203d51)
shape(0,1.63,-1.25,1.7,.1,2.89,0x438ee0)
for(let s of [-1,1]){
shape(.84*s,1.28,-1.4,.06,.64,.1,black)
shape(.91*s,1,-1.58,.04,.07,.24,yellow)
shape(.91*s,1,-.36,.04,.07,.24,white)
shape(.84*s,1.27,.12,.1,.74,.19,0x337dca)
}
flush();body.children[0].castShadow=false
// Window surrounds rotate with the car, independent of the driver's gaze.
// The opaque exterior includes solid windows. Draw only the hood from inside.
const hood=new T.Group()
scene.add(hood);group=hood
shape(0,1.06,-3.02,1.78,.12,.96,0x337dca)
for(const s of [-1,1]){
 shape(.84*s,1.12,-3.02,.095,.035,.94,0x549de5)
 shape(.69*s,1.121,-3.02,.015,.005,.95,0x205ca1,cube,-s*.09)
}
shape(0,.6,-2.12,1.78,1.01,.71,0x263446)
shape(0,1.09,-2.51,1.78,.09,.14,0x203348)
flush();hood.children[0].castShadow=false
const ceilingCut=new T.Plane(new T.Vector3(0,-1,0),2.7)
const cabin=new T.Group()
scene.add(cabin);group=cabin
for(const side of [-1,1]){
 shape(.84*side,1.34,-1.24,.075,.8,.12,0x273443)
 shape(.81*side,1.34,.05,.14,.8,.22,0x273443)
 shape(.84*side,.53,-1.25,.09,1.06,2.88,0x202b37)
}
shape(0,.52,.16,1.68,1.04,.42,0x273443)
shape(0,.65,-.17,1.56,.77,.26,0x344352)
shape(0,.48,-.56,1.58,.18,.68,0x344352)
shape(0,.27,-1.25,1.72,.1,3.1,0x1a2530)
for(const x of [-.52,.52]){
 shape(x,1.09,-.17,.32,.19,.18,0x273443)
 shape(x,1.1,-.17,.19,.115,.11,0x344352,ball)
}
shape(0,1.72,.15,1.68,.14,.2,0x273443)
flush();cabin.children[0].castShadow=false
const cylinder=new T.CylinderGeometry(.5,.5,1,28)
let hill=false,slope=0
function elevation(x,z){
 if(hill)return (4-z)*.1
 if(!slope)return 0
 const angle=z>7&&x>=0?Math.PI*1.5:Math.max(0,Math.atan2(4-z,x)+(x<0&&z>4?Math.PI*2:0))
 return slope*.76*Math.min(1.5*Math.PI,angle)
}
function environmentScene(env,side){
 hill=env==='hill'
 slope=env==='ramp'?-1:env==='roof'?1:0
 base.visible=env==='lot'
 sun.intensity=env==='garage'?.42:2.25
 if(base.visible)return
 if(hill){
  shape(0,-.11,4,38,.2,36,0x727f8b)
  parts.at(-1).translate(0,0,-4).rotateX(Math.atan(.1)).translate(0,0,4)
  for(const x of [-5,5])for(let z=-5;z<=16;z+=5)shape(x,1+elevation(x,z),z,.3,2,.3,yellow)
  return
 }
 if(slope){
  for(let i=-4;i<90;i++){
   const t=(i+.5)*Math.PI/60
   for(const y of [0,3.55]){
    if(y&&slope>0&&i>66)continue
    const first=parts.length
    shape(0,y-.11,0,5.12,.2,.62,y?0x546677:0x687686)
    for(const x of [-2,2.36])shape(x,y+.005,0,.1,.01,.62,y?0xd0eeff:yellow)
    if(!y&&i%4===0)shape(.16,.012,0,.07,.015,.3,white)
    for(let j=first;j<parts.length;j++){
     const g=parts[j],pos=g.attributes.position
     for(let k=0;k<pos.count;k++){
      const r=7.6+pos.getX(k),angle=t-pos.getZ(k)/7.6
      pos.setXYZ(k,r*Math.cos(angle),pos.getY(k)+slope*.76*Math.max(angle,0),4-r*Math.sin(angle))
     }
     g.computeVertexNormals()
    }
   }
  }
  const y=elevation(2,11)
  shape(7,y-.11,11.8,14,.2,5.35,0x697682)
  if(slope<0)shape(7,y+3.45,11.8,14,.2,5.35,0x485565)
  for(let i=0;i<4;i++)shape(1+i*3,y+.01,11.8,.85,.018,.08,white)
  label(slope>0?'RF  P':'B2  P',13.74,y+1.35,11.8,2.5,1,'#12656d','white',-Math.PI/2)
  if(slope>0)for(let i=-5;i<=5;i++)shape(25,0,i*5,5,7+(i*i%7),4,0x8195ad)
  return
 }
 shape(0,-.12,4,78,.22,75,env==='garage'?0x717f8c:0x616b79)
 if(env==='garage'){
  shape(0,3.5,4,34,.25,30,0x89939d)
  for(let j=-2;j<=2;j++){
   shape(0,3.21,4+5*j,34,.36,.4,0x64717f)
   for(let i=-2;i<=2;i++)shape(6*i,3.0,4+5*j,3.6,.09,.18,0xe6fbff)
  }
  for(const d of [-1,1]){
   shape(15*d,1.6,4,.25,3.6,26,0xb2c3cc)
   shape(0,1.6,4+d*13,31,3.6,.25,0xb2c3cc)
   shape(0,1.3,4+d*12.85,31,.52,.04,0x188487)
   for(let i=-2;i<=2;i++)label('B1  '+(i+3),i*6,1.55,4+d*12.76,2.2,1.1,'#12656d','white',d===1?Math.PI:0)
  }
 }else{
  for(let i=-6;i<=6;i++){
   shape(-3.5*side,.006,3*i,.1,.01,1.4,white)
   for(const d of [-1,1]){
    shape(d*19,4,i*5,7,9+i%3,4.8,i%2?0xb6c8cf:0xd8cfb3)
    tree(i*4,d*22)
   }
  }
  shape(0,.01,-10,29,.015,.14,yellow)
  for(let i=-7;i<=7;i++)shape(i*1.2,.01,-12,.58,.01,2.4,white)
 }
}
function layout(items,env="lot",side=1){
 group=course
 for(const m of [...group.children]){m.geometry.dispose();if(m.material.map){m.material.map.dispose();m.material.dispose()}group.remove(m)}
 environmentScene(env,side)
 for(const o of items){
  const {kind,w,h,x,z,t}=o,first=parts.length
  if(kind==='car')car(0,0,o.color??0xe97448)
  if(kind==='cone')marker(0,0)
  if(o.unmarked)continue
  if(kind==='bay'){
   if(o.target)shape(0,.002,0,w,.01,h,0x49968b)
   for(const s of [-1,1]){
    shape(s*w/2,.016,0,.085,.018,h,o.target?yellow:white)
    shape(0,.016,s*h/2,w,.018,.085,o.target?yellow:white)
    if(o.target){
     const start=parts.length
     for(let k=-2;k<=2;k++)shape((o.side||0)+s*.9,.03,(o.shift||0)+k*.89,.045,.01,.45,white)
     shape(o.side||0,.03,(o.shift||0)+s*2.2,1.8,.01,.045,white)
     if(o.tilt)for(let i=start;i<parts.length;i++)parts[i].translate(-o.side,0,0).rotateY(o.tilt).translate(o.side,0,0)
    }
   }
  }
  if(kind==='line')shape(0,.026,0,w,.014,h,white)
  if(kind==='pillar'||kind==='wall'){
   if(slope){
    const height=slope>0&&z>9&&x>0&&x<13?1:3.55
    shape(0,height/2,0,w,height,h,0x9aacba)
    shape(0,.58,0,w+.03,.24,h,0x137b85)
    if(h<1){
     shape(0,.61,0,w+.05,.17,.1,yellow)
     if(Math.round(Math.atan2(4-z,x)*48/Math.PI)%6===0){
      shape(0,1.6,0,w+.05,.45,.43,0x154c5c)
      for(const d of [-1,1])shape(0,1.6+d*.07,0,w+.075,.11,.16,yellow)
     }
    }
   }else{
   shape(0,1.1,0,w,2.2,h,0xacbccc)
   shape(0,.74,0,w+.02,.2,h+.02,0xffb520)
   shape(0,2.2,0,w+.03,.08,h+.03,0x465665)
  }
  }
  if(kind==='round'||kind==='post'){
   const post=kind==='post',height=post?.91:2.55
   shape(0,height/2,0,w,height,w,post?yellow:0xc3cbd1,cylinder)
   for(const f of [.32,.72])shape(0,height*f,0,w+.014,.105,w+.014,post?black:yellow,cylinder)
   shape(0,.06,0,w+.02,.12,w+.02,black,cylinder)
  }
  if(kind==='bed'){
   shape(0,.26,0,w,.52,h,0xbbab91)
   shape(0,.55,0,w*.95,.09,h*.95,0x4b653e)
   const n=Math.ceil(h/.58)
   for(let k=0;k<n;k++)shape(0,.72,(k+.5)*h/n-h/2,w*.48,.36,h/n*.6,k%2?0x4f8e51:0x72a94b,ball)
  }
  if(kind==='stop'){
   shape(0,.08,0,w,.16,h,black)
   for(const k of [-1,0,1])shape(0,.09,k*h*.34,w+.006,.16,h*.15,yellow)
  }
  if(kind==='curb'){
   const n=Math.ceil(h)
   for(let i=0;i<n;i++)shape(0,.12,(i+.5)*h/n-h/2,w,.24,h/n,i%2?black:yellow)
  }
  for(let i=first;i<parts.length;i++){parts[i].rotateY(t);if(hill)parts[i].rotateX(Math.atan(.1));parts[i].translate(x,elevation(x,z),z)}
 }
 if(!slope)for(const s of [-1,1]){
  shape(14*s,.015,4,.08,.01,24,0xe5b452)
  shape(0,.015,4+s*12,28,.01,.08,0xe5b452)
 }
 flush();renderer.shadowMap.needsUpdate=true
}
// Track the two rear bumper corners, measured by rear-axle travel.
const ribbon=new T.BufferGeometry()
const coords=new T.BufferAttribute(new Float32Array(3600),3)
const shades=new T.BufferAttribute(new Float32Array(3600),3)
ribbon.setAttribute('position',coords);ribbon.setAttribute('color',shades)
const paths=new T.Mesh(ribbon,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
paths.frustumCulled=false;scene.add(paths)
let lastTurn
function lines(turn){
 if(turn===lastTurn)return
 lastTurn=turn
 let count=0
 function point(d,x){
  const p=advance({x:0,z:0,t:0},d,turn)
  return [p.x+x*Math.cos(p.t)+1.1*Math.sin(p.t),.061,p.z-x*Math.sin(p.t)+1.1*Math.cos(p.t)]
 }
 function strip(d,end,x,y,hex){
  const c=new T.Color(hex),a=point(d,x),b=point(d,y),u=point(end,x),v=point(end,y)
  for(const p of [a,b,u,b,v,u]){coords.setXYZ(count,...p);shades.setXYZ(count++,c.r,c.g,c.b)}
 }
 for(let i=0;i<80;i++){
  const d=i*.05,col=i<10?0xff413d:i<30?0xffd52a:0x13ff98
  for(let s of [-1,1])strip(d,d+.05,.9*s-.045,.9*s+.045,col)
  if([9,29,59].includes(i))strip(d,d+.065,-.9,.9,col)
 }
 coords.needsUpdate=shades.needsUpdate=true;ribbon.setDrawRange(0,count)
}
const rearCtx=document.getElementById('rear').getContext('2d')
function render({x,z,t},turn,rear,guides=true,pitch=[.27,.27],yaw=[0,0],headYaw=0,outside=false,cue=null){
 const y=elevation(x,z),grade=Math.atan(elevation(x-Math.sin(t),z-Math.cos(t))-y)
 lines(turn);paths.position.set(x,y,z);paths.rotation.set(grade,t,0,'YXZ');paths.visible=guides
 let W=world.clientWidth,H=world.clientHeight,p=Math.min(devicePixelRatio,1.6)
 if(world.width!==Math.floor(W*p)||world.height!==Math.floor(H*p))renderer.setSize(W*p,H*p,false)
 body.position.set(x,y,z);body.rotation.set(grade,t,0,"YXZ")
 function view(dx,dz,angle,pitch,fov,w,h,bottom=0){
 cam.position.set(x+dx*Math.cos(t)+dz*Math.sin(t),1.41+y-dz*Math.tan(grade),z+dz*Math.cos(t)-dx*Math.sin(t))
 cam.rotation.set(-pitch+grade*Math.cos(angle),t+angle,0,'YXZ');cam.fov=fov;if(!cam.view?.enabled)cam.aspect=w/h;cam.updateProjectionMatrix()
 renderer.setViewport(0,bottom,w,h);renderer.render(scene,cam)
 }
 exterior.visible=false
 hood.visible=false
 cabin.visible=false
 body.visible=true
 mirrors.forEach((ctx,i)=>{
 let a=ctx.canvas,s=i?1:-1,w=Math.floor(a.clientWidth*p),h=Math.floor(a.clientHeight*p)
 if(a.width!==w||a.height!==h){a.width=w;a.height=h}
 let f=56,ang=Math.atan(w/h*Math.tan(f*Math.PI/360))
 view(s*1.12,-2.75,Math.PI+s*(ang-.205+yaw[i]),pitch[i],f,w,h)
 ctx.drawImage(world,0,world.height-h,w,h,0,0,w,h)
 if(cue?.side===s){
  // Project before the canvas is mirrored by CSS, using this mirror's camera.
  const pts=[cue.from,cue.to].map(q=>new T.Vector3(q.x,.04,q.z).project(cam))
  if(pts.every(q=>Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<=1)){
   const [[u,v],[m,n]]=pts.map(q=>[(q.x+1)*w/2,(1-q.y)*h/2])
   const r=Math.max(2,h*.018)
   ctx.save();ctx.lineCap='round'
   if(cue.lineEnd){
    // Extend the painted entrance line through the bodywork to the hidden wheel.
    const q=new T.Vector3(cue.lineEnd.x,.04,cue.lineEnd.z).project(cam)
    ctx.save();ctx.strokeStyle='#ffb135';ctx.lineWidth=r*.6;ctx.setLineDash([r,r])
    ctx.beginPath();ctx.moveTo(m,n);ctx.lineTo((q.x+1)*w/2,(1-q.y)*h/2);ctx.stroke();ctx.restore()
   }
   ctx.strokeStyle='#102333';ctx.lineWidth=r*2
   ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(m,n);ctx.stroke()
   ctx.strokeStyle='#fff';ctx.lineWidth=r*.75;ctx.stroke()
   for(const [a,b,col] of [[u,v,'#72f3cf'],[m,n,'#ffb135']]){
    ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()
    ctx.strokeStyle='#102333';ctx.lineWidth=r*.4;ctx.stroke()
   }
   ctx.restore()
  }
 }
 })
 body.visible=false
 if(rear){
  const a=rearCtx.canvas,w=a.width=Math.floor(a.clientWidth*p),h=a.height=Math.floor(a.clientHeight*p)
  view(0,.88,Math.PI,.77,92,w,h)
  rearCtx.drawImage(world,0,world.height-h,w,h,0,0,w,h)
 }
 paths.visible=false
 cabin.position.copy(body.position);cabin.rotation.copy(body.rotation)
 cabin.visible=!outside&&Math.abs(headYaw)>.01
 const portrait=innerWidth<=innerHeight
 if(outside){
  exterior.position.copy(body.position);exterior.rotation.copy(body.rotation);exterior.visible=true
  const azimuth=t+headYaw,focusX=x-1.3*Math.sin(t),focusZ=z-1.3*Math.cos(t)
  cam.position.set(focusX+4*Math.sin(azimuth),y+7.5,focusZ+4*Math.cos(azimuth))
  cam.lookAt(focusX,y+.65,focusZ)
  cam.fov=rear?82:portrait?72:61
  cam.setViewOffset(world.width,world.height*(rear?1.03:portrait?.84:.78),0,0,world.width,world.height)
  // Keep garage roofs and beams out of the elevated view.
  ceilingCut.constant=y+2.7
  renderer.clippingPlanes=[ceilingCut]
  renderer.setViewport(0,0,world.width,world.height)
  renderer.render(scene,cam)
  renderer.clippingPlanes=[]
  cam.clearViewOffset()
  return
 }
 hood.position.copy(body.position);hood.rotation.copy(body.rotation);hood.visible=true
 const height=Math.round(world.height*(portrait?.59:.72))
 // Extend the original field of view down behind the controls.
 cam.setViewOffset(world.width,height,0,0,world.width,world.height)
 view(eye.x,eye.z,headYaw+(slope&&z<9?.19:0),portrait?.11:.18,portrait?78:56,world.width,world.height)
 cam.clearViewOffset()
}
const sky=new T.Mesh(new T.SphereGeometry(130,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying float h;void main(){h=position.y/130.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.95,1.),vec3(.22,.63,.97),smoothstep(.0,.50,h)),1.);}'}))
scene.add(sky)
const mirrors=['ml','mr'].map(id=>document.getElementById(id).getContext('2d'))

return {layout,render}
}
