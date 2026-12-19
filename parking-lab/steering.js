// Positions are measured from centre. A change can span both locks (three turns).
const side=n=>n>0?'右':'左'
export function amount(n){
 return Math.round(Math.abs(n)*1000)/1000+' 圈'
}
export const atLock=n=>Math.abs(n)===1.5
export function position(n){
 if(atLock(n))return side(n)+'打死'
 return n?side(n)+'打 '+amount(n):'已回正'
}
export function instruction(from,to){
 const delta=to-from
 if(Math.abs(delta)<.001)return '保持方向'
 const prefix='向'+side(delta)
 if(!to)return prefix+'回 '+amount(delta)+'，回正'
 if(from*to>0&&Math.abs(to)<Math.abs(from))return prefix+'回 '+amount(delta)
 if(atLock(to))return Math.abs(delta)>=2?prefix+'打 '+amount(delta)+'，打死':position(to)
 return prefix+'打 '+amount(delta)
}

// The wheel shows its absolute position, never the remaining hand travel.
export function wheelArcPercent(turn){
 const n=Math.abs(turn)
 // Keep a complete ring at centre and at exactly one turn.
 return n===0?100:(n>1?n-1:n)*100
}
export function wheelColor(turn){
 const n=Math.abs(turn)
 if(!n)return '#63ebaf'
 if(n<.5)return '#67e6ef'
 if(n<1)return '#64b5ff'
 if(n<1.5)return '#ffcf52'
 return '#ff856d'
}
