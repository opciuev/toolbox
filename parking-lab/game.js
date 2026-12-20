(()=>{var Je=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Ed=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function ve(n){return lt("ego",n.x-1.1*Ci(n.t),n.z-1.1*Ri(n.t),n.t)}function Pi(n){return{x:n.x+1.1*Ci(n.t),z:n.z+1.1*Ri(n.t),t:n.t}}function Xe(n,t){let e=n.x-t.x,i=n.z-t.z;return{x:e*Ri(t.t)-i*Ci(t.t),z:e*Ci(t.t)+i*Ri(t.t)}}function Ae(n,t,e){return{x:n.x+t*Ri(n.t)+e*Ci(n.t),z:n.z-t*Ci(n.t)+e*Ri(n.t)}}function pn(n,t){let e=Xe(n,t),i=Ei(Ci(n.t-t.t)),s=Ei(Ri(n.t-t.t)),r=(t.w-n.w*s-n.h*i)/2,o=(t.h-n.h*s-n.w*i)/2;return[r+e.x,r-e.x,o+e.z,o-e.z]}function Ii(n,t){if(Ai(n)&&Ai(t))return Math.hypot(n.x-t.x,n.z-t.z)<(n.w+t.w)/2;if(Ai(n))return Ii(t,n);if(Ai(t)){let i=Xe(t,n);return Math.hypot(Math.max(0,Ei(i.x)-n.w/2),Math.max(0,Ei(i.z)-n.h/2))<t.w/2}if(n.kind==="ego"&&t.kind==="stop"){for(let i of[-.76,.76])for(let s of[-1.6,1.1]){let r=Ae(n,i,s);if(Ii(lt("tire",r.x,r.z,n.t,.23,.52),t))return!0}return!1}function e(i,s){let{x:r,z:o}=Xe(i,s),a=Ei(Ci(i.t-s.t)),c=Ei(Ri(i.t-s.t));return Ei(r)*2>=s.w+i.w*c+i.h*a||Ei(o)*2>=s.h+i.h*c+i.w*a}return!e(n,t)&&!e(t,n)}function Ns(n,t){if(Math.min(...pn(n,ka))<-1e-5)return"\u78B0\u5230\u573A\u5730\u8FB9\u754C";let e=t.find(i=>Ii(n,i));return e?"\u78B0\u5230"+$e[e.kind]:""}function Oh(n,t,e,i,s,r,o,a,c){let l=[ve(n)];for(let[h,u,d]of i)l.push({...lt("car",h,u),color:d});for(let[h,u]of s)l.push(lt("cone",h,u));for(let[h,u,d,f]of r)l.push(lt("wall",h,u,0,d,f));if(t)l.push(lt("curb",e*4.85,4,0,.26,24));else for(let h=-4;h<=4;h++)o.includes(h*3.1)||l.push(lt("bay",h*3.1,4.55));for(let h of t?[c.x]:o)l.push({...lt("bay",h,a[1],0,a[2],a[3]),target:h===c.x,shift:h===c.x?c.z-a[1]:0});return l}function Fs(n){let t=n.find(e=>e.kind==="bay"&&e.target);return t?{...Ae(t,t.side||0,t.shift||0),t:t.t,par:t.parallel||t.h>6,box:t}:null}function Pn(n,t,e,i=!1){let{kind:s,x:r,z:o,w:a,h:c,t:l}=t;n.save(),n.translate(r,o),n.rotate(-l);let h=(u,d,f,x,_)=>{n.fillStyle=_,n.fillRect(u-f/2,d-x/2,f,x)};if(n.lineWidth=Math.max(.065,1.3/e),s==="bay")t.target&&h(0,0,a,c,"#246c64"),n.strokeStyle=t.target?"#ffce54":"#9daebf",n.strokeRect(-a/2,-c/2,a,c),t.target&&(n.strokeStyle="#bbfff0",n.setLineDash([.24,.13]),n.strokeRect((t.side||0)-.9,(t.shift||0)-2.2,1.8,4.4),n.setLineDash([]),n.fillStyle="#e4fffa",n.font="bold .64px system-ui",n.textAlign="center",n.fillText("\u25B2",t.side||0,(t.shift||0)-1.15));else if(s==="ego"||s==="car"){n.fillStyle=s==="ego"?"#42afff":"#"+(t.color??15299656).toString(16).padStart(6,"0"),n.beginPath(),n.roundRect(-.9,-2.2,1.8,4.4,.3),n.fill(),h(0,-.94,1.47,.73,"#213548"),h(0,1.18,1.44,.5,"#213548");for(let u of[-1,1])h(.57*u,2,.43,.16,"#ff493b"),h(.57*u,-2,.42,.15,"white");n.fillStyle="#fff",n.textAlign="center",n.font="bold .58px system-ui",n.fillText("\u25B2",0,-.74)}else if(Ai(t))n.fillStyle=s==="post"?"#ffb634":"#bdcddd",n.beginPath(),n.arc(0,0,a/2,0,Math.PI*2),n.fill(),n.strokeStyle="#f8c050",n.stroke();else if(s==="bed")h(0,0,a,c,"#bcb7a2"),h(0,0,a*.82,c*.9,"#52945d");else if(s==="stop"){h(0,0,a,c,"#ffbf33");for(let u=-1;u<=1;u++)h(0,u*c*.34,a,c*.15,"#141d24")}else h(0,0,a,c,{cone:"#ff7736",wall:"#acbbca",pillar:"#ffb74b",line:"#ffffff",curb:"#e6bc69"}[s]);i&&(n.strokeStyle="#63eaff",n.lineWidth=2/e,n.strokeRect(-a/2-.12,-c/2-.12,a+.24,c+.24)),n.restore()}function is(n){let t=e=>e.kind==="bay"?0:e.kind==="line"?1:e.kind==="ego"?3:2;return[...n].sort((e,i)=>t(e)-t(i))}var Ci,Ri,Ei,$e,Fh,lt,Ai,ka,Li,ti=Je(()=>{({sin:Ci,cos:Ri,abs:Ei}=Math),$e={ego:"\u6211\u7684\u8F66",car:"\u65C1\u8F66",bay:"\u8F66\u4F4D",line:"\u6807\u7EBF",wall:"\u5899\u4F53",pillar:"\u7ACB\u67F1",curb:"\u8DEF\u6CBF",cone:"\u9525\u6876",round:"\u5706\u67F1",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"},Fh={ego:[1.8,4.4],car:[1.8,4.4],bay:[3.1,5.1],line:[.1,3],wall:[.24,4],pillar:[.65,.65],curb:[.25,6],cone:[.4,.4],round:[.65,.65],post:[.24,.24],stop:[.18,1.85],bed:[1.1,2.6]},lt=(n,t,e,i=0,s=Fh[n][0],r=Fh[n][1])=>({kind:n,x:t,z:e,t:i,w:s,h:r});Ai=n=>n.kind==="round"||n.kind==="post";ka=lt("bay",0,4,0,28,24),Li=n=>!["ego","line","bay"].includes(n.kind)});function ae(n,t,e){let i=Math.tan(e/1.5*Math.atan(.675))/2.7,s=n.t+t*i;return{x:n.x+(i?(Math.cos(n.t)-Math.cos(s))/i:t*Math.sin(s)),z:n.z+(i?(Math.sin(s)-Math.sin(n.t))/i:t*Math.cos(s)),t:s}}function Ke(n,t){let e=n.t-(t.t||0);return{...Xe(ve(n),{...t,t:t.t||0}),t:Math.atan2(Math.sin(e),Math.cos(e))}}function Er(n,t){return pn(n,t).every((i,s)=>i>=(t.minSides?.[s]??0)-1e-8)}function Ln(n,t){let e=Ke(n,t);return Math.abs(e.x)<.26&&Math.abs(e.z)<(t.par?.24:.22)&&Math.abs(e.t)<.055&&(!t.box||Er(ve(n),t.box))}function Bh(n,t){let{x:e,z:i}=Xe(n,t),s=i-1.1,r=n.t-t.t,o=Va(Math.atan2(Math.sin(r),Math.cos(r)));return Math.max(Math.hypot(e,s),o*4)+.95*Va(e+Math.sin(r)*Math.min(3,Va(s)*.55))+.45*o}function zh(n,t,e,i=5200){if(Ln(n,t))return[];let s=[],r=new Map;function o(c){let l=s.length;for(;l&&s[l-1>>1].rank>c.rank;)s[l]=s[l-1>>1],l=l-1>>1;s[l]=c}function a(){let c=s[0],l=s.pop();if(s.length){let h=0;for(;h*2+1<s.length;){let u=h*2+1;if(s[u+1]?.rank<s[u].rank&&u++,l.rank<=s[u].rank)break;s[h]=s[u],h=u}s[h]=l}return c}o({p:n,cost:0,rank:0});for(let c=0;s.length&&c<i;c++){let l=a();if(Ln(l.p,t)){let d=[];for(;l.prev;)d[0]?.wheel===l.wheel&&d[0].dir===l.dir?d[0].len+=l.len:d.unshift({wheel:l.wheel,dir:l.dir,len:l.len}),l=l.prev;return d}let h=[Math.round(l.p.x*5),Math.round(l.p.z*5),Math.round(l.p.t*18),l.dir].join();if(r.has(h))continue;r.set(h,!0);let u=Bh(l.p,t)<1.8?.26:.52;for(let d of[1,-1])for(let f of[0,1.5,-1.5,.75,-.75]){let x=l.p,_=!1;for(let p=0;p<3;p++)if(x=ae(x,u*d/3,f),e(x)){_=!0;break}if(_)continue;let m=l.cost+u+(l.dir&&d!==l.dir?2.1:0)+(l.prev&&f!==l.wheel?.36:0);o({p:x,cost:m,rank:m+1.55*Bh(x,t),dir:d,wheel:f,len:u,prev:l})}}return null}var Va,Di=Je(()=>{ti();Va=Math.abs});function kh(n){let t=rn.indexOf(n);return t<0?null:rn[t^1]}function Vh(n,t){let e=n===45||n===46,i=n===47||n===48,s=n%2===0,r=(d,f,x,_)=>t.push(lt("wall",d,f,0,x,_)),o=e?{x:0,z:6.1,t:0}:{x:0,z:5.6,t:0},a=(d,f)=>[d*1.5,f*Math.PI/45],c;if(e)t.push(lt("car",0,-.1),lt("car",0,10.1),lt("curb",1.51,4,0,.24,24)),r(-4.25,4,.2,24),c=[a(1,48),a(-1,11),a(1,-5),a(-1,16),a(1,-7),a(-1,9),[0,-.45]];else if(i)r(1.28,4.9,.2,5.4),r(-4.4,7.25,11.16,.2),r(0,-2.55,26,.2),t.push(lt("pillar",-1.85,2.45,0,.54,.54),lt("car",-2.55,5.05)),c=[a(-1,-16),a(1,55),a(-1,-19),[0,4.5]];else{r(0,-2.4,28,.2),r(0,7.35,28,.2);for(let d of[-4.6,-2.2,2.2,4.6])t.push(lt("car",d,4.5));c=[a(-1,-10),a(1,33),a(-1,-12),a(1,26),a(-1,-9),[0,3.4]]}let l=[...c].reverse().map(([d,f])=>[d,-f]);if(s){let d=e?lt("bay",0,5,0,2.4,5.8):lt("bay",i?-.18:0,4.5,0,i?2.6:2.4,5.3);return t.push(d),{p:o,path:[...l,[0,e?-2.5:-4]]}}let h=[0,e?1.8:-4],u=o;for(let[d,f]of[...l,[0,-h[1]]])u=ae(u,f,d);return{p:u,path:[h,...c]}}var rn,Ar=Je(()=>{ti();Di();rn=[43,44,45,46,47,48]});function ei(n){return Math.round(Math.abs(n)*1e3)/1e3+" \u5708"}function on(n){return ho(n)?Ha(n)+"\u6253\u6B7B":n?Ha(n)+"\u6253 "+ei(n):"\u5DF2\u56DE\u6B63"}function mn(n,t){let e=t-n;if(Math.abs(e)<.001)return"\u4FDD\u6301\u65B9\u5411";let i="\u5411"+Ha(e);return t?n*t>0&&Math.abs(t)<Math.abs(n)?i+"\u56DE "+ei(e):ho(t)?Math.abs(e)>=2?i+"\u6253 "+ei(e)+"\uFF0C\u6253\u6B7B":on(t):i+"\u6253 "+ei(e):i+"\u56DE "+ei(e)+"\uFF0C\u56DE\u6B63"}function Hh(n){let t=Math.abs(n);return t===0?100:(t>1?t-1:t)*100}function Gh(n){let t=Math.abs(n);return t?t<.5?"#67e6ef":t<1?"#64b5ff":t<1.5?"#ffcf52":"#ff856d":"#63ebaf"}var Ha,ho,Cr=Je(()=>{Ha=n=>n>0?"\u53F3":"\u5DE6";ho=n=>Math.abs(n)===1.5});function Ir(n,t,e=""){if(t!==10&&!e.includes("\u76F4\u89D2\u8F6C\u5F2F")&&!e.includes("\u7A84\u5DF7 \xB7 \u76F4\u89D2\u5F2F"))return null;let i=n.find(A=>A.kind==="ego"),s=n.find(A=>A.target);if(!i||!s)return null;let r=n.filter(A=>A.kind==="wall"&&A.h>A.w).sort((A,L)=>Math.abs(A.x)-Math.abs(L.x));if(r.length!==2)return null;let[o,a]=r,c=Math.sign(s.x-i.x),l=uo(c),h={x:o.x-c*o.w/2,z:o.z-o.h/2},u=Pi(i),d=u.z-s.z-4;if(d<=0)return null;let f=ae(u,-d,0),x=ae(f,-2*Math.PI,1.5*c),_=n.filter(Li);for(let A=0;A<=160;A++){let L=A<40?ae(u,-A*d/40,0):A<=120?ae(f,-(A-40)*Math.PI/40,1.5*c):ae(x,-(A-120)/8,0);if(Ns(ve(L),_))return null}let m=Ae(f,Ui.x,Ui.z),p=Rr(m.z-h.z),y=Rr(Math.abs(u.x-a.x)-a.w/2-.9),M=p>0?l+"\u4FA7\u5899\u89D2\u5728\u4F60\u80A9\u8180\u524D\u7EA6"+p+"\u5398\u7C73":p<0?"\u80A9\u8180\u521A\u8FC7"+l+"\u4FA7\u5899\u89D2\u7EA6"+-p+"\u5398\u7C73":"\u80A9\u8180\u4E0E"+l+"\u4FA7\u5899\u89D2\u9F50\u5E73",g="\u505C\u7A33\u540E"+l+"\u6253\u6B7B\uFF0C\u6162\u6162\u5F80\u524D\u5F00",I="\u8F66\u8EAB\u8DDF\u51FA\u53E3\u4E24\u4FA7\u7684\u5899\u5E73\u884C\u65F6\uFF0C\u505C\u7A33\u56DE\u6B63\uFF0C\u518D\u76F4\u8D70",C="\u8F66\u8EAB\u6446\u76F4\uFF0C"+uo(-c)+"\u4FA7\u8F66\u8EAB\u79BB\u5899\u7EA6"+y+"\u5398\u7C73";return{turn:f,out:x,corner:h,sign:c,hand:l,look:M,action:g,until:I,setup:C}}function Os(n,t){if(!n)return null;let e=Ga(t.t,n.out.t),i=Math.round(e*180/Math.PI);if(Ga(t.t,0)<.012&&Math.abs(t.x-n.turn.x)<.05){let r=Rr(t.z-n.turn.z);return r>4?"\u518D\u76F4\u884C\u7EA6"+r+"\u5398\u7C73\u5230\u793A\u8303\u6253\u65B9\u5411\u70B9":r>=-4?"\u5230\u6253\u65B9\u5411\u7684\u4F4D\u7F6E\u4E86\uFF0C\u505C\u7A33\u518D\u5411"+n.hand+"\u6253\u6B7B":"\u5DF2\u7ECF\u8FC7\u4E86\u793A\u8303\u6253\u65B9\u5411\u7684\u4F4D\u7F6E\uFF0C\u5148\u505C\u4E0B\u770B\u95F4\u8DDD"}if(e<.025)return"\u8F66\u8EAB\u5DF2\u548C\u51FA\u53E3\u5E73\u884C\uFF0C\u68C0\u67E5\u65B9\u5411\u76D8\u662F\u5426\u56DE\u6B63";let s=ae(n.turn,-4*t.t*n.sign,n.sign*1.5);return t.t*n.sign>0&&t.t*n.sign<Math.PI/2&&Cd(t,s)<.08?"\u8FD8\u5DEE\u7EA6"+i+"\xB0\u6446\u76F4\uFF0C\u6CE8\u610F"+n.hand+"\u540E\u8F6E\u548C"+uo(-n.sign)+"\u524D\u89D2":"\u5DF2\u504F\u79BB\u793A\u8303\u8DEF\u7EBF\uFF0C\u522B\u7167\u642C\u539F\u6765\u7684\u6253\u65B9\u5411\u70B9"}function Pr(n,t){if(n)return{\u4EC5\u9650\u672C\u6A21\u62DF\u8F66\u793A\u8303:n.setup,\u770B\u54EA\u91CC:n.look,\u600E\u4E48\u6253:n.action,\u4F55\u65F6\u56DE\u6B63:n.until,\u5F53\u524D:t?Os(n,t):void 0}}function Wh(n,t){let e=1/0,i="";for(let s of t){if(!["pillar","post","round","car","wall"].includes(s.kind))continue;let r=s.kind==="car"||s.kind==="wall"?[-1,1].flatMap(o=>[-1,1].map(a=>[o*s.w/2,a*s.h/2])):[[0,0]];for(let[o,a]of r){let c=Xe(Ae(s,o,a),n);if(Math.abs(c.x)<.95||Math.abs(c.x)>3.5)continue;let l=uo(c.x)+"\u4FA7"+(s.kind==="car"?"\u90BB\u8F66"+(a<0?"\u8F66\u5934":"\u8F66\u5C3E"):s.kind==="wall"?"\u5899\u89D2":$e[s.kind]+"\u4E2D\u5FC3");for(let[h,u]of[[Ui.z,"\u80A9\u8180"],[0,"\u540E\u8F6E\u4E2D\u5FC3"],[1.1,"\u8F66\u5C3E"]]){let d=c.z-h,f=Math.abs(d)+.08*Math.abs(c.x);Math.abs(d)>.65||f>=e||(e=f,i=Math.abs(d)<.04?u+"\u4E0E"+l+"\u9F50\u5E73":l+"\u5728"+u+(d<0?"\u524D":"\u540E")+"\u65B9\u7EA6"+Math.abs(Rr(d))+"\u5398\u7C73")}}}return i}function fo(n,t,e){if(!t||!e?.length)return;let i=t,s=0,r=n.find(o=>o.target);return e.map((o,a)=>{let c=i,l=mn(s,o.wheel),h=e[a+1];i=Ad(c,o),s=o.wheel;let u=r&&Ga(i.t,r.t)<.02;return{\u6BB5:a+1,\u8D77\u70B9\u53C2\u7167:Wh(c,n)||void 0,\u52A8\u4F5C:l+"\uFF0C"+(o.dir>0?"\u5012\u8F66":"\u524D\u8FDB")+"\u7EA6"+Rr(o.len)+"\u5398\u7C73",\u7ED3\u675F\u53C2\u7167:u?"\u8F66\u8EAB\u4E0E\u76EE\u6807\u65B9\u5411\u5E73\u884C":Wh(i,n)||void 0,\u5230\u70B9:h?(o.dir!==h.dir?"\u505C\u7A33\u6362\u6321\uFF0C":"")+mn(s,h.wheel):"\u505C\u8F66\u56DE\u6B63"}})}function Wa(n,t,e,i){let s=Ae(e,Ui.x,Ui.z);n.save(),n.lineWidth=Math.max(.055,2.5/i),n.strokeStyle="#ffe491",n.setLineDash([.18,.13]),n.beginPath(),n.moveTo(s.x,t.corner.z),n.lineTo(t.corner.x,t.corner.z),n.stroke(),n.beginPath(),n.moveTo(s.x,s.z),n.lineTo(s.x,t.corner.z),n.stroke(),n.setLineDash([]);for(let[r,o]of[[t.corner,"#ffca56"],[s,"#6cffe5"]])n.beginPath(),n.arc(r.x,r.z,Math.max(.16,6/i),0,2*Math.PI),n.fillStyle=o,n.fill(),n.strokeStyle="#142637",n.stroke();n.restore()}var Ui,Rr,uo,Ga,Ad,Cd,po=Je(()=>{ti();Di();Cr();Ui={x:-.28,z:-1.6},Rr=n=>Math.round(n*100),uo=n=>n>0?"\u53F3":"\u5DE6",Ga=(n,t)=>Math.abs(Math.atan2(Math.sin(n-t),Math.cos(n-t))),Ad=(n,t)=>ae(n,t.dir*t.len,t.wheel),Cd=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z)});async function Id(n,t,e,i){let s=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},stream:!0,max_tokens:550,messages:[{role:"system",content:Rd},...t]})});if(!s.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u66F4\u6362",402:"DeepSeek \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"}[s.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");if(s.headers.get("content-type")?.includes("application/json")){i((await s.json()).choices?.[0]?.message?.content||"");return}let r=s.body.getReader(),o=new TextDecoder,a="",c=!1;try{for(;;){let{value:l,done:h}=await r.read();a+=o.decode(l,{stream:!h});let u=a.split(`
`);a=h?"":u.pop();for(let d of u){if(!d.startsWith("data:"))continue;let f=d.slice(5).trim();if(f==="[DONE]")return;if(!f)continue;let x=JSON.parse(f).choices?.[0];x?.delta?.content&&i(x.delta.content),x?.finish_reason&&(c=!0)}if(h)break}if(!c)throw Error("\u56DE\u7B54\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5")}finally{r.cancel().catch(()=>{})}}function Xh({getKey:n,settings:t,pause:e,snapshot:i}){let s=gn("chat"),r=gn("chatLog"),o=gn("question"),a=gn("sendQuestion"),c=[],l=null;function h(){let m=!!l;a.textContent=m?"\u505C\u6B62":"\u53D1\u9001",o.readOnly=m,gn("chatKey").textContent=n()?"\u5BC6\u94A5\u8BBE\u7F6E":"\u914D\u7F6E\u5BC6\u94A5",gn("chatPrivacy").textContent=n()?"\u53D1\u9001\u65F6\u5C06\u95EE\u9898\u3001\u5F53\u524D\u8F66\u51B5\u3001\u8FD1\u671F\u64CD\u4F5C\u548C\u6700\u8FD1 4 \u8F6E\u5BF9\u8BDD\u53D1\u7ED9 DeepSeek\uFF0C\u53EF\u80FD\u6536\u8D39\u3002":"\u5148\u914D\u7F6E DeepSeek \u5BC6\u94A5\u5373\u53EF\u63D0\u95EE\uFF0C\u65E0\u9700\u5F00\u542F\u81EA\u52A8\u8BB2\u89E3\u3002\u5BC6\u94A5\u4EC5\u5728\u672C\u9875\u5185\u5B58\u4E2D\u4FDD\u5B58\u3002"}function u(m,p){let y=document.createElement("p");return y.className=p,y.textContent=m,r.append(y),r.scrollTop=r.scrollHeight,y}function d(m="\u5DF2\u505C\u6B62\u56DE\u7B54"){if(!l)return;let{controller:p,question:y,reply:M}=l;l=null,p.abort(),M.textContent=(M.textContent&&M.dataset.started?M.textContent+`
`:"")+m,o.value=y,h()}function f(m,p){let y=p.split(/\n+/).map(M=>M.replace(/\*\*/g,"").trim()).filter(Boolean);if(!(y.length!==3||!y.every(M=>/^(看哪儿|怎么打|何时回正)/.test(M)))){m.replaceChildren();for(let M of y){let[,g,I]=M.match(/^(看哪儿|怎么打|何时回正)[：:， ]*(.*)$/),C=document.createElement("span"),A=document.createElement("b");C.className="guideRow",A.textContent=g,C.append(A,I),m.append(C)}r.scrollTop=r.scrollHeight}}function x(){d(),c=[],r.replaceChildren(),o.value=""}function _(){x(),s.open&&s.close()}gn("askCoach").onclick=()=>{e(),h(),gn("chatScene").textContent=i().\u5F53\u524D,s.showModal(),r.scrollTop=r.scrollHeight},gn("chatBack").onclick=()=>s.close(),s.addEventListener("close",()=>d()),gn("chatKey").onclick=()=>{d(),t()},gn("settings").addEventListener("close",h),gn("chatClear").onclick=x;for(let m of gn("quickQuestions").children)m.onclick=()=>{l||(o.value=m.textContent,o.focus())};return gn("askForm").onsubmit=async m=>{if(m.preventDefault(),l){d();return}let p=o.value.trim();if(!p){o.focus();return}if(!n()){t();return}let y=i(),M={role:"user",content:JSON.stringify({...y,\u95EE\u9898:p})};u(p,"mine"),o.value="";let g=u("\u6559\u7EC3\u6B63\u5728\u56DE\u7B54\u2026","theirs"),I=new AbortController,C=l={controller:I,question:p,reply:g};h();let A="",L=setTimeout(()=>{l===C&&d("\u7B49\u5F85\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5")},3e4);try{if(await Id(n(),[...c,M],I.signal,w=>{l===C&&(A+=w,g.dataset.started="1",g.textContent=A,r.scrollTop=r.scrollHeight)}),l!==C)return;if(!A.trim())throw Error("\u6CA1\u6709\u6536\u5230\u56DE\u7B54\uFF0C\u8BF7\u91CD\u8BD5");f(g,A),c=[...c,M,{role:"assistant",content:A}].slice(-8)}catch(w){l===C&&d(w instanceof TypeError||w instanceof SyntaxError?"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5":w.message)}finally{clearTimeout(L),l===C&&(l=null,h())}},{reset:_,stop:d}}var gn,Rd,qh=Je(()=>{gn=n=>document.getElementById(n),Rd="\u4F60\u662F\u5750\u5728\u526F\u9A7E\u5E26\u65B0\u624B\u7684\u8001\u53F8\u673A\u3002\u53EA\u804A\u6A21\u62DF\u9A7E\u9A76\uFF0C\u7528\u5927\u767D\u8BDD\uFF0C\u5148\u7B54\u5F53\u524D\u95EE\u9898\u3002\u95EE\u8F6C\u5411\u6216\u64CD\u4F5C\u5C31\u5206\u4E09\u884C\uFF0C\u6BCF\u884C\u4E00\u53E5\uFF0C\u4EE5\u201C\u770B\u54EA\u513F\u201D\u201C\u600E\u4E48\u6253\u201D\u201C\u4F55\u65F6\u56DE\u6B63\u201D\u5F00\u5934\u3002\u6307\u51FA\u80FD\u770B\u5230\u7684\u5899\u89D2\u3001\u8F66\u89D2\u3001\u67F1\u5B50\u548C\u8EAB\u4F53\u53C2\u7167\uFF0C\u907F\u514D\u53EA\u8BF4\u8F66\u5934\u6307\u5411\u8F66\u4F4D\u3002\u53EA\u6309\u6700\u65B0\u5FEB\u7167\u3001\u672C\u5730\u63D0\u793A\u548C\u5F53\u524D\u5EFA\u8BAE\u8DEF\u7EBF\u8BF4\uFF0C\u793A\u8303\u4EC5\u9002\u7528\u4E8E\u76F8\u540C\u8D77\u70B9\u548C\u65B9\u5411\uFF0C\u5DF2\u504F\u79BB\u65F6\u4E0D\u80FD\u7167\u642C\u3002\u4E0D\u8981\u628A\u6CBF\u8F66\u8EAB\u7684\u524D\u540E\u8DDD\u79BB\u8BF4\u6210\u6A2A\u5411\u95F4\u8DDD\u3002\u6CA1\u6709\u6570\u636E\u5C31\u8BF4\u65E0\u6CD5\u5B9A\u70B9\uFF0C\u7ED9\u51FA\u8BE5\u68C0\u67E5\u7684\u4F4D\u7F6E\u3002\u4E0D\u7F16\u9020\u70B9\u4F4D\uFF0C\u4E0D\u4FDD\u8BC1\u4E00\u628A\u8FC7\u3002\u6253\u5230\u5E95\u53EB\u5DE6\u6253\u6B7B\u6216\u53F3\u6253\u6B7B\uFF0C\u56DE\u6B63\u76F4\u63A5\u8BF4\u56DE\u6B63\uFF0C\u5176\u4ED6\u89D2\u5EA6\u7528\u6570\u5B57\u5708\u6570\u3002\u76F2\u7EC3\u53EA\u8BF4\u5224\u65AD\u65B9\u6CD5\uFF0C\u4E0D\u900F\u9732\u5177\u4F53\u70B9\u4F4D\u3002\u7EAF\u6587\u672C\uFF0C\u9650120\u5B57\u3002"});function ss(n,t=!1,e=1){let i=[],s=(c,l,h,u)=>i.push(lt("wall",c,l,0,h,u)),r,o;if(rn.includes(n))({p:r,path:o}=Vh(n,i));else if(n>=2&&n<=4)r={x:0,z:6.6-8*Math.sin(xn)-Bs*Math.cos(xn)-1.75,t:0},o=[[0,1.75],[1.5,4*xn],[0,Bs],[-1.5,4*xn]],n!==3&&i.push(lt("car",3.25,n===2?-1.05:11.6)),i.push(lt("curb",4.85,4,0,.26,24));else if(n===0||n===1)r={x:0,z:6.6-8*Math.sin(xn)-Bs*Math.cos(xn)-1.75,t:0},o=[[0,1.75],[1.5,4*xn],[0,Bs],[-1.5,4*xn],[0,-.85]],i.push(lt("car",3.25,-.88),lt("car",3.25,10.15),lt("curb",4.66,4,0,.26,24)),n===0&&i.push(lt("bed",-2.65,4,0,1.1,24));else if(n===5){r={x:5.75,z:-.3,t:-ce/2},o=[[0,1.75],[1.5,2*ce],[0,1.9]];for(let c of[-2.4,2.4])i.push(lt("car",c,4.55),lt("bay",c,4.5,0,2.4,5.3));s(0,-2.6,28,.24),s(0,7.42,28,.24)}else if(n===22||n===42){let c=(u,d)=>{let f=2.7/Math.tan(u/1.5*Math.atan(.675));return f*Math.acos(1-d/(2*f))},l=c(.5,.48),h=c(.75,1.56);r={x:-.3,z:14.55,t:0},o=[[-.5,-l],[.5,-l],[0,-5.69],[.75,-h],[-.75,-h],[0,-.69]];for(let u of[-2.52,2.52])s(u,4,.2,24);if(i.push(lt("car",1.27,6.7),lt("car",-1.27,-5,ce)),n===42){s(0,-7.8,4.84,.2);for(let[u,d]of o)r=ae(r,d,u);o=o.reverse().map(([u,d])=>[u,-d])}}else if(n===39){let c=2.7/Math.tan(.5*Math.atan(.675)),l=c*Math.acos(1-2.35/(2*c));r={x:0,z:1.25,t:0},o=[[0,1.1],[.75,l],[-.75,l],[0,.65]],s(-1.82,4,.2,24),s(1.42,-2.95,.2,10.1),s(3.66,7.6,.2,11),s(2.44,13.2,2.64,.2),i.push(lt("car",0,-5.35,ce))}else if(n===40){r={x:0,z:7.7,t:0},o=[[0,-3],...[-10,37,-10,25,-8].map(c=>[Math.sign(c)*1.5,c*ce/45]),[0,5.4]];for(let[c,l]of[...o].reverse())r=ae(r,-l,c);s(0,-2.35,26,.2);for(let c of[-1,1])s(c*7.15,2.5,11.7,.2),s(c*1.4,5.8,.2,6.4);s(0,9.15,3,.3)}else if(n===41){r={x:0,z:6.1,t:0},o=[[0,1.8],[1.5,48*ce/45],[-1.5,37*ce/45],[1.5,-5*ce/45],[-1.5,6*ce/45],[0,-.55]];for(let[c,l]of[...o].reverse())r=ae(r,-l,c);i.push(lt("car",0,-.2),lt("car",0,10.2),lt("curb",1.44,4,0,.24,24)),s(-4.82,4,.2,24)}else if([14,23,25,33,34,35,38].includes(n)){let c=n===34,l=n===14;o=[[0,-3],[-1.5,-ce],[1.5,ce],[0,4.8]],c&&(o=[[0,3],[-1.5,2*ce],[0,4.8]]),n===35&&(o=[[0,-2],[-1.5,-ce/3],[1.5,ce],[-1.5,-2*ce/3],[0,5.85]]),n===38&&(o=[[-1.5,-1.5],[0,3.4]]),n===25&&(o=[[0,2.2],[1.5,2*ce],[0,4.8]]),l&&(o=[[0,-2],[-1.5,-ce],[1.5,ce],[0,5.6]]),r={x:0,z:5.6,t:0};for(let[u,d]of[...o].reverse())r=ae(r,-d,u);let h={14:2.55,23:2.62,25:2.23,33:2.4,34:2.35,35:3.05,38:3.35}[n];if(i.push(lt("car",-h,l?4.8:4.55)),c?s(1.46,1,.32,14):i.push(lt("car",l?2.65:n===38?2.85:2.28,n===25?4.2:l?4.8:4.55)),l)for(let u of[-1.51,1.51])i.push(lt("pillar",u,2.1));n===35&&s(0,-3.92,26,.25),[25,33,34].includes(n)&&s(0,-5.48,28,.25),l&&s(0,-6.2,28,.25),n===38&&i.push(lt("pillar",-2.05,4.9)),s(0,7.35,20,.25)}else if(n===36)r={x:3.25,z:6.6,t:0},o=[[0,1.25],[-1.5,-4*xn],[0,-Bs],[1.5,-4*xn],[0,-1.75]],i.push(lt("car",3.25,.32),lt("car",3.25,11.5),lt("curb",4.85,4,0,.26,24));else if(n===37){r={x:0,z:3.45,t:ce},o=[[0,2.9],[1.5,2*ce],[0,-3.2]];for(let c of[-2.85,2.65])i.push(lt("car",c,c>0?4.95:4.55));i.push(lt("car",-3.6,-5.6,ce/2)),s(0,7.35,20,.25)}else if(n===31)r={x:3.25-16*(1-Math.cos(.94/4)),z:6.6,t:0},o=[[1.5,-.94],[-1.5,-.94],[1.5,.94],[-1.5,.94]],i.push(lt("car",3.25,-1.05),lt("car",3.25,11.6),lt("curb",4.85,4,0,.26,24));else if(n===17||n===18||n===32){let c=n===18?-1:1,l=n===32?-1:1;r={x:0,z:4-4*c,t:l*c*.16},o=[[-.75*l,c*.16*2.7/Math.tan(.5*Math.atan(2.7/4))],[0,c*3]],i.push(lt("line",1.55,4,0,.1,17),lt("line",-1.55,4,0,.1,17))}else if(n===19||n===27){if(r={x:0,z:-1,t:0},o=[[0,6.1]],n===27)i.push(lt("pillar",1.53,2),lt("wall",0,7,Math.PI/2,.2,8));else if(i.push(lt("car",-3,4),lt("car",3,4)),n===19)for(let c of[-1.55,1.55])i.push(lt("line",c,3,0,.1,16))}else if(n===20){let c=ss(7);return c.items.push(lt("pillar",-1.62,2.3),lt("pillar",1.62,2.3),lt("wall",0,7.5,0,11,.3)),c}else if(n===21||n===26)if(r={x:0,z:10,t:0},o=[[0,-7]],n===26)i.push(lt("car",0,-3.7));else{s(0,-1.5,10,.3);for(let c of[-2.1,2.1])i.push(lt("curb",c,4,0,.2,16))}else if(n===24)r={x:0,z:11,t:0},o=[[-1.5,-2.4],[1.5,-2.4],[0,-7]],s(-3.62,4,.25,23),i.push(lt("car",1.96,.4,ce/2)),s(1.39,9,.2,10);else if(n===28||n===29){let c=n===28?1:-1;r={x:-c*.46,z:6,t:0};let l=4*Math.acos(1-.46/8);o=[[c*1.5,-l],[-c*1.5,-l],[0,8*Math.sin(l/4)]],i.push(lt("car",-3.1,4.9),lt("car",3.1,4.9))}else if(n===30){let c=ss(9);return c.items.push(lt("pillar",1.42,4.85)),c}else if(n===13||n===16){let l=-1.5*Math.atan(.3552631578947369)/Math.atan(.675);r={x:7.6,z:5,t:0},o=[[0,-1],[l,-7.6*ce*1.5],[0,-9]];for(let h=-3;h<72;h++){let u=(h+.5)*ce/48;for(let d of[5.35,10.25])i.push(lt("wall",d*Math.cos(u),4-d*Math.sin(u),u,.24,d*ce/48+.035))}for(let h of[9.35,14.25])s(6.95,h,13.9,.24);s(13.9,11.8,.2,5)}else{if(n===15)return ss(9,!0);if(n===8)r={x:3.25,z:6.6,t:0},o=[[-1.5,-4*xn],[0,-Bs],[1.5,-4*xn],[0,-1.75]],i.push(lt("car",3.25,-1.05),lt("car",3.25,11.6),lt("curb",4.85,4,0,.26,24));else if(n===11){r={x:2.1,z:10,t:0},o=[[0,-3],...[-58,22,-20,22,-58].map(c=>[Math.sign(c)*1.5,c*ce/45]),[0,-4]];for(let c of[-3.5,3.5])s(c,4,.3,24)}else if(n===10)r={x:-4,z:10,t:0},o=[[0,-4],[1.5,-2*ce],[0,-5]],s(-5.35,7,.24,17),s(3,-.26,16.46,.24),s(-1.98,10,.24,12),s(6.07,4,15.86,.24);else if(n===9||n===7){r=n===9?{x:0,z:5.65,t:0}:{x:6,z:.55,t:ce/2},o=n===9?[[0,-1.1],[1.5,-2*ce],[0,-3]]:[[0,-2],[1.5,-2*ce],[0,-1.1]];for(let c of[-3.1,3.1])i.push(lt("car",c,4.8))}else if(n===6||n===12){let c=n===6?1:-1,l=ce/3,h=e*(-ce/2+c*l);o=[[0,c*2.5],[e*1.5,c*4*l],[0,c*(c===1?3.6:1.5)]],r=Pi(lt("ego",0,4,h));for(let[u,d]of[...o].reverse())r=ae(r,-d,u);for(let u of[-1,1]){let d=n===6?2.52:2.78,f=u*d/Math.sin(l);i.push(lt("bay",f,4,h,d,5.3),lt("car",f,4,h))}for(let u of[n===6?-2.5:-1.7,6.8])i.push(lt("curb",0,u,0,26,.22))}else throw new RangeError("Unknown course "+n)}t&&s(0,-2,20,.25),i.push(ve(r));for(let[c,l]of o)r=ae(r,l,c);let a=ve(r);if(i.push({...lt("bay",a.x,a.z,a.t),target:!0}),[10,11,22,24,39,40,42].includes(n)&&(i.at(-1).w=2.3),(n===43||n===45)&&(i.at(-1).w=2.4,i.at(-1).h=n===43?5.3:5.8),n===47&&Object.assign(i.at(-1),{x:-.18,side:.18,w:2.6,h:5.3,minSides:[.38,.12]}),[44,46,48].includes(n)&&(i.at(-1).w=2.2),n===39&&(i.at(-1).w=2.04),n>=2&&n<=4&&Object.assign(i.at(-1),{w:2.8,h:7}),n===45&&(i.at(-1).parallel=!0),n===41&&(i.at(-1).w=2.4,i.at(-1).h=6),n===31&&(i.at(-1).w=2.8,i.at(-1).h=7),[14,23,33,34,35,38].includes(n)&&(i.at(-1).w=2.6),[5,6,12,25,33,35].includes(n)&&(i.at(-1).w=2.4,i.at(-1).h=5.3),n===23&&(i.at(-1).x=-.25,i.at(-1).side=.25),n===25&&(i.at(-1).unmarked=!0),(n===0||n===1)&&(i.at(-1).w=2.4,i.at(-1).h=6.6),e<0&&(n<=5||Yh(n)||hi.includes(n))){for(let c of i)c.x=-c.x,c.t=-c.t;o=o.map(([c,l])=>[-c,l])}return{items:i,path:o.map(([c,l])=>({wheel:c,len:Math.abs(l),dir:Math.sign(l)}))}}function Zh(n,t,e,i,s){let r=t,o=.22,a;for(let c=0;c<e.length;c++){let l=e[c],h=Math.ceil(l.len/.04);for(let u=0;u<=h;u++){let d=Math.hypot(r.x-n.x,r.z-n.z)+2*Math.abs(r.t-n.t);d<o&&(o=d,a=[{...l,len:l.len*(1-u/h)},...e.slice(c+1)].filter(f=>f.len>.025)),u<h&&(r=ae(r,l.dir*l.len/h,l.wheel))}}if(!a)return null;r=n;for(let c of a){let l=Math.ceil(c.len/.065);for(let h=0;h<l;h++)if(r=ae(r,c.dir*c.len/l,c.wheel),s(r))return null}return Ln(r,i)?a.map(c=>({...c})):null}var ce,xn,Bs,hi,Yh,mo,rs,os,Lr=Je(()=>{Ar();ti();Di();ce=Math.PI,xn=40*ce/180,Bs=(3.25-8*(1-Math.cos(xn)))/Math.sin(xn),hi=[10,22,42,39,40,11,41],Yh=n=>rn.includes(n)&&n<=46,mo=n=>n<=6||n===12||Yh(n)||hi.includes(n),rs=(n,t,e)=>e<0&&mo(t)?n.replace(/[左右]/g,i=>i==="\u5DE6"?"\u53F3":"\u5DE6"):n,os=[["\u4FA7\u65B9\u4F4D","\u5DE6\u4FA7\u82B1\u575B \xB7 \u7A84\u8DEF","\u53F3\u4FA7\u524D\u540E\u5939\u8F66\u3002\u8F66\u5C3E\u5207\u5165\u65F6\u770B\u5DE6\u524D\u89D2\u4E0E\u82B1\u575B\uFF0C\u53CD\u6253\u65F6\u770B\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u7A84\u8DEF"],["\u4FA7\u65B9\u4F4D","\u524D\u540E\u5939\u8F66","\u5224\u65AD\u5F00\u59CB\u8F6C\u5411\u7684\u4F4D\u7F6E\uFF0C\u7559\u51FA\u8F66\u5934\u6446\u52A8\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5355\u8F66\u53C2\u7167","\u5148\u7EC3\u7ED5\u8FC7\u524D\u8F66\u7684\u8F66\u5C3E\uFF0C\u518D\u89C2\u5BDF\u8F66\u8EAB\u4E0E\u8DEF\u6CBF\u662F\u5426\u5E73\u884C\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u7A7A\u4F4D\u9760\u8FB9","\u89C2\u5BDF\u4E24\u4FA7\u540E\u89C6\u955C\uFF0C\u719F\u6089\u8F6C\u5411\u3001\u56DE\u6B63\u3001\u53CD\u6253\u7684\u987A\u5E8F\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u4EC5\u6709\u540E\u8F66","\u7559\u610F\u8F66\u5C3E\u4E0E\u540E\u8F66\u7684\u8DDD\u79BB\uFF0C\u522B\u53EA\u987E\u7740\u770B\u8DEF\u6CBF\u3002","\u57FA\u7840"],["\u5165\u5E93","\u5782\u76F4\u5012\u5E93","\u8F66\u4F4D\u5BBD 2.4 \u7C73\uFF0C\u5BF9\u9762\u6709\u5899\u3002\u76F4\u9000\u540E\u8F6C\u5F2F\uFF0C\u770B\u8FD1\u4FA7\u90BB\u8F66\u548C\u5916\u6446\u7684\u8F66\u5934\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u659C\u5217\u5012\u5E93","\u4E24\u4FA7\u90BB\u8F66\u95F4\u8DDD\u6709\u9650\u3002\u4ECE\u901A\u9053\u76F4\u9000\uFF0C\u5224\u65AD\u5411\u53F3\u6253\u65B9\u5411\u7684\u65F6\u673A\u3002\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u5012\u5165\u4E24\u8F66\u4E4B\u95F4\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u8F66\u5934\u9A76\u5165","\u524D\u8FDB\u9A76\u5165\u5782\u76F4\u8F66\u4F4D\uFF0C\u63A7\u5236\u5185\u4FA7\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u8DDD\u79BB\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4FA7\u65B9\u4F4D\u51FA\u5E93","\u5148\u786E\u8BA4\u5468\u56F4\u73AF\u5883\uFF0C\u518D\u89C2\u5BDF\u524D\u8F66\u8F66\u5C3E\uFF0C\u5206\u6BB5\u8F6C\u51FA\u5E76\u56DE\u5230\u8F66\u9053\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4E24\u8F66\u4E4B\u95F4\u51FA\u5E93","\u5411\u524D\u5F00\u51FA\u8F66\u4F4D\uFF0C\u7B49\u540E\u8F6E\u6709\u8DB3\u591F\u7A7A\u95F4\u518D\u8F6C\u5F2F\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","3.13 \u7C73\u7A84\u5DF7 \xB7 \u76F4\u89D2\u5F2F","\u8FC7\u76F4\u89D2\u8DEF\u53E3\u65F6\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u4E5F\u8981\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u51FA\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","6.7 \u7C73\u8DEF\u5BBD \xB7 \u591A\u628A\u6389\u5934","\u4E24\u5899\u4E4B\u95F4\u65E0\u6CD5\u4E00\u628A\u6389\u5934\u3002\u793A\u8303\u5206\u4E94\u6BB5\u4EA4\u66FF\u524D\u8FDB\u3001\u5012\u8F66\u3002\u6BCF\u6B21\u5148\u786E\u8BA4\u54EA\u4E00\u7AEF\u4F59\u91CF\u5C0F\uFF0C\u518D\u505C\u7A33\u6362\u5411\u3002","\u6311\u6218"],["\u5165\u5E93","\u659C\u5217\u6B63\u5165","\u6CBF\u901A\u9053\u524D\u8FDB\uFF0C\u5411\u53F3\u8F6C\u5165\u659C\u4F4D\u3002\u7559\u610F\u53F3\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u5BF9\u6B63\u540E\u56DE\u6B63\u3002","\u8FDB\u9636"],["\u5730\u4E0B\u8F66\u5E93","\u5546\u573A\u87BA\u65CB\u4E0B\u5761","\u6CBF\u5DE6\u5F2F\u4E0B\u884C 270\xB0\uFF0C\u9760\u8FD1\u51FA\u53E3\u65F6\u56DE\u6B63\uFF0C\u9A76\u5165 B2 \u7EC8\u70B9\u6846\u3002\u6CE8\u610F\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u53CC\u67F1\u5939\u4F4D","\u4ECE\u901A\u9053\u6446\u5934\uFF0C\u5012\u8FDB\u4E24\u67F1\u4E4B\u95F4\u3002\u5148\u770B\u8FD1\u67F1\uFF0C\u518D\u770B\u53E6\u4E00\u4FA7\u8F66\u89D2\uFF0C\u6700\u540E\u68C0\u67E5\u540E\u5899\u3002","\u8FDB\u9636"],["\u5730\u4E0B\u8F66\u5E93","\u5C3D\u5934\u9760\u5899\u51FA\u5E93","\u9A76\u51FA\u4E24\u8F66\u4E4B\u95F4\u7684\u8F66\u4F4D\uFF0C\u907F\u5F00\u524D\u5899\uFF0C\u53F3\u8F6C\u8FDB\u5165\u901A\u9053\u3002","\u8FDB\u9636"],["\u697C\u9876\u8F66\u573A","\u87BA\u65CB\u4E0A\u5761 \xB7 \u697C\u9876\u505C\u8F66","\u4ECE\u6709\u9876\u5F2F\u9053\u5411\u4E0A\u7ED5\u884C 270\xB0\uFF0C\u9A76\u5165\u9732\u5929\u5C42\u3002\u51FA\u53E3\u56DE\u6B63\u540E\u505C\u5165 RF \u8F66\u4F4D\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u5DE6 \xB7 \u5012\u8F66\u8C03\u76F4","\u6BD4\u8F83\u53F3\u4FA7\u524D\u540E\u89D2\u5230\u8FB9\u7EBF\u7684\u8DDD\u79BB\u3002\u8F66\u5934\u504F\u5DE6\u65F6\uFF0C\u5012\u8F66\u5411\u5DE6\u4FEE\u6B63\uFF0C\u63A5\u8FD1\u5E73\u884C\u65F6\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u53F3 \xB7 \u524D\u8FDB\u8C03\u76F4","\u8F66\u5934\u504F\u53F3\u65F6\uFF0C\u5728\u6709\u7A7A\u95F4\u7684\u60C5\u51B5\u4E0B\u5411\u5DE6\u524D\u8FDB\u4FEE\u6B63\u3002\u8FB9\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8C03\u955C \xB7 \u95E8\u628A\u624B\u53C2\u7167","\u70B9\u300C\u8F85\u52A9\u300D\u8BD5\u8C03\u5DE6\u53F3\u955C\u3002\u524D\u95E8\u628A\u624B\u4E3A\u9EC4\uFF0C\u540E\u95E8\u628A\u624B\u4E3A\u767D\u3002\u770B\u628A\u624B\u548C\u8FB9\u7EBF\u7684\u76F8\u5BF9\u53D8\u5316\uFF0C\u518D\u7528\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u67F1\u4F4D\u8F66\u5934\u6B63\u5165","\u524D\u8FDB\u7ED5\u8FC7\u67F1\u89D2\u518D\u6446\u6B63\uFF0C\u7559\u610F\u5185\u4FA7\u540E\u8F6E\u3002","\u6311\u6218"],["\u5165\u5E93","\u4E0A\u5761\u505C\u8F66","\u6CBF\u5761\u9762\u9A76\u5165\u8F66\u4F4D\uFF0C\u63A7\u5236\u524D\u6760\u4E0E\u5899\u7684\u8DDD\u79BB\u3002\u53EA\u7EC3\u4F4D\u7F6E\uFF0C\u4E0D\u6A21\u62DF\u624B\u5239\u548C\u6E9C\u8F66\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","\u8001\u5C0F\u533A \xB7 \u4EA4\u9519\u505C\u8F66","\u53F3\u4FA7\u7B2C\u4E00\u8F86\u8F66\u6321\u8DEF\uFF0C\u524D\u65B9\u5DE6\u4FA7\u53C8\u505C\u4E86\u4E00\u8F86\u3002\u5148\u4ECE\u5DE6\u8FB9\u8FC7\uFF0C\u7B49\u8F66\u5C3E\u8BA9\u5F00\u518D\u5411\u53F3\u9519\u4F4D\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u4E0E\u5899\u3002","\u6311\u6218"],["\u5165\u5E93","\u9A7E\u9A76\u4FA7\u5F00\u95E8\u4F59\u91CF","\u8F66\u4F4D\u5DE6\u4FA7\u6709\u90BB\u8F66\uFF0C\u5C1D\u8BD5\u628A\u8F66\u505C\u5F97\u7A0D\u9760\u53F3\u3002\u5230\u4F4D\u540E\u6838\u5BF9\u9A7E\u9A76\u4FA7\u7A7A\u9699\uFF0C\u5B9E\u9645\u5F00\u95E8\u8FD8\u53D7\u8F66\u95E8\u5C3A\u5BF8\u5F71\u54CD\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8F66\u5E93\u53E3\u88AB\u6321","\u51FA\u53E3\u53F3\u4FA7\u88AB\u6A2A\u505C\u8F66\u8F86\u5360\u7528\uFF0C\u5148\u5411\u5DE6\u504F\u79FB\u518D\u56DE\u6B63\uFF0C\u901A\u8FC7\u7F3A\u53E3\u3002","\u6311\u6218"],["\u5165\u5E93","\u65E0\u6807\u7EBF\u505C\u8F66","\u5BF9\u7167\u4E24\u8F86\u90BB\u8F66\u7684\u65B9\u5411\u548C\u8F66\u5C3E\uFF0C\u5728\u4E2D\u95F4\u5012\u5165\u3002\u7EC3\u4E60\u65F6\u9690\u85CF\u8F66\u4F4D\uFF0C\u590D\u76D8\u65F6\u663E\u793A\u53C2\u8003\u6846\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u786E\u8BA4\u8F66\u8DDD \xB7 \u524D\u4FDD\u9669\u6760","\u6162\u901F\u63A5\u8FD1\u524D\u8F66\u3002\u5148\u4F30\u8BA1\u4E24\u8F66\u4FDD\u9669\u6760\u4E4B\u95F4\u7684\u95F4\u9699\uFF0C\u505C\u8F66\u70B9\u300C\u6D4B\u8DDD\u300D\u6838\u5BF9\u3002\u753B\u9762\u4E2D\u7684\u673A\u76D6\u8FB9\u7F18\u4E0D\u80FD\u4EE3\u8868\u524D\u6760\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u969C\u788D\u7269\u6D4B\u8DDD","\u53F3\u4FA7\u6709\u7ACB\u67F1\uFF0C\u540E\u65B9\u6709\u5899\u3002\u8BD5\u7740\u5224\u65AD\u6700\u8FD1\u7684\u969C\u788D\u5728\u54EA\u4E00\u4FA7\uFF0C\u505C\u8F66\u540E\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u53F3\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u5DE6\u3002\u524D\u8FDB\u5411\u53F3\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u5DE6\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u53F3\u3002\u524D\u8FDB\u5411\u5DE6\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8D34\u67F1\u51FA\u5E93","\u53F3\u4FA7\u6709\u67F1\uFF0C\u5148\u76F4\u884C\u8BA9\u540E\u8F6E\u901A\u8FC7\u67F1\u4F4D\uFF0C\u518D\u5411\u53F3\u8F6C\u51FA\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5165\u4F4D\u540E \xB7 \u53F3\u8FB9\u8FD8\u5F88\u7A7A","\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u79BB\u53F3\u4FA7\u8DEF\u6CBF\u8FD8\u8FDC\u3002\u5148\u770B\u524D\u540E\u7A7A\u9699\uFF0C\u518D\u5206\u4E24\u6B21\u5411\u53F3\u632A\uFF0C\u6BD4\u8F83\u6BCF\u4E00\u6B65\u79BB\u8DEF\u6CBF\u7684\u8DDD\u79BB\u3002","\u7EA0\u504F"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5DE6\u540E\u89D2\u592A\u8FD1 \xB7 \u9000\u8F66\u8C03\u76F4","\u5DE6\u540E\u89D2\u7A84\u3001\u5DE6\u524D\u89D2\u5BBD\u3002\u786E\u8BA4\u5DE6\u524D\u89D2\u6709\u7A7A\u95F4\uFF0C\u5411\u53F3\u5C0F\u6253\u5012\u8F66\uFF0C\u524D\u540E\u95F4\u8DDD\u63A5\u8FD1\u65F6\u56DE\u6B63\u3002","\u7EA0\u504F"],["\u5165\u5E93","\u4E24\u8F66\u4E4B\u95F4 \xB7 \u659C\u6446\u5012\u5E93","\u4ECE\u901A\u9053\u9A76\u8FD1\u53F3\u4FA7\u7A7A\u4F4D\u3002\u5148\u627E\u80FD\u6446\u5F00\u8F66\u5934\u7684\u4F4D\u7F6E\uFF0C\u518D\u505C\u7A33\u6362\u6321\u3002\u5012\u5165\u65F6\u517C\u987E\u4E24\u4FA7\u8F66\u89D2\uFF0C\u8F66\u8EAB\u4E0E\u8FB9\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u65AD\u5934\u8DEF \xB7 \u6700\u540E\u4E00\u683C","\u5C3D\u5934\u7684\u5899\u6321\u4F4F\u4E86\u8D8A\u8FC7\u8F66\u4F4D\u7684\u8DEF\u7EBF\u3002\u5DF2\u5728\u901A\u9053\u5165\u53E3\u8C03\u597D\u671D\u5411\uFF0C\u7EC3\u4E60\u5012\u8FDB\u5C3D\u5934\u3001\u7ED5\u5F00\u90BB\u8F66\uFF0C\u518D\u9760\u5899\u6446\u6B63\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u5BF9\u9762\u662F\u5899 \xB7 \u5206\u4E24\u628A\u5165\u5E93","\u901A\u9053\u4E0D\u8DB3\u4EE5\u7167\u642C\u5927\u89D2\u5EA6\u659C\u6446\u3002\u5C0F\u5E45\u6446\u5934\uFF0C\u5012\u5230\u5E93\u53E3\uFF0C\u518D\u524D\u8FDB\u4FEE\u6B63\u89D2\u5EA6\u3002\u6BCF\u6B21\u6362\u5411\u524D\u505C\u7A33\u5E76\u91CD\u65B0\u770B\u56DB\u5468\u3002","\u6311\u6218"],["\u51FA\u5E93","\u4FA7\u65B9\u88AB\u5939 \xB7 \u5148\u4E89\u53D6\u7A7A\u95F4","\u524D\u8F66\u79BB\u5F97\u8FD1\uFF0C\u540E\u65B9\u8FD8\u6709\u4F59\u91CF\u3002\u5148\u91CF\u4E24\u5934\u95F4\u8DDD\uFF0C\u5224\u65AD\u80FD\u9000\u591A\u5C11\u3002\u9A76\u51FA\u65F6\u770B\u524D\u8F66\u540E\u89D2\uFF0C\u4E5F\u8981\u770B\u8F66\u5C3E\u548C\u8DEF\u6CBF\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8F66\u5934\u671D\u91CC \xB7 \u5012\u51FA\u6709\u6A2A\u8F66","\u4E24\u4FA7\u6709\u8F66\uFF0C\u901A\u9053\u5BF9\u9762\u8FD8\u6709\u6A2A\u505C\u8F66\u8F86\u3002\u8FC7\u65E9\u8F6C\u4F1A\u626B\u5230\u90BB\u8F66\uFF0C\u9000\u5F97\u592A\u8FDC\u53C8\u4F1A\u903C\u8FD1\u6A2A\u8F66\u3002\u627E\u51FA\u80FD\u8F6C\u5411\u7684\u533A\u95F4\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u5165\u5E93\u4E00\u534A \xB7 \u5DE6\u540E\u89D2\u8D34\u67F1","\u63A5\u624B\u4E00\u8F86\u659C\u7740\u5165\u5E93\u7684\u8F66\u3002\u5148\u5224\u65AD\u7EE7\u7EED\u5012\u4F1A\u4E0D\u4F1A\u66F4\u8D34\u67F1\uFF0C\u518D\u5229\u7528\u524D\u65B9\u7A7A\u95F4\u8C03\u6574\u3002\u8F66\u5934\u6446\u52A8\u65F6\u522B\u6F0F\u770B\u53F3\u4FA7\u90BB\u8F66\u3002","\u7EA0\u504F"],["\u7A84\u5DF7","\u7A84\u8DEF\u9047\u8F66 \xB7 \u5012\u8FDB\u8BA9\u8F66\u53E3","\u524D\u65B9\u6709\u8F66\uFF0C\u76F4\u9000\u4ECD\u4F1A\u6321\u9053\u3002\u5411\u53F3\u540E\u65B9\u9000\u8FDB\u51F9\u4F4D\uFF0C\u522B\u8BA9\u5DE6\u524D\u89D2\u626B\u5899\u3002\u505C\u7A33\u540E\u68C0\u67E5\u8F66\u5934\u662F\u5426\u8FD8\u4F38\u5728\u901A\u9053\u91CC\u3002\u5BF9\u5411\u8F66\u9759\u6B62\u3002","\u6311\u6218"],["\u7A84\u5DF7","4.65 \u7C73\u5DF7 \xB7 \u5012\u8FDB\u9662\u95E8","\u9662\u95E8\u51C0\u5BBD 2.6 \u7C73\u3002\u5BF9\u5899\u6321\u4F4F\u8F66\u5934\uFF0C\u95E8\u67F1\u9650\u5236\u8F66\u5C3E\u3002\u627E\u51FA\u80FD\u6362\u5411\u7684\u4F4D\u7F6E\uFF0C\u5206\u51E0\u6B21\u628A\u8F66\u8EAB\u6446\u6B63\u518D\u9000\u5165\u9662\u5185\u3002","\u9AD8\u96BE"],["\u4FA7\u65B9\u4F4D","6 \u7C73\u77ED\u4F4D \xB7 \u5BF9\u9762\u6709\u5899","\u8F66\u957F 4.4 \u7C73\uFF0C\u524D\u540E\u603B\u5171\u53EA\u591A 1.6 \u7C73\u3002\u5148\u770B\u5916\u6446\u7684\u8F66\u5934\uFF0C\u518D\u770B\u524D\u8F66\u540E\u89D2\u548C\u8DEF\u6CBF\u3002\u8F66\u5C3E\u8FDB\u4F4D\u540E\uFF0C\u8FD8\u8981\u5728\u4E24\u8F66\u4E4B\u95F4\u632A\u6B63\u3002","\u9AD8\u96BE"],["\u7A84\u5DF7","\u8D70\u9519\u8DEF \xB7 \u539F\u8DEF\u5012\u51FA","\u6CA1\u6709\u6389\u5934\u7A7A\u95F4\u3002\u6CBF\u4E24\u8F86\u9519\u5F00\u505C\u653E\u7684\u8F66\u4E4B\u95F4\u5012\u56DE\u5165\u53E3\u3002\u770B\u8F66\u5C3E\u80FD\u5426\u7ED5\u8FC7\u8F66\u89D2\uFF0C\u4E5F\u770B\u8F66\u5934\u4F1A\u4E0D\u4F1A\u626B\u5899\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","4.6 \u7C73\u7A84\u8DEF \xB7 \u5939\u4F4D\u5012\u5E93","\u5BF9\u9762\u662F\u5899\uFF0C\u4E24\u4FA7\u90BB\u8F66\u53EA\u7559 2.6 \u7C73\u3002\u8F66\u5934\u6446\u4E0D\u5F00\u65F6\uFF0C\u5148\u628A\u8F66\u5C3E\u9001\u8FDB\u5E93\u53E3\uFF0C\u518D\u5F80\u524D\u62C9\u6B63\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","\u5BF9\u9762\u6709\u5899 \xB7 \u5939\u4F4D\u51FA\u5E93","\u4ECE\u521A\u624D\u7684\u5939\u4F4D\u5F00\u51FA\u6765\u3002\u592A\u65E9\u8F6C\u4F1A\u8E6D\u90BB\u8F66\uFF0C\u592A\u665A\u8F6C\u5C31\u9876\u5899\u3002\u5148\u770B\u8F66\u5934\u80FD\u8D70\u591A\u8FDC\uFF0C\u518D\u5206\u6B21\u6362\u5411\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","3.25 \u7C73\u901A\u9053 \xB7 \u77ED\u4F4D\u4FA7\u65B9","\u524D\u540E\u8F66\u53EA\u7559 5.8 \u7C73\uFF0C\u5916\u4FA7\u662F\u5899\u3002\u5012\u8F66\u65F6\u65E2\u8981\u8BA9\u8F66\u5934\u7ED5\u8FC7\u524D\u8F66\uFF0C\u53C8\u4E0D\u80FD\u8BA9\u5916\u4FA7\u8F66\u89D2\u626B\u5899\u3002","\u9AD8\u96BE"],["\u7A84\u8DEF\u505C\u8F66","\u524D\u540E\u88AB\u5939 \xB7 \u4FA7\u65B9\u632A\u51FA","\u8F66\u5934\u8F66\u5C3E\u5404\u4F59 70 \u5398\u7C73\u3002\u5148\u770B\u540E\u8F66\uFF0C\u518D\u5C0F\u5E45\u524D\u540E\u632A\u52A8\u3002\u8F66\u5934\u80FD\u7ED5\u5F00\u524D\u8F66\u540E\uFF0C\u4ECD\u8981\u68C0\u67E5\u5916\u4FA7\u5899\u3002","\u9AD8\u96BE"],["\u9760\u5899\u505C\u8F66","\u53F3\u5899\u5DE6\u67F1 \xB7 \u7559\u51FA\u5F00\u95E8\u4F4D","\u53F3\u8FB9\u662F\u5899\uFF0C\u5DE6\u4FA7\u6709\u67F1\u5B50\u548C\u90BB\u8F66\u3002\u6A21\u62DF\u76EE\u6807\u4E3A\u5DE6\u4FA7\u81F3\u5C11\u7559 55 \u5398\u7C73\uFF0C\u53F3\u4FA7\u81F3\u5C11\u7559 18 \u5398\u7C73\u3002","\u9AD8\u96BE"],["\u9760\u5899\u505C\u8F66","\u8D34\u5899\u51FA\u5E93 \xB7 \u7ED5\u67F1\u8F6C\u5F2F","\u53F3\u8FB9\u8D34\u5899\uFF0C\u5DE6\u524D\u65B9\u6709\u67F1\u5B50\u3002\u5148\u76F4\u884C\u8BA9\u8F66\u5C3E\u79BB\u5F00\u89D2\u843D\uFF0C\u518D\u5206\u6BB5\u8F6C\u51FA\uFF0C\u6CE8\u610F\u8F66\u5934\u5BF9\u9762\u7684\u5899\u3002","\u9AD8\u96BE"]]});function zs(){try{return new Set(JSON.parse(localStorage.getItem("parking.completed.1")||"[]"))}catch{return new Set}}function $h(n){let t=zs();t.add(n);try{localStorage.setItem("parking.completed.1",JSON.stringify([...t]))}catch{}}var Jh,Pd,Ni,Xa,qa,Fi,Ya=Je(()=>{Ar();Lr();Jh=[["\u7A84\u8DEF\u8FDB\u51FA\u8F66\u4F4D","\u5728\u540C\u4E00\u4E2A\u573A\u5730\u5148\u7EC3\u505C\u8F66\uFF0C\u518D\u7EC3\u9A76\u51FA\u3002\u7559\u610F\u54EA\u4E00\u4FA7\u5148\u6CA1\u7A7A\u95F4\uFF0C\u505C\u7A33\u518D\u6362\u5411\u3002",rn],["\u7A84\u5DF7\u5B9E\u6218","\u5148\u8FC7\u76F4\u89D2\u5F2F\uFF0C\u518D\u4ECE\u4EA4\u9519\u505C\u8F66\u4E2D\u7A7F\u884C\u3001\u5012\u51FA\u3002\u6700\u540E\u7EC3\u9000\u8BA9\u3001\u5012\u8FDB\u9662\u95E8\u3001\u6389\u5934\u548C\u77ED\u4F4D\u4FA7\u65B9\u3002",hi],["\u4E24\u8F66\u4E4B\u95F4\u600E\u4E48\u5012","\u540C\u4E00\u4E2A\u76EE\u6807\uFF0C\u6BD4\u8F83\u5148\u6446\u5934\u548C\u76F4\u63A5\u5012\u4E24\u79CD\u8DEF\u7EBF\u3002\u518D\u8BD5\u6CA1\u6709\u6807\u7EBF\u7684\u8F66\u4F4D\u3002",[33,5,25]],["\u5012\u6B6A\u4E86\u600E\u4E48\u6551","\u5148\u533A\u5206\u8F66\u8EAB\u6B6A\u548C\u6574\u4F53\u504F\u3002\u8F66\u89D2\u5DF2\u7ECF\u8D34\u67F1\u65F6\uFF0C\u7EC3\u4E60\u505C\u4E0B\u62C9\u6B63\u3002",[17,28,38]],["\u5730\u5E93\u7A84\u4F4D\u600E\u4E48\u8FDB","\u5148\u770B\u5BF9\u9762\u548C\u5C3D\u5934\u80FD\u4E0D\u80FD\u6446\u5934\uFF0C\u518D\u9009\u8D77\u70B9\u3002\u6700\u540E\u7ED9\u9A7E\u9A76\u4FA7\u7559\u51FA\u7A7A\u95F4\u3002",[14,35,34,23]],["\u8DEF\u8FB9\u505C\u8F66\u4E0E\u8131\u56F0","\u4ECE\u524D\u540E\u5939\u8F66\u5230\u5916\u4FA7\u6709\u82B1\u575B\uFF0C\u6700\u540E\u7EC3\u5165\u4F4D\u540E\u4FEE\u6B63\u548C\u88AB\u5939\u51FA\u5E93\u3002",[1,0,31,36]],["\u51FA\u5E93\u600E\u4E48\u907F\u8BA9","\u8F6E\u6D41\u89C2\u5BDF\u540E\u8F6E\u548C\u5916\u6446\u7684\u8F66\u89D2\u3002\u7EC3\u8D34\u67F1\u3001\u524D\u5899\u53D7\u9650\u548C\u5012\u51FA\u9047\u6A2A\u8F66\u3002",[30,15,37]],["\u659C\u5217\u8F66\u4F4D","\u4E24\u4FA7\u90FD\u6709\u90BB\u8F66\uFF0C\u5206\u522B\u7EC3\u5012\u5165\u548C\u6B63\u5165\u3002",[6,12]]],Pd=[["\u9009\u4FEE \xB7 \u8F66\u611F\u4E0E\u7EA0\u504F","\u5355\u72EC\u7EC3\u8C03\u955C\u3001\u4F30\u8DDD\u3001\u8C03\u76F4\u548C\u53CD\u65B9\u5411\u5E73\u79FB\u3002",[19,26,27,32,18,29]],["\u9009\u4FEE \xB7 \u5206\u89E3\u7EC3\u4E60","\u51CF\u5C11\u969C\u788D\uFF0C\u5355\u7EC3\u5207\u5165\u548C\u9A76\u51FA\uFF0C\u518D\u5C1D\u8BD5\u8F66\u5934\u5165\u5E93\u3002",[3,2,4,8,9,7,20,24]],["\u9009\u4FEE \xB7 \u5761\u9053\u4E0E\u73AF\u9053","\u7EC3\u8FDE\u7EED\u5F2F\u9053\u548C\u5761\u9762\u4E0A\u7684\u505C\u8F66\u4F4D\u7F6E\uFF0C\u4E0D\u6A21\u62DF\u6E9C\u8F66\u3002",[21,13,16]]],Ni=[...Jh,...Pd],Xa=[["\u7A84\u8DEF\u8FC7\u4E0D\u53BB","\u6BD4\u8F83\u524D\u8FDB\u4E0E\u5012\u9000\u65F6\u7684\u8F66\u89D2\u8F68\u8FF9\uFF0C\u627E\u51FA\u9700\u8981\u63D0\u524D\u7559\u7A7A\u95F4\u7684\u4F4D\u7F6E\u3002",hi],["\u6CA1\u5730\u65B9\u6446\u8F66\u5934","\u5148\u533A\u5206\u5BF9\u9762\u6709\u5899\u3001\u5C3D\u5934\u5C01\u6B7B\u548C\u53EF\u81EA\u7531\u6446\u5934\u4E09\u79CD\u60C5\u51B5\u3002",[43,47,33,35,34]],["\u6CA1\u6709\u8F66\u4F4D\u7EBF","\u6BD4\u8F83\u90BB\u8F66\u8F66\u8EAB\u7684\u65B9\u5411\u548C\u5B9E\u9645\u95F4\u8DDD\u3002",[25,23]],["\u770B\u4E0D\u51C6\u8DDD\u79BB","\u5148\u731C\u4F4D\u7F6E\uFF0C\u518D\u6838\u5BF9\u3002\u8C03\u955C\u4EE5\u540E\uFF0C\u65E7\u7684\u53C2\u7167\u70B9\u53EF\u80FD\u4F1A\u53D8\u3002",[19,26,27,25]],["\u8F66\u8EAB\u6B6A\u4E86","\u770B\u540C\u4E00\u4FA7\u54EA\u4E00\u5934\u66F4\u7A84\u3002\u5148\u5224\u65AD\u8F66\u5934\u671D\u5411\uFF0C\u518D\u9009\u524D\u8FDB\u6216\u5012\u9000\u3002",[38,17,32,18]],["\u4E00\u8FB9\u5BBD\u4E00\u8FB9\u7A84","\u786E\u8BA4\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u518D\u770B\u5BBD\u7684\u90A3\u8FB9\u6709\u6CA1\u6709\u7A7A\u95F4\u3002",[28,29,31,23]],["\u4FA7\u65B9\u8FDB\u4E0D\u53BB","\u5148\u6392\u67E5\u5207\u5165\u65F6\u673A\uFF0C\u518D\u770B\u5916\u4FA7\u8F66\u5934\u662F\u5426\u6709\u7A7A\u95F4\u3002",[45,46,41,1,0,3,2,4]],["\u6015\u8E6D\u67F1\u5B50","\u8F66\u5934\u7ED5\u8FC7\u4E0D\u4EE3\u8868\u540E\u8F6E\u4E5F\u80FD\u8FC7\u3002\u68C0\u67E5\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002",[47,48,14,38,20,30,10]],["\u51FA\u5E93\u88AB\u6321","\u5148\u770B\u51FA\u53E3\u5269\u591A\u5C11\u7A7A\u95F4\uFF0C\u518D\u51B3\u5B9A\u76F4\u51FA\u3001\u5148\u632A\u8F66\u8FD8\u662F\u505C\u4E0B\u3002",[44,46,48,36,37,30,9,8,15,24,22]],["\u5F2F\u9053\u8F6C\u4E0D\u8FC7\u6765","\u5224\u65AD\u5F2F\u9053\u80FD\u5426\u4E00\u6B21\u901A\u8FC7\uFF0C\u5FC5\u8981\u65F6\u505C\u7A33\u6362\u5411\u3002",[10,11,13,16]]],qa=[["\u5BA4\u5916\u8F66\u573A","\u7528\u90BB\u8F66\u3001\u6807\u7EBF\u548C\u7A7A\u4F4D\u7EC3\u57FA\u672C\u64CD\u4F5C\u3002",[33,37,19,27,17,32,18,28,29,6,12,5,7,9,23,25]],["\u9A6C\u8DEF\u8FB9","\u7528\u8DEF\u6CBF\u548C\u524D\u540E\u8F66\u53C2\u7167\u3002\u8FD9\u91CC\u662F\u9759\u6001\u573A\u666F\uFF0C\u6CA1\u6709\u6A21\u62DF\u6765\u8F66\u3002",[45,46,41,36,26,3,2,4,1,31,8,0]],["\u5730\u4E0B\u8F66\u5E93","\u4ECE\u4E0B\u5761\u3001\u5165\u5E93\u5230\u9A76\u79BB\u67F1\u4F4D\u3002",[47,48,34,35,38,13,14,20,30,15,24]],["\u7A84\u5DF7","\u7559\u610F\u88AB\u5360\u7528\u7684\u901A\u884C\u5BBD\u5EA6\u548C\u8F66\u8F86\u8F6C\u5F2F\u7A7A\u95F4\u3002",[43,44,10,22,42,39,40,11]],["\u5761\u9053\u4E0E\u697C\u9876","\u533A\u5206\u5761\u9762\u505C\u8F66\u4E0E\u8FDE\u7EED\u5F2F\u9053\u3002",[21,16]]],Fi=Jh.flatMap(n=>n[2])});function go(n,t,e,i){let s=n,r=0,o=0,a=[];for(let l of[...t,{wheel:0,len:0,dir:t.at(-1).dir}]){let h=Math.abs(l.wheel-r)/1.6,u=l.len/1.1,d=.9+h+u+1;a.push({...l,pose:s,turn:r,start:o,steeringTime:h,travelTime:u,duration:d}),o+=d,s=ae(s,l.len*l.dir,l.wheel),r=l.wheel}function c(l){let h=Math.max(0,a.findLastIndex(A=>A.start<=l)),u=a[h],d=l-u.start-.9,f=Math.max(0,Math.min(1,d/(u.steeringTime||.01))),x=Math.max(0,Math.min(1,(d-u.steeringTime)/(u.travelTime||.01))),_=x*x*(3-2*x),m=ae(u.pose,_*u.len*u.dir,u.wheel),p=h===a.length-1,y=x>0&&x<1,M=u.dir>0?"\u5012\u8F66":"\u524D\u8FDB",g=u.wheel?u.dir>0?"\u770B\u8F66\u5C3E\u5207\u5165\uFF0C\u7559\u610F\u53E6\u4E00\u4FA7\u8F66\u5934\u5916\u6446\u3002":"\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u7A7A\u95F4\u3002":"\u89C2\u5BDF\u4E24\u8FB9\u95F4\u8DDD\uFF0C\u6162\u6162\u63A5\u8FD1\u76EE\u6807\u3002";if(e<5){let A=i>0?"\u53F3":"\u5DE6",L=i>0?"\u5DE6":"\u53F3";g=["\u5148\u76F4\u5012\uFF0C\u7559\u51FA\u5207\u5165\u7A7A\u95F4\u3002",A+"\u4FA7\u8F66\u5C3E\u5207\u5165\uFF0C\u540C\u65F6\u770B"+L+"\u524D\u89D2\u522B\u78B0"+(e===0?"\u82B1\u575B\u3002":"\u969C\u788D\u3002"),"\u659C\u7740\u76F4\u9000\uFF0C\u770B\u8F66\u5C3E\u79BB\u8DEF\u6CBF\u8FD8\u6709\u591A\u8FDC\u3002","\u53CD\u6253\u8BA9\u8F66\u5934\u8FDB\u4F4D\uFF0C\u770B"+A+"\u524D\u89D2\u80FD\u5426\u7ED5\u5F00\u524D\u8F66\u3002","\u56DE\u6B63\u5411\u524D\u632A\uFF0C\u7559\u51FA\u540E\u8F66\u95F4\u8DDD\u3002"][h]||g}if(e===6||e===12){let A=i>0?"\u53F3":"\u5DE6",L=i>0?"\u5DE6":"\u53F3";g=e===6?["\u5148\u6CBF\u901A\u9053\u76F4\u9000\uFF0C\u770B"+A+"\u955C\u91CC\u5E93\u53E3\u548C\u8F66\u5C3E\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002","\u770B"+A+"\u955C\u786E\u8BA4\u8F66\u5C3E\u5207\u5165\uFF0C\u517C\u987E"+L+"\u524D\u89D2\u5916\u6446\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u5012\uFF0C\u7559\u610F\u540E\u65B9\u8DEF\u6CBF\u3002"][h]:["\u5148\u6CBF\u901A\u9053\u76F4\u884C\uFF0C\u89C2\u5BDF"+A+"\u4FA7\u5E93\u53E3\uFF0C\u8FC7\u65E9\u8F6C\u5F2F\u5BB9\u6613\u8E6D\u90BB\u8F66\u3002","\u770B"+A+"\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u7559\u610F"+L+"\u524D\u89D2\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u884C\uFF0C\u7559\u610F\u524D\u65B9\u8DEF\u6CBF\u3002"][h]}(e===28||e===29)&&(g=["\u5148\u5411\u5BBD\u7684\u4E00\u4FA7\u632A\u3002\u89C2\u5BDF\u7A84\u4FA7\u8F66\u5C3E\uFF0C\u907F\u514D\u5916\u6446\u78B0\u8F66\u3002","\u53CD\u6253\uFF0C\u8BA9\u8F66\u5934\u4E0E\u8F66\u5C3E\u91CD\u65B0\u5BF9\u9F50\u3002","\u4E24\u4FA7\u95F4\u8DDD\u63A5\u8FD1\u4E86\uFF0C\u56DE\u6B63\u76F4\u5012\u3002"][h]||g),e===31&&(g=["\u5411\u53F3\u524D\u65B9\u632A\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u53CD\u6253\u6446\u5E73\uFF0C\u524D\u65B9\u7A7A\u95F4\u53D8\u5C0F\uFF0C\u505C\u7A33\u518D\u6362\u6321\u3002","\u5411\u53F3\u540E\u65B9\u632A\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5916\u6446\u3002","\u53CD\u6253\u6536\u6B63\uFF0C\u522B\u8BA9\u8F66\u5C3E\u8D34\u8FD1\u540E\u8F66\u3002"][h]||g),(e===13||e===16)&&(g=["\u76F4\u884C\u5230\u5F2F\u9053\u5165\u53E3\u3002","\u4FDD\u6301\u5F2F\u9053\u89D2\u5EA6\uFF0C\u89C2\u5BDF\u5185\u5899\u4E0E\u5916\u4FA7\u8F66\u5934\u3002","\u51FA\u53E3\u5904\u56DE\u6B63\uFF0C\u5BF9\u51C6\u7EC8\u70B9\u6846\u3002"][h]||g),[17,18,32].includes(e)&&(g=h===0?"\u4E24\u7AEF\u8DDD\u79BB\u9010\u6E10\u63A5\u8FD1\uFF0C\u51C6\u5907\u56DE\u6B63\u3002":"\u8F66\u8EAB\u5E73\u884C\u4E86\uFF0C\u4FDD\u6301\u76F4\u7EBF\u3002"),[10,15,20,30].includes(e)&&u.wheel&&(g="\u524D\u8F6E\u7ED5\u8FC7\u540E\uFF0C\u540E\u8F6E\u8FD8\u4F1A\u5411\u5185\u5207\u3002\u770B\u5185\u540E\u8F6E\u4E0E\u5916\u524D\u89D2\uFF0C\u7559\u610F\u4E24\u8FB9\u95F4\u8DDD\u3002"),e===19&&(g="\u770B\u9EC4\u3001\u767D\u4E24\u4E2A\u628A\u624B\u4E0E\u8F66\u4F4D\u7EBF\u7684\u76F8\u5BF9\u4F4D\u7F6E\uFF0C\u8FDC\u5904\u7684\u7EBF\u4F1A\u56E0\u900F\u89C6\u6536\u7A84\u3002"),e===26&&(g="\u524D\u8F66\u540E\u6760\u4F1A\u9010\u6E10\u88AB\u906E\u4F4F\u3002\u505C\u4E0B\u540E\u6838\u5BF9\u95F4\u8DDD\uFF0C\u522B\u628A\u906E\u6321\u4F4D\u7F6E\u5F53\u4F5C\u56FA\u5B9A\u8DDD\u79BB\u3002"),e===27&&(g="\u53F3\u955C\u770B\u7ACB\u67F1\uFF0C\u540E\u65B9\u770B\u5899\u3002\u505C\u8F66\u540E\u7528\u6D4B\u8DDD\u6838\u5BF9\u6700\u8FD1\u969C\u788D\u3002"),(e===30||e===9||e===15)&&(g=["\u5148\u76F4\u884C\uFF0C\u8BA9\u540E\u8F6E\u79BB\u5F00\u8F66\u4F4D\u3002","\u770B\u53F3\u540E\u8F6E\u4E0E\u5185\u4FA7\u95F4\u9699\uFF0C\u7559\u610F\u5DE6\u524D\u89D2\u3002","\u8F66\u8EAB\u987A\u76F4\u540E\u56DE\u6B63\u3002"][h]||g),Kh[e]?.[h]&&(g=rs(Kh[e][h],e,i)),p&&(g="\u770B\u5DE6\u53F3\u95F4\u8DDD\u548C\u8F66\u8EAB\u65B9\u5411\uFF0C\u505C\u7A33\uFF0C\u65B9\u5411\u76D8\u56DE\u6B63\u3002");let I=u.wheel-u.turn,C=mn(u.turn,u.wheel);return{index:h,pose:m,turn:u.turn+f*I,gear:u.dir,speed:y?6*x*(1-x)*1.1:0,title:d<u.steeringTime?C:p?"\u505C\u8F66\u56DE\u6B63":x>=1?"\u505C\u8F66\u89C2\u5BDF":M+" \xB7 \u5269 "+((1-_)*u.len).toFixed(2)+" \u7C73",tip:g,remaining:a.slice(h).filter(A=>A.len).map((A,L)=>({wheel:A.wheel,dir:A.dir,len:A.len*(L?1:1-_)})).filter(A=>A.len>.01)}}return{segments:a,total:o,sample:c,time:0,playing:!0,rate:1}}function jh(n,t,e,i,s){let r=Math.ceil(i/.04);for(let o=1;o<=r;o++){let a=i*o/r,c=ae(n,t*a,e),l=s(c);if(l||o===r)return{pose:c,hit:l,len:a,dir:t,wheel:e}}}function Za(n,t,e,i){if(!e?.wheel)return;let s=Math.sign(e.wheel);n.save(),n.setLineDash([]);for(let[r,o,a]of[[s*.76,0,"#72f3cf"],[-s*.9,-3.3,"#ff9586"]]){n.beginPath();for(let c=0;c<=80;c++){let l=ae(t,e.len*e.dir*c/80,e.wheel);n.lineTo(l.x+r*Math.cos(l.t)+o*Math.sin(l.t),l.z-r*Math.sin(l.t)+o*Math.cos(l.t))}n.strokeStyle=a,n.lineWidth=Math.max(.08,2.5/i),n.stroke()}n.restore()}var Kh,Ja=Je(()=>{Lr();Di();Cr();Kh={43:["\u6CBF\u8F66\u9053\u8D70\uFF0C\u53F3\u955C\u627E\u4E24\u8F66\u95F4\u7684\u7F3A\u53E3\u3002","\u5DE6\u6253\u6B7B\u53EA\u6446\u4E00\u70B9\uFF0C\u8F66\u5934\u79BB\u5899\u8FD8\u8981\u6709\u4F59\u91CF\u3002","\u53F3\u6253\u6B7B\u5012\uFF0C\u8BA9\u8F66\u5C3E\u5BF9\u7740\u7A7A\u4F4D\uFF0C\u76EF\u5DE6\u540E\u89D2\u3002","\u5DE6\u6253\u6B7B\u5F80\u524D\u62C9\u4E00\u70B9\uFF0C\u522B\u8BA9\u8F66\u5934\u9876\u5899\u3002","\u53F3\u6253\u6B7B\u518D\u5012\uFF0C\u68C0\u67E5\u4E24\u8FB9\u8F66\u89D2\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u6B63\uFF0C\u4E24\u4FA7\u8F66\u8EAB\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u76F4\u5012\uFF0C\u6CE8\u610F\u540E\u5899\u3002"],44:["\u5148\u76F4\u51FA\uFF0C\u524D\u9762\u662F\u5899\uFF0C\u522B\u6025\u7740\u4E00\u628A\u8F6C\u5B8C\u3002","\u5DE6\u6253\u6B7B\u77ED\u5012\uFF0C\u76EF\u5DE6\u540E\u89D2\u3002","\u53F3\u6253\u6B7B\u524D\u8FDB\uFF0C\u6CE8\u610F\u5DE6\u524D\u89D2\u5916\u6446\u3002","\u5DE6\u6253\u6B7B\u5012\u4E00\u70B9\uFF0C\u7ED9\u8F66\u5934\u7559\u7A7A\u95F4\u3002","\u5411\u53F3\u524D\u65B9\u9A76\u51FA\uFF0C\u53F3\u540E\u8F6E\u522B\u5207\u5230\u90BB\u8F66\u3002","\u5411\u5DE6\u5012\u4E00\u70B9\uFF0C\u8F66\u8EAB\u4E0E\u901A\u9053\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u9A76\u79BB\uFF0C\u68C0\u67E5\u8F66\u5C3E\u3002"],45:["\u76F4\u9000\uFF0C\u5148\u770B\u524D\u8F66\u540E\u89D2\u3002","\u53F3\u6253\u6B7B\u5012\u5165\uFF0C\u76EF\u5DE6\u524D\u89D2\u548C\u5916\u5899\u3002","\u5DE6\u6253\u6B7B\u5012\uFF0C\u53F3\u540E\u89D2\u522B\u538B\u4E0A\u8DEF\u6CBF\u3002","\u53F3\u6253\u6B7B\u5F80\u524D\u632A\uFF0C\u6CE8\u610F\u524D\u8F66\u3002","\u5DE6\u6253\u6B7B\u518D\u5012\uFF0C\u8F66\u5C3E\u9760\u8FD1\u8DEF\u6CBF\u5C31\u505C\u3002","\u53F3\u6253\u6B7B\u5F80\u524D\u632A\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u3002","\u5DE6\u6253\u6B7B\u6162\u9000\uFF0C\u8F66\u8EAB\u4E0E\u8DEF\u6CBF\u5E73\u884C\u5C31\u505C\u3002","\u56DE\u6B63\u5F80\u524D\u632A\uFF0C\u5E73\u8861\u524D\u540E\u95F4\u8DDD\u3002"],46:["\u5148\u76F4\u9000\u4E00\u70B9\uFF0C\u7559\u610F\u540E\u8F66\u3002","\u5DE6\u6253\u6B7B\u524D\u8FDB\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u3002","\u53F3\u6253\u6B7B\u5C11\u9000\uFF0C\u6CE8\u610F\u540E\u8F66\u548C\u8DEF\u6CBF\u3002","\u518D\u5411\u5DE6\u524D\u632A\uFF0C\u8BA9\u8F66\u5934\u79BB\u5F00\u8F66\u4F4D\u3002","\u5411\u53F3\u77ED\u5012\uFF0C\u76EF\u4F4F\u53F3\u540E\u89D2\u3002","\u5411\u5DE6\u5F00\uFF0C\u786E\u8BA4\u53F3\u524D\u89D2\u80FD\u7ED5\u5F00\u524D\u8F66\u3002","\u5411\u53F3\u6536\u6B63\uFF0C\u6CE8\u610F\u5DE6\u524D\u89D2\u548C\u5BF9\u5899\u3002","\u56DE\u6B63\u76F4\u884C\uFF0C\u68C0\u67E5\u53F3\u4FA7\u8F66\u8EAB\u3002"],47:["\u770B\u53F3\u4FA7\u5899\u5934\u548C\u5DE6\u8FB9\u67F1\u5B50\uFF0C\u5148\u627E\u5E93\u53E3\u3002","\u5F80\u5DE6\u6446\u5934\uFF0C\u7ED9\u8F66\u5C3E\u7559\u51FA\u5165\u5E93\u89D2\u5EA6\u3002","\u5411\u53F3\u5012\uFF0C\u770B\u53F3\u5899\uFF0C\u540C\u65F6\u9632\u5DE6\u540E\u89D2\u8E6D\u67F1\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u76F4\uFF0C\u6CE8\u610F\u5BF9\u5899\u3002","\u56DE\u6B63\u5012\u5165\u3002\u53F3\u4FA7\u9760\u5899\uFF0C\u5DE6\u8FB9\u7ED9\u9A7E\u9A76\u5458\u7559\u7A7A\u95F4\u3002"],48:["\u76F4\u884C\u5230\u8F66\u5C3E\u63A5\u8FD1\u5E93\u53E3\uFF0C\u76EF\u4F4F\u5BF9\u5899\u3002","\u5411\u5DE6\u5012\uFF0C\u68C0\u67E5\u5DE6\u540E\u89D2\u548C\u67F1\u5B50\u3002","\u5F80\u53F3\u5F00\uFF0C\u6CE8\u610F\u53F3\u540E\u8F6E\u548C\u5899\u5934\u3002","\u5F80\u5DE6\u540E\u65B9\u632A\u6B63\uFF0C\u7559\u610F\u8F66\u5C3E\u3002","\u56DE\u6B63\u76F4\u884C\uFF0C\u786E\u8BA4\u8F66\u5C3E\u5DF2\u79BB\u5F00\u5899\u89D2\u3002"],10:["\u53F3\u4FA7\u5899\u89D2\u6321\u4F4F\u540E\u8F6E\u8DEF\u7EBF\uFF0C\u5148\u5411\u524D\u7559\u8DB3\u8F6C\u5F2F\u7A7A\u95F4\u3002","\u540C\u65F6\u68C0\u67E5\u53F3\u540E\u8F6E\u4E0E\u5DE6\u524D\u89D2\uFF0C\u8F6C\u65E9\u5207\u5899\uFF0C\u8F6C\u665A\u9876\u4F4F\u524D\u65B9\u3002","\u8F66\u8EAB\u6CBF\u65B0\u901A\u9053\u6446\u76F4\u540E\u56DE\u6B63\u3002"],11:["\u9760\u53F3\u63A5\u8FD1\u6389\u5934\u4F4D\u7F6E\uFF0C\u68C0\u67E5\u53F3\u540E\u89D2\u3002","\u5411\u5DE6\u8F6C\u5230\u5BF9\u5899\u9644\u8FD1\uFF0C\u8F66\u5934\u7559\u4F59\u91CF\u3002","\u505C\u7A33\u518D\u5411\u53F3\u5012\uFF0C\u76EF\u4F4F\u8F66\u5C3E\u3002","\u5C0F\u5E45\u5411\u5DE6\u524D\u8FDB\uFF0C\u522B\u9876\u4F4F\u524D\u5899\u3002","\u518D\u5411\u53F3\u5012\uFF0C\u7559\u610F\u8F66\u5C3E\u548C\u524D\u89D2\u3002","\u5411\u5DE6\u8F6C\u56DE\u901A\u9053\u65B9\u5411\uFF0C\u6CE8\u610F\u53F3\u540E\u89D2\u3002","\u56DE\u6B63\u9A76\u79BB\u3002"],22:["\u5148\u504F\u5DE6\uFF0C\u7ED9\u53F3\u8FB9\u7684\u8F66\u7559\u7A7A\u95F4\u3002","\u5411\u53F3\u6536\u6B63\uFF0C\u522B\u8BA9\u5DE6\u524D\u89D2\u626B\u5899\u3002","\u76F4\u884C\u5230\u8F66\u5C3E\u8BA9\u5F00\u7B2C\u4E00\u8F86\u8F66\u3002","\u627E\u53F3\u8FB9\u7A7A\u9699\uFF0C\u76EF\u4F4F\u53F3\u524D\u89D2\u3002","\u53CD\u6253\u6446\u76F4\uFF0C\u786E\u8BA4\u5DE6\u4FA7\u7ED5\u8FC7\u7B2C\u4E8C\u8F86\u8F66\u3002","\u4E24\u8FB9\u770B\u9F50\u540E\u76F4\u884C\u3002"],39:["\u524D\u9762\u6709\u8F66\uFF0C\u5148\u786E\u8BA4\u540E\u65B9\u548C\u53F3\u4FA7\u51F9\u4F4D\u3002","\u8F66\u5C3E\u5F80\u53F3\u8FDB\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5899\u6446\u3002","\u53CD\u6253\u6446\u5E73\uFF0C\u786E\u8BA4\u8F66\u5934\u4E5F\u9000\u51FA\u4E3B\u8DEF\u3002","\u770B\u540E\u5899\uFF0C\u522B\u8BA9\u8F66\u5C3E\u9876\u5230\u5C3D\u5934\u3002"],40:["\u6CBF\u9662\u95E8\u524D\u901A\u9053\u884C\u9A76\uFF0C\u7559\u610F\u5BF9\u5899\u3002","\u5C0F\u5E45\u5411\u5DE6\u6446\u5934\uFF0C\u8F66\u5C3E\u5BF9\u51C6\u95E8\u53E3\u3002","\u5411\u53F3\u5012\uFF0C\u76EF\u8FD1\u4FA7\u95E8\u67F1\u548C\u5916\u6446\u7684\u8F66\u5934\u3002","\u5411\u5DE6\u524D\u65B9\u62C9\u4E00\u70B9\uFF0C\u522B\u9876\u4F4F\u5BF9\u5899\u3002","\u518D\u5411\u53F3\u5012\uFF0C\u6BD4\u8F83\u4E24\u4FA7\u95E8\u67F1\u3002","\u5411\u5DE6\u524D\u65B9\u4FEE\u6B63\uFF0C\u8BA9\u8F66\u8EAB\u5E73\u884C\u95E8\u6846\u3002","\u56DE\u6B63\u76F4\u9000\uFF0C\u786E\u8BA4\u4E24\u8FB9\u90FD\u80FD\u8FC7\u3002"],41:["\u770B\u524D\u8F66\u540E\u89D2\uFF0C\u5224\u65AD\u4F55\u65F6\u5F00\u59CB\u5207\u5165\u3002","\u5411\u53F3\u5012\uFF0C\u5DE6\u524D\u89D2\u4F1A\u9760\u8FD1\u5BF9\u5899\u3002","\u5411\u5DE6\u53CD\u6253\uFF0C\u517C\u987E\u53F3\u524D\u89D2\u548C\u540E\u8F66\u3002","\u5411\u53F3\u524D\u632A\uFF0C\u6CE8\u610F\u524D\u8F66\u3002","\u5411\u5DE6\u5012\uFF0C\u628A\u8F66\u8EAB\u6446\u5E73\uFF0C\u7559\u610F\u540E\u8F66\u3002","\u56DE\u6B63\u5411\u524D\uFF0C\u5E73\u8861\u524D\u540E\u95F4\u8DDD\u3002"],42:["\u89C2\u5BDF\u540E\u65B9\u4E24\u8F86\u8F66\uFF0C\u5148\u76F4\u9000\u3002","\u5411\u5DE6\u5012\uFF0C\u8F66\u5934\u5411\u53F3\u626B\uFF0C\u68C0\u67E5\u5899\u9762\u3002","\u5411\u53F3\u53CD\u6253\uFF0C\u522B\u8BA9\u8F66\u5C3E\u8D34\u5230\u53F3\u4FA7\u65C1\u8F66\u3002","\u56DE\u6B63\u76F4\u9000\uFF0C\u7B49\u8F66\u5934\u4E5F\u8BA9\u5F00\u65C1\u8F66\u3002","\u8F66\u5C3E\u5411\u53F3\u632A\uFF0C\u68C0\u67E5\u5DE6\u524D\u89D2\u3002","\u5411\u5DE6\u6536\u6B63\uFF0C\u8F66\u5C3E\u63A5\u8FD1\u51FA\u53E3\u3002"],14:["\u770B\u4E24\u6839\u67F1\u5B50\u4E4B\u95F4\u7684\u5165\u53E3\uFF0C\u7559\u51FA\u6446\u5934\u7A7A\u95F4\u3002","\u8F66\u5934\u5411\u5DE6\u6446\uFF0C\u786E\u8BA4\u5916\u4FA7\u7A7A\u95F4\uFF0C\u505C\u7A33\u518D\u6362\u5012\u6321\u3002","\u53F3\u540E\u89D2\u7ED5\u8FC7\u8FD1\u67F1\u65F6\uFF0C\u4E5F\u8981\u68C0\u67E5\u5DE6\u4FA7\u67F1\u89D2\u3002","\u8F66\u8EAB\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u770B\u540E\u5899\uFF0C\u522B\u53EA\u76EF\u4E00\u8FB9\u3002"],23:["\u5BF9\u6BD4\u4E24\u8F86\u90BB\u8F66\uFF0C\u9A7E\u9A76\u4FA7\u9700\u8981\u591A\u7559\u7A7A\u3002","\u6446\u5934\u540E\u505C\u7A33\uFF0C\u786E\u8BA4\u8F66\u5C3E\u6307\u5411\u8F66\u4F4D\u3002","\u89C2\u5BDF\u53F3\u955C\uFF0C\u522B\u4E3A\u5DE6\u4FA7\u5F00\u95E8\u6324\u6389\u53F3\u4FA7\u95F4\u8DDD\u3002","\u8F66\u8EAB\u5E73\u884C\u65F6\u76F4\u9000\uFF0C\u6838\u5BF9\u4E24\u8FB9\u5B9E\u9645\u95F4\u8DDD\u3002"],25:["\u90BB\u8F66\u524D\u7AEF\u4E0D\u9F50\uFF0C\u5148\u770B\u4E24\u8F66\u4E4B\u95F4\u7684\u7A7A\u9699\u3002","\u770B\u4E24\u8F86\u8F66\u7684\u4FA7\u9762\u5224\u65AD\u65B9\u5411\uFF0C\u540C\u65F6\u68C0\u67E5\u5DE6\u524D\u89D2\u3002","\u4E0E\u90BB\u8F66\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u68C0\u67E5\u540E\u5899\u3002"],33:["\u627E\u53F3\u4FA7\u7A7A\u4F4D\uFF0C\u770B\u901A\u9053\u5DE6\u8FB9\u6709\u6CA1\u6709\u6446\u5934\u7A7A\u95F4\u3002","\u5411\u5DE6\u6446\u51FA\u89D2\u5EA6\uFF0C\u8BA9\u8F66\u5C3E\u671D\u5411\u7A7A\u4F4D\uFF0C\u505C\u7A33\u3002","\u6362\u5012\u6321\uFF0C\u53F3\u955C\u770B\u8FD1\u4FA7\u8F66\u89D2\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5916\u6446\u3002","\u4E24\u8FB9\u8F66\u8EAB\u8D8B\u4E8E\u5E73\u884C\uFF0C\u56DE\u6B63\u5E76\u89C2\u5BDF\u540E\u5899\u3002"],34:["\u5411\u540E\u770B\u6E05\u901A\u9053\uFF0C\u5DE6\u955C\u627E\u90BB\u8F66\uFF0C\u517C\u987E\u5C3D\u5934\u5899\u9762\u3002","\u8F66\u5C3E\u5411\u5DE6\u7ED5\u5F00\u90BB\u8F66\uFF0C\u68C0\u67E5\u53F3\u524D\u89D2\u5916\u6446\u548C\u5899\u9762\u3002","\u5BF9\u6B63\u540E\u76F4\u9000\uFF0C\u517C\u987E\u8EAB\u4FA7\u548C\u540E\u65B9\u4E24\u9762\u5899\u3002"],35:["\u5148\u770B\u5BF9\u9762\u5899\uFF0C\u5224\u65AD\u8F66\u5934\u8FD8\u80FD\u6446\u591A\u5C11\u3002","\u5C0F\u89D2\u5EA6\u6446\u5934\uFF0C\u7ED9\u5899\u9762\u7559\u4F59\u91CF\uFF0C\u505C\u7A33\u3002","\u5012\u5230\u5E93\u53E3\u5C31\u505C\uFF0C\u5DE6\u540E\u89D2\u63A5\u8FD1\u90BB\u8F66\uFF0C\u522B\u786C\u6324\u3002","\u5411\u5DE6\u524D\u65B9\u8C03\u6574\uFF0C\u76EF\u4F4F\u524D\u5899\uFF0C\u8F66\u8EAB\u6446\u6B63\u5C31\u505C\u3002","\u505C\u7A33\u6362\u5012\u6321\uFF0C\u56DE\u6B63\u540E\u770B\u4E24\u4FA7\u95F4\u9699\u3002"],36:["\u5148\u770B\u540E\u8F66\u548C\u8DEF\u6CBF\u3002\u76F4\u9000\u7ED9\u524D\u8F66\u7559\u7A7A\u95F4\uFF0C\u505C\u7A33\u3002","\u786E\u8BA4\u901A\u9053\u65E0\u4EBA\u65E0\u8F66\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u548C\u524D\u8F66\u540E\u89D2\u3002","\u8F66\u5934\u8BA9\u5F00\u524D\u8F66\u540E\uFF0C\u68C0\u67E5\u53F3\u4FA7\u8F66\u8EAB\u3002","\u770B\u53F3\u540E\u8F6E\u80FD\u5426\u7ED5\u5F00\u524D\u8F66\uFF0C\u56DE\u5230\u901A\u9053\u3002","\u6CBF\u901A\u9053\u6446\u76F4\uFF0C\u56DE\u6B63\u3002"],37:["\u5012\u51FA\u65F6\u770B\u4E24\u4FA7\u8F66\u89D2\uFF0C\u540C\u65F6\u786E\u8BA4\u540E\u65B9\u901A\u9053\u3002","\u8F66\u5C3E\u5411\u53F3\uFF0C\u5DE6\u524D\u89D2\u5411\u5916\u626B\u3002\u63A5\u8FD1\u6A2A\u8F66\u524D\u505C\u7A33\u3002","\u91CD\u65B0\u89C2\u5BDF\u901A\u9053\uFF0C\u6362\u524D\u8FDB\u6321\uFF0C\u56DE\u6B63\u9A76\u79BB\u3002"],38:["\u5DE6\u540E\u89D2\u8D34\u67F1\uFF0C\u522B\u7EE7\u7EED\u76F4\u5012\u3002\u5411\u5DE6\u524D\u65B9\u62C9\u6B63\uFF0C\u89C2\u5BDF\u4E24\u4FA7\u8F66\u89D2\u3002","\u68C0\u67E5\u5DE6\u955C\uFF0C\u786E\u8BA4\u67F1\u5B50\u65C1\u6709\u4F59\u91CF\uFF0C\u518D\u56DE\u6B63\u5012\u5165\u3002"]}});function Qh(n,t,e,i){let s=Pi(n.find(h=>h.kind==="ego")),r=go(s,t,e,i),o=[],a=0,c=r.segments.slice(0,-1).map((h,u)=>{let d=u===0?.45:h.dir!==t[u-1].dir?.48:.24,f=Math.max(.55,h.travelTime*.45),x=a,_=x+d,m=_+f;a=m;let p=h.start+.9+h.steeringTime;for(let y=0;y<=32;y++){let M=ve(r.sample(p+h.travelTime*y/32).pose);for(let g of[-.9,.9])for(let I of[-2.2,2.2])o.push(Ae(M,g,I))}return{from:x,go:_,end:m,t:p,n:h}});a+=1.15;function l(h){let u=c.find(y=>h<y.end);if(!u)return r.sample(r.total);let{from:d,go:f,end:x,t:_,n:m}=u,p=h<f?_-m.steeringTime*(f-h)/(f-d):_+m.travelTime*(h-f)/(x-f);return r.sample(p)}return{bounds:o,total:a,sample:l}}function tu(n,t){let{width:e,height:i}=n.canvas,s=n.getTransform(),r=1;for(let o of t){let{x:a,y:c}=s.transformPoint(o);r=Math.min(r,(e/2-18)/Math.abs(a-e/2),(i/2-20)/Math.abs(c-i/2))}r<1&&(n.resetTransform(),n.translate(e/2,i/2),n.scale(r,r),n.translate(-e/2,-i/2),n.transform(s.a,s.b,s.c,s.d,s.e,s.f))}function eu(n,t,e){let i=n.getContext("2d"),s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=matchMedia("(prefers-reduced-motion: reduce)"),o=r.matches,a=!1,c=0,l=null,h=0,u,d;function f(){let m=u.sample(h);i.drawImage(s,0,0),i.save(),i.setTransform(d),Pn(i,ve(m.pose),Math.hypot(d.a,d.b)),i.translate(m.pose.x,m.pose.z),i.rotate(-m.pose.t);for(let y of[-.89,.89])i.save(),i.translate(y,-2.7),i.rotate(-m.turn/1.5*Math.atan(2.7/4)),i.fillStyle="#0b2032",i.fillRect(-.105,-.33,.21,.66),i.restore();i.restore();let p=h>=u.total-1.15?"\u5230\u4F4D":m.gear===1?"\u5012\u8F66":"\u524D\u8FDB";t.textContent!==p&&(t.textContent=p),e.style.transform="scaleX("+Math.min(1,h/(u.total-1.15))+")"}function x(m){l===null&&(l=m),m-l>=1e3/30-1&&(h=(h+Math.min(m-l,100)/1e3)%u.total,l=m,f()),c=requestAnimationFrame(x)}function _(){cancelAnimationFrame(c),l=null,t.setAttribute("aria-label",o?"\u64AD\u653E\u8BFE\u7A0B\u9884\u89C8":"\u6682\u505C\u8BFE\u7A0B\u9884\u89C8"),t.classList.toggle("paused",o),u&&a&&!o&&!document.hidden&&(c=requestAnimationFrame(x))}return t.onclick=n.onclick=()=>{o=!o,_()},r.addEventListener("change",()=>{o=r.matches,_()}),document.addEventListener("visibilitychange",_),new IntersectionObserver(([m])=>{a=m.isIntersecting,_()}).observe(n),(m,p)=>{u=m,h=0,d=p(s),f(),_()}}var nu=Je(()=>{Ja();ti()});function Ld(n,t,e){let i={43:[-4.9,-2.3,-4.9,2.3],44:[-4.9,-2.3,-4.9,2.3],45:[-1.65,2.1,-1.65,7.9],46:[-1.65,2.1,-1.65,7.9],47:[-1.58,2.2,1.18,2.2],48:[-1.58,2.2,1.18,2.2],10:[-5.23,6.1,-2.1,6.1],11:[-3.35,4.9,3.35,4.9],22:[-2.42,6.7,.37,6.7],42:[-.37,-5,2.42,-5],39:[1.32,7.3,3.56,7.3],40:[-1.3,2.4,1.3,2.4],41:[-1.75,2,-1.75,8]};if(!i[t])return;let[s,r,o,a]=i[t],c=n.getTransform(),l=c.transformPoint({x:s*e,y:r}),h=c.transformPoint({x:o*e,y:a}),u=Math.abs(l.y-h.y)>Math.abs(l.x-h.x),d=Number(Math.hypot(o-s,a-r).toFixed(2))+" m";n.save(),n.resetTransform(),n.strokeStyle="#ffcf76",n.lineWidth=4,n.beginPath(),n.moveTo(l.x,l.y),n.lineTo(h.x,h.y);for(let y of[l,h]){let M=u?11:0,g=u?0:11;n.moveTo(y.x-M,y.y-g),n.lineTo(y.x+M,y.y+g)}let f=(l.x+h.x)/2,x=(l.y+h.y)/2,_=f,m=x;u&&!rn.includes(t)?(m=x+Math.sign(x-310)*(Math.abs(l.y-h.y)/2+52),m<165&&f>720&&(_=f-168)):t===47||t===48?_=Math.max(l.x,h.x)+125:t!==11&&t!==41&&!rn.includes(t)&&(_=f+e*(Math.abs(l.x-h.x)/2+104)),n.moveTo(f,x),n.lineTo(_,m),n.stroke(),n.font="bold 36px system-ui",n.textAlign="center",n.textBaseline="middle";let p=n.measureText(d).width+34;n.fillStyle="#162130",n.beginPath(),n.roundRect(_-p/2,m-29,p,58,13),n.fill(),n.fillStyle="#ffcf76",n.fillText(d,_,m),n.restore()}function iu(n,t,e,i,s){let r=n.getContext("2d"),o=n.width,a=n.height;r.save(),r.fillStyle="#253342",r.fillRect(0,0,o,a),r.fillStyle="#ffffff16";for(let h=0;h<o;h+=28)for(let u=0;u<a;u+=28)r.fillRect(h,u,2,2);let c=[];if(r.translate(o/2,a/2),t>=2&&t<=4)r.scale(57,57),r.rotate(-Math.PI/2),r.translate(-1.36*e,-5),c=i;else if(t===-1){r.scale(46,46),r.translate(0,-2.5);for(let h=-3;h<=3;h++)c.push({...lt("bay",h*3.1,4.55),target:!1});c.push(lt("ego",5*e,-.6,-e*Math.PI/2),lt("car",-3.1,4.7),lt("car",3.1,4.9)),t===-1&&c.push(lt("bed",-8,0,Math.PI/2),lt("pillar",-5,1),lt("cone",-1,0))}else{c=i;let h=c.filter(p=>["ego","bay","car"].includes(p.kind)),u=h.map(p=>p.x),d=h.map(p=>p.z),f=[22,39,41,42,45,46].includes(t),x=Math.max(...u)-Math.min(...u),_=Math.max(...d)-Math.min(...d),m=t===13||t===16?24:f?Math.min(o/(_+7),a/(x+9)):Math.min(o/(x+8),a/(_+(t===10||t===11||rn.includes(t)?10:6)));f&&r.rotate(Math.PI/2),r.scale(m,m),t===13||t===16?r.translate(0,-4):r.translate(-(Math.max(...u)+Math.min(...u))/2,-(Math.max(...d)+Math.min(...d))/2+(t===10||t===11?1:0))}s&&tu(r,s.bounds);for(let h of is(c))if(!(s&&h.kind==="ego")&&(h.unmarked||Pn(r,h,46),h.kind==="bed")){r.fillStyle="#76ae79";for(let u=-h.h/2+.5;u<h.h/2;u+=.85)r.beginPath(),r.arc(h.x,h.z+u,.38,0,7),r.fill()}Ld(r,t,mo(t)?e:1);let l=r.getTransform();return r.restore(),l}function su(n,t,e,i,s){let r=Jt("home"),o=Jt("driving"),a=eu(Jt("preview"),Jt("previewToggle"),Jt("previewProgress")),c=Ni,l=Fi[0],h=1,u=0,d=()=>Fi.find(g=>!zs().has(g))??Fi[0];function f(g){l=g;let[,I,C,A]=os[g],L=(W,et)=>rs(W,et,h);Jt("courseTitle").textContent=L(I,g),Jt("focus").textContent=L(C,g),Jt("difficulty").textContent=A,Jt("mirrorLot").hidden=!mo(g),Jt("pairLesson").hidden=!rn.includes(g),Jt("pairLesson").textContent=g%2?"\u540C\u573A\u5730\u7EC3\u51FA\u5E93 \u2192":"\u540C\u573A\u5730\u7EC3\u5165\u5E93 \u2192",Jt("mirrorLot").textContent=hi.includes(g)||rn.includes(g)?h>0?"\u5DE6\u53F3\u4E92\u6362 \u21C4":"\u6062\u590D\u539F\u5411 \u21C4":L("\u53F3\u4FA7\u5165\u4F4D \u21C4",g),Jt("breadcrumb").textContent=c[u][0]+"\u3000/\u3000\u7B2C "+(c[u][2].indexOf(g)+1)+" \u8BFE";let w=zs();Jt("overall").textContent="\u4E3B\u7EBF "+Fi.filter(W=>w.has(W)).length+" / "+Fi.length;let b=Jt("categories");b.replaceChildren(),c.forEach(([W,et,X],ot)=>{let Z=document.createElement("button");Z.className="chapterRow",Z.setAttribute("aria-label",W),Z.setAttribute("aria-expanded",String(u===ot));let pt=String(ot+1).padStart(2,"0");if(Z.innerHTML="<span>"+pt+"</span>"+W+"<em>"+X.filter(Ot=>w.has(Ot)).length+" / "+X.length+"\u3000"+(ot===u?"\u2212":"+")+"</em>",Z.onclick=()=>{u=ot,f(X.find(Ot=>!w.has(Ot))??X[0]),b.querySelector("[aria-expanded=true]").scrollIntoView({block:"nearest"})},b.append(Z),u!==ot)return;let xt=document.createElement("div");xt.id="choices";let Ct=document.createElement("p");Ct.id="objective",Ct.textContent=et,xt.append(Ct);for(let Ot of X){let Xt=document.createElement("button");Xt.classList.toggle("selected",Ot===g),Xt.dataset.id=Ot,Xt.innerHTML="<span>"+(w.has(Ot)?"\u2713":"\u25CB")+"</span>"+L(os[Ot][1],Ot)+"<em>"+os[Ot][3]+"</em>",Xt.onclick=()=>{f(Ot),innerWidth<731&&(r.scrollTop=0)},xt.append(Xt)}b.append(xt)});let{items:D,path:G}=ss(g,!1,h),k=Qh(D,G,g,h);a(k,W=>iu(W,g,h,D,k))}function x(g,I=g[0][2][0]){c=g,u=Math.max(0,g.findIndex(C=>C[2].includes(I)));for(let[C,A]of Object.entries({path:Ni,issues:Xa,places:qa}))Jt(C).classList.toggle("selected",A===g);f(I)}function _(g){Jt("classes").classList.toggle("chosen",g==="classes"),Jt("free").classList.toggle("chosen",g==="free"),Jt("catalog").hidden=g==="free",Jt("sandbox").hidden=g==="classes"}function m(g){g&&(s(),Jt("resumeTitle").textContent=g),!r.hidden&&location.hash!=="#drive"&&window.history.pushState(null,"","#drive"),r.hidden=!0,o.hidden=!1}function p(){for(let g of document.querySelectorAll("dialog[open]"))g.close();t(),o.hidden=!0,r.hidden=!1,_("classes"),Jt("continueRun").hidden=!1,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search),r.scrollTop=0,f(l)}window.addEventListener("popstate",()=>{location.hash==="#drive"&&Jt("resumeTitle").textContent?m():r.hidden&&p()}),Jt("homeBtn").onclick=g=>{g.preventDefault(),p()},Jt("reviewHome").onclick=p,Jt("continueRun").onclick=()=>m(),Jt("path").onclick=()=>x(Ni,d()),Jt("issues").onclick=()=>x(Xa),Jt("places").onclick=()=>x(qa),Jt("nextLesson").onclick=()=>{_("classes"),x(Ni,d()),p()},Jt("pairLesson").onclick=()=>x(Ni,kh(l)),Jt("mirrorLot").onclick=()=>{h*=-1,f(l)};for(let g of["classes","free"])Jt(g).onclick=()=>_(g);for(let g of["watch","begin"])Jt(g).onclick=()=>{m((g==="watch"?"\u793A\u8303 \xB7 ":"")+Jt("courseTitle").textContent),n(l,h,g==="watch")};for(let g of["createLot","driveFree","bay","parallel"])Jt(g).onclick=()=>{let I=["bay","parallel"].includes(g);m(I?Jt(g).textContent:"\u81EA\u7531\u7EC3\u4E60\u573A"),e(g==="createLot",Jt("environment").value,I?g:null)};Jt("archive").onclick=i,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search);let y=new URLSearchParams(location.search).get("lesson"),M=Ni.flatMap(g=>g[2]).find(g=>String(g)===y);return iu(Jt("freeArt"),-1,1),x(Ni,M??d()),Jt("boot").remove(),m}var Jt,ru=Je(()=>{nu();Ar();Ya();Lr();ti();Jt=n=>document.getElementById(n)});function $a(n,t){let e=1/0;for(let[i,s]of[[n,t],[t,n]])for(let r of[-1,1])for(let o of[-1,1]){let a=Xe(Ae(i,r*i.w/2,o*i.h/2),s);e=Math.min(e,Math.hypot(Math.max(0,Ce(a.x)-s.w/2),Math.max(0,Ce(a.z)-s.h/2)))}return e}function ou(n,t,e,i,s){let r=n.at(-1),o=[],a={},c=[],l=ve(r.pose),h=s?"\u65B9\u5411\u8BAD\u7EC3 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C":"\u81EA\u7531\u9A7E\u9A76 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C",u=null,d=0;for(let _=1;_<n.length;_++)d+=Math.hypot(n[_].pose.x-n[_-1].pose.x,n[_].pose.z-n[_-1].pose.z);if(e&&!s){let _=Ke(r.pose,e),m=Ce(_.t)*180/Math.PI,p=Er(l,e.box),y=[["\u65E0\u78B0\u649E",r.stopped?0:25,25],["\u5165\u4F4D",p?30:0,30],["\u4F4D\u7F6E",Math.max(0,20-Math.round(30*Ce(_.x)+16*Ce(_.z))),20],["\u671D\u5411",Math.max(0,15-Math.round(m*1.5)),15],["\u56DE\u6B63",Math.max(0,10-Math.round(10*Ce(r.turn))),10]];u=d<.02&&!p?0:y.reduce((g,I)=>g+I[1],0),h=d<.02&&!p?"\u672A\u884C\u9A76 \xB7 0 \u5206":y.map(([g,I,C])=>g+" "+I+"/"+C).join("\u3000");let M=t.find(g=>g.kind==="bed");if(M){let g=1/0,I=0;n.forEach((C,A)=>{let L=$a(ve(C.pose),M);L<g&&(g=L,I=A)}),c.push("\u8DDD\u82B1\u575B\u6700\u8FD1\u7EA6 "+ni(g)+" \u5398\u7C73\uFF08"+n[I].time.toFixed(1)+" \u79D2\uFF09")}for(let g of t.filter(I=>I.kind==="curb"||e.par&&I.kind==="car"&&Ce(I.x-e.x)<1.5))c.push((g.kind==="curb"?"\u8DEF\u6CBF":g.z<e.z?"\u524D\u8F66":"\u540E\u8F66")+"\u95F4\u8DDD "+ni($a(l,g))+" \u5398\u7C73")}let f="",x;for(let[_,m]of n.entries()){let p=m.kind;if(!p)continue;a[p]=(a[p]||0)+1;let y=p,M="\u81EA\u7531\u9A7E\u9A76\uFF0C\u672A\u6307\u5B9A\u76EE\u6807\u3002";if(p==="\u8D77\u6B65"&&(y=xo(m.gear)+"\u8D77\u6B65 \xB7 "+on(m.turn)),p==="\u6362\u6321"&&(y="\u6362\u6321\u81F3"+xo(m.to)),p==="\u8F6C\u5411"&&(y=mn(m.turn,m.to)+(m.to?" \xB7 "+on(m.to):"")),p==="\u5239\u505C"&&(y=m.stopped+"\uFF0C\u81EA\u52A8\u5239\u505C"),s)M=s.task;else if(e){let I=JSON.stringify(m.pose);I!==f&&(x=Ln(m.pose,e)?[]:i(m.pose,650),f=I);let C=x?.[0];if(!x)M="\u672A\u627E\u5230\u53EF\u9760\u8DEF\u7EBF\u3002\u5148\u505C\u4E0B\u770B\u95F4\u8DDD\uFF0C\u5C1D\u8BD5\u4ECE\u4E0A\u4E00\u6B65\u91CD\u7EC3\u3002";else if(!C)M="\u5DF2\u5230\u76EE\u6807\uFF0C\u505C\u8F66\u5E76\u56DE\u6B63\u3002";else{let A=C.wheel-m.turn,L=Ce(A)<.035?"\u4FDD\u6301\u65B9\u5411":mn(m.turn,C.wheel);M=(C.dir!==m.gear?"\u505C\u7A33\u6362\u6321\uFF0C":"")+L+"\uFF0C"+xo(C.dir)+"\u7EA6 "+C.len.toFixed(2)+" \u7C73\u3002",p==="\u8F6C\u5411"&&Ce(m.to-C.wheel)>.06&&(M+="\u8FD9\u6B21\u8F6C\u5411\u4E0E\u53C2\u8003\u76F8\u5DEE "+ei(m.to-C.wheel)+"\u3002"),p==="\u8D77\u6B65"&&(C.dir!==m.gear||Ce(A)>.06)&&(M+="\u5148\u8C03\u6574\u518D\u8D77\u6B65\u3002")}}m.stopped&&(M="\u9000\u56DE\u5239\u505C\u524D\uFF0C\u5148\u7F29\u77ED\u4E0A\u4E00\u6BB5\u884C\u7A0B\uFF0C\u68C0\u67E5\u8F66\u89D2\u3002");let g=x?.[0];o.push({index:_,time:+m.time.toFixed(2),actual:y,tip:M,kind:p,step:g,nextWheel:x?.[1]?.dir===g?.dir?x?.[1]?.wheel:void 0})}return{score:u,summary:h,counts:a,events:o,extra:c.join(" \xB7 "),distance:d.toFixed(2)}}function Ka({items:n,events:t,frames:e}){let i=Fs(n);if(!i)return[];let s=n.filter(Li);function r(a){let c=Ke(a,i);return[ni(c.x),ni(c.z),Math.round(c.t*1800/Math.PI)/10]}let o=null;return t.map((a,c)=>{let l=e[a.index],h=t[c+1]?.index??e.length-1,u="",d=0,f;if((a.kind==="\u6362\u6321"||l.stopped)&&(o=null),a.kind==="\u8D77\u6B65"&&!o&&a.step?.dir===l.gear&&Ce(a.step.wheel-l.turn)<.035&&a.nextWheel!=null&&(o={number:c+1,step:a.step,next:a.nextWheel,travel:0}),a.kind==="\u8F6C\u5411"){if(u="\u65F6\u673A\u4F9D\u636E\u4E0D\u8DB3",o){let{number:m,step:p,next:y,travel:M}=o;if(Ce(y-p.wheel)>.06&&(l.to-l.turn)*(y-p.wheel)>0&&Ce(l.to-y)<.06){let g=ni(M-p.len),I=Ce(g)<=10?"\u63A5\u8FD1\u53C2\u8003\u70B9":(g<0?"\u65E9":"\u665A")+Ce(g)+"\u5398\u7C73";u="\u5BF9\u7167\u7B2C"+m+"\u6B65\u8D77\u6B65\u65F6\u7684\u8DEF\u7EBF\uFF0C"+I+"\uFF08\u53C2\u8003\u884C\u9A76"+ni(p.len)+"\u5398\u7C73\uFF0C\u5B9E\u9645"+ni(M)+"\u5398\u7C73\uFF09"}}o=null}for(let m=a.index;m<=h;m++){let p=e[m].pose;if(m>a.index){let M=e[m-1].pose;d+=Math.hypot(p.x-M.x,p.z-M.z)}o&&(e[m].gear!==o.step.dir||Ce(e[m].turn-o.step.wheel)>=.035)&&(o=null);let y=Oi(p,s)[0];y&&(!f||y.gap<f.gap)&&(f=y)}o&&(o.travel+=d);let x=f?f.direction+$e[f.kind]+"\u7EA6"+ni(f.gap)+"\u5398\u7C73":"";return{margins:pn(ve(l.pose),i.box).map(ni),start:r(l.pose),finish:r(e[h].pose),distance:ni(d),gap:x,timing:u,gear:xo(a.kind==="\u6362\u6321"?l.to:l.gear),turn:l.turn,to:a.kind==="\u8F6C\u5411"?l.to:l.turn}})}function au(n){if(!n)return"";let[t,e,i]=n.start;return"\u76F8\u5BF9\u76EE\u6807\uFF0C"+[t?(t>0?"\u504F\u53F3":"\u504F\u5DE6")+Ce(t)+"\u5398\u7C73":"\u6A2A\u5411\u5C45\u4E2D",e?(e>0?"\u504F\u540E":"\u504F\u524D")+Ce(e)+"\u5398\u7C73":"\u524D\u540E\u5C45\u4E2D",i?"\u8F66\u5934\u504F"+(i>0?"\u5DE6":"\u53F3")+Ce(i)+"\xB0":"\u8F66\u5934\u5BF9\u9F50"].join("\uFF0C")+"\u3002"+(n.distance?"\u672C\u6BB5\u884C\u9A76"+n.distance+"\u5398\u7C73\u3002":"")+(n.gap?"\u6700\u8FD1\u8DDD"+n.gap+"\u3002":"")+(n.timing?n.timing+"\u3002":"")}function Dd(n,t){let e;try{e=JSON.parse(n)}catch{}let i=(r,o)=>typeof r=="string"&&r.trim()&&r.length<=o,s=r=>Number.isInteger(r)&&r>=1&&r<=t;if(!e||!Number.isInteger(e.score)||e.score<0||e.score>100||!i(e.next,160)||!Array.isArray(e.points)||e.points.length>3||!e.points.every(r=>r&&s(r.start)&&s(r.end)&&r.start<=r.end&&i(r.issue,40)&&[r.look,r.action,r.until].every(o=>i(o,80)))||new Set(e.points.map(r=>r.start)).size!==e.points.length)throw Error("AI \u70B9\u8BC4\u683C\u5F0F\u6216\u6B65\u53F7\u6709\u8BEF\uFF0C\u8BF7\u91CD\u8BD5");for(let r of e.points)r.fix=[r.look,r.action,r.until].join(" \xB7 ");return e}function lu(n,t){let e=[];for(let i of n.matchAll(/(?:步骤\s*|第\s*)(\d+)(?:\s*步?\s*[-~～至—–]\s*(?:第\s*)?(\d+))?\s*步?[：:，、\s]*([^\n]*)/g)){let s=+i[1],r=+(i[2]||i[1]);if(s<1||r>t||r<s||e.some(c=>c.start===s))continue;let[o,a]=i[3].split(/(?:改法|建议)[：:]/);e.push({start:s,end:r,issue:o.split(/[。，]/)[0].slice(0,28)||"\u56DE\u770B\u64CD\u4F5C",fix:a?.slice(0,70)||""})}return e}async function ja(n,t,e,i=Ka(t),s){let r={\u573A\u666F:t.name,\u7ED3\u679C:t.result,\u6D4B\u91CF:t.detail,\u5206\u9879:t.summary,\u884C\u9A76\u7C73:t.distance,\u6B21\u6570:t.counts,\u5B57\u6BB5:"\u6B65\u53F7\u3001\u79D2\u3001\u52A8\u4F5C\u3001\u53C2\u8003\u3001\u6267\u884C\u6321\u4F4D\u3001\u65B9\u5411\u76D8\u5F00\u59CB\u5708\u6570\u3001\u76EE\u6807\u5708\u6570\uFF08\u53F3\u6B63\uFF09\u3001\u8D77\u70B9\u3001\u81F3\u4E0B\u4E00\u6B65\u6216\u7ED3\u675F\u65F6\u7684\u4F4D\u7F6E\u3001\u672C\u6BB5\u884C\u7A0B\u5398\u7C73\u3001\u672C\u6BB5\u91C7\u6837\u6700\u8FD1\u969C\u788D\u3001\u8F6C\u5411\u65F6\u673A\u3001\u5F00\u59CB\u65F6\u8F66\u8EAB\u8DDD\u8F66\u4F4D\u5DE6/\u53F3/\u524D/\u540E\u8FB9\u7EBF\u7684\u6709\u7B26\u53F7\u4F59\u91CF\u5398\u7C73\uFF08\u8D1F\u6570\u8868\u793A\u8D85\u51FA\u8BE5\u8FB9\uFF0C\u8FDB\u573A\u9014\u4E2D\u6B63\u5E38\uFF09\u3002\u4F4D\u7F6E\u4E3A[\u8F66\u8EAB\u4E2D\u5FC3\u504F\u53F3\u5398\u7C73,\u504F\u540E\u5398\u7C73,\u8F66\u5934\u504F\u5DE6\u5EA6]\uFF0C\u4EE5\u76EE\u6807\u505C\u8F66\u59FF\u6001\u4E3A\u51C6\uFF0C\u8D1F\u6570\u53CD\u5411\u3002",\u64CD\u4F5C:t.events.map((u,d)=>{let f=i[d],x=[d+1,u.time,u.actual,u.tip];return f?[...x,f.gear,f.turn,f.to,f.start,f.finish,f.distance,f.gap,f.timing,f.margins]:x})};s&&(r.\u4EC5\u70B9\u8BC4\u6B65\u53F7=r.\u64CD\u4F5C.slice(s.from,s.end).map(u=>u[0]),r.\u64CD\u4F5C=r.\u64CD\u4F5C.slice(Math.max(0,s.from-4),s.end+4));let o=Ir(t.items,t.lessonId,t.name);r.\u672C\u8F66\u793A\u8303\u8DEF\u7EBF=fo(t.items,t.frames[0]?.pose,t.reference),o&&(r.\u76F4\u89D2\u5F2F\u70B9\u4F4D=Pr(o),r.\u5404\u6B65\u4E0E\u793A\u8303\u5BF9\u7167=r.\u64CD\u4F5C.map(([u])=>[u,Os(o,t.frames[t.events[u-1].index].pose)]));let a=JSON.stringify(r);if(a.length>5e4)throw Error("\u8BB0\u5F55\u8FC7\u957F\uFF0C\u5DF2\u4FDD\u7559\u5B8C\u6574\u7684\u672C\u5730\u9010\u6B65\u590D\u76D8\u3002");let c=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},response_format:{type:"json_object"},max_tokens:s?3e3:1400,messages:[{role:"system",content:(s?"\u4F60\u662F\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\uFF0C\u76F4\u63A5\u8DDF\u65B0\u624B\u8BF4\u8BDD\u3002\u5BF9\u5B57\u6BB5\u201C\u4EC5\u70B9\u8BC4\u6B65\u53F7\u201D\u6307\u5B9A\u7684\u6BCF\u4E00\u6B65\u5206\u522B\u7ED9\u51FA\u5224\u65AD\u3001\u4F9D\u636E\u548C\u4E0B\u4E00\u6B21\u5177\u4F53\u6539\u6CD5\uFF0C\u5408\u7406\u64CD\u4F5C\u4E5F\u8BF4\u6E05\u5E94\u4FDD\u6301\u4EC0\u4E48\u3002\u7ED3\u5408\u524D\u540E\u64CD\u4F5C\u8BF4\u660E\u505C\u8F66\u6216\u6362\u6321\u662F\u5426\u5FC5\u8981\uFF0C\u4E0D\u80FD\u4EC5\u51ED\u6B21\u6570\u6263\u5206\u3002\u6BCF\u6B65\u7528\u77ED\u53E5\u8BF4\u6E05\u770B\u54EA\u513F\u3001\u600E\u4E48\u52A8\u3001\u5230\u54EA\u513F\u505C\uFF0C\u6700\u591A55\u5B57\u3002\u4E25\u683C\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u952E\u4E3A\u5341\u8FDB\u5236\u6B65\u53F7\uFF0C\u503C\u4E3A\u4E2D\u6587\u70B9\u8BC4\u5B57\u7B26\u4E32\uFF0C\u4E0D\u5408\u5E76\u6216\u9057\u6F0F\uFF0C\u4E0D\u8F93\u51FA\u5176\u4ED6\u5185\u5BB9\u3002":'\u4F60\u662F\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\uFF0C\u76F4\u63A5\u8DDF\u65B0\u624B\u8BF4\u8BDD\u3002\u4EC5\u8FD4\u56DE JSON\uFF0C\u7ED3\u6784\u793A\u4F8B {"score":82,"points":[{"start":5,"end":8,"issue":"\u6253\u65E9\u4E86","look":"\u770B\u53F3\u4FA7\u5899\u89D2","action":"\u5148\u6446\u76F4\u8F66\u8EAB","until":"\u505C\u4E0B\u786E\u8BA4\u53F3\u540E\u8F6E\u7684\u7A7A\u9699"}],"next":"\u4E0B\u6B21\u5148\u7EC3\u6446\u6B63\u518D\u5012\u5165"}\u3002\u4E0D\u8981\u7167\u6284\u793A\u4F8B\u3002score \u4E3A0\u5230100\u6574\u6570\uFF0C\u672A\u5165\u4F4D\u6700\u9AD859\uFF0C\u78B0\u649E\u6700\u9AD839\u3002points \u6700\u591A3\u6BB5\uFF0C\u9996\u6BB5\u662F\u6709\u4F9D\u636E\u7684\u6700\u5173\u952E\u5931\u8BEF\uFF0C\u533A\u5206\u8D77\u56E0\u548C\u540E\u7EED\u8865\u6551\u3002start \u662F\u5E94\u91CD\u7EC3\u7684\u52A8\u4F5C\u5F00\u59CB\u6B65\u53F7\uFF0Cend \u662F\u6700\u540E\u4E00\u6B65\uFF0C\u5747\u53D6\u5B9E\u9645\u6574\u6570\u6B65\u53F7\uFF0C\u5355\u6B65\u4E24\u8005\u76F8\u540C\uFF0C\u6CA1\u6709\u4F9D\u636E\u5219\u7A7A\u6570\u7EC4\u3002issue \u6700\u591A12\u5B57\u8BF4\u6E05\u95EE\u9898\uFF0Clook \u53EA\u8BF4\u770B\u54EA\u8FB9\u3001\u4EC0\u4E48\u7269\u4F53\u3001\u4E0E\u8EAB\u4F53\u54EA\u91CC\u5BF9\u9F50\uFF0Caction \u53EA\u8BF4\u6B64\u65F6\u6321\u4F4D\u548C\u65B9\u5411\u76D8\u600E\u4E48\u6253\uFF0Cuntil \u53EA\u8BF4\u4F55\u65F6\u505C\u8F66\u3001\u56DE\u6B63\u6216\u6362\u5411\u3002\u6BCF\u9879\u4E00\u53E5\uFF0C\u6700\u591A30\u5B57\u3002\u4E0D\u8981\u8BF4\u201C\u6B64\u65F6\u5E94\u201D\u201C\u907F\u514D\u8FC7\u65E9\u201D\u201C\u8C03\u6574\u65F6\u673A\u201D\uFF0C\u76F4\u63A5\u8BF4\u52A8\u4F5C\u3002next \u752820\u5B57\u5185\u8BF4\u4E0B\u6B21\u53EA\u7EC3\u4EC0\u4E48\u3002')+"\u7528\u65E5\u5E38\u53E3\u8BED\uFF0C\u4E0D\u5199\u672F\u8BED\u6216\u957F\u6BB5\u63A8\u7406\uFF0C\u4E0D\u91CD\u590D\u6B65\u53F7\u3002\u7ED9\u51FA\u80FD\u7167\u505A\u7684\u53C2\u7167\uFF0C\u4F18\u5148\u4F7F\u7528\u76F4\u89D2\u5F2F\u70B9\u4F4D\u548C\u672C\u8F66\u793A\u8303\u8DEF\u7EBF\u3002\u793A\u8303\u6BB5\u53F7\u4E0D\u662F\u64CD\u4F5C\u6B65\u53F7\uFF0C\u5148\u6838\u5BF9\u8F66\u4F4D\u3001\u8F66\u5934\u671D\u5411\u3001\u6863\u4F4D\u548C\u524D\u540E\u52A8\u4F5C\u3002\u53C2\u8003\u8DDD\u79BB\u662F\u6CBF\u8F66\u8EAB\u65B9\u5411\u91CF\u7684\u3002\u5DF2\u7ECF\u504F\u79BB\u5C31\u5148\u505C\u4E0B\u91CD\u65B0\u89C2\u5BDF\uFF0C\u4E0D\u80FD\u5F3A\u884C\u5957\u7528\u793A\u8303\uFF0C\u4E0D\u627F\u8BFA\u4E00\u628A\u8FDB\u3002\u4E0D\u5F97\u628A\u201C\u8F66\u5934\u6307\u5411\u8F66\u4F4D\u201D\u5F53\u4F5C\u56DE\u6B63\u4F9D\u636E\u3002\u6CA1\u6709\u53EF\u9760\u70B9\u4F4D\u5C31\u76F4\u63A5\u8BF4\u770B\u54EA\u4E24\u5904\u95F4\u8DDD\u3002\u53EA\u5728\u65F6\u673A\u5B57\u6BB5\u660E\u786E\u65E9\u665A\u65F6\u624D\u8BF4\u76F8\u5BF9\u53C2\u8003\u70B9\u65E9\u665A\uFF0C\u4E0D\u63A8\u65AD\u5FC5\u7136\u56E0\u679C\u3002\u4F9D\u636E\u4E0D\u8DB3\u5C31\u8BF4\u660E\uFF0C\u539F\u5730\u8F6C\u5411\u7ED3\u5408\u540E\u7EED\u884C\u9A76\u5206\u6790\u3002\u8DEF\u7EBF\u4EC5\u4F9B\u53C2\u8003\uFF0C\u5141\u8BB8\u591A\u79CD\u5408\u7406\u8D70\u6CD5\uFF0C\u4E0D\u7F16\u9020\u8DDD\u79BB\u6216\u89C2\u5BDF\u52A8\u4F5C\uFF0C\u4E0D\u628A\u6A21\u62DF\u53C2\u6570\u5F53\u4F5C\u5B9E\u8F66\u6807\u51C6\u3002\u6253\u5230\u5934\u8BF4\u5DE6\u6253\u6B7B\u6216\u53F3\u6253\u6B7B\uFF0C\u56DE\u6B63\u76F4\u63A5\u8BF4\u56DE\u6B63\uFF0C\u5176\u4ED6\u8F6C\u52A8\u91CF\u7528\u6570\u5B57\u5708\u6570\u3002"},{role:"user",content:a}]})});if(!c.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548",402:"\u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41"}[c.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");let l=(await c.json()).choices?.[0]?.message?.content?.trim();if(!l)throw Error("\u672A\u8FD4\u56DE\u6709\u6548\u8BB2\u89E3");if(!s)return Dd(l,t.events.length);let h;try{h=JSON.parse(l.replace(/^```(?:json)?\s*|\s*```$/gi,""))}catch{}if(!h||Array.isArray(h)||Object.keys(h).length!==r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.length||r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.some(u=>typeof h[u]!="string"||!h[u].trim()))throw Error("AI \u8FD4\u56DE\u7684\u6B65\u9AA4\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u7EE7\u7EED\u70B9\u8BC4");return r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.map(u=>h[u].trim())}function Oi(n,t){let e=ve(n),i=[];for(let s of t){let r=Xe(s,e);if(["wall","curb","bed"].includes(s.kind)){let l=Xe(e,s),h=(u,d)=>Math.max(-d/2,Math.min(d/2,u));r=Xe(Ae(s,h(l.x,s.w),h(l.z,s.h)),e)}let a=["round","post"].includes(s.kind)?Math.max(0,Math.hypot(Math.max(0,Ce(r.x)-.9),Math.max(0,Ce(r.z)-2.2))-s.w/2):$a(e,s),c=Ce(r.x)<.9?r.z<0?"\u524D":"\u540E":Ce(r.z)<2.2?r.x<0?"\u5DE6":"\u53F3":(r.x<0?"\u5DE6":"\u53F3")+(r.z<0?"\u524D":"\u540E");i.push({kind:s.kind,direction:c,gap:a})}return i.sort((s,r)=>s.gap-r.gap)}var Ce,ni,xo,cu=Je(()=>{po();ti();Di();Cr();Ce=Math.abs,ni=n=>Math.round(n*100),xo=n=>n>0?"\u5012\u8F66":"\u524D\u8FDB"});function So(n){let t=[0,.58,0,0,Tn,.5*Tn,0,0,0][n],e=(s,r,o,a=0)=>{let c=Ae({x:0,z:4,t},r,o);return lt(s,c.x,c.z,t+a)},i=[e("ego",n===3?.65:0,-7,n===3?.24:0),{...e("bay",0,0),target:!0}];for(let s of[-1,1])i.push(e("bay",3.1*s,0),{...e("car",3.1*s,0),color:s<0?14082027:13986884}),n===2&&i.push(e("pillar",1.58*s,-2.5));if(n===6&&i.push(e("round",-1.55,-2.6),e("round",1.55,-2.6)),n===7&&i.push(e("post",-1.2,-2),e("post",1.2,-2),e("stop",0,1.53,Tn/2)),n===8&&i.push(e("wall",0,2.68,Tn/2),e("bed",-1.55,-4.5)),n===5){let s=e("wall",0,3.1,Tn/2);s.h=10,i.push(s)}return i}function bo(n){if(!Array.isArray(n)||n.length>400||n.filter(t=>t.kind==="ego").length!==1||n.filter(t=>t.target).length>1)throw Error();return n.map(t=>{if(!Object.hasOwn($e,t.kind)||!["x","z","w","h","t"].every(i=>Number.isFinite(t[i])&&Ur(t[i])<=100)||t.w<.04||t.h<.04||t.h>40||t.w>40)throw Error();let e=lt(t.kind,t.x,t.z,t.t);return["ego","car","cone"].includes(t.kind)||Object.assign(e,{w:t.w,h:t.h}),Ai(e)&&(e.h=e.w),t.kind==="car"&&Number.isInteger(t.color)&&t.color>=0&&t.color<=16777215&&(e.color=t.color),t.kind==="bay"&&t.target&&(e.target=!0,e.shift=Number.isFinite(t.shift)&&Ur(t.shift)<=Math.max(0,(t.h-4.4)/2)+.001?t.shift:0,e.side=Number.isFinite(t.side)&&Ur(t.side)<=Math.max(0,(t.w-1.8)/2)+.001?t.side:0),e})}function fu(n){let t=Pt("studio"),e=Pt("draft"),i=e.getContext("2d"),s=[],r,o=[],a="pick",c=[],l=[],h=null,u=1,d=1,f=!0,x=0,_=4,m,p=[],y=null,M=()=>o.at(-1),g=R=>Pt("edNote").textContent=R;function I(){try{p=JSON.parse(localStorage.getItem(Dr)||"[]")}catch{p=[]}}function C(){Pt("saved").replaceChildren(new Option("\u6211\u7684\u573A\u5730",""),...p.map((R,N)=>new Option(R.name,N))),A()&&Pt("saved").append(new Option("\u6062\u590D\u8349\u7A3F","draft"))}function A(){try{return!!localStorage.getItem(Dr+".draft")}catch{return!1}}function L(){try{localStorage.setItem(Dr+".draft",JSON.stringify({name:Pt("lotName").value,items:s}))}catch{g("\u65E0\u6CD5\u672C\u5730\u4FDD\u5B58\uFF0C\u8BF7\u5BFC\u51FA\u6587\u4EF6")}}function w(){c.push(_o(s)),c.length>80&&c.shift(),l=[]}function b(R){w(),R(),W()}function D(R,N){R.length&&(N.push(s),s=R.pop(),o=[],y=null,W())}function G(R){a=R,y=null;for(let N of t.querySelectorAll("#palette button,#toolsFixed button"))N.classList.toggle("active",N.dataset.kind===R);g(R==="pick"?"\u62D6\u52A8\u79FB\u4F4D \xB7 \u62D6\u5706\u70B9\u65CB\u8F6C \xB7 \u70B9\u5C5E\u6027\u6539\u5C3A\u5BF8":R==="line"?"\u6309\u4F4F\u62D6\u51FA\u76F4\u7EBF\uFF0C\u70B9\u51FB\u4E0B\u4E00\u70B9\u7EED\u753B\u3002\u53CC\u51FB\u6216 Esc \u7ED3\u675F":["wall","curb","stop"].includes(R)?"\u62D6\u51FA\u8D77\u70B9\u548C\u7EC8\u70B9\uFF0C\u6216\u8F7B\u70B9\u653E\u7F6E\u9ED8\u8BA4\u957F\u5EA6":R==="pan"?"\u62D6\u52A8\u753B\u5E03\uFF0C\u70B9\u5168\u666F\u590D\u4F4D":"\u70B9\u5730\u56FE\u653E\u7F6E"+$e[R]+"\uFF0C\u62D6\u52A8\u53EF\u6307\u5B9A\u671D\u5411")}function k(R,N){s=_o(R),o=[s.find(z=>z.kind==="ego")],Pt("lotName").value=N,G("pick"),d=1,x=0,_=4,W()}function W(R=!0){let N=M();Pt("editTabs").children[1].textContent=N?"\u5C5E\u6027 \xB7 "+$e[N.kind]:"\u5C5E\u6027",Pt("delLot").disabled=!N||o.every(z=>z.kind==="ego"),Pt("copyLot").disabled=!N,Pt("which").textContent=o.length>1?"\u5DF2\u9009 "+o.length+" \u9879":N?$e[N.kind]+(N.target?" \xB7 \u76EE\u6807":""):"\u8BF7\u9009\u62E9\u7269\u4F53";for(let z of"xzwht"){let at=Pt("o"+z);at.disabled=!N||"wh".includes(z)&&["ego","car","cone"].includes(N.kind),at.value=N?Number((z==="t"?N.t*180/Tn:N[z]).toFixed(3)):""}Pt("aimFields").hidden=!N?.target,N?.target&&(Pt("lateral").value=N.side||0,Pt("depth").value=N.shift||0),Pt("setGoal").disabled=N?.kind!=="bay",Pt("setGoal").textContent=N?.target?"\u53D6\u6D88\u76EE\u6807 \xB7 \u81EA\u7531\u5F00":"\u8BBE\u4E3A\u505C\u8F66\u76EE\u6807",Pt("edUndo").disabled=!c.length,Pt("edRedo").disabled=!l.length,R&&L(),et()}function et(){if(!t.open)return;let R=e.clientWidth,N=e.clientHeight,z=devicePixelRatio||1;if(!R||!N)return;e.width=R*z,e.height=N*z,u=Math.max(1,Math.min((R-20)/28,(N-24)/24))*d,i.scale(z,z),i.translate(R/2,N/2+5),i.scale(u,u),i.translate(-x,-_),i.fillStyle="#243448",i.fillRect(-14,-8,28,24);for(let st=-14;st<=16;st++)i.fillStyle=st%5?"#314256":"#3b5065",st<=14&&i.fillRect(st,-8,1/u,24),st>=-8&&i.fillRect(-14,st,28,1/u);i.strokeStyle="#dcac58",i.lineWidth=1.4/u,i.strokeRect(-14,-8,28,24);for(let st of is(s))Pn(i,st,u,o.includes(st));let at=M();if(m=null,at){let st=Ae(at,0,-at.h/2);m=Ae(at,0,-at.h/2-26/u),i.lineWidth=2/u,i.strokeStyle="#78efff",i.beginPath(),i.moveTo(st.x,st.z),i.lineTo(m.x,m.z),i.stroke(),i.fillStyle="#62eaff",i.beginPath(),i.arc(m.x,m.z,7/u,0,2*Tn),i.fill()}y&&(i.fillStyle="#ffcc4c",i.beginPath(),i.arc(y.x,y.z,5/u,0,2*Tn),i.fill())}let X=R=>{let N=e.getBoundingClientRect();return{x:x+(R.clientX-N.left-N.width/2)/u,z:_+(R.clientY-N.top-N.height/2-5)/u}},ot=R=>f?hu(R*10)/10:R,Z=R=>f?hu(R*36/Tn)*Tn/36:R;function pt(R,N){if(f){for(let z of s)if(z!==N&&z.kind==="line")for(let at of[-1,1]){let st=Ae(z,0,at*z.h/2);if(Mo(st.x-R.x,st.z-R.z)*u<8)return st}}return{x:ot(R.x),z:ot(R.z)}}function xt(R,N,z){R.x=(N.x+z.x)/2,R.z=(N.z+z.z)/2,R.t=Math.atan2(z.x-N.x,z.z-N.z),R.h=Mo(z.x-N.x,z.z-N.z)}function Ct(R,N=o.map(z=>({...z}))){let z=N.at(-1);o.forEach((at,st)=>{let U=N[st],$=U.x-z.x,K=U.z-z.z;at.x=z.x+$*yo(R)+K*vo(R),at.z=z.z-$*vo(R)+K*yo(R),at.t=Math.atan2(vo(U.t+R),yo(U.t+R))})}e.onpointerdown=R=>{if(h)return;e.setPointerCapture(R.pointerId);let N=X(R),z=a,at=N;if(a==="pick")if(m&&Mo(N.x-m.x,N.z-m.z)*u<14)z="rotate";else{let st=is(s).reverse().find(U=>{let $=Xe(N,U);return Ur($.x)<U.w/2+4/u&&Ur($.z)<U.h/2+4/u});if(!st){o=[],W(!1);return}if(R.shiftKey){o=o.includes(st)?o.filter(U=>U!==st):[...o,st],W(!1);return}o.includes(st)||(o=[st]),z="move"}else if(a!=="pan"){if(s.length>=400){g("\u7269\u4F53\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650");return}w(),at=y||pt(N);let st=lt(a,at.x,at.z);a==="ego"&&(s=s.filter(U=>U.kind!=="ego")),a==="bay"&&!s.some(U=>U.target)&&(st.target=!0),a==="line"&&(st.h=.01),s.push(st),o=[st]}h={type:z,from:at,initial:o.map(st=>({...st})),id:R.pointerId,x:R.clientX,y:R.clientY,ox:x,oz:_},W(!1)},e.onpointermove=R=>{let N=h;if(!N||N.id!==R.pointerId)return;let z=M(),at=X(R),st=at.x-N.from.x,U=at.z-N.from.z;if(N.type==="pan"){x=N.ox-(R.clientX-N.x)/u,_=N.oz-(R.clientY-N.y)/u,et();return}!N.changed&&Mo(R.clientX-N.x,R.clientY-N.y)<3||(!N.changed&&["move","rotate"].includes(N.type)&&w(),N.changed=!0,N.type==="move"?o.forEach(($,K)=>{$.x=N.initial[K].x+ot(st),$.z=N.initial[K].z+ot(U)}):N.type==="rotate"?Ct(Z(Math.atan2(z.x-at.x,z.z-at.z))-N.initial.at(-1).t,N.initial):["line","wall","curb","stop"].includes(N.type)?xt(z,N.from,pt(at,z)):z.t=Z(Math.atan2(-st,-U)),W(!1))},e.onlostpointercapture=R=>{if(!h||h.id!==R.pointerId)return;let N=h;if(h=null,["wall","curb","stop"].includes(N.type)&&M().h<.08&&Object.assign(M(),N.initial[0]),N.type==="line"){let z=M(),at=pt(X(R),z);!N.changed&&y&&xt(z,N.from,at),z.h<.08?(s.pop(),o=[],c.pop(),y=N.from):y=Ae(z,0,z.h/2)}else["pan","rotate","move"].includes(N.type)||G("pick");W()},e.ondblclick=()=>{G("pick"),et()};function Ot(R){d=Math.max(.75,Math.min(5,d*R)),et()}e.onwheel=R=>{R.preventDefault(),Ot(R.deltaY>0?.9:1.1)},Pt("plus").onclick=()=>Ot(1.3),Pt("minus").onclick=()=>Ot(1/1.3),Pt("fit").onclick=()=>{d=1,x=0,_=4,et()},Pt("snap").onclick=()=>{Pt("snap").classList.toggle("active",f=!f)};function Xt(R,N,z){for(let[at,st]of Object.entries(N)){let U=document.createElement("button");U.dataset.kind=at,U.textContent=st,U.onclick=()=>z(at),Pt(R).append(U)}}function j(R){for(let N of Pt("editTabs").children){let z=N.dataset.panel===R;Pt(N.dataset.panel).hidden=!z,N.setAttribute("aria-pressed",String(z))}R!=="palette"&&a!=="pick"&&G("pick")}for(let R of Pt("editTabs").children)R.onclick=()=>j(R.dataset.panel);Xt("toolsFixed",{pick:"\u9009\u62E9",pan:"\u5E73\u79FB"},G);for(let[R,N]of[["\u8F66\u4F4D\u4E0E\u6807\u7EBF",{bay:"\u8F66\u4F4D",line:"\u753B\u7EBF"}],["\u8F66\u8F86\u4E0E\u8D77\u70B9",{ego:"\u6211\u7684\u8D77\u70B9",car:"\u65C1\u8F66"}],["\u5899\u67F1\u4E0E\u8DEF\u6CBF",{wall:"\u5899\u4F53",pillar:"\u65B9\u67F1",round:"\u5706\u67F1",curb:"\u8DEF\u6CBF"}],["\u5176\u4ED6\u969C\u788D",{cone:"\u9525\u6876",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"}]]){let z=document.createElement("h4");z.textContent=R,Pt("palette").append(z),Xt("palette",N,G)}for(let R of Pt("palette").querySelectorAll("button")){let N=document.createElement("canvas");N.width=54,N.height=54;let z=N.getContext("2d"),at=lt(R.dataset.kind,0,0),st=44/Math.max(at.w,at.h);z.translate(27,27),z.scale(st,st),Pn(z,at,st),R.prepend(N)}Xt("samples",uu,R=>{b(()=>k(So(+R),uu[R])),j("palette")}),Pt("studioHome").onclick=()=>Pt("homeBtn").click(),Pt("edUndo").onclick=()=>D(c,l),Pt("edRedo").onclick=()=>D(l,c),Pt("ccw").onclick=()=>{M()&&b(()=>Ct(Tn/12))},Pt("cw").onclick=()=>{M()&&b(()=>Ct(-Tn/12))},Pt("delLot").onclick=()=>b(()=>{s=s.filter(R=>R.kind==="ego"||!o.includes(R)),o=[],G("pick")}),Pt("copyLot").onclick=()=>{let R=M();!R||s.length+o.length>400||b(()=>{let N=R.kind==="line"?3.1:R.w+(R.kind==="bay"?0:.4);o=o.map(z=>({...z,kind:z.kind==="ego"?"car":z.kind,target:!1,x:z.x+N*yo(R.t),z:z.z-N*vo(R.t)})),s.push(...o),G("pick")})};for(let[R,N,z,at]of[["lateral","side","w",1.8],["depth","shift","h",4.4]])Pt(R).onchange=st=>b(()=>{let U=M(),$=Math.max(0,(U[z]-at)/2);U[N]=Math.max(-$,Math.min($,st.target.valueAsNumber||0))});Pt("setGoal").onclick=()=>b(()=>{let R=M(),N=!R.target;for(let z of s)z.target=!1;R.target=N,R.shift=0,R.side=0});for(let R of"xzwht")Pt("o"+R).onchange=N=>{let z=N.target.valueAsNumber;if(!Number.isFinite(z)||!M()){W(!1);return}b(()=>{R==="t"?Ct(z*Tn/180-M().t):Ai(M())&&"wh".includes(R)?M().h=M().w=Math.min(40,Math.max(.05,z)):M()[R]=Math.min(40,Math.max("wh".includes(R)?.05:-40,z))})};return t.onkeydown=R=>{if(!["INPUT","SELECT"].includes(R.target.tagName)){if(R.key==="Escape"&&a!=="pick"){R.preventDefault(),G("pick"),et();return}(R.key==="Backspace"||R.key==="Delete")&&Pt("delLot").click(),(R.metaKey||R.ctrlKey)&&R.key.toLowerCase()==="z"&&(R.preventDefault(),Pt(R.shiftKey?"edRedo":"edUndo").click()),R.key.startsWith("Arrow")&&M()&&(R.preventDefault(),b(()=>o.forEach(N=>{N.x+=.1*((R.key==="ArrowRight")-(R.key==="ArrowLeft")),N.z+=.1*((R.key==="ArrowDown")-(R.key==="ArrowUp"))})))}},Pt("blank").onclick=()=>b(()=>k([lt("ego",0,-3)],"\u7A7A\u767D\u573A")),Pt("original").onclick=()=>b(()=>k(r,"\u5F53\u524D\u573A\u5730\u526F\u672C")),Pt("leave").onclick=()=>t.close(),Pt("saveLot").onclick=()=>{j("files");let R=Pt("lotName").value.trim()||"\u6211\u7684\u573A\u5730";if(p.some(N=>N.name===R)){let N=R,z=2;for(;p.some(at=>at.name===R);)R=N+" "+z++;Pt("lotName").value=R}try{p=[{name:R,items:bo(s)},...p.filter(z=>z.name!==R)],localStorage.setItem(Dr,JSON.stringify(p)),C(),g("\u5DF2\u4FDD\u5B58\u300C"+R+"\u300D\u5230\u672C\u673A")}catch{g("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5E03\u5C40\u6216\u5BFC\u51FA\u6587\u4EF6")}},Pt("saved").onchange=R=>{if(R.target.value){try{let N=R.target.value==="draft"?JSON.parse(localStorage.getItem(Dr+".draft")):p[+R.target.value],z=bo(N.items);b(()=>k(z,N.name))}catch{g("\u65E0\u6CD5\u8BFB\u53D6\u5E03\u5C40")}R.target.value=""}},Pt("exportLot").onclick=()=>{let R=document.createElement("a");R.href=URL.createObjectURL(new Blob([JSON.stringify({name:Pt("lotName").value,items:s})],{type:"application/json"})),R.download=(Pt("lotName").value||"\u7EC3\u4E60\u573A")+".json",R.click(),setTimeout(()=>URL.revokeObjectURL(R.href),1e3)},Pt("importLot").onclick=()=>Pt("fileLot").click(),Pt("fileLot").onchange=async R=>{try{let N=R.target.files[0];if(N.size>5e5)throw Error();let z=JSON.parse(await N.text()),at=bo(z.items);b(()=>k(at,String(z.name||"\u5BFC\u5165\u5E03\u5C40").slice(0,32)))}catch{g("\u65E0\u6CD5\u5BFC\u5165\uFF0C\u8BF7\u9009\u62E9\u7EC3\u4E60\u573A\u5BFC\u51FA\u7684 JSON \u6587\u4EF6")}R.target.value=""},Pt("tryLot").onclick=()=>{let R=s.find(st=>st.kind==="ego"),N=s.filter(Li),z=Ns(R,N);if(z){o=[N.find(st=>Ii(R,st))||R],W(),g("\u8D77\u70B9"+z+"\uFF0C\u8BF7\u79FB\u5F00\u84DD\u8F66");return}let at=s.find(st=>st.target);if(at&&Math.min(...pn(at,ka))<-.001){g("\u76EE\u6807\u8F66\u4F4D\u8D85\u51FA\u573A\u5730\uFF0C\u8BF7\u79FB\u5230\u9EC4\u7EBF\u5185");return}if(at){let st=Ae(at,at.side||0,at.shift||0),U=lt("ego",st.x,st.z,at.t);if(Math.min(...pn(U,at))<-.001){o=[at],W(),g("\u76EE\u6807\u4F4D\u7F6E\u653E\u4E0D\u4E0B\u8F66\uFF0C\u8BF7\u8C03\u6574\u5C3A\u5BF8\u6216\u504F\u79FB\uFF0C\u6216\u53D6\u6D88\u76EE\u6807");return}let $=N.find(K=>Ii(U,K));if($){o=[$],W(),g("\u76EE\u6807\u88AB"+$e[$.kind]+"\u5360\u7528\u3002\u79FB\u5F00\u5B83\u6216\u53D6\u6D88\u505C\u8F66\u76EE\u6807\u5373\u53EF\u81EA\u7531\u5F00");return}}try{let st=bo(s);L(),n(st),t.close()}catch(st){g("\u5E03\u5C40\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u5C3A\u5BF8"),console.error(st)}},new ResizeObserver(et).observe(e),R=>{I(),C(),r=_o(R),c=[],l=[],h=null,j("palette"),t.showModal(),Pt("palette").scrollTop=0,s=_o(r),o=[s.find(N=>N.kind==="ego")],Pt("lotName").value="\u6211\u7684\u7EC3\u4E60\u573A",d=1,x=0,_=4,G("pick"),W(!1)}}var Pt,_o,vo,yo,Ur,Tn,Mo,hu,Dr,uu,du=Je(()=>{ti();Pt=n=>document.getElementById(n),_o=structuredClone,{sin:vo,cos:yo,abs:Ur,PI:Tn,hypot:Mo,round:hu}=Math,Dr="parking.lots.1",uu=["\u76F4\u7EBF\u5012\u8F66","\u659C\u5217\u8F66\u4F4D","\u7ACB\u67F1\u7A84\u5E93","\u8F66\u8EAB\u504F\u659C","\u53CD\u5411\u5165\u5E93","\u5C3D\u5934\u8F66\u4F4D","\u5706\u67F1\u8F66\u5E93","\u9632\u649E\u6869\u8F66\u4F4D","\u9760\u5899\u505C\u8F66"]});function Yr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function yn(n,t,e){return Math.max(t,Math.min(e,n))}function Mp(n,t){return(n%t+t)%t}function nl(n,t,e){return(1-e)*n+e*t}function Nr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function If(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bp(){let n=Qo("canvas");return n.style.display="block",n}function kr(n){n in wu||(wu[n]=!0,console.warn(n))}function Sp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function wp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ol(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ls.fromArray(n,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Op(n,t,e,i,s,r,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zo);return l<e.near||l>e.far?null:{distance:l,point:zo.clone(),object:n}}function ko(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,No),n.getVertexPosition(c,Fo),n.getVertexPosition(l,Oo);let h=Op(n,t,e,i,No,Fo,Oo,Vu);if(h){let u=new H;ms.getBarycoord(Vu,No,Fo,Oo,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};ms.getNormal(No,Fo,Oo,d.normal),h.face=d,h.barycoord=u}return h}function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Bp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}function Df(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wp(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function T0(n,t,e,i,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function _(y){let M=!1,g=x(y);g===null?p(a,c):g&&g.isColor&&(p(g,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,M){let g=x(M);g&&(g.isCubeTexture||g.mapping===ba)?(h===void 0&&(h=new tn(new Ss(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:hr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(M.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(us)),h.material.toneMapped=he.getTransfer(g.colorSpace)!==ge,(u!==g||d!==g.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new tn(new ur(2,2),new Un({name:"BackgroundMaterial",uniforms:hr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(g.colorSpace)!==ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Ho,Lf(n)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m}}function E0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,D,G,k,W){let et=!1,X=u(k,G,D);r!==X&&(r=X,l(r.object)),et=f(b,k,G,W),et&&x(b,k,G,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,g(b,D,G,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,G){let k=G.wireframe===!0,W=i[b.id];W===void 0&&(W={},i[b.id]=W);let et=W[D.id];et===void 0&&(et={},W[D.id]=et);let X=et[k];return X===void 0&&(X=d(c()),et[k]=X),X}function d(b){let D=[],G=[],k=[];for(let W=0;W<e;W++)D[W]=0,G[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,D,G,k){let W=r.attributes,et=D.attributes,X=0,ot=G.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let xt=W[Z],Ct=et[Z];if(Ct===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),xt===void 0||xt.attribute!==Ct||Ct&&xt.data!==Ct.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(b,D,G,k){let W={},et=D.attributes,X=0,ot=G.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let xt=et[Z];xt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let Ct={};Ct.attribute=xt,xt&&xt.data&&(Ct.data=xt.data),W[Z]=Ct,X++}r.attributes=W,r.attributesNum=X,r.index=k}function _(){let b=r.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let G=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;G[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),W[b]!==D&&(n.vertexAttribDivisor(b,D),W[b]=D)}function y(){let b=r.newAttributes,D=r.enabledAttributes;for(let G=0,k=D.length;G<k;G++)D[G]!==b[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function M(b,D,G,k,W,et,X){X===!0?n.vertexAttribIPointer(b,D,G,W,et):n.vertexAttribPointer(b,D,G,k,W,et)}function g(b,D,G,k){_();let W=k.attributes,et=G.getAttributes(),X=D.defaultAttributeValues;for(let ot in et){let Z=et[ot];if(Z.location>=0){let pt=W[ot];if(pt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),pt!==void 0){let xt=pt.normalized,Ct=pt.itemSize,Ot=t.get(pt);if(Ot===void 0)continue;let Xt=Ot.buffer,j=Ot.type,R=Ot.bytesPerElement,N=j===n.INT||j===n.UNSIGNED_INT||pt.gpuType===Zc;if(pt.isInterleavedBufferAttribute){let z=pt.data,at=z.stride,st=pt.offset;if(z.isInstancedInterleavedBuffer){for(let U=0;U<Z.locationSize;U++)p(Z.location+U,z.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let U=0;U<Z.locationSize;U++)m(Z.location+U);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let U=0;U<Z.locationSize;U++)M(Z.location+U,Ct/Z.locationSize,j,xt,at*R,(st+Ct/Z.locationSize*U)*R,N)}else{if(pt.isInstancedBufferAttribute){for(let z=0;z<Z.locationSize;z++)p(Z.location+z,pt.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let z=0;z<Z.locationSize;z++)m(Z.location+z);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let z=0;z<Z.locationSize;z++)M(Z.location+z,Ct/Z.locationSize,j,xt,Ct*R,Ct/Z.locationSize*z*R,N)}}else if(X!==void 0){let xt=X[ot];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Z.location,xt);break;case 3:n.vertexAttrib3fv(Z.location,xt);break;case 4:n.vertexAttrib4fv(Z.location,xt);break;default:n.vertexAttrib1fv(Z.location,xt)}}}}y()}function I(){L();for(let b in i){let D=i[b];for(let G in D){let k=D[G];for(let W in k)h(k[W].object),delete k[W];delete D[G]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let G in D){let k=D[G];for(let W in k)h(k[W].object),delete k[W];delete D[G]}delete i[b.id]}function A(b){for(let D in i){let G=i[D];if(G[b.id]===void 0)continue;let k=G[b.id];for(let W in k)h(k[W].object),delete k[W];delete G[b.id]}}function L(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function A0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*d[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xi&&!L)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:g,vertexTextures:I,maxSamples:C}}function R0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Wn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,M=y*4,g=p.clippingState||null;c.value=g,g=h(x,d,M,f);for(let I=0;I!==M;++I)g[I]=e[I];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,g=f;M!==_;++M,g+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function I0(n){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=or:a===kl&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===kl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function P0(n){let t=[],e=[],i=[],s=n,r=n-tr+1+Wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-tr?c=Wu[o-n+tr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,_=3,m=2,p=1,y=new Float32Array(_*x*f),M=new Float32Array(m*x*f),g=new Float32Array(p*x*f);for(let C=0;C<f;C++){let A=C%3*2/3-1,L=C>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(w,_*x*C),M.set(d,m*x*C);let b=[C,C,C,C,C,C];g.set(b,p*x*C)}let I=new Mn;I.setAttribute("position",new Ge(y,_)),I.setAttribute("uv",new Ge(M,m)),I.setAttribute("faceIndex",new Ge(g,p)),t.push(I),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yu(n,t,e){let i=new Mi(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Go(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function L0(n,t,e){let i=new Float32Array(gs),s=new H(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Zu(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ju(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function D0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===zl||c===kl,h=c===or||c===ar;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new la(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new la(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function U0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function N0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let _=f[x];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let M=0,g=y.length;M<g;M+=3){let I=y[M+0],C=y[M+1],A=y[M+2];d.push(I,C,C,A,A,I)}}else if(x!==void 0){let y=x.array;_=x.version;for(let M=0,g=y.length/3-1;M<g;M+=3){let I=M+0,C=M+1,A=M+2;d.push(I,C,C,A,A,I)}}else return;let m=new(If(d)?sa:ia)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function F0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function O0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B0(n,t,e){let i=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let g=a.attributes.position.count*M,I=1;g>t.maxTextureSize&&(I=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let C=new Float32Array(g*I*4*u),A=new ea(C,g,I,u);A.type=xi,A.needsUpdate=!0;let L=M*4;for(let b=0;b<u;b++){let D=m[b],G=p[b],k=y[b],W=g*I*4*b;for(let et=0;et<D.count;et++){let X=et*L;f===!0&&(s.fromBufferAttribute(D,et),C[W+X+0]=s.x,C[W+X+1]=s.y,C[W+X+2]=s.z,C[W+X+3]=0),x===!0&&(s.fromBufferAttribute(G,et),C[W+X+4]=s.x,C[W+X+5]=s.y,C[W+X+6]=s.z,C[W+X+7]=0),_===!0&&(s.fromBufferAttribute(k,et),C[W+X+8]=s.x,C[W+X+9]=s.y,C[W+X+10]=s.z,C[W+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new le(g,I)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wa(n,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function W0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;ef.set(i),n.uniformMatrix2fv(this.addr,!1,ef),ke(e,i)}}function X0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;tf.set(i),n.uniformMatrix3fv(this.addr,!1,tf),ke(e,i)}}function q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),ke(e,i)}}function Y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function K0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=Rf,r=$u):r=Uf,e.setTexture2D(t||r,s)}function nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ff,s)}function ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Of,s)}function sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nf,s)}function rx(n){switch(n){case 5126:return k0;case 35664:return V0;case 35665:return H0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(n,t){n.uniform1fv(this.addr,t)}function ax(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function lx(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function cx(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function hx(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ux(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fx(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dx(n,t){n.uniform1iv(this.addr,t)}function px(n,t){n.uniform2iv(this.addr,t)}function mx(n,t){n.uniform3iv(this.addr,t)}function gx(n,t){n.uniform4iv(this.addr,t)}function xx(n,t){n.uniform1uiv(this.addr,t)}function _x(n,t){n.uniform2uiv(this.addr,t)}function vx(n,t){n.uniform3uiv(this.addr,t)}function yx(n,t){n.uniform4uiv(this.addr,t)}function Mx(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uf,r[o])}function bx(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ff,r[o])}function Sx(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Of,r[o])}function wx(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nf,r[o])}function Tx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function nf(n,t){n.seq.push(t),n.map[t.id]=t}function Ex(n,t,e){let i=n.name,s=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),o=Cl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nf(e,l===void 0?new Sc(a,n,t):new wc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Tc(a),nf(e,u)),e=u}}}function sf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Rx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Ix(n){he._getMatrix(rf,he.workingColorSpace,n);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function of(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rx(n.getShaderSource(t),o)}else return s}function Px(n,t){let e=Ix(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lx(n,t){let e;switch(t){case ip:e="Linear";break;case sp:e="Reinhard";break;case rp:e="Cineon";break;case op:e="ACESFilmic";break;case lp:e="AgX";break;case cp:e="Neutral";break;case ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Dx(){he.getLuminanceCoefficients(Wo);let n=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Nx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Vr(n){return n!==""}function af(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ec(n){return n.replace(Ox,zx)}function zx(n,t){let e=jt[t];if(e===void 0){let i=Bx.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}function cf(n){return n.replace(kx,Vx)}function Vx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Hx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ma?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function Xx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case ep:t="ENVMAP_BLENDING_MIX";break;case np:t="ENVMAP_BLENDING_ADD";break}return t}function qx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Yx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hx(e),l=Gx(e),h=Wx(e),u=Xx(e),d=qx(e),f=Ux(e),x=Nx(r),_=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?jt.tonemapping_pars_fragment:"",e.toneMapping!==qi?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=Ec(o),o=af(o,e),o=lf(o,e),a=Ec(a),a=af(a,e),a=lf(a,e),o=cf(o),a=cf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,g=y+p+a,I=sf(s,s.VERTEX_SHADER,M),C=sf(s,s.FRAGMENT_SHADER,g);s.attachShader(_,I),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(C).trim(),et=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,C);else{let ot=of(s,I,"vertex"),Z=of(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+ot+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||W==="")&&(X=!1);X&&(D.diagnostics={runnable:et,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(I),s.deleteShader(C),L=new sr(s,_),w=Fx(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ax)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=C,this}function Jx(n,t,e,i,s,r,o){let a=new na,c=new Ac,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,D,G,k){let W=G.fog,et=k.geometry,X=w.isMeshStandardMaterial?G.environment:null,ot=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),Z=ot&&ot.mapping===ba?ot.image.height:null,pt=x[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let xt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ct=xt!==void 0?xt.length:0,Ot=0;et.morphAttributes.position!==void 0&&(Ot=1),et.morphAttributes.normal!==void 0&&(Ot=2),et.morphAttributes.color!==void 0&&(Ot=3);let Xt,j,R,N;if(pt){let pe=ii[pt];Xt=pe.vertexShader,j=pe.fragmentShader}else Xt=w.vertexShader,j=w.fragmentShader,c.update(w),R=c.getVertexShaderID(w),N=c.getFragmentShaderID(w);let z=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),st=k.isInstancedMesh===!0,U=k.isBatchedMesh===!0,$=!!w.map,K=!!w.matcap,nt=!!ot,P=!!w.aoMap,wt=!!w.lightMap,mt=!!w.bumpMap,Rt=!!w.normalMap,Et=!!w.displacementMap,kt=!!w.emissiveMap,dt=!!w.metalnessMap,T=!!w.roughnessMap,v=w.anisotropy>0,V=w.clearcoat>0,tt=w.dispersion>0,rt=w.iridescence>0,Q=w.sheen>0,Lt=w.transmission>0,ht=v&&!!w.anisotropyMap,gt=V&&!!w.clearcoatMap,Vt=V&&!!w.clearcoatNormalMap,ct=V&&!!w.clearcoatRoughnessMap,yt=rt&&!!w.iridescenceMap,It=rt&&!!w.iridescenceThicknessMap,Ht=Q&&!!w.sheenColorMap,At=Q&&!!w.sheenRoughnessMap,oe=!!w.specularMap,Kt=!!w.specularColorMap,ye=!!w.specularIntensityMap,F=Lt&&!!w.transmissionMap,Mt=Lt&&!!w.thicknessMap,J=!!w.gradientMap,it=!!w.alphaMap,Tt=w.alphaTest>0,bt=!!w.alphaHash,Yt=!!w.extensions,Pe=qi;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pe=n.toneMapping);let Ze={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:Xt,fragmentShader:j,defines:w.defines,customVertexShaderID:R,customFragmentShaderID:N,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:U,batchingColor:U&&k._colorsTexture!==null,instancing:st,instancingColor:st&&k.instanceColor!==null,instancingMorph:st&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:pr,alphaToCoverage:!!w.alphaToCoverage,map:$,matcap:K,envMap:nt,envMapMode:nt&&ot.mapping,envMapCubeUVHeight:Z,aoMap:P,lightMap:wt,bumpMap:mt,normalMap:Rt,displacementMap:d&&Et,emissiveMap:kt,normalMapObjectSpace:Rt&&w.normalMapType===dp,normalMapTangentSpace:Rt&&w.normalMapType===Cf,metalnessMap:dt,roughnessMap:T,anisotropy:v,anisotropyMap:ht,clearcoat:V,clearcoatMap:gt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:ct,dispersion:tt,iridescence:rt,iridescenceMap:yt,iridescenceThicknessMap:It,sheen:Q,sheenColorMap:Ht,sheenRoughnessMap:At,specularMap:oe,specularColorMap:Kt,specularIntensityMap:ye,transmission:Lt,transmissionMap:F,thicknessMap:Mt,gradientMap:J,opaque:w.transparent===!1&&w.blending===er&&w.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:bt,combine:w.combine,mapUv:$&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:wt&&_(w.lightMap.channel),bumpMapUv:mt&&_(w.bumpMap.channel),normalMapUv:Rt&&_(w.normalMap.channel),displacementMapUv:Et&&_(w.displacementMap.channel),emissiveMapUv:kt&&_(w.emissiveMap.channel),metalnessMapUv:dt&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:ht&&_(w.anisotropyMap.channel),clearcoatMapUv:gt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(w.sheenRoughnessMap.channel),specularMapUv:oe&&_(w.specularMap.channel),specularColorMapUv:Kt&&_(w.specularColorMap.channel),specularIntensityMapUv:ye&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:Mt&&_(w.thicknessMap.channel),alphaMapUv:it&&_(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Rt||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!et.attributes.uv&&($||it),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:k.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:$&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xn,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Yt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&w.extensions.multiDraw===!0||U)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(b,w),M(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function g(w){let b=x[w.type],D;if(b){let G=ii[b];D=zp.clone(G.uniforms)}else D=w.uniforms;return D}function I(w,b){let D;for(let G=0,k=h.length;G<k;G++){let W=h[G];if(W.cacheKey===b){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Yx(n,b,w,r),h.push(D)),D}function C(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:I,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:L}}function $x(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Kx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ff(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,x,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,x,_,m){let p=o(u,d,f,x,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,x,_,m){let p=o(u,d,f,x,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Kx),i.length>1&&i.sort(d||uf),s.length>1&&s.sort(d||uf)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ff,n.set(i,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ee};break;case"SpotLight":e={position:new H,direction:new H,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function t_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function n_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i_(n){let t=new Qx,e=t_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new Ue,o=new Ue;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,x=0,_=0,m=0,p=0,y=0,M=0,g=0,I=0,C=0,A=0;l.sort(n_);for(let w=0,b=l.length;w<b;w++){let D=l[w],G=D.color,k=D.intensity,W=D.distance,et=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],k);A++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ot=D.shadow,Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=et,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=X,f++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(G).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[_]=X;let ot=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,ot.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=ot.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=et,g++}_++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(G).multiplyScalar(k),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=X,m++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let ot=D.shadow,Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,Z.shadowCameraNear=ot.camera.near,Z.shadowCameraFar=ot.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=et,i.pointShadowMatrix[x]=D.shadow.matrix,M++}i.point[x]=X,x++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(k),X.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==x||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==g||L.numSpotMaps!==I||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=g+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.directionalLength=f,L.pointLength=x,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=g,L.numSpotMaps=I,L.numLightProbes=A,i.version=e_++)}function c(l,h){let u=0,d=0,f=0,x=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(M.isSpotLight){let g=i.spot[f];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(M.width*.5,0,0),g.halfHeight.set(0,M.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let g=i.hemi[_];g.direction.setFromMatrixPosition(M.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function df(n){let t=new i_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new df(n),t.set(s,[a])):r>=o.length?(a=new df(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function a_(n,t,e){let i=new Xr,s=new le,r=new le,o=new Le,a=new Rc({depthPacking:fp}),c=new Ic,l={},h=e.maxTextureSize,u={[Yi]:en,[en]:Yi,[Xn]:Xn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Mn;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tn(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(C,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Xi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==gi&&this.type===gi,W=p===gi&&this.type!==gi;for(let et=0,X=C.length;et<X;et++){let ot=C[et],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();if(s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y)),Z.map===null||k===!0||W===!0){let Ct=this.type!==gi?{minFilter:Yn,magFilter:Yn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Mi(s.x,s.y,Ct),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xt=Z.getViewportCount();for(let Ct=0;Ct<xt;Ct++){let Ot=Z.getViewport(Ct);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),G.viewport(o),Z.updateMatrices(ot,Ct),i=Z.getFrustum(),g(A,L,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===gi&&y(Z,L),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,D)};function y(C,A){let L=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,L,f,_,null)}function M(C,A,L,w){let b=null,D=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=b.uuid,k=A.uuid,W=l[G];W===void 0&&(W={},l[G]=W);let et=W[k];et===void 0&&(et=b.clone(),W[k]=et,A.addEventListener("dispose",I)),b=et}if(b.visible=A.visible,b.wireframe=A.wireframe,w===gi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=n.properties.get(b);G.light=L}return b}function g(C,A,L,w,b){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===gi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let k=t.update(C),W=C.material;if(Array.isArray(W)){let et=k.groups;for(let X=0,ot=et.length;X<ot;X++){let Z=et[X],pt=W[Z.materialIndex];if(pt&&pt.visible){let xt=M(C,pt,w,b);C.onBeforeShadow(n,C,A,L,k,xt,Z),n.renderBufferDirect(L,null,k,xt,C,Z),C.onAfterShadow(n,C,A,L,k,xt,Z)}}}else if(W.visible){let et=M(C,W,w,b);C.onBeforeShadow(n,C,A,L,k,et,null),n.renderBufferDirect(L,null,k,et,C,null),C.onAfterShadow(n,C,A,L,k,et,null)}}let G=C.children;for(let k=0,W=G.length;k<W;k++)g(G[k],A,L,w,b)}function I(C){C.target.removeEventListener("dispose",I);for(let L in l){let w=l[L],b=C.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function c_(n,t){function e(){let F=!1,Mt=new Le,J=null,it=new Le(0,0,0,0);return{setMask:function(Tt){J!==Tt&&!F&&(n.colorMask(Tt,Tt,Tt,Tt),J=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,bt,Yt,Pe,Ze){Ze===!0&&(Tt*=Pe,bt*=Pe,Yt*=Pe),Mt.set(Tt,bt,Yt,Pe),it.equals(Mt)===!1&&(n.clearColor(Tt,bt,Yt,Pe),it.copy(Mt))},reset:function(){F=!1,J=null,it.set(-1,0,0,0)}}}function i(){let F=!1,Mt=!1,J=null,it=null,Tt=null;return{setReversed:function(bt){if(Mt!==bt){let Yt=t.get("EXT_clip_control");Mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Pe=Tt;Tt=null,this.setClear(Pe)}Mt=bt},getReversed:function(){return Mt},setTest:function(bt){bt?z(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(bt){J!==bt&&!F&&(n.depthMask(bt),J=bt)},setFunc:function(bt){if(Mt&&(bt=l_[bt]),it!==bt){switch(bt){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=bt}},setLocked:function(bt){F=bt},setClear:function(bt){Tt!==bt&&(Mt&&(bt=1-bt),n.clearDepth(bt),Tt=bt)},reset:function(){F=!1,J=null,it=null,Tt=null,Mt=!1}}}function s(){let F=!1,Mt=null,J=null,it=null,Tt=null,bt=null,Yt=null,Pe=null,Ze=null;return{setTest:function(pe){F||(pe?z(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(pe){Mt!==pe&&!F&&(n.stencilMask(pe),Mt=pe)},setFunc:function(pe,zn,li){(J!==pe||it!==zn||Tt!==li)&&(n.stencilFunc(pe,zn,li),J=pe,it=zn,Tt=li)},setOp:function(pe,zn,li){(bt!==pe||Yt!==zn||Pe!==li)&&(n.stencilOp(pe,zn,li),bt=pe,Yt=zn,Pe=li)},setLocked:function(pe){F=pe},setClear:function(pe){Ze!==pe&&(n.clearStencil(pe),Ze=pe)},reset:function(){F=!1,Mt=null,J=null,it=null,Tt=null,bt=null,Yt=null,Pe=null,Ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,y=null,M=null,g=null,I=null,C=null,A=new ee(0,0,0),L=0,w=!1,b=null,D=null,G=null,k=null,W=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=ot>=2);let pt=null,xt={},Ct=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),Xt=new Le().fromArray(Ct),j=new Le().fromArray(Ot);function R(F,Mt,J,it){let Tt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(F,bt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<J;Yt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Mt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return bt}let N={};N[n.TEXTURE_2D]=R(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=R(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=R(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=R(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(rr),mt(!1),Rt(pu),z(n.CULL_FACE),P(Xi);function z(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function at(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function st(F,Mt){return u[F]!==Mt?(n.bindFramebuffer(F,Mt),u[F]=Mt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function U(F,Mt){let J=f,it=!1;if(F){J=d.get(Mt),J===void 0&&(J=[],d.set(Mt,J));let Tt=F.textures;if(J.length!==Tt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Yt=Tt.length;bt<Yt;bt++)J[bt]=n.COLOR_ATTACHMENT0+bt;J.length=Tt.length,it=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,it=!0);it&&n.drawBuffers(J)}function $(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let K={[ps]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};K[kd]=n.MIN,K[Vd]=n.MAX;let nt={[Hd]:n.ZERO,[Gd]:n.ONE,[Wd]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[$d]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function P(F,Mt,J,it,Tt,bt,Yt,Pe,Ze,pe){if(F===Xi){_===!0&&(at(n.BLEND),_=!1);return}if(_===!1&&(z(n.BLEND),_=!0),F!==Od){if(F!==m||pe!==w){if((p!==ps||g!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,g=ps),pe)switch(F){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,I=null,C=null,A.set(0,0,0),L=0,m=F,w=pe}return}Tt=Tt||Mt,bt=bt||J,Yt=Yt||it,(Mt!==p||Tt!==g)&&(n.blendEquationSeparate(K[Mt],K[Tt]),p=Mt,g=Tt),(J!==y||it!==M||bt!==I||Yt!==C)&&(n.blendFuncSeparate(nt[J],nt[it],nt[bt],nt[Yt]),y=J,M=it,I=bt,C=Yt),(Pe.equals(A)===!1||Ze!==L)&&(n.blendColor(Pe.r,Pe.g,Pe.b,Ze),A.copy(Pe),L=Ze),m=F,w=!1}function wt(F,Mt){F.side===Xn?at(n.CULL_FACE):z(n.CULL_FACE);let J=F.side===en;Mt&&(J=!J),mt(J),F.blending===er&&F.transparent===!1?P(Xi):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let it=F.stencilWrite;a.setTest(it),it&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function Rt(F){F!==Ud?(z(n.CULL_FACE),F!==D&&(F===pu?n.cullFace(n.BACK):F===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),D=F}function Et(F){F!==G&&(X&&n.lineWidth(F),G=F)}function kt(F,Mt,J){F?(z(n.POLYGON_OFFSET_FILL),(k!==Mt||W!==J)&&(n.polygonOffset(Mt,J),k=Mt,W=J)):at(n.POLYGON_OFFSET_FILL)}function dt(F){F?z(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function T(F){F===void 0&&(F=n.TEXTURE0+et-1),pt!==F&&(n.activeTexture(F),pt=F)}function v(F,Mt,J){J===void 0&&(pt===null?J=n.TEXTURE0+et-1:J=pt);let it=xt[J];it===void 0&&(it={type:void 0,texture:void 0},xt[J]=it),(it.type!==F||it.texture!==Mt)&&(pt!==J&&(n.activeTexture(J),pt=J),n.bindTexture(F,Mt||N[F]),it.type=F,it.texture=Mt)}function V(){let F=xt[pt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(F){Xt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function At(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function oe(F,Mt){let J=l.get(Mt);J===void 0&&(J=new WeakMap,l.set(Mt,J));let it=J.get(F);it===void 0&&(it=n.getUniformBlockIndex(Mt,F.name),J.set(F,it))}function Kt(F,Mt){let it=l.get(Mt).get(F);c.get(Mt)!==it&&(n.uniformBlockBinding(Mt,it,F.__bindingPointIndex),c.set(Mt,it))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pt=null,xt={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,y=null,M=null,g=null,I=null,C=null,A=new ee(0,0,0),L=0,w=!1,b=null,D=null,G=null,k=null,W=null,Xt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:at,bindFramebuffer:st,drawBuffers:U,useProgram:$,setBlending:P,setMaterial:wt,setFlipSided:mt,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:kt,setScissorTest:dt,activeTexture:T,bindTexture:v,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:yt,texImage3D:It,updateUBOMapping:oe,uniformBlockBinding:Kt,texStorage2D:Vt,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Lt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ht,viewport:At,reset:ye}}function pf(n,t,e,i){let s=h_(i);switch(e){case Mf:return n*t;case Sf:return n*t;case wf:return n*t*2;case Tf:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case Ef:return n*t*2/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case bf:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $o:case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Af:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(n){switch(n){case yi:case _f:return{byteLength:1,components:1};case Gr:case vf:case qr:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case vs:case Zc:case xi:return{byteLength:4,components:1};case yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function u_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,v){return f?new OffscreenCanvas(T,v):Qo("canvas")}function _(T,v,V){let tt=1,rt=dt(T);if((rt.width>V||rt.height>V)&&(tt=V/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Q=Math.floor(tt*rt.width),Lt=Math.floor(tt*rt.height);u===void 0&&(u=x(Q,Lt));let ht=v?x(Q,Lt):u;return ht.width=Q,ht.height=Lt,ht.getContext("2d").drawImage(T,0,0,Q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Lt+")."),ht}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,v,V,tt,rt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=v;if(v===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),v===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),v===n.RGBA){let Lt=rt?Sa:he.getTransfer(tt);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Lt===ge?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(T,v){let V;return T?v===null||v===vs||v===lr?V=n.DEPTH24_STENCIL8:v===xi?V=n.DEPTH32F_STENCIL8:v===Gr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vs||v===lr?V=n.DEPTH_COMPONENT24:v===xi?V=n.DEPTH_COMPONENT32F:v===Gr&&(V=n.DEPTH_COMPONENT16),V}function I(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Yn&&T.minFilter!==si?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=T.target;v.removeEventListener("dispose",C),L(v),v.isVideoTexture&&h.delete(v)}function A(T){let v=T.target;v.removeEventListener("dispose",A),b(v)}function L(T){let v=i.get(T);if(v.__webglInit===void 0)return;let V=T.source,tt=d.get(V);if(tt){let rt=tt[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(T),Object.keys(tt).length===0&&d.delete(V)}i.remove(T)}function w(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let V=T.source,tt=d.get(V);delete tt[v.__cacheKey],o.memory.textures--}function b(T){let v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let rt=0;rt<v.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(v.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)n.deleteFramebuffer(v.__webglFramebuffer[tt]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=T.textures;for(let tt=0,rt=V.length;tt<rt;tt++){let Q=i.get(V[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[tt])}i.remove(T)}let D=0;function G(){D=0}function k(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function W(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function et(T,v){let V=i.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let tt=T.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,T,v);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function X(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){j(V,T,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function ot(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){j(V,T,v);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function Z(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){R(V,T,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let pt={[Vl]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},xt={[Yn]:n.NEAREST,[hp]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},Ct={[pp]:n.NEVER,[yp]:n.ALWAYS,[mp]:n.LESS,[Rf]:n.LEQUAL,[gp]:n.EQUAL,[vp]:n.GEQUAL,[xp]:n.GREATER,[_p]:n.NOTEQUAL};function Ot(T,v){if(v.type===xi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===si||v.magFilter===Qa||v.magFilter===wo||v.magFilter===_s||v.minFilter===si||v.minFilter===Qa||v.minFilter===wo||v.minFilter===_s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,pt[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,pt[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,pt[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,xt[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yn||v.minFilter!==wo&&v.minFilter!==_s||v.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Xt(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",C));let tt=v.source,rt=d.get(tt);rt===void 0&&(rt={},d.set(tt,rt));let Q=W(v);if(Q!==T.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Q].usedTimes++;let Lt=rt[T.__cacheKey];Lt!==void 0&&(rt[T.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(v)),T.__cacheKey=Q,T.__webglTexture=rt[Q].texture}return V}function j(T,v,V){let tt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=n.TEXTURE_3D);let rt=Xt(T,v),Q=v.source;e.bindTexture(tt,T.__webglTexture,n.TEXTURE0+V);let Lt=i.get(Q);if(Q.version!==Lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);let ht=he.getPrimaries(he.workingColorSpace),gt=v.colorSpace===Wi?null:he.getPrimaries(v.colorSpace),Vt=v.colorSpace===Wi||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let ct=_(v.image,!1,s.maxTextureSize);ct=kt(v,ct);let yt=r.convert(v.format,v.colorSpace),It=r.convert(v.type),Ht=M(v.internalFormat,yt,It,v.colorSpace,v.isVideoTexture);Ot(tt,v);let At,oe=v.mipmaps,Kt=v.isVideoTexture!==!0,ye=Lt.__version===void 0||rt===!0,F=Q.dataReady,Mt=I(v,ct);if(v.isDepthTexture)Ht=g(v.format===cr,v.type),ye&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ct.width,ct.height,0,yt,It,null));else if(v.isDataTexture)if(oe.length>0){Kt&&ye&&e.texStorage2D(n.TEXTURE_2D,Mt,Ht,oe[0].width,oe[0].height);for(let J=0,it=oe.length;J<it;J++)At=oe[J],Kt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,yt,It,At.data):e.texImage2D(n.TEXTURE_2D,J,Ht,At.width,At.height,0,yt,It,At.data);v.generateMipmaps=!1}else Kt?(ye&&e.texStorage2D(n.TEXTURE_2D,Mt,Ht,ct.width,ct.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,yt,It,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,ct.width,ct.height,0,yt,It,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Kt&&ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Ht,oe[0].width,oe[0].height,ct.depth);for(let J=0,it=oe.length;J<it;J++)if(At=oe[J],v.format!==qn)if(yt!==null)if(Kt){if(F)if(v.layerUpdates.size>0){let Tt=pf(At.width,At.height,v.format,v.type);for(let bt of v.layerUpdates){let Yt=At.data.subarray(bt*Tt/At.data.BYTES_PER_ELEMENT,(bt+1)*Tt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,bt,At.width,At.height,1,yt,Yt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ct.depth,yt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ht,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ct.depth,yt,It,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Ht,At.width,At.height,ct.depth,0,yt,It,At.data)}else{Kt&&ye&&e.texStorage2D(n.TEXTURE_2D,Mt,Ht,oe[0].width,oe[0].height);for(let J=0,it=oe.length;J<it;J++)At=oe[J],v.format!==qn?yt!==null?Kt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,yt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,yt,It,At.data):e.texImage2D(n.TEXTURE_2D,J,Ht,At.width,At.height,0,yt,It,At.data)}else if(v.isDataArrayTexture)if(Kt){if(ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Ht,ct.width,ct.height,ct.depth),F)if(v.layerUpdates.size>0){let J=pf(ct.width,ct.height,v.format,v.type);for(let it of v.layerUpdates){let Tt=ct.data.subarray(it*J/ct.data.BYTES_PER_ELEMENT,(it+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,yt,It,Tt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,yt,It,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,yt,It,ct.data);else if(v.isData3DTexture)Kt?(ye&&e.texStorage3D(n.TEXTURE_3D,Mt,Ht,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,yt,It,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,yt,It,ct.data);else if(v.isFramebufferTexture){if(ye)if(Kt)e.texStorage2D(n.TEXTURE_2D,Mt,Ht,ct.width,ct.height);else{let J=ct.width,it=ct.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Ht,J,it,0,yt,It,null),J>>=1,it>>=1}}else if(oe.length>0){if(Kt&&ye){let J=dt(oe[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Ht,J.width,J.height)}for(let J=0,it=oe.length;J<it;J++)At=oe[J],Kt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,yt,It,At):e.texImage2D(n.TEXTURE_2D,J,Ht,yt,It,At);v.generateMipmaps=!1}else if(Kt){if(ye){let J=dt(ct);e.texStorage2D(n.TEXTURE_2D,Mt,Ht,J.width,J.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,It,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ht,yt,It,ct);m(v)&&p(tt),Lt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function R(T,v,V){if(v.image.length!==6)return;let tt=Xt(T,v),rt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let Q=i.get(rt);if(rt.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);let Lt=he.getPrimaries(he.workingColorSpace),ht=v.colorSpace===Wi?null:he.getPrimaries(v.colorSpace),gt=v.colorSpace===Wi||Lt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Vt=v.isCompressedTexture||v.image[0].isCompressedTexture,ct=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let it=0;it<6;it++)!Vt&&!ct?yt[it]=_(v.image[it],!0,s.maxCubemapSize):yt[it]=ct?v.image[it].image:v.image[it],yt[it]=kt(v,yt[it]);let It=yt[0],Ht=r.convert(v.format,v.colorSpace),At=r.convert(v.type),oe=M(v.internalFormat,Ht,At,v.colorSpace),Kt=v.isVideoTexture!==!0,ye=Q.__version===void 0||tt===!0,F=rt.dataReady,Mt=I(v,It);Ot(n.TEXTURE_CUBE_MAP,v);let J;if(Vt){Kt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,oe,It.width,It.height);for(let it=0;it<6;it++){J=yt[it].mipmaps;for(let Tt=0;Tt<J.length;Tt++){let bt=J[Tt];v.format!==qn?Ht!==null?Kt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,bt.width,bt.height,Ht,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,oe,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,bt.width,bt.height,Ht,At,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,oe,bt.width,bt.height,0,Ht,At,bt.data)}}}else{if(J=v.mipmaps,Kt&&ye){J.length>0&&Mt++;let it=dt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(ct){Kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,yt[it].width,yt[it].height,Ht,At,yt[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,yt[it].width,yt[it].height,0,Ht,At,yt[it].data);for(let Tt=0;Tt<J.length;Tt++){let Yt=J[Tt].image[it].image;Kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Yt.width,Yt.height,Ht,At,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,oe,Yt.width,Yt.height,0,Ht,At,Yt.data)}}else{Kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ht,At,yt[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Ht,At,yt[it]);for(let Tt=0;Tt<J.length;Tt++){let bt=J[Tt];Kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Ht,At,bt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,oe,Ht,At,bt.image[it])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function N(T,v,V,tt,rt,Q){let Lt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),gt=M(V.internalFormat,Lt,ht,V.colorSpace),Vt=i.get(v),ct=i.get(V);if(ct.__renderTarget=v,!Vt.__hasExternalTextures){let yt=Math.max(1,v.width>>Q),It=Math.max(1,v.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,gt,yt,It,v.depth,0,Lt,ht,null):e.texImage2D(rt,Q,gt,yt,It,0,Lt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,0,mt(v)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(T,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let tt=v.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Q=g(v.stencilBuffer,rt),Lt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=mt(v);Rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Q,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,T)}else{let tt=v.textures;for(let rt=0;rt<tt.length;rt++){let Q=tt[rt],Lt=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),gt=M(Q.internalFormat,Lt,ht,Q.colorSpace),Vt=mt(v);V&&Rt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,gt,v.width,v.height):Rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,gt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,gt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(v.depthTexture);tt.__renderTarget=v,(!tt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),et(v.depthTexture,0);let rt=tt.__webglTexture,Q=mt(v);if(v.depthTexture.format===nr)Rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(v.depthTexture.format===cr)Rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(T){let v=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=tt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");at(v.__webglFramebuffer,T)}else if(V){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=n.createRenderbuffer(),z(v.__webglDepthbuffer[tt],T,!1);else{let rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),z(v.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function U(T,v,V){let tt=i.get(T);v!==void 0&&N(tt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&st(T)}function $(T){let v=T.texture,V=i.get(T),tt=i.get(v);T.addEventListener("dispose",A);let rt=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Lt=rt.length>1;if(Lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=v.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let gt=0;gt<v.mipmaps.length;gt++)V.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ht=0,gt=rt.length;ht<gt;ht++){let Vt=i.get(rt[ht]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Rt(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<rt.length;ht++){let gt=rt[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Vt=r.convert(gt.format,gt.colorSpace),ct=r.convert(gt.type),yt=M(gt.internalFormat,Vt,ct,gt.colorSpace,T.isXRRenderTarget===!0),It=mt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),z(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)N(V.__webglFramebuffer[ht][gt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else N(V.__webglFramebuffer[ht],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ht=0,gt=rt.length;ht<gt;ht++){let Vt=rt[ht],ct=i.get(Vt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),Ot(n.TEXTURE_2D,Vt),N(V.__webglFramebuffer,T,Vt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(Vt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),Ot(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)N(V.__webglFramebuffer[gt],T,v,n.COLOR_ATTACHMENT0,ht,gt);else N(V.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ht,0);m(v)&&p(ht),e.unbindTexture()}T.depthBuffer&&st(T)}function K(T){let v=T.textures;for(let V=0,tt=v.length;V<tt;V++){let rt=v[V];if(m(rt)){let Q=y(T),Lt=i.get(rt).__webglTexture;e.bindTexture(Q,Lt),p(Q),e.unbindTexture()}}}let nt=[],P=[];function wt(T){if(T.samples>0){if(Rt(T)===!1){let v=T.textures,V=T.width,tt=T.height,rt=n.COLOR_BUFFER_BIT,Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(T),ht=v.length>1;if(ht)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[gt]);let Vt=i.get(v[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,V,tt,0,0,V,tt,rt,n.NEAREST),c===!0&&(nt.length=0,P.length=0,nt.push(n.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(nt.push(Q),P.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[gt]);let Vt=i.get(v[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function mt(T){return Math.min(s.maxSamples,T.samples)}function Rt(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function kt(T,v){let V=T.colorSpace,tt=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==pr&&V!==Wi&&(he.getTransfer(V)===ge?(tt!==qn||rt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=et,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=U,this.setupRenderTarget=$,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=N,this.useMultisampledRTT=Rt}function f_(n,t){function e(i,s=Wi){let r,o=he.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_f)return n.BYTE;if(i===vf)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Zc)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===Mf)return n.ALPHA;if(i===bf)return n.RGB;if(i===qn)return n.RGBA;if(i===Sf)return n.LUMINANCE;if(i===wf)return n.LUMINANCE_ALPHA;if(i===nr)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===Tf)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===Ef)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===qo||i===Yo||i===Zo||i===Jo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$l||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===hc||i===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Af||i===fc||i===dc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function x_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,g=y.envMapRotation;M&&(m.envMap.value=M,fs.copy(g),fs.x*=-1,fs.y*=-1,fs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(fs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function __(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let g=M.program;i.uniformBlockBinding(y,g)}function l(y,M){let g=s[y.id];g===void 0&&(x(y),g=h(y),s[y.id]=g,y.addEventListener("dispose",m));let I=M.program;i.updateUBOMapping(y,I);let C=t.render.frame;r[y.id]!==C&&(d(y),r[y.id]=C)}function h(y){let M=u();y.__bindingPointIndex=M;let g=n.createBuffer(),I=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,g),g}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=s[y.id],g=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,A=g.length;C<A;C++){let L=Array.isArray(g[C])?g[C]:[g[C]];for(let w=0,b=L.length;w<b;w++){let D=L[w];if(f(D,C,w,I)===!0){let G=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],W=0;for(let et=0;et<k.length;et++){let X=k[et],ot=_(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,G+W,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,W),W+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,g,I){let C=y.value,A=M+"_"+g;if(I[A]===void 0)return typeof C=="number"||typeof C=="boolean"?I[A]=C:I[A]=C.clone(),!0;{let L=I[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[A]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function x(y){let M=y.uniforms,g=0,I=16;for(let A=0,L=M.length;A<L;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,D=w.length;b<D;b++){let G=w[b],k=Array.isArray(G.value)?G.value:[G.value];for(let W=0,et=k.length;W<et;W++){let X=k[W],ot=_(X),Z=g%I,pt=Z%ot.boundary,xt=Z+pt;g+=pt,xt!==0&&I-xt<ot.storage&&(g+=I-xt),G.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=g,g+=ot.storage}}}let C=g%I;return C>0&&(g+=I-C),y.__size=g,y.__cache={},this}function _(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let g=o.indexOf(M.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}function Xo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function v_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ud,pu,Nd,Ma,Fd,gi,Yi,en,Xn,Xi,er,mu,gu,xu,Od,ps,Bd,zd,kd,Vd,Hd,Gd,Wd,Xd,Il,Pl,qd,Yd,Zd,Jd,$d,Kd,jd,Qd,tp,Ll,Dl,Ul,rr,Nl,Fl,Ol,Bl,Yc,ep,np,qi,ip,sp,rp,op,ap,lp,cp,xf,or,ar,zl,kl,ba,Vl,xs,Hl,Yn,hp,wo,si,Qa,_s,yi,_f,vf,Gr,Zc,vs,xi,qr,Jc,$c,lr,yf,Mf,bf,qn,Sf,wf,nr,cr,Tf,Kc,Ef,jc,Qc,qo,Yo,Zo,Jo,Gl,Wl,Xl,ql,Yl,Zl,Jl,$l,Kl,jl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,$o,hc,uc,Af,fc,dc,pc,Ko,mc,tl,_u,vu,yu,up,fp,Cf,dp,Wi,vn,pr,Sa,ge,ks,Mu,pp,mp,gp,Rf,xp,_p,vp,yp,bu,Su,_i,jo,Zi,je,el,gc,le,$t,il,wu,he,Tu,Eu,Au,Cu,Ru,Vs,xc,Ep,ta,Ap,Rn,Le,_c,Mi,ea,vc,Ji,H,rl,Iu,ys,ui,Vn,To,Hs,Gs,Ws,Bi,zi,as,Fr,Eo,Ao,ls,Cp,Or,al,Wr,fi,ll,Co,ki,cl,Ro,hl,yc,Ue,Xs,Hn,Rp,Ip,Vi,Io,En,Pu,Lu,ri,na,Pp,Du,qs,di,Po,Br,Lp,Dp,Uu,Nu,Fu,Ou,Up,Ys,ul,cn,Gn,pi,fl,mi,Zs,Js,Bu,dl,pl,ml,gl,xl,_l,ms,Pf,Hi,Lo,ee,Qe,Np,Ms,bs,Fe,Do,Ge,ia,sa,Be,Fp,Dn,yl,$s,An,zr,He,Mn,zu,cs,Uo,ku,No,Fo,Oo,Ml,Bo,Vu,zo,tn,Ss,zp,kp,Vp,Un,ra,Gi,Hu,Gu,ln,Ks,js,Mc,oa,bc,bl,Hp,Gp,Wn,hs,Vo,Xr,ur,Xp,qp,Yp,Zp,Jp,$p,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,bm,Sm,wm,Tm,Em,Am,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Om,Bm,zm,km,Vm,Hm,Gm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,bg,Sg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Og,Bg,zg,kg,Vg,Hg,Gg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,Qg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,v0,y0,M0,b0,S0,jt,_t,ii,Ho,us,w0,aa,tr,Wu,gs,Sl,Xu,wl,Tl,El,Al,ds,Qs,qu,la,ca,Uf,$u,Nf,Ff,Of,Ku,ju,Qu,tf,ef,Sc,wc,Tc,Cl,sr,Ax,Cx,rf,Wo,Ox,Bx,kx,Zx,Ac,Cc,e_,Rc,Ic,r_,o_,l_,Pc,Cn,d_,Hr,p_,m_,Lc,Dc,fs,g_,ha,ua,fa,da,fr,Uc,pa,ma,ga,dr,Nc,Fc,Oc,Zn,ws,Bc,zc,kc,xa,Ts,Vc,Hc,y_,Gc,_a,va,Rl,mf,gf,Wc,Xc,ya,eh,M_,nh,b_,S_,w_,T_,E_,A_,C_,qc,Te,Lv,ih=Je(()=>{Ud=0,pu=1,Nd=2,Ma=1,Fd=2,gi=3,Yi=0,en=1,Xn=2,Xi=0,er=1,mu=2,gu=3,xu=4,Od=5,ps=100,Bd=101,zd=102,kd=103,Vd=104,Hd=200,Gd=201,Wd=202,Xd=203,Il=204,Pl=205,qd=206,Yd=207,Zd=208,Jd=209,$d=210,Kd=211,jd=212,Qd=213,tp=214,Ll=0,Dl=1,Ul=2,rr=3,Nl=4,Fl=5,Ol=6,Bl=7,Yc=0,ep=1,np=2,qi=0,ip=1,sp=2,rp=3,op=4,ap=5,lp=6,cp=7,xf=300,or=301,ar=302,zl=303,kl=304,ba=306,Vl=1e3,xs=1001,Hl=1002,Yn=1003,hp=1004,wo=1005,si=1006,Qa=1007,_s=1008,yi=1009,_f=1010,vf=1011,Gr=1012,Zc=1013,vs=1014,xi=1015,qr=1016,Jc=1017,$c=1018,lr=1020,yf=35902,Mf=1021,bf=1022,qn=1023,Sf=1024,wf=1025,nr=1026,cr=1027,Tf=1028,Kc=1029,Ef=1030,jc=1031,Qc=1033,qo=33776,Yo=33777,Zo=33778,Jo=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,Jl=37496,$l=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,$o=36492,hc=36494,uc=36495,Af=36283,fc=36284,dc=36285,pc=36286,Ko=2300,mc=2301,tl=2302,_u=2400,vu=2401,yu=2402,up=3200,fp=3201,Cf=0,dp=1,Wi="",vn="srgb",pr="srgb-linear",Sa="linear",ge="srgb",ks=7680,Mu=519,pp=512,mp=513,gp=514,Rf=515,xp=516,_p=517,vp=518,yp=519,bu=35044,Su="300 es",_i=2e3,jo=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],el=Math.PI/180,gc=180/Math.PI;le=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],g=s[7],I=s[2],C=s[5],A=s[8];return r[0]=o*_+a*y+c*I,r[3]=o*m+a*M+c*C,r[6]=o*p+a*g+c*A,r[1]=l*_+h*y+u*I,r[4]=l*m+h*M+u*C,r[7]=l*p+h*g+u*A,r[2]=d*_+f*y+x*I,r[5]=d*m+f*M+x*C,r[8]=d*p+f*g+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new $t;wu={};he={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(n.r=ir(n.r),n.g=ir(n.g),n.b=ir(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?Sa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Tu=[.64,.33,.3,.6,.15,.06],Eu=[.2126,.7152,.0722],Au=[.3127,.329],Cu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[pr]:{primaries:Tu,whitePoint:Au,transfer:Sa,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Eu,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Tu,whitePoint:Au,transfer:ge,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Eu,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=Qo("canvas")),Vs.width=t.width,Vs.height=t.height;let i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Ap=0,Rn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xs,s=xs,r=si,o=_s,a=qn,c=yi,l=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Yr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vl:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vl:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=xf;Rn.DEFAULT_ANISOTROPY=1;Le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,g=(f+1)/2,I=(p+1)/2,C=(h+d)/4,A=(u+_)/4,L=(x+m)/4;return M>g&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=A/i):g>I?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=C/s,r=L/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=L/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends _c{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vc=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ji=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),C=Math.atan2(I,p*y);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let g=a*y;if(c=c*m+d*g,l=l*m+f*g,h=h*m+x*g,u=u*m+_*g,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new H,Iu=new Ji,ys=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Eo.subVectors(this.max,Fr),Hs.subVectors(t.a,Fr),Gs.subVectors(t.b,Fr),Ws.subVectors(t.c,Fr),Bi.subVectors(Gs,Hs),zi.subVectors(Ws,Gs),as.subVectors(Hs,Ws);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-as.z,as.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,as.z,0,-as.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-as.y,as.x,0];return!ol(e,Hs,Gs,Ws,Eo)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,Hs,Gs,Ws,Eo))?!1:(Ao.crossVectors(Bi,zi),e=[Ao.x,Ao.y,Ao.z],ol(e,Hs,Gs,Ws,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,To=new ys,Hs=new H,Gs=new H,Ws=new H,Bi=new H,zi=new H,as=new H,Fr=new H,Eo=new H,Ao=new H,ls=new H;Cp=new ys,Or=new H,al=new H,Wr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(al)),this.expandByPoint(Or.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new H,ll=new H,Co=new H,ki=new H,cl=new H,Ro=new H,hl=new H,yc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ll.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=ki.dot(this.direction),c=-ki.dot(Co),l=ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ll).addScaledVector(Co,d),f}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){cl.subVectors(e,t),Ro.subVectors(i,t),hl.crossVectors(cl,Ro);let o=this.direction.dot(hl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let c=a*this.direction.dot(Ro.crossVectors(ki,Ro));if(c<0)return null;let l=a*this.direction.dot(cl.cross(ki));if(l<0||c+l>o)return null;let h=-a*ki.dot(hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,x=l*h,_=l*u;e[0]=d+_*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,x=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Ip)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Vi.crossVectors(i,En),Vi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Vi.crossVectors(i,En)),Vi.normalize(),Io.crossVectors(En,Vi),s[0]=Vi.x,s[4]=Io.x,s[8]=En.x,s[1]=Vi.y,s[5]=Io.y,s[9]=En.y,s[2]=Vi.z,s[6]=Io.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],y=i[3],M=i[7],g=i[11],I=i[15],C=s[0],A=s[4],L=s[8],w=s[12],b=s[1],D=s[5],G=s[9],k=s[13],W=s[2],et=s[6],X=s[10],ot=s[14],Z=s[3],pt=s[7],xt=s[11],Ct=s[15];return r[0]=o*C+a*b+c*W+l*Z,r[4]=o*A+a*D+c*et+l*pt,r[8]=o*L+a*G+c*X+l*xt,r[12]=o*w+a*k+c*ot+l*Ct,r[1]=h*C+u*b+d*W+f*Z,r[5]=h*A+u*D+d*et+f*pt,r[9]=h*L+u*G+d*X+f*xt,r[13]=h*w+u*k+d*ot+f*Ct,r[2]=x*C+_*b+m*W+p*Z,r[6]=x*A+_*D+m*et+p*pt,r[10]=x*L+_*G+m*X+p*xt,r[14]=x*w+_*k+m*ot+p*Ct,r[3]=y*C+M*b+g*W+I*Z,r[7]=y*A+M*D+g*et+I*pt,r[11]=y*L+M*G+g*X+I*xt,r[15]=y*w+M*k+g*ot+I*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],y=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,M=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,g=h*_*l-x*u*l+x*a*f-o*_*f-h*a*p+o*u*p,I=x*u*c-h*_*c-x*a*d+o*_*d+h*a*m-o*u*m,C=e*y+i*M+s*g+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return t[0]=y*A,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*A,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*A,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*A,t[4]=M*A,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*A,t[8]=g*A,t[9]=(x*u*r-h*_*r-x*i*f+e*_*f+h*i*p-e*u*p)*A,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*A,t[12]=I*A,t[13]=(h*_*s-x*u*s+x*i*d-e*_*d-h*i*m+e*u*m)*A,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,_=o*h,m=o*u,p=a*u,y=c*l,M=c*h,g=c*u,I=i.x,C=i.y,A=i.z;return s[0]=(1-(_+p))*I,s[1]=(f+g)*I,s[2]=(x-M)*I,s[3]=0,s[4]=(f-g)*C,s[5]=(1-(d+p))*C,s[6]=(m+y)*C,s[7]=0,s[8]=(x+M)*A,s[9]=(m-y)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=_i){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,x;if(a===_i)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=_i){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h,x,_;if(a===_i)x=(o+r)*u,_=-2*u;else if(a===jo)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xs=new H,Hn=new Ue,Rp=new H(0,0,0),Ip=new H(1,1,1),Vi=new H,Io=new H,En=new H,Pu=new Ue,Lu=new Ji,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,Du=new H,qs=new Ji,di=new Ue,Po=new H,Br=new H,Lp=new H,Dp=new Ji,Uu=new H(1,0,0),Nu=new H(0,1,0),Fu=new H(0,0,1),Ou={type:"added"},Up={type:"removed"},Ys={type:"childadded",child:null},ul={type:"childremoved",child:null},cn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new ri,i=new Ji,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new $t}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Po.copy(t):Po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Br,Po,this.up):di.lookAt(Po,Br,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(di),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new H(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new H,pi=new H,fl=new H,mi=new H,Zs=new H,Js=new H,Bu=new H,dl=new H,pl=new H,ml=new H,gl=new Le,xl=new Le,_l=new Le,ms=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),pi.subVectors(i,e),fl.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(pi),c=Gn.dot(fl),l=pi.dot(pi),h=pi.dot(fl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),_l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),pi.subVectors(t,e),Gn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,i),Js.subVectors(r,i),dl.subVectors(t,i);let c=Zs.dot(dl),l=Js.dot(dl);if(c<=0&&l<=0)return e.copy(i);pl.subVectors(t,s);let h=Zs.dot(pl),u=Js.dot(pl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Zs,o);ml.subVectors(t,r);let f=Zs.dot(ml),x=Js.dot(ml);if(x>=0&&f<=x)return e.copy(r);let _=f*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Js,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Bu.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Bu,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Mp(t,1),e=yn(e,0,1),i=yn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vl(o,r,t+1/3),this.g=vl(o,r,t),this.b=vl(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return he.fromWorkingColorSpace(Qe.copy(this),t),Math.round(yn(Qe.r*255,0,255))*65536+Math.round(yn(Qe.g*255,0,255))*256+Math.round(yn(Qe.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=vn){he.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Lo);let i=nl(Hi.h,Lo.h,e),s=nl(Hi.s,Lo.s,e),r=nl(Hi.l,Lo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ee;ee.NAMES=Pf;Np=0,Ms=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Yr(),this.name="",this.blending=er,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bs=class extends Ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fe=new H,Do=new le,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bu&&(t.usage=this.usage),t}},ia=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},sa=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Be=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fp=0,Dn=new Ue,yl=new cn,$s=new H,An=new ys,zr=new ys,He=new H,Mn=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(An.min,zr.min),An.expandByPoint(He),He.addVectors(An.max,zr.max),An.expandByPoint(He)):(An.expandByPoint(zr.min),An.expandByPoint(zr.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)He.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(t,l),He.add($s)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new H,c[L]=new H;let l=new H,h=new H,u=new H,d=new le,f=new le,x=new le,_=new H,m=new H;function p(L,w,b){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),a[L].add(_),a[w].add(_),a[b].add(_),c[L].add(m),c[w].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){let b=y[L],D=b.start,G=b.count;for(let k=D,W=D+G;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new H,g=new H,I=new H,C=new H;function A(L){I.fromBufferAttribute(s,L),C.copy(I);let w=a[L];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),g.crossVectors(C,w);let D=g.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,w=y.length;L<w;++L){let b=y[L],D=b.start,G=b.count;for(let k=D,W=D+G;k<W;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new Ue,cs=new yc,Uo=new Wr,ku=new H,No=new H,Fo=new H,Oo=new H,Ml=new H,Bo=new H,Vu=new H,zo=new H,tn=class extends cn{constructor(t=new Mn,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ml.fromBufferAttribute(u,t),o?Bo.addScaledVector(Ml,h):Bo.addScaledVector(Ml.sub(e),h))}e.add(Bo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Uo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Uo,ku)===null||cs.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(zu.copy(r).invert(),cs.copy(t.ray).applyMatrix4(zu),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let g=y,I=M;g<I;g+=3){let C=a.getX(g),A=a.getX(g+1),L=a.getX(g+2);s=ko(this,p,t,i,l,h,u,C,A,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),g=a.getX(m+2);s=ko(this,o,t,i,l,h,u,y,M,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=y,I=M;g<I;g+=3){let C=g,A=g+1,L=g+2;s=ko(this,p,t,i,l,h,u,C,A,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let y=m,M=m+1,g=m+2;s=ko(this,o,t,i,l,h,u,y,M,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Ss=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function x(_,m,p,y,M,g,I,C,A,L,w){let b=g/A,D=I/L,G=g/2,k=I/2,W=C/2,et=A+1,X=L+1,ot=0,Z=0,pt=new H;for(let xt=0;xt<X;xt++){let Ct=xt*D-k;for(let Ot=0;Ot<et;Ot++){let Xt=Ot*b-G;pt[_]=Xt*y,pt[m]=Ct*M,pt[p]=W,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=C>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(Ot/A),u.push(1-xt/L),ot+=1}}for(let xt=0;xt<L;xt++)for(let Ct=0;Ct<A;Ct++){let Ot=d+Ct+et*xt,Xt=d+Ct+et*(xt+1),j=d+(Ct+1)+et*(xt+1),R=d+(Ct+1)+et*xt;c.push(Ot,Xt,R),c.push(Xt,j,R),Z+=6}a.addGroup(f,Z,w),f+=Z,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};zp={clone:hr,merge:an},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ra=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new H,Hu=new le,Gu=new le,ln=class extends ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Gu),e.subVectors(Gu,Hu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,js=1,Mc=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ks,js,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ks,js,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ks,js,t,e);a.layers=this.layers,this.add(a);let c=new ln(Ks,js,t,e);c.layers=this.layers,this.add(c);let l=new ln(Ks,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},oa=class extends Rn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Xi});r.uniforms.tEquirect.value=e;let o=new tn(s,r),a=e.minFilter;return e.minFilter===_s&&(e.minFilter=si),new Mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bl=new H,Hp=new H,Gp=new $t,Wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bl.subVectors(i,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Wr,Vo=new H,Xr=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],y=s[13],M=s[14],g=s[15];if(i[0].setComponents(c-r,d-l,m-f,g-p).normalize(),i[1].setComponents(c+r,d+l,m+f,g+p).normalize(),i[2].setComponents(c+o,d+h,m+x,g+y).normalize(),i[3].setComponents(c-o,d-h,m-x,g-y).normalize(),i[4].setComponents(c-a,d-u,m-_,g-M).normalize(),e===_i)i[5].setComponents(c+a,d+u,m+_,g+M).normalize();else if(e===jo)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ur=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let M=0;M<l;M++){let g=M*u-r;x.push(g,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,g=y+l*(p+1),I=y+1+l*(p+1),C=y+1+l*p;f.push(M,g,C),f.push(g,I,C)}this.setIndex(f),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:jp,batching_pars_vertex:Qp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:om,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:fm,color_vertex:dm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:_m,emissivemap_fragment:vm,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:bm,envmap_fragment:Sm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Tm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Om,envmap_vertex:Am,fog_vertex:Cm,fog_pars_vertex:Rm,fog_fragment:Im,fog_pars_fragment:Pm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Nm,lights_pars_begin:Fm,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:km,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:jm,map_particle_fragment:Qm,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Cg,shadowmask_pars_fragment:Rg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Vg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:$g,depth_frag:Kg,distanceRGBA_vert:jg,distanceRGBA_frag:Qg,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:_0,points_frag:v0,shadow_vert:y0,shadow_frag:M0,sprite_vert:b0,sprite_frag:S0},_t={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ii={basic:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:an([_t.common,_t.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:an([_t.lights,_t.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};Ho={r:0,b:0,g:0},us=new ri,w0=new Ue;aa=class extends ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tr=4,Wu=[.125,.215,.35,.446,.526,.582],gs=20,Sl=new aa,Xu=new ee,wl=null,Tl=0,El=0,Al=!1,ds=(1+Math.sqrt(5))/2,Qs=1/ds,qu=[new H(-ds,Qs,0),new H(ds,Qs,0),new H(-Qs,0,ds),new H(Qs,0,ds),new H(0,ds,-Qs),new H(0,ds,Qs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Tl,El),this._renderer.xr.enabled=Al,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:qr,format:qn,colorSpace:pr,depthBuffer:!1},s=Yu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=L0(r,t,e)}return s}_compileMaterial(t){let e=new tn(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,s){let a=new ln(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xu),h.toneMapping=qi,h.autoClear=!1;let f=new bs({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new tn(new Ss,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Xu),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Go(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Go(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qu[(s-r-1)%qu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tn(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],y=0;for(let A=0;A<gs;++A){let L=A/_,w=Math.exp(-L*L/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let g=this._sizeLods[s],I=3*g*(s>M-tr?s-M+tr:0),C=4*(this._cubeSize-g);Go(e,I,C,3*g,2*g),c.setRenderTarget(e),c.render(u,Sl)}};ca=class extends Rn{constructor(t,e,i,s,r,o,a,c,l,h=nr){if(h!==nr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===nr&&(i=vs),i===void 0&&h===cr&&(i=lr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Yn,this.minFilter=c!==void 0?c:Yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uf=new Rn,$u=new ca(1,1),Nf=new ea,Ff=new vc,Of=new oa,Ku=[],ju=[],Qu=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ex(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};Ax=37297,Cx=0;rf=new $t;Wo=new H;Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;Bx=new Map;kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Zx=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cc(t),e.set(t,i)),i}},Cc=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};e_=0;Rc=class extends Ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`;l_={[Ll]:Dl,[Ul]:Ol,[Nl]:Bl,[rr]:Fl,[Dl]:Ll,[Ol]:Ul,[Bl]:Nl,[Fl]:rr};Pc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Cn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,_=new Lc,m=e.getContextAttributes(),p=null,y=null,M=[],g=[],I=new le,C=null,A=new ln;A.viewport=new Le;let L=new ln;L.viewport=new Le;let w=[A,L],b=new Pc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let R=M[j];return R===void 0&&(R=new Hr,M[j]=R),R.getTargetRaySpace()},this.getControllerGrip=function(j){let R=M[j];return R===void 0&&(R=new Hr,M[j]=R),R.getGripSpace()},this.getHand=function(j){let R=M[j];return R===void 0&&(R=new Hr,M[j]=R),R.getHandSpace()};function k(j){let R=g.indexOf(j.inputSource);if(R===-1)return;let N=M[R];N!==void 0&&(N.update(j.inputSource,j.frame,l||o),N.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let j=0;j<M.length;j++){let R=g[j];R!==null&&(g[j]=null,M[j].disconnect(R))}D=null,G=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let R={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,R),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mi(f.framebufferWidth,f.framebufferHeight,{format:qn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let R=null,N=null,z=null;m.depth&&(z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,R=m.stencil?cr:nr,N=m.stencil?lr:vs);let at={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Mi(d.textureWidth,d.textureHeight,{format:qn,type:yi,depthTexture:new ca(d.textureWidth,d.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function et(j){for(let R=0;R<j.removed.length;R++){let N=j.removed[R],z=g.indexOf(N);z>=0&&(g[z]=null,M[z].disconnect(N))}for(let R=0;R<j.added.length;R++){let N=j.added[R],z=g.indexOf(N);if(z===-1){for(let st=0;st<M.length;st++)if(st>=g.length){g.push(N),z=st;break}else if(g[st]===null){g[st]=N,z=st;break}if(z===-1)break}let at=M[z];at&&at.connect(N)}}let X=new H,ot=new H;function Z(j,R,N){X.setFromMatrixPosition(R.matrixWorld),ot.setFromMatrixPosition(N.matrixWorld);let z=X.distanceTo(ot),at=R.projectionMatrix.elements,st=N.projectionMatrix.elements,U=at[14]/(at[10]-1),$=at[14]/(at[10]+1),K=(at[9]+1)/at[5],nt=(at[9]-1)/at[5],P=(at[8]-1)/at[0],wt=(st[8]+1)/st[0],mt=U*P,Rt=U*wt,Et=z/(-P+wt),kt=Et*-P;if(R.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(kt),j.translateZ(Et),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),at[10]===-1)j.projectionMatrix.copy(R.projectionMatrix),j.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let dt=U+Et,T=$+Et,v=mt-kt,V=Rt+(z-kt),tt=K*$/T*dt,rt=nt*$/T*dt;j.projectionMatrix.makePerspective(v,V,tt,rt,dt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,R){R===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(R.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let R=j.near,N=j.far;_.texture!==null&&(_.depthNear>0&&(R=_.depthNear),_.depthFar>0&&(N=_.depthFar)),b.near=L.near=A.near=R,b.far=L.far=A.far=N,(D!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),A.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,b.layers.mask=A.layers.mask|L.layers.mask;let z=j.parent,at=b.cameras;pt(b,z);for(let st=0;st<at.length;st++)pt(at[st],z);at.length===2?Z(b,A,L):b.projectionMatrix.copy(A.projectionMatrix),xt(j,b,z)};function xt(j,R,N){N===null?j.matrix.copy(R.matrixWorld):(j.matrix.copy(N.matrixWorld),j.matrix.invert(),j.matrix.multiply(R.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(R.projectionMatrix),j.projectionMatrixInverse.copy(R.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Ct=null;function Ot(j,R){if(h=R.getViewerPose(l||o),x=R,h!==null){let N=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let z=!1;N.length!==b.cameras.length&&(b.cameras.length=0,z=!0);for(let st=0;st<N.length;st++){let U=N[st],$=null;if(f!==null)$=f.getViewport(U);else{let nt=u.getViewSubImage(d,U);$=nt.viewport,st===0&&(t.setRenderTargetTextures(y,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(y))}let K=w[st];K===void 0&&(K=new ln,K.layers.enable(st),K.viewport=new Le,w[st]=K),K.matrix.fromArray(U.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(U.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set($.x,$.y,$.width,$.height),st===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),z===!0&&b.cameras.push(K)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let st=u.getDepthInformation(N[0]);st&&st.isValid&&st.texture&&_.init(t,st,s.renderState)}}for(let N=0;N<M.length;N++){let z=g[N],at=M[N];z!==null&&at!==void 0&&at.update(z,R,l||o)}Ct&&Ct(j,R),R.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:R}),x=null}let Xt=new Df;Xt.setAnimationLoop(Ot),this.setAnimationLoop=function(j){Ct=j},this.dispose=function(){}}},fs=new ri,g_=new Ue;ha=class{constructor(t={}){let{canvas:e=bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=qi,this.toneMappingExposure=1;let g=this,I=!1,C=0,A=0,L=null,w=-1,b=null,D=new Le,G=new Le,k=null,W=new ee(0),et=0,X=e.width,ot=e.height,Z=1,pt=null,xt=null,Ct=new Le(0,0,X,ot),Ot=new Le(0,0,X,ot),Xt=!1,j=new Xr,R=!1,N=!1,z=new Ue,at=new Ue,st=new H,U=new Le,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function nt(){return L===null?Z:1}let P=i;function wt(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),P===null){let O="webgl2";if(P=wt(O,S),P===null)throw wt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let mt,Rt,Et,kt,dt,T,v,V,tt,rt,Q,Lt,ht,gt,Vt,ct,yt,It,Ht,At,oe,Kt,ye,F;function Mt(){mt=new U0(P),mt.init(),Kt=new f_(P,mt),Rt=new C0(P,mt,t,Kt),Et=new c_(P,mt),Rt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),kt=new O0(P),dt=new $x,T=new u_(P,mt,Et,dt,Rt,Kt,kt),v=new I0(g),V=new D0(g),tt=new Wp(P),ye=new E0(P,tt),rt=new N0(P,tt,kt,ye),Q=new z0(P,rt,tt,kt),Ht=new B0(P,Rt,T),ct=new R0(dt),Lt=new Jx(g,v,V,mt,Rt,ye,ct),ht=new x_(g,dt),gt=new jx,Vt=new s_(mt),It=new T0(g,v,V,Et,Q,f,c),yt=new a_(g,Q,Rt),F=new __(P,kt,Rt,Et),At=new A0(P,mt,kt),oe=new F0(P,mt,kt),kt.programs=Lt.programs,g.capabilities=Rt,g.extensions=mt,g.properties=dt,g.renderLists=gt,g.shadowMap=yt,g.state=Et,g.info=kt}Mt();let J=new Dc(g,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(X,ot,!1))},this.getSize=function(S){return S.set(X,ot)},this.setSize=function(S,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ot=O,e.width=Math.floor(S*Z),e.height=Math.floor(O*Z),q===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(X*Z,ot*Z).floor()},this.setDrawingBufferSize=function(S,O,q){X=S,ot=O,Z=q,e.width=Math.floor(S*q),e.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,O,q,Y){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,O,q,Y),Et.viewport(D.copy(Ct).multiplyScalar(Z).round())},this.getScissor=function(S){return S.copy(Ot)},this.setScissor=function(S,O,q,Y){S.isVector4?Ot.set(S.x,S.y,S.z,S.w):Ot.set(S,O,q,Y),Et.scissor(G.copy(Ot).multiplyScalar(Z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(S){Et.setScissorTest(Xt=S)},this.setOpaqueSort=function(S){pt=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(S=!0,O=!0,q=!0){let Y=0;if(S){let B=!1;if(L!==null){let ut=L.texture.format;B=ut===Qc||ut===jc||ut===Kc}if(B){let ut=L.texture.type,St=ut===yi||ut===vs||ut===Gr||ut===lr||ut===Jc||ut===$c,Dt=It.getClearColor(),Ut=It.getClearAlpha(),qt=Dt.r,Zt=Dt.g,Nt=Dt.b;St?(x[0]=qt,x[1]=Zt,x[2]=Nt,x[3]=Ut,P.clearBufferuiv(P.COLOR,0,x)):(_[0]=qt,_[1]=Zt,_[2]=Nt,_[3]=Ut,P.clearBufferiv(P.COLOR,0,_))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),q&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),gt.dispose(),Vt.dispose(),dt.dispose(),v.dispose(),V.dispose(),Q.dispose(),ye.dispose(),F.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ch),J.removeEventListener("sessionend",Rh),ns.stop()};function it(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=kt.autoReset,O=yt.enabled,q=yt.autoUpdate,Y=yt.needsUpdate,B=yt.type;Mt(),kt.autoReset=S,yt.enabled=O,yt.autoUpdate=q,yt.needsUpdate=Y,yt.type=B}function bt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){let O=S.target;O.removeEventListener("dispose",Yt),Pe(O)}function Pe(S){Ze(S),dt.remove(S)}function Ze(S){let O=dt.get(S).programs;O!==void 0&&(O.forEach(function(q){Lt.releaseProgram(q)}),S.isShaderMaterial&&Lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,q,Y,B,ut){O===null&&(O=$);let St=B.isMesh&&B.matrixWorld.determinant()<0,Dt=Sd(S,O,q,Y,B);Et.setMaterial(Y,St);let Ut=q.index,qt=1;if(Y.wireframe===!0){if(Ut=rt.getWireframeAttribute(q),Ut===void 0)return;qt=2}let Zt=q.drawRange,Nt=q.attributes.position,ue=Zt.start*qt,Me=(Zt.start+Zt.count)*qt;ut!==null&&(ue=Math.max(ue,ut.start*qt),Me=Math.min(Me,(ut.start+ut.count)*qt)),Ut!==null?(ue=Math.max(ue,0),Me=Math.min(Me,Ut.count)):Nt!=null&&(ue=Math.max(ue,0),Me=Math.min(Me,Nt.count));let be=Me-ue;if(be<0||be===1/0)return;ye.setup(B,Y,Dt,q,Ut);let dn,fe=At;if(Ut!==null&&(dn=tt.get(Ut),fe=oe,fe.setIndex(dn)),B.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*nt()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(B.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),Et.setLineWidth(Bt*nt()),B.isLineSegments?fe.setMode(P.LINES):B.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else B.isPoints?fe.setMode(P.POINTS):B.isSprite&&fe.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Bt=B._multiDrawStarts,ci=B._multiDrawCounts,de=B._multiDrawCount,kn=Ut?tt.get(Ut).bytesPerElement:1,Us=dt.get(Y).currentProgram.getUniforms();for(let wn=0;wn<de;wn++)Us.setValue(P,"_gl_DrawID",wn),fe.render(Bt[wn]/kn,ci[wn])}else if(B.isInstancedMesh)fe.renderInstances(ue,be,B.count);else if(q.isInstancedBufferGeometry){let Bt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ci=Math.min(q.instanceCount,Bt);fe.renderInstances(ue,be,ci)}else fe.render(ue,be)};function pe(S,O,q){S.transparent===!0&&S.side===Xn&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,co(S,O,q),S.side=Yi,S.needsUpdate=!0,co(S,O,q),S.side=Xn):co(S,O,q)}this.compile=function(S,O,q=null){q===null&&(q=S),p=Vt.get(q),p.init(O),M.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==q&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let Dt=ut[St];pe(Dt,q,B),Y.add(Dt)}else pe(ut,q,B),Y.add(ut)}),M.pop(),p=null,Y},this.compileAsync=function(S,O,q=null){let Y=this.compile(S,O,q);return new Promise(B=>{function ut(){if(Y.forEach(function(St){dt.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){B(S);return}setTimeout(ut,10)}mt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let zn=null;function li(S){zn&&zn(S)}function Ch(){ns.stop()}function Rh(){ns.start()}let ns=new Df;ns.setAnimationLoop(li),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(S){zn=S,J.setAnimationLoop(S),S===null?ns.stop():ns.start()},J.addEventListener("sessionstart",Ch),J.addEventListener("sessionend",Rh),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),S.isScene===!0&&S.onBeforeRender(g,S,O,L),p=Vt.get(S,M.length),p.init(O),M.push(p),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(at),N=this.localClippingEnabled,R=ct.init(this.clippingPlanes,N),m=gt.get(S,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){let ut=g.xr.getDepthSensingMesh();ut!==null&&za(ut,O,-1/0,g.sortObjects)}za(S,O,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(pt,xt),K=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,K&&It.addToRenderList(m,S),this.info.render.frame++,R===!0&&ct.beginShadows();let q=p.state.shadowsArray;yt.render(q,S,O),R===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ut=O.cameras;if(B.length>0)for(let St=0,Dt=ut.length;St<Dt;St++){let Ut=ut[St];Ph(Y,B,S,Ut)}K&&It.render(S);for(let St=0,Dt=ut.length;St<Dt;St++){let Ut=ut[St];Ih(m,S,Ut,Ut.viewport)}}else B.length>0&&Ph(Y,B,S,O),K&&It.render(S),Ih(m,S,O);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(g,S,O),ye.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],R===!0&&ct.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function za(S,O,q,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){Y&&U.setFromMatrixPosition(S.matrixWorld).applyMatrix4(at);let St=Q.update(S),Dt=S.material;Dt.visible&&m.push(S,St,Dt,q,U.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let St=Q.update(S),Dt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),U.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),U.copy(St.boundingSphere.center)),U.applyMatrix4(S.matrixWorld).applyMatrix4(at)),Array.isArray(Dt)){let Ut=St.groups;for(let qt=0,Zt=Ut.length;qt<Zt;qt++){let Nt=Ut[qt],ue=Dt[Nt.materialIndex];ue&&ue.visible&&m.push(S,St,ue,q,U.z,Nt)}}else Dt.visible&&m.push(S,St,Dt,q,U.z,null)}}let ut=S.children;for(let St=0,Dt=ut.length;St<Dt;St++)za(ut[St],O,q,Y)}function Ih(S,O,q,Y){let B=S.opaque,ut=S.transmissive,St=S.transparent;p.setupLightsView(q),R===!0&&ct.setGlobalState(g.clippingPlanes,q),Y&&Et.viewport(D.copy(Y)),B.length>0&&lo(B,O,q),ut.length>0&&lo(ut,O,q),St.length>0&&lo(St,O,q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ph(S,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Mi(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?qr:yi,minFilter:_s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ut=p.state.transmissionRenderTarget[Y.id],St=Y.viewport||D;ut.setSize(St.z,St.w);let Dt=g.getRenderTarget();g.setRenderTarget(ut),g.getClearColor(W),et=g.getClearAlpha(),et<1&&g.setClearColor(16777215,.5),g.clear(),K&&It.render(q);let Ut=g.toneMapping;g.toneMapping=qi;let qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),R===!0&&ct.setGlobalState(g.clippingPlanes,Y),lo(S,q,Y),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Nt=0,ue=O.length;Nt<ue;Nt++){let Me=O[Nt],be=Me.object,dn=Me.geometry,fe=Me.material,Bt=Me.group;if(fe.side===Xn&&be.layers.test(Y.layers)){let ci=fe.side;fe.side=en,fe.needsUpdate=!0,Lh(be,q,Y,dn,fe,Bt),fe.side=ci,fe.needsUpdate=!0,Zt=!0}}Zt===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut))}g.setRenderTarget(Dt),g.setClearColor(W,et),qt!==void 0&&(Y.viewport=qt),g.toneMapping=Ut}function lo(S,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ut=S.length;B<ut;B++){let St=S[B],Dt=St.object,Ut=St.geometry,qt=Y===null?St.material:Y,Zt=St.group;Dt.layers.test(q.layers)&&Lh(Dt,O,q,Ut,qt,Zt)}}function Lh(S,O,q,Y,B,ut){S.onBeforeRender(g,O,q,Y,B,ut),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(g,O,q,Y,S,ut),B.transparent===!0&&B.side===Xn&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,g.renderBufferDirect(q,O,Y,B,S,ut),B.side=Yi,B.needsUpdate=!0,g.renderBufferDirect(q,O,Y,B,S,ut),B.side=Xn):g.renderBufferDirect(q,O,Y,B,S,ut),S.onAfterRender(g,O,q,Y,B,ut)}function co(S,O,q){O.isScene!==!0&&(O=$);let Y=dt.get(S),B=p.state.lights,ut=p.state.shadowsArray,St=B.state.version,Dt=Lt.getParameters(S,B.state,ut,O,q),Ut=Lt.getProgramCacheKey(Dt),qt=Y.programs;Y.environment=S.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(S.isMeshStandardMaterial?V:v).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,qt===void 0&&(S.addEventListener("dispose",Yt),qt=new Map,Y.programs=qt);let Zt=qt.get(Ut);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===St)return Uh(S,Dt),Zt}else Dt.uniforms=Lt.getUniforms(S),S.onBeforeCompile(Dt,g),Zt=Lt.acquireProgram(Dt,Ut),qt.set(Ut,Zt),Y.uniforms=Dt.uniforms;let Nt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),Uh(S,Dt),Y.needsLights=Td(S),Y.lightsStateVersion=St,Y.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function Dh(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=sr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Uh(S,O){let q=dt.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Sd(S,O,q,Y,B){O.isScene!==!0&&(O=$),T.resetTextureUnits();let ut=O.fog,St=Y.isMeshStandardMaterial?O.environment:null,Dt=L===null?g.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pr,Ut=(Y.isMeshStandardMaterial?V:v).get(Y.envMap||St),qt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!q.morphAttributes.position,ue=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,be=qi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(be=g.toneMapping);let dn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=dn!==void 0?dn.length:0,Bt=dt.get(Y),ci=p.state.lights;if(R===!0&&(N===!0||S!==b)){let In=S===b&&Y.id===w;ct.setState(Y,S,In)}let de=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ci.state.version||Bt.outputColorSpace!==Dt||B.isBatchedMesh&&Bt.batching===!1||!B.isBatchedMesh&&Bt.batching===!0||B.isBatchedMesh&&Bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Bt.instancing===!1||!B.isInstancedMesh&&Bt.instancing===!0||B.isSkinnedMesh&&Bt.skinning===!1||!B.isSkinnedMesh&&Bt.skinning===!0||B.isInstancedMesh&&Bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Bt.instancingMorph===!1&&B.morphTexture!==null||Bt.envMap!==Ut||Y.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==qt||Bt.vertexTangents!==Zt||Bt.morphTargets!==Nt||Bt.morphNormals!==ue||Bt.morphColors!==Me||Bt.toneMapping!==be||Bt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Bt.__version=Y.version);let kn=Bt.currentProgram;de===!0&&(kn=co(Y,O,B));let Us=!1,wn=!1,wr=!1,Se=kn.getUniforms(),Qn=Bt.uniforms;if(Et.useProgram(kn.program)&&(Us=!0,wn=!0,wr=!0),Y.id!==w&&(w=Y.id,wn=!0),Us||b!==S){Et.buffers.depth.getReversed()?(z.copy(S.projectionMatrix),wp(z),Tp(z),Se.setValue(P,"projectionMatrix",z)):Se.setValue(P,"projectionMatrix",S.projectionMatrix),Se.setValue(P,"viewMatrix",S.matrixWorldInverse);let wi=Se.map.cameraPosition;wi!==void 0&&wi.setValue(P,st.setFromMatrixPosition(S.matrixWorld)),Rt.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Se.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,wn=!0,wr=!0)}if(B.isSkinnedMesh){Se.setOptional(P,B,"bindMatrix"),Se.setOptional(P,B,"bindMatrixInverse");let In=B.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Se.setValue(P,"boneTexture",In.boneTexture,T))}B.isBatchedMesh&&(Se.setOptional(P,B,"batchingTexture"),Se.setValue(P,"batchingTexture",B._matricesTexture,T),Se.setOptional(P,B,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",B._indirectTexture,T),Se.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",B._colorsTexture,T));let Tr=q.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&Ht.update(B,q,kn),(wn||Bt.receiveShadow!==B.receiveShadow)&&(Bt.receiveShadow=B.receiveShadow,Se.setValue(P,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qn.envMap.value=Ut,Qn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Qn.envMapIntensity.value=O.environmentIntensity),wn&&(Se.setValue(P,"toneMappingExposure",g.toneMappingExposure),Bt.needsLights&&wd(Qn,wr),ut&&Y.fog===!0&&ht.refreshFogUniforms(Qn,ut),ht.refreshMaterialUniforms(Qn,Y,Z,ot,p.state.transmissionRenderTarget[S.id]),sr.upload(P,Dh(Bt),Qn,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sr.upload(P,Dh(Bt),Qn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Se.setValue(P,"center",B.center),Se.setValue(P,"modelViewMatrix",B.modelViewMatrix),Se.setValue(P,"normalMatrix",B.normalMatrix),Se.setValue(P,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let In=Y.uniformsGroups;for(let wi=0,Ti=In.length;wi<Ti;wi++){let Nh=In[wi];F.update(Nh,kn),F.bind(Nh,kn)}}return kn}function wd(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Td(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,O,q){dt.get(S.texture).__webglTexture=O,dt.get(S.depthTexture).__webglTexture=q;let Y=dt.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let q=dt.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,q=0){L=S,C=O,A=q;let Y=!0,B=null,ut=!1,St=!1;if(S){let Ut=dt.get(S);if(Ut.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Ut.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Ut.__hasExternalTextures)T.rebindTextures(S,dt.get(S.texture).__webglTexture,dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Nt=S.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&dt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(St=!0);let Zt=dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][q]:B=Zt[O],ut=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?B=dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[q]:B=Zt,D.copy(S.viewport),G.copy(S.scissor),k=S.scissorTest}else D.copy(Ct).multiplyScalar(Z).floor(),G.copy(Ot).multiplyScalar(Z).floor(),k=Xt;if(Et.bindFramebuffer(P.FRAMEBUFFER,B)&&Y&&Et.drawBuffers(S,B),Et.viewport(D),Et.scissor(G),Et.setScissorTest(k),ut){let Ut=dt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,q)}else if(St){let Ut=dt.get(S.texture),qt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,q||0,qt)}w=-1},this.readRenderTargetPixels=function(S,O,q,Y,B,ut,St){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){Et.bindFramebuffer(P.FRAMEBUFFER,Dt);try{let Ut=S.texture,qt=Ut.format,Zt=Ut.type;if(!Rt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&q>=0&&q<=S.height-B&&P.readPixels(O,q,Y,B,Kt.convert(qt),Kt.convert(Zt),ut)}finally{let Ut=L!==null?dt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,O,q,Y,B,ut,St){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){let Ut=S.texture,qt=Ut.format,Zt=Ut.type;if(!Rt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-Y&&q>=0&&q<=S.height-B){Et.bindFramebuffer(P.FRAMEBUFFER,Dt);let Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,ut.byteLength,P.STREAM_READ),P.readPixels(O,q,Y,B,Kt.convert(qt),Kt.convert(Zt),0);let ue=L!==null?dt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,ue);let Me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Sp(P,Me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ut),P.deleteBuffer(Nt),P.deleteSync(Me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,q=0){S.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-q),B=Math.floor(S.image.width*Y),ut=Math.floor(S.image.height*Y),St=O!==null?O.x:0,Dt=O!==null?O.y:0;T.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,St,Dt,B,ut),Et.unbindTexture()},this.copyTextureToTexture=function(S,O,q=null,Y=null,B=0){S.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],O=arguments[2],B=arguments[3]||0,q=null);let ut,St,Dt,Ut,qt,Zt,Nt,ue,Me,be=S.isCompressedTexture?S.mipmaps[B]:S.image;q!==null?(ut=q.max.x-q.min.x,St=q.max.y-q.min.y,Dt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,qt=q.min.y,Zt=q.isBox3?q.min.z:0):(ut=be.width,St=be.height,Dt=be.depth||1,Ut=0,qt=0,Zt=0),Y!==null?(Nt=Y.x,ue=Y.y,Me=Y.z):(Nt=0,ue=0,Me=0);let dn=Kt.convert(O.format),fe=Kt.convert(O.type),Bt;O.isData3DTexture?(T.setTexture3D(O,0),Bt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Bt=P.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let ci=P.getParameter(P.UNPACK_ROW_LENGTH),de=P.getParameter(P.UNPACK_IMAGE_HEIGHT),kn=P.getParameter(P.UNPACK_SKIP_PIXELS),Us=P.getParameter(P.UNPACK_SKIP_ROWS),wn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zt);let wr=S.isDataArrayTexture||S.isData3DTexture,Se=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Qn=dt.get(S),Tr=dt.get(O),In=dt.get(Qn.__renderTarget),wi=dt.get(Tr.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,In.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ti=0;Ti<Dt;Ti++)wr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(S).__webglTexture,B,Zt+Ti),S.isDepthTexture?(Se&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(O).__webglTexture,B,Me+Ti),P.blitFramebuffer(Ut,qt,ut,St,Nt,ue,ut,St,P.DEPTH_BUFFER_BIT,P.NEAREST)):Se?P.copyTexSubImage3D(Bt,B,Nt,ue,Me+Ti,Ut,qt,ut,St):P.copyTexSubImage2D(Bt,B,Nt,ue,Me+Ti,Ut,qt,ut,St);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Se?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Bt,B,Nt,ue,Me,ut,St,Dt,dn,fe,be.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Bt,B,Nt,ue,Me,ut,St,Dt,dn,be.data):P.texSubImage3D(Bt,B,Nt,ue,Me,ut,St,Dt,dn,fe,be):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,Nt,ue,ut,St,dn,fe,be.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,Nt,ue,be.width,be.height,dn,be.data):P.texSubImage2D(P.TEXTURE_2D,B,Nt,ue,ut,St,dn,fe,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,ci),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Us),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wn),B===0&&O.generateMipmaps&&P.generateMipmap(Bt),Et.unbindTexture()},this.copyTextureToTexture3D=function(S,O,q=null,Y=null,B=0){return S.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],O=arguments[3],B=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,q,Y,B)},this.initRenderTarget=function(S){dt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,Et.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}},ua=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},fa=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},da=class extends Rn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fr=class n extends Mn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,_=[],m=i/2,p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function y(){let g=new H,I=new H,C=0,A=(e-t)/i;for(let L=0;L<=r;L++){let w=[],b=L/r,D=b*(e-t)+t;for(let G=0;G<=s;G++){let k=G/s,W=k*c+a,et=Math.sin(W),X=Math.cos(W);I.x=D*et,I.y=-b*i+m,I.z=D*X,u.push(I.x,I.y,I.z),g.set(et,A,X).normalize(),d.push(g.x,g.y,g.z),f.push(k,1-b),w.push(x++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let b=_[w][L],D=_[w+1][L],G=_[w+1][L+1],k=_[w][L+1];(t>0||w!==0)&&(h.push(b,D,k),C+=3),(e>0||w!==r-1)&&(h.push(D,G,k),C+=3)}l.addGroup(p,C,0),p+=C}function M(g){let I=x,C=new le,A=new H,L=0,w=g===!0?t:e,b=g===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),x++;let D=x;for(let G=0;G<=s;G++){let W=G/s*c+a,et=Math.cos(W),X=Math.sin(W);A.x=w*X,A.y=m*b,A.z=w*et,u.push(A.x,A.y,A.z),d.push(0,b,0),C.x=et*.5+.5,C.y=X*.5*b+.5,f.push(C.x,C.y),x++}for(let G=0;G<s;G++){let k=I+G,W=D+G;g===!0?h.push(W,W+1,k):h.push(W+1,W,k),L+=3}l.addGroup(p,L,g===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uc=class n extends Mn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new H,g=new H,I=new H;for(let C=0;C<e.length;C+=3)f(e[C+0],M),f(e[C+1],g),f(e[C+2],I),c(M,g,I,y)}function c(y,M,g,I){let C=I+1,A=[];for(let L=0;L<=C;L++){A[L]=[];let w=y.clone().lerp(g,L/C),b=M.clone().lerp(g,L/C),D=C-L;for(let G=0;G<=D;G++)G===0&&L===C?A[L][G]=w:A[L][G]=w.clone().lerp(b,G/D)}for(let L=0;L<C;L++)for(let w=0;w<2*(C-L)-1;w++){let b=Math.floor(w/2);w%2===0?(d(A[L][b+1]),d(A[L+1][b]),d(A[L][b])):(d(A[L][b+1]),d(A[L+1][b+1]),d(A[L+1][b]))}}function l(y){let M=new H;for(let g=0;g<r.length;g+=3)M.x=r[g+0],M.y=r[g+1],M.z=r[g+2],M.normalize().multiplyScalar(y),r[g+0]=M.x,r[g+1]=M.y,r[g+2]=M.z}function h(){let y=new H;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let g=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;o.push(g,1-I)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],g=o[y+2],I=o[y+4],C=Math.max(M,g,I),A=Math.min(M,g,I);C>.9&&A<.1&&(M<.2&&(o[y+0]+=1),g<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let g=y*3;M.x=t[g+0],M.y=t[g+1],M.z=t[g+2]}function x(){let y=new H,M=new H,g=new H,I=new H,C=new le,A=new le,L=new le;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),g.set(r[w+6],r[w+7],r[w+8]),C.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),I.copy(y).add(M).add(g).divideScalar(3);let D=m(I);_(C,b+0,y,D),_(A,b+2,M,D),_(L,b+4,g,D)}}function _(y,M,g,I){I<0&&y.x===1&&(o[M]=y.x-1),g.x===0&&g.z===0&&(o[M]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},pa=class n extends Uc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ma=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],M=p/i,g=0;p===0&&o===0?g=.5/e:p===i&&c===Math.PI&&(g=-.5/e);for(let I=0;I<=e;I++){let C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+g,1-M),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let M=h[p][y+1],g=h[p][y],I=h[p+1][y],C=h[p+1][y+1];(p!==0||o>0)&&f.push(M,g,C),(p!==i-1||c<Math.PI)&&f.push(g,I,C)}this.setIndex(f),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ga=class extends Ms{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vu:r=t,a=2*e-i;break;case yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vu:o=t,c=2*i-e;break;case yu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),_=x*x,m=_*x,p=-d*m+2*d*_-d*x,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,M=(-1-f)*m+(1.5+f)*_+.5*x,g=f*m-f*_;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[l+I]+M*o[c+I]+g*o[u+I];return r}},Fc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Oc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(e,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&v_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=mc;ws=class extends Zn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ko;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;Bc=class extends Zn{};Bc.prototype.ValueTypeName="color";zc=class extends Zn{};zc.prototype.ValueTypeName="number";kc=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ji.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Zn{InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;Ts=class extends Zn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Ko;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;Vc=class extends Zn{};Vc.prototype.ValueTypeName="vector";Hc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},y_=new Hc,Gc=class{constructor(t){this.manager=t!==void 0?t:y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";_a=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},va=class extends _a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new Ue,mf=new H,gf=new H,Wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xc=class extends Wc{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},eh="\\[\\]\\.:\\/",M_=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",b_="[^"+eh.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",nh),w_=/(WCOD+)?/.source.replace("WCOD",b_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),A_=new RegExp("^"+S_+w_+T_+E_+"$"),C_=["material","materials","bones","map"],qc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M_,"")}static parseTrackName(t){let e=A_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=qc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function zf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Mn,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let x=Bf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Bf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let _=h.getComponent(d,x);a.setComponent(d+u,x,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kf=Je(()=>{ih()});function Vf(n){let t=new fa,e=new ln(65,1,.07,180);t.fog=new ua(12575219,.012);let i=new ha({canvas:n,antialias:!0,alpha:!0});i.shadowMap.enabled=!0,i.shadowMap.type=Ma,i.shadowMap.autoUpdate=!1;let s=new ya(16773855,2.25);s.position.set(-18,28,-12),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:90}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,t.add(s,new va(15333119,11911892,1.68));let r=new Cn,o=new Cn,a=new Cn;t.add(r,o,a);let c=r,l=[],h=new Ss,u=new pa(1),d=new fr(.045,.19,.61,10);function f(U,$,K,nt,P,wt,mt,Rt=h,Et=0){let kt=Rt.index?Rt.toNonIndexed():Rt.clone();kt.scale(nt,P,wt),kt.rotateY(Et),kt.translate(U,$,K);let dt=new Float32Array(kt.attributes.position.count*3),T=new ee(mt);for(let v=0;v<dt.length;v+=3)T.toArray(dt,v);kt.setAttribute("color",new Ge(dt,3)),l.push(kt)}let x=new ga({vertexColors:!0});function _(){let U=new tn(zf(l),x);l=[],U.castShadow=U.receiveShadow=!0,c.add(U)}function m(U,$,K,nt,P,wt,mt="#126bb8",Rt="white",Et=0){let kt=document.createElement("canvas");kt.width=512,kt.height=256;let dt=kt.getContext("2d");dt.fillStyle=mt,dt.fillRect(0,0,512,256),dt.fillStyle=Rt,dt.textAlign="center",dt.textBaseline="middle",dt.font="bold 184px Arial",dt.fillText(U,256,139,465);let T=new da(kt);T.colorSpace=vn;let v=new tn(new ur(P,wt),new bs({map:T}));v.position.set($,K,nt),v.rotation.y=Et,c.add(v)}let p=86;function y(){return p=p*16807%2147483647,p/2147483647}let M=16250348,g=2372935,I=16757276;f(0,-.12,0,100,.22,100,8753051);for(let U=0;U<16500;U++)f(y()*48-24,-.009,y()*46-23,.02+y()*.07,.002,.02,U%2?7832464:9673894);for(let U=-5;U<=5;U++){let $=U*10,K=7+y()*11,nt=-39-y()*12;f($,K/2,nt,9,K,9,U%2?12965087:14737109),f($,K,nt,9.4,.45,9.5,8822702);for(let P=2;P<K-1;P+=2.3)for(let wt=-3;wt<4;wt+=1.5)f($+wt,P,nt+4.51,.83,1.28,.08,6919088);f($,3,-70,19,8+y()*15,15,7382700,u)}for(let U=0;U<18;U++){let $=y()*110-55,K=10+y()*11;for(let nt=0;nt<6;nt++)f($+nt*1.8,K,-53,3,1+y()*1.8,2,16777215,u)}function C(U,$){let K=2.7+y()*1.5;f(U,K/2,$,.32,K,.32,7754553);for(let nt=0;nt<6;nt++)f(U+y()*2-1,K+y()*2,$+y()*2-1,1.35,1.55,1.3,[5543750,7976516,10011984][nt%3],u)}for(let U=-9;U<=9;U++){C(U*4,-22-y()*3),C(U*4,21);for(let $ of[-1,1])C(21*$,U*4)}for(let U of[-1,1]){f(0,.54,18*U,42,1.1,.4,14474450),f(0,1.13,18*U,42,.12,.54,15724772);for(let $=-20;$<20;$++)f($,.17,17.5*U,1,.34,.42,$%2?I:g),f($,.94,18.8*U,1.4,1.3,1.5,6396482,u);for(let $=-16;$<17;$+=8)f($,2.9,16.7*U,.12,5.8,.12,g),f($,5.8,16.1*U,.16,.15,1.3,g),f($,5.72,15.5*U,.48,.16,.86,15067117)}for(let U=-5;U<=5;U++){let $=U*3.2;f($,.002,-12,.1,.012,5,M),f($+1.6,.08,-14,1.7,.16,.24,g);for(let K of[-.56,.56])f($+1.6+K,.09,-14,.29,.17,.26,I)}for(let U=-20;U<20;U+=4)f(U,.003,-9,2,.01,.14,M);for(let U of[-11,10])f(U,1.6,-13,.13,3.2,.13,g),m("P",U,3,-12.9,1.35,1.42);let A=new fr(1,1,1,20).rotateZ(Math.PI/2);for(let U of[-1,1]){for(let $=-20;$<=20;$++)f(U*17.6,.16,$,.55,.32,1,$%2?I:g),f(U*18.5,.72,$,1.5,1.44,1.32,6790467,u);for(let $=-4;$<=4;$++){let K=7+y()*8,nt=$*10;f(U*38,K/2,nt,8,K,9,13819617);for(let P=2;P<K;P+=2)for(let wt=-3;wt<=3;wt+=1.5)f(U*33.96,P,nt+wt,.1,1,.93,7377837)}f(U*16,2.05,-3,.15,4.1,.15,g),f(U*16,3.76,-3,.17,1.95,3.68,M),m("P  01",U*15.9,3.76,-3,3.5,1.78,"#1765ab","white",-U*Math.PI/2);for(let $ of[-8,6])f(U*17,3,$,.15,6,.15,g),f(U*16.4,6,$,1.4,.14,.23,g),f(U*15.8,5.9,$,.9,.14,.52,M)}function L(U,$,K){f(U,.016,$,1.94,.015,4.51,5265768),f(U,.61,$,1.8,.83,4.4,K),f(U,1.17,$+.15,1.57,.62,2.6,2704212);for(let nt=0;nt<8;nt++)f(U,1.04+.05*nt,$+.12,1.58,.06,3.32-.09*nt,3230041);f(U,1.48,$+.15,1.65,.13,2.65,K);for(let nt of[-1,1]){f(U+nt*.8,1.21,$,.07,.58,.15,K);for(let P of[-1,1])f(U+nt*.83,.34,$+P*1.36,.24,.34,.34,2106673,A),f(U+nt*.96,.34,$+P*1.36,.02,.19,.19,9674664,A),f(U+nt*.62,.78,$+P*2.2,.44,.19,.04,P===1?15348262:M),f(U+nt*.775,1.22,$+.15+P*1.26,.1,.53,.1,K)}f(U,.62,$-2.21,.75,.23,.04,g),f(U,.53,$-2.24,.46,.12,.03,M),f(U,.42,$+2.21,1.55,.18,.04,g)}L(-15,-12,4357547),L(14,-12,M),L(6,-12,14308405);function w(U,$){f(U,.045,$,.45,.09,.45,3159617),f(U,.37,$,1,1,1,16734489,d),f(U,.39,$,.245,.115,.245,M)}for(let U=-2;U<=2;U++)w(U*1.7,-10);_();let b=new Cn;t.add(b),c=b,L(0,-1.3,3374538),f(0,.7,.91,.46,.14,.04,M),f(0,1.554,-1.44,1.27,.012,1.58,2112849),_(),b.children[0].castShadow=!1,c=a,f(0,.64,-1.3,1.8,.97,4.4,3374538),f(0,1.25,-1.25,1.64,.74,2.82,2112849),f(0,1.63,-1.25,1.7,.1,2.89,4427488);for(let U of[-1,1])f(.84*U,1.28,-1.4,.06,.64,.1,g),f(.91*U,1,-1.58,.04,.07,.24,I),f(.91*U,1,-.36,.04,.07,.24,M),f(.84*U,1.27,.12,.1,.74,.19,3374538);_(),a.children[0].castShadow=!1;let D=new Cn;t.add(D),c=D,f(0,1.06,-3.02,1.78,.12,.96,3374538);for(let U of[-1,1])f(.84*U,1.12,-3.02,.095,.035,.94,5545445),f(.69*U,1.121,-3.02,.015,.005,.95,2120865,h,-U*.09);f(0,.6,-2.12,1.78,1.01,.71,2503750),f(0,1.09,-2.51,1.78,.09,.14,2110280),_(),D.children[0].castShadow=!1;let G=new Wn(new H(0,-1,0),2.7),k=new Cn;t.add(k),c=k;for(let U of[-1,1])f(.84*U,1.34,-1.24,.075,.8,.12,2569283),f(.81*U,1.34,.05,.14,.8,.22,2569283),f(.84*U,.53,-1.25,.09,1.06,2.88,2108215);f(0,.52,.16,1.68,1.04,.42,2569283),f(0,.65,-.17,1.56,.77,.26,3425106),f(0,.48,-.56,1.58,.18,.68,3425106),f(0,.27,-1.25,1.72,.1,3.1,1713456);for(let U of[-.52,.52])f(U,1.09,-.17,.32,.19,.18,2569283),f(U,1.1,-.17,.19,.115,.11,3425106,u);f(0,1.72,.15,1.68,.14,.2,2569283),_(),k.children[0].castShadow=!1;let W=new fr(.5,.5,1,28),et=!1,X=0;function ot(U,$){if(et)return(4-$)*.1;if(!X)return 0;let K=$>7&&U>=0?Math.PI*1.5:Math.max(0,Math.atan2(4-$,U)+(U<0&&$>4?Math.PI*2:0));return X*.76*Math.min(1.5*Math.PI,K)}function Z(U,$){if(et=U==="hill",X=U==="ramp"?-1:U==="roof"?1:0,r.visible=U==="lot",s.intensity=U==="garage"?.42:2.25,!r.visible){if(et){f(0,-.11,4,38,.2,36,7503755),l.at(-1).translate(0,0,-4).rotateX(Math.atan(.1)).translate(0,0,4);for(let K of[-5,5])for(let nt=-5;nt<=16;nt+=5)f(K,1+ot(K,nt),nt,.3,2,.3,I);return}if(X){for(let nt=-4;nt<90;nt++){let P=(nt+.5)*Math.PI/60;for(let wt of[0,3.55]){if(wt&&X>0&&nt>66)continue;let mt=l.length;f(0,wt-.11,0,5.12,.2,.62,wt?5531255:6846086);for(let Rt of[-2,2.36])f(Rt,wt+.005,0,.1,.01,.62,wt?13692671:I);!wt&&nt%4===0&&f(.16,.012,0,.07,.015,.3,M);for(let Rt=mt;Rt<l.length;Rt++){let Et=l[Rt],kt=Et.attributes.position;for(let dt=0;dt<kt.count;dt++){let T=7.6+kt.getX(dt),v=P-kt.getZ(dt)/7.6;kt.setXYZ(dt,T*Math.cos(v),kt.getY(dt)+X*.76*Math.max(v,0),4-T*Math.sin(v))}Et.computeVertexNormals()}}}let K=ot(2,11);f(7,K-.11,11.8,14,.2,5.35,6911618),X<0&&f(7,K+3.45,11.8,14,.2,5.35,4740453);for(let nt=0;nt<4;nt++)f(1+nt*3,K+.01,11.8,.85,.018,.08,M);if(m(X>0?"RF  P":"B2  P",13.74,K+1.35,11.8,2.5,1,"#12656d","white",-Math.PI/2),X>0)for(let nt=-5;nt<=5;nt++)f(25,0,nt*5,5,7+nt*nt%7,4,8492461);return}if(f(0,-.12,4,78,.22,75,U==="garage"?7438220:6384505),U==="garage"){f(0,3.5,4,34,.25,30,9016221);for(let K=-2;K<=2;K++){f(0,3.21,4+5*K,34,.36,.4,6582655);for(let nt=-2;nt<=2;nt++)f(6*nt,3,4+5*K,3.6,.09,.18,15137791)}for(let K of[-1,1]){f(15*K,1.6,4,.25,3.6,26,11715532),f(0,1.6,4+K*13,31,3.6,.25,11715532),f(0,1.3,4+K*12.85,31,.52,.04,1606791);for(let nt=-2;nt<=2;nt++)m("B1  "+(nt+3),nt*6,1.55,4+K*12.76,2.2,1.1,"#12656d","white",K===1?Math.PI:0)}}else{for(let K=-6;K<=6;K++){f(-3.5*$,.006,3*K,.1,.01,1.4,M);for(let nt of[-1,1])f(nt*19,4,K*5,7,9+K%3,4.8,K%2?11978959:14208947),C(K*4,nt*22)}f(0,.01,-10,29,.015,.14,I);for(let K=-7;K<=7;K++)f(K*1.2,.01,-12,.58,.01,2.4,M)}}}function pt(U,$="lot",K=1){c=o;for(let nt of[...c.children])nt.geometry.dispose(),nt.material.map&&(nt.material.map.dispose(),nt.material.dispose()),c.remove(nt);Z($,K);for(let nt of U){let{kind:P,w:wt,h:mt,x:Rt,z:Et,t:kt}=nt,dt=l.length;if(P==="car"&&L(0,0,nt.color??15299656),P==="cone"&&w(0,0),!nt.unmarked){if(P==="bay"){nt.target&&f(0,.002,0,wt,.01,mt,4822667);for(let T of[-1,1])if(f(T*wt/2,.016,0,.085,.018,mt,nt.target?I:M),f(0,.016,T*mt/2,wt,.018,.085,nt.target?I:M),nt.target){for(let v=-2;v<=2;v++)f((nt.side||0)+T*.9,.03,(nt.shift||0)+v*.89,.045,.01,.45,M);f(nt.side||0,.03,(nt.shift||0)+T*2.2,1.8,.01,.045,M)}}if(P==="line"&&f(0,.026,0,wt,.014,mt,M),P==="pillar"||P==="wall")if(X){let T=X>0&&Et>9&&Rt>0&&Rt<13?1:3.55;if(f(0,T/2,0,wt,T,mt,10136762),f(0,.58,0,wt+.03,.24,mt,1276805),mt<1&&(f(0,.61,0,wt+.05,.17,.1,I),Math.round(Math.atan2(4-Et,Rt)*48/Math.PI)%6===0)){f(0,1.6,0,wt+.05,.45,.43,1395804);for(let v of[-1,1])f(0,1.6+v*.07,0,wt+.075,.11,.16,I)}}else f(0,1.1,0,wt,2.2,mt,11320524),f(0,.74,0,wt+.02,.2,mt+.02,16758048),f(0,2.2,0,wt+.03,.08,mt+.03,4609637);if(P==="round"||P==="post"){let T=P==="post",v=T?.91:2.55;f(0,v/2,0,wt,v,wt,T?I:12831697,W);for(let V of[.32,.72])f(0,v*V,0,wt+.014,.105,wt+.014,T?g:I,W);f(0,.06,0,wt+.02,.12,wt+.02,g,W)}if(P==="bed"){f(0,.26,0,wt,.52,mt,12299153),f(0,.55,0,wt*.95,.09,mt*.95,4941118);let T=Math.ceil(mt/.58);for(let v=0;v<T;v++)f(0,.72,(v+.5)*mt/T-mt/2,wt*.48,.36,mt/T*.6,v%2?5213777:7514443,u)}if(P==="stop"){f(0,.08,0,wt,.16,mt,g);for(let T of[-1,0,1])f(0,.09,T*mt*.34,wt+.006,.16,mt*.15,I)}if(P==="curb"){let T=Math.ceil(mt);for(let v=0;v<T;v++)f(0,.12,(v+.5)*mt/T-mt/2,wt,.24,mt/T,v%2?g:I)}for(let T=dt;T<l.length;T++)l[T].rotateY(kt),et&&l[T].rotateX(Math.atan(.1)),l[T].translate(Rt,ot(Rt,Et),Et)}}if(!X)for(let nt of[-1,1])f(14*nt,.015,4,.08,.01,24,15053906),f(0,.015,4+nt*12,28,.01,.08,15053906);_(),i.shadowMap.needsUpdate=!0}let xt=new Mn,Ct=new Ge(new Float32Array(3600),3),Ot=new Ge(new Float32Array(3600),3);xt.setAttribute("position",Ct),xt.setAttribute("color",Ot);let Xt=new tn(xt,new bs({vertexColors:!0,side:Xn}));Xt.frustumCulled=!1,t.add(Xt);let j;function R(U){if(U===j)return;j=U;let $=0;function K(P,wt){let mt=ae({x:0,z:0,t:0},P,U);return[mt.x+wt*Math.cos(mt.t)+1.1*Math.sin(mt.t),.061,mt.z-wt*Math.sin(mt.t)+1.1*Math.cos(mt.t)]}function nt(P,wt,mt,Rt,Et){let kt=new ee(Et),dt=K(P,mt),T=K(P,Rt),v=K(wt,mt),V=K(wt,Rt);for(let tt of[dt,T,v,T,V,v])Ct.setXYZ($,...tt),Ot.setXYZ($++,kt.r,kt.g,kt.b)}for(let P=0;P<80;P++){let wt=P*.05,mt=P<10?16728381:P<30?16766250:1310616;for(let Rt of[-1,1])nt(wt,wt+.05,.9*Rt-.045,.9*Rt+.045,mt);[9,29,59].includes(P)&&nt(wt,wt+.065,-.9,.9,mt)}Ct.needsUpdate=Ot.needsUpdate=!0,xt.setDrawRange(0,$)}let N=document.getElementById("rear").getContext("2d");function z({x:U,z:$,t:K},nt,P,wt=!0,mt=[.27,.27],Rt=[0,0],Et=0,kt=!1){let dt=ot(U,$),T=Math.atan(ot(U-Math.sin(K),$-Math.cos(K))-dt);R(nt),Xt.position.set(U,dt,$),Xt.rotation.set(T,K,0,"YXZ"),Xt.visible=wt;let v=n.clientWidth,V=n.clientHeight,tt=Math.min(devicePixelRatio,1.6);(n.width!==Math.floor(v*tt)||n.height!==Math.floor(V*tt))&&i.setSize(v*tt,V*tt,!1),a.position.set(U,dt,$),a.rotation.set(T,K,0,"YXZ");function rt(ht,gt,Vt,ct,yt,It,Ht,At=0){e.position.set(U+ht*Math.cos(K)+gt*Math.sin(K),1.41+dt-gt*Math.tan(T),$+gt*Math.cos(K)-ht*Math.sin(K)),e.rotation.set(-ct+T*Math.cos(Vt),K+Vt,0,"YXZ"),e.fov=yt,e.view?.enabled||(e.aspect=It/Ht),e.updateProjectionMatrix(),i.setViewport(0,At,It,Ht),i.render(t,e)}if(b.visible=!1,D.visible=!1,k.visible=!1,a.visible=!0,st.forEach((ht,gt)=>{let Vt=ht.canvas,ct=gt?1:-1,yt=Math.floor(Vt.clientWidth*tt),It=Math.floor(Vt.clientHeight*tt);(Vt.width!==yt||Vt.height!==It)&&(Vt.width=yt,Vt.height=It);let Ht=56,At=Math.atan(yt/It*Math.tan(Ht*Math.PI/360));rt(ct*1.12,-2.75,Math.PI+ct*(At-.205+Rt[gt]),mt[gt],Ht,yt,It),ht.drawImage(n,0,n.height-It,yt,It,0,0,yt,It)}),a.visible=!1,P){let ht=N.canvas,gt=ht.width=Math.floor(ht.clientWidth*tt),Vt=ht.height=Math.floor(ht.clientHeight*tt);rt(0,.88,Math.PI,.77,92,gt,Vt),N.drawImage(n,0,n.height-Vt,gt,Vt,0,0,gt,Vt)}Xt.visible=!1,k.position.copy(a.position),k.rotation.copy(a.rotation),k.visible=!kt&&Math.abs(Et)>.01;let Q=innerWidth<=innerHeight;if(kt){b.position.copy(a.position),b.rotation.copy(a.rotation),b.visible=!0;let ht=K+Et,gt=U-1.3*Math.sin(K),Vt=$-1.3*Math.cos(K);e.position.set(gt+4*Math.sin(ht),dt+7.5,Vt+4*Math.cos(ht)),e.lookAt(gt,dt+.65,Vt),e.fov=P?82:Q?72:61,e.setViewOffset(n.width,n.height*(P?1.03:Q?.84:.78),0,0,n.width,n.height),G.constant=dt+2.7,i.clippingPlanes=[G],i.setViewport(0,0,n.width,n.height),i.render(t,e),i.clippingPlanes=[],e.clearViewOffset();return}D.position.copy(a.position),D.rotation.copy(a.rotation),D.visible=!0;let Lt=Math.round(n.height*(Q?.59:.72));e.setViewOffset(n.width,Lt,0,0,n.width,n.height),rt(Ui.x,Ui.z,Et+(X&&$<9?.19:0),Q?.11:.18,Q?78:56,n.width,n.height),e.clearViewOffset()}let at=new tn(new ma(130,32,24),new Un({side:en,vertexShader:"varying float h;void main(){h=position.y/130.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.95,1.),vec3(.22,.63,.97),smoothstep(.0,.50,h)),1.);}"}));t.add(at);let st=["ml","mr"].map(U=>document.getElementById(U).getContext("2d"));return{layout:pt,render:z}}var Hf=Je(()=>{po();Di();ih();kf()});var X_=Ed(()=>{Ar();po();qh();Cr();Ya();Ja();Lr();ru();cu();du();ti();Di();Hf();var oh,Ls=!1;function yh(){Ua(),Ls=!0,document.body.classList.add("flat"),fn&&oo(!1),yr&&Na(!1),ao(!0,!1);for(let n of["blindMode","blindHome","overview"])E(n).disabled=!0;E("homeNotice").textContent="\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u80FD\u542F\u52A8 3D\uFF0C\u4ECD\u53EF\u7528\u4FEF\u89C6\u56FE\u770B\u793A\u8303\u548C\u7EC3\u4E60\u3002",Qt=!0}function Yf(...n){if(!Ls)try{oh??=Vf(E("world")),oh.layout(...n)}catch(t){console.warn("3D unavailable",t),yh()}}function I_(...n){if(!Ls)try{oh.render(...n)}catch(t){console.warn("3D unavailable",t),yh()}}var E=n=>document.getElementById(n),Oe=Math.PI,{sin:Si,cos:Cs,abs:Wt}=Math,vt=null,Kn="lot",se=null,we=null,$i=null,re=!1,ne=1,Ve=!0,ft,Ft,Ee,Es,Gf,Wf,ie,Ds=[],Qt=!0,Gt,nn,un,vr=0,ah,yr=!1,bi=new Map,Ra=[["\u7A7A\u573A\u5012\u5E93","\u5355\u4FA7\u6709\u8F66","\u4E24\u4FA7\u5939\u8F66","\u9760\u5899\u8F66\u5E93"],["\u7A7A\u4F4D\u9760\u8FB9","\u4EC5\u6709\u524D\u8F66","\u4EC5\u6709\u540E\u8F66","\u524D\u540E\u5939\u8F66","\u82B1\u575B\u7A84\u8DEF"]],Rs=!1,te=null,Ki="full",Mr=!0,Zf=!1,Jf=[.27,.27],$f=[0,0],hn=null,qe=null,Jn=null,De=[],ts=[],xe=null,Ne=[],Is=0,Pa=[],Ie=0,lh=[],gr=[];function Kf(n){Kn=n?"street":"lot",se=we=null,te=null,xe=null,re=n,Ie=re?3:2,E("scenario").replaceChildren(...Ra[+re].map((t,e)=>new Option(t,e,e===Ie,e===Ie))),Sn()}E("scenario").onchange=n=>{se=we=null,xe=null,Ie=Number(n.target.value),Sn()};function eo(n){let t={...io(),kind:n};return Ne.push(t),Rs=!1,t}function no(n,t=!1){!t&&Ee===n||(Ee=n,Na(n===1&&!fn&&!Ls))}function Mh(n){if(Ee===n)return;bn&&sn();let t=eo("\u6362\u6321");t.to=n,no(n)}function We(){[...bi.values()].includes("go")&&eo(ie?"\u5239\u505C":"\u505C\u8F66"),$i=null,bi.clear(),Nn=null,Re=null,document.querySelectorAll(".held").forEach(n=>n.classList.remove("held"))}function Sn(){if(Ua(),we&&delete we.resume,We(),ie="",Ft=0,no(we?.path[0].dir??1,!0),Ds=[],_e=0,E("learn").classList.toggle("active",!!te),E("edit").classList.toggle("active",!!xe&&!te&&!we),E("driveTitle").textContent=se!==null?rs(os[se][1],se,ne):te?"\u70ED\u8EAB\u8BAD\u7EC3":xe?"\u81EA\u7531\u7EC3\u4E60\u573A":re?"\u4FA7\u65B9\u505C\u8F66":"\u5012\u8F66\u5165\u5E93",E("sessionTitle").hidden=!0,E("edit").hidden=se!==null||!!te,te&&(Ft=te.start),E("edit").disabled=[13,16].includes(se),E("fullL").textContent=[13,16].includes(se)?"\u5F2F\u9053\u5DE6\u6253":"\u5DE6\u6253\u6B7B",E("scenario").hidden=!!xe||se!==null,E("side").hidden=!!xe,xe){E("bay").classList.remove("active"),E("parallel").classList.remove("active"),De=structuredClone(xe),ft=Pi(De.find(e=>e.kind==="ego")),E("mapbox").querySelector("small").textContent=we?"\u76EE\u6807\u4F4D\u7F6E":"\u81EA\u5B9A\u4E49\u573A\u5730",jf();return}let n=40*Oe/180,t=(3.25-8*(1-Cs(n)))/Si(n);ft={x:re?0:5.75*ne,z:re?6.6-8*Si(n)-t*Cs(n)-1.75:.55,t:re?0:-ne*Oe/2},lh=[],Es=[],gr=[0],re?((Ie&1||Ie===4)&&Es.push([3.25*ne,-1.05,15396078]),(Ie&2||Ie===4)&&Es.push([3.25*ne,11.6,15032897])):(Es.push([9.3*ne,5.1,2513038],[-9.3*ne,4.7,15839028]),(Ie===1||Ie===2)&&Es.push([-3.1*ne,4.7,15264234]),Ie===2&&Es.push([3.1*ne,4.9,13129528]),Ie===3&&(lh=[[0,7.4,4,.22],[-1.86,5.25,.22,4.1],[1.86,5.25,.22,4.1]]),Ie<2&&gr.push(3.1*ne),Ie===0&&gr.push(-3.1*ne)),E("mapbox").querySelector("small").textContent=re?"\u70B9\u9009\u505C\u8F66\u4F4D\u7F6E":gr.length>1?"\u70B9\u7A7A\u4F4D\u9009\u76EE\u6807":"\u76EE\u6807\u8F66\u4F4D",ch(re?3.25*ne:0,re?5.5:4.55),E("bay").classList.toggle("active",!re),E("parallel").classList.toggle("active",re),E("guide").classList.toggle("on",Ve),E("side").innerText=(ne>0?"\u53F3":"\u5DE6")+"\u4FA7\u8F66\u4F4D \u21C4",Qt=!0}function ch(n,t){Gt={x:n,z:t,par:re},Gf=re?[3.25*ne,5.5,2.8,7]:[n,4.55,3.1,5.1],Wf=re||Ie===3?[]:[[-4.88,3.1],[-4.88,7.2],[4.88,3.1],[4.88,7.2]],De=Oh(ft,re,ne,Es,Wf,lh,gr,Gf,Gt),re&&Ie===4&&De.push(lt("bed",-ne*2.65,3,0,1.1,17)),jf()}function io(){return{pose:{...ft},turn:Ft,gear:Ee,time:Is,stopped:ie}}function jf(){Fa.reset(),De=is(De),ts=De.filter(Li),Gt=Fs(De),hn=Ir(De,se),Rs=!1,Is=0,Ne=[io()],Pa=[],Ds=[],Ps="",Yf(De,Kn,ne),Qt=!0,nn=null,un=null,vr=0,sn()}function hh(n,t){return ae(n,t,Ft)}function As(n){return!xe&&re&&ne*(n.x-1.1*Si(n.t))+.9*Wt(Cs(n.t))+2.2*Wt(Si(n.t))>4.72?"\u78B0\u5230\u573A\u5730\u8FB9\u754C":Ns(ve(n),ts)}function Qf(){return Ln(ft,Gt)&&Wt(Ft)<.03}function La(n=Ne.at(-1).pose,t){if(we){let o=Zh(n,Ne[0].pose,we.resume||we.path,Gt,As);if(o)return o;if([13,16].includes(se))return null}let e=40*Oe/180,i=(3.25-8*(1-Cs(e)))/Si(e),s=re?6.6-8*Si(e)-i*Cs(e)-n.z:(n.x-Gt.x)*ne-4;if((re?Wt(n.x)<.06&&Wt(n.t)<.015:Wt(n.z-.55)<.06&&Wt(n.t+ne*Oe/2)<.015)&&Wt(Gt.t)<.001&&(!xe||te?.kind>=4)){let o=[[0,s],...re?[[1.5*ne,4*e],[0,i],[-1.5*ne,4*e],[0,Gt.z-5.5]]:[[1.5*ne,2*Oe],[0,Gt.z+1.1-4.55]]],a=n,c=!0;for(let[l,h]of o)for(let u=0;u<55;u++)a=ae(a,h/55,l),As(a)&&(c=!1);if(c&&Ln(a,Gt))return o.filter(([,l])=>Wt(l)>.03).map(([l,h])=>({wheel:l,len:Wt(h),dir:Math.sign(h)}))}return zh(n,Gt,As,t)}function P_(){un={...ft},vr=0,nn=Ln(ft,Gt)?[]:La(ft)}function L_(n){vr+=n;let t=nn?.[0];!t||!un||(un=ae(un,n*t.dir,t.wheel),t.len-=n,t.len<=.025&&(nn.shift(),nn.length||(un=null)))}var On=n=>n>0?"\u53F3":"\u5DE6";function bh(n){ie||(n!==Ft&&!$i&&($i=eo("\u8F6C\u5411")),Ft=Math.min(1.5,Math.max(-1.5,n)),Wt(Ft)<1e-8&&(Ft=0),$i&&($i.to=Ft),Qt=!0)}var _e=0,Nn=null,Re=null,uh=0,Ps="";function D_(n){let t=[...bi.values()],e=Number(t.includes("r"))-Number(t.includes("l"));if(e&&!Re&&(uh+=n)>.32&&(uh-=.14,Nn=Math.max(-1.5,Math.min(1.5,(Nn??Ft)+e*.25))),Nn!==null){let s=Nn-Ft;bh(Wt(s)<=n*2.5?Nn:Ft+Math.sign(s)*n*2.5),(Ft===Nn||ie)&&(Nn=null)}if(t.includes("go")&&!ie){_e=Math.min(Zf?.5:1.12,_e+n*2);let s=_e*n,r=hh(ft,Ee*s),o=As(r);o?(ie=o,We(),_e=0):(ft=r,L_(s)),Qt=!0}else _e&&(_e=0,Qt=!0)}function U_(){if(te?.task&&!ie){let a=te.target-Ft;return Wt(a)<.035?["\u65B9\u5411\u6B63\u786E",Ft?"\u7EE7\u7EED\u5012\u8F66\uFF0C\u8F66\u5C3E\u4F1A\u5411"+On(Ft)+"\u504F\u3002":"\u8F66\u8F6E\u5DF2\u56DE\u6B63\u3002"]:[te.task,Ve?mn(Ft,te.target)+"\u3002\u770B\u76D8\u5FC3\u786E\u8BA4\u65B9\u5411\u3002":"\u81EA\u5DF1\u5224\u65AD\u65B9\u5411\u548C\u5708\u6570\u3002"]}if(!Ve&&!ie){if(Ki==="risk")for(let a=1;a<=10;a++){let c=As(hh(ft,Ee*a*.08));if(c)return["\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+c]}return[on(Ft),"\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\uFF0C\u5B8C\u6210\u540E\u70B9\u300C\u590D\u76D8\u300D\u3002"]}if(!Gt)return[ie||"\u81EA\u7531\u9A7E\u9A76",Ft?(Ee===1?"\u5012\u8F66\uFF0C\u8F66\u5C3E\u5411":"\u524D\u8FDB\uFF0C\u8F66\u5934\u5411")+On(Ft)+"\u504F\u3002"+mn(Ft,0)+"\u3002":"\u53EF\u76F4\u63A5\u5F00\u8F66\uFF0C\u6216\u5728\u573A\u5730\u7F16\u8F91\u5668\u91CC\u6307\u5B9A\u76EE\u6807\u3002"];let n=Ke(ft,Gt),t="\u6A2A\u5DEE "+Math.round(Wt(n.x)*100)+" cm \xB7 \u7EB5\u5DEE "+Math.round(Wt(n.z)*100)+" cm \xB7 \u5939\u89D2 "+Math.round(Wt(n.t)*180/Oe)+"\xB0";if(ie)return[ie,""];if(Ln(ft,Gt))return _e?["\u677E\u5F00\uFF0C\u76EE\u6807\u5DF2\u5230",t]:[Qf()?"\u505C\u8F66\u6210\u529F":"\u8F66\u5DF2\u5230\u4F4D\uFF0C\u8BF7\u56DE\u6B63",t];(!un||!nn?.length&&vr>.02&&nn!==null||vr>.25&&(!nn||Math.hypot(un.x-ft.x,un.z-ft.z)>.12||Wt(un.t-ft.t)>.055))&&P_();let e=nn?.[0];for(let a=1;a<=10;a++){let c=As(hh(ft,Ee*a*.08));if(c&&(_e||e?.dir===Ee&&Wt(Ft-e.wheel)<.05))return["\u5148\u505C\uFF0C\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+c+"\u3002\u5148\u677E\u5F00\u518D\u8C03\u6574\u3002"]}if(!e)return["\u6682\u672A\u627E\u5230\u53EF\u884C\u8DEF\u7EBF","\u6362\u6321\u8C03\u6574\u6216\u70B9\u64A4\u56DE\u3002"+t];let i=e.wheel-Ft,s=e.dir>0?"\u5012\u8F66":"\u524D\u8FDB",r=e.len.toFixed(1);if(Wt(i)>.035)return[(_e?"\u5148\u505C\uFF0C":"")+mn(Ft,e.wheel),(Ft&&e.wheel?"\u76EE\u6807\u4E3A"+on(e.wheel)+"\u3002":"")+"\u7136\u540E"+s+"\u7EA6 "+r+" \u7C73\u3002"+(e.wheel&&e.dir>0?"\u770B"+On(e.wheel)+"\u955C\uFF0C\u7559\u610F\u8F66\u5C3E\u3002":"\u6CE8\u610F\u4E24\u4FA7\u95F4\u8DDD\u3002")];let o=nn[1];return _e&&e.dir!==Ee?["\u5148\u677E\u5F00\uFF0C\u518D\u6362\u6321",s+"\u7EA6 "+r+" \u7C73\uFF0C\u6CE8\u610F\u89C2\u5BDF\u4E24\u4FA7\u3002"]:_e&&e.len<.36&&o?["\u51C6\u5907\u677E\u5F00 \xB7 "+r+" \u7C73",o.dir!==Ee?"\u505C\u8F66\u540E\u6362\u6321\u8C03\u6574\u3002":"\u505C\u8F66\u540E"+mn(e.wheel,o.wheel)+"\u3002"]:[(e.dir!==Ee?"\u6362\u6321":"")+s+"\u7EA6 "+r+" \u7C73",o?"\u5230\u70B9\u677E\u5F00\uFF0C\u518D"+(e.dir!==o.dir?"\u6362\u6321\uFF0C":"")+mn(e.wheel,o.wheel)+"\u3002":"\u63A5\u8FD1\u76EE\u6807\u65F6\u677E\u5F00\uFF0C\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\u3002"]}function td(n){let[t,e]=pn(ve(n),Gt.box);return"\u5DE6\u4FA7\u90BB\u8F66 "+Math.round((t+.17)*100)+" \u5398\u7C73 \xB7 \u53F3\u5899 "+Math.round((e+.06)*100)+" \u5398\u7C73"}function N_(){let[n,t]=vt?[vt.frame.title,vt.frame.tip]:U_();if((vt||Ve)&&[6,12].includes(se)&&!ie&&(t="\u4E0E\u8F66\u4F4D\u65B9\u5411\u76F8\u5DEE "+Math.round(Wt(Ke(ft,Gt).t)*180/Oe)+"\xB0\u3002"+t),(vt||Ve)&&!fn&&!ie&&(hi.includes(se)||rn.includes(se)||[5,14,23,24,25,33,34,35,36,37,38].includes(se))){let i=Oi(ft,ts)[0];i&&i.gap<1&&(t+=i.direction+$e[i.kind]+"\u7EA6 "+Math.round(i.gap*100)+" \u5398\u7C73\u3002")}if((vt||Ve)&&se===31&&(t+=" \u8DDD\u8DEF\u6CBF "+Math.round(Oi(ft,ts.filter(i=>i.kind==="curb"))[0].gap*100)+" \u5398\u7C73\u3002"),(Ve||vt)&&[17,18,19,32].includes(se)&&!ie){let i=ve(ft),s=se===32?-1:1,r=o=>Math.round((1.55-s*Ae(i,s*.9,o).x)*100);t=On(s)+"\u8FB9\u7EBF \xB7 \u8F66\u5934 "+r(-2.2)+" / \u8F66\u5C3E "+r(2.2)+" \u5398\u7C73\u3002"+t}if([13,16].includes(se)&&Ve&&!ie&&nn?.[0]?.wheel&&(t="\u70B9\u300C\u5F2F\u9053\u5DE6\u6253\u300D\u53EF\u8BBE\u53C2\u8003\u89D2\u5EA6\u3002"+t),re&&Ie===4&&(!xe||se===0)&&Ve&&!ie){let i=2.1+ne*ft.x-1.1*ne*Si(ft.t)-.9*Wt(Cs(ft.t))-2.2*Wt(Si(ft.t));i<.68&&(t=On(-ne)+"\u524D\u89D2\u9760\u8FD1\u82B1\u575B\uFF0C\u6A2A\u5411\u4F59\u91CF\u7EA6 "+Math.round(i*100)+" \u5398\u7C73\u3002"+t)}if(Gt?.box?.minSides&&(Ve||vt)&&!fn&&!ie&&Wt(Ke(ft,Gt).z)<1.4&&(t=td(ft)),hn&&(Ve||vt)&&!fn&&!ie){let i=Os(hn,ft);vt?t=[hn.setup+"\u3002"+hn.look+"\u65F6\u505C\u3002",hn.action+"\u3002"+hn.until+"\u3002","\u770B\u4E24\u8FB9\u5899\uFF0C\u4FDD\u6301\u5E73\u884C\u76F4\u884C\u3002"][vt.frame.index]||t:i.startsWith("\u518D\u76F4\u884C")?t=hn.look+"\u65F6\uFF0C\u505C\u7A33\u540E"+hn.hand+"\u6253\u6B7B\u3002":i.startsWith("\u5230\u6253")?t=Wt(Ft-1.5*hn.sign)<.025?"\u4FDD\u6301\u6253\u6B7B\uFF0C\u8F66\u8EAB\u5E73\u884C\u51FA\u53E3\u65F6\u505C\u4E0B\u56DE\u6B63\u3002":i:i.startsWith("\u8FD8\u5DEE")&&(t=i+"\u3002\u5E73\u884C\u65F6\u505C\u4E0B\u56DE\u6B63\u3002")}if(E("step").textContent=vt?"\u6559\u7EC3\u793A\u8303":ie?"\u5DF2\u5239\u505C":te?"\u4E13\u9879\u7EC3\u4E60":Ve?"\u5B9E\u65F6\u63D0\u793A":Ki==="risk"?"\u98CE\u9669\u63D0\u9192":"\u72EC\u7ACB\u7EC3\u4E60",E("action").classList.toggle("crossTurn",/向[左右]打 [23](?:\.\d+)? 圈/.test(n)),E("action").textContent=n,E("hint").textContent=t,te?.task&&n==="\u65B9\u5411\u6B63\u786E"){let i=document.createElement("button");i.id="nextDrill",i.textContent="\u4E0B\u4E00\u9898",i.onclick=()=>xd(te.kind),E("hint").append(i)}if(ie){let i=document.createElement("button");i.textContent=ie==="\u505C\u8F66\u6210\u529F"?"\u518D\u7EC3\u4E00\u6B21":"\u9000\u56DE\u4E0A\u4E00\u6B65",i.onclick=ie==="\u505C\u8F66\u6210\u529F"?Sn:ed,E("hint").replaceChildren(i)}for(let i of["l","r"])E(i).querySelector("small").textContent="0.25\u5708";bn&&!E("settings").open&&br(),vt||z_(n,t);let e=Gh(Ft);E("steer").style.setProperty("--rim",e),E("turnArc").setAttribute("stroke-dasharray",Hh(Ft)+" 100"),E("turnArc").setAttribute("transform","rotate(-90) scale(1 "+(Ft<0?-1:1)+")"),E("num").setAttribute("aria-label",on(Ft)),E("num").classList.toggle("longTurn",ei(Ft).length>5),E("wheel").style.transform="rotate("+Ft*360+"deg)",E("num").innerHTML=Ft&&!ho(Ft)?On(Ft)+"\u6253<span>"+ei(Ft)+"</span>":on(Ft),E("speed").innerHTML=(_e*3.6).toFixed(1)+" <span>km/h</span>",E("reverse").classList.toggle("active",Ee===1),E("forward").classList.toggle("active",Ee===-1),E("go").innerHTML=vt?_e?"\u793A\u8303\u884C\u9A76\u4E2D":"\u5DF2\u505C\u8F66":Ee===1?"\u6309\u4F4F\u5012\u8F66 <kbd>\u2193</kbd>":"\u6309\u4F4F\u524D\u8FDB <kbd>\u2191</kbd>"}function ed(){We();let n=Ds.pop();if(!n)return Sn();Ne.length=n[3],Is=Ne.at(-1).time,nn=null,_e=0,[ft,Ft]=n,no(n[2]),ie="",We(),Qt=!0,un=null,sn()}var fh="actual",$r=!1;E("extent").onclick=()=>{$r=!$r,Qt=!0};E("meters").oninput=()=>{Qt=!0};function nd(n){fh=n;for(let t of E("trial").children)t.classList.toggle("active",t.dataset.wheel===n),t.setAttribute("aria-pressed",String(t.dataset.wheel===n));Qt=!0}for(let n of E("trial").children)n.onclick=()=>nd(n.dataset.wheel);function F_(n,t){let e=fh==="actual"?Ft:Number(fh),i=Number(E("meters").value),s=jh(ft,Ee,e,i,As);E("traceLabels").hidden=!e;let r=ve(s.pose),o=s.hit?"#ff736c":"#9fe9ff";n.save(),n.translate(r.x,r.z),n.rotate(-r.t),n.fillStyle=o+"40",n.fillRect(-.9,-2.2,1.8,4.4),n.strokeStyle=o,n.lineWidth=Math.max(.06,3/t),n.strokeRect(-.9,-2.2,1.8,4.4),n.fillStyle=o,n.fillRect(-.55,-2.15,1.1,.22),n.restore();let a=E("forecast");return a.style.color=o,a.textContent=(Ee===1?"\u5012\u8F66":"\u524D\u8FDB")+" "+i.toFixed(1)+" \u7C73 \xB7 "+(s.hit?"\u7EA6 "+s.len.toFixed(2)+" \u7C73"+s.hit:"\u9884\u8BA1\u8F6C\u8FC7 "+Math.round(Wt(s.pose.t-ft.t)*180/Oe)+"\xB0"),s}function O_(){if(E("map").hidden)return;let n=Gt||ft,t=E("mapbox").classList.contains("large"),e=t&&Mr&&!vt&&!ie;E("pathPreview").hidden=E("extent").hidden=!e,E("extent").textContent=$r?"\u770B\u8FD1\u5904":"\u770B\u5168\u573A";let i=E("map"),s=i.getContext("2d"),r=i.width=i.clientWidth*2,o=i.height=i.clientHeight*2,a=e&&!$r,c=!a&&(t||[13,16].includes(se)),l=a?ft.x:c?0:(ft.x+n.x)/2,h=a?ft.z:c?4:re&&!xe?5.2:(ft.z+n.z)/2,u=a?Math.min(r,o)/20:c?Math.min(r/30,o/26):Math.min(r/Math.max(16,Wt(ft.x-n.x)+9),o/Math.max(re&&!xe?Math.max(19,2*Wt(ft.z-h)+7):13,Wt(ft.z-n.z)+8));ah={X:l,Z:h,scale:u,w:r,h:o},s.translate(r/2,o/2),s.scale(u,u),s.translate(-l,-h),s.lineWidth=.08,s.strokeStyle="#b6974d",s.strokeRect(-14,-8,28,24);for(let x of De)x.kind!=="ego"&&!x.unmarked&&Pn(s,x,u);if(vt){let x=vt.segments[vt.frame.index];Za(s,x.pose,x,u)}if(Pn(s,ve(ft),u),hn&&(vt||Ve)&&!fn&&Wa(s,hn,ft,u),!Mr||vt)return;let d=Ae(ve(ft),0,-1.6);for(let x of[-1,1])s.save(),s.translate(d.x+x*.87*Cs(ft.t),d.z-x*.87*Si(ft.t)),s.rotate(-ft.t+Ft/1.5*Math.atan(2.7/4)),s.fillStyle="#ffdb60",s.fillRect(-.12,-.36,.24,.72),s.restore();let f=e?F_(s,u):{wheel:Ft,len:6.3,dir:Ee};Za(s,ft,f,u),s.beginPath();for(let x=0;x<=60;x++){let _=ae(ft,f.len*x/60*Ee,f.wheel);s.lineTo(_.x,_.z)}s.strokeStyle="#ffdc66",s.setLineDash([.33,.2]),s.lineWidth=.13,s.stroke()}function id(n,t,e){if(!ie){if(bn&&sn(),e&&Mh(e),["fullL","center","fullR","l","r"].includes(t)){uh=0;let i=t==="l"?-1:1,s={fullL:[13,16].includes(se)?we.path[1].wheel:-1.5,center:0,fullR:1.5}[t];if(s===void 0&&(s=Math.max(-1.5,Math.min(1.5,(Nn??Ft)+i*.25))),Re)return;$i=null,Nn=s}t==="go"&&(Rs=!1),t==="go"&&![...bi.values()].includes("go")&&(Ds.push([{...ft},Ft,Ee,Ne.length]),eo("\u8D77\u6B65")),bi.set(n,t),E(t).classList.add("held"),Qt=!0}}function sd(n){Qt=!0;let t=bi.get(n);bi.delete(n),t==="go"&&![...bi.values()].includes("go")&&eo("\u505C\u8F66"),t&&E(t).classList.remove("held")}for(let n of["l","r","center","fullL","fullR","go"]){let t=E(n);t.onpointerdown=e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),id(e.pointerId,n)},t.onlostpointercapture=e=>sd(e.pointerId)}var Zr=E("grip");Zr.onpointerdown=n=>{if(ie||Re||n.button!==0)return;n.preventDefault(),bn&&sn(),Zr.setPointerCapture(n.pointerId);let t=Zr.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=n.clientX-e,r=n.clientY-i;$i=null,Nn=null,Qt=!0,Re={id:n.pointerId,cx:e,cy:i,size:t.width,x:s,y:r,slide:Math.hypot(s,r)<t.width*.215}};function Xf(n){let t=n.clientX-Re.cx,e=n.clientY-Re.cy,i=0;Re.slide?i=2*(t-Re.x)/Re.size:Math.min(Math.hypot(t,e),Math.hypot(Re.x,Re.y))>Re.size*.11&&(i=Math.atan2(Re.x*e-Re.y*t,Re.x*t+Re.y*e)/(2*Oe)),Re.x=t,Re.y=e,bh(Ft+i)}Zr.onpointermove=n=>{if(Re?.id!==n.pointerId)return;let t=n.getCoalescedEvents?.();if(t?.length)for(let e of t)Xf(e);else Xf(n)};Zr.onlostpointercapture=n=>{Re?.id===n.pointerId&&(Re=null,Qt=!0,bh(Wt(Ft)<.005?0:Ft))};E("map").onclick=n=>{if(vt||ie||_e||!ah)return;let{X:t,Z:e,w:i,h:s,scale:r}=ah,o=E("map").getBoundingClientRect(),a=t+((n.clientX-o.left)/o.width-.5)*i/r,c=e+((n.clientY-o.top)/o.height-.5)*s/r;if(xe){if(we)return;let l=De.find(u=>{let d=Xe({x:a,z:c},u);return u.kind==="bay"&&Wt(d.x)<u.w/2&&Wt(d.z)<u.h/2});if(!l)return;let h=Ae(l,l.side||0,l.shift||0);if(ts.some(u=>Ii(u,{...h,w:1.8,h:4.4,t:l.t})))return;for(let u of De)u.kind==="bay"&&(u.target=u===l);for(let u of xe)u.kind==="bay"&&(u.target=u.x===l.x&&u.z===l.z);Fa.reset(),Gt=Fs(De),nn=null,un=null,Yf(De,Kn,ne),sn(),Ps="",Qt=!0;return}if(re&&Wt(a-3.25*ne)<1.6&&c>=2&&c<=9)ch(3.25*ne,Math.max(4.55,Math.min(6.45,c)));else if(!re&&c>=2&&c<=7.1){let l=gr.find(h=>Wt(h-a)<=1.55);l!==void 0&&ch(l,4.55)}};E("reverse").onclick=()=>{We(),Mh(1),Qt=!0};E("forward").onclick=()=>{We(),Mh(-1),Qt=!0};E("side").onclick=()=>{ne=-ne,Sn()};function Da(n){Ki=n,Ve=n==="full",un=null,nn=null,Qt=!0,sn(),E("guide").firstChild.textContent=Ki==="risk"?"\u98CE\u9669\u63D0\u9192 ":Ki==="none"?"\u72EC\u7ACB\u7EC3\u4E60 ":"\u5B9E\u65F6\u63D0\u793A ",E("level").value=Ki,E("guide").classList.toggle("on",Ve)}E("guide").onclick=()=>Da(Ve?"none":"full");E("reset").onclick=Sn;E("zoom").onclick=()=>{vt||(We(),_e=0),E("mapbox").classList.toggle("large"),$r=!1,nd("actual")};E("help").onclick=()=>{We(),document.querySelector("dialog").showModal()};E("ok").onclick=()=>document.querySelector("dialog").close();onkeydown=n=>{if(!E("home").hidden||vt||document.querySelector("dialog[open]"))return;if(E("mapbox").classList.contains("large")){n.key==="Escape"&&E("zoom").click();return}let t=n.code,e={ArrowLeft:"l",ArrowRight:"r",KeyA:"l",KeyD:"r",Space:"center",ArrowDown:"go",ArrowUp:"go"}[t];e&&(n.preventDefault(),n.repeat||id(t,e,t==="ArrowDown"?1:t==="ArrowUp"?-1:0))};onkeyup=n=>sd(n.code);onblur=We;onresize=()=>Qt=!0;var qf=0;function dh(n){let t=Math.min(.08,(n-qf)/1e3);if(qf=n,!E("home").hidden||!ft){requestAnimationFrame(dh);return}if(vt)vt.playing&&!E("chat").open&&Sr(vt.time+t*vt.rate);else if(!document.querySelector("dialog[open]")){D_(t);let e=Ne.at(-1);(_e||Ft!==e.turn||Ee!==e.gear||ie!==e.stopped||ft.x!==e.pose.x||ft.z!==e.pose.z)&&(Is+=t,(Is-e.time>=.08||!_e)&&Ne.push(io()))}if(Qt){let e=[ft.x,ft.z,ft.t,re,ne,Ft,yr,ji,Kr,innerWidth,innerHeight].join();e!==Ps&&(I_(ft,Ft,yr,Mr,Jf,$f,ji,Kr),Ps=e),O_(),N_(),Qt=!1}requestAnimationFrame(dh)}function Sh(n){document.body.classList.toggle("immersive",n),E("exitScreen").hidden=!n,es()}E("fullscreen").onclick=()=>{Sh(!0),document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().catch(()=>{})};function wh(){Sh(!1),document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{})}E("exitScreen").onclick=wh;document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Sh(!1)});document.addEventListener("keydown",n=>{n.key==="Escape"&&!E("exitScreen").hidden&&!document.querySelector("dialog[open]")&&wh()});var ji=0,oi=null,Kr=!1,xr=E("world"),ph=E("lookFront");function Th(n){ji=Math.max(-Oe,Math.min(Oe,n));let t=Math.round(Wt(ji)*180/Oe);document.body.classList.toggle("looking",t>0),ph.hidden=!t,ph.textContent=(ji>0?"\u5DE6":"\u53F3")+t+"\xB0 \xB7 \u56DE\u6B63\u89C6\u7EBF",Qt=!0}function Ua(){oi=null,Th(0)}ph.onclick=Ua;var mh=E("viewMode");function rd(n){Kr=n,document.body.classList.toggle("outside",n),mh.setAttribute("aria-pressed",String(n)),mh.textContent=n?"\u56DE\u9A7E\u9A76\u4F4D":"\u8F66\u5916\u89C6\u89D2",xr.setAttribute("aria-label",n?"\u8F66\u5916\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u7ED5\u8F66\u89C2\u5BDF":"\u9A7E\u9A76\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u8F6C\u5934"),Ua()}mh.onclick=()=>rd(!Kr);xr.onpointerdown=n=>{Ls||oi||n.button!==0||(xr.setPointerCapture(n.pointerId),oi={id:n.pointerId,x:n.clientX,yaw:ji,span:Math.min(400,xr.clientWidth*.42)})};xr.onpointermove=n=>{if(n.pointerId!==oi?.id)return;let t=n.clientX-oi.x;(Wt(t)>4||ji!==oi.yaw)&&Th(oi.yaw+t*Oe/oi.span)};xr.onlostpointercapture=n=>{n.pointerId===oi?.id&&(oi=null,Wt(ji)<Oe/36&&Th(0))};function Na(n){yr=n,E("rear").hidden=!n,E("camera").setAttribute("aria-expanded",String(n));let t=fn?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u5F00\u5012\u8F66\u5F71\u50CF":"\u5012\u8F66\u5F71\u50CF";E("camera").setAttribute("aria-label",n?"\u5173\u95ED\u5012\u8F66\u5F71\u50CF":t),E("cameraLabel").textContent=n?"\xD7":t,es()}E("camera").onclick=()=>{fn&&oo(!1),Na(!yr)};E("undo").onclick=()=>{!vt&&Ds.length&&ed()};var so=E("settings"),Bn="",bn=!1,gh=-1/0,Ia=0,$n=null,xh,Aa="",sh=0,_h=!1;function B_(){let t={\u5F53\u524D:[E("driveTitle").textContent,vt?"\u793A\u8303\u6682\u505C":"\u7EC3\u4E60\u6682\u505C",Ee===1?"R \u5012\u6321":"D \u524D\u8FDB",on(Ft)].join(" \xB7 "),\u672C\u5730\u63D0\u793A:E("action").textContent,\u89C2\u5BDF\u8981\u70B9:E("hint").textContent,\u89C6\u89D2:Ls?"\u4FEF\u89C6":Kr?"\u8F66\u5916":"\u9A7E\u9A76\u4F4D",\u5012\u8F66\u5F71\u50CF:yr};if(fn)return{...t,\u76F2\u7EC3:!0};if(t.\u76F4\u89D2\u5F2F\u793A\u8303=Pr(hn,ft),t.\u5F53\u524D\u5EFA\u8BAE\u8DEF\u7EBF=fo(De,ft,(vt?vt.frame.remaining:Gt?La(ft,650):[])?.slice(0,3)),Gt){let e=Ke(ft,Gt);t.\u76F8\u5BF9\u76EE\u6807={\u5411\u53F3\u504F\u5398\u7C73:Math.round(e.x*100),\u5411\u540E\u504F\u5398\u7C73:Math.round(e.z*100),\u8F66\u5934\u5411\u5DE6\u504F\u5EA6:Math.round(e.t*180/Oe)}}return t.\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73=Oi(ft,ts).slice(0,4).map(e=>[e.direction,$e[e.kind],Math.round(e.gap*100)]),vt||(t.\u6700\u8FD1\u64CD\u4F5C=Ne.filter(e=>e.kind).slice(-6).map(e=>({\u79D2:+e.time.toFixed(1),\u52A8\u4F5C:e.kind,\u6321\u4F4D:(e.kind==="\u6362\u6321"?e.to:e.gear)===1?"\u5012":"\u524D",\u65B9\u5411\u76D8:on(e.kind==="\u8F6C\u5411"?e.to:e.turn)}))),t}var Fa=Xh({getKey:()=>Bn,settings:()=>E("ai").click(),snapshot:B_,pause:()=>{We(),_e=0,sn(),Qt=!0}});function sn(){clearTimeout(xh),$n?.abort(),$n=null,Aa="",_h=!1,E("comment").textContent=""}function Ta(){return bn&&Ve&&Gt&&!vt&&!ie&&!_e&&!Re&&Nn===null&&!bi.size&&E("home").hidden&&!document.hidden&&!document.querySelector("dialog[open]")&&!E("mapbox").classList.contains("large")}document.addEventListener("visibilitychange",()=>{document.hidden&&sn(),Qt=!0});document.addEventListener("close",()=>{Qt=!0},!0);function br(){E("ai").classList.toggle("on",bn),E("ai").textContent=bn?Ve&&Gt&&!vt?$n?"\u8BB2\u89E3\u4E2D":"AI \u5F00":"AI \u6682\u505C":"AI \u8BB2\u89E3",E("notice").textContent=(bn?"\u5DF2\u5F00\u542F \xB7 \u672C\u8F6E "+Ia+"/20":"\u5DF2\u5173\u95ED")+" \xB7 "+(Bn?"\u5BC6\u94A5\u5DF2\u914D\u7F6E":"\u672A\u914D\u7F6E\u5BC6\u94A5"),E("clearKey").disabled=!Bn,E("disable").hidden=!bn,E("enable").hidden=bn,E("saveKey").textContent=Bn?"\u66F4\u6362\u5BC6\u94A5":"\u4FDD\u5B58\u5BC6\u94A5"}function Oa(){Fa.stop(),Ye?.abort(),bn=!1,sn(),br(),Qt=!0}E("ai").onclick=()=>{We(),br(),so.showModal()};so.onclose=()=>{E("keyInput").value="",Qt=!0};E("cancel").onclick=()=>so.close();E("disable").onclick=()=>{Oa(),so.close()};E("clearKey").onclick=()=>{Bn="",E("keyInput").value="",Oa()};function od(){let n=E("keyInput").value.trim();return/^[!-~]+$/.test(n)?(Bn=n,E("keyInput").value="",Oa(),!0):(E("notice").textContent="\u8BF7\u8F93\u5165\u6709\u6548\u7684 API \u5BC6\u94A5",!1)}E("saveKey").onclick=od;E("enable").onclick=()=>{(!Bn||E("keyInput").value)&&!od()||(!Ve&&!fn&&Da("full"),bn=!0,Ia=0,gh=-1/0,sn(),br(),so.close(),Qt=!0)};function z_(n,t){if(!bn)return;if(!Ta()){Aa&&sn();return}let e=[Ee,Ft,ft.x,ft.z,ft.t,n,t].join("|"),i=performance.now();if(Aa!==e&&(sn(),Aa=e,sh=Math.max(i+700,gh+6e3)),_h||$n)return;if(Ia>=20){E("comment").textContent="\u672C\u8F6E AI \u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A",bn=!1,br();return}if(i<sh){clearTimeout(xh),xh=setTimeout(()=>{Qt=!0},Math.ceil(sh-i));return}let s=Oi(ft,ts).slice(0,3).map(c=>[c.direction,$e[c.kind],Math.round(c.gap*100)]),r={\u76F4\u89D2\u5F2F\u793A\u8303:Pr(hn,ft),scene:E("driveTitle").textContent,gear:Ee>0?"\u5012":"\u524D",turn:Ft,pose:ft,goal:Gt,msg:n,tip:t,\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73:s};gh=i,Ia++,_h=!0;let o=$n=new AbortController;br();let a=setTimeout(()=>{$n===o&&($n=null,o.abort(),Qt=!0,Ta()&&(E("comment").textContent="\u8BB2\u89E3\u8D85\u65F6\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"))},5e3);fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",Authorization:"Bearer "+Bn},signal:o.signal,body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:100,messages:[{role:"system",content:"\u4F60\u50CF\u5750\u5728\u526F\u9A7E\u7684\u8001\u53F8\u673A\u4E00\u6837\u8BF4\u5927\u767D\u8BDD\u3002\u8BF4\u770B\u54EA\u4FA7\u8F66\u89D2\u3001\u4EC0\u4E48\u65F6\u5019\u505C\u3002\u7528\u4E00\u53E5\u4E0D\u8D85\u8FC728\u4E2A\u6C49\u5B57\u7684\u53E3\u8BED\u89E3\u91CA\u5F53\u524D\u63D0\u793A\u7684\u539F\u56E0\u6216\u770B\u955C\u8981\u70B9\u3002\u4EE5msg\u548Ctip\u4E3A\u51C6\uFF0C\u4E0D\u7ED9\u65B0\u6307\u4EE4\uFF0C\u5F15\u7528\u5708\u6570\u65F6\u6CBF\u7528\u539F\u6709\u963F\u62C9\u4F2F\u6570\u5B57\u548C\u5DE6\u53F3\u65B9\u5411\uFF0C\u53EA\u6839\u636E\u7ED9\u5B9A\u6570\u636E\u89E3\u91CA\u89C2\u5BDF\u91CD\u70B9\uFF0C\u4E0D\u590D\u8FF0\u63D0\u793A\u3002\u53EA\u8F93\u51FA\u89E3\u91CA\u3002"},{role:"user",content:JSON.stringify(r)}]})}).then(async c=>{if(!c.ok)throw Error(String(c.status));let l=(await c.json()).choices[0].message.content.trim();if(!l)throw Error();$n===o&&Ta()&&!o.signal.aborted&&performance.now()-i<5e3&&(E("comment").textContent="AI \xB7 "+l.slice(0,45))}).catch(c=>{if($n!==o||!Ta())return;let l={401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u66F4\u6362",402:"AI \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u5F00\u542F"}[c.message];l?(Oa(),E("comment").textContent=l):E("comment").textContent="\u672C\u6B21\u8BB2\u89E3\u4E0D\u53EF\u7528\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"}).finally(()=>{clearTimeout(a),$n===o&&($n=null,Qt=!0)})}var k_=fu(n=>{we=se=null,te=null,xe=n,Sn()});E("edit").onclick=()=>{We(),_e=0,Qt=!0,k_(De.map(n=>n.kind==="ego"?ve(ft):n))};var Qi=E("report"),me=E("timeline"),zt,Ye,Jr=!1,ad="parking.replays.1",rh=0,Ba=[];function ld(){try{return JSON.parse(localStorage.getItem(ad)||"[]")}catch{return[]}}function Eh(){let n=ld(),t=n.findIndex(e=>e.id===zt.id);for(t===-1?n.unshift(zt):n[t]=zt,n.splice(8);n.length;)try{localStorage.setItem(ad,JSON.stringify(n));return}catch{if(n.at(-1).id===zt.id)break;n.pop()}E("detail").textContent+=" \u5B58\u50A8\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u672C\u6B21\u4EC5\u5728\u9875\u9762\u5185\u53EF\u56DE\u770B\u3002"}function V_(){let n=ld();if(!n.length){E("homeNotice").textContent="\u8FD8\u6CA1\u6709\u7EC3\u4E60\u8BB0\u5F55\u3002\u9A7E\u9A76\u540E\u70B9\u300C\u7ED3\u675F\u590D\u76D8\u300D\uFF0C\u5C31\u53EF\u4EE5\u5728\u8FD9\u91CC\u56DE\u770B\u3002";return}let t=E("savedRuns");t.replaceChildren(...n.map((e,i)=>new Option(new Date(e.id).toLocaleString("zh-CN")+" \xB7 "+e.name+(e.score===null?"":" \xB7 "+e.score+" \u5206"),i))),t.onchange=()=>{jn(),Ye?.abort(),Ye=null,vh(n[+t.value],!0)},vh(n[0],!0)}function vh(n,t=!1){sn(),E("resultDetails").open=E("measureDetails").open=!1,Jn=null,qe=Ir(n.items,n.lessonId,n.name),E("pointsGuide").hidden=!qe,qe&&(E("setupPoint").textContent="\u8D77\u6B65 \xB7 "+qe.setup,E("turnPoint").textContent="\u2460 "+qe.look+"\uFF0C"+qe.action,E("outPoint").textContent="\u2461 "+qe.until),Ba=Ka(n),zt=n,Jr=t,E("savedRuns").hidden=!t,E("grade").textContent=(zt.score===null?"":zt.score+" \u5206 \xB7 ")+zt.result,E("summary").textContent=zt.summary,E("detail").textContent=zt.name+" \xB7 "+zt.detail,E("counts").textContent=zt.events.length+" \u6B21\u64CD\u4F5C \xB7 "+zt.distance+" \u7C73\u3000"+Object.entries(zt.counts).map(([e,i])=>e+i).join(" "),E("events").replaceChildren(),zt.events.forEach((e,i)=>{let s=document.createElement("button");s.textContent=i+1+"\u3000"+e.actual+"\u3000"+e.time.toFixed(1)+"s",s.onclick=()=>{jn(),me.value=e.index,ai()},E("events").append(s)}),E("branch").hidden=E("retry").hidden=t,E("nextLesson").hidden=t||!zt.passed||Fi.every(e=>zs().has(e)),E("reviewHome").hidden=t,E("resume").textContent=t?"\u8FD4\u56DE\u9996\u9875":"\u7EE7\u7EED\u9A7E\u9A76",_r=!1,E("stepStatus").textContent="",E("judge").hidden=zt.score===null||!zt.events.length,E("judgeStatus").textContent="",cd(zt.ai||""),me.max=String(zt.frames.length-1),me.value=me.max,Qi.open||Qi.showModal(),Qi.scrollTop=0,ai(),jr(),E("keyStep")&&E("keyStep").click()}var Fn=null;function cd(n){let t=typeof n=="string",e=t?lu(n,zt.events.length):n.points,i=t?n.match(/评分\s*(\d+)\s*\/100/)?.[1]:n.score;E("judgement").textContent=t?n:"AI \u8BC4\u5206 "+i+`/100
`+e.map(s=>"\u7B2C "+s.start+"\u2013"+s.end+" \u6B65 \xB7 "+s.issue+`
`+s.fix).join(`
`)+`
\u4E0B\u6B21\u7EC3\u4E60 \xB7 `+n.next,E("fullSummary").open=!1,E("fullSummary").hidden=!n,E("aiResult").textContent=t?"":n.next,E("aiScore").textContent=i!=null?"AI "+i+"/100":"AI \u590D\u76D8",E("aiMap").hidden=!n,E("clipTabs").replaceChildren(),Fn=null;for(let[s,r]of e.entries()){let o=document.createElement("button");s||(o.id="keyStep"),o.textContent=(s?"":"\u91CD\u70B9 \xB7 ")+"\u7B2C "+r.start+(r.end===r.start?"":"\u2013"+r.end)+" \u6B65",o.onclick=()=>H_(r,o),E("clipTabs").append(o)}E("clipInfo").hidden=!e.length,!e.length&&t&&(E("aiResult").textContent=n.slice(0,72))}function H_(n,t){jn();let e=zt.events[n.start-1].index,i=(zt.events[n.end]?.index??zt.frames.length)-1;Fn={...n,first:e,last:i};for(let s of E("clipTabs").children)s.setAttribute("aria-pressed",String(s===t));if(E("issue").textContent=n.issue,E("correction").replaceChildren(),n.look&&n.action&&n.until)for(let[s,r]of[["\u770B\u54EA\u91CC",n.look],["\u600E\u4E48\u505A",n.action],["\u4E0B\u4E00\u6B65",n.until]]){let o=document.createElement("div"),a=document.createElement("b");a.textContent=s,o.append(a,r),E("correction").append(o)}else E("correction").textContent=n.fix;E("retryClip").textContent="\u4ECE\u7B2C "+n.start+" \u6B65\u91CD\u7EC3",me.value=e,ai(),E("aiMap").scrollIntoView({block:"start"})}E("retryClip").onclick=()=>gd(Fn.first);E("playClip").onclick=()=>{if(to)return jn();me.value=Fn.first,ai(),vd(Fn.last)};var hd=12,_r=!1;function jr(){let n=zt.notes?.length||0,t=zt.events.length,e=E("judgeSteps");e.hidden=E("judge").hidden,e.disabled=!_r&&(!!Ye||n===t),e.textContent=_r?"\u6682\u505C\u70B9\u8BC4 "+n+"/"+t:n===t?"\u5DF2\u70B9\u8BC4\u5168\u90E8 "+t+" \u6B65":(n?"\u7EE7\u7EED\u70B9\u8BC4":"AI \u9010\u6B65\u70B9\u8BC4")+" \xB7 "+Math.ceil((t-n)/hd)+" \u6B21\u8BF7\u6C42",E("judge").disabled=!!Ye;for(let s=0;s<n;s++)E("events").children[s].classList.add("annotated");let i=zt.events.findLastIndex(s=>s.index<=+me.value);ud(i)}function ud(n){let t=zt.notes?.[n];E("stepNote").hidden=!t,E("stepNote").textContent=t?"AI \u7B2C "+(n+1)+" \u6B65 \xB7 "+t:""}E("judgeSteps").onclick=async()=>{if(_r){Ye?.abort();return}if(!Bn){E("stepStatus").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u518D\u70B9\u9010\u6B65\u70B9\u8BC4\u3002",E("ai").click();return}let n=zt,t=n.notes??=[];for(_r=!0;t.length<n.events.length;){let e=Ye=new AbortController,i=setTimeout(()=>e.abort("timeout"),6e4),s=t.length,r=Math.min(s+hd,n.events.length);E("stepStatus").textContent="\u6B63\u5728\u70B9\u8BC4\u7B2C "+(s+1)+" \u81F3 "+r+" \u6B65\uFF0C\u70B9\u5DF2\u6807\u8BB0\u7684\u6B65\u9AA4\u53EF\u67E5\u770B\u3002",jr();try{let o=await ja(Bn,n,e.signal,Ba,{from:s,end:r});if(Ye!==e)return;t.push(...o),Eh()}catch(o){if(Ye!==e)return;E("stepStatus").textContent=(e.signal.aborted?e.signal.reason==="timeout"?"\u8BF7\u6C42\u8D85\u65F6":"\u5DF2\u6682\u505C":o.message)+"\uFF0C\u5DF2\u5B8C\u6210 "+t.length+" \u6B65\u3002";break}finally{clearTimeout(i)}}Ye=null,_r=!1,t.length===n.events.length&&(E("stepStatus").textContent="\u5168\u90E8\u70B9\u8BC4\u5B8C\u6210\u3002\u70B9\u51FB\u4EFB\u4E00\u6B65\uFF0C\u67E5\u770B AI \u5EFA\u8BAE\u3002"),jr()};E("judge").onclick=async()=>{if(!Bn){E("judgeStatus").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u8FD4\u56DE\u590D\u76D8\u540E\u518D\u70B9\u8BC4\u3002",E("ai").click();return}let n=Ye=new AbortController,t=zt,e=setTimeout(()=>n.abort(),35e3);jr(),E("judgeStatus").textContent="\u6B63\u5728\u5206\u6790\u64CD\u4F5C\u4E0E\u8F6C\u5411\u65F6\u673A\u2026";try{let i=await ja(Bn,t,n.signal,Ba);if(Ye!==n)return;t.ai=i,E("judgeStatus").textContent="",cd(i),Eh(),E("keyStep")?E("keyStep").click():(ai(),E("aiMap").scrollIntoView({block:"start"}))}catch(i){Ye===n&&(E("judgeStatus").textContent="\u70B9\u8BC4\u672A\u5B8C\u6210\uFF0C"+(n.signal.aborted?"\u8BF7\u6C42\u8D85\u65F6":i.message)+"\u3002\u672C\u5730\u590D\u76D8\u53EF\u7EE7\u7EED\u4F7F\u7528\u3002")}finally{clearTimeout(e),Ye===n&&(Ye=null,jr())}};function fd(n){let t=n>0?zt.events.findIndex(e=>e.index>+me.value):zt.events.findLastIndex(e=>e.index<+me.value);t<0?(jn(),me.value=n>0?me.max:0,ai()):E("events").children[t].click()}E("prevAction").onclick=()=>fd(-1);E("nextAction").onclick=()=>fd(1);for(let[n,t]of[["turnPoint","turn"],["outPoint","out"],["actualPoint",null]])E(n).onclick=()=>{jn(),ai(t)};function ai(n=null){Jn=n;for(let[y,M]of[["turnPoint","turn"],["outPoint","out"],["actualPoint",null]])E(y).setAttribute("aria-pressed",String(n===M));let{frames:t,items:e}=zt,i=Jr?[]:Pa,s=zt.events.findLastIndex(y=>y.index<=+me.value);ud(s);let r=zt.events[s];E("compare").textContent=r?"\u7B2C "+(s+1)+" \u6B65 \xB7 "+r.actual:"\u8D77\u70B9 \xB7 \u70B9\u51FB\u64CD\u4F5C\u53EF\u5B9A\u4F4D\u5230\u52A8\u4F5C\u5F00\u59CB\u524D\u3002",E("measureDetails").hidden=!r,E("measureText").textContent=r?au(Ba[s])+"\u53C2\u8003\u64CD\u4F5C\uFF1A"+r.tip:"",E("branch").hidden=Jr||Fn?.first===+me.value;let o=E("events");if(o.dataset.active!==String(s)||!o.querySelector(".selected")){o.querySelector(".selected")?.classList.remove("selected");let y=o.children[s];y&&(y.classList.add("selected"),o.scrollTop=y.offsetTop-o.clientHeight/2+y.offsetHeight/2),o.dataset.active=s}let a=t[+me.value],c=E("trace"),l=c.getContext("2d"),h=c.width=c.clientWidth*2,u=c.height=c.clientHeight*2,d=!Jn&&Fn&&+me.value>=Fn.first&&+me.value<=Fn.last,f=Jn?qe[Jn]:a.pose,x=ve(f),_=Math.min(h/30,u/26),m=0,p=4;if(qe)_=Math.min(h/16,u/12),m=0,p=Jn?3.9:Math.max(3.9,x.z-3);else if(d){let y=e.find(M=>M.target)||x;m=(y.x+x.x)/2,p=(y.z+x.z)/2,_=Math.min(h/(Wt(y.x-x.x)+9),u/(Wt(y.z-x.z)+9))}l.translate(h/2,u/2),l.scale(_,_),l.translate(-m,-p),l.strokeStyle="#aa8c51",l.lineWidth=.08,l.strokeRect(-14,-8,28,24);for(let y of e)y.kind!=="ego"&&Pn(l,y,_);for(let[y,M]of[[i,"#e68878"],[t,"#86aabc"],[t.slice(0,+me.value+1),"#ffd059"]]){l.beginPath();for(let g of y)l.lineTo(g.pose.x,g.pose.z);l.lineWidth=.14,l.strokeStyle=M,l.stroke()}if(d){l.beginPath();for(let y=Fn.first;y<=Fn.last;y++)l.lineTo(t[y].pose.x,t[y].pose.z);l.strokeStyle="#ff8268",l.lineWidth=.25,l.stroke()}if(!Jn&&r?.step){let y=r.step,M=t[r.index].pose;l.beginPath();for(let g=0;g<=50;g++){let I=ae(M,y.len*y.dir*g/50,y.wheel);l.lineTo(I.x,I.z)}l.setLineDash([.28,.14]),l.strokeStyle="#64f6c9",l.lineWidth=.15,l.stroke(),l.setLineDash([])}if(qe){l.save(),l.setLineDash([.2,.12]),l.strokeStyle="#74f2d2",l.lineWidth=.11,l.beginPath();for(let y=0;y<=60;y++){let M=ae(qe.turn,-2*Oe*y/60,1.5*qe.sign);l.lineTo(M.x,M.z)}l.stroke(),l.restore()}if(Pn(l,x,_),qe&&Wa(l,qe,f,_),d){l.save(),l.translate(x.x,x.z),l.rotate(-x.t),l.strokeStyle="#ff9676",l.lineWidth=.11,l.strokeRect(-1.04,-2.34,2.08,4.68),l.restore(),l.save(),l.resetTransform();let y=h/2+(x.x-m)*_,M=u/2+(x.z-p)*_,g=Math.max(54,Math.min(h-54,y+(y>h/2?-1:1)*3.3*_)),I=Math.max(26,M-2.7*_);l.strokeStyle="#ff987c",l.lineWidth=3,l.beginPath(),l.moveTo(y,M),l.lineTo(g,I),l.stroke(),l.fillStyle="#ff987c",l.beginPath(),l.roundRect(g-48,I-21,96,42,12),l.fill(),l.fillStyle="#181f28",l.font="bold 24px system-ui",l.textAlign="center",l.fillText("\u7B2C"+(s+1)+"\u6B65",g,I+8,88),l.restore()}zt.ghost&&+me.value===t.length-1&&(l.save(),l.translate(zt.ghost.x,zt.ghost.z),l.rotate(-zt.ghost.t),l.fillStyle="#c997ff55",l.fillRect(-.9,-2.2,1.8,4.4),l.strokeStyle="#dcafff",l.lineWidth=.14,l.setLineDash([.3,.14]),l.strokeRect(-.9,-2.2,1.8,4.4),l.restore()),qe&&(E("livePoint").textContent=Jn?"\u793A\u8303\u4F4D\u7F6E \xB7 \u91CD\u7EC3\u4F1A\u56DE\u5230\u4F60\u81EA\u5DF1\u7684\u8BB0\u5F55":Os(qe,a.pose),E("branch").hidden=!!Jn||Jr||Fn?.first===+me.value),E("moment").textContent=Jn?Jn==="turn"?"\u2460 \u793A\u8303\u6253\u65B9\u5411\u70B9":"\u2461 \u793A\u8303\u56DE\u6B63\u70B9":a.time.toFixed(1)+" \u79D2 \xB7 "+(a.gear===1?"\u5012\u6321":"\u524D\u8FDB")+" \xB7 "+on(a.turn)+(a.stopped?" \xB7 "+a.stopped:"")}var fn=!1,Ea,Qr,ro="";function oo(n){if(!(Ls&&n)&&fn!==n){n&&(Ea={level:Ki,guides:Mr,map:!E("map").hidden}),n&&rd(!1),fn=n,document.body.classList.toggle("blind",n),E("blindMode").checked=E("blindHome").checked=n,Na(!1);for(let t of["level","guides","overview"])E(t).disabled=n;ao(n?!1:Ea.map,!1),Mr=E("guides").checked=n?!1:Ea.guides,Da(n?"none":Ea.level),es()}}E("blindMode").onchange=n=>oo(n.target.checked);function dd(){We(),_e=0,Qt=!0;for(let n of["guessX","guessT","guessGap"])E(n).value="";for(let n of["guessX","guessT"])E(n).parentNode.hidden=!Gt;E("measured").textContent=ro="",E("guess").showModal()}function pd(){let n=[];if(Qr=null,Gt){let i=Ke(ft,Gt),s=E("guessX").value,r=E("guessT").value;if(s!==""||r!==""){let o=Ae(Gt,s===""?i.x:+s*.52,i.z);Qr=lt("ego",o.x,o.z,r===""?ft.t:Gt.t-r*.18),n.push("\u590D\u76D8\u672B\u5E27\u7D2B\u8272\u865A\u6846\u793A\u610F\u4F60\u7684\u5224\u65AD\uFF0C\u84DD\u8F66\u4E3A\u5B9E\u9645\u4F4D\u7F6E")}for(let[o,a,c,l,h]of[["guessX","\u4E2D\u5FC3",i.x*100,10," \u5398\u7C73"],["guessT","\u8F66\u5934",-i.t*180/Oe,2,"\xB0"]]){let u=E(o).value,d=Wt(c)<=l?0:Math.sign(c),f=d?"\u504F"+On(c)+" "+Wt(c).toFixed(1)+h:o==="guessX"?"\u5C45\u4E2D":"\u5E73\u884C";n.push(a+f+(u===""?"":Number(u)===d?" \xB7 \u5224\u65AD\u6B63\u786E":" \xB7 \u518D\u5BF9\u7167\u4E24\u4FA7\u955C\u5B50"))}}let t=Oi(ft,ts),e=E("guessGap").value;t.length?(n.push("\u6700\u8FD1\u95F4\u9699\u7EA6 "+Math.round(t[0].gap*100)+" \u5398\u7C73"+(e!==""?"\uFF0C\u4F30\u8BA1\u8BEF\u5DEE "+Math.round(Wt(Number(e)-t[0].gap*100))+" \u5398\u7C73":"")),n.push(t.slice(0,3).map(i=>i.direction+"\u4FA7"+$e[i.kind]+" "+Math.round(i.gap*100)+" \u5398\u7C73").join(" \xB7 "))):n.push("\u573A\u5185\u6CA1\u6709\u53EF\u6D4B\u969C\u788D\u7269"),ro=E("measured").textContent=n.join(`\u3002
`)}E("measure").onclick=dd;E("finish").onclick=()=>{ro="",Qr=null,fn?dd():md()};E("reveal").onclick=pd;E("backDrive").onclick=()=>E("guess").close();E("toReport").onclick=()=>{pd(),E("guess").close(),md()};function md(){We(),_e=0,Qt=!0,Ne.push(io());let n=ve(ft),t=Gt?.box,e=ie||"\u81EA\u7531\u9A7E\u9A76",i="";if(t){let c=pn(n,t),l=Wt(Ke(ft,Gt).t)*180/Oe,h=De.some(d=>d.kind==="bay"&&!d.target&&Math.min(...pn(n,d))>=0);e=ie||(h?"\u505C\u9519\u8F66\u4F4D":Math.min(...c)<0?"\u8F66\u8EAB\u672A\u5B8C\u5168\u5165\u4F4D":l>5?"\u5DF2\u5165\u4F4D\uFF0C\u8C03\u6574\u671D\u5411":"\u505C\u8F66\u6210\u529F");let u=Ke(ft,Gt);se===31&&!Ln(ft,Gt)&&!ie&&Math.min(...c)>=0&&u.x<-.26&&(e="\u5DF2\u5728\u8F66\u4F4D\u5185\uFF0C\u4ECD\u9700\u9760\u53F3"),i="\u8F66\u4F4D\u5DE6\u3001\u53F3\u3001\u524D\u3001\u540E\u4F59\u91CF\uFF08\u5398\u7C73\uFF09 "+c.map(d=>Math.round(d*100)).join(" / ")+"\u3002\u5939\u89D2 "+l.toFixed(1)+"\xB0\u3002"+(Wt(u.x)>.05?"\u8DDD\u671F\u671B\u4F4D\u7F6E\u504F"+On(u.x)+" "+Math.round(Wt(u.x)*100)+" \u5398\u7C73\u3002":"")+(Math.min(...c)<0?"\u8D1F\u6570\u4E3A\u8D8A\u754C\u3002":"")+(Wt(Ft)>.03?"\u6CE8\u610F\u56DE\u6B63\u3002":"")}if(te?.task&&!ie&&(e=Wt(Ft-te.target)<.035?"\u65B9\u5411\u6B63\u786E":"\u518D\u8BD5\u4E00\u6B21",i="\u76EE\u6807\u4E3A"+(te.target?on(te.target):"\u56DE\u6B63")+"\u3002"),!Rs){rh=Date.now();try{let c=JSON.parse(localStorage.getItem("parking.sessions")||"[]");c.unshift({result:e,time:Date.now(),level:Ki,scene:te?te.kind:xe?"\u81EA\u5B9A\u4E49":Ra[+re][Ie]}),localStorage.setItem("parking.sessions",JSON.stringify(c.slice(0,100))),Rs=!0}catch{}}let s=ou(Ne,De,Gt,La,te?.task?te:null),r=se!==null?rs(os[se][1],se,ne):te?"\u4E13\u9879\u7EC3\u4E60":xe?"\u81EA\u7531\u7EC3\u4E60":Ra[+re][Ie];if(i+=" "+s.extra+" "+ro+(Pa.length?" \u7816\u7EA2\u8272\u4E3A\u4E0A\u6B21\u8F68\u8FF9\u3002":""),Gt&&!te?.task&&Math.abs(Ke(ft,Gt).t)<.35&&Math.abs(Ke(ft,Gt).z)<2.6){let c=Ke(ft,Gt);Math.abs(c.t)>.055?i+=" \u5148\u8C03\u76F4\u3002\u8F66\u5934\u504F"+On(-c.t)+"\uFF0C\u505C\u8F66\u89C2\u5BDF\u4E24\u4FA7\uFF0C\u786E\u8BA4\u6709\u7A7A\u95F4\u540E\u5C0F\u5E45\u4FEE\u6B63\u3002":Math.abs(c.x)>.26?i+=" \u8F66\u8EAB\u5DF2\u5E73\u884C\uFF0C\u6574\u4F53\u504F"+On(c.x)+"\u3002\u53EF\u7EC3\u5411"+On(-c.x)+"\u5E73\u79FB\u3002":Math.abs(Ft)>.03&&(i+=" \u8F66\u8EAB\u65B9\u5411\u5DF2\u5BF9\u9F50\uFF0C\u65B9\u5411\u76D8\u8FD8\u9700\u56DE\u6B63\u3002")}if(Gt?.box?.minSides&&!ie&&Math.min(...pn(n,Gt.box))>=0&&(i+=" "+td(ft)+"\u3002",Er(n,Gt.box)||(e=pn(n,Gt.box)[0]<Gt.box.minSides[0]?"\u9A7E\u9A76\u4FA7\u7A7A\u95F4\u4E0D\u8DB3":"\u592A\u9760\u8FD1\u53F3\u5899")),se===23&&Math.abs(Ke(ft,Gt).z)<1){let c=De.find(l=>l.kind==="car"&&l.x<0);i+=" \u9A7E\u9A76\u4FA7\u90BB\u8F66\u6700\u8FD1\u95F4\u9699 "+Math.round(Oi(ft,[c])[0].gap*100)+" \u5398\u7C73\u3002"}let o=se!==null&&Gt&&!ie&&Qf()&&Number(s.distance)>.02;o&&$h(se);let a=zt?.id===rh?{notes:zt.notes,ai:zt.ai}:{};vh({...s,...a,lessonId:se,environment:Kn,side:ne,reference:we?.resume||we?.path,frames:Ne,items:De,name:r,result:e,detail:i,ghost:Qr,id:rh,passed:o}),s.events.length&&Eh()}E("retry").onclick=()=>{Qi.close(),Sn()};E("resume").onclick=()=>Qi.close();E("branch").onclick=()=>gd(+me.value);function gd(n){for(jn(),Jr&&(bd("\u91CD\u7EC3 \xB7 "+zt.name),se=we=te=null,Kn=zt.environment||"lot",ne=zt.side||1,xe=structuredClone(zt.items),re=!!Fs(xe)?.par,zt.reference?.length&&(we={path:zt.reference}),Sn(),Ne=zt.frames,hn=qe,E("driveTitle").textContent="\u91CD\u7EC3 \xB7 "+zt.name),We(),$i=null,Fa.reset(),ro="",Qr=null;n>0&&Ne[n].stopped;)n--;let t=Ne[n];Rs=!1,Pa=Ne,Ne=Ne.slice(0,n+1),t.kind&&(Ne[n]={...t,kind:void 0,to:void 0}),Is=t.time,ft={...t.pose},Ft=t.turn,no(t.gear),_e=0,ie="",Ds=[],un=null,nn=null,sn(),Qi.close(),Qt=!0}function xd(n){Kn="lot",se=we=null,E("lesson").close(),bd("\u70ED\u8EAB\u8BAD\u7EC3");let t=Math.random()<.5?-1:1;if(te={kind:n,start:0},n<2){let e=[.5,1,1.5][Math.floor(Math.random()*3)];xe=So(0).filter(i=>i.kind==="ego"),xe[0].z=0,te.target=t*e,te.task=on(te.target)+"\uFF0C\u8F66\u5C3E\u5411"+On(t),n===1&&(te.start=-t*[.5,1,1.5][Math.floor(Math.random()*3)],Math.random()<.5?(te.target=0,te.task="\u628A\u8F66\u8F6E\u56DE\u6B63"):te.task="\u76EE\u6807\u4E3A"+on(te.target))}else if(n<4)xe=So(n===2?0:3);else{Kf(!1),Ie=2,ne=t,Sn(),xe=structuredClone(De),te={kind:n,start:0};let e=xe.find(i=>i.kind==="ego");e.x=t*(n===4?4.15:5+Math.random()*5)}Sn()}E("learn").onclick=()=>{We();try{let n=JSON.parse(localStorage.getItem("parking.sessions")||"[]");E("stats").textContent="\u672C\u673A\u6700\u8FD1 "+n.length+" \u6B21\u63D0\u4EA4\uFF0C\u505C\u8F66\u6210\u529F "+n.filter(t=>t.result==="\u505C\u8F66\u6210\u529F").length+" \u6B21\uFF0C\u65B9\u5411\u7B54\u5BF9 "+n.filter(t=>t.result==="\u65B9\u5411\u6B63\u786E").length+" \u6B21\u3002"}catch{}E("lesson").showModal()};Array.from(E("drills").children).forEach((n,t)=>n.onclick=()=>xd(t));E("closeLesson").onclick=()=>E("lesson").close();E("assist").onclick=()=>{We(),E("aids").showModal()};E("level").onchange=n=>Da(n.target.value);E("aidsDone").onclick=()=>E("aids").close();function es(){Ps="",Qt=!0}E("guides").onchange=n=>{Mr=n.target.checked,es()};var _d="parking.overview";function ao(n,t=!0){let e=E("mapbox"),i=E("toggleMap");if(e.classList.remove("large"),e.classList.toggle("collapsed",!n),E("map").hidden=!n,E("overview").checked=n,i.textContent=n?"\u9690\u85CF":fn?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u663E\u793A\u4FEF\u89C6\u56FE":"\u663E\u793A\u4FEF\u89C6\u56FE",vt?.frame&&yd(),i.setAttribute("aria-expanded",String(n)),t)try{localStorage.setItem(_d,String(n))}catch{}Qt=!0}E("overview").onchange=n=>ao(n.target.checked);E("toggleMap").onclick=()=>{let n=E("map").hidden;fn&&oo(!1),ao(n)};try{ao(localStorage.getItem(_d)!=="false",!1)}catch{}E("slow").onchange=n=>Zf=n.target.checked;for(let[n,t]of["leftYaw","rightYaw"].entries())E(t).oninput=e=>{$f[n]=Number(e.target.value)*Oe/180,es()};for(let[n,t]of["leftPitch","rightPitch"].entries()){E(t).oninput=i=>{Jf[n]=Number(i.target.value)*Oe/180,es()};let e=document.querySelectorAll(".mirror")[n];e.onclick=()=>{e.classList.toggle("enlarged"),es()}}var to=0,Ca=1;function jn(){clearInterval(to),to=0,E("playTrace").textContent="\u64AD\u653E",E("playClip").textContent="\u25B6 \u53EA\u770B\u8FD9\u6BB5"}Qi.onclose=()=>{jn(),Ye?.abort(),Ye=null,Qt=!0};new ResizeObserver(()=>{Qi.open&&zt&&ai()}).observe(E("trace"));E("playTrace").onclick=()=>{let n=zt.frames;if(to)return jn();+me.value===n.length-1&&(me.value=0),vd(n.length-1)};function vd(n){let t=zt.frames;E("playTrace").textContent="\u6682\u505C",E("playClip").textContent="\u6682\u505C";let e=t[+me.value].time;to=setInterval(()=>{for(e+=.04*Ca;+me.value<n&&t[+me.value+1].time<=e;)me.value=+me.value+1;ai(),+me.value===n&&jn()},40)}E("slower").onclick=()=>{Ca=Ca===1?.5:1,E("slower").textContent=Ca+"\xD7"};me.oninput=()=>{jn(),ai()};function yd(){E("trackKey").textContent=vt.segments[vt.frame.index].wheel&&!E("map").hidden?"\u7EFF \xB7 \u5185\u540E\u8F6E\u3000\u6A59 \xB7 \u5916\u524D\u89D2":""}function Sr(n){vt.time=Math.max(0,Math.min(vt.total,n)),vt.time>=vt.total&&(vt.playing=!1);let t=vt.sample(vt.time);ft=t.pose,no(t.gear),Ft=t.turn,_e=vt.playing?t.speed:0,vt.frame=t,Qt=!0,yd(),E("progress").textContent=t.index+1+" / "+vt.segments.length,E("showTime").textContent=vt.time.toFixed(1)+" s",E("seekShow").value=vt.time,E("pauseShow").textContent=vt.playing?"\u6682\u505C":vt.time>=vt.total?"\u518D\u770B":"\u64AD\u653E"}function G_(){let n=La(ft);n?.length&&(vt=go({...ft},n,se,ne),document.body.classList.add("showing"),E("showBar").hidden=!1,E("showRate").textContent="1\xD7",E("seekShow").max=vt.total,Sr(0),Ps="")}function Ah(n){let t=vt.frame.remaining;vt=null,document.body.classList.remove("showing"),E("showBar").hidden=!0,_e=0,Ps="",Qt=!0,E("mapbox").classList.remove("large"),n?(Is=0,Ds=[],Ne=[io()],Rs=!1,un={...ft},vr=0,nn=t,we&&(we={...we,resume:t})):Sn()}E("pauseShow").onclick=()=>{vt.playing=!vt.playing,Sr(vt.time>=vt.total?0:vt.time)};E("seekShow").oninput=n=>{vt.playing=!1,Sr(+n.target.value)};function Md(n){vt.playing=!1;let t=Math.max(0,Math.min(vt.segments.length-1,vt.frame.index+n));Sr(vt.segments[t].start)}E("prevStep").onclick=()=>Md(-1);E("nextStep").onclick=()=>Md(1);E("showRate").onclick=()=>{vt.rate=vt.rate===1?2:vt.rate===2?.5:1,E("showRate").textContent=vt.rate+"\xD7"};E("take").onclick=()=>Ah(!0);E("own").onclick=()=>Ah(!1);E("demoHome").onclick=()=>E("homeBtn").click();function W_(n,t,e=!1){oo(E("blindHome").checked),ne=t,re=n<5,Ie=re?3:2,te=xe=we=null,Kn=re?"street":"lot",E("scenario").replaceChildren(...Ra[+re].map((i,s)=>new Option(i,s))),se=n,[14,15,20,24,30,34,35,38,47,48].includes(n)&&(Kn="garage"),(n===13||n===16||n===21)&&(Kn={13:"ramp",16:"roof",21:"hill"}[n]),[8,26,31,36,39,41,45,46].includes(n)&&(Kn="street"),n<5&&(Ie=[4,3,1,0,2][n],E("scenario").value=Ie),(n>=5||n===0||n===1)&&(we=ss(n,!1,t),xe=we.items),Sn(),e&&G_()}E("world").addEventListener("webglcontextlost",yh);var bd=su(W_,()=>{E("exitScreen").hidden||wh(),vt&&(vt.playing=!1,Sr(vt.time)),We(),_e=0,sn(),es(),E("mapbox").classList.remove("large"),document.querySelectorAll(".enlarged").forEach(n=>n.classList.remove("enlarged"))},(n,t,e)=>{if(e){Kf(e==="parallel");return}Kn=t,we=se=null,te=null,xe=[lt("ego",0,0)],Sn(),n&&E("edit").click()},V_,()=>{vt&&Ah(!1)});requestAnimationFrame(dh)});X_();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
