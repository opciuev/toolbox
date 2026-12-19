const fs=require('fs'),assert=require('assert')
const build=require('esbuild')
function moduleFor(name){return new Function('module',build.buildSync({entryPoints:[name],bundle:true,write:false,format:'cjs'}).outputFiles[0].text+';return module.exports')({})}
const imports={...moduleFor("coaching.js"),...moduleFor("steering.js"),...moduleFor('demo.js'),...moduleFor('courses.js'),...moduleFor('lot.js'),...moduleFor('planner.js')}
const physics='const {'+Object.keys(imports).join(',')+'}=imports;'

const code=fs.readFileSync('main.js','utf8')
const dummy={classList:{add(){},remove(){},toggle(){}},querySelector(){return {}}}
new Function('imports','document','layout','assert','invalidateAI','faceFront',physics+code.slice(code.indexOf('const $'),code.indexOf('function info'))+`
const mirrorOnly=false,flat=false,chat={reset(){}}
function setRear(open){rear=open}

let count=0
for(par of [false,true])for(s of [1,-1])for(mode of (par?[0,1,2,3,4]:[0,1,2,3])){
 start()
 for(const choice of (par?[4.55,5.5,6.45]:slots)){
  start();choose(par?3.25*s:choice,par?choice:4.55)
  const path=findRoute()
  assert(path,'no route '+[par,s,mode,choice])
  const animation=demonstration(pose,path,par?0:5,s)
  const end=animation.sample(animation.total)
  assert(inside(end.pose,goal)&&end.turn===0)
  for(const {wheel,len,dir} of path){
   for(let j=0;j<120;j++){
    pose=advance(pose,len*dir/120,wheel)
    assert(!collision(pose),[par,s,mode,choice,collision(pose)])
   }
  }
  turn=0;assert(arrived());count++
 }
 start();refresh();controls.set('go','go')
 for(let i=0;i<150;i++){update(.016);advice()}
 assert(speed>0&&!stopped&&travel>=0)
 assert(route?.length,'missed turn recovery '+[par,s,mode])
 console.log(par,s,mode,advice()[0])
}
console.log(count,'routes and 18 missed turn checks passed')
`)(imports,{querySelectorAll:()=>[],getElementById:()=>dummy},()=>{},assert,()=>{},()=>{})
