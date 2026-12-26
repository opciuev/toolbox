(()=>{var je=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var zd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function de(n){return ht("ego",n.x-1.1*Oi(n.t),n.z-1.1*Bi(n.t),n.t)}function gi(n){return{x:n.x+1.1*Oi(n.t),z:n.z+1.1*Bi(n.t),t:n.t}}function Ve(n,t){let e=n.x-t.x,i=n.z-t.z;return{x:e*Bi(t.t)-i*Oi(t.t),z:e*Oi(t.t)+i*Bi(t.t)}}function ge(n,t,e){return{x:n.x+t*Bi(n.t)+e*Oi(n.t),z:n.z-t*Oi(n.t)+e*Bi(n.t)}}function ln(n,t){let e=Ve(n,t),i=Ni(Oi(n.t-t.t)),s=Ni(Bi(n.t-t.t)),r=(t.w-n.w*s-n.h*i)/2,o=(t.h-n.h*s-n.w*i)/2;return[r+e.x,r-e.x,o+e.z,o-e.z]}function mi(n,t){if(Fi(n)&&Fi(t))return Math.hypot(n.x-t.x,n.z-t.z)<(n.w+t.w)/2;if(Fi(n))return mi(t,n);if(Fi(t)){let i=Ve(t,n);return Math.hypot(Math.max(0,Ni(i.x)-n.w/2),Math.max(0,Ni(i.z)-n.h/2))<t.w/2}if(n.kind==="ego"&&t.kind==="stop"){for(let i of[-.76,.76])for(let s of[-1.6,1.1]){let r=ge(n,i,s);if(mi(ht("tire",r.x,r.z,n.t,.23,.52),t))return!0}return!1}function e(i,s){let{x:r,z:o}=Ve(i,s),a=Ni(Oi(i.t-s.t)),l=Ni(Bi(i.t-s.t));return Ni(r)*2>=s.w+i.w*l+i.h*a||Ni(o)*2>=s.h+i.h*l+i.w*a}return!e(n,t)&&!e(t,n)}function ki(n,t){if(Math.min(...ln(n,qa))<-1e-5)return"\u78B0\u5230\u573A\u5730\u8FB9\u754C";let e=t.find(i=>mi(n,i));return e?"\u78B0\u5230"+Qe[e.kind]:""}function Xh(n,t,e,i,s,r,o,a,l){let c=[de(n)];for(let[h,u,d]of i)c.push({...ht("car",h,u),color:d});for(let[h,u]of s)c.push(ht("cone",h,u));for(let[h,u,d,f]of r)c.push(ht("wall",h,u,0,d,f));if(t)c.push(ht("curb",e*4.85,4,0,.26,24));else for(let h=-4;h<=4;h++)o.includes(h*3.1)||c.push(ht("bay",h*3.1,4.55));for(let h of t?[l.x]:o)c.push({...ht("bay",h,a[1],0,a[2],a[3]),target:h===l.x,shift:h===l.x?l.z-a[1]:0});return c}function Yh(n){return ge(n,-.9,-1.45)}function xi(n,t){let e=Yh(n);for(let i=0;i<=45;i++){let s=n.t-i*qh/45,r=ge({...e,t:s},0,Xa/2),o=ht("door",r.x,r.z,s,.08,Xa+.02);if(t.some(a=>mi(o,a)))return!1}return!0}function Ya(n,t,e){let i=Yh(t),s=xi(t,e);n.save(),n.translate(i.x,i.z),n.rotate(-t.t),n.beginPath(),n.moveTo(0,0),n.arc(0,0,Xa,Math.PI/2,Math.PI/2+qh),n.closePath(),n.fillStyle=s?"#46ef9fa6":"#ff593eba",n.fill(),n.setLineDash([]),n.strokeStyle=s?"#70ffb6":"#ff634d",n.lineWidth=.065,n.stroke(),n.restore()}function Vs(n){let t=n.find(e=>e.kind==="bay"&&e.target);return t?{...ge(t,t.side||0,t.shift||0),t:t.t+(t.tilt||0),par:t.parallel||t.h>6,box:t,doorBlocks:t.driverDoor?n.filter(ii):void 0}:null}function Un(n,t,e,i=!1){let{kind:s,x:r,z:o,w:a,h:l,t:c}=t;n.save(),n.translate(r,o),n.rotate(-c);let h=(u,d,f,g,x)=>{n.fillStyle=x,n.fillRect(u-f/2,d-g/2,f,g)};if(n.lineWidth=Math.max(.065,1.3/e),s==="bay")t.target&&h(0,0,a,l,"#246c64"),n.strokeStyle=t.target?"#ffce54":"#9daebf",n.strokeRect(-a/2,-l/2,a,l),t.target&&(t.tilt&&(n.translate(t.side||0,t.shift||0),n.rotate(-t.tilt),n.translate(-(t.side||0),-(t.shift||0))),n.strokeStyle="#bbfff0",n.setLineDash([.24,.13]),n.strokeRect((t.side||0)-.9,(t.shift||0)-2.2,1.8,4.4),n.setLineDash([]),n.fillStyle="#e4fffa",n.font="bold .64px system-ui",n.textAlign="center",n.fillText("\u25B2",t.side||0,(t.shift||0)-1.15));else if(s==="ego"||s==="car"){n.fillStyle=s==="ego"?"#42afff":"#"+(t.color??15299656).toString(16).padStart(6,"0"),n.beginPath(),n.roundRect(-.9,-2.2,1.8,4.4,.3),n.fill(),h(0,-.94,1.47,.73,"#213548"),h(0,1.18,1.44,.5,"#213548");for(let u of[-1,1])h(.57*u,2,.43,.16,"#ff493b"),h(.57*u,-2,.42,.15,"white");n.fillStyle="#fff",n.textAlign="center",n.font="bold .58px system-ui",n.fillText("\u25B2",0,-.74)}else if(Fi(t))n.fillStyle=s==="post"?"#ffb634":"#bdcddd",n.beginPath(),n.arc(0,0,a/2,0,Math.PI*2),n.fill(),n.strokeStyle="#f8c050",n.stroke();else if(s==="bed")h(0,0,a,l,"#bcb7a2"),h(0,0,a*.82,l*.9,"#52945d");else if(s==="stop"){h(0,0,a,l,"#ffbf33");for(let u=-1;u<=1;u++)h(0,u*l*.34,a,l*.15,"#141d24")}else h(0,0,a,l,{cone:"#ff7736",wall:"#acbbca",pillar:"#ffb74b",line:"#ffffff",curb:"#e6bc69"}[s]);i&&(n.strokeStyle="#63eaff",n.lineWidth=2/e,n.strokeRect(-a/2-.12,-l/2-.12,a+.24,l+.24)),n.restore()}function cs(n){let t=e=>e.kind==="bay"?0:e.kind==="line"?1:e.kind==="ego"?3:2;return[...n].sort((e,i)=>t(e)-t(i))}var Oi,Bi,Ni,Qe,Wh,ht,Fi,qa,ii,Xa,qh,si=je(()=>{({sin:Oi,cos:Bi,abs:Ni}=Math),Qe={ego:"\u6211\u7684\u8F66",car:"\u65C1\u8F66",bay:"\u8F66\u4F4D",line:"\u6807\u7EBF",wall:"\u5899\u4F53",pillar:"\u7ACB\u67F1",curb:"\u8DEF\u6CBF",cone:"\u9525\u6876",round:"\u5706\u67F1",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"},Wh={ego:[1.8,4.4],car:[1.8,4.4],bay:[3.1,5.1],line:[.1,3],wall:[.24,4],pillar:[.65,.65],curb:[.25,6],cone:[.4,.4],round:[.65,.65],post:[.24,.24],stop:[.18,1.85],bed:[1.1,2.6]},ht=(n,t,e,i=0,s=Wh[n][0],r=Wh[n][1])=>({kind:n,x:t,z:e,t:i,w:s,h:r});Fi=n=>n.kind==="round"||n.kind==="post";qa=ht("bay",0,4,0,28,24),ii=n=>!["ego","line","bay"].includes(n.kind);Xa=1.15,qh=Math.PI/4});function Kt(n,t,e){let i=Math.tan(e/1.5*Math.atan(.675))/2.7,s=n.t+t*i;return{x:n.x+(i?(Math.cos(n.t)-Math.cos(s))/i:t*Math.sin(s)),z:n.z+(i?(Math.sin(s)-Math.sin(n.t))/i:t*Math.cos(s)),t:s}}function tn(n,t){let e=n.t-(t.t||0);return{...Ve(de(n),{...t,t:t.t||0}),t:Math.atan2(Math.sin(e),Math.cos(e))}}function zi(n,t){return ln(n,t).every((i,s)=>i>=(t.minSides?.[s]??0)-1e-8)}function gn(n,t){let e=tn(n,t);if(t.doorBlocks){let i=de(n);return Math.abs(e.t)<Math.PI/2&&zi(i,t.box)&&!ki(i,t.doorBlocks)&&xi(i,t.doorBlocks)}return Math.abs(e.x)<.26&&Math.abs(e.z)<(t.par?.24:.22)&&Math.abs(e.t)<.055&&(!t.box||zi(de(n),t.box))}function Zh(n,t){let{x:e,z:i}=Ve(n,t),s=i-1.1,r=n.t-t.t,o=Za(Math.atan2(Math.sin(r),Math.cos(r)));return Math.max(Math.hypot(e,s),o*4)+.95*Za(e+Math.sin(r)*Math.min(3,Za(s)*.55))+.45*o}function Jh(n,t,e,i=5200){if(gn(n,t))return[];let s=[],r=new Map;function o(l){let c=s.length;for(;c&&s[c-1>>1].rank>l.rank;)s[c]=s[c-1>>1],c=c-1>>1;s[c]=l}function a(){let l=s[0],c=s.pop();if(s.length){let h=0;for(;h*2+1<s.length;){let u=h*2+1;if(s[u+1]?.rank<s[u].rank&&u++,c.rank<=s[u].rank)break;s[h]=s[u],h=u}s[h]=c}return l}o({p:n,cost:0,rank:0});for(let l=0;s.length&&l<i;l++){let c=a();if(gn(c.p,t)){let d=[];for(;c.prev;)d[0]?.wheel===c.wheel&&d[0].dir===c.dir?d[0].len+=c.len:d.unshift({wheel:c.wheel,dir:c.dir,len:c.len}),c=c.prev;return d}let h=[Math.round(c.p.x*5),Math.round(c.p.z*5),Math.round(c.p.t*18),c.dir].join();if(r.has(h))continue;r.set(h,!0);let u=Zh(c.p,t)<1.8?.26:.52;for(let d of[1,-1])for(let f of[0,1.5,-1.5,.75,-.75]){let g=c.p,x=!1;for(let p=0;p<3;p++)if(g=Kt(g,u*d/3,f),e(g)){x=!0;break}if(x)continue;let m=c.cost+u+(c.dir&&d!==c.dir?2.1:0)+(c.prev&&f!==c.wheel?.36:0);o({p:g,cost:m,rank:m+1.55*Zh(g,t),dir:d,wheel:f,len:u,prev:c})}}return null}var Za,Vi=je(()=>{si();Za=Math.abs});function $h(n){let t=cn.indexOf(n);return t<0?null:cn[t^1]}function Kh(n,t){let e=n===45||n===46,i=n===47||n===48,s=n%2===0,r=(d,f,g,x)=>t.push(ht("wall",d,f,0,g,x)),o=e?{x:0,z:6.1,t:0}:{x:0,z:5.6,t:0},a=(d,f)=>[d*1.5,f*Math.PI/45],l;if(e)t.push(ht("car",0,-.1),ht("car",0,10.1),ht("curb",1.51,4,0,.24,24)),r(-4.25,4,.2,24),l=[a(1,48),a(-1,11),a(1,-5),a(-1,16),a(1,-7),a(-1,9),[0,-.45]];else if(i)r(1.28,4.9,.2,5.4),r(-4.4,7.25,11.16,.2),r(0,-2.55,26,.2),t.push(ht("pillar",-1.85,2.45,0,.54,.54),ht("car",-2.55,5.05)),l=[a(-1,-16),a(1,55),a(-1,-19),[0,4.5]];else{r(0,-2.4,28,.2),r(0,7.35,28,.2);for(let d of[-4.6,-2.2,2.2,4.6])t.push(ht("car",d,4.5));l=[a(-1,-10),a(1,33),a(-1,-12),a(1,26),a(-1,-9),[0,3.4]]}let c=[...l].reverse().map(([d,f])=>[d,-f]);if(s){let d=e?ht("bay",0,5,0,2.4,5.8):ht("bay",i?-.18:0,4.5,0,i?2.6:2.4,5.3);return t.push(d),{p:o,path:[...c,[0,e?-2.5:-4]]}}let h=[0,e?1.8:-4],u=o;for(let[d,f]of[...c,[0,-h[1]]])u=Kt(u,f,d);return{p:u,path:[h,...l]}}var cn,Lr=je(()=>{si();Vi();cn=[43,44,45,46,47,48]});function ri(n){return Math.round(Math.abs(n)*1e3)/1e3+" \u5708"}function hn(n){return _o(n)?Ja(n)+"\u6253\u6B7B":n?Ja(n)+"\u6253 "+ri(n):"\u5DF2\u56DE\u6B63"}function Ze(n,t){let e=t-n;if(Math.abs(e)<.001)return"\u4FDD\u6301\u65B9\u5411";let i="\u5411"+Ja(e);return t?n*t>0&&Math.abs(t)<Math.abs(n)?i+"\u56DE "+ri(e):_o(t)?Math.abs(e)>=2?i+"\u6253 "+ri(e)+"\uFF0C\u6253\u6B7B":hn(t):i+"\u6253 "+ri(e):i+"\u56DE "+ri(e)+"\uFF0C\u56DE\u6B63"}function jh(n){let t=Math.abs(n);return t===0?100:(t>1?t-1:t)*100}function Qh(n){let t=Math.abs(n);return t?t<.5?"#67e6ef":t<1?"#64b5ff":t<1.5?"#ffcf52":"#ff856d":"#63ebaf"}var Ja,_o,Dr=je(()=>{Ja=n=>n>0?"\u53F3":"\u5DE6";_o=n=>Math.abs(n)===1.5});function Nr(n,t,e=""){if(t!==10&&!e.includes("\u76F4\u89D2\u8F6C\u5F2F")&&!e.includes("\u7A84\u5DF7 \xB7 \u76F4\u89D2\u5F2F"))return null;let i=n.find(R=>R.kind==="ego"),s=n.find(R=>R.target);if(!i||!s)return null;let r=n.filter(R=>R.kind==="wall"&&R.h>R.w).sort((R,P)=>Math.abs(R.x)-Math.abs(P.x));if(r.length!==2)return null;let[o,a]=r,l=Math.sign(s.x-i.x),c=vo(l),h={x:o.x-l*o.w/2,z:o.z-o.h/2},u=gi(i),d=u.z-s.z-4;if(d<=0)return null;let f=Kt(u,-d,0),g=Kt(f,-2*Math.PI,1.5*l),x=n.filter(ii);for(let R=0;R<=160;R++){let P=R<40?Kt(u,-R*d/40,0):R<=120?Kt(f,-(R-40)*Math.PI/40,1.5*l):Kt(g,-(R-120)/8,0);if(ki(de(P),x))return null}let m=ge(f,Hi.x,Hi.z),p=Ur(m.z-h.z),v=Ur(Math.abs(u.x-a.x)-a.w/2-.9),M=p>0?c+"\u4FA7\u5899\u89D2\u5728\u4F60\u80A9\u8180\u524D\u7EA6"+p+"\u5398\u7C73":p<0?"\u80A9\u8180\u521A\u8FC7"+c+"\u4FA7\u5899\u89D2\u7EA6"+-p+"\u5398\u7C73":"\u80A9\u8180\u4E0E"+c+"\u4FA7\u5899\u89D2\u9F50\u5E73",_="\u505C\u7A33\u540E"+c+"\u6253\u6B7B\uFF0C\u6162\u6162\u5F80\u524D\u5F00",I="\u8F66\u8EAB\u8DDF\u51FA\u53E3\u4E24\u4FA7\u7684\u5899\u5E73\u884C\u65F6\uFF0C\u505C\u7A33\u56DE\u6B63\uFF0C\u518D\u76F4\u8D70",T="\u8F66\u8EAB\u6446\u76F4\uFF0C"+vo(-l)+"\u4FA7\u8F66\u8EAB\u79BB\u5899\u7EA6"+v+"\u5398\u7C73";return{turn:f,out:g,corner:h,sign:l,hand:c,look:M,action:_,until:I,setup:T}}function Hs(n,t){if(!n)return null;let e=$a(t.t,n.out.t),i=Math.round(e*180/Math.PI);if($a(t.t,0)<.012&&Math.abs(t.x-n.turn.x)<.05){let r=Ur(t.z-n.turn.z);return r>4?"\u518D\u76F4\u884C\u7EA6"+r+"\u5398\u7C73\u5230\u793A\u8303\u6253\u65B9\u5411\u70B9":r>=-4?"\u5230\u6253\u65B9\u5411\u7684\u4F4D\u7F6E\u4E86\uFF0C\u505C\u7A33\u518D\u5411"+n.hand+"\u6253\u6B7B":"\u5DF2\u7ECF\u8FC7\u4E86\u793A\u8303\u6253\u65B9\u5411\u7684\u4F4D\u7F6E\uFF0C\u5148\u505C\u4E0B\u770B\u95F4\u8DDD"}if(e<.025)return"\u8F66\u8EAB\u5DF2\u548C\u51FA\u53E3\u5E73\u884C\uFF0C\u68C0\u67E5\u65B9\u5411\u76D8\u662F\u5426\u56DE\u6B63";let s=Kt(n.turn,-4*t.t*n.sign,n.sign*1.5);return t.t*n.sign>0&&t.t*n.sign<Math.PI/2&&Hd(t,s)<.08?"\u8FD8\u5DEE\u7EA6"+i+"\xB0\u6446\u76F4\uFF0C\u6CE8\u610F"+n.hand+"\u540E\u8F6E\u548C"+vo(-n.sign)+"\u524D\u89D2":"\u5DF2\u504F\u79BB\u793A\u8303\u8DEF\u7EBF\uFF0C\u522B\u7167\u642C\u539F\u6765\u7684\u6253\u65B9\u5411\u70B9"}function Fr(n,t){if(n)return{\u4EC5\u9650\u672C\u6A21\u62DF\u8F66\u793A\u8303:n.setup,\u770B\u54EA\u91CC:n.look,\u600E\u4E48\u6253:n.action,\u4F55\u65F6\u56DE\u6B63:n.until,\u5F53\u524D:t?Hs(n,t):void 0}}function tu(n,t){let e=1/0,i="";for(let s of t){if(!["pillar","post","round","car","wall"].includes(s.kind))continue;let r=s.kind==="car"||s.kind==="wall"?[-1,1].flatMap(o=>[-1,1].map(a=>[o*s.w/2,a*s.h/2])):[[0,0]];for(let[o,a]of r){let l=Ve(ge(s,o,a),n);if(Math.abs(l.x)<.95||Math.abs(l.x)>3.5)continue;let c=vo(l.x)+"\u4FA7"+(s.kind==="car"?"\u90BB\u8F66"+(a<0?"\u8F66\u5934":"\u8F66\u5C3E"):s.kind==="wall"?"\u5899\u89D2":Qe[s.kind]+"\u4E2D\u5FC3");for(let[h,u]of[[Hi.z,"\u80A9\u8180"],[0,"\u540E\u8F6E\u4E2D\u5FC3"],[1.1,"\u8F66\u5C3E"]]){let d=l.z-h,f=Math.abs(d)+.08*Math.abs(l.x);Math.abs(d)>.65||f>=e||(e=f,i=Math.abs(d)<.04?u+"\u4E0E"+c+"\u9F50\u5E73":c+"\u5728"+u+(d<0?"\u524D":"\u540E")+"\u65B9\u7EA6"+Math.abs(Ur(d))+"\u5398\u7C73")}}}return i}function yo(n,t,e){if(!t||!e?.length)return;let i=t,s=0,r=n.find(o=>o.target);return e.map((o,a)=>{let l=i,c=Ze(s,o.wheel),h=e[a+1];i=Vd(l,o),s=o.wheel;let u=r&&$a(i.t,r.t)<.02;return{\u6BB5:a+1,\u8D77\u70B9\u53C2\u7167:tu(l,n)||void 0,\u52A8\u4F5C:c+"\uFF0C"+(o.dir>0?"\u5012\u8F66":"\u524D\u8FDB")+"\u7EA6"+Ur(o.len)+"\u5398\u7C73",\u7ED3\u675F\u53C2\u7167:u?"\u8F66\u8EAB\u4E0E\u76EE\u6807\u65B9\u5411\u5E73\u884C":tu(i,n)||void 0,\u5230\u70B9:h?(o.dir!==h.dir?"\u505C\u7A33\u6362\u6321\uFF0C":"")+Ze(s,h.wheel):"\u505C\u8F66\u56DE\u6B63"}})}function Ka(n,t,e,i){let s=ge(e,Hi.x,Hi.z);n.save(),n.lineWidth=Math.max(.055,2.5/i),n.strokeStyle="#ffe491",n.setLineDash([.18,.13]),n.beginPath(),n.moveTo(s.x,t.corner.z),n.lineTo(t.corner.x,t.corner.z),n.stroke(),n.beginPath(),n.moveTo(s.x,s.z),n.lineTo(s.x,t.corner.z),n.stroke(),n.setLineDash([]);for(let[r,o]of[[t.corner,"#ffca56"],[s,"#6cffe5"]])n.beginPath(),n.arc(r.x,r.z,Math.max(.16,6/i),0,2*Math.PI),n.fillStyle=o,n.fill(),n.strokeStyle="#142637",n.stroke();n.restore()}var Hi,Ur,vo,$a,Vd,Hd,Mo=je(()=>{si();Vi();Dr();Hi={x:-.28,z:-1.6},Ur=n=>Math.round(n*100),vo=n=>n>0?"\u53F3":"\u5DE6",$a=(n,t)=>Math.abs(Math.atan2(Math.sin(n-t),Math.cos(n-t))),Vd=(n,t)=>Kt(n,t.dir*t.len,t.wheel),Hd=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z)});async function Wd(n,t,e,i){let s=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},stream:!0,max_tokens:550,messages:[{role:"system",content:Gd},...t]})});if(!s.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u66F4\u6362",402:"DeepSeek \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"}[s.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");if(s.headers.get("content-type")?.includes("application/json")){i((await s.json()).choices?.[0]?.message?.content||"");return}let r=s.body.getReader(),o=new TextDecoder,a="",l=!1;try{for(;;){let{value:c,done:h}=await r.read();a+=o.decode(c,{stream:!h});let u=a.split(`
`);a=h?"":u.pop();for(let d of u){if(!d.startsWith("data:"))continue;let f=d.slice(5).trim();if(f==="[DONE]")return;if(!f)continue;let g=JSON.parse(f).choices?.[0];g?.delta?.content&&i(g.delta.content),g?.finish_reason&&(l=!0)}if(h)break}if(!l)throw Error("\u56DE\u7B54\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5")}finally{r.cancel().catch(()=>{})}}function eu({getKey:n,settings:t,pause:e,snapshot:i}){let s=xn("chat"),r=xn("chatLog"),o=xn("question"),a=xn("sendQuestion"),l=[],c=null;function h(){let m=!!c;a.textContent=m?"\u505C\u6B62":"\u53D1\u9001",o.readOnly=m,xn("chatKey").textContent=n()?"\u5BC6\u94A5\u8BBE\u7F6E":"\u914D\u7F6E\u5BC6\u94A5",xn("chatPrivacy").textContent=n()?"\u53D1\u9001\u65F6\u5C06\u95EE\u9898\u3001\u5F53\u524D\u8F66\u51B5\u3001\u8FD1\u671F\u64CD\u4F5C\u548C\u6700\u8FD1 4 \u8F6E\u5BF9\u8BDD\u53D1\u7ED9 DeepSeek\uFF0C\u53EF\u80FD\u6536\u8D39\u3002":"\u5148\u914D\u7F6E DeepSeek \u5BC6\u94A5\u5373\u53EF\u63D0\u95EE\uFF0C\u65E0\u9700\u5F00\u542F\u81EA\u52A8\u8BB2\u89E3\u3002\u5BC6\u94A5\u4EC5\u5728\u672C\u9875\u5185\u5B58\u4E2D\u4FDD\u5B58\u3002"}function u(m,p){let v=document.createElement("p");return v.className=p,v.textContent=m,r.append(v),r.scrollTop=r.scrollHeight,v}function d(m="\u5DF2\u505C\u6B62\u56DE\u7B54"){if(!c)return;let{controller:p,question:v,reply:M}=c;c=null,p.abort(),M.textContent=(M.textContent&&M.dataset.started?M.textContent+`
`:"")+m,o.value=v,h()}function f(m,p){let v=p.split(/\n+/).map(M=>M.replace(/\*\*/g,"").trim()).filter(Boolean);if(!(v.length!==3||!v.every(M=>/^(看哪儿|怎么打|何时回正)/.test(M)))){m.replaceChildren();for(let M of v){let[,_,I]=M.match(/^(看哪儿|怎么打|何时回正)[：:， ]*(.*)$/),T=document.createElement("span"),R=document.createElement("b");T.className="guideRow",R.textContent=_,T.append(R,I),m.append(T)}r.scrollTop=r.scrollHeight}}function g(){d(),l=[],r.replaceChildren(),o.value=""}function x(){g(),s.open&&s.close()}xn("askCoach").onclick=()=>{e(),h(),xn("chatScene").textContent=i().\u5F53\u524D,s.showModal(),r.scrollTop=r.scrollHeight},xn("chatBack").onclick=()=>s.close(),s.addEventListener("close",()=>d()),xn("chatKey").onclick=()=>{d(),t()},xn("settings").addEventListener("close",h),xn("chatClear").onclick=g;for(let m of xn("quickQuestions").children)m.onclick=()=>{c||(o.value=m.textContent,o.focus())};return xn("askForm").onsubmit=async m=>{if(m.preventDefault(),c){d();return}let p=o.value.trim();if(!p){o.focus();return}if(!n()){t();return}let v=i(),M={role:"user",content:JSON.stringify({...v,\u95EE\u9898:p})};u(p,"mine"),o.value="";let _=u("\u6559\u7EC3\u6B63\u5728\u56DE\u7B54\u2026","theirs"),I=new AbortController,T=c={controller:I,question:p,reply:_};h();let R="",P=setTimeout(()=>{c===T&&d("\u7B49\u5F85\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5")},3e4);try{if(await Wd(n(),[...l,M],I.signal,S=>{c===T&&(R+=S,_.dataset.started="1",_.textContent=R,r.scrollTop=r.scrollHeight)}),c!==T)return;if(!R.trim())throw Error("\u6CA1\u6709\u6536\u5230\u56DE\u7B54\uFF0C\u8BF7\u91CD\u8BD5");f(_,R),l=[...l,M,{role:"assistant",content:R}].slice(-8)}catch(S){c===T&&d(S instanceof TypeError||S instanceof SyntaxError?"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5":S.message)}finally{clearTimeout(P),c===T&&(c=null,h())}},{reset:x,stop:d}}var xn,Gd,nu=je(()=>{xn=n=>document.getElementById(n),Gd="\u4F60\u662F\u5750\u5728\u526F\u9A7E\u5E26\u65B0\u624B\u7684\u8001\u53F8\u673A\u3002\u53EA\u804A\u6A21\u62DF\u9A7E\u9A76\uFF0C\u7528\u5927\u767D\u8BDD\uFF0C\u5148\u7B54\u5F53\u524D\u95EE\u9898\u3002\u95EE\u8F6C\u5411\u6216\u64CD\u4F5C\u5C31\u5206\u4E09\u884C\uFF0C\u6BCF\u884C\u4E00\u53E5\uFF0C\u4EE5\u201C\u770B\u54EA\u513F\u201D\u201C\u600E\u4E48\u6253\u201D\u201C\u4F55\u65F6\u56DE\u6B63\u201D\u5F00\u5934\u3002\u6307\u51FA\u80FD\u770B\u5230\u7684\u5899\u89D2\u3001\u8F66\u89D2\u3001\u67F1\u5B50\u548C\u8EAB\u4F53\u53C2\u7167\uFF0C\u907F\u514D\u53EA\u8BF4\u8F66\u5934\u6307\u5411\u8F66\u4F4D\u3002\u53EA\u6309\u6700\u65B0\u5FEB\u7167\u3001\u672C\u5730\u63D0\u793A\u548C\u5F53\u524D\u5EFA\u8BAE\u8DEF\u7EBF\u8BF4\uFF0C\u793A\u8303\u4EC5\u9002\u7528\u4E8E\u76F8\u540C\u8D77\u70B9\u548C\u65B9\u5411\uFF0C\u5DF2\u504F\u79BB\u65F6\u4E0D\u80FD\u7167\u642C\u3002\u4E0D\u8981\u628A\u6CBF\u8F66\u8EAB\u7684\u524D\u540E\u8DDD\u79BB\u8BF4\u6210\u6A2A\u5411\u95F4\u8DDD\u3002\u6CA1\u6709\u6570\u636E\u5C31\u8BF4\u65E0\u6CD5\u5B9A\u70B9\uFF0C\u7ED9\u51FA\u8BE5\u68C0\u67E5\u7684\u4F4D\u7F6E\u3002\u4E0D\u7F16\u9020\u70B9\u4F4D\uFF0C\u4E0D\u4FDD\u8BC1\u4E00\u628A\u8FC7\u3002\u6253\u5230\u5E95\u53EB\u5DE6\u6253\u6B7B\u6216\u53F3\u6253\u6B7B\uFF0C\u56DE\u6B63\u76F4\u63A5\u8BF4\u56DE\u6B63\uFF0C\u5176\u4ED6\u89D2\u5EA6\u7528\u6570\u5B57\u5708\u6570\u3002\u76F2\u7EC3\u53EA\u8BF4\u5224\u65AD\u65B9\u6CD5\uFF0C\u4E0D\u900F\u9732\u5177\u4F53\u70B9\u4F4D\u3002\u7EAF\u6587\u672C\uFF0C\u9650120\u5B57\u3002"});function ou(n,t,e){let i=t.x+e*t.w/2,s=t.z-t.h/2,r=ge(n,e*ru,0),o=ge(n,e*su,0);if(Math.abs(r.z-s)<.18&&Math.abs(r.x-t.x)<t.w/2)return{side:e,gap:r.z-s,kind:"mouth",from:r,to:{x:r.x,z:s},lineEnd:{x:i,z:s}};if(o.z>=s){let h=e*(i-o.x);return{side:e,gap:h,kind:"wheel",from:o,to:{x:i,z:o.z}}}let a={x:i,z:s},l=Ve(a,n),c=e*l.x-.9;return{side:e,gap:c,kind:"corner",from:ge(n,e*.9,l.z),to:a}}function Xd(){let n=Math.floor(Math.random()*4),t=n===0?1.25:1.5,e=1/Kt({x:0,z:0,t:0},1,t).t,i,s;if(n===3)i=(12+Math.random()*5)*ae/180,s=2.35+.06+Math.random()*.1+(e-ru)*Math.sin(i);else if(n===2){let o=.05+Math.random()*.07;i=Math.acos((e-1.2+o)/(e-su)),s=2.4+Math.random()*.17+e*Math.sin(i)}else{i=((n===0?40:48)+Math.random()*5)*ae/180;let o=n===0?.08+Math.random()*.09:.72+Math.random()*.23;s=2.35+(e-.9-o-(e-1.2)*Math.cos(i))/Math.sin(i)}let r=e*i;return{p:Kt({x:0,z:s,t:0},-r,t),path:[[t,r],[0,6.1-s]]}}function qd(){let n=5+Math.random()*26,t=n*ae/180,i=n<13&&Math.random()<.45?1:n<9?-.5:n<14?-1:n<18?-1.25:-1.5,s=n>20?4*Math.tan(t/2)-.22+Math.random()*.17:0,r=(n>17?3.16:3.45)+Math.random()*.22;return{angle:t,wheel:i,z:r,pull:s}}function au(n,t){return[-1,1].map(e=>{let i=ge(de(n),e*.9,2.2),s=Math.round((t.w/2-e*(i.x-t.x))*100);return{corner:i,cm:s,side:e}})}function hs(n,t=!1,e=1){let i=[],s=(l,c,h,u)=>i.push(ht("wall",l,c,0,h,u)),r,o;if(n===52){let l=ht("ego",.18+Math.random()*.025,5,-(.115+Math.random()*.025)),c=1.9+Math.random()*.7,h=.65+Math.random()*.6;r=Kt(Kt(gi(l),-c,0),-h,-1),o=[[-1,h],[0,c]],s(-1.68,4.9,.28,6.2),i.push(ht("pillar",1.4,6.94,0,.74,.78),ht("car",2.68,4.2)),s(0,7.9,8,.22)}else if(n===51){({p:r,path:o}=Xd());for(let l of[-2.5,2.5])i.push(ht("car",l,5));s(0,7.85,14,.2)}else if(n===50){let l=(62+28*Math.random())*ae/180,c=.5+1.55*Math.random(),h=3.38+.48*Math.random();r=Kt(Kt({x:0,z:h,t:0},-4*l,1.5),-c,0),o=[[0,c],[1.5,4*l],[0,6.1-h]];for(let u of[-2.5,2.5])i.push(ht("car",u,5),ht("bay",u,5,0,2.4,5.3));s(0,-4.5,24,.2),s(0,7.85,14,.2)}else if(n===49){let{angle:l,wheel:c,z:h,pull:u}=qd(),d=-l/Kt({x:0,z:0,t:0},1,c).t,f=h-u*Math.cos(l)+d*Math.sin(l)/l;r=Kt(Kt({x:0,z:f,t:0},-d,c),u,0),o=[[c,d],[0,6.1-f]],u&&o.unshift([0,-u]);for(let g of[-2.5,2.5])i.push(ht("car",g,5));s(0,7.85,10,.2)}else if(cn.includes(n))({p:r,path:o}=Kh(n,i));else if(n>=2&&n<=4)r={x:0,z:6.6-8*Math.sin(_n)-Gs*Math.cos(_n)-1.75,t:0},o=[[0,1.75],[1.5,4*_n],[0,Gs],[-1.5,4*_n]],n!==3&&i.push(ht("car",3.25,n===2?-1.05:11.6)),i.push(ht("curb",4.85,4,0,.26,24));else if(n===0||n===1)r={x:0,z:6.6-8*Math.sin(_n)-Gs*Math.cos(_n)-1.75,t:0},o=[[0,1.75],[1.5,4*_n],[0,Gs],[-1.5,4*_n],[0,-.85]],i.push(ht("car",3.25,-.88),ht("car",3.25,10.15),ht("curb",4.66,4,0,.26,24)),n===0&&i.push(ht("bed",-2.65,4,0,1.1,24));else if(n===5){r={x:5.75,z:-.3,t:-ae/2},o=[[0,1.75],[1.5,2*ae],[0,1.9]];for(let l of[-2.4,2.4])i.push(ht("car",l,4.55),ht("bay",l,4.5,0,2.4,5.3));s(0,-2.6,28,.24),s(0,7.42,28,.24)}else if(n===22||n===42){let l=(u,d)=>{let f=2.7/Math.tan(u/1.5*Math.atan(.675));return f*Math.acos(1-d/(2*f))},c=l(.5,.48),h=l(.75,1.56);r={x:-.3,z:14.55,t:0},o=[[-.5,-c],[.5,-c],[0,-5.69],[.75,-h],[-.75,-h],[0,-.69]];for(let u of[-2.52,2.52])s(u,4,.2,24);if(i.push(ht("car",1.27,6.7),ht("car",-1.27,-5,ae)),n===42){s(0,-7.8,4.84,.2);for(let[u,d]of o)r=Kt(r,d,u);o=o.reverse().map(([u,d])=>[u,-d])}}else if(n===39){let l=2.7/Math.tan(.5*Math.atan(.675)),c=l*Math.acos(1-2.35/(2*l));r={x:0,z:1.25,t:0},o=[[0,1.1],[.75,c],[-.75,c],[0,.65]],s(-1.82,4,.2,24),s(1.42,-2.95,.2,10.1),s(3.66,7.6,.2,11),s(2.44,13.2,2.64,.2),i.push(ht("car",0,-5.35,ae))}else if(n===40){r={x:0,z:7.7,t:0},o=[[0,-3],...[-10,37,-10,25,-8].map(l=>[Math.sign(l)*1.5,l*ae/45]),[0,5.4]];for(let[l,c]of[...o].reverse())r=Kt(r,-c,l);s(0,-2.35,26,.2);for(let l of[-1,1])s(l*7.15,2.5,11.7,.2),s(l*1.4,5.8,.2,6.4);s(0,9.15,3,.3)}else if(n===41){r={x:0,z:6.1,t:0},o=[[0,1.8],[1.5,48*ae/45],[-1.5,37*ae/45],[1.5,-5*ae/45],[-1.5,6*ae/45],[0,-.55]];for(let[l,c]of[...o].reverse())r=Kt(r,-c,l);i.push(ht("car",0,-.2),ht("car",0,10.2),ht("curb",1.44,4,0,.24,24)),s(-4.82,4,.2,24)}else if([14,23,25,33,34,35,38].includes(n)){let l=n===34,c=n===14;o=[[0,-3],[-1.5,-ae],[1.5,ae],[0,4.8]],l&&(o=[[0,3],[-1.5,2*ae],[0,4.8]]),n===35&&(o=[[0,-2],[-1.5,-ae/3],[1.5,ae],[-1.5,-2*ae/3],[0,5.85]]),n===38&&(o=[[-1.5,-1.5],[0,3.4]]),n===25&&(o=[[0,2.2],[1.5,2*ae],[0,4.8]]),c&&(o=[[0,-2],[-1.5,-ae],[1.5,ae],[0,5.6]]),r={x:0,z:5.6,t:0};for(let[u,d]of[...o].reverse())r=Kt(r,-d,u);let h={14:2.55,23:2.62,25:2.23,33:2.4,34:2.35,35:3.05,38:3.35}[n];if(i.push(ht("car",-h,c?4.8:4.55)),l?s(1.46,1,.32,14):i.push(ht("car",c?2.65:n===38?2.85:2.28,n===25?4.2:c?4.8:4.55)),c)for(let u of[-1.51,1.51])i.push(ht("pillar",u,2.1));n===35&&s(0,-3.92,26,.25),[25,33,34].includes(n)&&s(0,-5.48,28,.25),c&&s(0,-6.2,28,.25),n===38&&i.push(ht("pillar",-2.05,4.9)),s(0,7.35,20,.25)}else if(n===36)r={x:3.25,z:6.6,t:0},o=[[0,1.25],[-1.5,-4*_n],[0,-Gs],[1.5,-4*_n],[0,-1.75]],i.push(ht("car",3.25,.32),ht("car",3.25,11.5),ht("curb",4.85,4,0,.26,24));else if(n===37){r={x:0,z:3.45,t:ae},o=[[0,2.9],[1.5,2*ae],[0,-3.2]];for(let l of[-2.85,2.65])i.push(ht("car",l,l>0?4.95:4.55));i.push(ht("car",-3.6,-5.6,ae/2)),s(0,7.35,20,.25)}else if(n===31)r={x:3.25-16*(1-Math.cos(.94/4)),z:6.6,t:0},o=[[1.5,-.94],[-1.5,-.94],[1.5,.94],[-1.5,.94]],i.push(ht("car",3.25,-1.05),ht("car",3.25,11.6),ht("curb",4.85,4,0,.26,24));else if(n===17||n===18||n===32){let l=n===18?-1:1,c=n===32?-1:1;r={x:0,z:4-4*l,t:c*l*.16},o=[[-.75*c,l*.16*2.7/Math.tan(.5*Math.atan(2.7/4))],[0,l*3]],i.push(ht("line",1.55,4,0,.1,17),ht("line",-1.55,4,0,.1,17))}else if(n===19||n===27){if(r={x:0,z:-1,t:0},o=[[0,6.1]],n===27)i.push(ht("pillar",1.53,2),ht("wall",0,7,Math.PI/2,.2,8));else if(i.push(ht("car",-3,4),ht("car",3,4)),n===19)for(let l of[-1.55,1.55])i.push(ht("line",l,3,0,.1,16))}else if(n===20){let l=hs(7);return l.items.push(ht("pillar",-1.62,2.3),ht("pillar",1.62,2.3),ht("wall",0,7.5,0,11,.3)),l}else if(n===21||n===26)if(r={x:0,z:10,t:0},o=[[0,-7]],n===26)i.push(ht("car",0,-3.7));else{s(0,-1.5,10,.3);for(let l of[-2.1,2.1])i.push(ht("curb",l,4,0,.2,16))}else if(n===24)r={x:0,z:11,t:0},o=[[-1.5,-2.4],[1.5,-2.4],[0,-7]],s(-3.62,4,.25,23),i.push(ht("car",1.96,.4,ae/2)),s(1.39,9,.2,10);else if(n===28||n===29){let l=n===28?1:-1;r={x:-l*.46,z:6,t:0};let c=4*Math.acos(1-.46/8);o=[[l*1.5,-c],[-l*1.5,-c],[0,8*Math.sin(c/4)]],i.push(ht("car",-3.1,4.9),ht("car",3.1,4.9))}else if(n===30){let l=hs(9);return l.items.push(ht("pillar",1.42,4.85)),l}else if(n===13||n===16){let c=-1.5*Math.atan(.3552631578947369)/Math.atan(.675);r={x:7.6,z:5,t:0},o=[[0,-1],[c,-7.6*ae*1.5],[0,-9]];for(let h=-3;h<72;h++){let u=(h+.5)*ae/48;for(let d of[5.35,10.25])i.push(ht("wall",d*Math.cos(u),4-d*Math.sin(u),u,.24,d*ae/48+.035))}for(let h of[9.35,14.25])s(6.95,h,13.9,.24);s(13.9,11.8,.2,5)}else{if(n===15)return hs(9,!0);if(n===8)r={x:3.25,z:6.6,t:0},o=[[-1.5,-4*_n],[0,-Gs],[1.5,-4*_n],[0,-1.75]],i.push(ht("car",3.25,-1.05),ht("car",3.25,11.6),ht("curb",4.85,4,0,.26,24));else if(n===11){r={x:2.1,z:10,t:0},o=[[0,-3],...[-58,22,-20,22,-58].map(l=>[Math.sign(l)*1.5,l*ae/45]),[0,-4]];for(let l of[-3.5,3.5])s(l,4,.3,24)}else if(n===10)r={x:-4,z:10,t:0},o=[[0,-4],[1.5,-2*ae],[0,-5]],s(-5.35,7,.24,17),s(3,-.26,16.46,.24),s(-1.98,10,.24,12),s(6.07,4,15.86,.24);else if(n===9||n===7){r=n===9?{x:0,z:5.65,t:0}:{x:6,z:.55,t:ae/2},o=n===9?[[0,-1.1],[1.5,-2*ae],[0,-3]]:[[0,-2],[1.5,-2*ae],[0,-1.1]];for(let l of[-3.1,3.1])i.push(ht("car",l,4.8))}else if(n===6||n===12){let l=n===6?1:-1,c=ae/3,h=e*(-ae/2+l*c);o=[[0,l*2.5],[e*1.5,l*4*c],[0,l*(l===1?3.6:1.5)]],r=gi(ht("ego",0,4,h));for(let[u,d]of[...o].reverse())r=Kt(r,-d,u);for(let u of[-1,1]){let d=n===6?2.52:2.78,f=u*d/Math.sin(c);i.push(ht("bay",f,4,h,d,5.3),ht("car",f,4,h))}for(let u of[n===6?-2.5:-1.7,6.8])i.push(ht("curb",0,u,0,26,.22))}else throw new RangeError("Unknown course "+n)}t&&s(0,-2,20,.25),i.push(de(r));for(let[l,c]of o)r=Kt(r,c,l);let a=de(r);if(i.push({...ht("bay",a.x,a.z,a.t),target:!0}),[10,11,22,24,39,40,42].includes(n)&&(i.at(-1).w=2.3),n===52&&Object.assign(i.at(-1),{x:0,t:0,side:a.x,tilt:a.t,w:3,h:5.3,driverDoor:!0}),(n===43||n===45)&&(i.at(-1).w=2.4,i.at(-1).h=n===43?5.3:5.8),n===47&&Object.assign(i.at(-1),{x:-.18,side:.18,w:2.6,h:5.3,minSides:[.38,.12]}),[44,46,48].includes(n)&&(i.at(-1).w=2.2),n===39&&(i.at(-1).w=2.04),n>=2&&n<=4&&Object.assign(i.at(-1),{w:2.8,h:7}),n===45&&(i.at(-1).parallel=!0),n===41&&(i.at(-1).w=2.4,i.at(-1).h=6),n===31&&(i.at(-1).w=2.8,i.at(-1).h=7),[14,23,33,34,35,38].includes(n)&&(i.at(-1).w=2.6),[5,6,12,25,33,35,...An].includes(n)&&(i.at(-1).w=2.4,i.at(-1).h=5.3),n===23&&(i.at(-1).x=-.25,i.at(-1).side=.25),n===25&&(i.at(-1).unmarked=!0),(n===0||n===1)&&(i.at(-1).w=2.4,i.at(-1).h=6.6),e<0&&(n<=5||An.includes(n)||iu(n)||_i.includes(n))){for(let l of i)l.x=-l.x,l.t=-l.t;o=o.map(([l,c])=>[-l,c])}return{items:i,path:o.map(([l,c])=>({wheel:l,len:Math.abs(c),dir:Math.sign(c)}))}}function lu(n,t,e,i,s){let r=t,o=.22,a;for(let l=0;l<e.length;l++){let c=e[l],h=Math.ceil(c.len/.04);for(let u=0;u<=h;u++){let d=Math.hypot(r.x-n.x,r.z-n.z)+2*Math.abs(r.t-n.t);d<o&&(o=d,a=[{...c,len:c.len*(1-u/h)},...e.slice(l+1)].filter(f=>f.len>.025)),u<h&&(r=Kt(r,c.dir*c.len/h,c.wheel))}}if(!a)return null;r=n;for(let l of a){let c=Math.ceil(l.len/.065);for(let h=0;h<c;h++)if(r=Kt(r,l.dir*l.len/c,l.wheel),s(r))return null}return gn(r,i)?a.map(l=>({...l})):null}var ae,_n,Gs,_i,iu,An,Nn,su,ru,bo,us,fs,Or=je(()=>{Lr();si();Vi();ae=Math.PI,_n=40*ae/180,Gs=(3.25-8*(1-Math.cos(_n)))/Math.sin(_n),_i=[10,22,42,39,40,11,41],iu=n=>cn.includes(n)&&n<=46,An=[50,49,51],Nn=[...An,52],su=.89,ru=.76;bo=n=>An.includes(n)||n<=6||n===12||iu(n)||_i.includes(n),us=(n,t,e)=>e<0&&bo(t)?n.replace(/[左右]/g,i=>i==="\u5DE6"?"\u53F3":"\u5DE6"):n,fs=[["\u4FA7\u65B9\u4F4D","\u5DE6\u4FA7\u82B1\u575B \xB7 \u7A84\u8DEF","\u53F3\u4FA7\u524D\u540E\u5939\u8F66\u3002\u8F66\u5C3E\u5207\u5165\u65F6\u770B\u5DE6\u524D\u89D2\u4E0E\u82B1\u575B\uFF0C\u53CD\u6253\u65F6\u770B\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u7A84\u8DEF"],["\u4FA7\u65B9\u4F4D","\u524D\u540E\u5939\u8F66","\u5224\u65AD\u5F00\u59CB\u8F6C\u5411\u7684\u4F4D\u7F6E\uFF0C\u7559\u51FA\u8F66\u5934\u6446\u52A8\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5355\u8F66\u53C2\u7167","\u5148\u7EC3\u7ED5\u8FC7\u524D\u8F66\u7684\u8F66\u5C3E\uFF0C\u518D\u89C2\u5BDF\u8F66\u8EAB\u4E0E\u8DEF\u6CBF\u662F\u5426\u5E73\u884C\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u7A7A\u4F4D\u9760\u8FB9","\u89C2\u5BDF\u4E24\u4FA7\u540E\u89C6\u955C\uFF0C\u719F\u6089\u8F6C\u5411\u3001\u56DE\u6B63\u3001\u53CD\u6253\u7684\u987A\u5E8F\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u4EC5\u6709\u540E\u8F66","\u7559\u610F\u8F66\u5C3E\u4E0E\u540E\u8F66\u7684\u8DDD\u79BB\uFF0C\u522B\u53EA\u987E\u7740\u770B\u8DEF\u6CBF\u3002","\u57FA\u7840"],["\u5165\u5E93","\u5782\u76F4\u5012\u5E93","\u8F66\u4F4D\u5BBD 2.4 \u7C73\uFF0C\u5BF9\u9762\u6709\u5899\u3002\u76F4\u9000\u540E\u8F6C\u5F2F\uFF0C\u770B\u8FD1\u4FA7\u90BB\u8F66\u548C\u5916\u6446\u7684\u8F66\u5934\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u659C\u5217\u5012\u5E93","\u4E24\u4FA7\u90BB\u8F66\u95F4\u8DDD\u6709\u9650\u3002\u4ECE\u901A\u9053\u76F4\u9000\uFF0C\u5224\u65AD\u5411\u53F3\u6253\u65B9\u5411\u7684\u65F6\u673A\u3002\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u5012\u5165\u4E24\u8F66\u4E4B\u95F4\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u8F66\u5934\u9A76\u5165","\u524D\u8FDB\u9A76\u5165\u5782\u76F4\u8F66\u4F4D\uFF0C\u63A7\u5236\u5185\u4FA7\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u8DDD\u79BB\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4FA7\u65B9\u4F4D\u51FA\u5E93","\u5148\u786E\u8BA4\u5468\u56F4\u73AF\u5883\uFF0C\u518D\u89C2\u5BDF\u524D\u8F66\u8F66\u5C3E\uFF0C\u5206\u6BB5\u8F6C\u51FA\u5E76\u56DE\u5230\u8F66\u9053\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4E24\u8F66\u4E4B\u95F4\u51FA\u5E93","\u5411\u524D\u5F00\u51FA\u8F66\u4F4D\uFF0C\u7B49\u540E\u8F6E\u6709\u8DB3\u591F\u7A7A\u95F4\u518D\u8F6C\u5F2F\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","3.13 \u7C73\u7A84\u5DF7 \xB7 \u76F4\u89D2\u5F2F","\u8FC7\u76F4\u89D2\u8DEF\u53E3\u65F6\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u4E5F\u8981\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u51FA\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","6.7 \u7C73\u8DEF\u5BBD \xB7 \u591A\u628A\u6389\u5934","\u4E24\u5899\u4E4B\u95F4\u65E0\u6CD5\u4E00\u628A\u6389\u5934\u3002\u793A\u8303\u5206\u4E94\u6BB5\u4EA4\u66FF\u524D\u8FDB\u3001\u5012\u8F66\u3002\u6BCF\u6B21\u5148\u786E\u8BA4\u54EA\u4E00\u7AEF\u4F59\u91CF\u5C0F\uFF0C\u518D\u505C\u7A33\u6362\u5411\u3002","\u6311\u6218"],["\u5165\u5E93","\u659C\u5217\u6B63\u5165","\u6CBF\u901A\u9053\u524D\u8FDB\uFF0C\u5411\u53F3\u8F6C\u5165\u659C\u4F4D\u3002\u7559\u610F\u53F3\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u5BF9\u6B63\u540E\u56DE\u6B63\u3002","\u8FDB\u9636"],["\u5730\u4E0B\u8F66\u5E93","\u5546\u573A\u87BA\u65CB\u4E0B\u5761","\u6CBF\u5DE6\u5F2F\u4E0B\u884C 270\xB0\uFF0C\u9760\u8FD1\u51FA\u53E3\u65F6\u56DE\u6B63\uFF0C\u9A76\u5165 B2 \u7EC8\u70B9\u6846\u3002\u6CE8\u610F\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u53CC\u67F1\u5939\u4F4D","\u4ECE\u901A\u9053\u6446\u5934\uFF0C\u5012\u8FDB\u4E24\u67F1\u4E4B\u95F4\u3002\u5148\u770B\u8FD1\u67F1\uFF0C\u518D\u770B\u53E6\u4E00\u4FA7\u8F66\u89D2\uFF0C\u6700\u540E\u68C0\u67E5\u540E\u5899\u3002","\u8FDB\u9636"],["\u5730\u4E0B\u8F66\u5E93","\u5C3D\u5934\u9760\u5899\u51FA\u5E93","\u9A76\u51FA\u4E24\u8F66\u4E4B\u95F4\u7684\u8F66\u4F4D\uFF0C\u907F\u5F00\u524D\u5899\uFF0C\u53F3\u8F6C\u8FDB\u5165\u901A\u9053\u3002","\u8FDB\u9636"],["\u697C\u9876\u8F66\u573A","\u87BA\u65CB\u4E0A\u5761 \xB7 \u697C\u9876\u505C\u8F66","\u4ECE\u6709\u9876\u5F2F\u9053\u5411\u4E0A\u7ED5\u884C 270\xB0\uFF0C\u9A76\u5165\u9732\u5929\u5C42\u3002\u51FA\u53E3\u56DE\u6B63\u540E\u505C\u5165 RF \u8F66\u4F4D\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u5DE6 \xB7 \u5012\u8F66\u8C03\u76F4","\u6BD4\u8F83\u53F3\u4FA7\u524D\u540E\u89D2\u5230\u8FB9\u7EBF\u7684\u8DDD\u79BB\u3002\u8F66\u5934\u504F\u5DE6\u65F6\uFF0C\u5012\u8F66\u5411\u5DE6\u4FEE\u6B63\uFF0C\u63A5\u8FD1\u5E73\u884C\u65F6\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u53F3 \xB7 \u524D\u8FDB\u8C03\u76F4","\u8F66\u5934\u504F\u53F3\u65F6\uFF0C\u5728\u6709\u7A7A\u95F4\u7684\u60C5\u51B5\u4E0B\u5411\u5DE6\u524D\u8FDB\u4FEE\u6B63\u3002\u8FB9\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8C03\u955C \xB7 \u95E8\u628A\u624B\u53C2\u7167","\u70B9\u300C\u8F85\u52A9\u300D\u8BD5\u8C03\u5DE6\u53F3\u955C\u3002\u524D\u95E8\u628A\u624B\u4E3A\u9EC4\uFF0C\u540E\u95E8\u628A\u624B\u4E3A\u767D\u3002\u770B\u628A\u624B\u548C\u8FB9\u7EBF\u7684\u76F8\u5BF9\u53D8\u5316\uFF0C\u518D\u7528\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u67F1\u4F4D\u8F66\u5934\u6B63\u5165","\u524D\u8FDB\u7ED5\u8FC7\u67F1\u89D2\u518D\u6446\u6B63\uFF0C\u7559\u610F\u5185\u4FA7\u540E\u8F6E\u3002","\u6311\u6218"],["\u5165\u5E93","\u4E0A\u5761\u505C\u8F66","\u6CBF\u5761\u9762\u9A76\u5165\u8F66\u4F4D\uFF0C\u63A7\u5236\u524D\u6760\u4E0E\u5899\u7684\u8DDD\u79BB\u3002\u53EA\u7EC3\u4F4D\u7F6E\uFF0C\u4E0D\u6A21\u62DF\u624B\u5239\u548C\u6E9C\u8F66\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","\u8001\u5C0F\u533A \xB7 \u4EA4\u9519\u505C\u8F66","\u53F3\u4FA7\u7B2C\u4E00\u8F86\u8F66\u6321\u8DEF\uFF0C\u524D\u65B9\u5DE6\u4FA7\u53C8\u505C\u4E86\u4E00\u8F86\u3002\u5148\u4ECE\u5DE6\u8FB9\u8FC7\uFF0C\u7B49\u8F66\u5C3E\u8BA9\u5F00\u518D\u5411\u53F3\u9519\u4F4D\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u4E0E\u5899\u3002","\u6311\u6218"],["\u5165\u5E93","\u9A7E\u9A76\u4FA7\u5F00\u95E8\u4F59\u91CF","\u8F66\u4F4D\u5DE6\u4FA7\u6709\u90BB\u8F66\uFF0C\u5C1D\u8BD5\u628A\u8F66\u505C\u5F97\u7A0D\u9760\u53F3\u3002\u5230\u4F4D\u540E\u6838\u5BF9\u9A7E\u9A76\u4FA7\u7A7A\u9699\uFF0C\u5B9E\u9645\u5F00\u95E8\u8FD8\u53D7\u8F66\u95E8\u5C3A\u5BF8\u5F71\u54CD\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8F66\u5E93\u53E3\u88AB\u6321","\u51FA\u53E3\u53F3\u4FA7\u88AB\u6A2A\u505C\u8F66\u8F86\u5360\u7528\uFF0C\u5148\u5411\u5DE6\u504F\u79FB\u518D\u56DE\u6B63\uFF0C\u901A\u8FC7\u7F3A\u53E3\u3002","\u6311\u6218"],["\u5165\u5E93","\u65E0\u6807\u7EBF\u505C\u8F66","\u5BF9\u7167\u4E24\u8F86\u90BB\u8F66\u7684\u65B9\u5411\u548C\u8F66\u5C3E\uFF0C\u5728\u4E2D\u95F4\u5012\u5165\u3002\u7EC3\u4E60\u65F6\u9690\u85CF\u8F66\u4F4D\uFF0C\u590D\u76D8\u65F6\u663E\u793A\u53C2\u8003\u6846\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u786E\u8BA4\u8F66\u8DDD \xB7 \u524D\u4FDD\u9669\u6760","\u6162\u901F\u63A5\u8FD1\u524D\u8F66\u3002\u5148\u4F30\u8BA1\u4E24\u8F66\u4FDD\u9669\u6760\u4E4B\u95F4\u7684\u95F4\u9699\uFF0C\u505C\u8F66\u70B9\u300C\u6D4B\u8DDD\u300D\u6838\u5BF9\u3002\u753B\u9762\u4E2D\u7684\u673A\u76D6\u8FB9\u7F18\u4E0D\u80FD\u4EE3\u8868\u524D\u6760\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u969C\u788D\u7269\u6D4B\u8DDD","\u53F3\u4FA7\u6709\u7ACB\u67F1\uFF0C\u540E\u65B9\u6709\u5899\u3002\u8BD5\u7740\u5224\u65AD\u6700\u8FD1\u7684\u969C\u788D\u5728\u54EA\u4E00\u4FA7\uFF0C\u505C\u8F66\u540E\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u53F3\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u5DE6\u3002\u524D\u8FDB\u5411\u53F3\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u5DE6\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u53F3\u3002\u524D\u8FDB\u5411\u5DE6\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8D34\u67F1\u51FA\u5E93","\u53F3\u4FA7\u6709\u67F1\uFF0C\u5148\u76F4\u884C\u8BA9\u540E\u8F6E\u901A\u8FC7\u67F1\u4F4D\uFF0C\u518D\u5411\u53F3\u8F6C\u51FA\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5165\u4F4D\u540E \xB7 \u53F3\u8FB9\u8FD8\u5F88\u7A7A","\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u79BB\u53F3\u4FA7\u8DEF\u6CBF\u8FD8\u8FDC\u3002\u5148\u770B\u524D\u540E\u7A7A\u9699\uFF0C\u518D\u5206\u4E24\u6B21\u5411\u53F3\u632A\uFF0C\u6BD4\u8F83\u6BCF\u4E00\u6B65\u79BB\u8DEF\u6CBF\u7684\u8DDD\u79BB\u3002","\u7EA0\u504F"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5DE6\u540E\u89D2\u592A\u8FD1 \xB7 \u9000\u8F66\u8C03\u76F4","\u5DE6\u540E\u89D2\u7A84\u3001\u5DE6\u524D\u89D2\u5BBD\u3002\u786E\u8BA4\u5DE6\u524D\u89D2\u6709\u7A7A\u95F4\uFF0C\u5411\u53F3\u5C0F\u6253\u5012\u8F66\uFF0C\u524D\u540E\u95F4\u8DDD\u63A5\u8FD1\u65F6\u56DE\u6B63\u3002","\u7EA0\u504F"],["\u5165\u5E93","\u4E24\u8F66\u4E4B\u95F4 \xB7 \u659C\u6446\u5012\u5E93","\u4ECE\u901A\u9053\u9A76\u8FD1\u53F3\u4FA7\u7A7A\u4F4D\u3002\u5148\u627E\u80FD\u6446\u5F00\u8F66\u5934\u7684\u4F4D\u7F6E\uFF0C\u518D\u505C\u7A33\u6362\u6321\u3002\u5012\u5165\u65F6\u517C\u987E\u4E24\u4FA7\u8F66\u89D2\uFF0C\u8F66\u8EAB\u4E0E\u8FB9\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u65AD\u5934\u8DEF \xB7 \u6700\u540E\u4E00\u683C","\u5C3D\u5934\u7684\u5899\u6321\u4F4F\u4E86\u8D8A\u8FC7\u8F66\u4F4D\u7684\u8DEF\u7EBF\u3002\u5DF2\u5728\u901A\u9053\u5165\u53E3\u8C03\u597D\u671D\u5411\uFF0C\u7EC3\u4E60\u5012\u8FDB\u5C3D\u5934\u3001\u7ED5\u5F00\u90BB\u8F66\uFF0C\u518D\u9760\u5899\u6446\u6B63\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u5BF9\u9762\u662F\u5899 \xB7 \u5206\u4E24\u628A\u5165\u5E93","\u901A\u9053\u4E0D\u8DB3\u4EE5\u7167\u642C\u5927\u89D2\u5EA6\u659C\u6446\u3002\u5C0F\u5E45\u6446\u5934\uFF0C\u5012\u5230\u5E93\u53E3\uFF0C\u518D\u524D\u8FDB\u4FEE\u6B63\u89D2\u5EA6\u3002\u6BCF\u6B21\u6362\u5411\u524D\u505C\u7A33\u5E76\u91CD\u65B0\u770B\u56DB\u5468\u3002","\u6311\u6218"],["\u51FA\u5E93","\u4FA7\u65B9\u88AB\u5939 \xB7 \u5148\u4E89\u53D6\u7A7A\u95F4","\u524D\u8F66\u79BB\u5F97\u8FD1\uFF0C\u540E\u65B9\u8FD8\u6709\u4F59\u91CF\u3002\u5148\u91CF\u4E24\u5934\u95F4\u8DDD\uFF0C\u5224\u65AD\u80FD\u9000\u591A\u5C11\u3002\u9A76\u51FA\u65F6\u770B\u524D\u8F66\u540E\u89D2\uFF0C\u4E5F\u8981\u770B\u8F66\u5C3E\u548C\u8DEF\u6CBF\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8F66\u5934\u671D\u91CC \xB7 \u5012\u51FA\u6709\u6A2A\u8F66","\u4E24\u4FA7\u6709\u8F66\uFF0C\u901A\u9053\u5BF9\u9762\u8FD8\u6709\u6A2A\u505C\u8F66\u8F86\u3002\u8FC7\u65E9\u8F6C\u4F1A\u626B\u5230\u90BB\u8F66\uFF0C\u9000\u5F97\u592A\u8FDC\u53C8\u4F1A\u903C\u8FD1\u6A2A\u8F66\u3002\u627E\u51FA\u80FD\u8F6C\u5411\u7684\u533A\u95F4\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u5165\u5E93\u4E00\u534A \xB7 \u5DE6\u540E\u89D2\u8D34\u67F1","\u63A5\u624B\u4E00\u8F86\u659C\u7740\u5165\u5E93\u7684\u8F66\u3002\u5148\u5224\u65AD\u7EE7\u7EED\u5012\u4F1A\u4E0D\u4F1A\u66F4\u8D34\u67F1\uFF0C\u518D\u5229\u7528\u524D\u65B9\u7A7A\u95F4\u8C03\u6574\u3002\u8F66\u5934\u6446\u52A8\u65F6\u522B\u6F0F\u770B\u53F3\u4FA7\u90BB\u8F66\u3002","\u7EA0\u504F"],["\u7A84\u5DF7","\u7A84\u8DEF\u9047\u8F66 \xB7 \u5012\u8FDB\u8BA9\u8F66\u53E3","\u524D\u65B9\u6709\u8F66\uFF0C\u76F4\u9000\u4ECD\u4F1A\u6321\u9053\u3002\u5411\u53F3\u540E\u65B9\u9000\u8FDB\u51F9\u4F4D\uFF0C\u522B\u8BA9\u5DE6\u524D\u89D2\u626B\u5899\u3002\u505C\u7A33\u540E\u68C0\u67E5\u8F66\u5934\u662F\u5426\u8FD8\u4F38\u5728\u901A\u9053\u91CC\u3002\u5BF9\u5411\u8F66\u9759\u6B62\u3002","\u6311\u6218"],["\u7A84\u5DF7","4.65 \u7C73\u5DF7 \xB7 \u5012\u8FDB\u9662\u95E8","\u9662\u95E8\u51C0\u5BBD 2.6 \u7C73\u3002\u5BF9\u5899\u6321\u4F4F\u8F66\u5934\uFF0C\u95E8\u67F1\u9650\u5236\u8F66\u5C3E\u3002\u627E\u51FA\u80FD\u6362\u5411\u7684\u4F4D\u7F6E\uFF0C\u5206\u51E0\u6B21\u628A\u8F66\u8EAB\u6446\u6B63\u518D\u9000\u5165\u9662\u5185\u3002","\u9AD8\u96BE"],["\u4FA7\u65B9\u4F4D","6 \u7C73\u77ED\u4F4D \xB7 \u5BF9\u9762\u6709\u5899","\u8F66\u957F 4.4 \u7C73\uFF0C\u524D\u540E\u603B\u5171\u53EA\u591A 1.6 \u7C73\u3002\u5148\u770B\u5916\u6446\u7684\u8F66\u5934\uFF0C\u518D\u770B\u524D\u8F66\u540E\u89D2\u548C\u8DEF\u6CBF\u3002\u8F66\u5C3E\u8FDB\u4F4D\u540E\uFF0C\u8FD8\u8981\u5728\u4E24\u8F66\u4E4B\u95F4\u632A\u6B63\u3002","\u9AD8\u96BE"],["\u7A84\u5DF7","\u8D70\u9519\u8DEF \xB7 \u539F\u8DEF\u5012\u51FA","\u6CA1\u6709\u6389\u5934\u7A7A\u95F4\u3002\u6CBF\u4E24\u8F86\u9519\u5F00\u505C\u653E\u7684\u8F66\u4E4B\u95F4\u5012\u56DE\u5165\u53E3\u3002\u770B\u8F66\u5C3E\u80FD\u5426\u7ED5\u8FC7\u8F66\u89D2\uFF0C\u4E5F\u770B\u8F66\u5934\u4F1A\u4E0D\u4F1A\u626B\u5899\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","4.6 \u7C73\u7A84\u8DEF \xB7 \u5939\u4F4D\u5012\u5E93","\u5BF9\u9762\u662F\u5899\uFF0C\u4E24\u4FA7\u90BB\u8F66\u53EA\u7559 2.6 \u7C73\u3002\u8F66\u5934\u6446\u4E0D\u5F00\u65F6\uFF0C\u5148\u628A\u8F66\u5C3E\u9001\u8FDB\u5E93\u53E3\uFF0C\u518D\u5F80\u524D\u62C9\u6B63\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","\u5BF9\u9762\u6709\u5899 \xB7 \u5939\u4F4D\u51FA\u5E93","\u4ECE\u521A\u624D\u7684\u5939\u4F4D\u5F00\u51FA\u6765\u3002\u592A\u65E9\u8F6C\u4F1A\u8E6D\u90BB\u8F66\uFF0C\u592A\u665A\u8F6C\u5C31\u9876\u5899\u3002\u5148\u770B\u8F66\u5934\u80FD\u8D70\u591A\u8FDC\uFF0C\u518D\u5206\u6B21\u6362\u5411\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","3.25 \u7C73\u901A\u9053 \xB7 \u77ED\u4F4D\u4FA7\u65B9","\u524D\u540E\u8F66\u53EA\u7559 5.8 \u7C73\uFF0C\u5916\u4FA7\u662F\u5899\u3002\u5012\u8F66\u65F6\u65E2\u8981\u8BA9\u8F66\u5934\u7ED5\u8FC7\u524D\u8F66\uFF0C\u53C8\u4E0D\u80FD\u8BA9\u5916\u4FA7\u8F66\u89D2\u626B\u5899\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","\u524D\u540E\u88AB\u5939 \xB7 \u4FA7\u65B9\u632A\u51FA","\u8F66\u5934\u8F66\u5C3E\u5404\u4F59 70 \u5398\u7C73\u3002\u5148\u770B\u540E\u8F66\uFF0C\u518D\u5C0F\u5E45\u524D\u540E\u632A\u52A8\u3002\u8F66\u5934\u80FD\u7ED5\u5F00\u524D\u8F66\u540E\uFF0C\u4ECD\u8981\u68C0\u67E5\u5916\u4FA7\u5899\u3002","\u9AD8\u96BE"],["\u9760\u5899\u505C\u8F66","\u53F3\u5899\u5DE6\u67F1 \xB7 \u7559\u51FA\u5F00\u95E8\u4F4D","\u53F3\u8FB9\u662F\u5899\uFF0C\u5DE6\u4FA7\u6709\u67F1\u5B50\u548C\u90BB\u8F66\u3002\u6A21\u62DF\u76EE\u6807\u4E3A\u5DE6\u4FA7\u81F3\u5C11\u7559 55 \u5398\u7C73\uFF0C\u53F3\u4FA7\u81F3\u5C11\u7559 18 \u5398\u7C73\u3002","\u9AD8\u96BE"],["\u9760\u5899\u505C\u8F66","\u8D34\u5899\u51FA\u5E93 \xB7 \u7ED5\u67F1\u8F6C\u5F2F","\u53F3\u8FB9\u8D34\u5899\uFF0C\u5DE6\u524D\u65B9\u6709\u67F1\u5B50\u3002\u5148\u76F4\u884C\u8BA9\u8F66\u5C3E\u79BB\u5F00\u89D2\u843D\uFF0C\u518D\u5206\u6BB5\u8F6C\u51FA\uFF0C\u6CE8\u610F\u8F66\u5934\u5BF9\u9762\u7684\u5899\u3002","\u9AD8\u96BE"],["\u534A\u5E93\u8C03\u76F4","\u534A\u5E93\u7EA0\u504F \xB7 \u968F\u673A\u7EC3\u4E60","\u8F66\u5C3E\u5DF2\u7ECF\u8FDB\u5E93\uFF0C\u81EA\u5DF1\u770B\u955C\u5B50\u8C03\u76F4\u3002\u5361\u4F4F\u65F6\u70B9\u300C\u600E\u4E48\u8C03\u300D\u770B\u4E0B\u4E00\u6B65\u3002","\u968F\u673A"],["\u5012\u8F66\u5165\u5E93","\u4ECE\u5E93\u5916\u5012\u5165 \xB7 \u968F\u673A\u7EC3\u4E60","\u4ECE\u901A\u9053\u5F00\u59CB\uFF0C\u81EA\u5DF1\u627E\u6253\u65B9\u5411\u548C\u56DE\u6B63\u7684\u4F4D\u7F6E\u3002\u5012\u5230\u4E00\u534A\u6B6A\u4E86\uFF0C\u70B9\u300C\u600E\u4E48\u8C03\u300D\u3002","\u968F\u673A"],["\u540E\u89C6\u955C","\u770B\u5E93\u89D2\u548C\u540E\u8F6E \xB7 \u968F\u673A\u7EC3\u4E60","\u70B9\u540E\u89C6\u955C\u653E\u5927\uFF0C\u770B\u5E93\u89D2\u5F00\u53E3\u5BBD\u7A84\u3001\u540E\u8F6E\u79BB\u4FA7\u7EBF\u6216\u5E93\u53E3\u6A2A\u7EBF\u591A\u8FDC\u3002\u300C\u4E24\u6307\u300D\u53EA\u4F5C\u76EE\u6D4B\u53C2\u7167\uFF0C\u8C03\u955C\u548C\u753B\u9762\u5927\u5C0F\u90FD\u4F1A\u5F71\u54CD\u89C2\u611F\u3002","\u968F\u673A"],["\u5F00\u95E8\u7A7A\u95F4","\u659C\u505C\u7ED9\u8F66\u95E8\u7559\u7A7A\u95F4","\u5DE6\u8FB9\u662F\u5899\uFF0C\u53F3\u540E\u6709\u67F1\u3002\u6574\u8F66\u505C\u8FDB\u9EC4\u7EBF\u5185\uFF0C\u56DE\u6B63\u65B9\u5411\u76D8\uFF0C\u7ED9\u5DE6\u524D\u95E8\u7559\u51FA 45\xB0 \u5F00\u95E8\u7A7A\u95F4\u3002\u865A\u7EBF\u662F\u53C2\u8003\uFF0C\u7EFF\u8272\u6247\u5F62\u8868\u793A\u80FD\u5F00\uFF0C\u7EA2\u8272\u8868\u793A\u53D7\u963B\u3002","\u968F\u673A"]]});function Ws(){try{return new Set(JSON.parse(localStorage.getItem("parking.completed.1")||"[]"))}catch{return new Set}}function hu(n){let t=Ws();t.add(n);try{localStorage.setItem("parking.completed.1",JSON.stringify([...t]))}catch{}}var cu,Yd,vi,ja,Qa,Gi,tl=je(()=>{Lr();Or();cu=[["\u7A84\u8DEF\u8FDB\u51FA\u8F66\u4F4D","\u5728\u540C\u4E00\u4E2A\u573A\u5730\u5148\u7EC3\u505C\u8F66\uFF0C\u518D\u7EC3\u9A76\u51FA\u3002\u7559\u610F\u54EA\u4E00\u4FA7\u5148\u6CA1\u7A7A\u95F4\uFF0C\u505C\u7A33\u518D\u6362\u5411\u3002",cn],["\u968F\u673A\u5012\u8F66\u5165\u5E93","\u7EC3\u5B8C\u6574\u5012\u5E93\u3001\u534A\u5E93\u7EA0\u504F\u3001\u540E\u89C6\u955C\u5224\u65AD\u548C\u659C\u505C\u5F00\u95E8\u3002",Nn],["\u7A84\u5DF7\u5B9E\u6218","\u5148\u8FC7\u76F4\u89D2\u5F2F\uFF0C\u518D\u4ECE\u4EA4\u9519\u505C\u8F66\u4E2D\u7A7F\u884C\u3001\u5012\u51FA\u3002\u6700\u540E\u7EC3\u9000\u8BA9\u3001\u5012\u8FDB\u9662\u95E8\u3001\u6389\u5934\u548C\u77ED\u4F4D\u4FA7\u65B9\u3002",_i],["\u4E24\u8F66\u4E4B\u95F4\u600E\u4E48\u5012","\u540C\u4E00\u4E2A\u76EE\u6807\uFF0C\u6BD4\u8F83\u5148\u6446\u5934\u548C\u76F4\u63A5\u5012\u4E24\u79CD\u8DEF\u7EBF\u3002\u518D\u8BD5\u6CA1\u6709\u6807\u7EBF\u7684\u8F66\u4F4D\u3002",[33,5,25]],["\u5012\u6B6A\u4E86\u600E\u4E48\u6551","\u5148\u533A\u5206\u8F66\u8EAB\u6B6A\u548C\u6574\u4F53\u504F\u3002\u8F66\u89D2\u5DF2\u7ECF\u8D34\u67F1\u65F6\uFF0C\u7EC3\u4E60\u505C\u4E0B\u62C9\u6B63\u3002",[17,28,38]],["\u5730\u5E93\u7A84\u4F4D\u600E\u4E48\u8FDB","\u5148\u770B\u5BF9\u9762\u548C\u5C3D\u5934\u80FD\u4E0D\u80FD\u6446\u5934\uFF0C\u518D\u9009\u8D77\u70B9\u3002\u6700\u540E\u7ED9\u9A7E\u9A76\u4FA7\u7559\u51FA\u7A7A\u95F4\u3002",[14,35,34,23]],["\u8DEF\u8FB9\u505C\u8F66\u4E0E\u8131\u56F0","\u4ECE\u524D\u540E\u5939\u8F66\u5230\u5916\u4FA7\u6709\u82B1\u575B\uFF0C\u6700\u540E\u7EC3\u5165\u4F4D\u540E\u4FEE\u6B63\u548C\u88AB\u5939\u51FA\u5E93\u3002",[1,0,31,36]],["\u51FA\u5E93\u600E\u4E48\u907F\u8BA9","\u8F6E\u6D41\u89C2\u5BDF\u540E\u8F6E\u548C\u5916\u6446\u7684\u8F66\u89D2\u3002\u7EC3\u8D34\u67F1\u3001\u524D\u5899\u53D7\u9650\u548C\u5012\u51FA\u9047\u6A2A\u8F66\u3002",[30,15,37]],["\u659C\u5217\u8F66\u4F4D","\u4E24\u4FA7\u90FD\u6709\u90BB\u8F66\uFF0C\u5206\u522B\u7EC3\u5012\u5165\u548C\u6B63\u5165\u3002",[6,12]]],Yd=[["\u9009\u4FEE \xB7 \u8F66\u611F\u4E0E\u7EA0\u504F","\u5355\u72EC\u7EC3\u8C03\u955C\u3001\u4F30\u8DDD\u3001\u8C03\u76F4\u548C\u53CD\u65B9\u5411\u5E73\u79FB\u3002",[19,26,27,32,18,29]],["\u9009\u4FEE \xB7 \u5206\u89E3\u7EC3\u4E60","\u51CF\u5C11\u969C\u788D\uFF0C\u5355\u7EC3\u5207\u5165\u548C\u9A76\u51FA\uFF0C\u518D\u5C1D\u8BD5\u8F66\u5934\u5165\u5E93\u3002",[3,2,4,8,9,7,20,24]],["\u9009\u4FEE \xB7 \u5761\u9053\u4E0E\u73AF\u9053","\u7EC3\u8FDE\u7EED\u5F2F\u9053\u548C\u5761\u9762\u4E0A\u7684\u505C\u8F66\u4F4D\u7F6E\uFF0C\u4E0D\u6A21\u62DF\u6E9C\u8F66\u3002",[21,13,16]]],vi=[...cu,...Yd],ja=[["\u7A84\u8DEF\u8FC7\u4E0D\u53BB","\u6BD4\u8F83\u524D\u8FDB\u4E0E\u5012\u9000\u65F6\u7684\u8F66\u89D2\u8F68\u8FF9\uFF0C\u627E\u51FA\u9700\u8981\u63D0\u524D\u7559\u7A7A\u95F4\u7684\u4F4D\u7F6E\u3002",_i],["\u6CA1\u5730\u65B9\u6446\u8F66\u5934","\u5148\u533A\u5206\u5BF9\u9762\u6709\u5899\u3001\u5C3D\u5934\u5C01\u6B7B\u548C\u53EF\u81EA\u7531\u6446\u5934\u4E09\u79CD\u60C5\u51B5\u3002",[43,47,33,35,34]],["\u6CA1\u6709\u8F66\u4F4D\u7EBF","\u6BD4\u8F83\u90BB\u8F66\u8F66\u8EAB\u7684\u65B9\u5411\u548C\u5B9E\u9645\u95F4\u8DDD\u3002",[25,23]],["\u770B\u4E0D\u51C6\u8DDD\u79BB","\u5148\u731C\u4F4D\u7F6E\uFF0C\u518D\u6838\u5BF9\u3002\u8C03\u955C\u4EE5\u540E\uFF0C\u65E7\u7684\u53C2\u7167\u70B9\u53EF\u80FD\u4F1A\u53D8\u3002",[19,26,27,25]],["\u8F66\u8EAB\u6B6A\u4E86","\u770B\u540C\u4E00\u4FA7\u54EA\u4E00\u5934\u66F4\u7A84\u3002\u5148\u5224\u65AD\u8F66\u5934\u671D\u5411\uFF0C\u518D\u9009\u524D\u8FDB\u6216\u5012\u9000\u3002",[...Nn,38,17,32,18]],["\u4E00\u8FB9\u5BBD\u4E00\u8FB9\u7A84","\u786E\u8BA4\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u518D\u770B\u5BBD\u7684\u90A3\u8FB9\u6709\u6CA1\u6709\u7A7A\u95F4\u3002",[28,29,31,23]],["\u4FA7\u65B9\u8FDB\u4E0D\u53BB","\u5148\u6392\u67E5\u5207\u5165\u65F6\u673A\uFF0C\u518D\u770B\u5916\u4FA7\u8F66\u5934\u662F\u5426\u6709\u7A7A\u95F4\u3002",[45,46,41,1,0,3,2,4]],["\u6015\u8E6D\u67F1\u5B50","\u8F66\u5934\u7ED5\u8FC7\u4E0D\u4EE3\u8868\u540E\u8F6E\u4E5F\u80FD\u8FC7\u3002\u68C0\u67E5\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002",[47,48,14,38,20,30,10]],["\u51FA\u5E93\u88AB\u6321","\u5148\u770B\u51FA\u53E3\u5269\u591A\u5C11\u7A7A\u95F4\uFF0C\u518D\u51B3\u5B9A\u76F4\u51FA\u3001\u5148\u632A\u8F66\u8FD8\u662F\u505C\u4E0B\u3002",[44,46,48,36,37,30,9,8,15,24,22]],["\u5F2F\u9053\u8F6C\u4E0D\u8FC7\u6765","\u5224\u65AD\u5F2F\u9053\u80FD\u5426\u4E00\u6B21\u901A\u8FC7\uFF0C\u5FC5\u8981\u65F6\u505C\u7A33\u6362\u5411\u3002",[10,11,13,16]]],Qa=[["\u5BA4\u5916\u8F66\u573A","\u7528\u90BB\u8F66\u3001\u6807\u7EBF\u548C\u7A7A\u4F4D\u7EC3\u57FA\u672C\u64CD\u4F5C\u3002",[...Nn.filter(n=>n!==52),33,37,19,27,17,32,18,28,29,6,12,5,7,9,23,25]],["\u9A6C\u8DEF\u8FB9","\u7528\u8DEF\u6CBF\u548C\u524D\u540E\u8F66\u53C2\u7167\u3002\u8FD9\u91CC\u662F\u9759\u6001\u573A\u666F\uFF0C\u6CA1\u6709\u6A21\u62DF\u6765\u8F66\u3002",[45,46,41,36,26,3,2,4,1,31,8,0]],["\u5730\u4E0B\u8F66\u5E93","\u4ECE\u4E0B\u5761\u3001\u5165\u5E93\u5230\u9A76\u79BB\u67F1\u4F4D\u3002",[52,47,48,34,35,38,13,14,20,30,15,24]],["\u7A84\u5DF7","\u7559\u610F\u88AB\u5360\u7528\u7684\u901A\u884C\u5BBD\u5EA6\u548C\u8F66\u8F86\u8F6C\u5F2F\u7A7A\u95F4\u3002",[43,44,10,22,42,39,40,11]],["\u5761\u9053\u4E0E\u697C\u9876","\u533A\u5206\u5761\u9762\u505C\u8F66\u4E0E\u8FDE\u7EED\u5F2F\u9053\u3002",[21,16]]],Gi=cu.flatMap(n=>n[2])});function So(n,t,e,i){let s=Zd[e],r=n,o=0,a=0,l=[];for(let h of[...t,{wheel:0,len:0,dir:t.at(-1).dir}]){let u=Math.abs(h.wheel-o)/1.6,d=h.len/1.1,f=.9+u+d+1;l.push({...h,pose:r,turn:o,start:a,steeringTime:u,travelTime:d,duration:f}),a+=f,r=Kt(r,h.len*h.dir,h.wheel),o=h.wheel}function c(h){let u=Math.max(0,l.findLastIndex(P=>P.start<=h)),d=l[u],f=h-d.start-.9,g=Math.max(0,Math.min(1,f/(d.steeringTime||.01))),x=Math.max(0,Math.min(1,(f-d.steeringTime)/(d.travelTime||.01))),m=x*x*(3-2*x),p=Kt(d.pose,m*d.len*d.dir,d.wheel),v=u===l.length-1,M=x>0&&x<1,_=d.dir>0?"\u5012\u8F66":"\u524D\u8FDB",I=d.wheel?d.dir>0?"\u770B\u8F66\u5C3E\u5207\u5165\uFF0C\u7559\u610F\u53E6\u4E00\u4FA7\u8F66\u5934\u5916\u6446\u3002":"\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u7A7A\u95F4\u3002":"\u89C2\u5BDF\u4E24\u8FB9\u95F4\u8DDD\uFF0C\u6162\u6162\u63A5\u8FD1\u76EE\u6807\u3002";if(e<5){let P=i>0?"\u53F3":"\u5DE6",S=i>0?"\u5DE6":"\u53F3";I=["\u5148\u76F4\u5012\uFF0C\u7559\u51FA\u5207\u5165\u7A7A\u95F4\u3002",P+"\u4FA7\u8F66\u5C3E\u5207\u5165\uFF0C\u540C\u65F6\u770B"+S+"\u524D\u89D2\u522B\u78B0"+(e===0?"\u82B1\u575B\u3002":"\u969C\u788D\u3002"),"\u659C\u7740\u76F4\u9000\uFF0C\u770B\u8F66\u5C3E\u79BB\u8DEF\u6CBF\u8FD8\u6709\u591A\u8FDC\u3002","\u53CD\u6253\u8BA9\u8F66\u5934\u8FDB\u4F4D\uFF0C\u770B"+P+"\u524D\u89D2\u80FD\u5426\u7ED5\u5F00\u524D\u8F66\u3002","\u56DE\u6B63\u5411\u524D\u632A\uFF0C\u7559\u51FA\u540E\u8F66\u95F4\u8DDD\u3002"][u]||I}if(e===6||e===12){let P=i>0?"\u53F3":"\u5DE6",S=i>0?"\u5DE6":"\u53F3";I=e===6?["\u5148\u6CBF\u901A\u9053\u76F4\u9000\uFF0C\u770B"+P+"\u955C\u91CC\u5E93\u53E3\u548C\u8F66\u5C3E\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002","\u770B"+P+"\u955C\u786E\u8BA4\u8F66\u5C3E\u5207\u5165\uFF0C\u517C\u987E"+S+"\u524D\u89D2\u5916\u6446\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u5012\uFF0C\u7559\u610F\u540E\u65B9\u8DEF\u6CBF\u3002"][u]:["\u5148\u6CBF\u901A\u9053\u76F4\u884C\uFF0C\u89C2\u5BDF"+P+"\u4FA7\u5E93\u53E3\uFF0C\u8FC7\u65E9\u8F6C\u5F2F\u5BB9\u6613\u8E6D\u90BB\u8F66\u3002","\u770B"+P+"\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u7559\u610F"+S+"\u524D\u89D2\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u884C\uFF0C\u7559\u610F\u524D\u65B9\u8DEF\u6CBF\u3002"][u]}(e===28||e===29)&&(I=["\u5148\u5411\u5BBD\u7684\u4E00\u4FA7\u632A\u3002\u89C2\u5BDF\u7A84\u4FA7\u8F66\u5C3E\uFF0C\u907F\u514D\u5916\u6446\u78B0\u8F66\u3002","\u53CD\u6253\uFF0C\u8BA9\u8F66\u5934\u4E0E\u8F66\u5C3E\u91CD\u65B0\u5BF9\u9F50\u3002","\u4E24\u4FA7\u95F4\u8DDD\u63A5\u8FD1\u4E86\uFF0C\u56DE\u6B63\u76F4\u5012\u3002"][u]||I),e===31&&(I=["\u5411\u53F3\u524D\u65B9\u632A\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u53CD\u6253\u6446\u5E73\uFF0C\u524D\u65B9\u7A7A\u95F4\u53D8\u5C0F\uFF0C\u505C\u7A33\u518D\u6362\u6321\u3002","\u5411\u53F3\u540E\u65B9\u632A\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5916\u6446\u3002","\u53CD\u6253\u6536\u6B63\uFF0C\u522B\u8BA9\u8F66\u5C3E\u8D34\u8FD1\u540E\u8F66\u3002"][u]||I),(e===13||e===16)&&(I=["\u76F4\u884C\u5230\u5F2F\u9053\u5165\u53E3\u3002","\u4FDD\u6301\u5F2F\u9053\u89D2\u5EA6\uFF0C\u89C2\u5BDF\u5185\u5899\u4E0E\u5916\u4FA7\u8F66\u5934\u3002","\u51FA\u53E3\u5904\u56DE\u6B63\uFF0C\u5BF9\u51C6\u7EC8\u70B9\u6846\u3002"][u]||I),[17,18,32].includes(e)&&(I=u===0?"\u4E24\u7AEF\u8DDD\u79BB\u9010\u6E10\u63A5\u8FD1\uFF0C\u51C6\u5907\u56DE\u6B63\u3002":"\u8F66\u8EAB\u5E73\u884C\u4E86\uFF0C\u4FDD\u6301\u76F4\u7EBF\u3002"),[10,15,20,30].includes(e)&&d.wheel&&(I="\u524D\u8F6E\u7ED5\u8FC7\u540E\uFF0C\u540E\u8F6E\u8FD8\u4F1A\u5411\u5185\u5207\u3002\u770B\u5185\u540E\u8F6E\u4E0E\u5916\u524D\u89D2\uFF0C\u7559\u610F\u4E24\u8FB9\u95F4\u8DDD\u3002"),e===19&&(I="\u770B\u9EC4\u3001\u767D\u4E24\u4E2A\u628A\u624B\u4E0E\u8F66\u4F4D\u7EBF\u7684\u76F8\u5BF9\u4F4D\u7F6E\uFF0C\u8FDC\u5904\u7684\u7EBF\u4F1A\u56E0\u900F\u89C6\u6536\u7A84\u3002"),e===26&&(I="\u524D\u8F66\u540E\u6760\u4F1A\u9010\u6E10\u88AB\u906E\u4F4F\u3002\u505C\u4E0B\u540E\u6838\u5BF9\u95F4\u8DDD\uFF0C\u522B\u628A\u906E\u6321\u4F4D\u7F6E\u5F53\u4F5C\u56FA\u5B9A\u8DDD\u79BB\u3002"),e===27&&(I="\u53F3\u955C\u770B\u7ACB\u67F1\uFF0C\u540E\u65B9\u770B\u5899\u3002\u505C\u8F66\u540E\u7528\u6D4B\u8DDD\u6838\u5BF9\u6700\u8FD1\u969C\u788D\u3002"),(e===30||e===9||e===15)&&(I=["\u5148\u76F4\u884C\uFF0C\u8BA9\u540E\u8F6E\u79BB\u5F00\u8F66\u4F4D\u3002","\u770B\u53F3\u540E\u8F6E\u4E0E\u5185\u4FA7\u95F4\u9699\uFF0C\u7559\u610F\u5DE6\u524D\u89D2\u3002","\u8F66\u8EAB\u987A\u76F4\u540E\u56DE\u6B63\u3002"][u]||I),s?.[u]&&(I=us(s[u],e,i)),v&&(I="\u770B\u5DE6\u53F3\u95F4\u8DDD\u548C\u8F66\u8EAB\u65B9\u5411\uFF0C\u505C\u7A33\uFF0C\u65B9\u5411\u76D8\u56DE\u6B63\u3002");let T=d.wheel-d.turn,R=Ze(d.turn,d.wheel);return{index:u,pose:p,turn:d.turn+g*T,gear:d.dir,speed:M?6*x*(1-x)*1.1:0,title:f<d.steeringTime?R:v?"\u505C\u8F66\u56DE\u6B63":x>=1?"\u505C\u8F66\u89C2\u5BDF":_+" \xB7 \u5269 "+((1-m)*d.len).toFixed(2)+" \u7C73",tip:I,remaining:l.slice(u).filter(P=>P.len).map((P,S)=>({wheel:P.wheel,dir:P.dir,len:P.len*(S?1:1-m)})).filter(P=>P.len>.01)}}return{segments:l,total:a,sample:c,time:0,playing:!0,rate:1}}function uu(n,t,e,i,s){let r=Math.ceil(i/.04);for(let o=1;o<=r;o++){let a=i*o/r,l=Kt(n,t*a,e),c=s(l);if(c||o===r)return{pose:l,hit:c,len:a,dir:t,wheel:e}}}function el(n,t,e,i){if(!e?.wheel)return;let s=Math.sign(e.wheel);n.save(),n.setLineDash([]);for(let[r,o,a]of[[s*.76,0,"#72f3cf"],[-s*.9,-3.3,"#ff9586"]]){n.beginPath();for(let l=0;l<=80;l++){let c=Kt(t,e.len*e.dir*l/80,e.wheel);n.lineTo(c.x+r*Math.cos(c.t)+o*Math.sin(c.t),c.z-r*Math.sin(c.t)+o*Math.cos(c.t))}n.strokeStyle=a,n.lineWidth=Math.max(.08,2.5/i),n.stroke()}n.restore()}var Zd,nl=je(()=>{Or();Vi();Dr();Zd={43:["\u6CBF\u8F66\u9053\u8D70\uFF0C\u53F3\u955C\u627E\u4E24\u8F66\u95F4\u7684\u7F3A\u53E3\u3002","\u5DE6\u6253\u6B7B\u53EA\u6446\u4E00\u70B9\uFF0C\u8F66\u5934\u79BB\u5899\u8FD8\u8981\u6709\u4F59\u91CF\u3002","\u53F3\u6253\u6B7B\u5012\uFF0C\u8BA9\u8F66\u5C3E\u5BF9\u7740\u7A7A\u4F4D\uFF0C\u76EF\u5DE6\u540E\u89D2\u3002","\u5DE6\u6253\u6B7B\u5F80\u524D\u62C9\u4E00\u70B9\uFF0C\u522B\u8BA9\u8F66\u5934\u9876\u5899\u3002","\u53F3\u6253\u6B7B\u518D\u5012\uFF0C\u68C0\u67E5\u4E24\u8FB9\u8F66\u89D2\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u6B63\uFF0C\u4E24\u4FA7\u8F66\u8EAB\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u76F4\u5012\uFF0C\u6CE8\u610F\u540E\u5899\u3002"],44:["\u5148\u76F4\u51FA\uFF0C\u524D\u9762\u662F\u5899\uFF0C\u522B\u6025\u7740\u4E00\u628A\u8F6C\u5B8C\u3002","\u5DE6\u6253\u6B7B\u77ED\u5012\uFF0C\u76EF\u5DE6\u540E\u89D2\u3002","\u53F3\u6253\u6B7B\u524D\u8FDB\uFF0C\u6CE8\u610F\u5DE6\u524D\u89D2\u5916\u6446\u3002","\u5DE6\u6253\u6B7B\u5012\u4E00\u70B9\uFF0C\u7ED9\u8F66\u5934\u7559\u7A7A\u95F4\u3002","\u5411\u53F3\u524D\u65B9\u9A76\u51FA\uFF0C\u53F3\u540E\u8F6E\u522B\u5207\u5230\u90BB\u8F66\u3002","\u5411\u5DE6\u5012\u4E00\u70B9\uFF0C\u8F66\u8EAB\u4E0E\u901A\u9053\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u9A76\u79BB\uFF0C\u68C0\u67E5\u8F66\u5C3E\u3002"],45:["\u76F4\u9000\uFF0C\u5148\u770B\u524D\u8F66\u540E\u89D2\u3002","\u53F3\u6253\u6B7B\u5012\u5165\uFF0C\u76EF\u5DE6\u524D\u89D2\u548C\u5916\u5899\u3002","\u5DE6\u6253\u6B7B\u5012\uFF0C\u53F3\u540E\u89D2\u522B\u538B\u4E0A\u8DEF\u6CBF\u3002","\u53F3\u6253\u6B7B\u5F80\u524D\u632A\uFF0C\u6CE8\u610F\u524D\u8F66\u3002","\u5DE6\u6253\u6B7B\u518D\u5012\uFF0C\u8F66\u5C3E\u9760\u8FD1\u8DEF\u6CBF\u5C31\u505C\u3002","\u53F3\u6253\u6B7B\u5F80\u524D\u632A\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u3002","\u5DE6\u6253\u6B7B\u6162\u9000\uFF0C\u8F66\u8EAB\u4E0E\u8DEF\u6CBF\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u5F80\u524D\u632A\uFF0C\u5E73\u8861\u524D\u540E\u95F4\u8DDD\u3002"],46:["\u5148\u76F4\u9000\u4E00\u70B9\uFF0C\u7559\u610F\u540E\u8F66\u3002","\u5DE6\u6253\u6B7B\u524D\u8FDB\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u3002","\u53F3\u6253\u6B7B\u5C11\u9000\uFF0C\u6CE8\u610F\u540E\u8F66\u548C\u8DEF\u6CBF\u3002","\u518D\u5411\u5DE6\u524D\u632A\uFF0C\u8BA9\u8F66\u5934\u79BB\u5F00\u8F66\u4F4D\u3002","\u5411\u53F3\u77ED\u5012\uFF0C\u76EF\u4F4F\u53F3\u540E\u89D2\u3002","\u5411\u5DE6\u5F00\uFF0C\u786E\u8BA4\u53F3\u524D\u89D2\u80FD\u7ED5\u5F00\u524D\u8F66\u3002","\u5411\u53F3\u6536\u6B63\uFF0C\u6CE8\u610F\u5DE6\u524D\u89D2\u548C\u5BF9\u5899\u3002","\u56DE\u6B63\u76F4\u884C\uFF0C\u68C0\u67E5\u53F3\u4FA7\u8F66\u8EAB\u3002"],47:["\u770B\u53F3\u4FA7\u5899\u5934\u548C\u5DE6\u8FB9\u67F1\u5B50\uFF0C\u5148\u627E\u5E93\u53E3\u3002","\u5F80\u5DE6\u6446\u5934\uFF0C\u7ED9\u8F66\u5C3E\u7559\u51FA\u5165\u5E93\u89D2\u5EA6\u3002","\u5411\u53F3\u5012\uFF0C\u770B\u53F3\u5899\uFF0C\u540C\u65F6\u9632\u5DE6\u540E\u89D2\u8E6D\u67F1\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u76F4\uFF0C\u6CE8\u610F\u5BF9\u5899\u3002","\u56DE\u6B63\u5012\u5165\u3002\u53F3\u4FA7\u9760\u5899\uFF0C\u5DE6\u8FB9\u7ED9\u9A7E\u9A76\u5458\u7559\u7A7A\u95F4\u3002"],48:["\u76F4\u884C\u5230\u8F66\u5C3E\u63A5\u8FD1\u5E93\u53E3\uFF0C\u76EF\u4F4F\u5BF9\u5899\u3002","\u5411\u5DE6\u5012\uFF0C\u68C0\u67E5\u5DE6\u540E\u89D2\u548C\u67F1\u5B50\u3002","\u5F80\u53F3\u5F00\uFF0C\u6CE8\u610F\u53F3\u540E\u8F6E\u548C\u5899\u5934\u3002","\u5F80\u5DE6\u540E\u65B9\u632A\u6B63\uFF0C\u7559\u610F\u8F66\u5C3E\u3002","\u56DE\u6B63\u76F4\u884C\uFF0C\u786E\u8BA4\u8F66\u5C3E\u5DF2\u79BB\u5F00\u5899\u89D2\u3002"],10:["\u53F3\u4FA7\u5899\u89D2\u6321\u4F4F\u540E\u8F6E\u8DEF\u7EBF\uFF0C\u5148\u5411\u524D\u7559\u8DB3\u8F6C\u5F2F\u7A7A\u95F4\u3002","\u540C\u65F6\u68C0\u67E5\u53F3\u540E\u8F6E\u4E0E\u5DE6\u524D\u89D2\uFF0C\u8F6C\u65E9\u5207\u5899\uFF0C\u8F6C\u665A\u9876\u4F4F\u524D\u65B9\u3002","\u8F66\u8EAB\u6CBF\u65B0\u901A\u9053\u6446\u76F4\u540E\u56DE\u6B63\u3002"],11:["\u9760\u53F3\u63A5\u8FD1\u6389\u5934\u4F4D\u7F6E\uFF0C\u68C0\u67E5\u53F3\u540E\u89D2\u3002","\u5411\u5DE6\u8F6C\u5230\u5BF9\u5899\u9644\u8FD1\uFF0C\u8F66\u5934\u7559\u4F59\u91CF\u3002","\u505C\u7A33\u518D\u5411\u53F3\u5012\uFF0C\u76EF\u4F4F\u8F66\u5C3E\u3002","\u5C0F\u5E45\u5411\u5DE6\u524D\u8FDB\uFF0C\u522B\u9876\u4F4F\u524D\u5899\u3002","\u518D\u5411\u53F3\u5012\uFF0C\u7559\u610F\u8F66\u5C3E\u548C\u524D\u89D2\u3002","\u5411\u5DE6\u8F6C\u56DE\u901A\u9053\u65B9\u5411\uFF0C\u6CE8\u610F\u53F3\u540E\u89D2\u3002","\u56DE\u6B63\u9A76\u79BB\u3002"],22:["\u5148\u504F\u5DE6\uFF0C\u7ED9\u53F3\u8FB9\u7684\u8F66\u7559\u7A7A\u95F4\u3002","\u5411\u53F3\u6536\u6B63\uFF0C\u522B\u8BA9\u5DE6\u524D\u89D2\u626B\u5899\u3002","\u76F4\u884C\u5230\u8F66\u5C3E\u8BA9\u5F00\u7B2C\u4E00\u8F86\u8F66\u3002","\u627E\u53F3\u8FB9\u7A7A\u9699\uFF0C\u76EF\u4F4F\u53F3\u524D\u89D2\u3002","\u53CD\u6253\u6446\u76F4\uFF0C\u786E\u8BA4\u5DE6\u4FA7\u7ED5\u8FC7\u7B2C\u4E8C\u8F86\u8F66\u3002","\u4E24\u8FB9\u770B\u9F50\u540E\u76F4\u884C\u3002"],39:["\u524D\u9762\u6709\u8F66\uFF0C\u5148\u786E\u8BA4\u540E\u65B9\u548C\u53F3\u4FA7\u51F9\u4F4D\u3002","\u8F66\u5C3E\u5F80\u53F3\u8FDB\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5899\u6446\u3002","\u53CD\u6253\u6446\u5E73\uFF0C\u786E\u8BA4\u8F66\u5934\u4E5F\u9000\u51FA\u4E3B\u8DEF\u3002","\u770B\u540E\u5899\uFF0C\u522B\u8BA9\u8F66\u5C3E\u9876\u5230\u5C3D\u5934\u3002"],40:["\u6CBF\u9662\u95E8\u524D\u901A\u9053\u884C\u9A76\uFF0C\u7559\u610F\u5BF9\u5899\u3002","\u5C0F\u5E45\u5411\u5DE6\u6446\u5934\uFF0C\u8F66\u5C3E\u5BF9\u51C6\u95E8\u53E3\u3002","\u5411\u53F3\u5012\uFF0C\u76EF\u8FD1\u4FA7\u95E8\u67F1\u548C\u5916\u6446\u7684\u8F66\u5934\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u4E00\u70B9\uFF0C\u522B\u9876\u4F4F\u5BF9\u5899\u3002","\u518D\u5411\u53F3\u5012\uFF0C\u6BD4\u8F83\u4E24\u4FA7\u95E8\u67F1\u3002","\u5411\u5DE6\u524D\u65B9\u4FEE\u6B63\uFF0C\u8BA9\u8F66\u8EAB\u5E73\u884C\u95E8\u6846\u3002","\u56DE\u6B63\u76F4\u9000\uFF0C\u786E\u8BA4\u4E24\u8FB9\u90FD\u80FD\u8FC7\u3002"],41:["\u770B\u524D\u8F66\u540E\u89D2\uFF0C\u5224\u65AD\u4F55\u65F6\u5F00\u59CB\u5207\u5165\u3002","\u5411\u53F3\u5012\uFF0C\u5DE6\u524D\u89D2\u4F1A\u9760\u8FD1\u5BF9\u5899\u3002","\u5411\u5DE6\u53CD\u6253\uFF0C\u517C\u987E\u53F3\u524D\u89D2\u548C\u540E\u8F66\u3002","\u5411\u53F3\u524D\u632A\uFF0C\u6CE8\u610F\u524D\u8F66\u3002","\u5411\u5DE6\u5012\uFF0C\u628A\u8F66\u8EAB\u6446\u5E73\uFF0C\u7559\u610F\u540E\u8F66\u3002","\u56DE\u6B63\u5411\u524D\uFF0C\u5E73\u8861\u524D\u540E\u95F4\u8DDD\u3002"],42:["\u89C2\u5BDF\u540E\u65B9\u4E24\u8F86\u8F66\uFF0C\u5148\u76F4\u9000\u3002","\u5411\u5DE6\u5012\uFF0C\u8F66\u5934\u5411\u53F3\u626B\uFF0C\u68C0\u67E5\u5899\u9762\u3002","\u5411\u53F3\u53CD\u6253\uFF0C\u522B\u8BA9\u8F66\u5C3E\u8D34\u5230\u53F3\u4FA7\u65C1\u8F66\u3002","\u56DE\u6B63\u76F4\u9000\uFF0C\u7B49\u8F66\u5934\u4E5F\u8BA9\u5F00\u65C1\u8F66\u3002","\u8F66\u5C3E\u5411\u53F3\u632A\uFF0C\u68C0\u67E5\u5DE6\u524D\u89D2\u3002","\u5411\u5DE6\u6536\u6B63\uFF0C\u8F66\u5C3E\u63A5\u8FD1\u51FA\u53E3\u3002"],14:["\u770B\u4E24\u6839\u67F1\u5B50\u4E4B\u95F4\u7684\u5165\u53E3\uFF0C\u7559\u51FA\u6446\u5934\u7A7A\u95F4\u3002","\u8F66\u5934\u5411\u5DE6\u6446\uFF0C\u786E\u8BA4\u5916\u4FA7\u7A7A\u95F4\uFF0C\u505C\u7A33\u518D\u6362\u5012\u6321\u3002","\u53F3\u540E\u89D2\u7ED5\u8FC7\u8FD1\u67F1\u65F6\uFF0C\u4E5F\u8981\u68C0\u67E5\u5DE6\u4FA7\u67F1\u89D2\u3002","\u8F66\u8EAB\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u770B\u540E\u5899\uFF0C\u522B\u53EA\u76EF\u4E00\u8FB9\u3002"],23:["\u5BF9\u6BD4\u4E24\u8F86\u90BB\u8F66\uFF0C\u9A7E\u9A76\u4FA7\u9700\u8981\u591A\u7559\u7A7A\u3002","\u6446\u5934\u540E\u505C\u7A33\uFF0C\u786E\u8BA4\u8F66\u5C3E\u6307\u5411\u8F66\u4F4D\u3002","\u89C2\u5BDF\u53F3\u955C\uFF0C\u522B\u4E3A\u5DE6\u4FA7\u5F00\u95E8\u6324\u6389\u53F3\u4FA7\u95F4\u8DDD\u3002","\u8F66\u8EAB\u5E73\u884C\u65F6\u76F4\u9000\uFF0C\u6838\u5BF9\u4E24\u8FB9\u5B9E\u9645\u95F4\u8DDD\u3002"],25:["\u90BB\u8F66\u524D\u7AEF\u4E0D\u9F50\uFF0C\u5148\u770B\u4E24\u8F66\u4E4B\u95F4\u7684\u7A7A\u9699\u3002","\u770B\u4E24\u8F86\u8F66\u7684\u4FA7\u9762\u5224\u65AD\u65B9\u5411\uFF0C\u540C\u65F6\u68C0\u67E5\u5DE6\u524D\u89D2\u3002","\u4E0E\u90BB\u8F66\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u68C0\u67E5\u540E\u5899\u3002"],33:["\u627E\u53F3\u4FA7\u7A7A\u4F4D\uFF0C\u770B\u901A\u9053\u5DE6\u8FB9\u6709\u6CA1\u6709\u6446\u5934\u7A7A\u95F4\u3002","\u5411\u5DE6\u6446\u51FA\u89D2\u5EA6\uFF0C\u8BA9\u8F66\u5C3E\u671D\u5411\u7A7A\u4F4D\uFF0C\u505C\u7A33\u3002","\u6362\u5012\u6321\uFF0C\u53F3\u955C\u770B\u8FD1\u4FA7\u8F66\u89D2\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5916\u6446\u3002","\u4E24\u8FB9\u8F66\u8EAB\u8D8B\u4E8E\u5E73\u884C\uFF0C\u56DE\u6B63\u5E76\u89C2\u5BDF\u540E\u5899\u3002"],34:["\u5411\u540E\u770B\u6E05\u901A\u9053\uFF0C\u5DE6\u955C\u627E\u90BB\u8F66\uFF0C\u517C\u987E\u5C3D\u5934\u5899\u9762\u3002","\u8F66\u5C3E\u5411\u5DE6\u7ED5\u5F00\u90BB\u8F66\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u5916\u6446\u548C\u5899\u9762\u3002","\u5BF9\u6B63\u540E\u76F4\u9000\uFF0C\u517C\u987E\u8EAB\u4FA7\u548C\u540E\u65B9\u4E24\u9762\u5899\u3002"],35:["\u5148\u770B\u5BF9\u9762\u5899\uFF0C\u5224\u65AD\u8F66\u5934\u8FD8\u80FD\u6446\u591A\u5C11\u3002","\u5C0F\u89D2\u5EA6\u6446\u5934\uFF0C\u7ED9\u5899\u9762\u7559\u4F59\u91CF\uFF0C\u505C\u7A33\u3002","\u5012\u5230\u5E93\u53E3\u5C31\u505C\uFF0C\u5DE6\u540E\u89D2\u63A5\u8FD1\u90BB\u8F66\uFF0C\u522B\u786C\u6324\u3002","\u5411\u5DE6\u524D\u65B9\u8C03\u6574\uFF0C\u76EF\u4F4F\u524D\u5899\uFF0C\u8F66\u8EAB\u6446\u6B63\u5C31\u505C\u3002","\u505C\u7A33\u6362\u5012\u6321\uFF0C\u56DE\u6B63\u540E\u770B\u4E24\u4FA7\u95F4\u9699\u3002"],36:["\u5148\u770B\u540E\u8F66\u548C\u8DEF\u6CBF\u3002\u76F4\u9000\u7ED9\u524D\u8F66\u7559\u7A7A\u95F4\uFF0C\u505C\u7A33\u3002","\u786E\u8BA4\u901A\u9053\u65E0\u4EBA\u65E0\u8F66\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u548C\u524D\u8F66\u540E\u89D2\u3002","\u8F66\u5934\u8BA9\u5F00\u524D\u8F66\u540E\uFF0C\u68C0\u67E5\u53F3\u4FA7\u8F66\u8EAB\u3002","\u770B\u53F3\u540E\u8F6E\u80FD\u5426\u7ED5\u5F00\u524D\u8F66\uFF0C\u56DE\u5230\u901A\u9053\u3002","\u6CBF\u901A\u9053\u6446\u76F4\uFF0C\u56DE\u6B63\u3002"],37:["\u5012\u51FA\u65F6\u770B\u4E24\u4FA7\u8F66\u89D2\uFF0C\u540C\u65F6\u786E\u8BA4\u540E\u65B9\u901A\u9053\u3002","\u8F66\u5C3E\u5411\u53F3\uFF0C\u5DE6\u524D\u89D2\u5411\u5916\u626B\u3002\u63A5\u8FD1\u6A2A\u8F66\u524D\u505C\u7A33\u3002","\u91CD\u65B0\u89C2\u5BDF\u901A\u9053\uFF0C\u6362\u524D\u8FDB\u6321\uFF0C\u56DE\u6B63\u9A76\u79BB\u3002"],38:["\u5DE6\u540E\u89D2\u8D34\u67F1\uFF0C\u522B\u7EE7\u7EED\u76F4\u5012\u3002\u5411\u5DE6\u524D\u65B9\u62C9\u6B63\uFF0C\u89C2\u5BDF\u4E24\u4FA7\u8F66\u89D2\u3002","\u68C0\u67E5\u5DE6\u955C\uFF0C\u786E\u8BA4\u67F1\u5B50\u65C1\u6709\u4F59\u91CF\uFF0C\u518D\u56DE\u6B63\u5012\u5165\u3002"]}});function fu(n,t,e,i){let s=gi(n.find(h=>h.kind==="ego")),r=So(s,t,e,i),o=[],a=0,l=r.segments.slice(0,-1).map((h,u)=>{let d=u===0?.45:h.dir!==t[u-1].dir?.48:.24,f=Math.max(.55,h.travelTime*.45),g=a,x=g+d,m=x+f;a=m;let p=h.start+.9+h.steeringTime;for(let v=0;v<=32;v++){let M=de(r.sample(p+h.travelTime*v/32).pose);for(let _ of[-.9,.9])for(let I of[-2.2,2.2])o.push(ge(M,_,I))}return{from:g,go:x,end:m,t:p,n:h}});a+=1.15;function c(h){let u=l.find(v=>h<v.end);if(!u)return r.sample(r.total);let{from:d,go:f,end:g,t:x,n:m}=u,p=h<f?x-m.steeringTime*(f-h)/(f-d):x+m.travelTime*(h-f)/(g-f);return r.sample(p)}return{bounds:o,total:a,sample:c}}function du(n,t){let{width:e,height:i}=n.canvas,s=n.getTransform(),r=1;for(let o of t){let{x:a,y:l}=s.transformPoint({x:o.x,y:o.z});r=Math.min(r,(e/2-18)/Math.abs(a-e/2),(i/2-20)/Math.abs(l-i/2))}r<1&&(n.resetTransform(),n.translate(e/2,i/2),n.scale(r,r),n.translate(-e/2,-i/2),n.transform(s.a,s.b,s.c,s.d,s.e,s.f))}function pu(n,t,e){let i=n.getContext("2d"),s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=matchMedia("(prefers-reduced-motion: reduce)"),o=r.matches,a=!1,l=0,c=null,h=0,u,d;function f(){let m=u.sample(h);i.drawImage(s,0,0),i.save(),i.setTransform(d),Un(i,de(m.pose),Math.hypot(d.a,d.b)),i.translate(m.pose.x,m.pose.z),i.rotate(-m.pose.t);for(let M of[-.89,.89])i.save(),i.translate(M,-2.7),i.rotate(-m.turn/1.5*Math.atan(2.7/4)),i.fillStyle="#0b2032",i.fillRect(-.105,-.33,.21,.66),i.restore();i.restore();let p=m.gear===1?"\u5012\u8F66":"\u524D\u8FDB",v=h>=u.total-1.15?"\u5230\u4F4D":p;t.textContent!==v&&(t.textContent=v),e.style.transform="scaleX("+Math.min(1,h/(u.total-1.15))+")"}function g(m){c===null&&(c=m),m-c>=1e3/30-1&&(h=(h+Math.min(m-c,100)/1e3)%u.total,c=m,f()),l=requestAnimationFrame(g)}function x(){cancelAnimationFrame(l),c=null,t.setAttribute("aria-label",o?"\u64AD\u653E\u8BFE\u7A0B\u9884\u89C8":"\u6682\u505C\u8BFE\u7A0B\u9884\u89C8"),t.classList.toggle("paused",o),u&&a&&!o&&!document.hidden&&(l=requestAnimationFrame(g))}return t.onclick=n.onclick=()=>{u&&(o=!o,x())},r.addEventListener("change",()=>{o=r.matches,x()}),document.addEventListener("visibilitychange",x),new IntersectionObserver(([m])=>{a=m.isIntersecting,x()}).observe(n),(m,p)=>{u=m,h=0,d=p(s),t.hidden=e.hidden=!u,u?f():i.drawImage(s,0,0),x()}}var mu=je(()=>{nl();si()});function Jd(n,t,e){let i={43:[-4.9,-2.3,-4.9,2.3],44:[-4.9,-2.3,-4.9,2.3],45:[-1.65,2.1,-1.65,7.9],46:[-1.65,2.1,-1.65,7.9],47:[-1.58,2.2,1.18,2.2],48:[-1.58,2.2,1.18,2.2],10:[-5.23,6.1,-2.1,6.1],11:[-3.35,4.9,3.35,4.9],22:[-2.42,6.7,.37,6.7],42:[-.37,-5,2.42,-5],39:[1.32,7.3,3.56,7.3],40:[-1.3,2.4,1.3,2.4],41:[-1.75,2,-1.75,8]};if(!i[t])return;let[s,r,o,a]=i[t],l=n.getTransform(),c=l.transformPoint({x:s*e,y:r}),h=l.transformPoint({x:o*e,y:a}),u=Math.abs(c.y-h.y)>Math.abs(c.x-h.x),d=Number(Math.hypot(o-s,a-r).toFixed(2))+" m";n.save(),n.resetTransform(),n.strokeStyle="#ffcf76",n.lineWidth=4,n.beginPath(),n.moveTo(c.x,c.y),n.lineTo(h.x,h.y);for(let v of[c,h]){let M=u?11:0,_=u?0:11;n.moveTo(v.x-M,v.y-_),n.lineTo(v.x+M,v.y+_)}let f=(c.x+h.x)/2,g=(c.y+h.y)/2,x=f,m=g;u&&!cn.includes(t)?(m=g+Math.sign(g-310)*(Math.abs(c.y-h.y)/2+52),m<165&&f>720&&(x=f-168)):t===47||t===48?x=Math.max(c.x,h.x)+125:t!==11&&t!==41&&!cn.includes(t)&&(x=f+e*(Math.abs(c.x-h.x)/2+104)),n.moveTo(f,g),n.lineTo(x,m),n.stroke(),n.font="bold 36px system-ui",n.textAlign="center",n.textBaseline="middle";let p=n.measureText(d).width+34;n.fillStyle="#162130",n.beginPath(),n.roundRect(x-p/2,m-29,p,58,13),n.fill(),n.fillStyle="#ffcf76",n.fillText(d,x,m),n.restore()}function gu(n,t,e,i,s){let r=n.getContext("2d"),o=n.width,a=n.height;r.save(),r.fillStyle="#253342",r.fillRect(0,0,o,a),r.fillStyle="#ffffff16";for(let h=0;h<o;h+=28)for(let u=0;u<a;u+=28)r.fillRect(h,u,2,2);let l=[];if(r.translate(o/2,a/2),t>=2&&t<=4)r.scale(57,57),r.rotate(-Math.PI/2),r.translate(-1.36*e,-5),l=i;else if(t===-1){r.scale(46,46),r.translate(0,-2.5);for(let h=-3;h<=3;h++)l.push({...ht("bay",h*3.1,4.55),target:!1});l.push(ht("ego",5*e,-.6,-e*Math.PI/2),ht("car",-3.1,4.7),ht("car",3.1,4.9)),t===-1&&l.push(ht("bed",-8,0,Math.PI/2),ht("pillar",-5,1),ht("cone",-1,0))}else{l=i;let h=l.filter(p=>["ego","bay","car"].includes(p.kind)),u=h.map(p=>p.x),d=h.map(p=>p.z),f=[22,39,41,42,45,46].includes(t),g=Math.max(...u)-Math.min(...u),x=Math.max(...d)-Math.min(...d),m=t===13||t===16?24:f?Math.min(o/(x+7),a/(g+9)):Math.min(o/(g+8),a/(x+(t===10||t===11||cn.includes(t)?10:6)));f&&r.rotate(Math.PI/2),r.scale(m,m),t===13||t===16?r.translate(0,-4):r.translate(-(Math.max(...u)+Math.min(...u))/2,-(Math.max(...d)+Math.min(...d))/2+(t===10||t===11?1:0))}s&&du(r,s.bounds);for(let h of cs(l))if(!(s&&h.kind==="ego")&&(h.unmarked||Un(r,h,46),h.kind==="bed")){r.fillStyle="#76ae79";for(let u=-h.h/2+.5;u<h.h/2;u+=.85)r.beginPath(),r.arc(h.x,h.z+u,.38,0,7),r.fill()}Jd(r,t,bo(t)?e:1);let c=r.getTransform();return r.restore(),c}function xu(n,t,e,i,s){let r=Xt("home"),o=Xt("driving"),a=pu(Xt("preview"),Xt("previewToggle"),Xt("previewProgress")),l=vi,c=Gi[0],h=1,u=0,d=()=>Gi.find(T=>!Ws().has(T))??Gi[0];function f(T){c=T;let[,R,P,S]=fs[T],b=(at,Z)=>us(at,Z,h);Xt("courseTitle").textContent=b(R,T);let D=Nn.includes(T),{items:G,path:H}=hs(T,!1,h);Xt("preview").setAttribute("aria-label",D?"\u968F\u673A\u7EC3\u4E60\u793A\u610F\u56FE":"\u8BFE\u7A0B\u8DEF\u7EBF\u52A8\u753B"),Xt("watch").hidden=D,Xt("begin").firstChild.textContent=D?"\u968F\u673A\u7EC3\u4E60 ":"\u81EA\u5DF1\u7EC3 ",Xt("focus").textContent=b(P,T),Xt("difficulty").textContent=S,Xt("mirrorLot").hidden=D||!bo(T),Xt("mirrorDrill").hidden=!D||T===51,Xt("pairLesson").hidden=!D&&!cn.includes(T),Xt("pairLesson").textContent=D?T===50?"\u53EA\u7EC3\u534A\u5E93\u7EA0\u504F \u2192":"\u4ECE\u5E93\u5916\u5012\u5165 \u2192":T%2?"\u540C\u573A\u5730\u7EC3\u51FA\u5E93 \u2192":"\u540C\u573A\u5730\u7EC3\u5165\u5E93 \u2192",Xt("mirrorLot").textContent=_i.includes(T)||cn.includes(T)?h>0?"\u5DE6\u53F3\u4E92\u6362 \u21C4":"\u6062\u590D\u539F\u5411 \u21C4":b("\u53F3\u4FA7\u5165\u4F4D \u21C4",T),Xt("breadcrumb").textContent=l[u][0]+"\u3000/\u3000\u7B2C "+(l[u][2].indexOf(T)+1)+" \u8BFE";let W=Ws();Xt("overall").textContent="\u4E3B\u7EBF "+Gi.filter(at=>W.has(at)).length+" / "+Gi.length;let Q=Xt("categories");Q.replaceChildren(),l.forEach(([at,Z,dt],gt)=>{let wt=document.createElement("button");wt.className="chapterRow",wt.setAttribute("aria-label",at),wt.setAttribute("aria-expanded",String(u===gt));let Wt=String(gt+1).padStart(2,"0");if(wt.innerHTML="<span>"+Wt+"</span>"+at+"<em>"+dt.filter(C=>W.has(C)).length+" / "+dt.length+"\u3000"+(gt===u?"\u2212":"+")+"</em>",wt.onclick=()=>{u=gt,f(dt.find(C=>!W.has(C))??dt[0]),Q.querySelector("[aria-expanded=true]").scrollIntoView({block:"nearest"})},Q.append(wt),u!==gt)return;let Zt=document.createElement("div");Zt.id="choices";let K=document.createElement("p");K.id="objective",K.textContent=Z,Zt.append(K);for(let C of dt){let U=document.createElement("button");U.classList.toggle("selected",C===T),U.dataset.id=C,U.innerHTML="<span>"+(W.has(C)?"\u2713":"\u25CB")+"</span>"+b(fs[C][1],C)+"<em>"+fs[C][3]+"</em>",U.onclick=()=>{f(C),innerWidth<731&&(r.scrollTop=0)},Zt.append(U)}Q.append(Zt)});let q=D?null:fu(G,H,T,h);a(q,at=>gu(at,T,h,G,q))}function g(T,R=T[0][2][0]){l=T,u=Math.max(0,T.findIndex(P=>P[2].includes(R)));for(let[P,S]of Object.entries({path:vi,issues:ja,places:Qa}))Xt(P).classList.toggle("selected",S===T);f(R)}function x(T){Xt("classes").classList.toggle("chosen",T==="classes"),Xt("free").classList.toggle("chosen",T==="free"),Xt("catalog").hidden=T==="free",Xt("sandbox").hidden=T==="classes"}function m(T){T&&(s(),Xt("resumeTitle").textContent=T),!r.hidden&&location.hash!=="#drive"&&window.history.pushState(null,"","#drive"),r.hidden=!0,o.hidden=!1}function p(){for(let T of document.querySelectorAll("dialog[open]"))T.close();t(),o.hidden=!0,r.hidden=!1,x("classes"),Xt("continueRun").hidden=!1,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search),r.scrollTop=0,f(c)}window.addEventListener("popstate",()=>{location.hash==="#drive"&&Xt("resumeTitle").textContent?m():r.hidden&&p()}),Xt("homeBtn").onclick=T=>{T.preventDefault(),p()},Xt("reviewHome").onclick=p,Xt("continueRun").onclick=()=>m(),Xt("path").onclick=()=>g(vi,d()),Xt("issues").onclick=()=>g(ja),Xt("places").onclick=()=>g(Qa),Xt("nextLesson").onclick=()=>{x("classes"),g(vi,d()),p()},Xt("mirrorDrill").onclick=()=>g(vi,51),Xt("pairLesson").onclick=()=>g(vi,Nn.includes(c)?An.find(T=>T!==c):$h(c)),Xt("mirrorLot").onclick=()=>{h*=-1,f(c)};for(let T of["classes","free"])Xt(T).onclick=()=>x(T);for(let T of["watch","begin"])Xt(T).onclick=()=>{m((T==="watch"?"\u793A\u8303 \xB7 ":"")+Xt("courseTitle").textContent),n(c,An.includes(c)?Math.random()<.5?-1:1:h,T==="watch")};for(let T of["createLot","driveFree","bay","parallel"])Xt(T).onclick=()=>{let R=["bay","parallel"].includes(T);m(R?Xt(T).textContent:"\u81EA\u7531\u7EC3\u4E60\u573A"),e(T==="createLot",Xt("environment").value,R?T:null)};Xt("archive").onclick=i,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search);let v=new URLSearchParams(location.search),M=v.get("lesson"),_=/^5[3-4]$/.test(M)?"49":M,I=vi.flatMap(T=>T[2]).find(T=>String(T)===_);return gu(Xt("freeArt"),-1,1),g(vi,I??d()),Xt("boot").remove(),Nn.includes(I)&&v.get("practice")==="1"&&queueMicrotask(()=>Xt("begin").click()),m}var Xt,_u=je(()=>{mu();Lr();tl();Or();si();Xt=n=>document.getElementById(n)});function il(n,t){let e=1/0;for(let[i,s]of[[n,t],[t,n]])for(let r of[-1,1])for(let o of[-1,1]){let a=Ve(ge(i,r*i.w/2,o*i.h/2),s);e=Math.min(e,Math.hypot(Math.max(0,Re(a.x)-s.w/2),Math.max(0,Re(a.z)-s.h/2)))}return e}function vu(n,t,e,i,s){let r=n.at(-1),o=[],a={},l=[],c=de(r.pose),h=s?"\u65B9\u5411\u8BAD\u7EC3 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C":"\u81EA\u7531\u9A7E\u9A76 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C",u=null,d=0;for(let x=1;x<n.length;x++)d+=Math.hypot(n[x].pose.x-n[x-1].pose.x,n[x].pose.z-n[x-1].pose.z);if(e&&!s){let x=tn(r.pose,e),m=Re(x.t)*180/Math.PI,p=zi(c,e.box),v=[["\u65E0\u78B0\u649E",r.stopped?0:25,25],["\u5165\u4F4D",p?30:0,30],["\u4F4D\u7F6E",Math.max(0,20-Math.round(30*Re(x.x)+16*Re(x.z))),20],["\u671D\u5411",Math.max(0,15-Math.round(m*1.5)),15],["\u56DE\u6B63",Math.max(0,10-Math.round(10*Re(r.turn))),10]];if(e.doorBlocks){let _=xi(c,e.doorBlocks);v[2]=["\u5F00\u95E8",_?20:0,20],v[3]=["\u505C\u653E\u4F4D\u7F6E",gn(r.pose,e)?15:0,15]}u=d<.02&&!p?0:v.reduce((_,I)=>_+I[1],0),h=d<.02&&!p?"\u672A\u884C\u9A76 \xB7 0 \u5206":v.map(([_,I,T])=>_+" "+I+"/"+T).join("\u3000");let M=t.find(_=>_.kind==="bed");if(M){let _=1/0,I=0;n.forEach((T,R)=>{let P=il(de(T.pose),M);P<_&&(_=P,I=R)}),l.push("\u8DDD\u82B1\u575B\u6700\u8FD1\u7EA6 "+oi(_)+" \u5398\u7C73\uFF08"+n[I].time.toFixed(1)+" \u79D2\uFF09")}for(let _ of t.filter(I=>I.kind==="curb"||e.par&&I.kind==="car"&&Re(I.x-e.x)<1.5))l.push((_.kind==="curb"?"\u8DEF\u6CBF":_.z<e.z?"\u524D\u8F66":"\u540E\u8F66")+"\u95F4\u8DDD "+oi(il(c,_))+" \u5398\u7C73")}let f="",g;for(let[x,m]of n.entries()){let p=m.kind;if(!p)continue;a[p]=(a[p]||0)+1;let v=p,M="\u81EA\u7531\u9A7E\u9A76\uFF0C\u672A\u6307\u5B9A\u76EE\u6807\u3002";if(p==="\u8D77\u6B65"&&(v=wo(m.gear)+"\u8D77\u6B65 \xB7 "+hn(m.turn)),p==="\u6362\u6321"&&(v="\u6362\u6321\u81F3"+wo(m.to)),p==="\u8F6C\u5411"&&(v=Ze(m.turn,m.to)+(m.to?" \xB7 "+hn(m.to):"")),p==="\u5239\u505C"&&(v=m.stopped+"\uFF0C\u81EA\u52A8\u5239\u505C"),s)M=s.task;else if(e){let I=JSON.stringify(m.pose);I!==f&&(g=gn(m.pose,e)?[]:i(m.pose,650),f=I);let T=g?.[0];if(!g)M="\u672A\u627E\u5230\u53EF\u9760\u8DEF\u7EBF\u3002\u5148\u505C\u4E0B\u770B\u95F4\u8DDD\uFF0C\u5C1D\u8BD5\u4ECE\u4E0A\u4E00\u6B65\u91CD\u7EC3\u3002";else if(!T)M="\u5DF2\u5230\u76EE\u6807\uFF0C\u505C\u8F66\u5E76\u56DE\u6B63\u3002";else{let R=T.wheel-m.turn,P=Re(R)<.035?"\u4FDD\u6301\u65B9\u5411":Ze(m.turn,T.wheel);M=(T.dir!==m.gear?"\u505C\u7A33\u6362\u6321\uFF0C":"")+P+"\uFF0C"+wo(T.dir)+"\u7EA6 "+T.len.toFixed(2)+" \u7C73\u3002",p==="\u8F6C\u5411"&&Re(m.to-T.wheel)>.06&&(M+="\u8FD9\u6B21\u8F6C\u5411\u4E0E\u53C2\u8003\u76F8\u5DEE "+ri(m.to-T.wheel)+"\u3002"),p==="\u8D77\u6B65"&&(T.dir!==m.gear||Re(R)>.06)&&(M+="\u5148\u8C03\u6574\u518D\u8D77\u6B65\u3002")}}m.stopped&&(M="\u9000\u56DE\u5239\u505C\u524D\uFF0C\u5148\u7F29\u77ED\u4E0A\u4E00\u6BB5\u884C\u7A0B\uFF0C\u68C0\u67E5\u8F66\u89D2\u3002");let _=g?.[0];o.push({index:x,time:+m.time.toFixed(2),actual:v,tip:M,kind:p,step:_,nextWheel:g?.[1]?.dir===_?.dir?g?.[1]?.wheel:void 0})}return{score:u,summary:h,counts:a,events:o,extra:l.join(" \xB7 "),distance:d.toFixed(2)}}function sl({items:n,events:t,frames:e}){let i=Vs(n);if(!i)return[];let s=n.filter(ii);function r(a){let l=tn(a,i);return[oi(l.x),oi(l.z),Math.round(l.t*1800/Math.PI)/10]}let o=null;return t.map((a,l)=>{let c=e[a.index],h=t[l+1]?.index??e.length-1,u="",d=0,f;if((a.kind==="\u6362\u6321"||c.stopped)&&(o=null),a.kind==="\u8D77\u6B65"&&!o&&a.step?.dir===c.gear&&Re(a.step.wheel-c.turn)<.035&&a.nextWheel!=null&&(o={number:l+1,step:a.step,next:a.nextWheel,travel:0}),a.kind==="\u8F6C\u5411"){if(u="\u65F6\u673A\u4F9D\u636E\u4E0D\u8DB3",o){let{number:m,step:p,next:v,travel:M}=o;if(Re(v-p.wheel)>.06&&(c.to-c.turn)*(v-p.wheel)>0&&Re(c.to-v)<.06){let _=oi(M-p.len),I=Re(_)<=10?"\u63A5\u8FD1\u53C2\u8003\u70B9":(_<0?"\u65E9":"\u665A")+Re(_)+"\u5398\u7C73";u="\u5BF9\u7167\u7B2C"+m+"\u6B65\u8D77\u6B65\u65F6\u7684\u8DEF\u7EBF\uFF0C"+I+"\uFF08\u53C2\u8003\u884C\u9A76"+oi(p.len)+"\u5398\u7C73\uFF0C\u5B9E\u9645"+oi(M)+"\u5398\u7C73\uFF09"}}o=null}for(let m=a.index;m<=h;m++){let p=e[m].pose;if(m>a.index){let M=e[m-1].pose;d+=Math.hypot(p.x-M.x,p.z-M.z)}o&&(e[m].gear!==o.step.dir||Re(e[m].turn-o.step.wheel)>=.035)&&(o=null);let v=Wi(p,s)[0];v&&(!f||v.gap<f.gap)&&(f=v)}o&&(o.travel+=d);let g=f?f.direction+Qe[f.kind]+"\u7EA6"+oi(f.gap)+"\u5398\u7C73":"";return{margins:ln(de(c.pose),i.box).map(oi),start:r(c.pose),finish:r(e[h].pose),distance:oi(d),gap:g,timing:u,gear:wo(a.kind==="\u6362\u6321"?c.to:c.gear),turn:c.turn,to:a.kind==="\u8F6C\u5411"?c.to:c.turn}})}function yu(n){if(!n)return"";let[t,e,i]=n.start;return"\u76F8\u5BF9\u76EE\u6807\uFF0C"+[t?(t>0?"\u504F\u53F3":"\u504F\u5DE6")+Re(t)+"\u5398\u7C73":"\u6A2A\u5411\u5C45\u4E2D",e?(e>0?"\u504F\u540E":"\u504F\u524D")+Re(e)+"\u5398\u7C73":"\u524D\u540E\u5C45\u4E2D",i?"\u8F66\u5934\u504F"+(i>0?"\u5DE6":"\u53F3")+Re(i)+"\xB0":"\u8F66\u5934\u5BF9\u9F50"].join("\uFF0C")+"\u3002"+(n.distance?"\u672C\u6BB5\u884C\u9A76"+n.distance+"\u5398\u7C73\u3002":"")+(n.gap?"\u6700\u8FD1\u8DDD"+n.gap+"\u3002":"")+(n.timing?n.timing+"\u3002":"")}function $d(n,t){let e;try{e=JSON.parse(n)}catch{}let i=(r,o)=>typeof r=="string"&&r.trim()&&r.length<=o,s=r=>Number.isInteger(r)&&r>=1&&r<=t;if(!e||!Number.isInteger(e.score)||e.score<0||e.score>100||!i(e.next,160)||!Array.isArray(e.points)||e.points.length>3||!e.points.every(r=>r&&s(r.start)&&s(r.end)&&r.start<=r.end&&i(r.issue,40)&&[r.look,r.action,r.until].every(o=>i(o,80)))||new Set(e.points.map(r=>r.start)).size!==e.points.length)throw Error("AI \u70B9\u8BC4\u683C\u5F0F\u6216\u6B65\u53F7\u6709\u8BEF\uFF0C\u8BF7\u91CD\u8BD5");for(let r of e.points)r.fix=[r.look,r.action,r.until].join(" \xB7 ");return e}function Mu(n,t){let e=[];for(let i of n.matchAll(/(?:步骤\s*|第\s*)(\d+)(?:\s*步?\s*[-~～至—–]\s*(?:第\s*)?(\d+))?\s*步?[：:，、\s]*([^\n]*)/g)){let s=+i[1],r=+(i[2]||i[1]);if(s<1||r>t||r<s||e.some(l=>l.start===s))continue;let[o,a]=i[3].split(/(?:改法|建议)[：:]/);e.push({start:s,end:r,issue:o.split(/[。，]/)[0].slice(0,28)||"\u56DE\u770B\u64CD\u4F5C",fix:a?.slice(0,70)||""})}return e}async function rl(n,t,e,i=sl(t),s){let r={\u573A\u666F:t.name,\u7ED3\u679C:t.result,\u6D4B\u91CF:t.detail,\u5206\u9879:t.summary,\u884C\u9A76\u7C73:t.distance,\u6B21\u6570:t.counts,\u5B57\u6BB5:"\u6B65\u53F7\u3001\u79D2\u3001\u52A8\u4F5C\u3001\u53C2\u8003\u3001\u6267\u884C\u6321\u4F4D\u3001\u65B9\u5411\u76D8\u5F00\u59CB\u5708\u6570\u3001\u76EE\u6807\u5708\u6570\uFF08\u53F3\u6B63\uFF09\u3001\u8D77\u70B9\u3001\u81F3\u4E0B\u4E00\u6B65\u6216\u7ED3\u675F\u65F6\u7684\u4F4D\u7F6E\u3001\u672C\u6BB5\u884C\u7A0B\u5398\u7C73\u3001\u672C\u6BB5\u91C7\u6837\u6700\u8FD1\u969C\u788D\u3001\u8F6C\u5411\u65F6\u673A\u3001\u5F00\u59CB\u65F6\u8F66\u8EAB\u8DDD\u8F66\u4F4D\u5DE6/\u53F3/\u524D/\u540E\u8FB9\u7EBF\u7684\u6709\u7B26\u53F7\u4F59\u91CF\u5398\u7C73\uFF08\u8D1F\u6570\u8868\u793A\u8D85\u51FA\u8BE5\u8FB9\uFF0C\u8FDB\u573A\u9014\u4E2D\u6B63\u5E38\uFF09\u3002\u4F4D\u7F6E\u4E3A[\u8F66\u8EAB\u4E2D\u5FC3\u504F\u53F3\u5398\u7C73,\u504F\u540E\u5398\u7C73,\u8F66\u5934\u504F\u5DE6\u5EA6]\uFF0C\u4EE5\u76EE\u6807\u505C\u8F66\u59FF\u6001\u4E3A\u51C6\uFF0C\u8D1F\u6570\u53CD\u5411\u3002",\u64CD\u4F5C:t.events.map((u,d)=>{let f=i[d],g=[d+1,u.time,u.actual,u.tip];return f?[...g,f.gear,f.turn,f.to,f.start,f.finish,f.distance,f.gap,f.timing,f.margins]:g})};s&&(r.\u4EC5\u70B9\u8BC4\u6B65\u53F7=r.\u64CD\u4F5C.slice(s.from,s.end).map(u=>u[0]),r.\u64CD\u4F5C=r.\u64CD\u4F5C.slice(Math.max(0,s.from-4),s.end+4)),t.items.some(u=>u.driverDoor)&&(r.\u505C\u8F66\u76EE\u6807="\u5141\u8BB8\u659C\u505C\u3002\u8F66\u8EAB\u4E0D\u8D8A\u754C\u3001\u5DE6\u524D\u95E8\u80FD\u5F00\u523045\u5EA6\u4E14\u65B9\u5411\u76D8\u56DE\u6B63\u5373\u8FBE\u6807\uFF0C\u4E0D\u80FD\u56E0\u672A\u5E73\u884C\u6216\u504F\u79BB\u53C2\u8003\u89D2\u5EA6\u6263\u5206\u3002");let o=Nr(t.items,t.lessonId,t.name);r.\u672C\u8F66\u793A\u8303\u8DEF\u7EBF=yo(t.items,t.frames[0]?.pose,t.reference),o&&(r.\u76F4\u89D2\u5F2F\u70B9\u4F4D=Fr(o),r.\u5404\u6B65\u4E0E\u793A\u8303\u5BF9\u7167=r.\u64CD\u4F5C.map(([u])=>[u,Hs(o,t.frames[t.events[u-1].index].pose)]));let a=JSON.stringify(r);if(a.length>5e4)throw Error("\u8BB0\u5F55\u8FC7\u957F\uFF0C\u5DF2\u4FDD\u7559\u5B8C\u6574\u7684\u672C\u5730\u9010\u6B65\u590D\u76D8\u3002");let l=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},response_format:{type:"json_object"},max_tokens:s?3e3:1400,messages:[{role:"system",content:(s?"\u4F60\u662F\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\uFF0C\u76F4\u63A5\u8DDF\u65B0\u624B\u8BF4\u8BDD\u3002\u5BF9\u5B57\u6BB5\u201C\u4EC5\u70B9\u8BC4\u6B65\u53F7\u201D\u6307\u5B9A\u7684\u6BCF\u4E00\u6B65\u5206\u522B\u7ED9\u51FA\u5224\u65AD\u3001\u4F9D\u636E\u548C\u4E0B\u4E00\u6B21\u5177\u4F53\u6539\u6CD5\uFF0C\u5408\u7406\u64CD\u4F5C\u4E5F\u8BF4\u6E05\u5E94\u4FDD\u6301\u4EC0\u4E48\u3002\u7ED3\u5408\u524D\u540E\u64CD\u4F5C\u8BF4\u660E\u505C\u8F66\u6216\u6362\u6321\u662F\u5426\u5FC5\u8981\uFF0C\u4E0D\u80FD\u4EC5\u51ED\u6B21\u6570\u6263\u5206\u3002\u6BCF\u6B65\u7528\u77ED\u53E5\u8BF4\u6E05\u770B\u54EA\u513F\u3001\u600E\u4E48\u52A8\u3001\u5230\u54EA\u513F\u505C\uFF0C\u6700\u591A55\u5B57\u3002\u4E25\u683C\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u952E\u4E3A\u5341\u8FDB\u5236\u6B65\u53F7\uFF0C\u503C\u4E3A\u4E2D\u6587\u70B9\u8BC4\u5B57\u7B26\u4E32\uFF0C\u4E0D\u5408\u5E76\u6216\u9057\u6F0F\uFF0C\u4E0D\u8F93\u51FA\u5176\u4ED6\u5185\u5BB9\u3002":'\u4F60\u662F\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\uFF0C\u76F4\u63A5\u8DDF\u65B0\u624B\u8BF4\u8BDD\u3002\u4EC5\u8FD4\u56DE JSON\uFF0C\u7ED3\u6784\u793A\u4F8B {"score":82,"points":[{"start":5,"end":8,"issue":"\u6253\u65E9\u4E86","look":"\u770B\u53F3\u4FA7\u5899\u89D2","action":"\u5148\u6446\u76F4\u8F66\u8EAB","until":"\u505C\u4E0B\u786E\u8BA4\u53F3\u540E\u8F6E\u7684\u7A7A\u9699"}],"next":"\u4E0B\u6B21\u5148\u7EC3\u6446\u6B63\u518D\u5012\u5165"}\u3002\u4E0D\u8981\u7167\u6284\u793A\u4F8B\u3002score \u4E3A0\u5230100\u6574\u6570\uFF0C\u672A\u5165\u4F4D\u6700\u9AD859\uFF0C\u78B0\u649E\u6700\u9AD839\u3002points \u6700\u591A3\u6BB5\uFF0C\u9996\u6BB5\u662F\u6709\u4F9D\u636E\u7684\u6700\u5173\u952E\u5931\u8BEF\uFF0C\u533A\u5206\u8D77\u56E0\u548C\u540E\u7EED\u8865\u6551\u3002start \u662F\u5E94\u91CD\u7EC3\u7684\u52A8\u4F5C\u5F00\u59CB\u6B65\u53F7\uFF0Cend \u662F\u6700\u540E\u4E00\u6B65\uFF0C\u5747\u53D6\u5B9E\u9645\u6574\u6570\u6B65\u53F7\uFF0C\u5355\u6B65\u4E24\u8005\u76F8\u540C\uFF0C\u6CA1\u6709\u4F9D\u636E\u5219\u7A7A\u6570\u7EC4\u3002issue \u6700\u591A12\u5B57\u8BF4\u6E05\u95EE\u9898\uFF0Clook \u53EA\u8BF4\u770B\u54EA\u8FB9\u3001\u4EC0\u4E48\u7269\u4F53\u3001\u4E0E\u8EAB\u4F53\u54EA\u91CC\u5BF9\u9F50\uFF0Caction \u53EA\u8BF4\u6B64\u65F6\u6321\u4F4D\u548C\u65B9\u5411\u76D8\u600E\u4E48\u6253\uFF0Cuntil \u53EA\u8BF4\u4F55\u65F6\u505C\u8F66\u3001\u56DE\u6B63\u6216\u6362\u5411\u3002\u6BCF\u9879\u4E00\u53E5\uFF0C\u6700\u591A30\u5B57\u3002\u4E0D\u8981\u8BF4\u201C\u6B64\u65F6\u5E94\u201D\u201C\u907F\u514D\u8FC7\u65E9\u201D\u201C\u8C03\u6574\u65F6\u673A\u201D\uFF0C\u76F4\u63A5\u8BF4\u52A8\u4F5C\u3002next \u752820\u5B57\u5185\u8BF4\u4E0B\u6B21\u53EA\u7EC3\u4EC0\u4E48\u3002')+"\u7528\u65E5\u5E38\u53E3\u8BED\uFF0C\u4E0D\u5199\u672F\u8BED\u6216\u957F\u6BB5\u63A8\u7406\uFF0C\u4E0D\u91CD\u590D\u6B65\u53F7\u3002\u7ED9\u51FA\u80FD\u7167\u505A\u7684\u53C2\u7167\uFF0C\u4F18\u5148\u4F7F\u7528\u76F4\u89D2\u5F2F\u70B9\u4F4D\u548C\u672C\u8F66\u793A\u8303\u8DEF\u7EBF\u3002\u793A\u8303\u6BB5\u53F7\u4E0D\u662F\u64CD\u4F5C\u6B65\u53F7\uFF0C\u5148\u6838\u5BF9\u8F66\u4F4D\u3001\u8F66\u5934\u671D\u5411\u3001\u6863\u4F4D\u548C\u524D\u540E\u52A8\u4F5C\u3002\u53C2\u8003\u8DDD\u79BB\u662F\u6CBF\u8F66\u8EAB\u65B9\u5411\u91CF\u7684\u3002\u5DF2\u7ECF\u504F\u79BB\u5C31\u5148\u505C\u4E0B\u91CD\u65B0\u89C2\u5BDF\uFF0C\u4E0D\u80FD\u5F3A\u884C\u5957\u7528\u793A\u8303\uFF0C\u4E0D\u627F\u8BFA\u4E00\u628A\u8FDB\u3002\u4E0D\u5F97\u628A\u201C\u8F66\u5934\u6307\u5411\u8F66\u4F4D\u201D\u5F53\u4F5C\u56DE\u6B63\u4F9D\u636E\u3002\u6CA1\u6709\u53EF\u9760\u70B9\u4F4D\u5C31\u76F4\u63A5\u8BF4\u770B\u54EA\u4E24\u5904\u95F4\u8DDD\u3002\u53EA\u5728\u65F6\u673A\u5B57\u6BB5\u660E\u786E\u65E9\u665A\u65F6\u624D\u8BF4\u76F8\u5BF9\u53C2\u8003\u70B9\u65E9\u665A\uFF0C\u4E0D\u63A8\u65AD\u5FC5\u7136\u56E0\u679C\u3002\u4F9D\u636E\u4E0D\u8DB3\u5C31\u8BF4\u660E\uFF0C\u539F\u5730\u8F6C\u5411\u7ED3\u5408\u540E\u7EED\u884C\u9A76\u5206\u6790\u3002\u8DEF\u7EBF\u4EC5\u4F9B\u53C2\u8003\uFF0C\u5141\u8BB8\u591A\u79CD\u5408\u7406\u8D70\u6CD5\uFF0C\u4E0D\u7F16\u9020\u8DDD\u79BB\u6216\u89C2\u5BDF\u52A8\u4F5C\uFF0C\u4E0D\u628A\u6A21\u62DF\u53C2\u6570\u5F53\u4F5C\u5B9E\u8F66\u6807\u51C6\u3002\u6253\u5230\u5934\u8BF4\u5DE6\u6253\u6B7B\u6216\u53F3\u6253\u6B7B\uFF0C\u56DE\u6B63\u76F4\u63A5\u8BF4\u56DE\u6B63\uFF0C\u5176\u4ED6\u8F6C\u52A8\u91CF\u7528\u6570\u5B57\u5708\u6570\u3002"},{role:"user",content:a}]})});if(!l.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548",402:"\u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41"}[l.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");let c=(await l.json()).choices?.[0]?.message?.content?.trim();if(!c)throw Error("\u672A\u8FD4\u56DE\u6709\u6548\u8BB2\u89E3");if(!s)return $d(c,t.events.length);let h;try{h=JSON.parse(c.replace(/^```(?:json)?\s*|\s*```$/gi,""))}catch{}if(!h||Array.isArray(h)||Object.keys(h).length!==r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.length||r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.some(u=>typeof h[u]!="string"||!h[u].trim()))throw Error("AI \u8FD4\u56DE\u7684\u6B65\u9AA4\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u7EE7\u7EED\u70B9\u8BC4");return r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.map(u=>h[u].trim())}function Wi(n,t){let e=de(n),i=[];for(let s of t){let r=Ve(s,e);if(["wall","curb","bed"].includes(s.kind)){let c=Ve(e,s),h=(u,d)=>Math.max(-d/2,Math.min(d/2,u));r=Ve(ge(s,h(c.x,s.w),h(c.z,s.h)),e)}let a=["round","post"].includes(s.kind)?Math.max(0,Math.hypot(Math.max(0,Re(r.x)-.9),Math.max(0,Re(r.z)-2.2))-s.w/2):il(e,s),l=Re(r.x)<.9?r.z<0?"\u524D":"\u540E":Re(r.z)<2.2?r.x<0?"\u5DE6":"\u53F3":(r.x<0?"\u5DE6":"\u53F3")+(r.z<0?"\u524D":"\u540E");i.push({kind:s.kind,direction:l,gap:a})}return i.sort((s,r)=>s.gap-r.gap)}var Re,oi,wo,bu=je(()=>{Mo();si();Vi();Dr();Re=Math.abs,oi=n=>Math.round(n*100),wo=n=>n>0?"\u5012\u8F66":"\u524D\u8FDB"});function Io(n){let t=[0,.58,0,0,Cn,.5*Cn,0,0,0][n],e=(s,r,o,a=0)=>{let l=ge({x:0,z:4,t},r,o);return ht(s,l.x,l.z,t+a)},i=[e("ego",n===3?.65:0,-7,n===3?.24:0),{...e("bay",0,0),target:!0}];for(let s of[-1,1])i.push(e("bay",3.1*s,0),{...e("car",3.1*s,0),color:s<0?14082027:13986884}),n===2&&i.push(e("pillar",1.58*s,-2.5));if(n===6&&i.push(e("round",-1.55,-2.6),e("round",1.55,-2.6)),n===7&&i.push(e("post",-1.2,-2),e("post",1.2,-2),e("stop",0,1.53,Cn/2)),n===8&&i.push(e("wall",0,2.68,Cn/2),e("bed",-1.55,-4.5)),n===5){let s=e("wall",0,3.1,Cn/2);s.h=10,i.push(s)}return i}function Ro(n){if(!Array.isArray(n)||n.length>400||n.filter(t=>t.kind==="ego").length!==1||n.filter(t=>t.target).length>1)throw Error();return n.map(t=>{if(!Object.hasOwn(Qe,t.kind)||!["x","z","w","h","t"].every(i=>Number.isFinite(t[i])&&kr(t[i])<=100)||t.w<.04||t.h<.04||t.h>40||t.w>40)throw Error();let e=ht(t.kind,t.x,t.z,t.t);return["ego","car","cone"].includes(t.kind)||Object.assign(e,{w:t.w,h:t.h}),Fi(e)&&(e.h=e.w),t.kind==="car"&&Number.isInteger(t.color)&&t.color>=0&&t.color<=16777215&&(e.color=t.color),t.kind==="bay"&&t.target&&(e.target=!0,e.shift=Number.isFinite(t.shift)&&kr(t.shift)<=Math.max(0,(t.h-4.4)/2)+.001?t.shift:0,e.side=Number.isFinite(t.side)&&kr(t.side)<=Math.max(0,(t.w-1.8)/2)+.001?t.side:0),e})}function Tu(n){let t=Nt("studio"),e=Nt("draft"),i=e.getContext("2d"),s=[],r,o=[],a="pick",l=[],c=[],h=null,u=1,d=1,f=!0,g=0,x=4,m,p=[],v=null,M=()=>o.at(-1),_=C=>Nt("edNote").textContent=C;function I(){try{p=JSON.parse(localStorage.getItem(Br)||"[]")}catch{p=[]}}function T(){Nt("saved").replaceChildren(new Option("\u6211\u7684\u573A\u5730",""),...p.map((C,U)=>new Option(C.name,U))),R()&&Nt("saved").append(new Option("\u6062\u590D\u8349\u7A3F","draft"))}function R(){try{return!!localStorage.getItem(Br+".draft")}catch{return!1}}function P(){try{localStorage.setItem(Br+".draft",JSON.stringify({name:Nt("lotName").value,items:s}))}catch{_("\u65E0\u6CD5\u672C\u5730\u4FDD\u5B58\uFF0C\u8BF7\u5BFC\u51FA\u6587\u4EF6")}}function S(){l.push(To(s)),l.length>80&&l.shift(),c=[]}function b(C){S(),C(),W()}function D(C,U){C.length&&(U.push(s),s=C.pop(),o=[],v=null,W())}function G(C){a=C,v=null;for(let U of t.querySelectorAll("#palette button,#toolsFixed button"))U.classList.toggle("active",U.dataset.kind===C);_(C==="pick"?"\u62D6\u52A8\u79FB\u4F4D \xB7 \u62D6\u5706\u70B9\u65CB\u8F6C \xB7 \u70B9\u5C5E\u6027\u6539\u5C3A\u5BF8":C==="line"?"\u6309\u4F4F\u62D6\u51FA\u76F4\u7EBF\uFF0C\u70B9\u51FB\u4E0B\u4E00\u70B9\u7EED\u753B\u3002\u53CC\u51FB\u6216 Esc \u7ED3\u675F":["wall","curb","stop"].includes(C)?"\u62D6\u51FA\u8D77\u70B9\u548C\u7EC8\u70B9\uFF0C\u6216\u8F7B\u70B9\u653E\u7F6E\u9ED8\u8BA4\u957F\u5EA6":C==="pan"?"\u62D6\u52A8\u753B\u5E03\uFF0C\u70B9\u5168\u666F\u590D\u4F4D":"\u70B9\u5730\u56FE\u653E\u7F6E"+Qe[C]+"\uFF0C\u62D6\u52A8\u53EF\u6307\u5B9A\u671D\u5411")}function H(C,U){s=To(C),o=[s.find(z=>z.kind==="ego")],Nt("lotName").value=U,G("pick"),d=1,g=0,x=4,W()}function W(C=!0){let U=M();Nt("editTabs").children[1].textContent=U?"\u5C5E\u6027 \xB7 "+Qe[U.kind]:"\u5C5E\u6027",Nt("delLot").disabled=!U||o.every(z=>z.kind==="ego"),Nt("copyLot").disabled=!U,Nt("which").textContent=o.length>1?"\u5DF2\u9009 "+o.length+" \u9879":U?Qe[U.kind]+(U.target?" \xB7 \u76EE\u6807":""):"\u8BF7\u9009\u62E9\u7269\u4F53";for(let z of"xzwht"){let ct=Nt("o"+z);ct.disabled=!U||"wh".includes(z)&&["ego","car","cone"].includes(U.kind),ct.value=U?Number((z==="t"?U.t*180/Cn:U[z]).toFixed(3)):""}Nt("aimFields").hidden=!U?.target,U?.target&&(Nt("lateral").value=U.side||0,Nt("depth").value=U.shift||0),Nt("setGoal").disabled=U?.kind!=="bay",Nt("setGoal").textContent=U?.target?"\u53D6\u6D88\u76EE\u6807 \xB7 \u81EA\u7531\u5F00":"\u8BBE\u4E3A\u505C\u8F66\u76EE\u6807",Nt("edUndo").disabled=!l.length,Nt("edRedo").disabled=!c.length,C&&P(),Q()}function Q(){if(!t.open)return;let C=e.clientWidth,U=e.clientHeight,z=devicePixelRatio||1;if(!C||!U)return;e.width=C*z,e.height=U*z,u=Math.max(1,Math.min((C-20)/28,(U-24)/24))*d,i.scale(z,z),i.translate(C/2,U/2+5),i.scale(u,u),i.translate(-g,-x),i.fillStyle="#243448",i.fillRect(-14,-8,28,24);for(let lt=-14;lt<=16;lt++)i.fillStyle=lt%5?"#314256":"#3b5065",lt<=14&&i.fillRect(lt,-8,1/u,24),lt>=-8&&i.fillRect(-14,lt,28,1/u);i.strokeStyle="#dcac58",i.lineWidth=1.4/u,i.strokeRect(-14,-8,28,24);for(let lt of cs(s))Un(i,lt,u,o.includes(lt));let ct=M();if(m=null,ct){let lt=ge(ct,0,-ct.h/2);m=ge(ct,0,-ct.h/2-26/u),i.lineWidth=2/u,i.strokeStyle="#78efff",i.beginPath(),i.moveTo(lt.x,lt.z),i.lineTo(m.x,m.z),i.stroke(),i.fillStyle="#62eaff",i.beginPath(),i.arc(m.x,m.z,7/u,0,2*Cn),i.fill()}v&&(i.fillStyle="#ffcc4c",i.beginPath(),i.arc(v.x,v.z,5/u,0,2*Cn),i.fill())}let q=C=>{let U=e.getBoundingClientRect();return{x:g+(C.clientX-U.left-U.width/2)/u,z:x+(C.clientY-U.top-U.height/2-5)/u}},at=C=>f?Su(C*10)/10:C,Z=C=>f?Su(C*36/Cn)*Cn/36:C;function dt(C,U){if(f){for(let z of s)if(z!==U&&z.kind==="line")for(let ct of[-1,1]){let lt=ge(z,0,ct*z.h/2);if(Co(lt.x-C.x,lt.z-C.z)*u<8)return lt}}return{x:at(C.x),z:at(C.z)}}function gt(C,U,z){C.x=(U.x+z.x)/2,C.z=(U.z+z.z)/2,C.t=Math.atan2(z.x-U.x,z.z-U.z),C.h=Co(z.x-U.x,z.z-U.z)}function wt(C,U=o.map(z=>({...z}))){let z=U.at(-1);o.forEach((ct,lt)=>{let N=U[lt],$=N.x-z.x,j=N.z-z.z;ct.x=z.x+$*Ao(C)+j*Eo(C),ct.z=z.z-$*Eo(C)+j*Ao(C),ct.t=Math.atan2(Eo(N.t+C),Ao(N.t+C))})}e.onpointerdown=C=>{if(h)return;e.setPointerCapture(C.pointerId);let U=q(C),z=a,ct=U;if(a==="pick")if(m&&Co(U.x-m.x,U.z-m.z)*u<14)z="rotate";else{let lt=cs(s).reverse().find(N=>{let $=Ve(U,N);return kr($.x)<N.w/2+4/u&&kr($.z)<N.h/2+4/u});if(!lt){o=[],W(!1);return}if(C.shiftKey){o=o.includes(lt)?o.filter(N=>N!==lt):[...o,lt],W(!1);return}o.includes(lt)||(o=[lt]),z="move"}else if(a!=="pan"){if(s.length>=400){_("\u7269\u4F53\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650");return}S(),ct=v||dt(U);let lt=ht(a,ct.x,ct.z);a==="ego"&&(s=s.filter(N=>N.kind!=="ego")),a==="bay"&&!s.some(N=>N.target)&&(lt.target=!0),a==="line"&&(lt.h=.01),s.push(lt),o=[lt]}h={type:z,from:ct,initial:o.map(lt=>({...lt})),id:C.pointerId,x:C.clientX,y:C.clientY,ox:g,oz:x},W(!1)},e.onpointermove=C=>{let U=h;if(!U||U.id!==C.pointerId)return;let z=M(),ct=q(C),lt=ct.x-U.from.x,N=ct.z-U.from.z;if(U.type==="pan"){g=U.ox-(C.clientX-U.x)/u,x=U.oz-(C.clientY-U.y)/u,Q();return}!U.changed&&Co(C.clientX-U.x,C.clientY-U.y)<3||(!U.changed&&["move","rotate"].includes(U.type)&&S(),U.changed=!0,U.type==="move"?o.forEach(($,j)=>{$.x=U.initial[j].x+at(lt),$.z=U.initial[j].z+at(N)}):U.type==="rotate"?wt(Z(Math.atan2(z.x-ct.x,z.z-ct.z))-U.initial.at(-1).t,U.initial):["line","wall","curb","stop"].includes(U.type)?gt(z,U.from,dt(ct,z)):z.t=Z(Math.atan2(-lt,-N)),W(!1))},e.onlostpointercapture=C=>{if(!h||h.id!==C.pointerId)return;let U=h;if(h=null,["wall","curb","stop"].includes(U.type)&&M().h<.08&&Object.assign(M(),U.initial[0]),U.type==="line"){let z=M(),ct=dt(q(C),z);!U.changed&&v&&gt(z,U.from,ct),z.h<.08?(s.pop(),o=[],l.pop(),v=U.from):v=ge(z,0,z.h/2)}else["pan","rotate","move"].includes(U.type)||G("pick");W()},e.ondblclick=()=>{G("pick"),Q()};function Wt(C){d=Math.max(.75,Math.min(5,d*C)),Q()}e.onwheel=C=>{C.preventDefault(),Wt(C.deltaY>0?.9:1.1)},Nt("plus").onclick=()=>Wt(1.3),Nt("minus").onclick=()=>Wt(1/1.3),Nt("fit").onclick=()=>{d=1,g=0,x=4,Q()},Nt("snap").onclick=()=>{Nt("snap").classList.toggle("active",f=!f)};function Zt(C,U,z){for(let[ct,lt]of Object.entries(U)){let N=document.createElement("button");N.dataset.kind=ct,N.textContent=lt,N.onclick=()=>z(ct),Nt(C).append(N)}}function K(C){for(let U of Nt("editTabs").children){let z=U.dataset.panel===C;Nt(U.dataset.panel).hidden=!z,U.setAttribute("aria-pressed",String(z))}C!=="palette"&&a!=="pick"&&G("pick")}for(let C of Nt("editTabs").children)C.onclick=()=>K(C.dataset.panel);Zt("toolsFixed",{pick:"\u9009\u62E9",pan:"\u5E73\u79FB"},G);for(let[C,U]of[["\u8F66\u4F4D\u4E0E\u6807\u7EBF",{bay:"\u8F66\u4F4D",line:"\u753B\u7EBF"}],["\u8F66\u8F86\u4E0E\u8D77\u70B9",{ego:"\u6211\u7684\u8D77\u70B9",car:"\u65C1\u8F66"}],["\u5899\u67F1\u4E0E\u8DEF\u6CBF",{wall:"\u5899\u4F53",pillar:"\u65B9\u67F1",round:"\u5706\u67F1",curb:"\u8DEF\u6CBF"}],["\u5176\u4ED6\u969C\u788D",{cone:"\u9525\u6876",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"}]]){let z=document.createElement("h4");z.textContent=C,Nt("palette").append(z),Zt("palette",U,G)}for(let C of Nt("palette").querySelectorAll("button")){let U=document.createElement("canvas");U.width=54,U.height=54;let z=U.getContext("2d"),ct=ht(C.dataset.kind,0,0),lt=44/Math.max(ct.w,ct.h);z.translate(27,27),z.scale(lt,lt),Un(z,ct,lt),C.prepend(U)}Zt("samples",wu,C=>{b(()=>H(Io(+C),wu[C])),K("palette")}),Nt("studioHome").onclick=()=>Nt("homeBtn").click(),Nt("edUndo").onclick=()=>D(l,c),Nt("edRedo").onclick=()=>D(c,l),Nt("ccw").onclick=()=>{M()&&b(()=>wt(Cn/12))},Nt("cw").onclick=()=>{M()&&b(()=>wt(-Cn/12))},Nt("delLot").onclick=()=>b(()=>{s=s.filter(C=>C.kind==="ego"||!o.includes(C)),o=[],G("pick")}),Nt("copyLot").onclick=()=>{let C=M();!C||s.length+o.length>400||b(()=>{let U=C.kind==="line"?3.1:C.w+(C.kind==="bay"?0:.4);o=o.map(z=>({...z,kind:z.kind==="ego"?"car":z.kind,target:!1,x:z.x+U*Ao(C.t),z:z.z-U*Eo(C.t)})),s.push(...o),G("pick")})};for(let[C,U,z,ct]of[["lateral","side","w",1.8],["depth","shift","h",4.4]])Nt(C).onchange=lt=>b(()=>{let N=M(),$=Math.max(0,(N[z]-ct)/2);N[U]=Math.max(-$,Math.min($,lt.target.valueAsNumber||0))});Nt("setGoal").onclick=()=>b(()=>{let C=M(),U=!C.target;for(let z of s)z.target=!1;C.target=U,C.shift=0,C.side=0});for(let C of"xzwht")Nt("o"+C).onchange=U=>{let z=U.target.valueAsNumber;if(!Number.isFinite(z)||!M()){W(!1);return}b(()=>{C==="t"?wt(z*Cn/180-M().t):Fi(M())&&"wh".includes(C)?M().h=M().w=Math.min(40,Math.max(.05,z)):M()[C]=Math.min(40,Math.max("wh".includes(C)?.05:-40,z))})};return t.onkeydown=C=>{if(!["INPUT","SELECT"].includes(C.target.tagName)){if(C.key==="Escape"&&a!=="pick"){C.preventDefault(),G("pick"),Q();return}(C.key==="Backspace"||C.key==="Delete")&&Nt("delLot").click(),(C.metaKey||C.ctrlKey)&&C.key.toLowerCase()==="z"&&(C.preventDefault(),Nt(C.shiftKey?"edRedo":"edUndo").click()),C.key.startsWith("Arrow")&&M()&&(C.preventDefault(),b(()=>o.forEach(U=>{U.x+=.1*((C.key==="ArrowRight")-(C.key==="ArrowLeft")),U.z+=.1*((C.key==="ArrowDown")-(C.key==="ArrowUp"))})))}},Nt("blank").onclick=()=>b(()=>H([ht("ego",0,-3)],"\u7A7A\u767D\u573A")),Nt("original").onclick=()=>b(()=>H(r,"\u5F53\u524D\u573A\u5730\u526F\u672C")),Nt("leave").onclick=()=>t.close(),Nt("saveLot").onclick=()=>{K("files");let C=Nt("lotName").value.trim()||"\u6211\u7684\u573A\u5730";if(p.some(U=>U.name===C)){let U=C,z=2;for(;p.some(ct=>ct.name===C);)C=U+" "+z++;Nt("lotName").value=C}try{p=[{name:C,items:Ro(s)},...p.filter(z=>z.name!==C)],localStorage.setItem(Br,JSON.stringify(p)),T(),_("\u5DF2\u4FDD\u5B58\u300C"+C+"\u300D\u5230\u672C\u673A")}catch{_("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5E03\u5C40\u6216\u5BFC\u51FA\u6587\u4EF6")}},Nt("saved").onchange=C=>{if(C.target.value){try{let U=C.target.value==="draft"?JSON.parse(localStorage.getItem(Br+".draft")):p[+C.target.value],z=Ro(U.items);b(()=>H(z,U.name))}catch{_("\u65E0\u6CD5\u8BFB\u53D6\u5E03\u5C40")}C.target.value=""}},Nt("exportLot").onclick=()=>{let C=document.createElement("a");C.href=URL.createObjectURL(new Blob([JSON.stringify({name:Nt("lotName").value,items:s})],{type:"application/json"})),C.download=(Nt("lotName").value||"\u7EC3\u4E60\u573A")+".json",C.click(),setTimeout(()=>URL.revokeObjectURL(C.href),1e3)},Nt("importLot").onclick=()=>Nt("fileLot").click(),Nt("fileLot").onchange=async C=>{try{let U=C.target.files[0];if(U.size>5e5)throw Error();let z=JSON.parse(await U.text()),ct=Ro(z.items);b(()=>H(ct,String(z.name||"\u5BFC\u5165\u5E03\u5C40").slice(0,32)))}catch{_("\u65E0\u6CD5\u5BFC\u5165\uFF0C\u8BF7\u9009\u62E9\u7EC3\u4E60\u573A\u5BFC\u51FA\u7684 JSON \u6587\u4EF6")}C.target.value=""},Nt("tryLot").onclick=()=>{let C=s.find(lt=>lt.kind==="ego"),U=s.filter(ii),z=ki(C,U);if(z){o=[U.find(lt=>mi(C,lt))||C],W(),_("\u8D77\u70B9"+z+"\uFF0C\u8BF7\u79FB\u5F00\u84DD\u8F66");return}let ct=s.find(lt=>lt.target);if(ct&&Math.min(...ln(ct,qa))<-.001){_("\u76EE\u6807\u8F66\u4F4D\u8D85\u51FA\u573A\u5730\uFF0C\u8BF7\u79FB\u5230\u9EC4\u7EBF\u5185");return}if(ct){let lt=ge(ct,ct.side||0,ct.shift||0),N=ht("ego",lt.x,lt.z,ct.t);if(Math.min(...ln(N,ct))<-.001){o=[ct],W(),_("\u76EE\u6807\u4F4D\u7F6E\u653E\u4E0D\u4E0B\u8F66\uFF0C\u8BF7\u8C03\u6574\u5C3A\u5BF8\u6216\u504F\u79FB\uFF0C\u6216\u53D6\u6D88\u76EE\u6807");return}let $=U.find(j=>mi(N,j));if($){o=[$],W(),_("\u76EE\u6807\u88AB"+Qe[$.kind]+"\u5360\u7528\u3002\u79FB\u5F00\u5B83\u6216\u53D6\u6D88\u505C\u8F66\u76EE\u6807\u5373\u53EF\u81EA\u7531\u5F00");return}}try{let lt=Ro(s);P(),n(lt),t.close()}catch(lt){_("\u5E03\u5C40\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u5C3A\u5BF8"),console.error(lt)}},new ResizeObserver(Q).observe(e),C=>{I(),T(),r=To(C),l=[],c=[],h=null,K("palette"),t.showModal(),Nt("palette").scrollTop=0,s=To(r),o=[s.find(U=>U.kind==="ego")],Nt("lotName").value="\u6211\u7684\u7EC3\u4E60\u573A",d=1,g=0,x=4,G("pick"),W(!1)}}var Nt,To,Eo,Ao,kr,Cn,Co,Su,Br,wu,Eu=je(()=>{si();Nt=n=>document.getElementById(n),To=structuredClone,{sin:Eo,cos:Ao,abs:kr,PI:Cn,hypot:Co,round:Su}=Math,Br="parking.lots.1",wu=["\u76F4\u7EBF\u5012\u8F66","\u659C\u5217\u8F66\u4F4D","\u7ACB\u67F1\u7A84\u5E93","\u8F66\u8EAB\u504F\u659C","\u53CD\u5411\u5165\u5E93","\u5C3D\u5934\u8F66\u4F4D","\u5706\u67F1\u8F66\u5E93","\u9632\u649E\u6869\u8F66\u4F4D","\u9760\u5899\u505C\u8F66"]});function jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Mn(n,t,e){return Math.max(t,Math.min(e,n))}function Bp(n,t){return(n%t+t)%t}function cl(n,t,e){return(1-e)*n+e*t}function zr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Gf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kp(){let n=oa("canvas");return n.style.display="block",n}function Xr(n){n in Ou||(Ou[n]=!0,console.warn(n))}function zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Vp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function tm(n,t,e,i,s,r,o,a){let l;if(t.side===rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;qo.copy(a),qo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:n}}function Yo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Go),n.getVertexPosition(c,Wo);let h=tm(n,t,e,i,Ho,Go,Wo,tf);if(h){let u=new V;Ms.getBarycoord(tf,Ho,Go,Wo,u),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,l,c,u,new he)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Ms.getNormal(Ho,Go,Wo,d.normal),h.face=d,h.barycoord=u}return h}function mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=mr(n[e]);for(let s in i)t[s]=i[s]}return t}function em(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}function qf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function am(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function H0(n,t,e,i,s,r,o){let a=new oe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1,_=g(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===Ra)?(h===void 0&&(h=new sn(new Rs(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:mr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(M.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(xs)),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==ye,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new sn(new gr(2,2),new On({name:"BackgroundMaterial",uniforms:mr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(Jo,Xf(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m}}function G0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,D,G,H,W){let Q=!1,q=u(H,G,D);r!==q&&(r=q,c(r.object)),Q=f(b,H,G,W),Q&&g(b,H,G,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(b,D,G,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,G){let H=G.wireframe===!0,W=i[b.id];W===void 0&&(W={},i[b.id]=W);let Q=W[D.id];Q===void 0&&(Q={},W[D.id]=Q);let q=Q[H];return q===void 0&&(q=d(l()),Q[H]=q),q}function d(b){let D=[],G=[],H=[];for(let W=0;W<e;W++)D[W]=0,G[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,D,G,H){let W=r.attributes,Q=D.attributes,q=0,at=G.getAttributes();for(let Z in at)if(at[Z].location>=0){let gt=W[Z],wt=Q[Z];if(wt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function g(b,D,G,H){let W={},Q=D.attributes,q=0,at=G.getAttributes();for(let Z in at)if(at[Z].location>=0){let gt=Q[Z];gt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),W[Z]=wt,q++}r.attributes=W,r.attributesNum=q,r.index=H}function x(){let b=r.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let G=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;G[b]=1,H[b]===0&&(n.enableVertexAttribArray(b),H[b]=1),W[b]!==D&&(n.vertexAttribDivisor(b,D),W[b]=D)}function v(){let b=r.newAttributes,D=r.enabledAttributes;for(let G=0,H=D.length;G<H;G++)D[G]!==b[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function M(b,D,G,H,W,Q,q){q===!0?n.vertexAttribIPointer(b,D,G,W,Q):n.vertexAttribPointer(b,D,G,H,W,Q)}function _(b,D,G,H){x();let W=H.attributes,Q=G.getAttributes(),q=D.defaultAttributeValues;for(let at in Q){let Z=Q[at];if(Z.location>=0){let dt=W[at];if(dt===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let gt=dt.normalized,wt=dt.itemSize,Wt=t.get(dt);if(Wt===void 0)continue;let Zt=Wt.buffer,K=Wt.type,C=Wt.bytesPerElement,U=K===n.INT||K===n.UNSIGNED_INT||dt.gpuType===eh;if(dt.isInterleavedBufferAttribute){let z=dt.data,ct=z.stride,lt=dt.offset;if(z.isInstancedInterleavedBuffer){for(let N=0;N<Z.locationSize;N++)p(Z.location+N,z.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let N=0;N<Z.locationSize;N++)m(Z.location+N);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let N=0;N<Z.locationSize;N++)M(Z.location+N,wt/Z.locationSize,K,gt,ct*C,(lt+wt/Z.locationSize*N)*C,U)}else{if(dt.isInstancedBufferAttribute){for(let z=0;z<Z.locationSize;z++)p(Z.location+z,dt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let z=0;z<Z.locationSize;z++)m(Z.location+z);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let z=0;z<Z.locationSize;z++)M(Z.location+z,wt/Z.locationSize,K,gt,wt*C,wt/Z.locationSize*z*C,U)}}else if(q!==void 0){let gt=q[at];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(Z.location,gt);break;case 3:n.vertexAttrib3fv(Z.location,gt);break;case 4:n.vertexAttrib4fv(Z.location,gt);break;default:n.vertexAttrib1fv(Z.location,gt)}}}}v()}function I(){P();for(let b in i){let D=i[b];for(let G in D){let H=D[G];for(let W in H)h(H[W].object),delete H[W];delete D[G]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let G in D){let H=D[G];for(let W in H)h(H[W].object),delete H[W];delete D[G]}delete i[b.id]}function R(b){for(let D in i){let G=i[D];if(G[b.id]===void 0)continue;let H=G[b.id];for(let W in H)h(H[W].object),delete H[W];delete G[b.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function W0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function X0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ei&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function q0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yn,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,_=p.clippingState||null;l.value=_,_=h(g,d,M,f);for(let I=0;I!==M;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y0(n){let t=new WeakMap;function e(o,a){return a===ql?o.mapping=ur:a===Yl&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ql||a===Yl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Z0(n){let t=[],e=[],i=[],s=n,r=n-rr+1+sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-rr?l=sf[o-n+rr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,P=T>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(S,x*g*T),M.set(d,m*g*T);let b=[T,T,T,T,T,T];_.set(b,p*g*T)}let I=new bn;I.setAttribute("position",new qe(v,x)),I.setAttribute("uv",new qe(M,m)),I.setAttribute("faceIndex",new qe(_,p)),t.push(I),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function af(n,t,e){let i=new Ii(n,t,e);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function J0(n,t,e){let i=new Float32Array(bs),s=new V(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function lf(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function cf(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ql||l===Yl,h=l===ur||l===fr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ma(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ma(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function K0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){let I=v[M+0],T=v[M+1],R=v[M+2];d.push(I,T,T,R,R,I)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let I=M+0,T=M+1,R=M+2;d.push(I,T,T,R,R,I)}}else return;let m=new(Gf(d)?ua:ha)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Q0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*u),R=new la(T,_,I,u);R.type=Ei,R.needsUpdate=!0;let P=M*4;for(let b=0;b<u;b++){let D=m[b],G=p[b],H=v[b],W=_*I*4*b;for(let Q=0;Q<D.count;Q++){let q=Q*P;f===!0&&(s.fromBufferAttribute(D,Q),T[W+q+0]=s.x,T[W+q+1]=s.y,T[W+q+2]=s.z,T[W+q+3]=0),g===!0&&(s.fromBufferAttribute(G,Q),T[W+q+4]=s.x,T[W+q+5]=s.y,T[W+q+6]=s.z,T[W+q+7]=0),x===!0&&(s.fromBufferAttribute(H,Q),T[W+q+8]=s.x,T[W+q+9]=s.y,T[W+q+10]=s.z,T[W+q+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new he(_,I)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pa(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ix(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),We(e,i)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),We(e,i)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),We(e,i)}}function hx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=Hf,r=hf):r=Yf,e.setTexture2D(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jf,s)}function yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$f,s)}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zf,s)}function bx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}function Sx(n,t){n.uniform1fv(this.addr,t)}function wx(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function Tx(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ex(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ax(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cx(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rx(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ix(n,t){n.uniform1iv(this.addr,t)}function Px(n,t){n.uniform2iv(this.addr,t)}function Lx(n,t){n.uniform3iv(this.addr,t)}function Dx(n,t){n.uniform4iv(this.addr,t)}function Ux(n,t){n.uniform1uiv(this.addr,t)}function Nx(n,t){n.uniform2uiv(this.addr,t)}function Fx(n,t){n.uniform3uiv(this.addr,t)}function Ox(n,t){n.uniform4uiv(this.addr,t)}function Bx(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yf,r[o])}function kx(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function zx(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$f,r[o])}function Vx(n,t,e){let i=this.cache,s=t.length,r=Pa(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function Hx(n){switch(n){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ex;case 35674:return Ax;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Ux;case 36294:return Nx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}function gf(n,t){n.seq.push(t),n.map[t.id]=t}function Gx(n,t,e){let i=n.name,s=i.length;for(Nl.lastIndex=0;;){let r=Nl.exec(i),o=Nl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(e,c===void 0?new Ic(a,n,t):new Pc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Lc(a),gf(e,u)),e=u}}}function xf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function qx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Yx(n){ue._getMatrix(_f,ue.workingColorSpace,n);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Ia:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qx(n.getShaderSource(t),o)}else return s}function Zx(n,t){let e=Yx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(n,t){let e;switch(t){case yp:e="Linear";break;case Mp:e="Reinhard";break;case bp:e="Cineon";break;case Sp:e="ACESFilmic";break;case Tp:e="AgX";break;case Ep:e="Neutral";break;case wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $x(){ue.getLuminanceCoefficients(Ko);let n=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function jx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qr(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Dc(n){return n.replace(t_,n_)}function n_(n,t){let e=ne[t];if(e===void 0){let i=e_.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dc(e)}function bf(n){return n.replace(i_,s_)}function s_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ca?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function o_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function l_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case vp:t="ENVMAP_BLENDING_ADD";break}return t}function c_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function h_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=r_(e),c=o_(e),h=a_(e),u=l_(e),d=c_(e),f=Kx(e),g=jx(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),$x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=Dc(o),o=yf(o,e),o=Mf(o,e),a=Dc(a),a=yf(a,e),a=Mf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,I=xf(s,s.VERTEX_SHADER,M),T=xf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(T).trim(),Q=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,T);else{let at=vf(s,I,"vertex"),Z=vf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+at+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||W==="")&&(q=!1);q&&(D.diagnostics={runnable:Q,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(I),s.deleteShader(T),P=new cr(s,x),S=Qx(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Wx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}function f_(n,t,e,i,s,r,o){let a=new ca,l=new Uc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,G,H){let W=G.fog,Q=H.geometry,q=S.isMeshStandardMaterial?G.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),Z=at&&at.mapping===Ra?at.image.height:null,dt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let gt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wt=gt!==void 0?gt.length:0,Wt=0;Q.morphAttributes.position!==void 0&&(Wt=1),Q.morphAttributes.normal!==void 0&&(Wt=2),Q.morphAttributes.color!==void 0&&(Wt=3);let Zt,K,C,U;if(dt){let _e=ai[dt];Zt=_e.vertexShader,K=_e.fragmentShader}else Zt=S.vertexShader,K=S.fragmentShader,l.update(S),C=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);let z=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),lt=H.isInstancedMesh===!0,N=H.isBatchedMesh===!0,$=!!S.map,j=!!S.matcap,et=!!at,L=!!S.aoMap,Tt=!!S.lightMap,mt=!!S.bumpMap,Lt=!!S.normalMap,Ct=!!S.displacementMap,Ht=!!S.emissiveMap,pt=!!S.metalnessMap,E=!!S.roughnessMap,y=S.anisotropy>0,k=S.clearcoat>0,it=S.dispersion>0,st=S.iridescence>0,tt=S.sheen>0,Pt=S.transmission>0,Mt=y&&!!S.anisotropyMap,rt=k&&!!S.clearcoatMap,Gt=k&&!!S.clearcoatNormalMap,ot=k&&!!S.clearcoatRoughnessMap,Et=st&&!!S.iridescenceMap,Dt=st&&!!S.iridescenceThicknessMap,Ut=tt&&!!S.sheenColorMap,At=tt&&!!S.sheenRoughnessMap,re=!!S.specularMap,Jt=!!S.specularColorMap,le=!!S.specularIntensityMap,F=Pt&&!!S.transmissionMap,_t=Pt&&!!S.thicknessMap,J=!!S.gradientMap,nt=!!S.alphaMap,xt=S.alphaTest>0,bt=!!S.alphaHash,$t=!!S.extensions,Le=Qi;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Le=n.toneMapping);let Ke={shaderID:dt,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:K,defines:S.defines,customVertexShaderID:C,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:N,batchingColor:N&&H._colorsTexture!==null,instancing:lt,instancingColor:lt&&H.instanceColor!==null,instancingMorph:lt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vr,alphaToCoverage:!!S.alphaToCoverage,map:$,matcap:j,envMap:et,envMapMode:et&&at.mapping,envMapCubeUVHeight:Z,aoMap:L,lightMap:Tt,bumpMap:mt,normalMap:Lt,displacementMap:d&&Ct,emissiveMap:Ht,normalMapObjectSpace:Lt&&S.normalMapType===Ip,normalMapTangentSpace:Lt&&S.normalMapType===Vf,metalnessMap:pt,roughnessMap:E,anisotropy:y,anisotropyMap:Mt,clearcoat:k,clearcoatMap:rt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:ot,dispersion:it,iridescence:st,iridescenceMap:Et,iridescenceThicknessMap:Dt,sheen:tt,sheenColorMap:Ut,sheenRoughnessMap:At,specularMap:re,specularColorMap:Jt,specularIntensityMap:le,transmission:Pt,transmissionMap:F,thicknessMap:_t,gradientMap:J,opaque:S.transparent===!1&&S.blending===or&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:xt,alphaHash:bt,combine:S.combine,mapUv:$&&x(S.map.channel),aoMapUv:L&&x(S.aoMap.channel),lightMapUv:Tt&&x(S.lightMap.channel),bumpMapUv:mt&&x(S.bumpMap.channel),normalMapUv:Lt&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:Ht&&x(S.emissiveMap.channel),metalnessMapUv:pt&&x(S.metalnessMap.channel),roughnessMapUv:E&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:rt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:re&&x(S.specularMap.channel),specularColorMapUv:Jt&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:nt&&x(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Lt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&($||nt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:$&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Ht&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||N)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],D;if(b){let G=ai[b];D=nm.clone(G.uniforms)}else D=S.uniforms;return D}function I(S,b){let D;for(let G=0,H=h.length;G<H;G++){let W=h[G];if(W.cacheKey===b){D=W,++D.usedTimes;break}}return D===void 0&&(D=new h_(n,b,S,r),h.push(D)),D}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function d_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||p_),i.length>1&&i.sort(d||wf),s.length>1&&s.sort(d||wf)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function m_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tf,n.set(i,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function g_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function x_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function v_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function y_(n){let t=new g_,e=x_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Oe,o=new Oe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,I=0,T=0,R=0;c.sort(v_);for(let S=0,b=c.length;S<b;S++){let D=c[S],G=D.color,H=D.intensity,W=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*H,u+=G.g*H,d+=G.b*H;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],H);R++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,Z=e.get(D);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=D.shadow.matrix,v++}i.directional[f]=q,f++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(G).multiplyScalar(H),q.distance=W,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[x]=q;let at=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,at.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=at.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=Q,_++}x++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(G).multiplyScalar(H),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=q,m++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let at=D.shadow,Z=e.get(D);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,Z.shadowCameraNear=at.camera.near,Z.shadowCameraFar=at.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=q,g++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(H),q.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=I,P.numLightProbes=R,i.version=__++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Ef(n){let t=new y_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ef(n),t.set(s,[a])):r>=o.length?(a=new Ef(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function w_(n,t,e){let i=new $r,s=new he,r=new he,o=new De,a=new Fc({depthPacking:Rp}),l=new Oc,c={},h=e.maxTextureSize,u={[ts]:rn,[rn]:ts,[Zn]:Zn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ji),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=p!==Ti&&this.type===Ti,W=p===Ti&&this.type!==Ti;for(let Q=0,q=T.length;Q<q;Q++){let at=T[Q],Z=at.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let dt=Z.getFrameExtents();if(s.multiply(dt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||W===!0){let wt=this.type!==Ti?{minFilter:$n,magFilter:$n}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ii(s.x,s.y,wt),Z.map.texture.name=at.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let gt=Z.getViewportCount();for(let wt=0;wt<gt;wt++){let Wt=Z.getViewport(wt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),G.viewport(o),Z.updateMatrices(at,wt),i=Z.getFrustum(),_(R,P,Z.camera,at,this.type)}Z.isPointLightShadow!==!0&&this.type===Ti&&v(Z,P),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,D)};function v(T,R){let P=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,P,f,x,null)}function M(T,R,P,S){let b=null,D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=b.uuid,H=R.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let Q=W[H];Q===void 0&&(Q=b.clone(),W[H]=Q,R.addEventListener("dispose",I)),b=Q}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Ti?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=n.properties.get(b);G.light=P}return b}function _(T,R,P,S,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let H=t.update(T),W=T.material;if(Array.isArray(W)){let Q=H.groups;for(let q=0,at=Q.length;q<at;q++){let Z=Q[q],dt=W[Z.materialIndex];if(dt&&dt.visible){let gt=M(T,dt,S,b);T.onBeforeShadow(n,T,R,P,H,gt,Z),n.renderBufferDirect(P,null,H,gt,T,Z),T.onAfterShadow(n,T,R,P,H,gt,Z)}}}else if(W.visible){let Q=M(T,W,S,b);T.onBeforeShadow(n,T,R,P,H,Q,null),n.renderBufferDirect(P,null,H,Q,T,null),T.onAfterShadow(n,T,R,P,H,Q,null)}}let G=T.children;for(let H=0,W=G.length;H<W;H++)_(G[H],R,P,S,b)}function I(T){T.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function E_(n,t){function e(){let F=!1,_t=new De,J=null,nt=new De(0,0,0,0);return{setMask:function(xt){J!==xt&&!F&&(n.colorMask(xt,xt,xt,xt),J=xt)},setLocked:function(xt){F=xt},setClear:function(xt,bt,$t,Le,Ke){Ke===!0&&(xt*=Le,bt*=Le,$t*=Le),_t.set(xt,bt,$t,Le),nt.equals(_t)===!1&&(n.clearColor(xt,bt,$t,Le),nt.copy(_t))},reset:function(){F=!1,J=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,J=null,nt=null,xt=null;return{setReversed:function(bt){if(_t!==bt){let $t=t.get("EXT_clip_control");_t?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Le=xt;xt=null,this.setClear(Le)}_t=bt},getReversed:function(){return _t},setTest:function(bt){bt?z(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(bt){J!==bt&&!F&&(n.depthMask(bt),J=bt)},setFunc:function(bt){if(_t&&(bt=T_[bt]),nt!==bt){switch(bt){case kl:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Hl:n.depthFunc(n.EQUAL);break;case Gl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=bt}},setLocked:function(bt){F=bt},setClear:function(bt){xt!==bt&&(_t&&(bt=1-bt),n.clearDepth(bt),xt=bt)},reset:function(){F=!1,J=null,nt=null,xt=null,_t=!1}}}function s(){let F=!1,_t=null,J=null,nt=null,xt=null,bt=null,$t=null,Le=null,Ke=null;return{setTest:function(_e){F||(_e?z(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!F&&(n.stencilMask(_e),_t=_e)},setFunc:function(_e,Hn,di){(J!==_e||nt!==Hn||xt!==di)&&(n.stencilFunc(_e,Hn,di),J=_e,nt=Hn,xt=di)},setOp:function(_e,Hn,di){(bt!==_e||$t!==Hn||Le!==di)&&(n.stencilOp(_e,Hn,di),bt=_e,$t=Hn,Le=di)},setLocked:function(_e){F=_e},setClear:function(_e){Ke!==_e&&(n.clearStencil(_e),Ke=_e)},reset:function(){F=!1,_t=null,J=null,nt=null,xt=null,bt=null,$t=null,Le=null,Ke=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,I=null,T=null,R=new oe(0,0,0),P=0,S=!1,b=null,D=null,G=null,H=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,at=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=at>=2);let dt=null,gt={},wt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),Zt=new De().fromArray(wt),K=new De().fromArray(Wt);function C(F,_t,J,nt){let xt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(F,bt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<J;$t++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(_t+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return bt}let U={};U[n.TEXTURE_2D]=C(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=C(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=C(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=C(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(hr),mt(!1),Lt(Au),z(n.CULL_FACE),L(ji);function z(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function ct(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function lt(F,_t){return u[F]!==_t?(n.bindFramebuffer(F,_t),u[F]=_t,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function N(F,_t){let J=f,nt=!1;if(F){J=d.get(_t),J===void 0&&(J=[],d.set(_t,J));let xt=F.textures;if(J.length!==xt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,$t=xt.length;bt<$t;bt++)J[bt]=n.COLOR_ATTACHMENT0+bt;J.length=xt.length,nt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,nt=!0);nt&&n.drawBuffers(J)}function $(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let j={[ys]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[np]:n.FUNC_REVERSE_SUBTRACT};j[ip]=n.MIN,j[sp]=n.MAX;let et={[rp]:n.ZERO,[op]:n.ONE,[ap]:n.SRC_COLOR,[Ol]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[up]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[Bl]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function L(F,_t,J,nt,xt,bt,$t,Le,Ke,_e){if(F===ji){x===!0&&(ct(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),F!==tp){if(F!==m||_e!==S){if((p!==ys||_!==ys)&&(n.blendEquation(n.FUNC_ADD),p=ys,_=ys),_e)switch(F){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cu:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,M=null,I=null,T=null,R.set(0,0,0),P=0,m=F,S=_e}return}xt=xt||_t,bt=bt||J,$t=$t||nt,(_t!==p||xt!==_)&&(n.blendEquationSeparate(j[_t],j[xt]),p=_t,_=xt),(J!==v||nt!==M||bt!==I||$t!==T)&&(n.blendFuncSeparate(et[J],et[nt],et[bt],et[$t]),v=J,M=nt,I=bt,T=$t),(Le.equals(R)===!1||Ke!==P)&&(n.blendColor(Le.r,Le.g,Le.b,Ke),R.copy(Le),P=Ke),m=F,S=!1}function Tt(F,_t){F.side===Zn?ct(n.CULL_FACE):z(n.CULL_FACE);let J=F.side===rn;_t&&(J=!J),mt(J),F.blending===or&&F.transparent===!1?L(ji):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function Lt(F){F!==Kd?(z(n.CULL_FACE),F!==D&&(F===Au?n.cullFace(n.BACK):F===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),D=F}function Ct(F){F!==G&&(q&&n.lineWidth(F),G=F)}function Ht(F,_t,J){F?(z(n.POLYGON_OFFSET_FILL),(H!==_t||W!==J)&&(n.polygonOffset(_t,J),H=_t,W=J)):ct(n.POLYGON_OFFSET_FILL)}function pt(F){F?z(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function E(F){F===void 0&&(F=n.TEXTURE0+Q-1),dt!==F&&(n.activeTexture(F),dt=F)}function y(F,_t,J){J===void 0&&(dt===null?J=n.TEXTURE0+Q-1:J=dt);let nt=gt[J];nt===void 0&&(nt={type:void 0,texture:void 0},gt[J]=nt),(nt.type!==F||nt.texture!==_t)&&(dt!==J&&(n.activeTexture(J),dt=J),n.bindTexture(F,_t||U[F]),nt.type=F,nt.texture=_t)}function k(){let F=gt[dt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Zt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function At(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function re(F,_t){let J=c.get(_t);J===void 0&&(J=new WeakMap,c.set(_t,J));let nt=J.get(F);nt===void 0&&(nt=n.getUniformBlockIndex(_t,F.name),J.set(F,nt))}function Jt(F,_t){let nt=c.get(_t).get(F);l.get(_t)!==nt&&(n.uniformBlockBinding(_t,nt,F.__bindingPointIndex),l.set(_t,nt))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},dt=null,gt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,I=null,T=null,R=new oe(0,0,0),P=0,S=!1,b=null,D=null,G=null,H=null,W=null,Zt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:ct,bindFramebuffer:lt,drawBuffers:N,useProgram:$,setBlending:L,setMaterial:Tt,setFlipSided:mt,setCullFace:Lt,setLineWidth:Ct,setPolygonOffset:Ht,setScissorTest:pt,activeTexture:E,bindTexture:y,unbindTexture:k,compressedTexImage2D:it,compressedTexImage3D:st,texImage2D:Et,texImage3D:Dt,updateUBOMapping:re,uniformBlockBinding:Jt,texStorage2D:Gt,texStorage3D:ot,texSubImage2D:tt,texSubImage3D:Pt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:rt,scissor:Ut,viewport:At,reset:le}}function Af(n,t,e,i){let s=A_(i);switch(e){case Uf:return n*t;case Ff:return n*t;case Of:return n*t*2;case Bf:return n*t/s.components*s.byteLength;case sh:return n*t/s.components*s.byteLength;case kf:return n*t*2/s.components*s.byteLength;case rh:return n*t*2/s.components*s.byteLength;case Nf:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case oh:return n*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case $l:case jl:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ia:case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zf:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A_(n){switch(n){case Ri:case Pf:return{byteLength:1,components:1};case Zr:case Lf:case Kr:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Ts:case eh:case Ei:return{byteLength:4,components:1};case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function C_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):oa("canvas")}function x(E,y,k){let it=1,st=pt(E);if((st.width>k||st.height>k)&&(it=k/Math.max(st.width,st.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let tt=Math.floor(it*st.width),Pt=Math.floor(it*st.height);u===void 0&&(u=g(tt,Pt));let Mt=y?g(tt,Pt):u;return Mt.width=tt,Mt.height=Pt,Mt.getContext("2d").drawImage(E,0,0,tt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Pt+")."),Mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,y,k,it,st=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let tt=y;if(y===n.RED&&(k===n.FLOAT&&(tt=n.R32F),k===n.HALF_FLOAT&&(tt=n.R16F),k===n.UNSIGNED_BYTE&&(tt=n.R8)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.R8UI),k===n.UNSIGNED_SHORT&&(tt=n.R16UI),k===n.UNSIGNED_INT&&(tt=n.R32UI),k===n.BYTE&&(tt=n.R8I),k===n.SHORT&&(tt=n.R16I),k===n.INT&&(tt=n.R32I)),y===n.RG&&(k===n.FLOAT&&(tt=n.RG32F),k===n.HALF_FLOAT&&(tt=n.RG16F),k===n.UNSIGNED_BYTE&&(tt=n.RG8)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RG8UI),k===n.UNSIGNED_SHORT&&(tt=n.RG16UI),k===n.UNSIGNED_INT&&(tt=n.RG32UI),k===n.BYTE&&(tt=n.RG8I),k===n.SHORT&&(tt=n.RG16I),k===n.INT&&(tt=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),k===n.UNSIGNED_INT&&(tt=n.RGB32UI),k===n.BYTE&&(tt=n.RGB8I),k===n.SHORT&&(tt=n.RGB16I),k===n.INT&&(tt=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),k===n.UNSIGNED_INT&&(tt=n.RGBA32UI),k===n.BYTE&&(tt=n.RGBA8I),k===n.SHORT&&(tt=n.RGBA16I),k===n.INT&&(tt=n.RGBA32I)),y===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),y===n.RGBA){let Pt=st?Ia:ue.getTransfer(it);k===n.FLOAT&&(tt=n.RGBA32F),k===n.HALF_FLOAT&&(tt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(tt=Pt===ye?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(E,y){let k;return E?y===null||y===Ts||y===dr?k=n.DEPTH24_STENCIL8:y===Ei?k=n.DEPTH32F_STENCIL8:y===Zr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ts||y===dr?k=n.DEPTH_COMPONENT24:y===Ei?k=n.DEPTH_COMPONENT32F:y===Zr&&(k=n.DEPTH_COMPONENT16),k}function I(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==$n&&E.minFilter!==li?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function R(E){let y=E.target;y.removeEventListener("dispose",R),b(y)}function P(E){let y=i.get(E);if(y.__webglInit===void 0)return;let k=E.source,it=d.get(k);if(it){let st=it[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(E),Object.keys(it).length===0&&d.delete(k)}i.remove(E)}function S(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let k=E.source,it=d.get(k);delete it[y.__cacheKey],o.memory.textures--}function b(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let st=0;st<y.__webglFramebuffer[it].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[it][st]);else n.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)n.deleteFramebuffer(y.__webglFramebuffer[it]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=E.textures;for(let it=0,st=k.length;it<st;it++){let tt=i.get(k[it]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(k[it])}i.remove(E)}let D=0;function G(){D=0}function H(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Q(E,y){let k=i.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let it=E.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,E,y);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function q(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){K(k,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function at(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){K(k,E,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function Z(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){C(k,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let dt={[Zl]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},gt={[$n]:n.NEAREST,[Ap]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},wt={[Pp]:n.NEVER,[Op]:n.ALWAYS,[Lp]:n.LESS,[Hf]:n.LEQUAL,[Dp]:n.EQUAL,[Fp]:n.GEQUAL,[Up]:n.GREATER,[Np]:n.NOTEQUAL};function Wt(E,y){if(y.type===Ei&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===li||y.magFilter===ol||y.magFilter===Po||y.magFilter===ws||y.minFilter===li||y.minFilter===ol||y.minFilter===Po||y.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,dt[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,dt[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,dt[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,gt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$n||y.minFilter!==Po&&y.minFilter!==ws||y.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Zt(E,y){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let it=y.source,st=d.get(it);st===void 0&&(st={},d.set(it,st));let tt=W(y);if(tt!==E.__cacheKey){st[tt]===void 0&&(st[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),st[tt].usedTimes++;let Pt=st[E.__cacheKey];Pt!==void 0&&(st[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(y)),E.__cacheKey=tt,E.__webglTexture=st[tt].texture}return k}function K(E,y,k){let it=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=n.TEXTURE_3D);let st=Zt(E,y),tt=y.source;e.bindTexture(it,E.__webglTexture,n.TEXTURE0+k);let Pt=i.get(tt);if(tt.version!==Pt.__version||st===!0){e.activeTexture(n.TEXTURE0+k);let Mt=ue.getPrimaries(ue.workingColorSpace),rt=y.colorSpace===Ki?null:ue.getPrimaries(y.colorSpace),Gt=y.colorSpace===Ki||Mt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ot=x(y.image,!1,s.maxTextureSize);ot=Ht(y,ot);let Et=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),Ut=M(y.internalFormat,Et,Dt,y.colorSpace,y.isVideoTexture);Wt(it,y);let At,re=y.mipmaps,Jt=y.isVideoTexture!==!0,le=Pt.__version===void 0||st===!0,F=tt.dataReady,_t=I(y,ot);if(y.isDepthTexture)Ut=_(y.format===pr,y.type),le&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,Et,Dt,null));else if(y.isDataTexture)if(re.length>0){Jt&&le&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,re[0].width,re[0].height);for(let J=0,nt=re.length;J<nt;J++)At=re[J],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Et,Dt,At.data):e.texImage2D(n.TEXTURE_2D,J,Ut,At.width,At.height,0,Et,Dt,At.data);y.generateMipmaps=!1}else Jt?(le&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,ot.width,ot.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Et,Dt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,Et,Dt,ot.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Jt&&le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Ut,re[0].width,re[0].height,ot.depth);for(let J=0,nt=re.length;J<nt;J++)if(At=re[J],y.format!==Jn)if(Et!==null)if(Jt){if(F)if(y.layerUpdates.size>0){let xt=Af(At.width,At.height,y.format,y.type);for(let bt of y.layerUpdates){let $t=At.data.subarray(bt*xt/At.data.BYTES_PER_ELEMENT,(bt+1)*xt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,bt,At.width,At.height,1,Et,$t)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ot.depth,Et,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ut,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ot.depth,Et,Dt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Ut,At.width,At.height,ot.depth,0,Et,Dt,At.data)}else{Jt&&le&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,re[0].width,re[0].height);for(let J=0,nt=re.length;J<nt;J++)At=re[J],y.format!==Jn?Et!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Ut,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Et,Dt,At.data):e.texImage2D(n.TEXTURE_2D,J,Ut,At.width,At.height,0,Et,Dt,At.data)}else if(y.isDataArrayTexture)if(Jt){if(le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Ut,ot.width,ot.height,ot.depth),F)if(y.layerUpdates.size>0){let J=Af(ot.width,ot.height,y.format,y.type);for(let nt of y.layerUpdates){let xt=ot.data.subarray(nt*J/ot.data.BYTES_PER_ELEMENT,(nt+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,Et,Dt,xt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Et,Dt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,Et,Dt,ot.data);else if(y.isData3DTexture)Jt?(le&&e.texStorage3D(n.TEXTURE_3D,_t,Ut,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Et,Dt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,Et,Dt,ot.data);else if(y.isFramebufferTexture){if(le)if(Jt)e.texStorage2D(n.TEXTURE_2D,_t,Ut,ot.width,ot.height);else{let J=ot.width,nt=ot.height;for(let xt=0;xt<_t;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ut,J,nt,0,Et,Dt,null),J>>=1,nt>>=1}}else if(re.length>0){if(Jt&&le){let J=pt(re[0]);e.texStorage2D(n.TEXTURE_2D,_t,Ut,J.width,J.height)}for(let J=0,nt=re.length;J<nt;J++)At=re[J],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Et,Dt,At):e.texImage2D(n.TEXTURE_2D,J,Ut,Et,Dt,At);y.generateMipmaps=!1}else if(Jt){if(le){let J=pt(ot);e.texStorage2D(n.TEXTURE_2D,_t,Ut,J.width,J.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Dt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Et,Dt,ot);m(y)&&p(it),Pt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function C(E,y,k){if(y.image.length!==6)return;let it=Zt(E,y),st=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let tt=i.get(st);if(st.version!==tt.__version||it===!0){e.activeTexture(n.TEXTURE0+k);let Pt=ue.getPrimaries(ue.workingColorSpace),Mt=y.colorSpace===Ki?null:ue.getPrimaries(y.colorSpace),rt=y.colorSpace===Ki||Pt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Gt=y.isCompressedTexture||y.image[0].isCompressedTexture,ot=y.image[0]&&y.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!Gt&&!ot?Et[nt]=x(y.image[nt],!0,s.maxCubemapSize):Et[nt]=ot?y.image[nt].image:y.image[nt],Et[nt]=Ht(y,Et[nt]);let Dt=Et[0],Ut=r.convert(y.format,y.colorSpace),At=r.convert(y.type),re=M(y.internalFormat,Ut,At,y.colorSpace),Jt=y.isVideoTexture!==!0,le=tt.__version===void 0||it===!0,F=st.dataReady,_t=I(y,Dt);Wt(n.TEXTURE_CUBE_MAP,y);let J;if(Gt){Jt&&le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,re,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){J=Et[nt].mipmaps;for(let xt=0;xt<J.length;xt++){let bt=J[xt];y.format!==Jn?Ut!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,bt.width,bt.height,Ut,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,re,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,bt.width,bt.height,Ut,At,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,re,bt.width,bt.height,0,Ut,At,bt.data)}}}else{if(J=y.mipmaps,Jt&&le){J.length>0&&_t++;let nt=pt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,re,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,Ut,At,Et[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,re,Et[nt].width,Et[nt].height,0,Ut,At,Et[nt].data);for(let xt=0;xt<J.length;xt++){let $t=J[xt].image[nt].image;Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,$t.width,$t.height,Ut,At,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,re,$t.width,$t.height,0,Ut,At,$t.data)}}else{Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,At,Et[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,re,Ut,At,Et[nt]);for(let xt=0;xt<J.length;xt++){let bt=J[xt];Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Ut,At,bt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,re,Ut,At,bt.image[nt])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),tt.__version=st.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function U(E,y,k,it,st,tt){let Pt=r.convert(k.format,k.colorSpace),Mt=r.convert(k.type),rt=M(k.internalFormat,Pt,Mt,k.colorSpace),Gt=i.get(y),ot=i.get(k);if(ot.__renderTarget=y,!Gt.__hasExternalTextures){let Et=Math.max(1,y.width>>tt),Dt=Math.max(1,y.height>>tt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,rt,Et,Dt,y.depth,0,Pt,Mt,null):e.texImage2D(st,tt,rt,Et,Dt,0,Pt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Lt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,st,ot.__webglTexture,0,mt(y)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,st,ot.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(E,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let it=y.depthTexture,st=it&&it.isDepthTexture?it.type:null,tt=_(y.stencilBuffer,st),Pt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=mt(y);Lt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,tt,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,tt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,tt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,E)}else{let it=y.textures;for(let st=0;st<it.length;st++){let tt=it[st],Pt=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),rt=M(tt.internalFormat,Pt,Mt,tt.colorSpace),Gt=mt(y);k&&Lt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,rt,y.width,y.height):Lt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,rt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,rt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(y.depthTexture);it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let st=it.__webglTexture,tt=mt(y);if(y.depthTexture.format===ar)Lt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(y.depthTexture.format===pr)Lt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function lt(E){let y=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",st)};it.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=it}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ct(y.__webglFramebuffer,E)}else if(k){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=n.createRenderbuffer(),z(y.__webglDepthbuffer[it],E,!1);else{let st=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),z(y.__webglDepthbuffer,E,!1);else{let it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(E,y,k){let it=i.get(E);y!==void 0&&U(it.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&lt(E)}function $(E){let y=E.texture,k=i.get(E),it=i.get(y);E.addEventListener("dispose",R);let st=E.textures,tt=E.isWebGLCubeRenderTarget===!0,Pt=st.length>1;if(Pt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=y.version,o.memory.textures++),tt){k.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[Mt]=[];for(let rt=0;rt<y.mipmaps.length;rt++)k.__webglFramebuffer[Mt][rt]=n.createFramebuffer()}else k.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)k.__webglFramebuffer[Mt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let Mt=0,rt=st.length;Mt<rt;Mt++){let Gt=i.get(st[Mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Lt(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Mt=0;Mt<st.length;Mt++){let rt=st[Mt];k.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Mt]);let Gt=r.convert(rt.format,rt.colorSpace),ot=r.convert(rt.type),Et=M(rt.internalFormat,Gt,ot,rt.colorSpace,E.isXRRenderTarget===!0),Dt=mt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,k.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),z(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,y);for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)U(k.__webglFramebuffer[Mt][rt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,rt);else U(k.__webglFramebuffer[Mt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Mt=0,rt=st.length;Mt<rt;Mt++){let Gt=st[Mt],ot=i.get(Gt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Wt(n.TEXTURE_2D,Gt),U(k.__webglFramebuffer,E,Gt,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),m(Gt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Mt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,it.__webglTexture),Wt(Mt,y),y.mipmaps&&y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)U(k.__webglFramebuffer[rt],E,y,n.COLOR_ATTACHMENT0,Mt,rt);else U(k.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,Mt,0);m(y)&&p(Mt),e.unbindTexture()}E.depthBuffer&&lt(E)}function j(E){let y=E.textures;for(let k=0,it=y.length;k<it;k++){let st=y[k];if(m(st)){let tt=v(E),Pt=i.get(st).__webglTexture;e.bindTexture(tt,Pt),p(tt),e.unbindTexture()}}}let et=[],L=[];function Tt(E){if(E.samples>0){if(Lt(E)===!1){let y=E.textures,k=E.width,it=E.height,st=n.COLOR_BUFFER_BIT,tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(E),Mt=y.length>1;if(Mt)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[rt]);let Gt=i.get(y[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,k,it,0,0,k,it,st,n.NEAREST),l===!0&&(et.length=0,L.length=0,et.push(n.COLOR_ATTACHMENT0+rt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(et.push(tt),L.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[rt]);let Gt=i.get(y[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function Lt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ht(E,y){let k=E.colorSpace,it=E.format,st=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==vr&&k!==Ki&&(ue.getTransfer(k)===ye?(it!==Jn||st!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=at,this.setTextureCube=Z,this.rebindTextures=N,this.setupRenderTarget=$,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=U,this.useMultisampledRTT=Lt}function R_(n,t){function e(i,s=Ki){let r,o=ue.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Df)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return n.BYTE;if(i===Lf)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===Nf)return n.RGB;if(i===Jn)return n.RGBA;if(i===Ff)return n.LUMINANCE;if(i===Of)return n.LUMINANCE_ALPHA;if(i===ar)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===Bf)return n.RED;if(i===sh)return n.RED_INTEGER;if(i===kf)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===Qo||i===ta||i===ea||i===na)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Kl||i===jl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===xc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zf||i===vc||i===yc||i===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function U_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,_s.copy(_),_s.x*=-1,_s.y*=-1,_s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(_s)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function c(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let I=M.program;i.updateUBOMapping(v,I);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let M=u();v.__bindingPointIndex=M;let _=n.createBuffer(),I=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=s[v.id],_=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,R=_.length;T<R;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=P.length;S<b;S++){let D=P[S];if(f(D,T,S,I)===!0){let G=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],W=0;for(let Q=0;Q<H.length;Q++){let q=H[Q],at=x(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,G+W,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,W),W+=at.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,M,_,I){let T=v.value,R=M+"_"+_;if(I[R]===void 0)return typeof T=="number"||typeof T=="boolean"?I[R]=T:I[R]=T.clone(),!0;{let P=I[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(v){let M=v.uniforms,_=0,I=16;for(let R=0,P=M.length;R<P;R++){let S=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,D=S.length;b<D;b++){let G=S[b],H=Array.isArray(G.value)?G.value:[G.value];for(let W=0,Q=H.length;W<Q;W++){let q=H[W],at=x(q),Z=_%I,dt=Z%at.boundary,gt=Z+dt;_+=dt,gt!==0&&I-gt<at.storage&&(_+=I-gt),G.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=at.storage}}}let T=_%I;return T>0&&(_+=I-T),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function jo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function F_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Kd,Au,jd,Ca,Qd,Ti,ts,rn,Zn,ji,or,Cu,Ru,Iu,tp,ys,ep,np,ip,sp,rp,op,ap,lp,Ol,Bl,cp,hp,up,fp,dp,pp,mp,gp,xp,kl,zl,Vl,hr,Hl,Gl,Wl,Xl,th,_p,vp,Qi,yp,Mp,bp,Sp,wp,Tp,Ep,If,ur,fr,ql,Yl,Ra,Zl,Ss,Jl,$n,Ap,Po,li,ol,ws,Ri,Pf,Lf,Zr,eh,Ts,Ei,Kr,nh,ih,dr,Df,Uf,Nf,Jn,Ff,Of,ar,pr,Bf,sh,kf,rh,oh,Qo,ta,ea,na,$l,Kl,jl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,fc,dc,pc,mc,gc,ia,xc,_c,zf,vc,yc,Mc,sa,bc,al,Pu,Lu,Du,Cp,Rp,Vf,Ip,Ki,yn,vr,Ia,ye,Xs,Uu,Pp,Lp,Dp,Hf,Up,Np,Fp,Op,Nu,Fu,Ai,ra,es,en,ll,Sc,he,te,hl,Ou,ue,Bu,ku,zu,Vu,Hu,qs,wc,Gp,aa,Wp,Ln,De,Tc,Ii,la,Ec,ns,V,fl,Gu,Es,yi,Wn,Lo,Ys,Zs,Js,Xi,qi,ds,Vr,Do,Uo,ps,Xp,Hr,pl,Jr,Mi,ml,No,Yi,gl,Fo,xl,Ac,Oe,$s,Xn,qp,Yp,Zi,Oo,Rn,Wu,Xu,ci,ca,Zp,qu,Ks,bi,Bo,Gr,Jp,$p,Yu,Zu,Ju,$u,Kp,js,_l,dn,qn,Si,vl,wi,Qs,tr,Ku,yl,Ml,bl,Sl,wl,Tl,Ms,Wf,Ji,ko,oe,nn,jp,As,Cs,ke,zo,qe,ha,ua,He,Qp,Fn,Al,er,In,Wr,Xe,bn,ju,ms,Vo,Qu,Ho,Go,Wo,Cl,Xo,tf,qo,sn,Rs,nm,im,sm,On,fa,$i,ef,nf,fn,nr,ir,Cc,da,Rc,Rl,rm,om,Yn,gs,Zo,$r,gr,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,bm,Sm,wm,Tm,Em,Am,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Om,Bm,km,zm,Vm,Hm,Gm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,bg,Sg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Og,Bg,kg,zg,Vg,Hg,Gg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,Qg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,v0,y0,M0,b0,S0,w0,T0,E0,A0,C0,R0,I0,P0,L0,D0,U0,N0,F0,O0,B0,k0,z0,ne,yt,ai,Jo,xs,V0,pa,rr,sf,bs,Il,rf,Pl,Ll,Dl,Ul,vs,sr,of,ma,ga,Yf,hf,Zf,Jf,$f,uf,ff,df,pf,mf,Ic,Pc,Lc,Nl,cr,Wx,Xx,_f,Ko,t_,e_,i_,u_,Uc,Nc,__,Fc,Oc,b_,S_,T_,Bc,Pn,I_,Yr,P_,L_,kc,zc,_s,D_,xa,_a,va,ya,xr,Vc,Ma,ba,Sa,_r,Hc,Gc,Wc,Kn,Is,Xc,qc,Yc,wa,Ps,Zc,Jc,O_,$c,Ta,Ea,Fl,Cf,Rf,Kc,jc,Aa,lh,B_,ch,k_,z_,V_,H_,G_,W_,X_,Qc,Ae,Zv,hh=je(()=>{Kd=0,Au=1,jd=2,Ca=1,Qd=2,Ti=3,ts=0,rn=1,Zn=2,ji=0,or=1,Cu=2,Ru=3,Iu=4,tp=5,ys=100,ep=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,Ol=204,Bl=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,kl=0,zl=1,Vl=2,hr=3,Hl=4,Gl=5,Wl=6,Xl=7,th=0,_p=1,vp=2,Qi=0,yp=1,Mp=2,bp=3,Sp=4,wp=5,Tp=6,Ep=7,If=300,ur=301,fr=302,ql=303,Yl=304,Ra=306,Zl=1e3,Ss=1001,Jl=1002,$n=1003,Ap=1004,Po=1005,li=1006,ol=1007,ws=1008,Ri=1009,Pf=1010,Lf=1011,Zr=1012,eh=1013,Ts=1014,Ei=1015,Kr=1016,nh=1017,ih=1018,dr=1020,Df=35902,Uf=1021,Nf=1022,Jn=1023,Ff=1024,Of=1025,ar=1026,pr=1027,Bf=1028,sh=1029,kf=1030,rh=1031,oh=1033,Qo=33776,ta=33777,ea=33778,na=33779,$l=35840,Kl=35841,jl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,ia=36492,xc=36494,_c=36495,zf=36283,vc=36284,yc=36285,Mc=36286,sa=2300,bc=2301,al=2302,Pu=2400,Lu=2401,Du=2402,Cp=3200,Rp=3201,Vf=0,Ip=1,Ki="",yn="srgb",vr="srgb-linear",Ia="linear",ye="srgb",Xs=7680,Uu=519,Pp=512,Lp=513,Dp=514,Hf=515,Up=516,Np=517,Fp=518,Op=519,Nu=35044,Fu="300 es",Ai=2e3,ra=2001,es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ll=Math.PI/180,Sc=180/Math.PI;he=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],I=s[2],T=s[5],R=s[8];return r[0]=o*x+a*v+l*I,r[3]=o*m+a*M+l*T,r[6]=o*p+a*_+l*R,r[1]=c*x+h*v+u*I,r[4]=c*m+h*M+u*T,r[7]=c*p+h*_+u*R,r[2]=d*x+f*v+g*I,r[5]=d*m+f*M+g*T,r[8]=d*p+f*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hl=new te;Ou={};ue={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ki?Ia:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Bu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],zu=[.3127,.329],Vu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[vr]:{primaries:Bu,whitePoint:zu,transfer:Ia,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:Bu,whitePoint:zu,transfer:ye,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});wc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qs===void 0&&(qs=oa("canvas")),qs.width=t.width,qs.height=t.height;let i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=jr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ul(s[o].image)):r.push(ul(s[o]))}else r=ul(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Wp=0,Ln=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=li,o=ws,a=Jn,l=Ri,c=n.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=jr(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zl:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zl:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=If;Ln.DEFAULT_ANISOTROPY=1;De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,I=(p+1)/2,T=(h+d)/4,R=(u+x)/4,P=(g+m)/4;return M>_&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=R/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=P/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends es{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ec=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,p*v);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let _=a*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new V,Gu=new ns,Es=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),Do.subVectors(this.max,Vr),Ys.subVectors(t.a,Vr),Zs.subVectors(t.b,Vr),Js.subVectors(t.c,Vr),Xi.subVectors(Zs,Ys),qi.subVectors(Js,Zs),ds.subVectors(Ys,Js);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return!dl(e,Ys,Zs,Js,Do)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Ys,Zs,Js,Do))?!1:(Uo.crossVectors(Xi,qi),e=[Uo.x,Uo.y,Uo.z],dl(e,Ys,Zs,Js,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,Lo=new Es,Ys=new V,Zs=new V,Js=new V,Xi=new V,qi=new V,ds=new V,Vr=new V,Do=new V,Uo=new V,ps=new V;Xp=new Es,Hr=new V,pl=new V,Jr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Hr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(pl)),this.expandByPoint(Hr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new V,ml=new V,No=new V,Yi=new V,gl=new V,Fo=new V,xl=new V,Ac=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Yi.dot(this.direction),l=-Yi.dot(No),c=Yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(No,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){gl.subVectors(e,t),Fo.subVectors(i,t),xl.crossVectors(gl,Fo);let o=this.direction.dot(xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(Fo.crossVectors(Yi,Fo));if(l<0)return null;let c=a*this.direction.dot(gl.cross(Yi));if(c<0||l+c>o)return null;let h=-a*Yi.dot(xl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(i,Rn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(i,Rn)),Zi.normalize(),Oo.crossVectors(Rn,Zi),s[0]=Zi.x,s[4]=Oo.x,s[8]=Rn.x,s[1]=Zi.y,s[5]=Oo.y,s[9]=Rn.y,s[2]=Zi.z,s[6]=Oo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],I=i[15],T=s[0],R=s[4],P=s[8],S=s[12],b=s[1],D=s[5],G=s[9],H=s[13],W=s[2],Q=s[6],q=s[10],at=s[14],Z=s[3],dt=s[7],gt=s[11],wt=s[15];return r[0]=o*T+a*b+l*W+c*Z,r[4]=o*R+a*D+l*Q+c*dt,r[8]=o*P+a*G+l*q+c*gt,r[12]=o*S+a*H+l*at+c*wt,r[1]=h*T+u*b+d*W+f*Z,r[5]=h*R+u*D+d*Q+f*dt,r[9]=h*P+u*G+d*q+f*gt,r[13]=h*S+u*H+d*at+f*wt,r[2]=g*T+x*b+m*W+p*Z,r[6]=g*R+x*D+m*Q+p*dt,r[10]=g*P+x*G+m*q+p*gt,r[14]=g*S+x*H+m*at+p*wt,r[3]=v*T+M*b+_*W+I*Z,r[7]=v*R+M*D+_*Q+I*dt,r[11]=v*P+M*G+_*q+I*gt,r[15]=v*S+M*H+_*at+I*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,I=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,T=e*v+i*M+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=v*R,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,t[4]=M*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=I*R,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,M=l*h,_=l*u,I=i.x,T=i.y,R=i.z;return s[0]=(1-(x+p))*I,s[1]=(f+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+M)*R,s[9]=(m-v)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ra)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,x;if(a===Ai)g=(o+r)*u,x=-2*u;else if(a===ra)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$s=new V,Xn=new Oe,qp=new V(0,0,0),Yp=new V(1,1,1),Zi=new V,Oo=new V,Rn=new V,Wu=new Oe,Xu=new ns,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,qu=new V,Ks=new ns,bi=new Oe,Bo=new V,Gr=new V,Jp=new V,$p=new ns,Yu=new V(1,0,0),Zu=new V(0,1,0),Ju=new V(0,0,1),$u={type:"added"},Kp={type:"removed"},js={type:"childadded",child:null},_l={type:"childremoved",child:null},dn=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new ci,i=new ns,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new te}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bo.copy(t):Bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Gr,Bo,this.up):bi.lookAt(Bo,Gr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(bi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),js.child=t,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new V(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;qn=new V,Si=new V,vl=new V,wi=new V,Qs=new V,tr=new V,Ku=new V,yl=new V,Ml=new V,bl=new V,Sl=new De,wl=new De,Tl=new De,Ms=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),Si.subVectors(i,e),vl.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(Si),l=qn.dot(vl),c=Si.dot(Si),h=Si.dot(vl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),Tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),Si.subVectors(t,e),qn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),qn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,i),tr.subVectors(r,i),yl.subVectors(t,i);let l=Qs.dot(yl),c=tr.dot(yl);if(l<=0&&c<=0)return e.copy(i);Ml.subVectors(t,s);let h=Qs.dot(Ml),u=tr.dot(Ml);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Qs,o);bl.subVectors(t,r);let f=Qs.dot(bl),g=tr.dot(bl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(tr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ku.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ku,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ko={h:0,s:0,l:0};oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Bp(t,1),e=Mn(e,0,1),i=Mn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return ue.fromWorkingColorSpace(nn.copy(this),t),Math.round(Mn(nn.r*255,0,255))*65536+Math.round(Mn(nn.g*255,0,255))*256+Math.round(Mn(nn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=yn){ue.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ko);let i=cl(Ji.h,ko.h,e),s=cl(Ji.s,ko.s,e),r=cl(Ji.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new oe;oe.NAMES=Wf;jp=0,As=class extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=jr(),this.name="",this.blending=or,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ol&&(i.blendSrc=this.blendSrc),this.blendDst!==Bl&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cs=class extends As{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ke=new V,zo=new he,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nu&&(t.usage=this.usage),t}},ha=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ua=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},He=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qp=0,Fn=new Oe,Al=new dn,er=new V,In=new Es,Wr=new Es,Xe=new V,bn=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(In.min,Wr.min),In.expandByPoint(Xe),Xe.addVectors(In.max,Wr.max),In.expandByPoint(Xe)):(In.expandByPoint(Wr.min),In.expandByPoint(Wr.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),Xe.add(er)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new V,l[P]=new V;let c=new V,h=new V,u=new V,d=new he,f=new he,g=new he,x=new V,m=new V;function p(P,S,b){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(x),a[S].add(x),a[b].add(x),l[P].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,S=v.length;P<S;++P){let b=v[P],D=b.start,G=b.count;for(let H=D,W=D+G;H<W;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new V,_=new V,I=new V,T=new V;function R(P){I.fromBufferAttribute(s,P),T.copy(I);let S=a[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(T,S);let D=_.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,S=v.length;P<S;++P){let b=v[P],D=b.start,G=b.count;for(let H=D,W=D+G;H<W;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new Oe,ms=new Ac,Vo=new Jr,Qu=new V,Ho=new V,Go=new V,Wo=new V,Cl=new V,Xo=new V,tf=new V,qo=new V,sn=class extends dn{constructor(t=new bn,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cl.fromBufferAttribute(u,t),o?Xo.addScaledVector(Cl,h):Xo.addScaledVector(Cl.sub(e),h))}e.add(Xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Vo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Vo,Qu)===null||ms.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),ms.copy(t.ray).applyMatrix4(ju),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,I=M;_<I;_+=3){let T=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=Yo(this,p,t,i,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Yo(this,o,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,I=M;_<I;_+=3){let T=_,R=_+1,P=_+2;s=Yo(this,p,t,i,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,_=m+2;s=Yo(this,o,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Rs=class n extends bn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(x,m,p,v,M,_,I,T,R,P,S){let b=_/R,D=I/P,G=_/2,H=I/2,W=T/2,Q=R+1,q=P+1,at=0,Z=0,dt=new V;for(let gt=0;gt<q;gt++){let wt=gt*D-H;for(let Wt=0;Wt<Q;Wt++){let Zt=Wt*b-G;dt[x]=Zt*v,dt[m]=wt*M,dt[p]=W,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[m]=0,dt[p]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Wt/R),u.push(1-gt/P),at+=1}}for(let gt=0;gt<P;gt++)for(let wt=0;wt<R;wt++){let Wt=d+wt+Q*gt,Zt=d+wt+Q*(gt+1),K=d+(wt+1)+Q*(gt+1),C=d+(wt+1)+Q*gt;l.push(Wt,Zt,C),l.push(Zt,K,C),Z+=6}a.addGroup(f,Z,S),f+=Z,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};nm={clone:mr,merge:un},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends As{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},fa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new V,ef=new he,nf=new he,fn=class extends fa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ll*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,Cc=class extends dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new fn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new fn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new fn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new fn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new fn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends Ln{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Rs(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ji});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=li),new Cc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=new V,rm=new V,om=new te,Yn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rl.subVectors(i,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||om.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Jr,Zo=new V,$r=class{constructor(t=new Yn,e=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,m-f,_-p).normalize(),i[1].setComponents(l+r,d+c,m+f,_+p).normalize(),i[2].setComponents(l+o,d+h,m+g,_+v).normalize(),i[3].setComponents(l-o,d-h,m-g,_-v).normalize(),i[4].setComponents(l-a,d-u,m-x,_-M).normalize(),e===Ai)i[5].setComponents(l+a,d+u,m+x,_+M).normalize();else if(e===ra)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};gr=class n extends bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,_=v+c*(p+1),I=v+1+c*(p+1),T=v+1+c*p;f.push(M,_,T),f.push(_,I,T)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,og=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ag=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,m0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,g0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,b0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,k0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Em,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:km,envmap_fragment:zm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:tg,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:$m,lights_lambert_fragment:Km,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Eg,normal_pars_fragment:Ag,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:kg,dithering_pars_fragment:zg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:o0,background_vert:a0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:f0,depth_vert:d0,depth_frag:p0,distanceRGBA_vert:m0,distanceRGBA_frag:g0,equirect_vert:x0,equirect_frag:_0,linedashed_vert:v0,linedashed_frag:y0,meshbasic_vert:M0,meshbasic_frag:b0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:T0,meshmatcap_frag:E0,meshnormal_vert:A0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:I0,meshphysical_vert:P0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:N0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:k0,sprite_frag:z0},yt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ai={basic:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:un([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:un([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:un([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:un([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:un([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:un([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:un([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:un([yt.lights,yt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ai.physical={uniforms:un([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};Jo={r:0,b:0,g:0},xs=new ci,V0=new Oe;pa=class extends fa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,sf=[.125,.215,.35,.446,.526,.582],bs=20,Il=new pa,rf=new oe,Pl=null,Ll=0,Dl=0,Ul=!1,vs=(1+Math.sqrt(5))/2,sr=1/vs,of=[new V(-vs,sr,0),new V(vs,sr,0),new V(-sr,0,vs),new V(sr,0,vs),new V(0,vs,-sr),new V(0,vs,sr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Ll,Dl),this._renderer.xr.enabled=Ul,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Kr,format:Jn,colorSpace:vr,depthBuffer:!1},s=af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z0(r)),this._blurMaterial=J0(r,t,e)}return s}_compileMaterial(t){let e=new sn(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,i,s){let a=new fn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rf),h.toneMapping=Qi,h.autoClear=!1;let f=new Cs({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new sn(new Rs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(rf),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;$o(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new sn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Il)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new sn(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],v=0;for(let R=0;R<bs;++R){let P=R/x,S=Math.exp(-P*P/2);p.push(S),R===0?v+=S:R<m&&(v+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let _=this._sizeLods[s],I=3*_*(s>M-rr?s-M+rr:0),T=4*(this._cubeSize-_);$o(e,I,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Il)}};ga=class extends Ln{constructor(t,e,i,s,r,o,a,l,c,h=ar){if(h!==ar&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ar&&(i=Ts),i===void 0&&h===pr&&(i=dr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yf=new Ln,hf=new ga(1,1),Zf=new la,Jf=new Ec,$f=new da,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);Ic=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bx(e.type)}},Pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Nl=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};Wx=37297,Xx=0;_f=new te;Ko=new V;t_=/^[ \t]*#include +<([\w\d./]+)>/gm;e_=new Map;i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;u_=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nc(t),e.set(t,i)),i}},Nc=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};__=0;Fc=class extends As{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oc=class extends As{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;T_={[kl]:zl,[Vl]:Wl,[Hl]:Xl,[hr]:Gl,[zl]:kl,[Wl]:Vl,[Xl]:Hl,[Gl]:hr};Bc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new kc,m=e.getContextAttributes(),p=null,v=null,M=[],_=[],I=new he,T=null,R=new fn;R.viewport=new De;let P=new fn;P.viewport=new De;let S=[R,P],b=new Bc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let C=M[K];return C===void 0&&(C=new Yr,M[K]=C),C.getTargetRaySpace()},this.getControllerGrip=function(K){let C=M[K];return C===void 0&&(C=new Yr,M[K]=C),C.getGripSpace()},this.getHand=function(K){let C=M[K];return C===void 0&&(C=new Yr,M[K]=C),C.getHandSpace()};function H(K){let C=_.indexOf(K.inputSource);if(C===-1)return;let U=M[C];U!==void 0&&(U.update(K.inputSource,K.frame,c||o),U.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<M.length;K++){let C=_[K];C!==null&&(_[K]=null,M[K].disconnect(C))}D=null,G=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let C={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,C),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ii(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,U=null,z=null;m.depth&&(z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,C=m.stencil?pr:ar,U=m.stencil?dr:Ts);let ct={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ii(d.textureWidth,d.textureHeight,{format:Jn,type:Ri,depthTexture:new ga(d.textureWidth,d.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(K){for(let C=0;C<K.removed.length;C++){let U=K.removed[C],z=_.indexOf(U);z>=0&&(_[z]=null,M[z].disconnect(U))}for(let C=0;C<K.added.length;C++){let U=K.added[C],z=_.indexOf(U);if(z===-1){for(let lt=0;lt<M.length;lt++)if(lt>=_.length){_.push(U),z=lt;break}else if(_[lt]===null){_[lt]=U,z=lt;break}if(z===-1)break}let ct=M[z];ct&&ct.connect(U)}}let q=new V,at=new V;function Z(K,C,U){q.setFromMatrixPosition(C.matrixWorld),at.setFromMatrixPosition(U.matrixWorld);let z=q.distanceTo(at),ct=C.projectionMatrix.elements,lt=U.projectionMatrix.elements,N=ct[14]/(ct[10]-1),$=ct[14]/(ct[10]+1),j=(ct[9]+1)/ct[5],et=(ct[9]-1)/ct[5],L=(ct[8]-1)/ct[0],Tt=(lt[8]+1)/lt[0],mt=N*L,Lt=N*Tt,Ct=z/(-L+Tt),Ht=Ct*-L;if(C.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ht),K.translateZ(Ct),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ct[10]===-1)K.projectionMatrix.copy(C.projectionMatrix),K.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let pt=N+Ct,E=$+Ct,y=mt-Ht,k=Lt+(z-Ht),it=j*$/E*pt,st=et*$/E*pt;K.projectionMatrix.makePerspective(y,k,it,st,pt,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,C){C===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(C.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let C=K.near,U=K.far;x.texture!==null&&(x.depthNear>0&&(C=x.depthNear),x.depthFar>0&&(U=x.depthFar)),b.near=P.near=R.near=C,b.far=P.far=R.far=U,(D!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),R.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,b.layers.mask=R.layers.mask|P.layers.mask;let z=K.parent,ct=b.cameras;dt(b,z);for(let lt=0;lt<ct.length;lt++)dt(ct[lt],z);ct.length===2?Z(b,R,P):b.projectionMatrix.copy(R.projectionMatrix),gt(K,b,z)};function gt(K,C,U){U===null?K.matrix.copy(C.matrixWorld):(K.matrix.copy(U.matrixWorld),K.matrix.invert(),K.matrix.multiply(C.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(C.projectionMatrix),K.projectionMatrixInverse.copy(C.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let wt=null;function Wt(K,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let U=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let z=!1;U.length!==b.cameras.length&&(b.cameras.length=0,z=!0);for(let lt=0;lt<U.length;lt++){let N=U[lt],$=null;if(f!==null)$=f.getViewport(N);else{let et=u.getViewSubImage(d,N);$=et.viewport,lt===0&&(t.setRenderTargetTextures(v,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(v))}let j=S[lt];j===void 0&&(j=new fn,j.layers.enable(lt),j.viewport=new De,S[lt]=j),j.matrix.fromArray(N.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(N.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),lt===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),z===!0&&b.cameras.push(j)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let lt=u.getDepthInformation(U[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let U=0;U<M.length;U++){let z=_[U],ct=M[U];z!==null&&ct!==void 0&&ct.update(z,C,c||o)}wt&&wt(K,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),g=null}let Zt=new qf;Zt.setAnimationLoop(Wt),this.setAnimationLoop=function(K){wt=K},this.dispose=function(){}}},_s=new ci,D_=new Oe;xa=class{constructor(t={}){let{canvas:e=kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=Qi,this.toneMappingExposure=1;let _=this,I=!1,T=0,R=0,P=null,S=-1,b=null,D=new De,G=new De,H=null,W=new oe(0),Q=0,q=e.width,at=e.height,Z=1,dt=null,gt=null,wt=new De(0,0,q,at),Wt=new De(0,0,q,at),Zt=!1,K=new $r,C=!1,U=!1,z=new Oe,ct=new Oe,lt=new V,N=new De,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function et(){return P===null?Z:1}let L=i;function Tt(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){let O="webgl2";if(L=Tt(O,w),L===null)throw Tt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let mt,Lt,Ct,Ht,pt,E,y,k,it,st,tt,Pt,Mt,rt,Gt,ot,Et,Dt,Ut,At,re,Jt,le,F;function _t(){mt=new K0(L),mt.init(),Jt=new R_(L,mt),Lt=new X0(L,mt,t,Jt),Ct=new E_(L,mt),Lt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),Ht=new tx(L),pt=new d_,E=new C_(L,mt,Ct,pt,Lt,Jt,Ht),y=new Y0(_),k=new $0(_),it=new am(L),le=new G0(L,it),st=new j0(L,it,Ht,le),tt=new nx(L,st,it,Ht),Ut=new ex(L,Lt,E),ot=new q0(pt),Pt=new f_(_,y,k,mt,Lt,le,ot),Mt=new U_(_,pt),rt=new m_,Gt=new M_(mt),Dt=new H0(_,y,k,Ct,tt,f,l),Et=new w_(_,tt,Lt),F=new N_(L,Ht,Lt,Ct),At=new W0(L,mt,Ht),re=new Q0(L,mt,Ht),Ht.programs=Pt.programs,_.capabilities=Lt,_.extensions=mt,_.properties=pt,_.renderLists=rt,_.shadowMap=Et,_.state=Ct,_.info=Ht}_t();let J=new zc(_,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(q,at,!1))},this.getSize=function(w){return w.set(q,at)},this.setSize=function(w,O,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,at=O,e.width=Math.floor(w*Z),e.height=Math.floor(O*Z),X===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(q*Z,at*Z).floor()},this.setDrawingBufferSize=function(w,O,X){q=w,at=O,Z=X,e.width=Math.floor(w*X),e.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,O,X,Y){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,O,X,Y),Ct.viewport(D.copy(wt).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,O,X,Y){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,O,X,Y),Ct.scissor(G.copy(Wt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(w){Ct.setScissorTest(Zt=w)},this.setOpaqueSort=function(w){dt=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(w=!0,O=!0,X=!0){let Y=0;if(w){let B=!1;if(P!==null){let ft=P.texture.format;B=ft===oh||ft===rh||ft===sh}if(B){let ft=P.texture.type,St=ft===Ri||ft===Ts||ft===Zr||ft===dr||ft===nh||ft===ih,Ft=Dt.getClearColor(),Ot=Dt.getClearAlpha(),Yt=Ft.r,Qt=Ft.g,Bt=Ft.b;St?(g[0]=Yt,g[1]=Qt,g[2]=Bt,g[3]=Ot,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Yt,x[1]=Qt,x[2]=Bt,x[3]=Ot,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}O&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),rt.dispose(),Gt.dispose(),pt.dispose(),y.dispose(),k.dispose(),tt.dispose(),le.dispose(),F.dispose(),Pt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Fh),J.removeEventListener("sessionend",Oh),ls.stop()};function nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Ht.autoReset,O=Et.enabled,X=Et.autoUpdate,Y=Et.needsUpdate,B=Et.type;_t(),Ht.autoReset=w,Et.enabled=O,Et.autoUpdate=X,Et.needsUpdate=Y,Et.type=B}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){let O=w.target;O.removeEventListener("dispose",$t),Le(O)}function Le(w){Ke(w),pt.remove(w)}function Ke(w){let O=pt.get(w).programs;O!==void 0&&(O.forEach(function(X){Pt.releaseProgram(X)}),w.isShaderMaterial&&Pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,Y,B,ft){O===null&&(O=$);let St=B.isMesh&&B.matrixWorld.determinant()<0,Ft=Od(w,O,X,Y,B);Ct.setMaterial(Y,St);let Ot=X.index,Yt=1;if(Y.wireframe===!0){if(Ot=st.getWireframeAttribute(X),Ot===void 0)return;Yt=2}let Qt=X.drawRange,Bt=X.attributes.position,fe=Qt.start*Yt,Se=(Qt.start+Qt.count)*Yt;ft!==null&&(fe=Math.max(fe,ft.start*Yt),Se=Math.min(Se,(ft.start+ft.count)*Yt)),Ot!==null?(fe=Math.max(fe,0),Se=Math.min(Se,Ot.count)):Bt!=null&&(fe=Math.max(fe,0),Se=Math.min(Se,Bt.count));let Te=Se-fe;if(Te<0||Te===1/0)return;le.setup(B,Y,Ft,X,Ot);let mn,pe=At;if(Ot!==null&&(mn=it.get(Ot),pe=re,pe.setIndex(mn)),B.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*et()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(B.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),Ct.setLineWidth(kt*et()),B.isLineSegments?pe.setMode(L.LINES):B.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else B.isPoints?pe.setMode(L.POINTS):B.isSprite&&pe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,pi=B._multiDrawCounts,me=B._multiDrawCount,Gn=Ot?it.get(Ot).bytesPerElement:1,zs=pt.get(Y).currentProgram.getUniforms();for(let En=0;En<me;En++)zs.setValue(L,"_gl_DrawID",En),pe.render(kt[En]/Gn,pi[En])}else if(B.isInstancedMesh)pe.renderInstances(fe,Te,B.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,pi=Math.min(X.instanceCount,kt);pe.renderInstances(fe,Te,pi)}else pe.render(fe,Te)};function _e(w,O,X){w.transparent===!0&&w.side===Zn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,xo(w,O,X),w.side=ts,w.needsUpdate=!0,xo(w,O,X),w.side=Zn):xo(w,O,X)}this.compile=function(w,O,X=null){X===null&&(X=w),p=Gt.get(X),p.init(O),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let Ft=ft[St];_e(Ft,X,B),Y.add(Ft)}else _e(ft,X,B),Y.add(ft)}),M.pop(),p=null,Y},this.compileAsync=function(w,O,X=null){let Y=this.compile(w,O,X);return new Promise(B=>{function ft(){if(Y.forEach(function(St){pt.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){B(w);return}setTimeout(ft,10)}mt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Hn=null;function di(w){Hn&&Hn(w)}function Fh(){ls.stop()}function Oh(){ls.start()}let ls=new qf;ls.setAnimationLoop(di),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(w){Hn=w,J.setAnimationLoop(w),w===null?ls.stop():ls.start()},J.addEventListener("sessionstart",Fh),J.addEventListener("sessionend",Oh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,P),p=Gt.get(w,M.length),p.init(O),M.push(p),ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(ct),U=this.localClippingEnabled,C=ot.init(this.clippingPlanes,U),m=rt.get(w,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&Wa(ft,O,-1/0,_.sortObjects)}Wa(w,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(dt,gt),j=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,j&&Dt.addToRenderList(m,w),this.info.render.frame++,C===!0&&ot.beginShadows();let X=p.state.shadowsArray;Et.render(X,w,O),C===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ft=O.cameras;if(B.length>0)for(let St=0,Ft=ft.length;St<Ft;St++){let Ot=ft[St];kh(Y,B,w,Ot)}j&&Dt.render(w);for(let St=0,Ft=ft.length;St<Ft;St++){let Ot=ft[St];Bh(m,w,Ot,Ot.viewport)}}else B.length>0&&kh(Y,B,w,O),j&&Dt.render(w),Bh(m,w,O);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,O),le.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],C===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wa(w,O,X,Y){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){Y&&N.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);let St=tt.update(w),Ft=w.material;Ft.visible&&m.push(w,St,Ft,X,N.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let St=tt.update(w),Ft=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),N.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),N.copy(St.boundingSphere.center)),N.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(Ft)){let Ot=St.groups;for(let Yt=0,Qt=Ot.length;Yt<Qt;Yt++){let Bt=Ot[Yt],fe=Ft[Bt.materialIndex];fe&&fe.visible&&m.push(w,St,fe,X,N.z,Bt)}}else Ft.visible&&m.push(w,St,Ft,X,N.z,null)}}let ft=w.children;for(let St=0,Ft=ft.length;St<Ft;St++)Wa(ft[St],O,X,Y)}function Bh(w,O,X,Y){let B=w.opaque,ft=w.transmissive,St=w.transparent;p.setupLightsView(X),C===!0&&ot.setGlobalState(_.clippingPlanes,X),Y&&Ct.viewport(D.copy(Y)),B.length>0&&go(B,O,X),ft.length>0&&go(ft,O,X),St.length>0&&go(St,O,X),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function kh(w,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ii(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Kr:Ri,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ft=p.state.transmissionRenderTarget[Y.id],St=Y.viewport||D;ft.setSize(St.z,St.w);let Ft=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(W),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),j&&Dt.render(X);let Ot=_.toneMapping;_.toneMapping=Qi;let Yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),C===!0&&ot.setGlobalState(_.clippingPlanes,Y),go(w,X,Y),E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,fe=O.length;Bt<fe;Bt++){let Se=O[Bt],Te=Se.object,mn=Se.geometry,pe=Se.material,kt=Se.group;if(pe.side===Zn&&Te.layers.test(Y.layers)){let pi=pe.side;pe.side=rn,pe.needsUpdate=!0,zh(Te,X,Y,mn,pe,kt),pe.side=pi,pe.needsUpdate=!0,Qt=!0}}Qt===!0&&(E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft))}_.setRenderTarget(Ft),_.setClearColor(W,Q),Yt!==void 0&&(Y.viewport=Yt),_.toneMapping=Ot}function go(w,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ft=w.length;B<ft;B++){let St=w[B],Ft=St.object,Ot=St.geometry,Yt=Y===null?St.material:Y,Qt=St.group;Ft.layers.test(X.layers)&&zh(Ft,O,X,Ot,Yt,Qt)}}function zh(w,O,X,Y,B,ft){w.onBeforeRender(_,O,X,Y,B,ft),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,O,X,Y,w,ft),B.transparent===!0&&B.side===Zn&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,_.renderBufferDirect(X,O,Y,B,w,ft),B.side=ts,B.needsUpdate=!0,_.renderBufferDirect(X,O,Y,B,w,ft),B.side=Zn):_.renderBufferDirect(X,O,Y,B,w,ft),w.onAfterRender(_,O,X,Y,B,ft)}function xo(w,O,X){O.isScene!==!0&&(O=$);let Y=pt.get(w),B=p.state.lights,ft=p.state.shadowsArray,St=B.state.version,Ft=Pt.getParameters(w,B.state,ft,O,X),Ot=Pt.getProgramCacheKey(Ft),Yt=Y.programs;Y.environment=w.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(w.isMeshStandardMaterial?k:y).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",$t),Yt=new Map,Y.programs=Yt);let Qt=Yt.get(Ot);if(Qt!==void 0){if(Y.currentProgram===Qt&&Y.lightsStateVersion===St)return Hh(w,Ft),Qt}else Ft.uniforms=Pt.getUniforms(w),w.onBeforeCompile(Ft,_),Qt=Pt.acquireProgram(Ft,Ot),Yt.set(Ot,Qt),Y.uniforms=Ft.uniforms;let Bt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),Hh(w,Ft),Y.needsLights=kd(w),Y.lightsStateVersion=St,Y.needsLights&&(Bt.ambientLightColor.value=B.state.ambient,Bt.lightProbe.value=B.state.probe,Bt.directionalLights.value=B.state.directional,Bt.directionalLightShadows.value=B.state.directionalShadow,Bt.spotLights.value=B.state.spot,Bt.spotLightShadows.value=B.state.spotShadow,Bt.rectAreaLights.value=B.state.rectArea,Bt.ltc_1.value=B.state.rectAreaLTC1,Bt.ltc_2.value=B.state.rectAreaLTC2,Bt.pointLights.value=B.state.point,Bt.pointLightShadows.value=B.state.pointShadow,Bt.hemisphereLights.value=B.state.hemi,Bt.directionalShadowMap.value=B.state.directionalShadowMap,Bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Bt.spotShadowMap.value=B.state.spotShadowMap,Bt.spotLightMatrix.value=B.state.spotLightMatrix,Bt.spotLightMap.value=B.state.spotLightMap,Bt.pointShadowMap.value=B.state.pointShadowMap,Bt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Qt,Y.uniformsList=null,Qt}function Vh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Hh(w,O){let X=pt.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Od(w,O,X,Y,B){O.isScene!==!0&&(O=$),E.resetTextureUnits();let ft=O.fog,St=Y.isMeshStandardMaterial?O.environment:null,Ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vr,Ot=(Y.isMeshStandardMaterial?k:y).get(Y.envMap||St),Yt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,Se=!!X.morphAttributes.color,Te=Qi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=_.toneMapping);let mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=mn!==void 0?mn.length:0,kt=pt.get(Y),pi=p.state.lights;if(C===!0&&(U===!0||w!==b)){let Dn=w===b&&Y.id===S;ot.setState(Y,w,Dn)}let me=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==pi.state.version||kt.outputColorSpace!==Ft||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==Ot||Y.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==Yt||kt.vertexTangents!==Qt||kt.morphTargets!==Bt||kt.morphNormals!==fe||kt.morphColors!==Se||kt.toneMapping!==Te||kt.morphTargetsCount!==pe)&&(me=!0):(me=!0,kt.__version=Y.version);let Gn=kt.currentProgram;me===!0&&(Gn=xo(Y,O,B));let zs=!1,En=!1,Ir=!1,Ee=Gn.getUniforms(),ni=kt.uniforms;if(Ct.useProgram(Gn.program)&&(zs=!0,En=!0,Ir=!0),Y.id!==S&&(S=Y.id,En=!0),zs||b!==w){Ct.buffers.depth.getReversed()?(z.copy(w.projectionMatrix),Vp(z),Hp(z),Ee.setValue(L,"projectionMatrix",z)):Ee.setValue(L,"projectionMatrix",w.projectionMatrix),Ee.setValue(L,"viewMatrix",w.matrixWorldInverse);let Di=Ee.map.cameraPosition;Di!==void 0&&Di.setValue(L,lt.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,En=!0,Ir=!0)}if(B.isSkinnedMesh){Ee.setOptional(L,B,"bindMatrix"),Ee.setOptional(L,B,"bindMatrixInverse");let Dn=B.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ee.setValue(L,"boneTexture",Dn.boneTexture,E))}B.isBatchedMesh&&(Ee.setOptional(L,B,"batchingTexture"),Ee.setValue(L,"batchingTexture",B._matricesTexture,E),Ee.setOptional(L,B,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",B._indirectTexture,E),Ee.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",B._colorsTexture,E));let Pr=X.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0)&&Ut.update(B,X,Gn),(En||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,Ee.setValue(L,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ni.envMap.value=Ot,ni.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),En&&(Ee.setValue(L,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Bd(ni,Ir),ft&&Y.fog===!0&&Mt.refreshFogUniforms(ni,ft),Mt.refreshMaterialUniforms(ni,Y,Z,at,p.state.transmissionRenderTarget[w.id]),cr.upload(L,Vh(kt),ni,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(cr.upload(L,Vh(kt),ni,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(L,"center",B.center),Ee.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ee.setValue(L,"normalMatrix",B.normalMatrix),Ee.setValue(L,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Dn=Y.uniformsGroups;for(let Di=0,Ui=Dn.length;Di<Ui;Di++){let Gh=Dn[Di];F.update(Gh,Gn),F.bind(Gh,Gn)}}return Gn}function Bd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function kd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,O,X){pt.get(w.texture).__webglTexture=O,pt.get(w.depthTexture).__webglTexture=X;let Y=pt.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let X=pt.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){P=w,T=O,R=X;let Y=!0,B=null,ft=!1,St=!1;if(w){let Ot=pt.get(w);if(Ot.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ot.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ot.__hasExternalTextures)E.rebindTextures(w,pt.get(w.texture).__webglTexture,pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&pt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Qt=pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[O])?B=Qt[O][X]:B=Qt[O],ft=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?B=pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?B=Qt[X]:B=Qt,D.copy(w.viewport),G.copy(w.scissor),H=w.scissorTest}else D.copy(wt).multiplyScalar(Z).floor(),G.copy(Wt).multiplyScalar(Z).floor(),H=Zt;if(Ct.bindFramebuffer(L.FRAMEBUFFER,B)&&Y&&Ct.drawBuffers(w,B),Ct.viewport(D),Ct.scissor(G),Ct.setScissorTest(H),ft){let Ot=pt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,X)}else if(St){let Ot=pt.get(w.texture),Yt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,X||0,Yt)}S=-1},this.readRenderTargetPixels=function(w,O,X,Y,B,ft,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Ft=Ft[St]),Ft){Ct.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Ot=w.texture,Yt=Ot.format,Qt=Ot.type;if(!Lt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Y&&X>=0&&X<=w.height-B&&L.readPixels(O,X,Y,B,Jt.convert(Yt),Jt.convert(Qt),ft)}finally{let Ot=P!==null?pt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,Y,B,ft,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Ft=Ft[St]),Ft){let Ot=w.texture,Yt=Ot.format,Qt=Ot.type;if(!Lt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-Y&&X>=0&&X<=w.height-B){Ct.bindFramebuffer(L.FRAMEBUFFER,Ft);let Bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(O,X,Y,B,Jt.convert(Yt),Jt.convert(Qt),0);let fe=P!==null?pt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(L.FRAMEBUFFER,fe);let Se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zp(L,Se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Bt),L.deleteSync(Se),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,X=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let Y=Math.pow(2,-X),B=Math.floor(w.image.width*Y),ft=Math.floor(w.image.height*Y),St=O!==null?O.x:0,Ft=O!==null?O.y:0;E.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,St,Ft,B,ft),Ct.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,Y=null,B=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let ft,St,Ft,Ot,Yt,Qt,Bt,fe,Se,Te=w.isCompressedTexture?w.mipmaps[B]:w.image;X!==null?(ft=X.max.x-X.min.x,St=X.max.y-X.min.y,Ft=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,Yt=X.min.y,Qt=X.isBox3?X.min.z:0):(ft=Te.width,St=Te.height,Ft=Te.depth||1,Ot=0,Yt=0,Qt=0),Y!==null?(Bt=Y.x,fe=Y.y,Se=Y.z):(Bt=0,fe=0,Se=0);let mn=Jt.convert(O.format),pe=Jt.convert(O.type),kt;O.isData3DTexture?(E.setTexture3D(O,0),kt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),kt=L.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let pi=L.getParameter(L.UNPACK_ROW_LENGTH),me=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),zs=L.getParameter(L.UNPACK_SKIP_ROWS),En=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);let Ir=w.isDataArrayTexture||w.isData3DTexture,Ee=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ni=pt.get(w),Pr=pt.get(O),Dn=pt.get(ni.__renderTarget),Di=pt.get(Pr.__renderTarget);Ct.bindFramebuffer(L.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Ft;Ui++)Ir&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(w).__webglTexture,B,Qt+Ui),w.isDepthTexture?(Ee&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,B,Se+Ui),L.blitFramebuffer(Ot,Yt,ft,St,Bt,fe,ft,St,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ee?L.copyTexSubImage3D(kt,B,Bt,fe,Se+Ui,Ot,Yt,ft,St):L.copyTexSubImage2D(kt,B,Bt,fe,Se+Ui,Ot,Yt,ft,St);Ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ee?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(kt,B,Bt,fe,Se,ft,St,Ft,mn,pe,Te.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,B,Bt,fe,Se,ft,St,Ft,mn,Te.data):L.texSubImage3D(kt,B,Bt,fe,Se,ft,St,Ft,mn,pe,Te):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Bt,fe,ft,St,mn,pe,Te.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Bt,fe,Te.width,Te.height,mn,Te.data):L.texSubImage2D(L.TEXTURE_2D,B,Bt,fe,ft,St,mn,pe,Te);L.pixelStorei(L.UNPACK_ROW_LENGTH,pi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,zs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,En),B===0&&O.generateMipmaps&&L.generateMipmap(kt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,O,X=null,Y=null,B=0){return w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,X,Y,B)},this.initRenderTarget=function(w){pt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,Ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}},_a=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},va=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ya=class extends Ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xr=class n extends bn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(f,2));function v(){let _=new V,I=new V,T=0,R=(e-t)/i;for(let P=0;P<=r;P++){let S=[],b=P/r,D=b*(e-t)+t;for(let G=0;G<=s;G++){let H=G/s,W=H*l+a,Q=Math.sin(W),q=Math.cos(W);I.x=D*Q,I.y=-b*i+m,I.z=D*q,u.push(I.x,I.y,I.z),_.set(Q,R,q).normalize(),d.push(_.x,_.y,_.z),f.push(H,1-b),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let b=x[S][P],D=x[S+1][P],G=x[S+1][P+1],H=x[S][P+1];(t>0||S!==0)&&(h.push(b,D,H),T+=3),(e>0||S!==r-1)&&(h.push(D,G,H),T+=3)}c.addGroup(p,T,0),p+=T}function M(_){let I=g,T=new he,R=new V,P=0,S=_===!0?t:e,b=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let W=G/s*l+a,Q=Math.cos(W),q=Math.sin(W);R.x=S*q,R.y=m*b,R.z=S*Q,u.push(R.x,R.y,R.z),d.push(0,b,0),T.x=Q*.5+.5,T.y=q*.5*b+.5,f.push(T.x,T.y),g++}for(let G=0;G<s;G++){let H=I+G,W=D+G;_===!0?h.push(W,W+1,H):h.push(W+1,W,H),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vc=class n extends bn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new V,_=new V,I=new V;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],I),l(M,_,I,v)}function l(v,M,_,I){let T=I+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let S=v.clone().lerp(_,P/T),b=M.clone().lerp(_,P/T),D=T-P;for(let G=0;G<=D;G++)G===0&&P===T?R[P][G]=S:R[P][G]=S.clone().lerp(b,G/D)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let b=Math.floor(S/2);S%2===0?(d(R[P][b+1]),d(R[P+1][b]),d(R[P][b])):(d(R[P][b+1]),d(R[P+1][b+1]),d(R[P+1][b]))}}function c(v){let M=new V;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],I=o[v+4],T=Math.max(M,_,I),R=Math.min(M,_,I);T>.9&&R<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let v=new V,M=new V,_=new V,I=new V,T=new he,R=new he,P=new he;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),I.copy(v).add(M).add(_).divideScalar(3);let D=m(I);x(T,b+0,v,D),x(R,b+2,M,D),x(P,b+4,_,D)}}function x(v,M,_,I){I<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ma=class n extends Vc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ba=class n extends bn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-M),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],I=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&f.push(M,_,T),(p!==i-1||l<Math.PI)&&f.push(_,I,T)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sa=class extends As{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vf,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};_r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-i;break;case Du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,l=2*i-e;break;case Du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+v*o[c+I]+M*o[l+I]+_*o[u+I];return r}},Gc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Wc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(e,this.TimeBufferType),this.values=jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case bc:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&F_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=bc;Is=class extends Kn{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=sa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends Kn{};Xc.prototype.ValueTypeName="color";qc=class extends Kn{};qc.prototype.ValueTypeName="number";Yc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},wa=class extends Kn{InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends Kn{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=sa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;Zc=class extends Kn{};Zc.prototype.ValueTypeName="vector";Jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},O_=new Jc,$c=class{constructor(t){this.manager=t!==void 0?t:O_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";Ta=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ea=class extends Ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new Oe,Cf=new V,Rf=new V,Kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jc=class extends Kc{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends Ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},lh="\\[\\]\\.:\\/",B_=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",k_="[^"+lh.replace("\\.","")+"]",z_=/((?:WC+[\/:])*)/.source.replace("WC",ch),V_=/(WCOD+)?/.source.replace("WCOD",k_),H_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),W_=new RegExp("^"+z_+V_+H_+G_+"$"),X_=["material","materials","bones","map"],Qc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(t){let e=W_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Qc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Zv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function jf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new bn,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Kf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Kf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Kf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Qf=je(()=>{hh()});function td(n){let t=new va,e=new fn(65,1,.07,180);t.fog=new _a(12575219,.012);let i=new xa({canvas:n,antialias:!0,alpha:!0});i.shadowMap.enabled=!0,i.shadowMap.type=Ca,i.shadowMap.autoUpdate=!1;let s=new Aa(16773855,2.25);s.position.set(-18,28,-12),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:90}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,t.add(s,new Ea(15333119,11911892,1.68));let r=new Pn,o=new Pn,a=new Pn;t.add(r,o,a);let l=r,c=[],h=new Rs,u=new Ma(1),d=new xr(.045,.19,.61,10);function f(N,$,j,et,L,Tt,mt,Lt=h,Ct=0){let Ht=Lt.index?Lt.toNonIndexed():Lt.clone();Ht.scale(et,L,Tt),Ht.rotateY(Ct),Ht.translate(N,$,j);let pt=new Float32Array(Ht.attributes.position.count*3),E=new oe(mt);for(let y=0;y<pt.length;y+=3)E.toArray(pt,y);Ht.setAttribute("color",new qe(pt,3)),c.push(Ht)}let g=new Sa({vertexColors:!0});function x(){let N=new sn(jf(c),g);c=[],N.castShadow=N.receiveShadow=!0,l.add(N)}function m(N,$,j,et,L,Tt,mt="#126bb8",Lt="white",Ct=0){let Ht=document.createElement("canvas");Ht.width=512,Ht.height=256;let pt=Ht.getContext("2d");pt.fillStyle=mt,pt.fillRect(0,0,512,256),pt.fillStyle=Lt,pt.textAlign="center",pt.textBaseline="middle",pt.font="bold 184px Arial",pt.fillText(N,256,139,465);let E=new ya(Ht);E.colorSpace=yn;let y=new sn(new gr(L,Tt),new Cs({map:E}));y.position.set($,j,et),y.rotation.y=Ct,l.add(y)}let p=86;function v(){return p=p*16807%2147483647,p/2147483647}let M=16250348,_=2372935,I=16757276;f(0,-.12,0,100,.22,100,8753051);for(let N=0;N<16500;N++)f(v()*48-24,-.009,v()*46-23,.02+v()*.07,.002,.02,N%2?7832464:9673894);for(let N=-5;N<=5;N++){let $=N*10,j=7+v()*11,et=-39-v()*12;f($,j/2,et,9,j,9,N%2?12965087:14737109),f($,j,et,9.4,.45,9.5,8822702);for(let L=2;L<j-1;L+=2.3)for(let Tt=-3;Tt<4;Tt+=1.5)f($+Tt,L,et+4.51,.83,1.28,.08,6919088);f($,3,-70,19,8+v()*15,15,7382700,u)}for(let N=0;N<18;N++){let $=v()*110-55,j=10+v()*11;for(let et=0;et<6;et++)f($+et*1.8,j,-53,3,1+v()*1.8,2,16777215,u)}function T(N,$){let j=2.7+v()*1.5;f(N,j/2,$,.32,j,.32,7754553);for(let et=0;et<6;et++)f(N+v()*2-1,j+v()*2,$+v()*2-1,1.35,1.55,1.3,[5543750,7976516,10011984][et%3],u)}for(let N=-9;N<=9;N++){T(N*4,-22-v()*3),T(N*4,21);for(let $ of[-1,1])T(21*$,N*4)}for(let N of[-1,1]){f(0,.54,18*N,42,1.1,.4,14474450),f(0,1.13,18*N,42,.12,.54,15724772);for(let $=-20;$<20;$++)f($,.17,17.5*N,1,.34,.42,$%2?I:_),f($,.94,18.8*N,1.4,1.3,1.5,6396482,u);for(let $=-16;$<17;$+=8)f($,2.9,16.7*N,.12,5.8,.12,_),f($,5.8,16.1*N,.16,.15,1.3,_),f($,5.72,15.5*N,.48,.16,.86,15067117)}for(let N=-5;N<=5;N++){let $=N*3.2;f($,.002,-12,.1,.012,5,M),f($+1.6,.08,-14,1.7,.16,.24,_);for(let j of[-.56,.56])f($+1.6+j,.09,-14,.29,.17,.26,I)}for(let N=-20;N<20;N+=4)f(N,.003,-9,2,.01,.14,M);for(let N of[-11,10])f(N,1.6,-13,.13,3.2,.13,_),m("P",N,3,-12.9,1.35,1.42);let R=new xr(1,1,1,20).rotateZ(Math.PI/2);for(let N of[-1,1]){for(let $=-20;$<=20;$++)f(N*17.6,.16,$,.55,.32,1,$%2?I:_),f(N*18.5,.72,$,1.5,1.44,1.32,6790467,u);for(let $=-4;$<=4;$++){let j=7+v()*8,et=$*10;f(N*38,j/2,et,8,j,9,13819617);for(let L=2;L<j;L+=2)for(let Tt=-3;Tt<=3;Tt+=1.5)f(N*33.96,L,et+Tt,.1,1,.93,7377837)}f(N*16,2.05,-3,.15,4.1,.15,_),f(N*16,3.76,-3,.17,1.95,3.68,M),m("P  01",N*15.9,3.76,-3,3.5,1.78,"#1765ab","white",-N*Math.PI/2);for(let $ of[-8,6])f(N*17,3,$,.15,6,.15,_),f(N*16.4,6,$,1.4,.14,.23,_),f(N*15.8,5.9,$,.9,.14,.52,M)}function P(N,$,j){f(N,.016,$,1.94,.015,4.51,5265768),f(N,.61,$,1.8,.83,4.4,j),f(N,1.17,$+.15,1.57,.62,2.6,2704212);for(let et=0;et<8;et++)f(N,1.04+.05*et,$+.12,1.58,.06,3.32-.09*et,3230041);f(N,1.48,$+.15,1.65,.13,2.65,j);for(let et of[-1,1]){f(N+et*.8,1.21,$,.07,.58,.15,j);for(let L of[-1,1])f(N+et*.83,.34,$+L*1.36,.24,.34,.34,2106673,R),f(N+et*.96,.34,$+L*1.36,.02,.19,.19,9674664,R),f(N+et*.62,.78,$+L*2.2,.44,.19,.04,L===1?15348262:M),f(N+et*.775,1.22,$+.15+L*1.26,.1,.53,.1,j)}f(N,.62,$-2.21,.75,.23,.04,_),f(N,.53,$-2.24,.46,.12,.03,M),f(N,.42,$+2.21,1.55,.18,.04,_)}P(-15,-12,4357547),P(14,-12,M),P(6,-12,14308405);function S(N,$){f(N,.045,$,.45,.09,.45,3159617),f(N,.37,$,1,1,1,16734489,d),f(N,.39,$,.245,.115,.245,M)}for(let N=-2;N<=2;N++)S(N*1.7,-10);x();let b=new Pn;t.add(b),l=b,P(0,-1.3,3374538),f(0,.7,.91,.46,.14,.04,M),f(0,1.554,-1.44,1.27,.012,1.58,2112849),x(),b.children[0].castShadow=!1,l=a,f(0,.64,-1.3,1.8,.97,4.4,3374538),f(0,1.25,-1.25,1.64,.74,2.82,2112849),f(0,1.63,-1.25,1.7,.1,2.89,4427488);for(let N of[-1,1])f(.84*N,1.28,-1.4,.06,.64,.1,_),f(.91*N,1,-1.58,.04,.07,.24,I),f(.91*N,1,-.36,.04,.07,.24,M),f(.84*N,1.27,.12,.1,.74,.19,3374538);x(),a.children[0].castShadow=!1;let D=new Pn;t.add(D),l=D,f(0,1.06,-3.02,1.78,.12,.96,3374538);for(let N of[-1,1])f(.84*N,1.12,-3.02,.095,.035,.94,5545445),f(.69*N,1.121,-3.02,.015,.005,.95,2120865,h,-N*.09);f(0,.6,-2.12,1.78,1.01,.71,2503750),f(0,1.09,-2.51,1.78,.09,.14,2110280),x(),D.children[0].castShadow=!1;let G=new Yn(new V(0,-1,0),2.7),H=new Pn;t.add(H),l=H;for(let N of[-1,1])f(.84*N,1.34,-1.24,.075,.8,.12,2569283),f(.81*N,1.34,.05,.14,.8,.22,2569283),f(.84*N,.53,-1.25,.09,1.06,2.88,2108215);f(0,.52,.16,1.68,1.04,.42,2569283),f(0,.65,-.17,1.56,.77,.26,3425106),f(0,.48,-.56,1.58,.18,.68,3425106),f(0,.27,-1.25,1.72,.1,3.1,1713456);for(let N of[-.52,.52])f(N,1.09,-.17,.32,.19,.18,2569283),f(N,1.1,-.17,.19,.115,.11,3425106,u);f(0,1.72,.15,1.68,.14,.2,2569283),x(),H.children[0].castShadow=!1;let W=new xr(.5,.5,1,28),Q=!1,q=0;function at(N,$){if(Q)return(4-$)*.1;if(!q)return 0;let j=$>7&&N>=0?Math.PI*1.5:Math.max(0,Math.atan2(4-$,N)+(N<0&&$>4?Math.PI*2:0));return q*.76*Math.min(1.5*Math.PI,j)}function Z(N,$){if(Q=N==="hill",q=N==="ramp"?-1:N==="roof"?1:0,r.visible=N==="lot",s.intensity=N==="garage"?.42:2.25,!r.visible){if(Q){f(0,-.11,4,38,.2,36,7503755),c.at(-1).translate(0,0,-4).rotateX(Math.atan(.1)).translate(0,0,4);for(let j of[-5,5])for(let et=-5;et<=16;et+=5)f(j,1+at(j,et),et,.3,2,.3,I);return}if(q){for(let et=-4;et<90;et++){let L=(et+.5)*Math.PI/60;for(let Tt of[0,3.55]){if(Tt&&q>0&&et>66)continue;let mt=c.length;f(0,Tt-.11,0,5.12,.2,.62,Tt?5531255:6846086);for(let Lt of[-2,2.36])f(Lt,Tt+.005,0,.1,.01,.62,Tt?13692671:I);!Tt&&et%4===0&&f(.16,.012,0,.07,.015,.3,M);for(let Lt=mt;Lt<c.length;Lt++){let Ct=c[Lt],Ht=Ct.attributes.position;for(let pt=0;pt<Ht.count;pt++){let E=7.6+Ht.getX(pt),y=L-Ht.getZ(pt)/7.6;Ht.setXYZ(pt,E*Math.cos(y),Ht.getY(pt)+q*.76*Math.max(y,0),4-E*Math.sin(y))}Ct.computeVertexNormals()}}}let j=at(2,11);f(7,j-.11,11.8,14,.2,5.35,6911618),q<0&&f(7,j+3.45,11.8,14,.2,5.35,4740453);for(let et=0;et<4;et++)f(1+et*3,j+.01,11.8,.85,.018,.08,M);if(m(q>0?"RF  P":"B2  P",13.74,j+1.35,11.8,2.5,1,"#12656d","white",-Math.PI/2),q>0)for(let et=-5;et<=5;et++)f(25,0,et*5,5,7+et*et%7,4,8492461);return}if(f(0,-.12,4,78,.22,75,N==="garage"?7438220:6384505),N==="garage"){f(0,3.5,4,34,.25,30,9016221);for(let j=-2;j<=2;j++){f(0,3.21,4+5*j,34,.36,.4,6582655);for(let et=-2;et<=2;et++)f(6*et,3,4+5*j,3.6,.09,.18,15137791)}for(let j of[-1,1]){f(15*j,1.6,4,.25,3.6,26,11715532),f(0,1.6,4+j*13,31,3.6,.25,11715532),f(0,1.3,4+j*12.85,31,.52,.04,1606791);for(let et=-2;et<=2;et++)m("B1  "+(et+3),et*6,1.55,4+j*12.76,2.2,1.1,"#12656d","white",j===1?Math.PI:0)}}else{for(let j=-6;j<=6;j++){f(-3.5*$,.006,3*j,.1,.01,1.4,M);for(let et of[-1,1])f(et*19,4,j*5,7,9+j%3,4.8,j%2?11978959:14208947),T(j*4,et*22)}f(0,.01,-10,29,.015,.14,I);for(let j=-7;j<=7;j++)f(j*1.2,.01,-12,.58,.01,2.4,M)}}}function dt(N,$="lot",j=1){l=o;for(let et of[...l.children])et.geometry.dispose(),et.material.map&&(et.material.map.dispose(),et.material.dispose()),l.remove(et);Z($,j);for(let et of N){let{kind:L,w:Tt,h:mt,x:Lt,z:Ct,t:Ht}=et,pt=c.length;if(L==="car"&&P(0,0,et.color??15299656),L==="cone"&&S(0,0),!et.unmarked){if(L==="bay"){et.target&&f(0,.002,0,Tt,.01,mt,4822667);for(let E of[-1,1])if(f(E*Tt/2,.016,0,.085,.018,mt,et.target?I:M),f(0,.016,E*mt/2,Tt,.018,.085,et.target?I:M),et.target){let y=c.length;for(let k=-2;k<=2;k++)f((et.side||0)+E*.9,.03,(et.shift||0)+k*.89,.045,.01,.45,M);if(f(et.side||0,.03,(et.shift||0)+E*2.2,1.8,.01,.045,M),et.tilt)for(let k=y;k<c.length;k++)c[k].translate(-et.side,0,0).rotateY(et.tilt).translate(et.side,0,0)}}if(L==="line"&&f(0,.026,0,Tt,.014,mt,M),L==="pillar"||L==="wall")if(q){let E=q>0&&Ct>9&&Lt>0&&Lt<13?1:3.55;if(f(0,E/2,0,Tt,E,mt,10136762),f(0,.58,0,Tt+.03,.24,mt,1276805),mt<1&&(f(0,.61,0,Tt+.05,.17,.1,I),Math.round(Math.atan2(4-Ct,Lt)*48/Math.PI)%6===0)){f(0,1.6,0,Tt+.05,.45,.43,1395804);for(let y of[-1,1])f(0,1.6+y*.07,0,Tt+.075,.11,.16,I)}}else f(0,1.1,0,Tt,2.2,mt,11320524),f(0,.74,0,Tt+.02,.2,mt+.02,16758048),f(0,2.2,0,Tt+.03,.08,mt+.03,4609637);if(L==="round"||L==="post"){let E=L==="post",y=E?.91:2.55;f(0,y/2,0,Tt,y,Tt,E?I:12831697,W);for(let k of[.32,.72])f(0,y*k,0,Tt+.014,.105,Tt+.014,E?_:I,W);f(0,.06,0,Tt+.02,.12,Tt+.02,_,W)}if(L==="bed"){f(0,.26,0,Tt,.52,mt,12299153),f(0,.55,0,Tt*.95,.09,mt*.95,4941118);let E=Math.ceil(mt/.58);for(let y=0;y<E;y++)f(0,.72,(y+.5)*mt/E-mt/2,Tt*.48,.36,mt/E*.6,y%2?5213777:7514443,u)}if(L==="stop"){f(0,.08,0,Tt,.16,mt,_);for(let E of[-1,0,1])f(0,.09,E*mt*.34,Tt+.006,.16,mt*.15,I)}if(L==="curb"){let E=Math.ceil(mt);for(let y=0;y<E;y++)f(0,.12,(y+.5)*mt/E-mt/2,Tt,.24,mt/E,y%2?_:I)}for(let E=pt;E<c.length;E++)c[E].rotateY(Ht),Q&&c[E].rotateX(Math.atan(.1)),c[E].translate(Lt,at(Lt,Ct),Ct)}}if(!q)for(let et of[-1,1])f(14*et,.015,4,.08,.01,24,15053906),f(0,.015,4+et*12,28,.01,.08,15053906);x(),i.shadowMap.needsUpdate=!0}let gt=new bn,wt=new qe(new Float32Array(3600),3),Wt=new qe(new Float32Array(3600),3);gt.setAttribute("position",wt),gt.setAttribute("color",Wt);let Zt=new sn(gt,new Cs({vertexColors:!0,side:Zn}));Zt.frustumCulled=!1,t.add(Zt);let K;function C(N){if(N===K)return;K=N;let $=0;function j(L,Tt){let mt=Kt({x:0,z:0,t:0},L,N);return[mt.x+Tt*Math.cos(mt.t)+1.1*Math.sin(mt.t),.061,mt.z-Tt*Math.sin(mt.t)+1.1*Math.cos(mt.t)]}function et(L,Tt,mt,Lt,Ct){let Ht=new oe(Ct),pt=j(L,mt),E=j(L,Lt),y=j(Tt,mt),k=j(Tt,Lt);for(let it of[pt,E,y,E,k,y])wt.setXYZ($,...it),Wt.setXYZ($++,Ht.r,Ht.g,Ht.b)}for(let L=0;L<80;L++){let Tt=L*.05,mt=L<10?16728381:L<30?16766250:1310616;for(let Lt of[-1,1])et(Tt,Tt+.05,.9*Lt-.045,.9*Lt+.045,mt);[9,29,59].includes(L)&&et(Tt,Tt+.065,-.9,.9,mt)}wt.needsUpdate=Wt.needsUpdate=!0,gt.setDrawRange(0,$)}let U=document.getElementById("rear").getContext("2d");function z({x:N,z:$,t:j},et,L,Tt=!0,mt=[.27,.27],Lt=[0,0],Ct=0,Ht=!1,pt=null){let E=at(N,$),y=Math.atan(at(N-Math.sin(j),$-Math.cos(j))-E);C(et),Zt.position.set(N,E,$),Zt.rotation.set(y,j,0,"YXZ"),Zt.visible=Tt;let k=n.clientWidth,it=n.clientHeight,st=Math.min(devicePixelRatio,1.6);(n.width!==Math.floor(k*st)||n.height!==Math.floor(it*st))&&i.setSize(k*st,it*st,!1),a.position.set(N,E,$),a.rotation.set(y,j,0,"YXZ");function tt(rt,Gt,ot,Et,Dt,Ut,At,re=0){e.position.set(N+rt*Math.cos(j)+Gt*Math.sin(j),1.41+E-Gt*Math.tan(y),$+Gt*Math.cos(j)-rt*Math.sin(j)),e.rotation.set(-Et+y*Math.cos(ot),j+ot,0,"YXZ"),e.fov=Dt,e.view?.enabled||(e.aspect=Ut/At),e.updateProjectionMatrix(),i.setViewport(0,re,Ut,At),i.render(t,e)}if(b.visible=!1,D.visible=!1,H.visible=!1,a.visible=!0,lt.forEach((rt,Gt)=>{let ot=rt.canvas,Et=Gt?1:-1,Dt=Math.floor(ot.clientWidth*st),Ut=Math.floor(ot.clientHeight*st);(ot.width!==Dt||ot.height!==Ut)&&(ot.width=Dt,ot.height=Ut);let At=56,re=Math.atan(Dt/Ut*Math.tan(At*Math.PI/360));if(tt(Et*1.12,-2.75,Math.PI+Et*(re-.205+Lt[Gt]),mt[Gt],At,Dt,Ut),rt.drawImage(n,0,n.height-Ut,Dt,Ut,0,0,Dt,Ut),pt?.side===Et){let Jt=[pt.from,pt.to].map(le=>new V(le.x,.04,le.z).project(e));if(Jt.every(le=>Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(le.z))<=1)){let[[le,F],[_t,J]]=Jt.map(xt=>[(xt.x+1)*Dt/2,(1-xt.y)*Ut/2]),nt=Math.max(2,Ut*.018);if(rt.save(),rt.lineCap="round",pt.lineEnd){let xt=new V(pt.lineEnd.x,.04,pt.lineEnd.z).project(e);rt.save(),rt.strokeStyle="#ffb135",rt.lineWidth=nt*.6,rt.setLineDash([nt,nt]),rt.beginPath(),rt.moveTo(_t,J),rt.lineTo((xt.x+1)*Dt/2,(1-xt.y)*Ut/2),rt.stroke(),rt.restore()}rt.strokeStyle="#102333",rt.lineWidth=nt*2,rt.beginPath(),rt.moveTo(le,F),rt.lineTo(_t,J),rt.stroke(),rt.strokeStyle="#fff",rt.lineWidth=nt*.75,rt.stroke();for(let[xt,bt,$t]of[[le,F,"#72f3cf"],[_t,J,"#ffb135"]])rt.beginPath(),rt.arc(xt,bt,nt,0,Math.PI*2),rt.fillStyle=$t,rt.fill(),rt.strokeStyle="#102333",rt.lineWidth=nt*.4,rt.stroke();rt.restore()}}}),a.visible=!1,L){let rt=U.canvas,Gt=rt.width=Math.floor(rt.clientWidth*st),ot=rt.height=Math.floor(rt.clientHeight*st);tt(0,.88,Math.PI,.77,92,Gt,ot),U.drawImage(n,0,n.height-ot,Gt,ot,0,0,Gt,ot)}Zt.visible=!1,H.position.copy(a.position),H.rotation.copy(a.rotation),H.visible=!Ht&&Math.abs(Ct)>.01;let Pt=innerWidth<=innerHeight;if(Ht){b.position.copy(a.position),b.rotation.copy(a.rotation),b.visible=!0;let rt=j+Ct,Gt=N-1.3*Math.sin(j),ot=$-1.3*Math.cos(j);e.position.set(Gt+4*Math.sin(rt),E+7.5,ot+4*Math.cos(rt)),e.lookAt(Gt,E+.65,ot),e.fov=L?82:Pt?72:61,e.setViewOffset(n.width,n.height*(L?1.03:Pt?.84:.78),0,0,n.width,n.height),G.constant=E+2.7,i.clippingPlanes=[G],i.setViewport(0,0,n.width,n.height),i.render(t,e),i.clippingPlanes=[],e.clearViewOffset();return}D.position.copy(a.position),D.rotation.copy(a.rotation),D.visible=!0;let Mt=Math.round(n.height*(Pt?.59:.72));e.setViewOffset(n.width,Mt,0,0,n.width,n.height),tt(Hi.x,Hi.z,Ct+(q&&$<9?.19:0),Pt?.11:.18,Pt?78:56,n.width,n.height),e.clearViewOffset()}let ct=new sn(new ba(130,32,24),new On({side:rn,vertexShader:"varying float h;void main(){h=position.y/130.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.95,1.),vec3(.22,.63,.97),smoothstep(.0,.50,h)),1.);}"}));t.add(ct);let lt=["ml","mr"].map(N=>document.getElementById(N).getContext("2d"));return{layout:dt,render:z}}var ed=je(()=>{Mo();Vi();hh();Qf()});var av=zd(()=>{Lr();Mo();nu();Dr();tl();nl();Or();_u();bu();Eu();si();Vi();ed();var dh,Bs=!1;function Ch(){ka(),Bs=!0,document.body.classList.add("flat"),Fe&&po(!1),Tr&&za(!1),mo(!0,!1);for(let n of["blindMode","blindHome","overview"])A(n).disabled=!0;A("homeNotice").textContent="\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u80FD\u542F\u52A8 3D\uFF0C\u4ECD\u53EF\u7528\u4FEF\u89C6\u56FE\u770B\u793A\u8303\u548C\u7EC3\u4E60\u3002",ee=!0}function od(...n){if(!Bs)try{dh??=td(A("world")),dh.layout(...n)}catch(t){console.warn("3D unavailable",t),Ch()}}function Y_(...n){if(!Bs)try{dh.render(...n)}catch(t){console.warn("3D unavailable",t),Ch()}}var A=n=>document.getElementById(n),ze=Math.PI,{sin:Li,cos:Us,abs:zt}=Math,vt=null,ti="lot",qt=null,be=null,is=null,ce=!1,ie=1,Ce=!0,ut,It,we,Ls,nd,id,jt,ks=[],ee=!0,Rt,Ue,on,wr=0,ph,Tr=!1,Pi=new Map,Na=[["\u7A7A\u573A\u5012\u5E93","\u5355\u4FA7\u6709\u8F66","\u4E24\u4FA7\u5939\u8F66","\u9760\u5899\u8F66\u5E93"],["\u7A7A\u4F4D\u9760\u8FB9","\u4EC5\u6709\u524D\u8F66","\u4EC5\u6709\u540E\u8F66","\u524D\u540E\u5939\u8F66","\u82B1\u575B\u7A84\u8DEF"]],Ns=!1,se=null,ui="full",Er=!0,ad=!1,ld=[.27,.27],cd=[0,0],pn=null,Je=null,jn=null,Ne=[],os=[],Me=null,Be=[],Fs=0,Oa=[],Pe=0,mh=[],Mr=[];function hd(n){ti=n?"street":"lot",qt=be=null,se=null,Me=null,ce=n,Pe=ce?3:2,A("scenario").replaceChildren(...Na[+ce].map((t,e)=>new Option(t,e,e===Pe,e===Pe))),Tn()}A("scenario").onchange=n=>{qt=be=null,Me=null,Pe=Number(n.target.value),Tn()};function lo(n){let t={...ho(),kind:n};return Be.push(t),Ns=!1,t}function co(n,t=!1){!t&&we===n||(we=n,za(n===1&&!Fe&&!Bs))}function Rh(n){if(we===n)return;wn&&an();let t=lo("\u6362\u6321");t.to=n,co(n)}function Ye(){[...Pi.values()].includes("go")&&lo(jt?"\u5239\u505C":"\u505C\u8F66"),is=null,Pi.clear(),Bn=null,Ie=null,document.querySelectorAll(".held").forEach(n=>n.classList.remove("held"))}var Qr=null,zn=!1;function Tn(){zn=!1;let n=Nn.includes(qt);if(n&&!Fe?(Qr??=ui,Ar("none")):!n&&Qr!==null&&(Fe?to.level=Qr:Ar(Qr),Qr=null),ka(),be&&delete be.resume,Ye(),jt="",It=0,co(An.includes(qt)?1:be?.path[0].dir??1,!0),ks=[],xe=0,A("learn").classList.toggle("active",!!se),A("edit").classList.toggle("active",!!Me&&!se&&!be),A("driveTitle").textContent=qt!==null?us(fs[qt][1],qt,ie):se?"\u70ED\u8EAB\u8BAD\u7EC3":Me?"\u81EA\u7531\u7EC3\u4E60\u573A":ce?"\u4FA7\u65B9\u505C\u8F66":"\u5012\u8F66\u5165\u5E93",A("sessionTitle").hidden=!0,A("edit").hidden=qt!==null||!!se,qt===51&&(It=be.initialTurn),se&&(It=se.start),A("edit").disabled=[13,16].includes(qt),A("fullL").textContent=[13,16].includes(qt)?"\u5F2F\u9053\u5DE6\u6253":"\u5DE6\u6253\u6B7B",A("scenario").hidden=!!Me||qt!==null,A("side").hidden=!!Me,Me){A("bay").classList.remove("active"),A("parallel").classList.remove("active"),Ne=structuredClone(Me),ut=gi(Ne.find(i=>i.kind==="ego")),A("mapbox").querySelector("small").textContent=be?"\u76EE\u6807\u4F4D\u7F6E":"\u81EA\u5B9A\u4E49\u573A\u5730",ud();return}let t=40*ze/180,e=(3.25-8*(1-Us(t)))/Li(t);ut={x:ce?0:5.75*ie,z:ce?6.6-8*Li(t)-e*Us(t)-1.75:.55,t:ce?0:-ie*ze/2},mh=[],Ls=[],Mr=[0],ce?((Pe&1||Pe===4)&&Ls.push([3.25*ie,-1.05,15396078]),(Pe&2||Pe===4)&&Ls.push([3.25*ie,11.6,15032897])):(Ls.push([9.3*ie,5.1,2513038],[-9.3*ie,4.7,15839028]),(Pe===1||Pe===2)&&Ls.push([-3.1*ie,4.7,15264234]),Pe===2&&Ls.push([3.1*ie,4.9,13129528]),Pe===3&&(mh=[[0,7.4,4,.22],[-1.86,5.25,.22,4.1],[1.86,5.25,.22,4.1]]),Pe<2&&Mr.push(3.1*ie),Pe===0&&Mr.push(-3.1*ie)),A("mapbox").querySelector("small").textContent=ce?"\u70B9\u9009\u505C\u8F66\u4F4D\u7F6E":Mr.length>1?"\u70B9\u7A7A\u4F4D\u9009\u76EE\u6807":"\u76EE\u6807\u8F66\u4F4D",gh(ce?3.25*ie:0,ce?5.5:4.55),A("bay").classList.toggle("active",!ce),A("parallel").classList.toggle("active",ce),A("guide").classList.toggle("on",Ce),A("side").innerText=(ie>0?"\u53F3":"\u5DE6")+"\u4FA7\u8F66\u4F4D \u21C4",ee=!0}function gh(n,t){Rt={x:n,z:t,par:ce},nd=ce?[3.25*ie,5.5,2.8,7]:[n,4.55,3.1,5.1],id=ce||Pe===3?[]:[[-4.88,3.1],[-4.88,7.2],[4.88,3.1],[4.88,7.2]],Ne=Xh(ut,ce,ie,Ls,id,mh,Mr,nd,Rt),ce&&Pe===4&&Ne.push(ht("bed",-ie*2.65,3,0,1.1,17)),ud()}function ho(){return{pose:{...ut},turn:It,gear:we,time:Fs,stopped:jt}}function ud(){Va.reset(),Ne=cs(Ne),os=Ne.filter(ii),Rt=Vs(Ne),pn=Nr(Ne,qt),Ns=!1,Fs=0,Be=[ho()],Oa=[],ks=[],Os="",od(Ne,ti,ie),ee=!0,Ue=null,on=null,wr=0,an()}function xh(n,t){return Kt(n,t,It)}function Ds(n){return!Me&&ce&&ie*(n.x-1.1*Li(n.t))+.9*zt(Us(n.t))+2.2*zt(Li(n.t))>4.72?"\u78B0\u5230\u573A\u5730\u8FB9\u754C":ki(de(n),os)}function fd(){return gn(ut,Rt)&&zt(It)<.03}function Ba(n=Be.at(-1).pose,t){if(be){let o=lu(n,Be[0].pose,be.resume||be.path,Rt,Ds);if(o)return o;if([13,16].includes(qt))return null}let e=40*ze/180,i=(3.25-8*(1-Us(e)))/Li(e),s=ce?6.6-8*Li(e)-i*Us(e)-n.z:(n.x-Rt.x)*ie-4;if((ce?zt(n.x)<.06&&zt(n.t)<.015:zt(n.z-.55)<.06&&zt(n.t+ie*ze/2)<.015)&&zt(Rt.t)<.001&&(!Me||se?.kind>=4)){let o=[[0,s],...ce?[[1.5*ie,4*e],[0,i],[-1.5*ie,4*e],[0,Rt.z-5.5]]:[[1.5*ie,2*ze],[0,Rt.z+1.1-4.55]]],a=n,l=!0;for(let[c,h]of o)for(let u=0;u<55;u++)a=Kt(a,h/55,c),Ds(a)&&(l=!1);if(l&&gn(a,Rt))return o.filter(([,c])=>zt(c)>.03).map(([c,h])=>({wheel:c,len:zt(h),dir:Math.sign(h)}))}return Jh(n,Rt,Ds,t)}function Z_(){on={...ut},wr=0,Ue=gn(ut,Rt)?[]:Ba(ut)}function J_(n){wr+=n;let t=Ue?.[0];!t||!on||(on=Kt(on,n*t.dir,t.wheel),t.len-=n,t.len<=.025&&(Ue.shift(),Ue.length||(on=null)))}var Sn=n=>n>0?"\u53F3":"\u5DE6";function Ih(n){jt||(n!==It&&!is&&(is=lo("\u8F6C\u5411")),It=Math.min(1.5,Math.max(-1.5,n)),zt(It)<1e-8&&(It=0),is&&(is.to=It),ee=!0)}var xe=0,Bn=null,Ie=null,_h=0,Os="";function $_(n){let t=[...Pi.values()],e=Number(t.includes("r"))-Number(t.includes("l"));if(e&&!Ie&&(_h+=n)>.32&&(_h-=.14,Bn=Math.max(-1.5,Math.min(1.5,(Bn??It)+e*.25))),Bn!==null){let s=Bn-It;Ih(zt(s)<=n*2.5?Bn:It+Math.sign(s)*n*2.5),(It===Bn||jt)&&(Bn=null)}if(t.includes("go")&&!jt){xe=Math.min(ad?.5:1.12,xe+n*2);let s=xe*n,r=xh(ut,we*s),o=Ds(r);o?(jt=o,Ye(),xe=0):(ut=r,J_(s)),ee=!0}else xe&&(xe=0,ee=!0)}function K_(){if(se?.task&&!jt){let a=se.target-It;return zt(a)<.035?["\u65B9\u5411\u6B63\u786E",It?"\u7EE7\u7EED\u5012\u8F66\uFF0C\u8F66\u5C3E\u4F1A\u5411"+Sn(It)+"\u504F\u3002":"\u8F66\u8F6E\u5DF2\u56DE\u6B63\u3002"]:[se.task,Ce?Ze(It,se.target)+"\u3002\u770B\u76D8\u5FC3\u786E\u8BA4\u65B9\u5411\u3002":"\u81EA\u5DF1\u5224\u65AD\u65B9\u5411\u548C\u5708\u6570\u3002"]}if(!Ce&&!zn&&!jt){if(ui==="risk")for(let a=1;a<=10;a++){let l=Ds(xh(ut,we*a*.08));if(l)return["\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+l]}return[hn(It),"\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\uFF0C\u5B8C\u6210\u540E\u70B9\u300C\u590D\u76D8\u300D\u3002"]}if(!Rt)return[jt||"\u81EA\u7531\u9A7E\u9A76",It?(we===1?"\u5012\u8F66\uFF0C\u8F66\u5C3E\u5411":"\u524D\u8FDB\uFF0C\u8F66\u5934\u5411")+Sn(It)+"\u504F\u3002"+Ze(It,0)+"\u3002":"\u53EF\u76F4\u63A5\u5F00\u8F66\uFF0C\u6216\u5728\u573A\u5730\u7F16\u8F91\u5668\u91CC\u6307\u5B9A\u76EE\u6807\u3002"];let n=tn(ut,Rt),t="\u6A2A\u5DEE "+Math.round(zt(n.x)*100)+" cm \xB7 \u7EB5\u5DEE "+Math.round(zt(n.z)*100)+" cm \xB7 \u5939\u89D2 "+Math.round(zt(n.t)*180/ze)+"\xB0";if(jt)return[jt,""];if(gn(ut,Rt))return xe?["\u677E\u5F00\uFF0C\u76EE\u6807\u5DF2\u5230",t]:[fd()?"\u505C\u8F66\u6210\u529F":"\u8F66\u5DF2\u5230\u4F4D\uFF0C\u8BF7\u56DE\u6B63",t];(!on||!Ue?.length&&wr>.02&&Ue!==null||wr>.25&&(!Ue||Math.hypot(on.x-ut.x,on.z-ut.z)>.12||zt(on.t-ut.t)>.055))&&Z_();let e=Ue?.[0];for(let a=1;a<=10;a++){let l=Ds(xh(ut,we*a*.08));if(l&&(xe||e?.dir===we&&zt(It-e.wheel)<.05))return["\u5148\u505C\uFF0C\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+l+"\u3002\u5148\u677E\u5F00\u518D\u8C03\u6574\u3002"]}if(!e)return["\u6682\u672A\u627E\u5230\u53EF\u884C\u8DEF\u7EBF","\u6362\u6321\u8C03\u6574\u6216\u70B9\u64A4\u56DE\u3002"+t];let i=e.wheel-It,s=e.dir>0?"\u5012\u8F66":"\u524D\u8FDB",r=e.len.toFixed(1);if(An.includes(qt)&&e.dir!==we){let a=zt(i)>.035?Ze(It,e.wheel):"\u4FDD\u6301\u65B9\u5411";return[xe?"\u5148\u677E\u5F00\uFF0C\u505C\u7A33":"\u6302"+(e.dir<0?"\u524D\u8FDB\u6321 D":"\u5012\u6321 R"),"\u505C\u7A33\u6362\u6321\uFF0C"+a+"\uFF0C"+s+"\u7EA6 "+r+" \u7C73\u3002"]}if(An.includes(qt)&&!e.wheel&&e.dir<0&&Ue[1]?.dir===1)return[zt(i)>.035?"\u505C\u7A33\uFF0C\u65B9\u5411\u56DE\u6B63":"\u76F4\u884C\u7EA6 "+r+" \u7C73","\u5F80\u524D\u62C9\uFF0C\u505C\u7A33\u540E\u6302\u5012\u6321\uFF0C\u518D"+Ze(0,Ue[1].wheel)+"\u3002"];if(An.includes(qt)&&e.dir*e.wheel*n.t<0&&Ue[1]?.wheel===0&&Ue[1].dir===1&&we===e.dir)return[zt(i)>.035?(xe?"\u5148\u505C\uFF0C":"")+Ze(It,e.wheel):e.len<.36?"\u51C6\u5907\u677E\u5F00":"\u4FDD\u6301\u65B9\u5411\uFF0C"+s,s+"\u7EA6 "+r+" \u7C73\uFF0C\u5E73\u884C\u5C31\u505C\uFF0C\u56DE\u6B63"+(e.dir<0?"\u6362\u5012\u6321":"")+"\u3002"];if(zt(i)>.035)return[(xe?"\u5148\u505C\uFF0C":"")+Ze(It,e.wheel),(It&&e.wheel?"\u76EE\u6807\u4E3A"+hn(e.wheel)+"\u3002":"")+"\u7136\u540E"+s+"\u7EA6 "+r+" \u7C73\u3002"+(e.wheel&&e.dir>0?"\u770B"+Sn(e.wheel)+"\u955C\uFF0C\u7559\u610F\u8F66\u5C3E\u3002":"\u6CE8\u610F\u4E24\u4FA7\u95F4\u8DDD\u3002")];let o=Ue[1];return xe&&e.dir!==we?["\u5148\u677E\u5F00\uFF0C\u518D\u6362\u6321",s+"\u7EA6 "+r+" \u7C73\uFF0C\u6CE8\u610F\u89C2\u5BDF\u4E24\u4FA7\u3002"]:xe&&e.len<.36&&o?["\u51C6\u5907\u677E\u5F00 \xB7 "+r+" \u7C73",o.dir!==we?"\u505C\u8F66\u540E\u6362\u6321\u8C03\u6574\u3002":"\u505C\u8F66\u540E"+Ze(e.wheel,o.wheel)+"\u3002"]:[(e.dir!==we?"\u6362\u6321":"")+s+"\u7EA6 "+r+" \u7C73",o?"\u5230\u70B9\u677E\u5F00\uFF0C\u518D"+(e.dir!==o.dir?"\u6362\u6321\uFF0C":"")+Ze(e.wheel,o.wheel)+"\u3002":"\u63A5\u8FD1\u76EE\u6807\u65F6\u677E\u5F00\uFF0C\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\u3002"]}function dd(n){let[t,e]=ln(de(n),Rt.box);return"\u5DE6\u4FA7\u90BB\u8F66 "+Math.round((t+.17)*100)+" \u5398\u7C73 \xB7 \u53F3\u5899 "+Math.round((e+.06)*100)+" \u5398\u7C73"}function vh(){return qt!==51||Fe||jt||!(zn||Ce)?null:ou(ut,Rt.box,ie)}function j_(){let[n,t]=vt?[vt.frame.title,vt.frame.tip]:K_();if((vt||Ce)&&[6,12].includes(qt)&&!jt&&(t="\u4E0E\u8F66\u4F4D\u65B9\u5411\u76F8\u5DEE "+Math.round(zt(tn(ut,Rt).t)*180/ze)+"\xB0\u3002"+t),(vt||Ce)&&!Fe&&!jt&&(_i.includes(qt)||cn.includes(qt)||[5,14,23,24,25,33,34,35,36,37,38].includes(qt))){let s=Wi(ut,os)[0];s&&s.gap<1&&(t+=s.direction+Qe[s.kind]+"\u7EA6 "+Math.round(s.gap*100)+" \u5398\u7C73\u3002")}if((vt||Ce)&&qt===31&&(t+=" \u8DDD\u8DEF\u6CBF "+Math.round(Wi(ut,os.filter(s=>s.kind==="curb"))[0].gap*100)+" \u5398\u7C73\u3002"),(Ce||vt)&&[17,18,19,32].includes(qt)&&!jt){let s=de(ut),r=qt===32?-1:1,o=a=>Math.round((1.55-r*ge(s,r*.9,a).x)*100);t=Sn(r)+"\u8FB9\u7EBF \xB7 \u8F66\u5934 "+o(-2.2)+" / \u8F66\u5C3E "+o(2.2)+" \u5398\u7C73\u3002"+t}if([13,16].includes(qt)&&Ce&&!jt&&Ue?.[0]?.wheel&&(t="\u70B9\u300C\u5F2F\u9053\u5DE6\u6253\u300D\u53EF\u8BBE\u53C2\u8003\u89D2\u5EA6\u3002"+t),ce&&Pe===4&&(!Me||qt===0)&&Ce&&!jt){let s=2.1+ie*ut.x-1.1*ie*Li(ut.t)-.9*zt(Us(ut.t))-2.2*zt(Li(ut.t));s<.68&&(t=Sn(-ie)+"\u524D\u89D2\u9760\u8FD1\u82B1\u575B\uFF0C\u6A2A\u5411\u4F59\u91CF\u7EA6 "+Math.round(s*100)+" \u5398\u7C73\u3002"+t)}if(Rt?.box?.minSides&&(Ce||vt)&&!Fe&&!jt&&zt(tn(ut,Rt).z)<1.4&&(t=dd(ut)),pn&&(Ce||vt)&&!Fe&&!jt){let s=Hs(pn,ut);vt?t=[pn.setup+"\u3002"+pn.look+"\u65F6\u505C\u3002",pn.action+"\u3002"+pn.until+"\u3002","\u770B\u4E24\u8FB9\u5899\uFF0C\u4FDD\u6301\u5E73\u884C\u76F4\u884C\u3002"][vt.frame.index]||t:s.startsWith("\u518D\u76F4\u884C")?t=pn.look+"\u65F6\uFF0C\u505C\u7A33\u540E"+pn.hand+"\u6253\u6B7B\u3002":s.startsWith("\u5230\u6253")?t=zt(It-1.5*pn.sign)<.025?"\u4FDD\u6301\u6253\u6B7B\uFF0C\u8F66\u8EAB\u5E73\u884C\u51FA\u53E3\u65F6\u505C\u4E0B\u56DE\u6B63\u3002":s:s.startsWith("\u8FD8\u5DEE")&&(t=s+"\u3002\u5E73\u884C\u65F6\u505C\u4E0B\u56DE\u6B63\u3002")}if(An.includes(qt)&&(Ce||zn||vt)&&!Fe&&!jt){let s=vh(),r=au(ut,Rt.box);if(s){let o=s.kind==="mouth"?"\u540E\u8F6E\u9760\u8FD1\u5E93\u53E3\u6A2A\u7EBF":s.kind==="wheel"?"\u540E\u8F6E"+(s.gap<0?"\u8D8A\u7EBF":s.gap<.15?"\u8D34\u7EBF":"\u5DF2\u79BB\u7EBF"):s.gap<.25?"\u5E93\u89D2\u5F00\u53E3\u7A84":s.gap>.55?"\u5E93\u89D2\u5F00\u53E3\u5BBD":"\u770B\u5E93\u89D2";t=Sn(ie)+"\u955C \xB7 "+o+"\u3002"+t}else if(r.every(o=>o.corner.z>=Rt.box.z-Rt.box.h/2)){let o=r[0].cm<r[1].cm?r[0]:r[1],a=Sn(o.side)+"\u540E\u89D2"+(o.cm<0?"\u8D8A\u7EBF":"\u8DDD\u7EBF")+zt(o.cm)+"\u5398\u7C73";t=(zt(r[0].cm-r[1].cm)<3?"\u4E24\u540E\u89D2\u95F4\u8DDD\u63A5\u8FD1":a)+"\u3002"+t}}if(Rt?.doorBlocks&&!Fe&&!jt){let s=de(ut),r=zi(s,Rt.box),o=xi(s,Rt.doorBlocks);!Ce&&!zn?(n=r?o?"\u5DE6\u524D\u95E8\u53EF\u6253\u5F00":"\u5DE6\u524D\u95E8\u88AB\u6321":"\u659C\u505C\u5F00\u95E8",t=r&&zt(It)>.03?"\u65B9\u5411\u76D8\u56DE\u6B63":""):!o&&r?t="\u5DE6\u524D\u95E8\u4F1A\u78B0\u5899\u3002"+t:!r&&Ue?.length&&(t="\u8F66\u5C3E\u9760\u5DE6\uFF0C\u8F66\u5934\u7ED9\u5DE6\u95E8\u8BA9\u4F4D\u3002"+t)}A("step").textContent=vt?"\u6559\u7EC3\u793A\u8303":jt?"\u5DF2\u5239\u505C":se?"\u4E13\u9879\u7EC3\u4E60":Ce||zn?"\u5B9E\u65F6\u63D0\u793A":ui==="risk"?"\u98CE\u9669\u63D0\u9192":"\u72EC\u7ACB\u7EC3\u4E60";let e=Nn.includes(qt)&&!vt;if(A("shuffle").hidden=!e||zn,e&&!Fe&&!Ce){let s=zn?"\u6536\u8D77\u63D0\u793A ":"\u600E\u4E48\u8C03\uFF1F ";A("guide").firstChild.textContent!==s&&(A("guide").firstChild.textContent=s),!zn&&!jt&&ui==="none"&&!Rt?.doorBlocks&&(n=t="")}if(A("action").classList.toggle("crossTurn",/向[左右]打 [23](?:\.\d+)? 圈/.test(n)),A("action").textContent=n,A("hint").textContent=t,se?.task&&n==="\u65B9\u5411\u6B63\u786E"){let s=document.createElement("button");s.id="nextDrill",s.textContent="\u4E0B\u4E00\u9898",s.onclick=()=>Id(se.kind),A("hint").append(s)}if(jt){let s=document.createElement("button");s.textContent=jt==="\u505C\u8F66\u6210\u529F"?"\u518D\u7EC3\u4E00\u6B21":"\u9000\u56DE\u4E0A\u4E00\u6B65",s.onclick=jt==="\u505C\u8F66\u6210\u529F"?Tn:pd,A("hint").replaceChildren(s)}for(let s of["l","r"])A(s).querySelector("small").textContent="0.25\u5708";wn&&!A("settings").open&&Cr(),vt||nv(n,t);let i=Qh(It);A("steer").style.setProperty("--rim",i),A("turnArc").setAttribute("stroke-dasharray",jh(It)+" 100"),A("turnArc").setAttribute("transform","rotate(-90) scale(1 "+(It<0?-1:1)+")"),A("num").setAttribute("aria-label",hn(It)),A("num").classList.toggle("longTurn",ri(It).length>5),A("wheel").style.transform="rotate("+It*360+"deg)",A("num").innerHTML=It&&!_o(It)?Sn(It)+"\u6253<span>"+ri(It)+"</span>":hn(It),A("speed").innerHTML=(xe*3.6).toFixed(1)+" <span>km/h</span>",A("reverse").classList.toggle("active",we===1),A("forward").classList.toggle("active",we===-1),A("go").innerHTML=vt?xe?"\u793A\u8303\u884C\u9A76\u4E2D":"\u5DF2\u505C\u8F66":we===1?"\u6309\u4F4F\u5012\u8F66 <kbd>\u2193</kbd>":"\u6309\u4F4F\u524D\u8FDB <kbd>\u2191</kbd>"}function pd(){Ye();let n=ks.pop();if(!n)return Tn();Be.length=n[3],Fs=Be.at(-1).time,Ue=null,xe=0,[ut,It]=n,co(n[2]),jt="",Ye(),ee=!0,on=null,an()}var yh="actual",io=!1;A("extent").onclick=()=>{io=!io,ee=!0};A("meters").oninput=()=>{ee=!0};function md(n){yh=n;for(let t of A("trial").children)t.classList.toggle("active",t.dataset.wheel===n),t.setAttribute("aria-pressed",String(t.dataset.wheel===n));ee=!0}for(let n of A("trial").children)n.onclick=()=>md(n.dataset.wheel);function Q_(n,t){let e=yh==="actual"?It:Number(yh),i=Number(A("meters").value),s=uu(ut,we,e,i,Ds);A("traceLabels").hidden=!e;let r=de(s.pose),o=s.hit?"#ff736c":"#9fe9ff";n.save(),n.translate(r.x,r.z),n.rotate(-r.t),n.fillStyle=o+"40",n.fillRect(-.9,-2.2,1.8,4.4),n.strokeStyle=o,n.lineWidth=Math.max(.06,3/t),n.strokeRect(-.9,-2.2,1.8,4.4),n.fillStyle=o,n.fillRect(-.55,-2.15,1.1,.22),n.restore();let a=A("forecast");return a.style.color=o,a.textContent=(we===1?"\u5012\u8F66":"\u524D\u8FDB")+" "+i.toFixed(1)+" \u7C73 \xB7 "+(s.hit?"\u7EA6 "+s.len.toFixed(2)+" \u7C73"+s.hit:"\u9884\u8BA1\u8F6C\u8FC7 "+Math.round(zt(s.pose.t-ut.t)*180/ze)+"\xB0"),s}function tv(){if(A("map").hidden)return;let n=Rt||ut,t=A("mapbox").classList.contains("large"),e=t&&Er&&!vt&&!jt;A("pathPreview").hidden=A("extent").hidden=!e,A("extent").textContent=io?"\u770B\u8FD1\u5904":"\u770B\u5168\u573A";let i=A("map"),s=i.getContext("2d"),r=i.width=i.clientWidth*2,o=i.height=i.clientHeight*2,a=e&&!io,l=!a&&(t||[13,16].includes(qt)),c=a?ut.x:l?0:(ut.x+n.x)/2,h=a?ut.z:l?4:ce&&!Me?5.2:(ut.z+n.z)/2,u=n.doorBlocks&&!t?Math.min(r/9,o/(8+zt(ut.z-n.z))):a?Math.min(r,o)/20:l?Math.min(r/30,o/26):Math.min(r/Math.max(16,zt(ut.x-n.x)+9),o/Math.max(ce&&!Me?Math.max(19,2*zt(ut.z-h)+7):13,zt(ut.z-n.z)+8));ph={X:c,Z:h,scale:u,w:r,h:o},s.translate(r/2,o/2),s.scale(u,u),s.translate(-c,-h),s.lineWidth=.08,s.strokeStyle="#b6974d",s.strokeRect(-14,-8,28,24);for(let g of Ne)g.kind!=="ego"&&!g.unmarked&&Un(s,g,u);if(vt){let g=vt.segments[vt.frame.index];el(s,g.pose,g,u)}if(Un(s,de(ut),u),Rt?.doorBlocks&&Ya(s,de(ut),Rt.doorBlocks),pn&&(vt||Ce)&&!Fe&&Ka(s,pn,ut,u),!Er||vt)return;let d=ge(de(ut),0,-1.6);for(let g of[-1,1])s.save(),s.translate(d.x+g*.87*Us(ut.t),d.z-g*.87*Li(ut.t)),s.rotate(-ut.t+It/1.5*Math.atan(2.7/4)),s.fillStyle="#ffdb60",s.fillRect(-.12,-.36,.24,.72),s.restore();let f=e?Q_(s,u):{wheel:It,len:6.3,dir:we};el(s,ut,f,u),s.beginPath();for(let g=0;g<=60;g++){let x=Kt(ut,f.len*g/60*we,f.wheel);s.lineTo(x.x,x.z)}s.strokeStyle="#ffdc66",s.setLineDash([.33,.2]),s.lineWidth=.13,s.stroke()}function gd(n,t,e){if(!jt){if(wn&&an(),e&&Rh(e),["fullL","center","fullR","l","r"].includes(t)){_h=0;let i=t==="l"?-1:1,s={fullL:[13,16].includes(qt)?be.path[1].wheel:-1.5,center:0,fullR:1.5}[t];if(s===void 0&&(s=Math.max(-1.5,Math.min(1.5,(Bn??It)+i*.25))),Ie)return;is=null,Bn=s}t==="go"&&(Ns=!1),t==="go"&&![...Pi.values()].includes("go")&&(ks.push([{...ut},It,we,Be.length]),lo("\u8D77\u6B65")),Pi.set(n,t),A(t).classList.add("held"),ee=!0}}function xd(n){ee=!0;let t=Pi.get(n);Pi.delete(n),t==="go"&&![...Pi.values()].includes("go")&&lo("\u505C\u8F66"),t&&A(t).classList.remove("held")}for(let n of["l","r","center","fullL","fullR","go"]){let t=A(n);t.onpointerdown=e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),gd(e.pointerId,n)},t.onlostpointercapture=e=>xd(e.pointerId)}var eo=A("grip");eo.onpointerdown=n=>{if(jt||Ie||n.button!==0)return;n.preventDefault(),wn&&an(),eo.setPointerCapture(n.pointerId);let t=eo.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=n.clientX-e,r=n.clientY-i;is=null,Bn=null,ee=!0,Ie={id:n.pointerId,cx:e,cy:i,size:t.width,x:s,y:r,slide:Math.hypot(s,r)<t.width*.215}};function sd(n){let t=n.clientX-Ie.cx,e=n.clientY-Ie.cy,i=0;Ie.slide?i=2*(t-Ie.x)/Ie.size:Math.min(Math.hypot(t,e),Math.hypot(Ie.x,Ie.y))>Ie.size*.11&&(i=Math.atan2(Ie.x*e-Ie.y*t,Ie.x*t+Ie.y*e)/(2*ze)),Ie.x=t,Ie.y=e,Ih(It+i)}eo.onpointermove=n=>{if(Ie?.id!==n.pointerId)return;let t=n.getCoalescedEvents?.();if(t?.length)for(let e of t)sd(e);else sd(n)};eo.onlostpointercapture=n=>{Ie?.id===n.pointerId&&(Ie=null,ee=!0,Ih(zt(It)<.005?0:It))};A("map").onclick=n=>{if(vt||jt||xe||!ph)return;let{X:t,Z:e,w:i,h:s,scale:r}=ph,o=A("map").getBoundingClientRect(),a=t+((n.clientX-o.left)/o.width-.5)*i/r,l=e+((n.clientY-o.top)/o.height-.5)*s/r;if(Me){if(be)return;let c=Ne.find(u=>{let d=Ve({x:a,z:l},u);return u.kind==="bay"&&zt(d.x)<u.w/2&&zt(d.z)<u.h/2});if(!c)return;let h=ge(c,c.side||0,c.shift||0);if(os.some(u=>mi(u,{...h,w:1.8,h:4.4,t:c.t})))return;for(let u of Ne)u.kind==="bay"&&(u.target=u===c);for(let u of Me)u.kind==="bay"&&(u.target=u.x===c.x&&u.z===c.z);Va.reset(),Rt=Vs(Ne),Ue=null,on=null,od(Ne,ti,ie),an(),Os="",ee=!0;return}if(ce&&zt(a-3.25*ie)<1.6&&l>=2&&l<=9)gh(3.25*ie,Math.max(4.55,Math.min(6.45,l)));else if(!ce&&l>=2&&l<=7.1){let c=Mr.find(h=>zt(h-a)<=1.55);c!==void 0&&gh(c,4.55)}};A("reverse").onclick=()=>{Ye(),Rh(1),ee=!0};A("forward").onclick=()=>{Ye(),Rh(-1),ee=!0};A("side").onclick=()=>{ie=-ie,Tn()};function Ar(n){zn=!1,ui=n,Ce=n==="full",on=null,Ue=null,ee=!0,an(),A("guide").firstChild.textContent=ui==="risk"?"\u98CE\u9669\u63D0\u9192 ":ui==="none"?"\u72EC\u7ACB\u7EC3\u4E60 ":"\u5B9E\u65F6\u63D0\u793A ",A("level").value=ui,A("guide").classList.toggle("on",Ce)}A("guide").onclick=()=>{Nn.includes(qt)&&!Ce&&!Fe?(zn=!zn,on=Ue=null,ee=!0):Ar(Ce?"none":"full")};A("reset").onclick=Tn;A("shuffle").onclick=()=>Nd(qt,Math.random()<.5?-1:1);A("zoom").onclick=()=>{vt||(Ye(),xe=0),A("mapbox").classList.toggle("large"),io=!1,md("actual")};A("help").onclick=()=>{Ye(),document.querySelector("dialog").showModal()};A("ok").onclick=()=>document.querySelector("dialog").close();onkeydown=n=>{if(!A("home").hidden||vt||document.querySelector("dialog[open]"))return;if(A("mapbox").classList.contains("large")){n.key==="Escape"&&A("zoom").click();return}let t=n.code,e={ArrowLeft:"l",ArrowRight:"r",KeyA:"l",KeyD:"r",Space:"center",ArrowDown:"go",ArrowUp:"go"}[t];e&&(n.preventDefault(),n.repeat||gd(t,e,t==="ArrowDown"?1:t==="ArrowUp"?-1:0))};onkeyup=n=>xd(n.code);onblur=Ye;onresize=()=>ee=!0;var rd=0;function Mh(n){let t=Math.min(.08,(n-rd)/1e3);if(rd=n,!A("home").hidden||!ut){requestAnimationFrame(Mh);return}if(vt)vt.playing&&!A("chat").open&&Rr(vt.time+t*vt.rate);else if(!document.querySelector("dialog[open]")){$_(t);let e=Be.at(-1);(xe||It!==e.turn||we!==e.gear||jt!==e.stopped||ut.x!==e.pose.x||ut.z!==e.pose.z)&&(Fs+=t,(Fs-e.time>=.08||!xe)&&Be.push(ho()))}if(ee){let e=[ut.x,ut.z,ut.t,ce,ie,It,Tr,ss,so,!!vh(),innerWidth,innerHeight].join();e!==Os&&(Y_(ut,It,Tr,Er,ld,cd,ss,so,vh()),Os=e),tv(),j_(),ee=!1}requestAnimationFrame(Mh)}function Ph(n){document.body.classList.toggle("immersive",n),A("exitScreen").hidden=!n,as()}A("fullscreen").onclick=()=>{Ph(!0),document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().catch(()=>{})};function Lh(){Ph(!1),document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{})}A("exitScreen").onclick=Lh;document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Ph(!1)});document.addEventListener("keydown",n=>{n.key==="Escape"&&!A("exitScreen").hidden&&!document.querySelector("dialog[open]")&&Lh()});var ss=0,hi=null,so=!1,br=A("world"),bh=A("lookFront");function Dh(n){ss=Math.max(-ze,Math.min(ze,n));let t=Math.round(zt(ss)*180/ze);document.body.classList.toggle("looking",t>0),bh.hidden=!t,bh.textContent=(ss>0?"\u5DE6":"\u53F3")+t+"\xB0 \xB7 \u56DE\u6B63\u89C6\u7EBF",ee=!0}function ka(){hi=null,Dh(0)}bh.onclick=ka;var Sh=A("viewMode");function _d(n){so=n,document.body.classList.toggle("outside",n),Sh.setAttribute("aria-pressed",String(n)),Sh.textContent=n?"\u56DE\u9A7E\u9A76\u4F4D":"\u8F66\u5916\u89C6\u89D2",br.setAttribute("aria-label",n?"\u8F66\u5916\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u7ED5\u8F66\u89C2\u5BDF":"\u9A7E\u9A76\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u8F6C\u5934"),ka()}Sh.onclick=()=>_d(!so);br.onpointerdown=n=>{Bs||hi||n.button!==0||(br.setPointerCapture(n.pointerId),hi={id:n.pointerId,x:n.clientX,yaw:ss,span:Math.min(400,br.clientWidth*.42)})};br.onpointermove=n=>{if(n.pointerId!==hi?.id)return;let t=n.clientX-hi.x;(zt(t)>4||ss!==hi.yaw)&&Dh(hi.yaw+t*ze/hi.span)};br.onlostpointercapture=n=>{n.pointerId===hi?.id&&(hi=null,zt(ss)<ze/36&&Dh(0))};function za(n){Tr=n,A("rear").hidden=!n,A("camera").setAttribute("aria-expanded",String(n));let t=Fe?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u5F00\u5012\u8F66\u5F71\u50CF":"\u5012\u8F66\u5F71\u50CF";A("camera").setAttribute("aria-label",n?"\u5173\u95ED\u5012\u8F66\u5F71\u50CF":t),A("cameraLabel").textContent=n?"\xD7":t,as()}A("camera").onclick=()=>{Fe&&po(!1),za(!Tr)};A("undo").onclick=()=>{!vt&&ks.length&&pd()};var uo=A("settings"),Vn="",wn=!1,wh=-1/0,Fa=0,Qn=null,Th,Da="",uh=0,Eh=!1;function ev(){let t={\u5F53\u524D:[A("driveTitle").textContent,vt?"\u793A\u8303\u6682\u505C":"\u7EC3\u4E60\u6682\u505C",we===1?"R \u5012\u6321":"D \u524D\u8FDB",hn(It)].join(" \xB7 "),\u672C\u5730\u63D0\u793A:A("action").textContent,\u89C2\u5BDF\u8981\u70B9:A("hint").textContent,\u89C6\u89D2:Bs?"\u4FEF\u89C6":so?"\u8F66\u5916":"\u9A7E\u9A76\u4F4D",\u5012\u8F66\u5F71\u50CF:Tr};if(Fe)return{...t,\u76F2\u7EC3:!0};if(Rt?.doorBlocks&&(t.\u505C\u8F66\u76EE\u6807={\u8981\u6C42:"\u5141\u8BB8\u659C\u505C\uFF0C\u8F66\u8EAB\u5728\u9EC4\u7EBF\u5185\uFF0C\u907F\u5F00\u5899\u67F1\uFF0C\u65B9\u5411\u76D8\u56DE\u6B63\uFF0C\u5DE6\u524D\u95E8\u80FD\u5F00\u523045\u5EA6\u3002\u659C\u865A\u7EBF\u4EC5\u4E3A\u53C2\u8003\u3002",\u5DE6\u524D\u95E8\u80FD\u6253\u5F00:xi(de(ut),Rt.doorBlocks)}),t.\u76F4\u89D2\u5F2F\u793A\u8303=Fr(pn,ut),t.\u5F53\u524D\u5EFA\u8BAE\u8DEF\u7EBF=yo(Ne,ut,(vt?vt.frame.remaining:Rt?Ba(ut,650):[])?.slice(0,3)),Rt){let e=tn(ut,Rt);t.\u76F8\u5BF9\u76EE\u6807={\u5411\u53F3\u504F\u5398\u7C73:Math.round(e.x*100),\u5411\u540E\u504F\u5398\u7C73:Math.round(e.z*100),\u8F66\u5934\u5411\u5DE6\u504F\u5EA6:Math.round(e.t*180/ze)}}return t.\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73=Wi(ut,os).slice(0,4).map(e=>[e.direction,Qe[e.kind],Math.round(e.gap*100)]),vt||(t.\u6700\u8FD1\u64CD\u4F5C=Be.filter(e=>e.kind).slice(-6).map(e=>({\u79D2:+e.time.toFixed(1),\u52A8\u4F5C:e.kind,\u6321\u4F4D:(e.kind==="\u6362\u6321"?e.to:e.gear)===1?"\u5012":"\u524D",\u65B9\u5411\u76D8:hn(e.kind==="\u8F6C\u5411"?e.to:e.turn)}))),t}var Va=eu({getKey:()=>Vn,settings:()=>A("ai").click(),snapshot:ev,pause:()=>{Ye(),xe=0,an(),ee=!0}});function an(){clearTimeout(Th),Qn?.abort(),Qn=null,Da="",Eh=!1,A("comment").textContent=""}function La(){return wn&&Ce&&Rt&&!vt&&!jt&&!xe&&!Ie&&Bn===null&&!Pi.size&&A("home").hidden&&!document.hidden&&!document.querySelector("dialog[open]")&&!A("mapbox").classList.contains("large")}document.addEventListener("visibilitychange",()=>{document.hidden&&an(),ee=!0});document.addEventListener("close",()=>{ee=!0},!0);function Cr(){A("ai").classList.toggle("on",wn),A("ai").textContent=wn?Ce&&Rt&&!vt?Qn?"\u8BB2\u89E3\u4E2D":"AI \u5F00":"AI \u6682\u505C":"AI \u8BB2\u89E3",A("notice").textContent=(wn?"\u5DF2\u5F00\u542F \xB7 \u672C\u8F6E "+Fa+"/20":"\u5DF2\u5173\u95ED")+" \xB7 "+(Vn?"\u5BC6\u94A5\u5DF2\u914D\u7F6E":"\u672A\u914D\u7F6E\u5BC6\u94A5"),A("clearKey").disabled=!Vn,A("disable").hidden=!wn,A("enable").hidden=wn,A("saveKey").textContent=Vn?"\u66F4\u6362\u5BC6\u94A5":"\u4FDD\u5B58\u5BC6\u94A5"}function Ha(){Va.stop(),$e?.abort(),wn=!1,an(),Cr(),ee=!0}A("ai").onclick=()=>{Ye(),Cr(),uo.showModal()};uo.onclose=()=>{A("keyInput").value="",ee=!0};A("cancel").onclick=()=>uo.close();A("disable").onclick=()=>{Ha(),uo.close()};A("clearKey").onclick=()=>{Vn="",A("keyInput").value="",Ha()};function vd(){let n=A("keyInput").value.trim();return/^[!-~]+$/.test(n)?(Vn=n,A("keyInput").value="",Ha(),!0):(A("notice").textContent="\u8BF7\u8F93\u5165\u6709\u6548\u7684 API \u5BC6\u94A5",!1)}A("saveKey").onclick=vd;A("enable").onclick=()=>{(!Vn||A("keyInput").value)&&!vd()||(!Ce&&!Fe&&Ar("full"),wn=!0,Fa=0,wh=-1/0,an(),Cr(),uo.close(),ee=!0)};function nv(n,t){if(!wn)return;if(!La()){Da&&an();return}let e=[we,It,ut.x,ut.z,ut.t,n,t].join("|"),i=performance.now();if(Da!==e&&(an(),Da=e,uh=Math.max(i+700,wh+6e3)),Eh||Qn)return;if(Fa>=20){A("comment").textContent="\u672C\u8F6E AI \u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A",wn=!1,Cr();return}if(i<uh){clearTimeout(Th),Th=setTimeout(()=>{ee=!0},Math.ceil(uh-i));return}let s=Wi(ut,os).slice(0,3).map(l=>[l.direction,Qe[l.kind],Math.round(l.gap*100)]),r={\u76F4\u89D2\u5F2F\u793A\u8303:Fr(pn,ut),scene:A("driveTitle").textContent,gear:we>0?"\u5012":"\u524D",turn:It,pose:ut,goal:Rt,msg:n,tip:t,\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73:s};wh=i,Fa++,Eh=!0;let o=Qn=new AbortController;Cr();let a=setTimeout(()=>{Qn===o&&(Qn=null,o.abort(),ee=!0,La()&&(A("comment").textContent="\u8BB2\u89E3\u8D85\u65F6\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"))},5e3);fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",Authorization:"Bearer "+Vn},signal:o.signal,body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:100,messages:[{role:"system",content:"\u4F60\u50CF\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\u4E00\u6837\u8BF4\u5927\u767D\u8BDD\u3002\u8BF4\u770B\u54EA\u4FA7\u8F66\u89D2\u3001\u4EC0\u4E48\u65F6\u5019\u505C\u3002\u7528\u4E00\u53E5\u4E0D\u8D85\u8FC728\u4E2A\u6C49\u5B57\u7684\u53E3\u8BED\u89E3\u91CA\u5F53\u524D\u63D0\u793A\u7684\u539F\u56E0\u6216\u770B\u955C\u8981\u70B9\u3002\u4EE5msg\u548Ctip\u4E3A\u51C6\uFF0C\u4E0D\u7ED9\u65B0\u6307\u4EE4\uFF0C\u5F15\u7528\u5708\u6570\u65F6\u6CBF\u7528\u539F\u6709\u963F\u62C9\u4F2F\u6570\u5B57\u548C\u5DE6\u53F3\u65B9\u5411\uFF0C\u53EA\u6839\u636E\u7ED9\u5B9A\u6570\u636E\u89E3\u91CA\u89C2\u5BDF\u91CD\u70B9\uFF0C\u4E0D\u590D\u8FF0\u63D0\u793A\u3002\u53EA\u8F93\u51FA\u89E3\u91CA\u3002"},{role:"user",content:JSON.stringify(r)}]})}).then(async l=>{if(!l.ok)throw Error(String(l.status));let c=(await l.json()).choices[0].message.content.trim();if(!c)throw Error();Qn===o&&La()&&!o.signal.aborted&&performance.now()-i<5e3&&(A("comment").textContent="AI \xB7 "+c.slice(0,45))}).catch(l=>{if(Qn!==o||!La())return;let c={401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u66F4\u6362",402:"AI \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u5F00\u542F"}[l.message];c?(Ha(),A("comment").textContent=c):A("comment").textContent="\u672C\u6B21\u8BB2\u89E3\u4E0D\u53EF\u7528\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"}).finally(()=>{clearTimeout(a),Qn===o&&(Qn=null,ee=!0)})}var iv=Tu(n=>{be=qt=null,se=null,Me=n,Tn()});A("edit").onclick=()=>{Ye(),xe=0,ee=!0,iv(Ne.map(n=>n.kind==="ego"?de(ut):n))};var rs=A("report"),ve=A("timeline"),Vt,$e,no=!1,yd="parking.replays.1",fh=0,Ga=[];function Md(){try{return JSON.parse(localStorage.getItem(yd)||"[]")}catch{return[]}}function Uh(){let n=Md(),t=n.findIndex(e=>e.id===Vt.id);for(t===-1?n.unshift(Vt):n[t]=Vt,n.splice(8);n.length;)try{localStorage.setItem(yd,JSON.stringify(n));return}catch{if(n.at(-1).id===Vt.id)break;n.pop()}A("detail").textContent+=" \u5B58\u50A8\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u672C\u6B21\u4EC5\u5728\u9875\u9762\u5185\u53EF\u56DE\u770B\u3002"}function sv(){let n=Md();if(!n.length){A("homeNotice").textContent="\u8FD8\u6CA1\u6709\u7EC3\u4E60\u8BB0\u5F55\u3002\u9A7E\u9A76\u540E\u70B9\u300C\u7ED3\u675F\u590D\u76D8\u300D\uFF0C\u5C31\u53EF\u4EE5\u5728\u8FD9\u91CC\u56DE\u770B\u3002";return}let t=A("savedRuns");t.replaceChildren(...n.map((e,i)=>new Option(new Date(e.id).toLocaleString("zh-CN")+" \xB7 "+e.name+(e.score===null?"":" \xB7 "+e.score+" \u5206"),i))),t.onchange=()=>{ei(),$e?.abort(),$e=null,Ah(n[+t.value],!0)},Ah(n[0],!0)}function Ah(n,t=!1){an(),A("resultDetails").open=A("measureDetails").open=!1,jn=null,Je=Nr(n.items,n.lessonId,n.name),A("pointsGuide").hidden=!Je,Je&&(A("setupPoint").textContent="\u8D77\u6B65 \xB7 "+Je.setup,A("turnPoint").textContent="\u2460 "+Je.look+"\uFF0C"+Je.action,A("outPoint").textContent="\u2461 "+Je.until),Ga=sl(n),Vt=n,no=t,A("savedRuns").hidden=!t,A("grade").textContent=(Vt.score===null?"":Vt.score+" \u5206 \xB7 ")+Vt.result,A("summary").textContent=Vt.summary,A("detail").textContent=Vt.name+" \xB7 "+Vt.detail,A("counts").textContent=Vt.events.length+" \u6B21\u64CD\u4F5C \xB7 "+Vt.distance+" \u7C73\u3000"+Object.entries(Vt.counts).map(([e,i])=>e+i).join(" "),A("events").replaceChildren(),Vt.events.forEach((e,i)=>{let s=document.createElement("button");s.textContent=i+1+"\u3000"+e.actual+"\u3000"+e.time.toFixed(1)+"s",s.onclick=()=>{ei(),ve.value=e.index,fi()},A("events").append(s)}),A("branch").hidden=A("retry").hidden=t,A("nextLesson").hidden=t||!Vt.passed||Gi.every(e=>Ws().has(e)),A("reviewHome").hidden=t,A("resume").textContent=t?"\u8FD4\u56DE\u9996\u9875":"\u7EE7\u7EED\u9A7E\u9A76",Sr=!1,A("stepStatus").textContent="",A("judge").hidden=Vt.score===null||!Vt.events.length,A("judgeStatus").textContent="",bd(Vt.ai||""),ve.max=String(Vt.frames.length-1),ve.value=ve.max,rs.open||rs.showModal(),rs.scrollTop=0,fi(),ro(),A("keyStep")&&A("keyStep").click()}var kn=null;function bd(n){let t=typeof n=="string",e=t?Mu(n,Vt.events.length):n.points,i=t?n.match(/评分\s*(\d+)\s*\/100/)?.[1]:n.score;A("judgement").textContent=t?n:"AI \u8BC4\u5206 "+i+`/100
`+e.map(s=>"\u7B2C "+s.start+"\u2013"+s.end+" \u6B65 \xB7 "+s.issue+`
`+s.fix).join(`
`)+`
\u4E0B\u6B21\u7EC3\u4E60 \xB7 `+n.next,A("fullSummary").open=!1,A("fullSummary").hidden=!n,A("aiResult").textContent=t?"":n.next,A("aiScore").textContent=i!=null?"AI "+i+"/100":"AI \u590D\u76D8",A("aiMap").hidden=!n,A("clipTabs").replaceChildren(),kn=null;for(let[s,r]of e.entries()){let o=document.createElement("button");s||(o.id="keyStep"),o.textContent=(s?"":"\u91CD\u70B9 \xB7 ")+"\u7B2C "+r.start+(r.end===r.start?"":"\u2013"+r.end)+" \u6B65",o.onclick=()=>rv(r,o),A("clipTabs").append(o)}A("clipInfo").hidden=!e.length,!e.length&&t&&(A("aiResult").textContent=n.slice(0,72))}function rv(n,t){ei();let e=Vt.events[n.start-1].index,i=(Vt.events[n.end]?.index??Vt.frames.length)-1;kn={...n,first:e,last:i};for(let s of A("clipTabs").children)s.setAttribute("aria-pressed",String(s===t));if(A("issue").textContent=n.issue,A("correction").replaceChildren(),n.look&&n.action&&n.until)for(let[s,r]of[["\u770B\u54EA\u91CC",n.look],["\u600E\u4E48\u505A",n.action],["\u4E0B\u4E00\u6B65",n.until]]){let o=document.createElement("div"),a=document.createElement("b");a.textContent=s,o.append(a,r),A("correction").append(o)}else A("correction").textContent=n.fix;A("retryClip").textContent="\u4ECE\u7B2C "+n.start+" \u6B65\u91CD\u7EC3",ve.value=e,fi(),A("aiMap").scrollIntoView({block:"start"})}A("retryClip").onclick=()=>Rd(kn.first);A("playClip").onclick=()=>{if(ao)return ei();ve.value=kn.first,fi(),Ld(kn.last)};var Sd=12,Sr=!1;function ro(){let n=Vt.notes?.length||0,t=Vt.events.length,e=A("judgeSteps");e.hidden=A("judge").hidden,e.disabled=!Sr&&(!!$e||n===t),e.textContent=Sr?"\u6682\u505C\u70B9\u8BC4 "+n+"/"+t:n===t?"\u5DF2\u70B9\u8BC4\u5168\u90E8 "+t+" \u6B65":(n?"\u7EE7\u7EED\u70B9\u8BC4":"AI \u9010\u6B65\u70B9\u8BC4")+" \xB7 "+Math.ceil((t-n)/Sd)+" \u6B21\u8BF7\u6C42",A("judge").disabled=!!$e;for(let s=0;s<n;s++)A("events").children[s].classList.add("annotated");let i=Vt.events.findLastIndex(s=>s.index<=+ve.value);wd(i)}function wd(n){let t=Vt.notes?.[n];A("stepNote").hidden=!t,A("stepNote").textContent=t?"AI \u7B2C "+(n+1)+" \u6B65 \xB7 "+t:""}A("judgeSteps").onclick=async()=>{if(Sr){$e?.abort();return}if(!Vn){A("stepStatus").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u518D\u70B9\u9010\u6B65\u70B9\u8BC4\u3002",A("ai").click();return}let n=Vt,t=n.notes??=[];for(Sr=!0;t.length<n.events.length;){let e=$e=new AbortController,i=setTimeout(()=>e.abort("timeout"),6e4),s=t.length,r=Math.min(s+Sd,n.events.length);A("stepStatus").textContent="\u6B63\u5728\u70B9\u8BC4\u7B2C "+(s+1)+" \u81F3 "+r+" \u6B65\uFF0C\u70B9\u5DF2\u6807\u8BB0\u7684\u6B65\u9AA4\u53EF\u67E5\u770B\u3002",ro();try{let o=await rl(Vn,n,e.signal,Ga,{from:s,end:r});if($e!==e)return;t.push(...o),Uh()}catch(o){if($e!==e)return;A("stepStatus").textContent=(e.signal.aborted?e.signal.reason==="timeout"?"\u8BF7\u6C42\u8D85\u65F6":"\u5DF2\u6682\u505C":o.message)+"\uFF0C\u5DF2\u5B8C\u6210 "+t.length+" \u6B65\u3002";break}finally{clearTimeout(i)}}$e=null,Sr=!1,t.length===n.events.length&&(A("stepStatus").textContent="\u5168\u90E8\u70B9\u8BC4\u5B8C\u6210\u3002\u70B9\u51FB\u4EFB\u4E00\u6B65\uFF0C\u67E5\u770B AI \u5EFA\u8BAE\u3002"),ro()};A("judge").onclick=async()=>{if(!Vn){A("judgeStatus").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u8FD4\u56DE\u590D\u76D8\u540E\u518D\u70B9\u8BC4\u3002",A("ai").click();return}let n=$e=new AbortController,t=Vt,e=setTimeout(()=>n.abort(),35e3);ro(),A("judgeStatus").textContent="\u6B63\u5728\u5206\u6790\u64CD\u4F5C\u4E0E\u8F6C\u5411\u65F6\u673A\u2026";try{let i=await rl(Vn,t,n.signal,Ga);if($e!==n)return;t.ai=i,A("judgeStatus").textContent="",bd(i),Uh(),A("keyStep")?A("keyStep").click():(fi(),A("aiMap").scrollIntoView({block:"start"}))}catch(i){$e===n&&(A("judgeStatus").textContent="\u70B9\u8BC4\u672A\u5B8C\u6210\uFF0C"+(n.signal.aborted?"\u8BF7\u6C42\u8D85\u65F6":i.message)+"\u3002\u672C\u5730\u590D\u76D8\u53EF\u7EE7\u7EED\u4F7F\u7528\u3002")}finally{clearTimeout(e),$e===n&&($e=null,ro())}};function Td(n){let t=n>0?Vt.events.findIndex(e=>e.index>+ve.value):Vt.events.findLastIndex(e=>e.index<+ve.value);t<0?(ei(),ve.value=n>0?ve.max:0,fi()):A("events").children[t].click()}A("prevAction").onclick=()=>Td(-1);A("nextAction").onclick=()=>Td(1);for(let[n,t]of[["turnPoint","turn"],["outPoint","out"],["actualPoint",null]])A(n).onclick=()=>{ei(),fi(t)};function fi(n=null){jn=n;for(let[v,M]of[["turnPoint","turn"],["outPoint","out"],["actualPoint",null]])A(v).setAttribute("aria-pressed",String(n===M));let{frames:t,items:e}=Vt,i=no?[]:Oa,s=Vt.events.findLastIndex(v=>v.index<=+ve.value);wd(s);let r=Vt.events[s];A("compare").textContent=r?"\u7B2C "+(s+1)+" \u6B65 \xB7 "+r.actual:"\u8D77\u70B9 \xB7 \u70B9\u51FB\u64CD\u4F5C\u53EF\u5B9A\u4F4D\u5230\u52A8\u4F5C\u5F00\u59CB\u524D\u3002",A("measureDetails").hidden=!r,A("measureText").textContent=r?yu(Ga[s])+"\u53C2\u8003\u64CD\u4F5C\uFF1A"+r.tip:"",A("branch").hidden=no||kn?.first===+ve.value;let o=A("events");if(o.dataset.active!==String(s)||!o.querySelector(".selected")){o.querySelector(".selected")?.classList.remove("selected");let v=o.children[s];v&&(v.classList.add("selected"),o.scrollTop=v.offsetTop-o.clientHeight/2+v.offsetHeight/2),o.dataset.active=s}let a=t[+ve.value],l=A("trace"),c=l.getContext("2d"),h=l.width=l.clientWidth*2,u=l.height=l.clientHeight*2,d=!jn&&kn&&+ve.value>=kn.first&&+ve.value<=kn.last,f=jn?Je[jn]:a.pose,g=de(f),x=Math.min(h/30,u/26),m=0,p=4;if(e.some(v=>v.driverDoor))x=Math.min(h/10,u/11),p=3.3;else if(Je)x=Math.min(h/16,u/12),m=0,p=jn?3.9:Math.max(3.9,g.z-3);else if(d){let v=e.find(M=>M.target)||g;m=(v.x+g.x)/2,p=(v.z+g.z)/2,x=Math.min(h/(zt(v.x-g.x)+9),u/(zt(v.z-g.z)+9))}c.translate(h/2,u/2),c.scale(x,x),c.translate(-m,-p),c.strokeStyle="#aa8c51",c.lineWidth=.08,c.strokeRect(-14,-8,28,24);for(let v of e)v.kind!=="ego"&&Un(c,v,x);for(let[v,M]of[[i,"#e68878"],[t,"#86aabc"],[t.slice(0,+ve.value+1),"#ffd059"]]){c.beginPath();for(let _ of v)c.lineTo(_.pose.x,_.pose.z);c.lineWidth=.14,c.strokeStyle=M,c.stroke()}if(d){c.beginPath();for(let v=kn.first;v<=kn.last;v++)c.lineTo(t[v].pose.x,t[v].pose.z);c.strokeStyle="#ff8268",c.lineWidth=.25,c.stroke()}if(!jn&&r?.step){let v=r.step,M=t[r.index].pose;c.beginPath();for(let _=0;_<=50;_++){let I=Kt(M,v.len*v.dir*_/50,v.wheel);c.lineTo(I.x,I.z)}c.setLineDash([.28,.14]),c.strokeStyle="#64f6c9",c.lineWidth=.15,c.stroke(),c.setLineDash([])}if(Je){c.save(),c.setLineDash([.2,.12]),c.strokeStyle="#74f2d2",c.lineWidth=.11,c.beginPath();for(let v=0;v<=60;v++){let M=Kt(Je.turn,-2*ze*v/60,1.5*Je.sign);c.lineTo(M.x,M.z)}c.stroke(),c.restore()}if(Un(c,g,x),e.some(v=>v.driverDoor)&&Ya(c,g,e.filter(ii)),Je&&Ka(c,Je,f,x),d){c.save(),c.translate(g.x,g.z),c.rotate(-g.t),c.strokeStyle="#ff9676",c.lineWidth=.11,c.strokeRect(-1.04,-2.34,2.08,4.68),c.restore(),c.save(),c.resetTransform();let v=h/2+(g.x-m)*x,M=u/2+(g.z-p)*x,_=Math.max(54,Math.min(h-54,v+(v>h/2?-1:1)*3.3*x)),I=Math.max(26,M-2.7*x);c.strokeStyle="#ff987c",c.lineWidth=3,c.beginPath(),c.moveTo(v,M),c.lineTo(_,I),c.stroke(),c.fillStyle="#ff987c",c.beginPath(),c.roundRect(_-48,I-21,96,42,12),c.fill(),c.fillStyle="#181f28",c.font="bold 24px system-ui",c.textAlign="center",c.fillText("\u7B2C"+(s+1)+"\u6B65",_,I+8,88),c.restore()}Vt.ghost&&+ve.value===t.length-1&&(c.save(),c.translate(Vt.ghost.x,Vt.ghost.z),c.rotate(-Vt.ghost.t),c.fillStyle="#c997ff55",c.fillRect(-.9,-2.2,1.8,4.4),c.strokeStyle="#dcafff",c.lineWidth=.14,c.setLineDash([.3,.14]),c.strokeRect(-.9,-2.2,1.8,4.4),c.restore()),Je&&(A("livePoint").textContent=jn?"\u793A\u8303\u4F4D\u7F6E \xB7 \u91CD\u7EC3\u4F1A\u56DE\u5230\u4F60\u81EA\u5DF1\u7684\u8BB0\u5F55":Hs(Je,a.pose),A("branch").hidden=!!jn||no||kn?.first===+ve.value),A("moment").textContent=jn?jn==="turn"?"\u2460 \u793A\u8303\u6253\u65B9\u5411\u70B9":"\u2461 \u793A\u8303\u56DE\u6B63\u70B9":a.time.toFixed(1)+" \u79D2 \xB7 "+(a.gear===1?"\u5012\u6321":"\u524D\u8FDB")+" \xB7 "+hn(a.turn)+(a.stopped?" \xB7 "+a.stopped:"")}var Fe=!1,to,oo,fo="";function po(n){if(!(Bs&&n)&&Fe!==n){n&&(to={level:ui,guides:Er,map:!A("map").hidden}),n&&_d(!1),Fe=n,document.body.classList.toggle("blind",n),A("blindMode").checked=A("blindHome").checked=n,za(!1);for(let t of["level","guides","overview"])A(t).disabled=n;mo(n?!1:to.map,!1),Er=A("guides").checked=n?!1:to.guides,Ar(n?"none":to.level),as()}}A("blindMode").onchange=n=>po(n.target.checked);function Ed(){Ye(),xe=0,ee=!0;for(let n of["guessX","guessT","guessGap"])A(n).value="";for(let n of["guessX","guessT"])A(n).parentNode.hidden=!Rt;A("measured").textContent=fo="",A("guess").showModal()}function Ad(){let n=[];if(oo=null,Rt){let i=tn(ut,Rt),s=A("guessX").value,r=A("guessT").value;if(s!==""||r!==""){let o=ge(Rt,s===""?i.x:+s*.52,i.z);oo=ht("ego",o.x,o.z,r===""?ut.t:Rt.t-r*.18),n.push("\u590D\u76D8\u672B\u5E27\u7D2B\u8272\u865A\u6846\u793A\u610F\u4F60\u7684\u5224\u65AD\uFF0C\u84DD\u8F66\u4E3A\u5B9E\u9645\u4F4D\u7F6E")}for(let[o,a,l,c,h]of[["guessX","\u4E2D\u5FC3",i.x*100,10," \u5398\u7C73"],["guessT","\u8F66\u5934",-i.t*180/ze,2,"\xB0"]]){let u=A(o).value,d=zt(l)<=c?0:Math.sign(l),f=d?"\u504F"+Sn(l)+" "+zt(l).toFixed(1)+h:o==="guessX"?"\u5C45\u4E2D":"\u5E73\u884C";n.push(a+f+(u===""?"":Number(u)===d?" \xB7 \u5224\u65AD\u6B63\u786E":" \xB7 \u518D\u5BF9\u7167\u4E24\u4FA7\u955C\u5B50"))}}let t=Wi(ut,os),e=A("guessGap").value;t.length?(n.push("\u6700\u8FD1\u95F4\u9699\u7EA6 "+Math.round(t[0].gap*100)+" \u5398\u7C73"+(e!==""?"\uFF0C\u4F30\u8BA1\u8BEF\u5DEE "+Math.round(zt(Number(e)-t[0].gap*100))+" \u5398\u7C73":"")),n.push(t.slice(0,3).map(i=>i.direction+"\u4FA7"+Qe[i.kind]+" "+Math.round(i.gap*100)+" \u5398\u7C73").join(" \xB7 "))):n.push("\u573A\u5185\u6CA1\u6709\u53EF\u6D4B\u969C\u788D\u7269"),fo=A("measured").textContent=n.join(`\u3002
`)}A("measure").onclick=Ed;A("finish").onclick=()=>{fo="",oo=null,Fe?Ed():Cd()};A("reveal").onclick=Ad;A("backDrive").onclick=()=>A("guess").close();A("toReport").onclick=()=>{Ad(),A("guess").close(),Cd()};function Cd(){Ye(),xe=0,ee=!0,Be.push(ho());let n=de(ut),t=Rt?.box,e=jt||"\u81EA\u7531\u9A7E\u9A76",i="";if(t){let l=ln(n,t),c=zt(tn(ut,Rt).t)*180/ze,h=Ne.some(d=>d.kind==="bay"&&!d.target&&Math.min(...ln(n,d))>=0);e=jt||(h?"\u505C\u9519\u8F66\u4F4D":Math.min(...l)<0?"\u8F66\u8EAB\u672A\u5B8C\u5168\u5165\u4F4D":c>5?"\u5DF2\u5165\u4F4D\uFF0C\u8C03\u6574\u671D\u5411":"\u505C\u8F66\u6210\u529F");let u=tn(ut,Rt);qt===31&&!gn(ut,Rt)&&!jt&&Math.min(...l)>=0&&u.x<-.26&&(e="\u5DF2\u5728\u8F66\u4F4D\u5185\uFF0C\u4ECD\u9700\u9760\u53F3"),i="\u8F66\u4F4D\u5DE6\u3001\u53F3\u3001\u524D\u3001\u540E\u4F59\u91CF\uFF08\u5398\u7C73\uFF09 "+l.map(d=>Math.round(d*100)).join(" / ")+"\u3002\u5939\u89D2 "+c.toFixed(1)+"\xB0\u3002"+(zt(u.x)>.05?"\u8DDD\u671F\u671B\u4F4D\u7F6E\u504F"+Sn(u.x)+" "+Math.round(zt(u.x)*100)+" \u5398\u7C73\u3002":"")+(Math.min(...l)<0?"\u8D1F\u6570\u4E3A\u8D8A\u754C\u3002":"")+(zt(It)>.03?"\u6CE8\u610F\u56DE\u6B63\u3002":"")}if(se?.task&&!jt&&(e=zt(It-se.target)<.035?"\u65B9\u5411\u6B63\u786E":"\u518D\u8BD5\u4E00\u6B21",i="\u76EE\u6807\u4E3A"+(se.target?hn(se.target):"\u56DE\u6B63")+"\u3002"),!Ns){fh=Date.now();try{let l=JSON.parse(localStorage.getItem("parking.sessions")||"[]");l.unshift({result:e,time:Date.now(),level:ui,scene:se?se.kind:Me?"\u81EA\u5B9A\u4E49":Na[+ce][Pe]}),localStorage.setItem("parking.sessions",JSON.stringify(l.slice(0,100))),Ns=!0}catch{}}let s=vu(Be,Ne,Rt,Ba,se?.task?se:null),r=qt!==null?us(fs[qt][1],qt,ie):se?"\u4E13\u9879\u7EC3\u4E60":Me?"\u81EA\u7531\u7EC3\u4E60":Na[+ce][Pe];if(i+=" "+s.extra+" "+fo+(Oa.length?" \u7816\u7EA2\u8272\u4E3A\u4E0A\u6B21\u8F68\u8FF9\u3002":""),Rt&&!Rt.doorBlocks&&!se?.task&&Math.abs(tn(ut,Rt).t)<.35&&Math.abs(tn(ut,Rt).z)<2.6){let l=tn(ut,Rt);Math.abs(l.t)>.055?i+=" \u5148\u8C03\u76F4\u3002\u8F66\u5934\u504F"+Sn(-l.t)+"\uFF0C\u505C\u8F66\u89C2\u5BDF\u4E24\u4FA7\uFF0C\u786E\u8BA4\u6709\u7A7A\u95F4\u540E\u5C0F\u5E45\u4FEE\u6B63\u3002":Math.abs(l.x)>.26?i+=" \u8F66\u8EAB\u5DF2\u5E73\u884C\uFF0C\u6574\u4F53\u504F"+Sn(l.x)+"\u3002\u53EF\u7EC3\u5411"+Sn(-l.x)+"\u5E73\u79FB\u3002":Math.abs(It)>.03&&(i+=" \u8F66\u8EAB\u65B9\u5411\u5DF2\u5BF9\u9F50\uFF0C\u65B9\u5411\u76D8\u8FD8\u9700\u56DE\u6B63\u3002")}if(Rt?.box?.minSides&&!jt&&Math.min(...ln(n,Rt.box))>=0&&(i+=" "+dd(ut)+"\u3002",zi(n,Rt.box)||(e=ln(n,Rt.box)[0]<Rt.box.minSides[0]?"\u9A7E\u9A76\u4FA7\u7A7A\u95F4\u4E0D\u8DB3":"\u592A\u9760\u8FD1\u53F3\u5899")),qt===23&&Math.abs(tn(ut,Rt).z)<1){let l=Ne.find(c=>c.kind==="car"&&c.x<0);i+=" \u9A7E\u9A76\u4FA7\u90BB\u8F66\u6700\u8FD1\u95F4\u9699 "+Math.round(Wi(ut,[l])[0].gap*100)+" \u5398\u7C73\u3002"}if(Rt?.doorBlocks){let l=xi(n,Rt.doorBlocks);!jt&&zi(n,Rt.box)&&(e=l?gn(ut,Rt)?zt(It)>.03?"\u8BF7\u56DE\u6B63\u65B9\u5411\u76D8":"\u505C\u8F66\u6210\u529F":"\u9700\u8C03\u6574\u505C\u8F66\u4F4D\u7F6E":"\u9A7E\u9A76\u95E8\u88AB\u6321"),i="\u5141\u8BB8\u659C\u505C\u3002\u5DE6\u524D\u95E8"+(l?"\u53EF\u5F00\u5230 45\xB0\u3002":"\u6253\u5F00\u5230 45\xB0 \u524D\u4F1A\u78B0\u5230\u969C\u788D\u3002")+"\u8F66\u4F4D\u5DE6\u3001\u53F3\u3001\u524D\u3001\u540E\u4F59\u91CF\uFF08\u5398\u7C73\uFF09 "+ln(n,Rt.box).map(c=>Math.round(c*100)).join(" / ")+"\u3002"}let o=qt!==null&&Rt&&!jt&&fd()&&Number(s.distance)>.02;o&&hu(qt);let a=Vt?.id===fh?{notes:Vt.notes,ai:Vt.ai}:{};Ah({...s,...a,lessonId:qt,environment:ti,side:ie,reference:be?.resume||be?.path,frames:Be,items:Ne,name:r,result:e,detail:i,ghost:oo,id:fh,passed:o}),s.events.length&&Uh()}A("retry").onclick=()=>{rs.close(),Tn()};A("resume").onclick=()=>rs.close();A("branch").onclick=()=>Rd(+ve.value);function Rd(n){for(ei(),no&&(Fd("\u91CD\u7EC3 \xB7 "+Vt.name),qt=be=se=null,ti=Vt.environment||"lot",ie=Vt.side||1,Me=structuredClone(Vt.items),ce=!!Vs(Me)?.par,Vt.reference?.length&&(be={path:Vt.reference}),Tn(),Be=Vt.frames,pn=Je,A("driveTitle").textContent="\u91CD\u7EC3 \xB7 "+Vt.name),Ye(),is=null,Va.reset(),fo="",oo=null;n>0&&Be[n].stopped;)n--;let t=Be[n];Ns=!1,Oa=Be,Be=Be.slice(0,n+1),t.kind&&(Be[n]={...t,kind:void 0,to:void 0}),Fs=t.time,ut={...t.pose},It=t.turn,co(t.gear),xe=0,jt="",ks=[],on=null,Ue=null,an(),rs.close(),ee=!0}function Id(n){ti="lot",qt=be=null,A("lesson").close(),Fd("\u70ED\u8EAB\u8BAD\u7EC3");let t=Math.random()<.5?-1:1;if(se={kind:n,start:0},n<2){let e=[.5,1,1.5][Math.floor(Math.random()*3)];Me=Io(0).filter(i=>i.kind==="ego"),Me[0].z=0,se.target=t*e,se.task=hn(se.target)+"\uFF0C\u8F66\u5C3E\u5411"+Sn(t),n===1&&(se.start=-t*[.5,1,1.5][Math.floor(Math.random()*3)],Math.random()<.5?(se.target=0,se.task="\u628A\u8F66\u8F6E\u56DE\u6B63"):se.task="\u76EE\u6807\u4E3A"+hn(se.target))}else if(n<4)Me=Io(n===2?0:3);else{hd(!1),Pe=2,ie=t,Tn(),Me=structuredClone(Ne),se={kind:n,start:0};let e=Me.find(i=>i.kind==="ego");e.x=t*(n===4?4.15:5+Math.random()*5)}Tn()}A("learn").onclick=()=>{Ye();try{let n=JSON.parse(localStorage.getItem("parking.sessions")||"[]");A("stats").textContent="\u672C\u673A\u6700\u8FD1 "+n.length+" \u6B21\u63D0\u4EA4\uFF0C\u505C\u8F66\u6210\u529F "+n.filter(t=>t.result==="\u505C\u8F66\u6210\u529F").length+" \u6B21\uFF0C\u65B9\u5411\u7B54\u5BF9 "+n.filter(t=>t.result==="\u65B9\u5411\u6B63\u786E").length+" \u6B21\u3002"}catch{}A("lesson").showModal()};Array.from(A("drills").children).forEach((n,t)=>n.onclick=()=>Id(t));A("closeLesson").onclick=()=>A("lesson").close();A("assist").onclick=()=>{Ye(),A("aids").showModal()};A("level").onchange=n=>Ar(n.target.value);A("aidsDone").onclick=()=>A("aids").close();function as(){Os="",ee=!0}A("guides").onchange=n=>{Er=n.target.checked,as()};var Pd="parking.overview";function mo(n,t=!0){let e=A("mapbox"),i=A("toggleMap");if(e.classList.remove("large"),e.classList.toggle("collapsed",!n),A("map").hidden=!n,A("overview").checked=n,i.textContent=n?"\u9690\u85CF":Fe?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u663E\u793A\u4FEF\u89C6\u56FE":"\u663E\u793A\u4FEF\u89C6\u56FE",vt?.frame&&Dd(),i.setAttribute("aria-expanded",String(n)),t)try{localStorage.setItem(Pd,String(n))}catch{}ee=!0}A("overview").onchange=n=>mo(n.target.checked);A("toggleMap").onclick=()=>{let n=A("map").hidden;Fe&&po(!1),mo(n)};try{mo(localStorage.getItem(Pd)!=="false",!1)}catch{}A("slow").onchange=n=>ad=n.target.checked;for(let[n,t]of["leftYaw","rightYaw"].entries())A(t).oninput=e=>{cd[n]=Number(e.target.value)*ze/180,as()};for(let[n,t]of["leftPitch","rightPitch"].entries()){A(t).oninput=i=>{ld[n]=Number(i.target.value)*ze/180,as()};let e=document.querySelectorAll(".mirror")[n];e.onclick=()=>{e.classList.toggle("enlarged"),as()}}var ao=0,Ua=1;function ei(){clearInterval(ao),ao=0,A("playTrace").textContent="\u64AD\u653E",A("playClip").textContent="\u25B6 \u53EA\u770B\u8FD9\u6BB5"}rs.onclose=()=>{ei(),$e?.abort(),$e=null,ee=!0};new ResizeObserver(()=>{rs.open&&Vt&&fi()}).observe(A("trace"));A("playTrace").onclick=()=>{let n=Vt.frames;if(ao)return ei();+ve.value===n.length-1&&(ve.value=0),Ld(n.length-1)};function Ld(n){let t=Vt.frames;A("playTrace").textContent="\u6682\u505C",A("playClip").textContent="\u6682\u505C";let e=t[+ve.value].time;ao=setInterval(()=>{for(e+=.04*Ua;+ve.value<n&&t[+ve.value+1].time<=e;)ve.value=+ve.value+1;fi(),+ve.value===n&&ei()},40)}A("slower").onclick=()=>{Ua=Ua===1?.5:1,A("slower").textContent=Ua+"\xD7"};ve.oninput=()=>{ei(),fi()};function Dd(){A("trackKey").textContent=vt.segments[vt.frame.index].wheel&&!A("map").hidden?"\u7EFF \xB7 \u5185\u540E\u8F6E\u3000\u6A59 \xB7 \u5916\u524D\u89D2":""}function Rr(n){vt.time=Math.max(0,Math.min(vt.total,n)),vt.time>=vt.total&&(vt.playing=!1);let t=vt.sample(vt.time);ut=t.pose,co(t.gear),It=t.turn,xe=vt.playing?t.speed:0,vt.frame=t,ee=!0,Dd(),A("progress").textContent=t.index+1+" / "+vt.segments.length,A("showTime").textContent=vt.time.toFixed(1)+" s",A("seekShow").value=vt.time,A("pauseShow").textContent=vt.playing?"\u6682\u505C":vt.time>=vt.total?"\u518D\u770B":"\u64AD\u653E"}function ov(){let n=Ba(ut);n?.length&&(vt=So({...ut},n,qt,ie),document.body.classList.add("showing"),A("showBar").hidden=!1,A("showRate").textContent="1\xD7",A("seekShow").max=vt.total,Rr(0),Os="")}function Nh(n){let t=vt.frame.remaining;vt=null,document.body.classList.remove("showing"),A("showBar").hidden=!0,xe=0,Os="",ee=!0,A("mapbox").classList.remove("large"),n?(Fs=0,ks=[],Be=[ho()],Ns=!1,on={...ut},wr=0,Ue=t,be&&(be={...be,resume:t})):Tn()}A("pauseShow").onclick=()=>{vt.playing=!vt.playing,Rr(vt.time>=vt.total?0:vt.time)};A("seekShow").oninput=n=>{vt.playing=!1,Rr(+n.target.value)};function Ud(n){vt.playing=!1;let t=Math.max(0,Math.min(vt.segments.length-1,vt.frame.index+n));Rr(vt.segments[t].start)}A("prevStep").onclick=()=>Ud(-1);A("nextStep").onclick=()=>Ud(1);A("showRate").onclick=()=>{vt.rate=vt.rate===1?2:vt.rate===2?.5:1,A("showRate").textContent=vt.rate+"\xD7"};A("take").onclick=()=>Nh(!0);A("own").onclick=()=>Nh(!1);A("demoHome").onclick=()=>A("homeBtn").click();function Nd(n,t,e=!1){n===52&&(t=1),po(A("blindHome").checked),ie=t,ce=n<5,Pe=ce?3:2,se=Me=be=null,ti=ce?"street":"lot",A("scenario").replaceChildren(...Na[+ce].map((i,s)=>new Option(i,s))),qt=n,[14,15,20,24,30,34,35,38,47,48,52].includes(n)&&(ti="garage"),(n===13||n===16||n===21)&&(ti={13:"ramp",16:"roof",21:"hill"}[n]),[8,26,31,36,39,41,45,46].includes(n)&&(ti="street"),n<5&&(Pe=[4,3,1,0,2][n],A("scenario").value=Pe),(n>=5||n===0||n===1)&&(be=hs(n,!1,t),Me=be.items),n===51&&(be.initialTurn=t*(Math.random()<.5?1:1.5)),Tn(),e&&ov()}A("world").addEventListener("webglcontextlost",Ch);var Fd=xu(Nd,()=>{A("exitScreen").hidden||Lh(),vt&&(vt.playing=!1,Rr(vt.time)),Ye(),xe=0,an(),as(),A("mapbox").classList.remove("large"),document.querySelectorAll(".enlarged").forEach(n=>n.classList.remove("enlarged"))},(n,t,e)=>{if(e){hd(e==="parallel");return}ti=t,be=qt=null,se=null,Me=[ht("ego",0,0)],Tn(),n&&A("edit").click()},sv,()=>{vt&&Nh(!1)});requestAnimationFrame(Mh)});av();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
