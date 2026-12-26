import {tightParking,tightLessons} from './tight-parking'
import {obj,center,axle,world,local} from './lot'
import {advance,inside} from './planner'
const pi=Math.PI,a=40*pi/180,b=(3.25-8*(1-Math.cos(a)))/Math.sin(a)
export const alleyLessons=[10,22,42,39,40,11,41]
export const flipTight=id=>tightLessons.includes(id)&&id<=46
export const tailLessons=[50,49,51]
export const randomLessons=[...tailLessons,52]
// The entrance corner is measured across the car axis until the rear axle
// reaches the mouth. Then compare the tyre edge with the actual side line.
const tyreEdge=.89,tyreCentre=.76
export function mirrorCue(p,bay,side){
 const x=bay.x+side*bay.w/2,mouth=bay.z-bay.h/2
 const hub=world(p,side*tyreCentre,0)
 const tyre=world(p,side*tyreEdge,0)
 if(Math.abs(hub.z-mouth)<.18&&Math.abs(hub.x-bay.x)<bay.w/2){
  return {side,gap:hub.z-mouth,kind:'mouth',from:hub,to:{x:hub.x,z:mouth},lineEnd:{x,z:mouth}}
 }
 if(tyre.z>=mouth){
  const gap=side*(x-tyre.x)
  return {side,gap,kind:'wheel',from:tyre,to:{x,z:tyre.z}}
 }
 const to={x,z:mouth},corner=local(to,p),gap=side*corner.x-.9
 return {side,gap,kind:'corner',from:world(p,side*.9,corner.z),to}
}
function mirrorEntry(){
 const mode=Math.floor(Math.random()*4),wheel=mode===0?1.25:1.5
 const radius=1/advance({x:0,z:0,t:0},1,wheel).t
 let angle,alignedZ
 if(mode===3){
  angle=(12+Math.random()*5)*pi/180
  alignedZ=2.35+.06+Math.random()*.1+(radius-tyreCentre)*Math.sin(angle)
 }else if(mode===2){
  const gap=.05+Math.random()*.07
  angle=Math.acos((radius-1.2+gap)/(radius-tyreEdge))
  alignedZ=2.4+Math.random()*.17+radius*Math.sin(angle)
 }else{
  angle=((mode===0?40:48)+Math.random()*5)*pi/180
  const gap=mode===0 ? .08+Math.random()*.09 : .72+Math.random()*.23
  alignedZ=2.35+(radius-.9-gap-(radius-1.2)*Math.cos(angle))/Math.sin(angle)
 }
 const arc=radius*angle
 return {p:advance({x:0,z:alignedZ,t:0},-arc,wheel),path:[[wheel,arc],[0,6.1-alignedZ]]}
}
// Vary depth and lateral offset while retaining a known recovery path.
function randomRecovery(){
 const degrees=5+Math.random()*26,angle=degrees*pi/180
 const forward=degrees<13&&Math.random()<.45
 const wheel=forward?1:degrees<9?-.5:degrees<14?-1:degrees<18?-1.25:-1.5
 const pull=degrees>20?4*Math.tan(angle/2)-.22+Math.random()*.17:0
 const z=(degrees>17?3.16:3.45)+Math.random()*.22
 return {angle,wheel,z,pull}
}
// Horizontal distance from each rear bumper corner to its bay line.
export function rearGaps(p,bay){
 return [-1,1].map(side=>{
  const corner=world(center(p),side*.9,2.2)
  const cm=Math.round((bay.w/2-side*(corner.x-bay.x))*100)
  return {corner,cm,side}
 })
}
export const reversible=id=>tailLessons.includes(id)||id<=6||id===12||flipTight(id)||alleyLessons.includes(id)
export const sideText=(text,id,side)=>side<0&&reversible(id)?text.replace(/[左右]/g,v=>v==='左'?'右':'左'):text
export const lessons=[
 ['侧方位','左侧花坛 · 窄路','右侧前后夹车。车尾切入时看左前角与花坛，反打时看右前角和前车。','窄路'],
 ['侧方位','前后夹车','判断开始转向的位置，留出车头摆动空间。','进阶'],
 ['侧方位','单车参照','先练绕过前车的车尾，再观察车身与路沿是否平行。','基础'],
 ['侧方位','空位靠边','观察两侧后视镜，熟悉转向、回正、反打的顺序。','基础'],
 ['侧方位','仅有后车','留意车尾与后车的距离，别只顾着看路沿。','基础'],
 ['入库','垂直倒库','车位宽 2.4 米，对面有墙。直退后转弯，看近侧邻车和外摆的车头。','进阶'],
 ['入库','斜列倒库','两侧邻车间距有限。从通道直退，判断向右打方向的时机。车身与斜线平行后回正，倒入两车之间。','进阶'],
 ['入库','车头驶入','前进驶入垂直车位，控制内侧后轮与邻车的距离。','进阶'],
 ['出库','侧方位出库','先确认周围环境，再观察前车车尾，分段转出并回到车道。','进阶'],
 ['出库','两车之间出库','向前开出车位，等后轮有足够空间再转弯。','进阶'],
 ['转弯掉头','3.13 米窄巷 · 直角弯','过直角路口时看内侧后轮，也要给外侧车头留出空间。','进阶'],
 ['转弯掉头','6.7 米路宽 · 多把掉头','两墙之间无法一把掉头。示范分五段交替前进、倒车。每次先确认哪一端余量小，再停稳换向。','挑战'],
 ['入库','斜列正入','沿通道前进，向右转入斜位。留意右后轮与邻车的间距，对正后回正。','进阶'],
 ['地下车库','商场螺旋下坡','沿左弯下行 270°，靠近出口时回正，驶入 B2 终点框。注意内侧后轮和外侧车头。模拟场景。','挑战'],
 ['地下车库','双柱夹位','从通道摆头，倒进两柱之间。先看近柱，再看另一侧车角，最后检查后墙。','进阶'],
 ['地下车库','尽头靠墙出库','驶出两车之间的车位，避开前墙，右转进入通道。','进阶'],
 ['楼顶车场','螺旋上坡 · 楼顶停车','从有顶弯道向上绕行 270°，驶入露天层。出口回正后停入 RF 车位。模拟场景。','挑战'],
 ['看点与车感','车头偏左 · 倒车调直','比较右侧前后角到边线的距离。车头偏左时，倒车向左修正，接近平行时回正。','基础'],
 ['看点与车感','车头偏右 · 前进调直','车头偏右时，在有空间的情况下向左前进修正。边线平行后回正。','基础'],
 ['看点与车感','调镜 · 门把手参照','点「辅助」试调左右镜。前门把手为黄，后门把手为白。看把手和边线的相对变化，再用测距核对。','基础'],
 ['地下车库','柱位车头正入','前进绕过柱角再摆正，留意内侧后轮。','挑战'],
 ['入库','上坡停车','沿坡面驶入车位，控制前杠与墙的距离。只练位置，不模拟手刹和溜车。','进阶'],
 ['转弯掉头','老小区 · 交错停车','右侧第一辆车挡路，前方左侧又停了一辆。先从左边过，等车尾让开再向右错位，注意右前角与墙。','挑战'],
 ['入库','驾驶侧开门余量','车位左侧有邻车，尝试把车停得稍靠右。到位后核对驾驶侧空隙，实际开门还受车门尺寸影响。','进阶'],
 ['出库','车库口被挡','出口右侧被横停车辆占用，先向左偏移再回正，通过缺口。','挑战'],
 ['入库','无标线停车','对照两辆邻车的方向和车尾，在中间倒入。练习时隐藏车位，复盘时显示参考框。','挑战'],
 ['看点与车感','确认车距 · 前保险杠','慢速接近前车。先估计两车保险杠之间的间隙，停车点「测距」核对。画面中的机盖边缘不能代表前杠。','基础'],
 ['看点与车感','障碍物测距','右侧有立柱，后方有墙。试着判断最近的障碍在哪一侧，停车后测距核对。','基础'],
 ['看点与车感','向右平移','车身平行但偏左。前进向右打，反打摆平，再回正倒回车位。','进阶'],
 ['看点与车感','向左平移','车身平行但偏右。前进向左打，反打摆平，再回正倒回车位。','进阶'],
 ['出库','贴柱出库','右侧有柱，先直行让后轮通过柱位，再向右转出。','进阶'],
 ['侧方位','入位后 · 右边还很空','车身已经平行，离右侧路沿还远。先看前后空隙，再分两次向右挪，比较每一步离路沿的距离。','纠偏'],
 ['看点与车感','左后角太近 · 退车调直','左后角窄、左前角宽。确认左前角有空间，向右小打倒车，前后间距接近时回正。','纠偏'],
 ['入库','两车之间 · 斜摆倒库','从通道驶近右侧空位。先找能摆开车头的位置，再停稳换挡。倒入时兼顾两侧车角，车身与边线平行后回正。','基础'],
 ['地下车库','断头路 · 最后一格','尽头的墙挡住了越过车位的路线。已在通道入口调好朝向，练习倒进尽头、绕开邻车，再靠墙摆正。','挑战'],
 ['地下车库','对面是墙 · 分两把入库','通道不足以照搬大角度斜摆。小幅摆头，倒到库口，再前进修正角度。每次换向前停稳并重新看四周。','挑战'],
 ['出库','侧方被夹 · 先争取空间','前车离得近，后方还有余量。先量两头间距，判断能退多少。驶出时看前车后角，也要看车尾和路沿。','进阶'],
 ['出库','车头朝里 · 倒出有横车','两侧有车，通道对面还有横停车辆。过早转会扫到邻车，退得太远又会逼近横车。找出能转向的区间。','挑战'],
 ['地下车库','入库一半 · 左后角贴柱','接手一辆斜着入库的车。先判断继续倒会不会更贴柱，再利用前方空间调整。车头摆动时别漏看右侧邻车。','纠偏'],
 ['窄巷','窄路遇车 · 倒进让车口','前方有车，直退仍会挡道。向右后方退进凹位，别让左前角扫墙。停稳后检查车头是否还伸在通道里。对向车静止。','挑战'],
 ['窄巷','4.65 米巷 · 倒进院门','院门净宽 2.6 米。对墙挡住车头，门柱限制车尾。找出能换向的位置，分几次把车身摆正再退入院内。','高难'],
 ['侧方位','6 米短位 · 对面有墙','车长 4.4 米，前后总共只多 1.6 米。先看外摆的车头，再看前车后角和路沿。车尾进位后，还要在两车之间挪正。','高难'],
 ['窄巷','走错路 · 原路倒出','没有掉头空间。沿两辆错开停放的车之间倒回入口。看车尾能否绕过车角，也看车头会不会扫墙。','高难'],
 ['窄路停车','4.6 米窄路 · 夹位倒库','对面是墙，两侧邻车只留 2.6 米。车头摆不开时，先把车尾送进库口，再往前拉正。','高难'],
 ['窄路停车','对面有墙 · 夹位出库','从刚才的夹位开出来。太早转会蹭邻车，太晚转就顶墙。先看车头能走多远，再分次换向。','高难'],
 ['窄路停车','3.25 米通道 · 短位侧方','前后车只留 5.8 米，外侧是墙。倒车时既要让车头绕过前车，又不能让外侧车角扫墙。','高难'],
 ['窄路停车','前后被夹 · 侧方挪出','车头车尾各余 70 厘米。先看后车，再小幅前后挪动。车头能绕开前车后，仍要检查外侧墙。','高难'],
 ['靠墙停车','右墙左柱 · 留出开门位','右边是墙，左侧有柱子和邻车。模拟目标为左侧至少留 55 厘米，右侧至少留 18 厘米。','高难'],
 ['靠墙停车','贴墙出库 · 绕柱转弯','右边贴墙，左前方有柱子。先直行让车尾离开角落，再分段转出，注意车头对面的墙。','高难'],
 ['半库调直','半库纠偏 · 随机练习','车尾已经进库，自己看镜子调直。卡住时点「怎么调」看下一步。','随机'],
 ['倒车入库','从库外倒入 · 随机练习','从通道开始，自己找打方向和回正的位置。倒到一半歪了，点「怎么调」。','随机'],
 ['后视镜','看库角和后轮 · 随机练习','点后视镜放大，看库角开口宽窄、后轮离侧线或库口横线多远。「两指」只作目测参照，调镜和画面大小都会影响观感。','随机'],
 ['开门空间','斜停给车门留空间','左边是墙，右后有柱。整车停进黄线内，回正方向盘，给左前门留出 45° 开门空间。虚线是参考，绿色扇形表示能开，红色表示受阻。','随机']
]
export function course(id,endWall=false,side=1){
 const items=[],wall=(x,z,w,h)=>items.push(obj('wall',x,z,0,w,h))
 let p,path
 if(id===52){
  // The rear column limits a parallel shift toward the passenger side.
  const target=obj('ego',.18+Math.random()*.025,5,-(.115+Math.random()*.025))
  const straight=1.9+Math.random()*.7,arc=.65+Math.random()*.6
  p=advance(advance(axle(target),-straight,0),-arc,-1)
  path=[[-1,arc],[0,straight]]
  wall(-1.68,4.9,.28,6.2)
  items.push(obj('pillar',1.4,6.94,0,.74,.78),obj('car',2.68,4.2))
  wall(0,7.9,8,.22)
 }else if(id===51){
  ({p,path}=mirrorEntry())
  for(const x of [-2.5,2.5])items.push(obj('car',x,5))
  wall(0,7.85,14,.2)
 }else if(id===50){
  // Reverse the approach from a straightened car just inside the bay.
  const angle=(62+28*Math.random())*pi/180,straight=.5+1.55*Math.random()
  const alignedZ=3.38+.48*Math.random()
  p=advance(advance({x:0,z:alignedZ,t:0},-4*angle,1.5),-straight,0)
  path=[[0,straight],[1.5,4*angle],[0,6.1-alignedZ]]
  for(const x of [-2.5,2.5])items.push(obj('car',x,5),obj('bay',x,5,0,2.4,5.3))
  wall(0,-4.5,24,.2);wall(0,7.85,14,.2)
 }else if(id===49){
  const {angle,wheel,z,pull}=randomRecovery()
  // Work backwards from a centred axle, including the initial pull-out if needed.
  const distance=-angle/advance({x:0,z:0,t:0},1,wheel).t
  const alignedZ=z-pull*Math.cos(angle)+distance*Math.sin(angle)/angle
  p=advance(advance({x:0,z:alignedZ,t:0},-distance,wheel),pull,0)
  path=[[wheel,distance],[0,6.1-alignedZ]]
  if(pull)path.unshift([0,-pull])
  for(const x of [-2.5,2.5])items.push(obj('car',x,5))
  wall(0,7.85,10,.2)
 }else if(tightLessons.includes(id)){
  ({p,path}=tightParking(id,items))
 }else if(id>=2&&id<=4){
  p={x:0,z:6.6-8*Math.sin(a)-b*Math.cos(a)-1.75,t:0}
  path=[[0,1.75],[1.5,4*a],[0,b],[-1.5,4*a]]
  if(id!==3)items.push(obj('car',3.25,id===2?-1.05:11.6))
  items.push(obj('curb',4.85,4,0,.26,24))
 }else if(id===0||id===1){
  p={x:0,z:6.6-8*Math.sin(a)-b*Math.cos(a)-1.75,t:0}
  path=[[0,1.75],[1.5,4*a],[0,b],[-1.5,4*a],[0,-.85]]
  items.push(obj('car',3.25,-.88),obj('car',3.25,10.15),obj('curb',4.66,4,0,.26,24))
  if(id===0)items.push(obj('bed',-2.65,4,0,1.1,24))
 }else if(id===5){
  p={x:5.75,z:-.3,t:-pi/2}
  path=[[0,1.75],[1.5,2*pi],[0,1.9]]
  for(const x of [-2.4,2.4])items.push(obj('car',x,4.55),obj('bay',x,4.5,0,2.4,5.3))
  wall(0,-2.6,28,.24);wall(0,7.42,28,.24)
 }else if(id===22||id===42){
  // Staggered parking: each obstruction closes the other half of the lane.
  const bend=(wheel,x)=>{
   const r=2.7/Math.tan(wheel/1.5*Math.atan(2.7/4))
   return r*Math.acos(1-x/(2*r))
  }
  const first=bend(.5,.48),second=bend(.75,1.56)
  p={x:-.3,z:14.55,t:0}
  path=[[-.5,-first],[.5,-first],[0,-5.69],[.75,-second],[-.75,-second],[0,-.69]]
  for(const x of [-2.52,2.52])wall(x,4,.2,24)
  items.push(obj('car',1.27,6.7),obj('car',-1.27,-5,pi))
  if(id===42){
   wall(0,-7.8,4.84,.2)
   for(const [wheel,d] of path)p=advance(p,d,wheel)
   path=path.reverse().map(([wheel,d])=>[wheel,-d])
  }
 }else if(id===39){
  const radius=2.7/Math.tan(.5*Math.atan(2.7/4)),arc=radius*Math.acos(1-2.35/(2*radius))
  p={x:0,z:1.25,t:0}
  path=[[0,1.1],[.75,arc],[-.75,arc],[0,.65]]
  wall(-1.82,4,.2,24);wall(1.42,-2.95,.2,10.1)
  wall(3.66,7.6,.2,11);wall(2.44,13.2,2.64,.2)
  items.push(obj('car',0,-5.35,pi))
 }else if(id===40){
  p={x:0,z:7.7,t:0}
  path=[[0,-3],...[-10,37,-10,25,-8].map(deg=>[Math.sign(deg)*1.5,deg*pi/45]),[0,5.4]]
  for(const [wheel,d] of [...path].reverse())p=advance(p,-d,wheel)
  wall(0,-2.35,26,.2)
  for(const sign of [-1,1]){
   wall(sign*7.15,2.5,11.7,.2)
   wall(sign*1.4,5.8,.2,6.4)
  }
  wall(0,9.15,3,.3)
 }else if(id===41){
  p={x:0,z:6.1,t:0}
  path=[[0,1.8],[1.5,48*pi/45],[-1.5,37*pi/45],[1.5,-5*pi/45],[-1.5,6*pi/45],[0,-.55]]
  for(const [wheel,d] of [...path].reverse())p=advance(p,-d,wheel)
  items.push(obj('car',0,-.2),obj('car',0,10.2),obj('curb',1.44,4,0,.24,24))
  wall(-4.82,4,.2,24)
 }else if([14,23,25,33,34,35,38].includes(id)){
  // Construct the approach backwards so the marked bay stays fixed.
  const end=id===34,posts=id===14
  path=[[0,-3],[-1.5,-pi],[1.5,pi],[0,4.8]]
  if(end)path=[[0,3],[-1.5,2*pi],[0,4.8]]
  if(id===35)path=[[0,-2],[-1.5,-pi/3],[1.5,pi],[-1.5,-2*pi/3],[0,5.85]]
  if(id===38)path=[[-1.5,-1.5],[0,3.4]]
  if(id===25)path=[[0,2.2],[1.5,2*pi],[0,4.8]]
  if(posts)path=[[0,-2],[-1.5,-pi],[1.5,pi],[0,5.6]]
  p={x:0,z:5.6,t:0}
  for(const [wheel,d] of [...path].reverse())p=advance(p,-d,wheel)
  const left=({14:2.55,23:2.62,25:2.23,33:2.4,34:2.35,35:3.05,38:3.35})[id]
  items.push(obj('car',-left,posts?4.8:4.55))
  if(end)wall(1.46,1,.32,14)
  else items.push(obj('car',posts?2.65:id===38?2.85:2.28,id===25?4.2:posts?4.8:4.55))
  if(posts)for(const x of [-1.51,1.51])items.push(obj('pillar',x,2.1))
  if(id===35)wall(0,-3.92,26,.25)
  if([25,33,34].includes(id))wall(0,-5.48,28,.25)
  if(posts)wall(0,-6.2,28,.25)
  if(id===38)items.push(obj('pillar',-2.05,4.9))
  wall(0,7.35,20,.25)
 }else if(id===36){
  p={x:3.25,z:6.6,t:0}
  path=[[0,1.25],[-1.5,-4*a],[0,-b],[1.5,-4*a],[0,-1.75]]
  items.push(obj('car',3.25,.32),obj('car',3.25,11.5),obj('curb',4.85,4,0,.26,24))
 }else if(id===37){
  p={x:0,z:3.45,t:pi}
  path=[[0,2.9],[1.5,2*pi],[0,-3.2]]
  for(const x of [-2.85,2.65])items.push(obj('car',x,x>0?4.95:4.55))
  items.push(obj('car',-3.6,-5.6,pi/2))
  wall(0,7.35,20,.25)
 }else if(id===31){
  const d=.94
  p={x:3.25-16*(1-Math.cos(d/4)),z:6.6,t:0}
  path=[[1.5,-d],[-1.5,-d],[1.5,d],[-1.5,d]]
  items.push(obj('car',3.25,-1.05),obj('car',3.25,11.6),obj('curb',4.85,4,0,.26,24))
 }else if(id===17||id===18||id===32){
  const d=id===18?-1:1,k=id===32?-1:1
  p={x:0,z:4-4*d,t:k*d*.16}
  path=[[-.75*k,d*.16*2.7/Math.tan(.5*Math.atan(2.7/4))],[0,d*3]]
  items.push(obj('line',1.55,4,0,.1,17),obj('line',-1.55,4,0,.1,17))
 }else if(id===19||id===27){
  p={x:0,z:-1,t:0};path=[[0,6.1]]
  if(id===27)items.push(obj('pillar',1.53,2),obj('wall',0,7,Math.PI/2,.2,8))
  else{
   items.push(obj('car',-3,4),obj('car',3,4))
   if(id===19)for(const x of [-1.55,1.55])items.push(obj('line',x,3,0,.1,16))
  }
 }else if(id===20){
  const level=course(7)
  level.items.push(obj('pillar',-1.62,2.3),obj('pillar',1.62,2.3),obj('wall',0,7.5,0,11,.3))
  return level
 }else if(id===21||id===26){
  p={x:0,z:10,t:0};path=[[0,-7]]
  if(id===26)items.push(obj('car',0,-3.7))
  else{wall(0,-1.5,10,.3);for(const x of [-2.1,2.1])items.push(obj('curb',x,4,0,.2,16))}
 }else if(id===24){
  p={x:0,z:11,t:0};path=[[-1.5,-2.4],[1.5,-2.4],[0,-7]]
  wall(-3.62,4,.25,23)
  items.push(obj('car',1.96,.4,pi/2));wall(1.39,9,.2,10)
 }else if(id===28||id===29){
  const sign=id===28?1:-1
  p={x:-sign*.46,z:6,t:0}
  const length=4*Math.acos(1-.46/8)
  path=[[sign*1.5,-length],[-sign*1.5,-length],[0,8*Math.sin(length/4)]]
  items.push(obj('car',-3.1,4.9),obj('car',3.1,4.9))
 }else if(id===30){
  const level=course(9)
  level.items.push(obj('pillar',1.42,4.85))
  return level
 }else if(id===13||id===16){
  const r=7.6,wheel=-1.5*Math.atan(2.7/r)/Math.atan(2.7/4)
  p={x:r,z:5,t:0};path=[[0,-1],[wheel,-r*pi*1.5],[0,-9]]
  for(let j=-3;j<72;j++){
   const t=(j+.5)*pi/48
   for(const radius of [5.35,10.25])items.push(obj('wall',radius*Math.cos(t),4-radius*Math.sin(t),t,.24,radius*pi/48+.035))
  }
  for(const z of [9.35,14.25])wall(6.95,z,13.9,.24)
  wall(13.9,11.8,.2,5)
 }else if(id===15)return course(9, true)
 else if(id===8){
  p={x:3.25,z:6.6,t:0}
  path=[[-1.5,-4*a],[0,-b],[1.5,-4*a],[0,-1.75]]
  items.push(obj('car',3.25,-1.05),obj('car',3.25,11.6),obj('curb',4.85,4,0,.26,24))
 }else if(id===11){
  p={x:2.1,z:10,t:0}
  path=[[0,-3],...[-58,22,-20,22,-58].map(deg=>[Math.sign(deg)*1.5,deg*pi/45]),[0,-4]]
  for(const x of [-3.5,3.5])wall(x,4,.3,24)
 }else if(id===10){
  p={x:-4,z:10,t:0};path=[[0,-4],[1.5,-2*pi],[0,-5]]
  wall(-5.35,7,.24,17);wall(3,-.26,16.46,.24)
  wall(-1.98,10,.24,12);wall(6.07,4,15.86,.24)
 }else if(id===9||id===7){
  p=id===9?{x:0,z:5.65,t:0}:{x:6,z:.55,t:pi/2}
  path=id===9?[[0,-1.1],[1.5,-2*pi],[0,-3]]:[[0,-2],[1.5,-2*pi],[0,-1.1]]
  for(const x of [-3.1,3.1])items.push(obj('car',x,4.8))
 }else if(id===6||id===12){
  // Start parallel to the aisle. Work back from the target using the same axle model as driving.
  const dir=id===6?1:-1,angle=pi/3,heading=side*(-pi/2+dir*angle)
  path=[[0,dir*2.5],[side*1.5,dir*4*angle],[0,dir*(dir===1?3.6:1.5)]]
  p=axle(obj('ego',0,4,heading))
  for(const [wheel,d] of [...path].reverse())p=advance(p,-d,wheel)
  // Adjacent bays share an aisle edge and a perpendicular spacing of one bay width.
  for(const j of [-1,1]){
   const spacing=id===6?2.52:2.78,x=j*spacing/Math.sin(angle)
   items.push(obj('bay',x,4,heading,spacing,5.3),obj('car',x,4,heading))
  }
  for(const z of [id===6?-2.5:-1.7,6.8])items.push(obj('curb',0,z,0,26,.22))
 }else throw new RangeError('Unknown course '+id)
 if(endWall)wall(0,-2,20,.25)
 items.push(center(p))
 for(const [wheel,d] of path)p=advance(p,d,wheel)
 const end=center(p)
 items.push({...obj('bay',end.x,end.z,end.t),target:true})
 if([10,11,22,24,39,40,42].includes(id))items.at(-1).w=2.3
 if(id===52)Object.assign(items.at(-1),{x:0,t:0,side:end.x,tilt:end.t,w:3,h:5.3,driverDoor:true})
 if(id===43||id===45){items.at(-1).w=2.4;items.at(-1).h=id===43?5.3:5.8}
 if(id===47)Object.assign(items.at(-1),{x:-.18,side:.18,w:2.6,h:5.3,minSides:[.38,.12]})
 if([44,46,48].includes(id))items.at(-1).w=2.2
 if(id===39)items.at(-1).w=2.04
 if(id>=2&&id<=4)Object.assign(items.at(-1),{w:2.8,h:7})
 if(id===45)items.at(-1).parallel=true
 if(id===41){items.at(-1).w=2.4;items.at(-1).h=6}
 if(id===31){items.at(-1).w=2.8;items.at(-1).h=7}
 if([14,23,33,34,35,38].includes(id))items.at(-1).w=2.6
 if([5,6,12,25,33,35,...tailLessons].includes(id)){items.at(-1).w=2.4;items.at(-1).h=5.3}
 if(id===23){items.at(-1).x=-.25;items.at(-1).side=.25}
 if(id===25)items.at(-1).unmarked=true
 if(id===0||id===1){items.at(-1).w=2.4;items.at(-1).h=6.6}
 if(side<0&&(id<=5||tailLessons.includes(id)||flipTight(id)||alleyLessons.includes(id))){
  for(const o of items){o.x=-o.x;o.t=-o.t}
  path=path.map(([w,d])=>[-w,d])
 }
 return {items,path:path.map(([wheel,d])=>({wheel,len:Math.abs(d),dir:Math.sign(d)}))}
}
// Follow a known route only while the remaining path is still safe from this pose.
export function remaining(p,initial,path,goal,hit){
 let q=initial,best=.22,rest
 for(let i=0;i<path.length;i++){
  const n=path[i],steps=Math.ceil(n.len/.04)
  for(let j=0;j<=steps;j++){
   const error=Math.hypot(q.x-p.x,q.z-p.z)+2*Math.abs(q.t-p.t)
   if(error<best){best=error;rest=[{...n,len:n.len*(1-j/steps)},...path.slice(i+1)].filter(v=>v.len>.025)}
   if(j<steps)q=advance(q,n.dir*n.len/steps,n.wheel)
  }
 }
 if(!rest)return null
 q=p
 for(const n of rest){
  const steps=Math.ceil(n.len/.065)
  for(let j=0;j<steps;j++){q=advance(q,n.dir*n.len/steps,n.wheel);if(hit(q))return null}
 }
 return inside(q,goal)?rest.map(n=>({...n})):null
}
