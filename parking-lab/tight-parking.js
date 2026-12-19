import {obj} from './lot'
import {advance} from './planner'

export const tightLessons=[43,44,45,46,47,48]
export function pairedLesson(id){
 const i=tightLessons.indexOf(id)
 return i<0?null:tightLessons[i^1]
}

// The parking manoeuvre is shared by both directions. The exit finishes by
// driving down the lane, not by reversing back to the original approach.
export function tightParking(id,items){
 const parallel=id===45||id===46,corner=id===47||id===48,exit=id%2===0
 const wall=(x,z,w,h)=>items.push(obj('wall',x,z,0,w,h))
 const parked=parallel?{x:0,z:6.1,t:0}:{x:0,z:5.6,t:0}
 // At full lock the rear axle travels on a four-metre radius.
 const arc=(steering,degrees)=>[steering*1.5,degrees*Math.PI/45]
 let entry
 if(parallel){
  items.push(obj('car',0,-.1),obj('car',0,10.1),obj('curb',1.51,4,0,.24,24))
  wall(-4.25,4,.2,24)
  entry=[arc(1,48),arc(-1,11),arc(1,-5),arc(-1,16),arc(1,-7),arc(-1,9),[0,-.45]]
 }else if(corner){
  wall(1.28,4.9,.2,5.4);wall(-4.4,7.25,11.16,.2);wall(0,-2.55,26,.2)
  items.push(obj('pillar',-1.85,2.45,0,.54,.54),obj('car',-2.55,5.05))
  entry=[arc(-1,-16),arc(1,55),arc(-1,-19),[0,4.5]]
 }else{
  wall(0,-2.4,28,.2);wall(0,7.35,28,.2)
  for(const x of [-4.6,-2.2,2.2,4.6])items.push(obj('car',x,4.5))
  entry=[arc(-1,-10),arc(1,33),arc(-1,-12),arc(1,26),arc(-1,-9),[0,3.4]]
 }
 const reverse=[...entry].reverse().map(([wheel,d])=>[wheel,-d])
 if(exit){
  const bay=parallel?obj('bay',0,5,0,2.4,5.8):obj('bay',corner?-.18:0,4.5,0,corner?2.6:2.4,5.3)
  items.push(bay)
  return {p:parked,path:[...reverse,[0,parallel?-2.5:-4]]}
 }
 const approach=[0,parallel?1.8:-4]
 let p=parked
 for(const [w,d] of [...reverse,[0,-approach[1]]])p=advance(p,d,w)
 return {p,path:[approach,...entry]}
}
