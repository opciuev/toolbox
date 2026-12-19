const assert=require('node:assert/strict')
const build=require('esbuild')
function moduleFor(name){return new Function('module',build.buildSync({entryPoints:[name],bundle:true,write:false,format:'cjs'}).outputFiles[0].text+';return module.exports')({})}
const {obj,world,local,edges,overlaps,impact,center,axle,goalFor,solid}=moduleFor('lot.js')
const {inside,advance,plan}=moduleFor('planner.js')
const {sample}=moduleFor('editor.js')
for(const angle of [0,45,90,180,-45,-90]){
 const t=angle*Math.PI/180
 const bay={...obj('bay',0,4,t),target:true,side:.23,shift:-.17},g=goalFor([bay])
 const pos=world(bay,.23,-.17),a=obj('ego',pos.x,pos.z,t),p=axle(a)
 assert(inside(p,g));assert(!inside({...p,t:t+Math.PI},g))
 assert(Math.abs(local(center(p),bay).x-.23)<.0001)
 for(const sign of [-1,1]){
  let q=world(a,sign*1.81,0)
  assert(!overlaps(a,obj('car',q.x,q.z,t)))
  q=world(a,sign*1.79,0)
  assert(overlaps(a,obj('car',q.x,q.z,t)))
  q=world(bay,sign*.75,0)
  assert(Math.min(...edges(obj('ego',q.x,q.z,t),bay))<0)
 }
 const route=plan(advance(p,-3,0),g,()=>false)
 assert(route?.length)
}
for(let i=0;i<9;i++){
 const items=sample(i),g=goalFor(items),me=items.find(o=>o.kind==='ego')
 const hit=p=>impact(center(p),items.filter(solid))
 let p=axle(me);assert(!hit(p))
 const route=plan(p,g,hit)
 assert(route?.length,'no path '+i)
 for(const step of route)for(let j=0;j<80;j++){p=advance(p,step.len*step.dir/80,step.wheel);assert(!hit(p))}
 assert(inside(p,g))
}
console.log('6 orientations and 9 template routes passed')
