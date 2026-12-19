// Positions are measured from centre. A change can span both locks (three turns).
const halfTurns=['','半圈','一圈','一圈半','两圈','两圈半','三圈']
const side=n=>n>0?'右':'左'
export function amount(n){
 const turns=Math.abs(n)
 const base=Math.floor(turns*2)
 const extra=turns-base/2
 if(extra<.001&&base)return halfTurns[base]
 if(extra>.4)return '接近'+halfTurns[base+1]
 if(!base)return extra<.15?'一点':'小半圈'
 return halfTurns[base]+'多一点'
}
export function position(n){
 return n?side(n)+'打'+amount(n):'已回正'
}
export function instruction(from,to){
 const delta=to-from
 if(Math.abs(delta)<.001)return '保持方向'
 const prefix='向'+side(delta)
 if(!to)return prefix+'回'+amount(delta)+'，回正'
 if(from*to>0&&Math.abs(to)<Math.abs(from))return prefix+'回'+amount(delta)
 return prefix+'打'+amount(delta)+(Math.abs(to)===1.5?'，打满':'')
}

// The wheel shows its absolute position, never the remaining hand travel.
export function wheelColor(turn){
 const n=Math.round(Math.abs(turn)*360)/360
 if(!n)return '#63ebaf'
 if(n<.5)return '#67e6ef'
 if(n<1)return '#64b5ff'
 if(n<1.5)return '#ffcf52'
 return '#ff856d'
}
