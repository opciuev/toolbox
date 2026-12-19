// Positions are measured from centre. A change can span both locks (three turns).
const quarters=['','四分之一圈','半圈','四分之三圈','一圈','一圈又四分之一','一圈半','一圈又四分之三','两圈','两圈又四分之一','两圈半','两圈又四分之三','三圈']
const side=n=>n>0?'右':'左'
export function amount(n){
 const degrees=Math.round(Math.abs(n)*360)
 if(!degrees)return '不到一度'
 const q=Math.round(degrees/90)
 if(degrees%90===0)return quarters[q]
 if(q===0)return degrees+'°'
 if(Math.abs(degrees-q*90)<=10)return '约'+quarters[q]
 const base=Math.floor(degrees/90)
 return base?quarters[base]+'再加'+degrees%90+'°':degrees+'°'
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
