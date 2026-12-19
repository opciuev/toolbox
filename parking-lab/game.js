(()=>{var pn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Wf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};async function qf(n,t,e,i){let s=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},stream:!0,max_tokens:550,messages:[{role:"system",content:Xf},...t]})});if(!s.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u66F4\u6362",402:"DeepSeek \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"}[s.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");if(s.headers.get("content-type")?.includes("application/json")){i((await s.json()).choices?.[0]?.message?.content||"");return}let r=s.body.getReader(),o=new TextDecoder,a="",l=!1;try{for(;;){let{value:c,done:h}=await r.read();a+=o.decode(c,{stream:!h});let u=a.split(`
`);a=h?"":u.pop();for(let p of u){if(!p.startsWith("data:"))continue;let f=p.slice(5).trim();if(f==="[DONE]")return;if(!f)continue;let g=JSON.parse(f).choices?.[0];g?.delta?.content&&i(g.delta.content),g?.finish_reason&&(l=!0)}if(h)break}if(!l)throw Error("\u56DE\u7B54\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5")}finally{r.cancel().catch(()=>{})}}function dh({getKey:n,settings:t,pause:e,snapshot:i}){let s=on("chat"),r=on("chatLog"),o=on("question"),a=on("sendQuestion"),l=[],c=null;function h(){let v=!!c;a.textContent=v?"\u505C\u6B62":"\u53D1\u9001",o.readOnly=v,on("chatKey").textContent=n()?"\u5BC6\u94A5\u8BBE\u7F6E":"\u914D\u7F6E\u5BC6\u94A5",on("chatPrivacy").textContent=n()?"\u53D1\u9001\u65F6\u5C06\u95EE\u9898\u3001\u5F53\u524D\u8F66\u51B5\u3001\u8FD1\u671F\u64CD\u4F5C\u548C\u6700\u8FD1 4 \u8F6E\u5BF9\u8BDD\u53D1\u7ED9 DeepSeek\uFF0C\u53EF\u80FD\u6536\u8D39\u3002":"\u5148\u914D\u7F6E DeepSeek \u5BC6\u94A5\u5373\u53EF\u63D0\u95EE\uFF0C\u65E0\u9700\u5F00\u542F\u81EA\u52A8\u8BB2\u89E3\u3002\u5BC6\u94A5\u4EC5\u5728\u672C\u9875\u5185\u5B58\u4E2D\u4FDD\u5B58\u3002"}function u(v,m){let d=document.createElement("p");return d.className=m,d.textContent=v,r.append(d),r.scrollTop=r.scrollHeight,d}function p(v="\u5DF2\u505C\u6B62\u56DE\u7B54"){if(!c)return;let{controller:m,question:d,reply:S}=c;c=null,m.abort(),S.textContent=(S.textContent&&S.dataset.started?S.textContent+`
`:"")+v,o.value=d,h()}function f(){p(),l=[],r.replaceChildren(),o.value=""}function g(){f(),s.open&&s.close()}on("askCoach").onclick=()=>{e(),h(),on("chatScene").textContent=i().\u5F53\u524D,s.showModal(),r.scrollTop=r.scrollHeight},on("chatBack").onclick=()=>s.close(),s.addEventListener("close",()=>p()),on("chatKey").onclick=()=>{p(),t()},on("settings").addEventListener("close",h),on("chatClear").onclick=f;for(let v of on("quickQuestions").children)v.onclick=()=>{c||(o.value=v.textContent,o.focus())};return on("askForm").onsubmit=async v=>{if(v.preventDefault(),c){p();return}let m=o.value.trim();if(!m){o.focus();return}if(!n()){t();return}let d=i(),S={role:"user",content:JSON.stringify({...d,\u95EE\u9898:m})};u(m,"mine"),o.value="";let M=u("\u6559\u7EC3\u6B63\u5728\u56DE\u7B54\u2026","theirs"),x=new AbortController,L=c={controller:x,question:m,reply:M};h();let A="",R=setTimeout(()=>{c===L&&p("\u7B49\u5F85\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5")},3e4);try{if(await qf(n(),[...l,S],x.signal,I=>{c===L&&(A+=I,M.dataset.started="1",M.textContent=A,r.scrollTop=r.scrollHeight)}),c!==L)return;if(!A.trim())throw Error("\u6CA1\u6709\u6536\u5230\u56DE\u7B54\uFF0C\u8BF7\u91CD\u8BD5");l=[...l,S,{role:"assistant",content:A}].slice(-8)}catch(I){c===L&&p(I instanceof TypeError||I instanceof SyntaxError?"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5":I.message)}finally{clearTimeout(R),c===L&&(c=null,h())}},{reset:g,stop:p}}var on,Xf,ph=pn(()=>{on=n=>document.getElementById(n),Xf="\u4F60\u662F\u6CCA\u8F66\u6A21\u62DF\u5668\u91CC\u7684\u4E2D\u6587\u966A\u7EC3\u3002\u7528\u6237\u6D88\u606F\u662F\u63D0\u95EE\u65F6\u7684\u573A\u666F\u5FEB\u7167\u548C\u95EE\u9898\uFF0C\u4EE5\u6700\u65B0\u5FEB\u7167\u4E3A\u51C6\u3002\u5148\u76F4\u63A5\u56DE\u7B54\uFF0C\u518D\u7528\u4E24\u4E09\u53E5\u8BB2\u539F\u56E0\u548C\u89C2\u5BDF\u8981\u70B9\u3002\u53EA\u6309\u672C\u5730\u63D0\u793A\u89E3\u91CA\u5F53\u524D\u64CD\u4F5C\uFF0C\u533A\u5206\u65B9\u5411\u76D8\u5F53\u524D\u4F4D\u7F6E\u548C\u8FD8\u9700\u8F6C\u52A8\u7684\u5708\u6570\uFF0C\u5DE6\u53F3\u8BF4\u6E05\u695A\uFF0C\u5708\u6570\u7528\u6570\u5B57\uFF0C\u6781\u9650\u53EB\u6253\u6B7B\u3002\u4E0D\u8981\u865A\u6784\u770B\u5230\u7684\u753B\u9762\u3001\u8DDD\u79BB\u6216\u672A\u63D0\u4F9B\u7684\u52A8\u4F5C\u3002\u76F2\u7EC3\u53EA\u8BB2\u5224\u65AD\u65B9\u6CD5\uFF0C\u4E0D\u900F\u9732\u5177\u4F53\u7B54\u6848\u3002\u4EC5\u8BA8\u8BBA\u6A21\u62DF\u7EC3\u4E60\uFF0C\u7EAF\u6587\u672C\uFF0C\u9650180\u5B57\u3002"});function Xn(n){return Math.round(Math.abs(n)*1e3)/1e3+" \u5708"}function Ke(n){return kr(n)?ga(n)+"\u6253\u6B7B":n?ga(n)+"\u6253 "+Xn(n):"\u5DF2\u56DE\u6B63"}function Dn(n,t){let e=t-n;if(Math.abs(e)<.001)return"\u4FDD\u6301\u65B9\u5411";let i="\u5411"+ga(e);return t?n*t>0&&Math.abs(t)<Math.abs(n)?i+"\u56DE "+Xn(e):kr(t)?Math.abs(e)>=2?i+"\u6253 "+Xn(e)+"\uFF0C\u6253\u6B7B":Ke(t):i+"\u6253 "+Xn(e):i+"\u56DE "+Xn(e)+"\uFF0C\u56DE\u6B63"}function mh(n){let t=Math.abs(n);return t===0?100:(t>1?t-1:t)*100}function gh(n){let t=Math.abs(n);return t?t<.5?"#67e6ef":t<1?"#64b5ff":t<1.5?"#ffcf52":"#ff856d":"#63ebaf"}var ga,kr,Vr=pn(()=>{ga=n=>n>0?"\u53F3":"\u5DE6";kr=n=>Math.abs(n)===1.5});function Ms(){try{return new Set(JSON.parse(localStorage.getItem("parking.completed.1")||"[]"))}catch{return new Set}}function xh(n){let t=Ms();t.add(n);try{localStorage.setItem("parking.completed.1",JSON.stringify([...t]))}catch{}}var zi,xa,_a,ur,va=pn(()=>{zi=[["\u770B\u61C2\u8F66\u8EAB","\u5148\u8C03\u955C\uFF0C\u518D\u4F30\u8F66\u8DDD\u3002\u505C\u8F66\u540E\u7528\u6D4B\u8DDD\u6838\u5BF9\u81EA\u5DF1\u7684\u5224\u65AD\u3002",[19,26,27]],["\u8C03\u76F4\u4E0E\u5E73\u79FB","\u5148\u770B\u524D\u540E\u662F\u5426\u4E00\u6837\u5BBD\u3002\u8F66\u8EAB\u6B6A\u5C31\u8C03\u89D2\u5EA6\uFF0C\u8F66\u8EAB\u5E73\u884C\u518D\u632A\u4F4D\u7F6E\u3002",[17,32,18,28,29]],["\u8FDB\u51FA\u8F66\u4F4D","\u4ECE\u901A\u9053\u8F6C\u8FDB\u659C\u4F4D\uFF0C\u518D\u7EC3\u5782\u76F4\u5165\u5E93\u548C\u9A76\u51FA\u3002",[6,12,5,7,9]],["\u8DEF\u8FB9\u4FA7\u65B9","\u4ECE\u7A7A\u4F4D\u5230\u5939\u8F66\uFF0C\u7EC3\u5207\u5165\u3001\u53CD\u6253\u548C\u5165\u4F4D\u540E\u7684\u5FAE\u8C03\u3002",[3,2,4,1,31,8,0]],["\u53D7\u9650\u505C\u8F66","\u51CF\u5C11\u5BF9\u6807\u7EBF\u7684\u4F9D\u8D56\uFF0C\u7ED9\u8F66\u95E8\u3001\u8F66\u5934\u548C\u7ACB\u67F1\u7559\u7A7A\u95F4\u3002",[23,25,14,20,30]],["\u7A84\u8DEF\u901A\u884C","\u770B\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\uFF0C\u5B66\u4E60\u4F55\u65F6\u505C\u8F66\u3001\u6362\u5411\u3002",[10,22,15,24,11]],["\u5761\u9053\u4E0E\u73AF\u9053","\u5148\u7EC3\u76F4\u5761\u505C\u8F66\uFF0C\u518D\u7EC3\u5F2F\u9053\u4E2D\u7684\u65B9\u5411\u4FDD\u6301\u548C\u51FA\u53E3\u56DE\u6B63\u3002",[21,13,16]]],xa=[["\u770B\u4E0D\u51C6\u8DDD\u79BB","\u5148\u731C\u4F4D\u7F6E\uFF0C\u518D\u6838\u5BF9\u3002\u8C03\u955C\u4EE5\u540E\uFF0C\u65E7\u7684\u53C2\u7167\u70B9\u53EF\u80FD\u4F1A\u53D8\u3002",[19,26,27,25]],["\u8F66\u8EAB\u6B6A\u4E86","\u770B\u540C\u4E00\u4FA7\u54EA\u4E00\u5934\u66F4\u7A84\u3002\u5148\u5224\u65AD\u8F66\u5934\u671D\u5411\uFF0C\u518D\u9009\u524D\u8FDB\u6216\u5012\u9000\u3002",[17,32,18]],["\u4E00\u8FB9\u5BBD\u4E00\u8FB9\u7A84","\u786E\u8BA4\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u518D\u770B\u5BBD\u7684\u90A3\u8FB9\u6709\u6CA1\u6709\u7A7A\u95F4\u3002",[28,29,31,23]],["\u4FA7\u65B9\u8FDB\u4E0D\u53BB","\u5148\u6392\u67E5\u5207\u5165\u65F6\u673A\uFF0C\u518D\u770B\u5916\u4FA7\u8F66\u5934\u662F\u5426\u6709\u7A7A\u95F4\u3002",[3,2,4,1,0]],["\u6015\u8E6D\u67F1\u5B50","\u8F66\u5934\u7ED5\u8FC7\u4E0D\u4EE3\u8868\u540E\u8F6E\u4E5F\u80FD\u8FC7\u3002\u68C0\u67E5\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002",[14,20,30,10]],["\u51FA\u5E93\u88AB\u6321","\u5148\u770B\u51FA\u53E3\u5269\u591A\u5C11\u7A7A\u95F4\uFF0C\u518D\u51B3\u5B9A\u76F4\u51FA\u3001\u5148\u632A\u8F66\u8FD8\u662F\u505C\u4E0B\u3002",[9,8,15,24,22]],["\u5F2F\u9053\u8F6C\u4E0D\u8FC7\u6765","\u5224\u65AD\u5F2F\u9053\u80FD\u5426\u4E00\u6B21\u901A\u8FC7\uFF0C\u5FC5\u8981\u65F6\u505C\u7A33\u6362\u5411\u3002",[10,11,13,16]]],_a=[["\u5BA4\u5916\u8F66\u573A","\u7528\u90BB\u8F66\u3001\u6807\u7EBF\u548C\u7A7A\u4F4D\u7EC3\u57FA\u672C\u64CD\u4F5C\u3002",[19,27,17,32,18,28,29,6,12,5,7,9,23,25]],["\u9A6C\u8DEF\u8FB9","\u7528\u8DEF\u6CBF\u548C\u524D\u540E\u8F66\u53C2\u7167\u3002\u8FD9\u91CC\u662F\u9759\u6001\u573A\u666F\uFF0C\u6CA1\u6709\u6A21\u62DF\u6765\u8F66\u3002",[26,3,2,4,1,31,8,0]],["\u5730\u4E0B\u8F66\u5E93","\u4ECE\u4E0B\u5761\u3001\u5165\u5E93\u5230\u9A76\u79BB\u67F1\u4F4D\u3002",[13,14,20,30,15,24]],["\u7A84\u5DF7","\u7559\u610F\u88AB\u5360\u7528\u7684\u901A\u884C\u5BBD\u5EA6\u548C\u8F66\u8F86\u8F6C\u5F2F\u7A7A\u95F4\u3002",[10,22,11]],["\u5761\u9053\u4E0E\u697C\u9876","\u533A\u5206\u5761\u9762\u505C\u8F66\u4E0E\u8FDE\u7EED\u5F2F\u9053\u3002",[21,16]]],ur=zi.flatMap(n=>n[2])});function Ce(n){return wt("ego",n.x-1.1*_i(n.t),n.z-1.1*vi(n.t),n.t)}function Hr(n){return{x:n.x+1.1*_i(n.t),z:n.z+1.1*vi(n.t),t:n.t}}function mn(n,t){let e=n.x-t.x,i=n.z-t.z;return{x:e*vi(t.t)-i*_i(t.t),z:e*_i(t.t)+i*vi(t.t)}}function We(n,t,e){return{x:n.x+t*vi(n.t)+e*_i(n.t),z:n.z-t*_i(n.t)+e*vi(n.t)}}function wn(n,t){let e=mn(n,t),i=gi(_i(n.t-t.t)),s=gi(vi(n.t-t.t)),r=(t.w-n.w*s-n.h*i)/2,o=(t.h-n.h*s-n.w*i)/2;return[r+e.x,r-e.x,o+e.z,o-e.z]}function yi(n,t){if(xi(n)&&xi(t))return Math.hypot(n.x-t.x,n.z-t.z)<(n.w+t.w)/2;if(xi(n))return yi(t,n);if(xi(t)){let i=mn(t,n);return Math.hypot(Math.max(0,gi(i.x)-n.w/2),Math.max(0,gi(i.z)-n.h/2))<t.w/2}if(n.kind==="ego"&&t.kind==="stop"){for(let i of[-.76,.76])for(let s of[-1.6,1.1]){let r=We(n,i,s);if(yi(wt("tire",r.x,r.z,n.t,.23,.52),t))return!0}return!1}function e(i,s){let{x:r,z:o}=mn(i,s),a=gi(_i(i.t-s.t)),l=gi(vi(i.t-s.t));return gi(r)*2>=s.w+i.w*l+i.h*a||gi(o)*2>=s.h+i.h*l+i.w*a}return!e(n,t)&&!e(t,n)}function Gr(n,t){if(Math.min(...wn(n,ya))<-1e-5)return"\u78B0\u5230\u573A\u5730\u8FB9\u754C";let e=t.find(i=>yi(n,i));return e?"\u78B0\u5230"+gn[e.kind]:""}function vh(n,t,e,i,s,r,o,a,l){let c=[Ce(n)];for(let[h,u,p]of i)c.push({...wt("car",h,u),color:p});for(let[h,u]of s)c.push(wt("cone",h,u));for(let[h,u,p,f]of r)c.push(wt("wall",h,u,0,p,f));if(t)c.push(wt("curb",e*4.85,4,0,.26,24));else for(let h=-4;h<=4;h++)o.includes(h*3.1)||c.push(wt("bay",h*3.1,4.55));for(let h of t?[l.x]:o)c.push({...wt("bay",h,a[1],0,a[2],a[3]),target:h===l.x,shift:h===l.x?l.z-a[1]:0});return c}function fr(n){let t=n.find(e=>e.kind==="bay"&&e.target);return t?{...We(t,t.side||0,t.shift||0),t:t.t,par:t.h>6,box:t}:null}function qn(n,t,e,i=!1){let{kind:s,x:r,z:o,w:a,h:l,t:c}=t;n.save(),n.translate(r,o),n.rotate(-c);let h=(u,p,f,g,v)=>{n.fillStyle=v,n.fillRect(u-f/2,p-g/2,f,g)};if(n.lineWidth=Math.max(.065,1.3/e),s==="bay")t.target&&h(0,0,a,l,"#246c64"),n.strokeStyle=t.target?"#ffce54":"#9daebf",n.strokeRect(-a/2,-l/2,a,l),t.target&&(n.strokeStyle="#bbfff0",n.setLineDash([.24,.13]),n.strokeRect((t.side||0)-.9,(t.shift||0)-2.2,1.8,4.4),n.setLineDash([]),n.fillStyle="#e4fffa",n.font="bold .64px system-ui",n.textAlign="center",n.fillText("\u25B2",t.side||0,(t.shift||0)-1.15));else if(s==="ego"||s==="car"){n.fillStyle=s==="ego"?"#42afff":"#"+(t.color??15299656).toString(16).padStart(6,"0"),n.beginPath(),n.roundRect(-.9,-2.2,1.8,4.4,.3),n.fill(),h(0,-.94,1.47,.73,"#213548"),h(0,1.18,1.44,.5,"#213548");for(let u of[-1,1])h(.57*u,2,.43,.16,"#ff493b"),h(.57*u,-2,.42,.15,"white");n.fillStyle="#fff",n.textAlign="center",n.font="bold .58px system-ui",n.fillText("\u25B2",0,-.74)}else if(xi(t))n.fillStyle=s==="post"?"#ffb634":"#bdcddd",n.beginPath(),n.arc(0,0,a/2,0,Math.PI*2),n.fill(),n.strokeStyle="#f8c050",n.stroke();else if(s==="bed")h(0,0,a,l,"#bcb7a2"),h(0,0,a*.82,l*.9,"#52945d");else if(s==="stop"){h(0,0,a,l,"#ffbf33");for(let u=-1;u<=1;u++)h(0,u*l*.34,a,l*.15,"#141d24")}else h(0,0,a,l,{cone:"#ff7736",wall:"#acbbca",pillar:"#ffb74b",line:"#ffffff",curb:"#e6bc69"}[s]);i&&(n.strokeStyle="#63eaff",n.lineWidth=2/e,n.strokeRect(-a/2-.12,-l/2-.12,a+.24,l+.24)),n.restore()}function ki(n){let t=e=>e.kind==="bay"?0:e.kind==="line"?1:e.kind==="ego"?3:2;return[...n].sort((e,i)=>t(e)-t(i))}var _i,vi,gi,gn,_h,wt,xi,ya,Ss,Vi=pn(()=>{({sin:_i,cos:vi,abs:gi}=Math),gn={ego:"\u6211\u7684\u8F66",car:"\u65C1\u8F66",bay:"\u8F66\u4F4D",line:"\u6807\u7EBF",wall:"\u5899\u4F53",pillar:"\u7ACB\u67F1",curb:"\u8DEF\u6CBF",cone:"\u9525\u6876",round:"\u5706\u67F1",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"},_h={ego:[1.8,4.4],car:[1.8,4.4],bay:[3.1,5.1],line:[.1,3],wall:[.24,4],pillar:[.65,.65],curb:[.25,6],cone:[.4,.4],round:[.65,.65],post:[.24,.24],stop:[.18,1.85],bed:[1.1,2.6]},wt=(n,t,e,i=0,s=_h[n][0],r=_h[n][1])=>({kind:n,x:t,z:e,t:i,w:s,h:r});xi=n=>n.kind==="round"||n.kind==="post";ya=wt("bay",0,4,0,28,24),Ss=n=>!["ego","line","bay"].includes(n.kind)});function Ue(n,t,e){let i=Math.tan(e/1.5*Math.atan(.675))/2.7,s=n.t+t*i;return{x:n.x+(i?(Math.cos(n.t)-Math.cos(s))/i:t*Math.sin(s)),z:n.z+(i?(Math.sin(s)-Math.sin(n.t))/i:t*Math.cos(s)),t:s}}function je(n,t){let e=n.t-(t.t||0);return{...mn(Ce(n),{...t,t:t.t||0}),t:Math.atan2(Math.sin(e),Math.cos(e))}}function En(n,t){let e=je(n,t);return Math.abs(e.x)<.26&&Math.abs(e.z)<(t.par?.24:.22)&&Math.abs(e.t)<.055&&(!t.box||Math.min(...wn(Ce(n),t.box))>=0)}function yh(n,t){let{x:e,z:i}=mn(n,t),s=i-1.1,r=n.t-t.t,o=Ma(Math.atan2(Math.sin(r),Math.cos(r)));return Math.max(Math.hypot(e,s),o*4)+.95*Ma(e+Math.sin(r)*Math.min(3,Ma(s)*.55))+.45*o}function Mh(n,t,e,i=5200){if(En(n,t))return[];let s=[],r=new Map;function o(l){let c=s.length;for(;c&&s[c-1>>1].rank>l.rank;)s[c]=s[c-1>>1],c=c-1>>1;s[c]=l}function a(){let l=s[0],c=s.pop();if(s.length){let h=0;for(;h*2+1<s.length;){let u=h*2+1;if(s[u+1]?.rank<s[u].rank&&u++,c.rank<=s[u].rank)break;s[h]=s[u],h=u}s[h]=c}return l}o({p:n,cost:0,rank:0});for(let l=0;s.length&&l<i;l++){let c=a();if(En(c.p,t)){let p=[];for(;c.prev;)p[0]?.wheel===c.wheel&&p[0].dir===c.dir?p[0].len+=c.len:p.unshift({wheel:c.wheel,dir:c.dir,len:c.len}),c=c.prev;return p}let h=[Math.round(c.p.x*5),Math.round(c.p.z*5),Math.round(c.p.t*18),c.dir].join();if(r.has(h))continue;r.set(h,!0);let u=yh(c.p,t)<1.8?.26:.52;for(let p of[1,-1])for(let f of[0,1.5,-1.5,.75,-.75]){let g=c.p,v=!1;for(let d=0;d<3;d++)if(g=Ue(g,u*p/3,f),e(g)){v=!0;break}if(v)continue;let m=c.cost+u+(c.dir&&p!==c.dir?2.1:0)+(c.prev&&f!==c.wheel?.36:0);o({p:g,cost:m,rank:m+1.55*yh(g,t),dir:p,wheel:f,len:u,prev:c})}}return null}var Ma,bs=pn(()=>{Vi();Ma=Math.abs});function Sh(n,t,e,i){let s=n,r=0,o=0,a=[];for(let c of[...t,{wheel:0,len:0,dir:t.at(-1).dir}]){let h=Math.abs(c.wheel-r)/1.6,u=c.len/1.1,p=.9+h+u+1;a.push({...c,pose:s,turn:r,start:o,steeringTime:h,travelTime:u,duration:p}),o+=p,s=Ue(s,c.len*c.dir,c.wheel),r=c.wheel}function l(c){let h=Math.max(0,a.findLastIndex(R=>R.start<=c)),u=a[h],p=c-u.start-.9,f=Math.max(0,Math.min(1,p/(u.steeringTime||.01))),g=Math.max(0,Math.min(1,(p-u.steeringTime)/(u.travelTime||.01))),v=g*g*(3-2*g),m=Ue(u.pose,v*u.len*u.dir,u.wheel),d=h===a.length-1,S=g>0&&g<1,M=u.dir>0?"\u5012\u8F66":"\u524D\u8FDB",x=u.wheel?u.dir>0?"\u770B\u8F66\u5C3E\u5207\u5165\uFF0C\u7559\u610F\u53E6\u4E00\u4FA7\u8F66\u5934\u5916\u6446\u3002":"\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u7A7A\u95F4\u3002":"\u89C2\u5BDF\u4E24\u8FB9\u95F4\u8DDD\uFF0C\u6162\u6162\u63A5\u8FD1\u76EE\u6807\u3002";if(e<5){let R=i>0?"\u53F3":"\u5DE6",I=i>0?"\u5DE6":"\u53F3";x=["\u5148\u76F4\u5012\uFF0C\u7559\u51FA\u5207\u5165\u7A7A\u95F4\u3002",R+"\u4FA7\u8F66\u5C3E\u5207\u5165\uFF0C\u540C\u65F6\u770B"+I+"\u524D\u89D2\u522B\u78B0"+(e===0?"\u82B1\u575B\u3002":"\u969C\u788D\u3002"),"\u659C\u7740\u76F4\u9000\uFF0C\u770B\u8F66\u5C3E\u79BB\u8DEF\u6CBF\u8FD8\u6709\u591A\u8FDC\u3002","\u53CD\u6253\u8BA9\u8F66\u5934\u8FDB\u4F4D\uFF0C\u770B"+R+"\u524D\u89D2\u80FD\u5426\u7ED5\u5F00\u524D\u8F66\u3002"][h]||x}if(e===6||e===12){let R=i>0?"\u53F3":"\u5DE6",I=i>0?"\u5DE6":"\u53F3";x=e===6?["\u5148\u6CBF\u901A\u9053\u76F4\u9000\uFF0C\u770B"+R+"\u955C\u91CC\u5E93\u53E3\u548C\u8F66\u5C3E\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002","\u770B"+R+"\u955C\u786E\u8BA4\u8F66\u5C3E\u5207\u5165\uFF0C\u517C\u987E"+I+"\u524D\u89D2\u5916\u6446\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u5012\uFF0C\u7559\u610F\u540E\u65B9\u8DEF\u6CBF\u3002"][h]:["\u5148\u6CBF\u901A\u9053\u76F4\u884C\uFF0C\u89C2\u5BDF"+R+"\u4FA7\u5E93\u53E3\uFF0C\u8FC7\u65E9\u8F6C\u5F2F\u5BB9\u6613\u8E6D\u90BB\u8F66\u3002","\u770B"+R+"\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u7559\u610F"+I+"\u524D\u89D2\u3002","\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\uFF0C\u56DE\u6B63\u76F4\u884C\uFF0C\u7559\u610F\u524D\u65B9\u8DEF\u6CBF\u3002"][h]}(e===28||e===29)&&(x=["\u5148\u5411\u5BBD\u7684\u4E00\u4FA7\u632A\u3002\u89C2\u5BDF\u7A84\u4FA7\u8F66\u5C3E\uFF0C\u907F\u514D\u5916\u6446\u78B0\u8F66\u3002","\u53CD\u6253\uFF0C\u8BA9\u8F66\u5934\u4E0E\u8F66\u5C3E\u91CD\u65B0\u5BF9\u9F50\u3002","\u4E24\u4FA7\u95F4\u8DDD\u63A5\u8FD1\u4E86\uFF0C\u56DE\u6B63\u76F4\u5012\u3002"][h]||x),e===31&&(x=["\u5411\u53F3\u524D\u65B9\u632A\uFF0C\u6CE8\u610F\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u53CD\u6253\u6446\u5E73\uFF0C\u524D\u65B9\u7A7A\u95F4\u53D8\u5C0F\uFF0C\u505C\u7A33\u518D\u6362\u6321\u3002","\u5411\u53F3\u540E\u65B9\u632A\uFF0C\u5DE6\u524D\u89D2\u4F1A\u5411\u5916\u6446\u3002","\u53CD\u6253\u6536\u6B63\uFF0C\u522B\u8BA9\u8F66\u5C3E\u8D34\u8FD1\u540E\u8F66\u3002"][h]||x),(e===13||e===16)&&(x=["\u76F4\u884C\u5230\u5F2F\u9053\u5165\u53E3\u3002","\u4FDD\u6301\u5F2F\u9053\u89D2\u5EA6\uFF0C\u89C2\u5BDF\u5185\u5899\u4E0E\u5916\u4FA7\u8F66\u5934\u3002","\u51FA\u53E3\u5904\u56DE\u6B63\uFF0C\u5BF9\u51C6\u7EC8\u70B9\u6846\u3002"][h]||x),[17,18,32].includes(e)&&(x=h===0?"\u4E24\u7AEF\u8DDD\u79BB\u9010\u6E10\u63A5\u8FD1\uFF0C\u51C6\u5907\u56DE\u6B63\u3002":"\u8F66\u8EAB\u5E73\u884C\u4E86\uFF0C\u4FDD\u6301\u76F4\u7EBF\u3002"),[10,15,20,30].includes(e)&&u.wheel&&(x="\u524D\u8F6E\u7ED5\u8FC7\u540E\uFF0C\u540E\u8F6E\u8FD8\u4F1A\u5411\u5185\u5207\u3002\u770B\u5185\u540E\u8F6E\u4E0E\u5916\u524D\u89D2\uFF0C\u7559\u610F\u4E24\u8FB9\u95F4\u8DDD\u3002"),e===22&&(x="\u5148\u770B\u8FDC\u5904\u901A\u9053\u65B9\u5411\uFF0C\u518D\u68C0\u67E5\u8FD1\u5904\u7A84\u8FB9\u3002\u770B\u4E0D\u6E05\u5148\u505C\u4E0B\u3002"),e===19&&(x="\u770B\u9EC4\u3001\u767D\u4E24\u4E2A\u628A\u624B\u4E0E\u8F66\u4F4D\u7EBF\u7684\u76F8\u5BF9\u4F4D\u7F6E\uFF0C\u8FDC\u5904\u7684\u7EBF\u4F1A\u56E0\u900F\u89C6\u6536\u7A84\u3002"),e===26&&(x="\u524D\u8F66\u540E\u6760\u4F1A\u9010\u6E10\u88AB\u906E\u4F4F\u3002\u505C\u4E0B\u540E\u6838\u5BF9\u95F4\u8DDD\uFF0C\u522B\u628A\u906E\u6321\u4F4D\u7F6E\u5F53\u4F5C\u56FA\u5B9A\u8DDD\u79BB\u3002"),e===27&&(x="\u53F3\u955C\u770B\u7ACB\u67F1\uFF0C\u540E\u65B9\u770B\u5899\u3002\u505C\u8F66\u540E\u7528\u6D4B\u8DDD\u6838\u5BF9\u6700\u8FD1\u969C\u788D\u3002"),(e===30||e===9||e===15)&&(x=["\u5148\u76F4\u884C\uFF0C\u8BA9\u540E\u8F6E\u79BB\u5F00\u8F66\u4F4D\u3002","\u770B\u53F3\u540E\u8F6E\u4E0E\u5185\u4FA7\u95F4\u9699\uFF0C\u7559\u610F\u5DE6\u524D\u89D2\u3002","\u8F66\u8EAB\u987A\u76F4\u540E\u56DE\u6B63\u3002"][h]||x),e===11&&(x=["\u9760\u53F3\u7559\u51FA\u8F6C\u5F2F\u7A7A\u95F4\u3002","\u770B\u524D\u65B9\u5899\u9762\uFF0C\u9884\u7559\u505C\u8F66\u8DDD\u79BB\u3002","\u505C\u7A33\u540E\u6362\u5012\u6321\uFF0C\u89C2\u5BDF\u540E\u65B9\u518D\u53CD\u6253\u3002","\u6362\u56DE\u524D\u8FDB\u6321\uFF0C\u7EE7\u7EED\u8F6C\u8FC7\u6765\u3002","\u8F66\u5934\u6CBF\u901A\u9053\u65B9\u5411\uFF0C\u56DE\u6B63\u76F4\u884C\u3002"][h]||x),d&&(x="\u770B\u5DE6\u53F3\u95F4\u8DDD\u548C\u8F66\u8EAB\u65B9\u5411\uFF0C\u505C\u7A33\uFF0C\u65B9\u5411\u76D8\u56DE\u6B63\u3002");let L=u.wheel-u.turn,A=Dn(u.turn,u.wheel);return{index:h,pose:m,turn:u.turn+f*L,gear:u.dir,speed:S?6*g*(1-g)*1.1:0,title:p<u.steeringTime?A:d?"\u505C\u8F66\u56DE\u6B63":g>=1?"\u505C\u8F66\u89C2\u5BDF":M+" \xB7 \u5269 "+((1-v)*u.len).toFixed(2)+" \u7C73",tip:x,remaining:a.slice(h).filter(R=>R.len).map((R,I)=>({wheel:R.wheel,dir:R.dir,len:R.len*(I?1:1-v)})).filter(R=>R.len>.01)}}return{segments:a,total:o,sample:l,time:0,playing:!0,rate:1}}function bh(n,t,e,i,s){let r=Math.ceil(i/.04);for(let o=1;o<=r;o++){let a=i*o/r,l=Ue(n,t*a,e),c=s(l);if(c||o===r)return{pose:l,hit:c,len:a,dir:t,wheel:e}}}function Sa(n,t,e,i){if(!e?.wheel)return;let s=Math.sign(e.wheel);n.save(),n.setLineDash([]);for(let[r,o,a]of[[s*.76,0,"#72f3cf"],[-s*.9,-3.3,"#ff9586"]]){n.beginPath();for(let l=0;l<=80;l++){let c=Ue(t,e.len*e.dir*l/80,e.wheel);n.lineTo(c.x+r*Math.cos(c.t)+o*Math.sin(c.t),c.z-r*Math.sin(c.t)+o*Math.cos(c.t))}n.strokeStyle=a,n.lineWidth=Math.max(.08,2.5/i),n.stroke()}n.restore()}var wh=pn(()=>{bs();Vr()});function Hi(n,t=!1,e=1){let i=[],s=(l,c,h,u)=>i.push(wt("wall",l,c,0,h,u)),r,o;if(n===31)r={x:3.25-16*(1-Math.cos(.94/4)),z:6.6,t:0},o=[[1.5,-.94],[-1.5,-.94],[1.5,.94],[-1.5,.94]],i.push(wt("car",3.25,-1.05),wt("car",3.25,11.6),wt("curb",4.85,4,0,.26,24));else if(n===17||n===18||n===32){let l=n===18?-1:1,c=n===32?-1:1;r={x:0,z:4-4*l,t:c*l*.16},o=[[-.75*c,l*.16*2.7/Math.tan(.5*Math.atan(2.7/4))],[0,l*3]],i.push(wt("line",1.55,4,0,.1,17),wt("line",-1.55,4,0,.1,17))}else if(n===19||n===23||n===25||n===27){if(r={x:0,z:-1,t:0},o=[[0,6.1]],n===27)i.push(wt("pillar",1.53,2),wt("wall",0,7,Math.PI/2,.2,8));else if(i.push(wt("car",n===23?-2.65:-3,4),wt("car",n===23?2.6:3,4)),n===19)for(let l of[-1.55,1.55])i.push(wt("line",l,3,0,.1,16))}else if(n===20){let l=Hi(7);return l.items.push(wt("pillar",-1.62,2.3),wt("pillar",1.62,2.3),wt("wall",0,7.5,0,11,.3)),l}else if(n===21||n===26)if(r={x:0,z:10,t:0},o=[[0,-7]],n===26)i.push(wt("car",0,-3.7));else{s(0,-1.5,10,.3);for(let l of[-2.1,2.1])i.push(wt("curb",l,4,0,.2,16))}else if(n===22||n===24)r={x:0,z:11,t:0},o=[[-1.5,-2.4],[1.5,-2.4],[0,-7]],s(-3.8,4,.25,23),n===22?i.push(wt("car",.9,1)):(i.push(wt("car",2.22,.4,an/2)),s(3.2,7,.2,8));else if(n===28||n===29){let l=n===28?1:-1;r={x:-l*.46,z:6,t:0};let c=4*Math.acos(1-.46/8);o=[[l*1.5,-c],[-l*1.5,-c],[0,8*Math.sin(c/4)]],i.push(wt("car",-3.1,4.9),wt("car",3.1,4.9))}else if(n===30){let l=Hi(9);return l.items.push(wt("pillar",1.42,4.85)),l}else if(n===13||n===16){let c=-1.5*Math.atan(.3552631578947369)/Math.atan(.675);r={x:7.6,z:5,t:0},o=[[0,-1],[c,-7.6*an*1.5],[0,-9]];for(let h=-3;h<72;h++){let u=(h+.5)*an/48;for(let p of[5.35,10.25])i.push(wt("wall",p*Math.cos(u),4-p*Math.sin(u),u,.24,p*an/48+.035))}for(let h of[9.35,14.25])s(6.95,h,13.9,.24);s(13.9,11.8,.2,5)}else if(n===14){r={x:0,z:-2,t:0},o=[[0,7.1]];for(let l of[-1,1])i.push(wt("pillar",l*1.55,1.4),wt("car",l*3.2,4));s(0,6.8,13,.3)}else{if(n===15)return Hi(9,!0);if(n===8)r={x:3.25,z:6.6,t:0},o=[[-1.5,-4*Wr],[0,-Yf],[1.5,-4*Wr],[0,-1.75]],i.push(wt("car",3.25,-1.05),wt("car",3.25,11.6),wt("curb",4.85,4,0,.26,24));else if(n===11){r={x:2,z:9,t:0},o=[[0,-3],[-1.5,-5*an/3],[1.5,2*an/3],[-1.5,-5*an/3],[0,-4]];for(let l of[-4.85,4.85])s(l,4,.3,24)}else if(n===10)r={x:-4,z:10,t:0},o=[[0,-4],[1.5,-2*an],[0,-5]],s(-6.6,7,.24,17),s(3,-.65,19,.25),s(-1.5,10,.25,11),s(6.25,4.5,15.75,.25);else if(n===9||n===7){r=n===9?{x:0,z:5.65,t:0}:{x:6,z:.55,t:an/2},o=n===9?[[0,-1.1],[1.5,-2*an],[0,-3]]:[[0,-2],[1.5,-2*an],[0,-1.1]];for(let l of[-3.1,3.1])i.push(wt("car",l,4.8))}else if(n===6||n===12){let l=n===6?1:-1,c=an/3,h=e*(-an/2+l*c);o=[[0,l*2.5],[e*1.5,l*4*c],[0,l*(l===1?3.6:1.5)]],r=Hr(wt("ego",0,4,h));for(let[u,p]of[...o].reverse())r=Ue(r,-p,u);for(let u of[-1,1]){let p=u*3.1/Math.sin(c);i.push(wt("bay",p,4,h),wt("car",p,4,h))}for(let u of[-4.2,7])i.push(wt("curb",0,u,0,26,.22))}else throw new RangeError("Unknown course "+n)}t&&s(0,-2,20,.25),i.push(Ce(r));for(let[l,c]of o)r=Ue(r,c,l);let a=Ce(r);return i.push({...wt("bay",a.x,a.z,a.t),target:!0}),n===31&&(i.at(-1).w=2.8,i.at(-1).h=7),n===23&&(i.at(-1).x=-.25,i.at(-1).side=.25),n===25&&(i.at(-1).unmarked=!0),{items:i,path:o.map(([l,c])=>({wheel:l,len:Math.abs(c),dir:Math.sign(c)}))}}function Eh(n,t,e,i,s){let r=t,o=.22,a;for(let l=0;l<e.length;l++){let c=e[l],h=Math.ceil(c.len/.04);for(let u=0;u<=h;u++){let p=Math.hypot(r.x-n.x,r.z-n.z)+2*Math.abs(r.t-n.t);p<o&&(o=p,a=[{...c,len:c.len*(1-u/h)},...e.slice(l+1)].filter(f=>f.len>.025)),u<h&&(r=Ue(r,c.dir*c.len/h,c.wheel))}}if(!a)return null;r=n;for(let l of a){let c=Math.ceil(l.len/.065);for(let h=0;h<c;h++)if(r=Ue(r,l.dir*l.len/c,l.wheel),s(r))return null}return En(r,i)?a.map(l=>({...l})):null}var an,Wr,Yf,Gi,ba=pn(()=>{Vi();bs();an=Math.PI,Wr=40*an/180,Yf=(3.25-8*(1-Math.cos(Wr)))/Math.sin(Wr),Gi=[["\u4FA7\u65B9\u4F4D","\u5DE6\u4FA7\u82B1\u575B \xB7 \u7A84\u8DEF","\u53F3\u4FA7\u524D\u540E\u5939\u8F66\u3002\u8F66\u5C3E\u5207\u5165\u65F6\u770B\u5DE6\u524D\u89D2\u4E0E\u82B1\u575B\uFF0C\u53CD\u6253\u65F6\u770B\u53F3\u524D\u89D2\u548C\u524D\u8F66\u3002","\u7A84\u8DEF"],["\u4FA7\u65B9\u4F4D","\u524D\u540E\u5939\u8F66","\u5224\u65AD\u5F00\u59CB\u8F6C\u5411\u7684\u4F4D\u7F6E\uFF0C\u7559\u51FA\u8F66\u5934\u6446\u52A8\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5355\u8F66\u53C2\u7167","\u5148\u7EC3\u7ED5\u8FC7\u524D\u8F66\u7684\u8F66\u5C3E\uFF0C\u518D\u89C2\u5BDF\u8F66\u8EAB\u4E0E\u8DEF\u6CBF\u662F\u5426\u5E73\u884C\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u7A7A\u4F4D\u9760\u8FB9","\u89C2\u5BDF\u4E24\u4FA7\u540E\u89C6\u955C\uFF0C\u719F\u6089\u8F6C\u5411\u3001\u56DE\u6B63\u3001\u53CD\u6253\u7684\u987A\u5E8F\u3002","\u57FA\u7840"],["\u4FA7\u65B9\u4F4D","\u4EC5\u6709\u540E\u8F66","\u7559\u610F\u8F66\u5C3E\u4E0E\u540E\u8F66\u7684\u8DDD\u79BB\uFF0C\u522B\u53EA\u987E\u7740\u770B\u8DEF\u6CBF\u3002","\u57FA\u7840"],["\u5165\u5E93","\u5782\u76F4\u5012\u5E93","\u5148\u76F4\u9000\uFF0C\u518D\u8F6C\u5F2F\u3002\u7559\u610F\u4E24\u4FA7\u8F66\u4F4D\u8FB9\u7EBF\u548C\u8F66\u5934\u5916\u6446\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u659C\u5217\u5012\u5E93","\u4ECE\u901A\u9053\u76F4\u9000\uFF0C\u5224\u65AD\u5411\u53F3\u6253\u65B9\u5411\u7684\u65F6\u673A\u3002\u8F66\u8EAB\u4E0E\u659C\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\uFF0C\u5012\u5165\u4E24\u8F66\u4E4B\u95F4\u3002","\u8FDB\u9636"],["\u5165\u5E93","\u8F66\u5934\u9A76\u5165","\u524D\u8FDB\u9A76\u5165\u5782\u76F4\u8F66\u4F4D\uFF0C\u63A7\u5236\u5185\u4FA7\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u8DDD\u79BB\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4FA7\u65B9\u4F4D\u51FA\u5E93","\u5148\u786E\u8BA4\u5468\u56F4\u73AF\u5883\uFF0C\u518D\u89C2\u5BDF\u524D\u8F66\u8F66\u5C3E\uFF0C\u5206\u6BB5\u8F6C\u51FA\u5E76\u56DE\u5230\u8F66\u9053\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u4E24\u8F66\u4E4B\u95F4\u51FA\u5E93","\u5411\u524D\u5F00\u51FA\u8F66\u4F4D\uFF0C\u7B49\u540E\u8F6E\u6709\u8DB3\u591F\u7A7A\u95F4\u518D\u8F6C\u5F2F\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","\u76F4\u89D2\u8F6C\u5F2F \xB7 90\xB0","\u8FC7\u76F4\u89D2\u8DEF\u53E3\u65F6\u770B\u5185\u4FA7\u540E\u8F6E\uFF0C\u4E5F\u8981\u7ED9\u5916\u4FA7\u8F66\u5934\u7559\u51FA\u7A7A\u95F4\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","\u7A84\u8DEF\u6389\u5934 \xB7 180\xB0","\u5728\u5C01\u95ED\u573A\u5730\u7EC3\u4E60\u524D\u8FDB\u3001\u540E\u9000\u3001\u518D\u524D\u8FDB\u3002\u6362\u5411\u524D\u505C\u7A33\uFF0C\u89C2\u5BDF\u8F66\u8EAB\u56DB\u5468\u3002","\u6311\u6218"],["\u5165\u5E93","\u659C\u5217\u6B63\u5165","\u6CBF\u901A\u9053\u524D\u8FDB\uFF0C\u5411\u53F3\u8F6C\u5165\u659C\u4F4D\u3002\u7559\u610F\u53F3\u540E\u8F6E\u4E0E\u90BB\u8F66\u7684\u95F4\u8DDD\uFF0C\u5BF9\u6B63\u540E\u56DE\u6B63\u3002","\u8FDB\u9636"],["\u5730\u4E0B\u8F66\u5E93","\u5546\u573A\u87BA\u65CB\u4E0B\u5761","\u6CBF\u5DE6\u5F2F\u4E0B\u884C 270\xB0\uFF0C\u9760\u8FD1\u51FA\u53E3\u65F6\u56DE\u6B63\uFF0C\u9A76\u5165 B2 \u7EC8\u70B9\u6846\u3002\u6CE8\u610F\u5185\u4FA7\u540E\u8F6E\u548C\u5916\u4FA7\u8F66\u5934\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u5730\u4E0B\u8F66\u5E93","\u53CC\u67F1\u5939\u4F4D","\u5728\u4E24\u6839\u7ACB\u67F1\u4E4B\u95F4\u5012\u5165\uFF0C\u6CE8\u610F\u8F66\u8EAB\u4E24\u4FA7\u548C\u540E\u65B9\u5899\u9762\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u5C3D\u5934\u9760\u5899\u51FA\u5E93","\u9A76\u51FA\u4E24\u8F66\u4E4B\u95F4\u7684\u8F66\u4F4D\uFF0C\u907F\u5F00\u524D\u5899\uFF0C\u53F3\u8F6C\u8FDB\u5165\u901A\u9053\u3002","\u8FDB\u9636"],["\u697C\u9876\u8F66\u573A","\u87BA\u65CB\u4E0A\u5761 \xB7 \u697C\u9876\u505C\u8F66","\u4ECE\u6709\u9876\u5F2F\u9053\u5411\u4E0A\u7ED5\u884C 270\xB0\uFF0C\u9A76\u5165\u9732\u5929\u5C42\u3002\u51FA\u53E3\u56DE\u6B63\u540E\u505C\u5165 RF \u8F66\u4F4D\u3002\u6A21\u62DF\u573A\u666F\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u5DE6 \xB7 \u5012\u8F66\u8C03\u76F4","\u6BD4\u8F83\u53F3\u4FA7\u524D\u540E\u89D2\u5230\u8FB9\u7EBF\u7684\u8DDD\u79BB\u3002\u8F66\u5934\u504F\u5DE6\u65F6\uFF0C\u5012\u8F66\u5411\u5DE6\u4FEE\u6B63\uFF0C\u63A5\u8FD1\u5E73\u884C\u65F6\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8F66\u5934\u504F\u53F3 \xB7 \u524D\u8FDB\u8C03\u76F4","\u8F66\u5934\u504F\u53F3\u65F6\uFF0C\u5728\u6709\u7A7A\u95F4\u7684\u60C5\u51B5\u4E0B\u5411\u5DE6\u524D\u8FDB\u4FEE\u6B63\u3002\u8FB9\u7EBF\u5E73\u884C\u540E\u56DE\u6B63\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u8C03\u955C \xB7 \u95E8\u628A\u624B\u53C2\u7167","\u70B9\u300C\u8F85\u52A9\u300D\u8BD5\u8C03\u5DE6\u53F3\u955C\u3002\u524D\u95E8\u628A\u624B\u4E3A\u9EC4\uFF0C\u540E\u95E8\u628A\u624B\u4E3A\u767D\u3002\u770B\u628A\u624B\u548C\u8FB9\u7EBF\u7684\u76F8\u5BF9\u53D8\u5316\uFF0C\u518D\u7528\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u5730\u4E0B\u8F66\u5E93","\u67F1\u4F4D\u8F66\u5934\u6B63\u5165","\u524D\u8FDB\u7ED5\u8FC7\u67F1\u89D2\u518D\u6446\u6B63\uFF0C\u7559\u610F\u5185\u4FA7\u540E\u8F6E\u3002","\u6311\u6218"],["\u5165\u5E93","\u4E0A\u5761\u505C\u8F66","\u6CBF\u5761\u9762\u9A76\u5165\u8F66\u4F4D\uFF0C\u63A7\u5236\u524D\u6760\u4E0E\u5899\u7684\u8DDD\u79BB\u3002\u53EA\u7EC3\u4F4D\u7F6E\uFF0C\u4E0D\u6A21\u62DF\u624B\u5239\u548C\u6E9C\u8F66\u3002","\u8FDB\u9636"],["\u8F6C\u5F2F\u6389\u5934","\u901A\u9053\u88AB\u5360 \xB7 \u7ED5\u884C","\u53F3\u4FA7\u505C\u7740\u4E00\u8F86\u8F66\uFF0C\u5411\u5DE6\u9519\u5F00\u540E\u56DE\u6B63\uFF0C\u518D\u4ECE\u7A84\u901A\u9053\u7A7F\u8FC7\u3002","\u6311\u6218"],["\u5165\u5E93","\u9A7E\u9A76\u4FA7\u5F00\u95E8\u4F59\u91CF","\u8F66\u4F4D\u5DE6\u4FA7\u6709\u90BB\u8F66\uFF0C\u5C1D\u8BD5\u628A\u8F66\u505C\u5F97\u7A0D\u9760\u53F3\u3002\u5230\u4F4D\u540E\u6838\u5BF9\u9A7E\u9A76\u4FA7\u7A7A\u9699\uFF0C\u5B9E\u9645\u5F00\u95E8\u8FD8\u53D7\u8F66\u95E8\u5C3A\u5BF8\u5F71\u54CD\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8F66\u5E93\u53E3\u88AB\u6321","\u51FA\u53E3\u53F3\u4FA7\u88AB\u6A2A\u505C\u8F66\u8F86\u5360\u7528\uFF0C\u5148\u5411\u5DE6\u504F\u79FB\u518D\u56DE\u6B63\uFF0C\u901A\u8FC7\u7F3A\u53E3\u3002","\u6311\u6218"],["\u5165\u5E93","\u65E0\u6807\u7EBF\u505C\u8F66","\u5BF9\u7167\u4E24\u8F86\u90BB\u8F66\u7684\u65B9\u5411\u548C\u8F66\u5C3E\uFF0C\u5728\u4E2D\u95F4\u5012\u5165\u3002\u7EC3\u4E60\u65F6\u9690\u85CF\u8F66\u4F4D\uFF0C\u590D\u76D8\u65F6\u663E\u793A\u53C2\u8003\u6846\u3002","\u6311\u6218"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u786E\u8BA4\u8F66\u8DDD \xB7 \u524D\u4FDD\u9669\u6760","\u6162\u901F\u63A5\u8FD1\u524D\u8F66\u3002\u5148\u4F30\u8BA1\u4E24\u8F66\u4FDD\u9669\u6760\u4E4B\u95F4\u7684\u95F4\u9699\uFF0C\u505C\u8F66\u70B9\u300C\u6D4B\u8DDD\u300D\u6838\u5BF9\u3002\u753B\u9762\u4E2D\u7684\u673A\u76D6\u8FB9\u7F18\u4E0D\u80FD\u4EE3\u8868\u524D\u6760\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u969C\u788D\u7269\u6D4B\u8DDD","\u53F3\u4FA7\u6709\u7ACB\u67F1\uFF0C\u540E\u65B9\u6709\u5899\u3002\u8BD5\u7740\u5224\u65AD\u6700\u8FD1\u7684\u969C\u788D\u5728\u54EA\u4E00\u4FA7\uFF0C\u505C\u8F66\u540E\u6D4B\u8DDD\u6838\u5BF9\u3002","\u57FA\u7840"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u53F3\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u5DE6\u3002\u524D\u8FDB\u5411\u53F3\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5411\u5DE6\u5E73\u79FB","\u8F66\u8EAB\u5E73\u884C\u4F46\u504F\u53F3\u3002\u524D\u8FDB\u5411\u5DE6\u6253\uFF0C\u53CD\u6253\u6446\u5E73\uFF0C\u518D\u56DE\u6B63\u5012\u56DE\u8F66\u4F4D\u3002","\u8FDB\u9636"],["\u51FA\u5E93","\u8D34\u67F1\u51FA\u5E93","\u53F3\u4FA7\u6709\u67F1\uFF0C\u5148\u76F4\u884C\u8BA9\u540E\u8F6E\u901A\u8FC7\u67F1\u4F4D\uFF0C\u518D\u5411\u53F3\u8F6C\u51FA\u3002","\u8FDB\u9636"],["\u4FA7\u65B9\u4F4D","\u5165\u4F4D\u540E \xB7 \u53F3\u8FB9\u8FD8\u5F88\u7A7A","\u8F66\u8EAB\u5DF2\u7ECF\u5E73\u884C\uFF0C\u79BB\u53F3\u4FA7\u8DEF\u6CBF\u8FD8\u8FDC\u3002\u5148\u770B\u524D\u540E\u7A7A\u9699\uFF0C\u518D\u5206\u4E24\u6B21\u5411\u53F3\u632A\uFF0C\u6BD4\u8F83\u6BCF\u4E00\u6B65\u79BB\u8DEF\u6CBF\u7684\u8DDD\u79BB\u3002","\u7EA0\u504F"],["\u770B\u70B9\u4E0E\u8F66\u611F","\u5DE6\u540E\u89D2\u592A\u8FD1 \xB7 \u9000\u8F66\u8C03\u76F4","\u5DE6\u540E\u89D2\u7A84\u3001\u5DE6\u524D\u89D2\u5BBD\u3002\u786E\u8BA4\u5DE6\u524D\u89D2\u6709\u7A7A\u95F4\uFF0C\u5411\u53F3\u5C0F\u6253\u5012\u8F66\uFF0C\u524D\u540E\u95F4\u8DDD\u63A5\u8FD1\u65F6\u56DE\u6B63\u3002","\u7EA0\u504F"]]});function Th(n,t,e){let i=n.getContext("2d"),s=n.width,r=n.height;i.save(),i.fillStyle="#253342",i.fillRect(0,0,s,r),i.fillStyle="#ffffff16";for(let a=0;a<s;a+=28)for(let l=0;l<r;l+=28)i.fillRect(a,l,2,2);let o=[];if(i.translate(s/2,r/2),t<5&&t>=0)i.scale(57,57),i.rotate(-Math.PI/2),i.translate(-1.36*e,-5),o.push({...wt("bay",3.25*e,5.5,0,2.8,7),target:!0},wt("curb",4.85*e,4,0,.25,24),wt("ego",0,-1)),[0,1,2].includes(t)&&o.push({...wt("car",3.25*e,-1.05),color:14279146}),[0,1,4].includes(t)&&o.push(wt("car",3.25*e,11.6)),t===0&&o.push(wt("bed",-2.65*e,4,0,1.1,24));else if(t===5||t===-1){i.scale(46,46),i.translate(0,-2.5);for(let a=-3;a<=3;a++)o.push({...wt("bay",a*3.1,4.55),target:a===0&&t===5});o.push(wt("ego",5*e,-.6,-e*Math.PI/2),wt("car",-3.1,4.7),wt("car",3.1,4.9)),t===-1&&o.push(wt("bed",-8,0,Math.PI/2),wt("pillar",-5,1),wt("cone",-1,0))}else{o=Hi(t,!1,e).items;let a=o.filter(u=>["ego","bay","car"].includes(u.kind)),l=a.map(u=>u.x),c=a.map(u=>u.z),h=t===13||t===16?24:Math.min(s/(Math.max(...l)-Math.min(...l)+8),r/(Math.max(...c)-Math.min(...c)+6));i.scale(h,h),t===13||t===16?i.translate(0,-4):i.translate(-(Math.max(...l)+Math.min(...l))/2,-(Math.max(...c)+Math.min(...c))/2)}for(let a of ki(o))if(a.unmarked||qn(i,a,46),a.kind==="bed"){i.fillStyle="#76ae79";for(let l=-a.h/2+.5;l<a.h/2;l+=.85)i.beginPath(),i.arc(a.x,a.z+l,.38,0,7),i.fill()}i.restore()}function Ah(n,t,e,i,s){let r=ee("home"),o=ee("driving"),a=zi,l=19,c=1,h=0,u=()=>ur.find(d=>!Ms().has(d))??19;function p(d){l=d;let[,S,M,x]=Gi[d],L=(I,w)=>c===1||w>6&&w!==12?I:I.replace(/[左右]/g,y=>y==="\u5DE6"?"\u53F3":"\u5DE6");ee("courseTitle").textContent=L(S,d),ee("focus").textContent=L(M,d),ee("difficulty").textContent=x,ee("mirrorLot").hidden=d>6&&d!==12,ee("mirrorLot").textContent=L("\u53F3\u4FA7\u5165\u4F4D \u21C4",d),ee("breadcrumb").textContent=a[h][0]+"\u3000/\u3000\u7B2C "+(a[h][2].indexOf(d)+1)+" \u8BFE";let A=Ms();ee("overall").textContent=A.size+" / "+ur.length+" \u5DF2\u901A\u8FC7";let R=ee("categories");R.replaceChildren(),a.forEach(([I,w,y],D)=>{let k=document.createElement("button");k.className="chapterRow",k.setAttribute("aria-label",I),k.setAttribute("aria-expanded",String(h===D));let V=String(D+1).padStart(2,"0");if(k.innerHTML="<span>"+V+"</span>"+I+"<em>"+y.filter(W=>A.has(W)).length+" / "+y.length+"\u3000"+(D===h?"\u2212":"+")+"</em>",k.onclick=()=>{h=D,p(y.find(W=>!A.has(W))??y[0]),R.querySelector("[aria-expanded=true]").scrollIntoView({block:"nearest"})},R.append(k),h!==D)return;let X=document.createElement("div");X.id="choices";let et=document.createElement("p");et.id="objective",et.textContent=w,X.append(et);for(let W of y){let ot=document.createElement("button");ot.classList.toggle("selected",W===d),ot.dataset.id=W,ot.innerHTML="<span>"+(A.has(W)?"\u2713":"\u25CB")+"</span>"+L(Gi[W][1],W)+"<em>"+Gi[W][3]+"</em>",ot.onclick=()=>{p(W),innerWidth<731&&(r.scrollTop=0)},X.append(ot)}R.append(X)}),Th(ee("preview"),d,c)}function f(d,S=d[0][2][0]){a=d,h=Math.max(0,d.findIndex(M=>M[2].includes(S)));for(let[M,x]of Object.entries({path:zi,issues:xa,places:_a}))ee(M).classList.toggle("selected",x===d);p(S)}function g(d){ee("classes").classList.toggle("chosen",d==="classes"),ee("free").classList.toggle("chosen",d==="free"),ee("catalog").hidden=d==="free",ee("sandbox").hidden=d==="classes"}function v(d){d&&(s(),ee("resumeTitle").textContent=d),!r.hidden&&location.hash!=="#drive"&&window.history.pushState(null,"","#drive"),r.hidden=!0,o.hidden=!1}function m(){for(let d of document.querySelectorAll("dialog[open]"))d.close();t(),o.hidden=!0,r.hidden=!1,g("classes"),ee("continueRun").hidden=!1,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search),r.scrollTop=0,p(l)}window.addEventListener("popstate",()=>{location.hash==="#drive"&&ee("resumeTitle").textContent?v():r.hidden&&m()}),ee("homeBtn").onclick=d=>{d.preventDefault(),m()},ee("reviewHome").onclick=m,ee("continueRun").onclick=()=>v(),ee("path").onclick=()=>f(zi,u()),ee("issues").onclick=()=>f(xa),ee("places").onclick=()=>f(_a),ee("nextLesson").onclick=()=>{g("classes"),f(zi,u()),m()},ee("mirrorLot").onclick=()=>{c*=-1,p(l)};for(let d of["classes","free"])ee(d).onclick=()=>g(d);for(let d of["watch","begin"])ee(d).onclick=()=>{v((d==="watch"?"\u793A\u8303 \xB7 ":"")+ee("courseTitle").textContent),n(l,c,d==="watch")};for(let d of["createLot","driveFree","bay","parallel"])ee(d).onclick=()=>{let S=["bay","parallel"].includes(d);v(S?ee(d).textContent:"\u81EA\u7531\u7EC3\u4E60\u573A"),e(d==="createLot",ee("environment").value,S?d:null)};return ee("archive").onclick=i,location.hash==="#drive"&&window.history.replaceState(null,"",location.pathname+location.search),Th(ee("freeArt"),-1,1),f(zi,u()),ee("boot").remove(),v}var ee,Ch=pn(()=>{va();ba();Vi();ee=n=>document.getElementById(n)});function wa(n,t){let e=1/0;for(let[i,s]of[[n,t],[t,n]])for(let r of[-1,1])for(let o of[-1,1]){let a=mn(We(i,r*i.w/2,o*i.h/2),s);e=Math.min(e,Math.hypot(Math.max(0,Se(a.x)-s.w/2),Math.max(0,Se(a.z)-s.h/2)))}return e}function Rh(n,t,e,i,s){let r=n.at(-1),o=[],a={},l=[],c=Ce(r.pose),h=s?"\u65B9\u5411\u8BAD\u7EC3 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C":"\u81EA\u7531\u9A7E\u9A76 \xB7 \u4EC5\u8BB0\u5F55\u64CD\u4F5C",u=null,p=0;for(let v=1;v<n.length;v++)p+=Math.hypot(n[v].pose.x-n[v-1].pose.x,n[v].pose.z-n[v-1].pose.z);if(e&&!s){let v=je(r.pose,e),m=Se(v.t)*180/Math.PI,d=Math.min(...wn(c,e.box))>=0,S=[["\u65E0\u78B0\u649E",r.stopped?0:25,25],["\u5165\u4F4D",d?30:0,30],["\u4F4D\u7F6E",Math.max(0,20-Math.round(30*Se(v.x)+16*Se(v.z))),20],["\u671D\u5411",Math.max(0,15-Math.round(m*1.5)),15],["\u56DE\u6B63",Math.max(0,10-Math.round(10*Se(r.turn))),10]];u=p<.02&&!d?0:S.reduce((x,L)=>x+L[1],0),h=p<.02&&!d?"\u672A\u884C\u9A76 \xB7 0 \u5206":S.map(([x,L,A])=>x+" "+L+"/"+A).join("\u3000");let M=t.find(x=>x.kind==="bed");if(M){let x=1/0,L=0;n.forEach((A,R)=>{let I=wa(Ce(A.pose),M);I<x&&(x=I,L=R)}),l.push("\u8DDD\u82B1\u575B\u6700\u8FD1\u7EA6 "+Yn(x)+" \u5398\u7C73\uFF08"+n[L].time.toFixed(1)+" \u79D2\uFF09")}for(let x of t.filter(L=>L.kind==="curb"||e.par&&L.kind==="car"&&Se(L.x-e.x)<1.5))l.push((x.kind==="curb"?"\u8DEF\u6CBF":x.z<e.z?"\u524D\u8F66":"\u540E\u8F66")+"\u95F4\u8DDD "+Yn(wa(c,x))+" \u5398\u7C73")}let f="",g;for(let[v,m]of n.entries()){let d=m.kind;if(!d)continue;a[d]=(a[d]||0)+1;let S=d,M="\u81EA\u7531\u9A7E\u9A76\uFF0C\u672A\u6307\u5B9A\u76EE\u6807\u3002";if(d==="\u8D77\u6B65"&&(S=Xr(m.gear)+"\u8D77\u6B65 \xB7 "+Ke(m.turn)),d==="\u6362\u6321"&&(S="\u6362\u6321\u81F3"+Xr(m.to)),d==="\u8F6C\u5411"&&(S=Dn(m.turn,m.to)+(m.to?" \xB7 "+Ke(m.to):"")),d==="\u5239\u505C"&&(S=m.stopped+"\uFF0C\u81EA\u52A8\u5239\u505C"),s)M=s.task;else if(e){let L=JSON.stringify(m.pose);L!==f&&(g=En(m.pose,e)?[]:i(m.pose,650),f=L);let A=g?.[0];if(!g)M="\u672A\u627E\u5230\u53EF\u9760\u8DEF\u7EBF\u3002\u5148\u505C\u4E0B\u770B\u95F4\u8DDD\uFF0C\u5C1D\u8BD5\u4ECE\u4E0A\u4E00\u6B65\u91CD\u7EC3\u3002";else if(!A)M="\u5DF2\u5230\u76EE\u6807\uFF0C\u505C\u8F66\u5E76\u56DE\u6B63\u3002";else{let R=A.wheel-m.turn,I=Se(R)<.035?"\u4FDD\u6301\u65B9\u5411":Dn(m.turn,A.wheel);M=(A.dir!==m.gear?"\u505C\u7A33\u6362\u6321\uFF0C":"")+I+"\uFF0C"+Xr(A.dir)+"\u7EA6 "+A.len.toFixed(2)+" \u7C73\u3002",d==="\u8F6C\u5411"&&Se(m.to-A.wheel)>.06&&(M+="\u8FD9\u6B21\u8F6C\u5411\u4E0E\u53C2\u8003\u76F8\u5DEE "+Xn(m.to-A.wheel)+"\u3002"),d==="\u8D77\u6B65"&&(A.dir!==m.gear||Se(R)>.06)&&(M+="\u5148\u8C03\u6574\u518D\u8D77\u6B65\u3002")}}m.stopped&&(M="\u9000\u56DE\u5239\u505C\u524D\uFF0C\u5148\u7F29\u77ED\u4E0A\u4E00\u6BB5\u884C\u7A0B\uFF0C\u68C0\u67E5\u8F66\u89D2\u3002");let x=g?.[0];o.push({index:v,time:+m.time.toFixed(2),actual:S,tip:M,kind:d,step:x,nextWheel:g?.[1]?.dir===x?.dir?g?.[1]?.wheel:void 0})}return{score:u,summary:h,counts:a,events:o,extra:l.join(" \xB7 "),distance:p.toFixed(2)}}function Ea({items:n,events:t,frames:e}){let i=fr(n);if(!i)return[];let s=n.filter(Ss);function r(a){let l=je(a,i);return[Yn(l.x),Yn(l.z),Math.round(l.t*1800/Math.PI)/10]}let o=null;return t.map((a,l)=>{let c=e[a.index],h=t[l+1]?.index??e.length-1,u="",p=0,f;if((a.kind==="\u6362\u6321"||c.stopped)&&(o=null),a.kind==="\u8D77\u6B65"&&!o&&a.step?.dir===c.gear&&Se(a.step.wheel-c.turn)<.035&&a.nextWheel!=null&&(o={number:l+1,step:a.step,next:a.nextWheel,travel:0}),a.kind==="\u8F6C\u5411"){if(u="\u65F6\u673A\u4F9D\u636E\u4E0D\u8DB3",o){let{number:m,step:d,next:S,travel:M}=o;if(Se(S-d.wheel)>.06&&(c.to-c.turn)*(S-d.wheel)>0&&Se(c.to-S)<.06){let x=Yn(M-d.len),L=Se(x)<=10?"\u63A5\u8FD1\u53C2\u8003\u70B9":(x<0?"\u65E9":"\u665A")+Se(x)+"\u5398\u7C73";u="\u5BF9\u7167\u7B2C"+m+"\u6B65\u8D77\u6B65\u65F6\u7684\u8DEF\u7EBF\uFF0C"+L+"\uFF08\u53C2\u8003\u884C\u9A76"+Yn(d.len)+"\u5398\u7C73\uFF0C\u5B9E\u9645"+Yn(M)+"\u5398\u7C73\uFF09"}}o=null}for(let m=a.index;m<=h;m++){let d=e[m].pose;if(m>a.index){let M=e[m-1].pose;p+=Math.hypot(d.x-M.x,d.z-M.z)}o&&(e[m].gear!==o.step.dir||Se(e[m].turn-o.step.wheel)>=.035)&&(o=null);let S=Wi(d,s)[0];S&&(!f||S.gap<f.gap)&&(f=S)}o&&(o.travel+=p);let g=f?f.direction+gn[f.kind]+"\u7EA6"+Yn(f.gap)+"\u5398\u7C73":"";return{margins:wn(Ce(c.pose),i.box).map(Yn),start:r(c.pose),finish:r(e[h].pose),distance:Yn(p),gap:g,timing:u,gear:Xr(a.kind==="\u6362\u6321"?c.to:c.gear),turn:c.turn,to:a.kind==="\u8F6C\u5411"?c.to:c.turn}})}function Ih(n){if(!n)return"";let[t,e,i]=n.start;return"\u76F8\u5BF9\u76EE\u6807\uFF0C"+[t?(t>0?"\u504F\u53F3":"\u504F\u5DE6")+Se(t)+"\u5398\u7C73":"\u6A2A\u5411\u5C45\u4E2D",e?(e>0?"\u504F\u540E":"\u504F\u524D")+Se(e)+"\u5398\u7C73":"\u524D\u540E\u5C45\u4E2D",i?"\u8F66\u5934\u504F"+(i>0?"\u5DE6":"\u53F3")+Se(i)+"\xB0":"\u8F66\u5934\u5BF9\u9F50"].join("\uFF0C")+"\u3002"+(n.distance?"\u672C\u6BB5\u884C\u9A76"+n.distance+"\u5398\u7C73\u3002":"")+(n.gap?"\u6700\u8FD1\u8DDD"+n.gap+"\u3002":"")+(n.timing?n.timing+"\u3002":"")}async function Ta(n,t,e,i=Ea(t),s){let r={\u573A\u666F:t.name,\u7ED3\u679C:t.result,\u6D4B\u91CF:t.detail,\u5206\u9879:t.summary,\u884C\u9A76\u7C73:t.distance,\u6B21\u6570:t.counts,\u5B57\u6BB5:"\u6B65\u53F7\u3001\u79D2\u3001\u52A8\u4F5C\u3001\u53C2\u8003\u3001\u6267\u884C\u6321\u4F4D\u3001\u65B9\u5411\u76D8\u5F00\u59CB\u5708\u6570\u3001\u76EE\u6807\u5708\u6570\uFF08\u53F3\u6B63\uFF09\u3001\u8D77\u70B9\u3001\u81F3\u4E0B\u4E00\u6B65\u6216\u7ED3\u675F\u65F6\u7684\u4F4D\u7F6E\u3001\u672C\u6BB5\u884C\u7A0B\u5398\u7C73\u3001\u672C\u6BB5\u91C7\u6837\u6700\u8FD1\u969C\u788D\u3001\u8F6C\u5411\u65F6\u673A\u3001\u5F00\u59CB\u65F6\u8F66\u8EAB\u8DDD\u8F66\u4F4D\u5DE6/\u53F3/\u524D/\u540E\u8FB9\u7EBF\u7684\u6709\u7B26\u53F7\u4F59\u91CF\u5398\u7C73\uFF08\u8D1F\u6570\u8868\u793A\u8D85\u51FA\u8BE5\u8FB9\uFF0C\u8FDB\u573A\u9014\u4E2D\u6B63\u5E38\uFF09\u3002\u4F4D\u7F6E\u4E3A[\u8F66\u8EAB\u4E2D\u5FC3\u504F\u53F3\u5398\u7C73,\u504F\u540E\u5398\u7C73,\u8F66\u5934\u504F\u5DE6\u5EA6]\uFF0C\u4EE5\u76EE\u6807\u505C\u8F66\u59FF\u6001\u4E3A\u51C6\uFF0C\u8D1F\u6570\u53CD\u5411\u3002",\u64CD\u4F5C:t.events.map((h,u)=>{let p=i[u],f=[u+1,h.time,h.actual,h.tip];return p?[...f,p.gear,p.turn,p.to,p.start,p.finish,p.distance,p.gap,p.timing,p.margins]:f})};s&&(r.\u4EC5\u70B9\u8BC4\u6B65\u53F7=r.\u64CD\u4F5C.slice(s.from,s.end).map(h=>h[0]),r.\u64CD\u4F5C=r.\u64CD\u4F5C.slice(Math.max(0,s.from-4),s.end+4));let o=JSON.stringify(r);if(o.length>5e4)throw Error("\u8BB0\u5F55\u8FC7\u957F\uFF0C\u5DF2\u4FDD\u7559\u5B8C\u6574\u7684\u672C\u5730\u9010\u6B65\u590D\u76D8\u3002");let a=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:s?3e3:900,messages:[{role:"system",content:(s?"\u4F60\u662F\u4E2D\u6587\u6A21\u62DF\u9A7E\u9A76\u6559\u7EC3\u3002\u5BF9\u5B57\u6BB5\u201C\u4EC5\u70B9\u8BC4\u6B65\u53F7\u201D\u6307\u5B9A\u7684\u6BCF\u4E00\u6B65\u5206\u522B\u7ED9\u51FA\u5224\u65AD\u3001\u4F9D\u636E\u548C\u4E0B\u4E00\u6B21\u5177\u4F53\u6539\u6CD5\uFF0C\u5408\u7406\u64CD\u4F5C\u4E5F\u8BF4\u6E05\u5E94\u4FDD\u6301\u4EC0\u4E48\u3002\u7ED3\u5408\u524D\u540E\u64CD\u4F5C\u8BF4\u660E\u505C\u8F66\u6216\u6362\u6321\u662F\u5426\u5FC5\u8981\uFF0C\u4E0D\u80FD\u4EC5\u51ED\u6B21\u6570\u6263\u5206\u3002\u6BCF\u6B65\u4E0D\u8D85\u8FC790\u5B57\u3002\u4E25\u683C\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u952E\u4E3A\u5341\u8FDB\u5236\u6B65\u53F7\uFF0C\u503C\u4E3A\u4E2D\u6587\u70B9\u8BC4\u5B57\u7B26\u4E32\uFF0C\u4E0D\u5408\u5E76\u6216\u9057\u6F0F\uFF0C\u4E0D\u8F93\u51FA\u5176\u4ED6\u5185\u5BB9\u3002":"\u4F60\u662F\u4E2D\u6587\u6A21\u62DF\u9A7E\u9A76\u6559\u7EC3\u3002\u6839\u636E\u7ED3\u679C\u3001\u6D4B\u91CF\u548C\u64CD\u4F5C\u72EC\u7ACB\u6253\u5206\uFF0C\u7B2C\u4E00\u884C\u5FC5\u987B\u4EE5\u300C\u5173\u952E\u5931\u8BEF\uFF1A\u7B2CN\u6B65\u300D\u5F00\u5934\uFF0CN\u7528\u5B9E\u9645\u6B65\u53F7\u3002\u627E\u6700\u65E9\u6709\u8BC1\u636E\u5BFC\u81F4\u540E\u7EED\u78B0\u649E\u3001\u504F\u79BB\u6216\u591A\u6B21\u4FEE\u6B63\u7684\u5173\u952E\u52A8\u4F5C\uFF0C\u533A\u5206\u8D77\u56E0\u4E0E\u8865\u6551\uFF0C\u5F15\u7528\u5F53\u65F6\u8F66\u4F4D\u504F\u79FB\u3001\u540E\u7EED\u6B65\u53F7\u548C\u53D8\u5316\uFF0C\u8BF4\u660E\u4E0B\u6B21\u5177\u4F53\u4F55\u65F6\u5982\u4F55\u64CD\u4F5C\u3002\u6CA1\u6709\u660E\u786E\u5931\u8BEF\u65F6\u5199\u300C\u4F18\u5148\u4F18\u5316\uFF1A\u7B2CN\u6B65\u300D\uFF0C\u6CA1\u6709\u53EF\u9760\u5019\u9009\u5219\u5199\u300C\u672A\u53D1\u73B0\u660E\u786E\u5931\u8BEF\u300D\uFF0C\u4E0D\u5F97\u786C\u6311\u9519\u8BEF\u3002\u7136\u540E\u5199 AI \u8BC4\u5206 xx/100 \u548C\u6263\u5206\u4F9D\u636E\u3002\u6309\u5B89\u5168\u3001\u5165\u4F4D\u3001\u8C03\u6574\u65F6\u673A\u8BC4\u4EF7\uFF0C\u672A\u5165\u4F4D\u6700\u9AD859\uFF0C\u78B0\u649E\u6700\u9AD839\u3002\u6700\u540E\u7ED9\u4E00\u6761\u9488\u5BF9\u5173\u952E\u6B65\u9AA4\u7684\u7EC3\u4E60\u5EFA\u8BAE\u3002\u7EAF\u6587\u672C\uFF0C\u9650350\u5B57\u3002")+"\u5F15\u7528\u6B65\u53F7\u3001\u76F8\u5BF9\u4F4D\u7F6E\u548C\u540E\u7EED\u53D8\u5316\u6216\u95F4\u8DDD\uFF0C\u533A\u5206\u6253\u65B9\u5411\u65F6\u673A\u4E0E\u5E45\u5EA6\u3002\u53EA\u5728\u65F6\u673A\u5B57\u6BB5\u660E\u786E\u65E9\u665A\u65F6\u624D\u8BF4\u76F8\u5BF9\u53C2\u8003\u70B9\u65E9\u665A\uFF0C\u4E0D\u63A8\u65AD\u5FC5\u7136\u56E0\u679C\u3002\u4F9D\u636E\u4E0D\u8DB3\u5C31\u8BF4\u660E\uFF0C\u539F\u5730\u8F6C\u5411\u7ED3\u5408\u540E\u7EED\u884C\u9A76\u5206\u6790\u3002\u8DEF\u7EBF\u4EC5\u4F9B\u53C2\u8003\uFF0C\u5141\u8BB8\u591A\u79CD\u5408\u7406\u8D70\u6CD5\uFF0C\u4E0D\u7F16\u9020\u8DDD\u79BB\u6216\u89C2\u5BDF\u52A8\u4F5C\uFF0C\u4E0D\u628A\u6A21\u62DF\u53C2\u6570\u5F53\u4F5C\u5B9E\u8F66\u6807\u51C6\u3002\u8F6C\u5411\u5148\u8BF4\u5411\u5DE6\u6216\u5411\u53F3\uFF0C\u518D\u7528\u963F\u62C9\u4F2F\u6570\u5B57\u8BF4\u660E\u8F6C\u52A8\u91CF\uFF0C\u4F8B\u5982\u5411\u53F3\u6253 0.75 \u5708\u3002"},{role:"user",content:o}]})});if(!a.ok)throw Error({401:"\u5BC6\u94A5\u65E0\u6548",402:"\u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41"}[a.status]||"\u670D\u52A1\u6682\u4E0D\u53EF\u7528");let l=(await a.json()).choices?.[0]?.message?.content?.trim();if(!l)throw Error("\u672A\u8FD4\u56DE\u6709\u6548\u8BB2\u89E3");if(!s)return l;let c;try{c=JSON.parse(l.replace(/^```(?:json)?\s*|\s*```$/gi,""))}catch{}if(!c||Array.isArray(c)||Object.keys(c).length!==r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.length||r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.some(h=>typeof c[h]!="string"||!c[h].trim()))throw Error("AI \u8FD4\u56DE\u7684\u6B65\u9AA4\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u7EE7\u7EED\u70B9\u8BC4");return r.\u4EC5\u70B9\u8BC4\u6B65\u53F7.map(h=>c[h].trim())}function Wi(n,t){let e=Ce(n),i=[];for(let s of t){let r=mn(s,e),a=["round","post"].includes(s.kind)?Math.max(0,Math.hypot(Math.max(0,Se(r.x)-.9),Math.max(0,Se(r.z)-2.2))-s.w/2):wa(e,s),l=Se(r.x)<.9?r.z<0?"\u524D":"\u540E":Se(r.z)<2.2?r.x<0?"\u5DE6":"\u53F3":(r.x<0?"\u5DE6":"\u53F3")+(r.z<0?"\u524D":"\u540E");i.push({kind:s.kind,direction:l,gap:a})}return i.sort((s,r)=>s.gap-r.gap)}var Se,Yn,Xr,Ph=pn(()=>{Vi();bs();Vr();Se=Math.abs,Yn=n=>Math.round(n*100),Xr=n=>n>0?"\u5012\u8F66":"\u524D\u8FDB"});function Kr(n){let t=[0,.58,0,0,xn,.5*xn,0,0,0][n],e=(s,r,o,a=0)=>{let l=We({x:0,z:4,t},r,o);return wt(s,l.x,l.z,t+a)},i=[e("ego",n===3?.65:0,-7,n===3?.24:0),{...e("bay",0,0),target:!0}];for(let s of[-1,1])i.push(e("bay",3.1*s,0),{...e("car",3.1*s,0),color:s<0?14082027:13986884}),n===2&&i.push(e("pillar",1.58*s,-2.5));if(n===6&&i.push(e("round",-1.55,-2.6),e("round",1.55,-2.6)),n===7&&i.push(e("post",-1.2,-2),e("post",1.2,-2),e("stop",0,1.53,xn/2)),n===8&&i.push(e("wall",0,2.68,xn/2),e("bed",-1.55,-4.5)),n===5){let s=e("wall",0,3.1,xn/2);s.h=10,i.push(s)}return i}function $r(n){if(!Array.isArray(n)||n.length>400||n.filter(t=>t.kind==="ego").length!==1||n.filter(t=>t.target).length>1)throw Error();return n.map(t=>{if(!Object.hasOwn(gn,t.kind)||!["x","z","w","h","t"].every(i=>Number.isFinite(t[i])&&pr(t[i])<=100)||t.w<.04||t.h<.04||t.h>40||t.w>40)throw Error();let e=wt(t.kind,t.x,t.z,t.t);return["ego","car","cone"].includes(t.kind)||Object.assign(e,{w:t.w,h:t.h}),xi(e)&&(e.h=e.w),t.kind==="car"&&Number.isInteger(t.color)&&t.color>=0&&t.color<=16777215&&(e.color=t.color),t.kind==="bay"&&t.target&&(e.target=!0,e.shift=Number.isFinite(t.shift)&&pr(t.shift)<=Math.max(0,(t.h-4.4)/2)+.001?t.shift:0,e.side=Number.isFinite(t.side)&&pr(t.side)<=Math.max(0,(t.w-1.8)/2)+.001?t.side:0),e})}function Uh(n){let t=Pt("studio"),e=Pt("draft"),i=e.getContext("2d"),s=[],r,o=[],a="pick",l=[],c=[],h=null,u=1,p=1,f=!0,g=0,v=4,m,d=[],S=null,M=()=>o.at(-1),x=C=>Pt("edNote").textContent=C;function L(){try{d=JSON.parse(localStorage.getItem(dr)||"[]")}catch{d=[]}}function A(){Pt("saved").replaceChildren(new Option("\u6211\u7684\u573A\u5730",""),...d.map((C,N)=>new Option(C.name,N))),R()&&Pt("saved").append(new Option("\u6062\u590D\u8349\u7A3F","draft"))}function R(){try{return!!localStorage.getItem(dr+".draft")}catch{return!1}}function I(){try{localStorage.setItem(dr+".draft",JSON.stringify({name:Pt("lotName").value,items:s}))}catch{x("\u65E0\u6CD5\u672C\u5730\u4FDD\u5B58\uFF0C\u8BF7\u5BFC\u51FA\u6587\u4EF6")}}function w(){l.push(qr(s)),l.length>80&&l.shift(),c=[]}function y(C){w(),C(),X()}function D(C,N){C.length&&(N.push(s),s=C.pop(),o=[],S=null,X())}function k(C){a=C,S=null;for(let N of t.querySelectorAll("#palette button,#toolsFixed button"))N.classList.toggle("active",N.dataset.kind===C);x(C==="pick"?"\u62D6\u52A8\u79FB\u4F4D \xB7 \u62D6\u5706\u70B9\u65CB\u8F6C \xB7 \u70B9\u5C5E\u6027\u6539\u5C3A\u5BF8":C==="line"?"\u6309\u4F4F\u62D6\u51FA\u76F4\u7EBF\uFF0C\u70B9\u51FB\u4E0B\u4E00\u70B9\u7EED\u753B\u3002\u53CC\u51FB\u6216 Esc \u7ED3\u675F":["wall","curb","stop"].includes(C)?"\u62D6\u51FA\u8D77\u70B9\u548C\u7EC8\u70B9\uFF0C\u6216\u8F7B\u70B9\u653E\u7F6E\u9ED8\u8BA4\u957F\u5EA6":C==="pan"?"\u62D6\u52A8\u753B\u5E03\uFF0C\u70B9\u5168\u666F\u590D\u4F4D":"\u70B9\u5730\u56FE\u653E\u7F6E"+gn[C]+"\uFF0C\u62D6\u52A8\u53EF\u6307\u5B9A\u671D\u5411")}function V(C,N){s=qr(C),o=[s.find(z=>z.kind==="ego")],Pt("lotName").value=N,k("pick"),p=1,g=0,v=4,X()}function X(C=!0){let N=M();Pt("editTabs").children[1].textContent=N?"\u5C5E\u6027 \xB7 "+gn[N.kind]:"\u5C5E\u6027",Pt("delLot").disabled=!N||o.every(z=>z.kind==="ego"),Pt("copyLot").disabled=!N,Pt("which").textContent=o.length>1?"\u5DF2\u9009 "+o.length+" \u9879":N?gn[N.kind]+(N.target?" \xB7 \u76EE\u6807":""):"\u8BF7\u9009\u62E9\u7269\u4F53";for(let z of"xzwht"){let at=Pt("o"+z);at.disabled=!N||"wh".includes(z)&&["ego","car","cone"].includes(N.kind),at.value=N?Number((z==="t"?N.t*180/xn:N[z]).toFixed(3)):""}Pt("aimFields").hidden=!N?.target,N?.target&&(Pt("lateral").value=N.side||0,Pt("depth").value=N.shift||0),Pt("setGoal").disabled=N?.kind!=="bay",Pt("setGoal").textContent=N?.target?"\u53D6\u6D88\u76EE\u6807 \xB7 \u81EA\u7531\u5F00":"\u8BBE\u4E3A\u505C\u8F66\u76EE\u6807",Pt("edUndo").disabled=!l.length,Pt("edRedo").disabled=!c.length,C&&I(),et()}function et(){if(!t.open)return;let C=e.clientWidth,N=e.clientHeight,z=devicePixelRatio||1;if(!C||!N)return;e.width=C*z,e.height=N*z,u=Math.max(1,Math.min((C-20)/28,(N-24)/24))*p,i.scale(z,z),i.translate(C/2,N/2+5),i.scale(u,u),i.translate(-g,-v),i.fillStyle="#243448",i.fillRect(-14,-8,28,24);for(let st=-14;st<=16;st++)i.fillStyle=st%5?"#314256":"#3b5065",st<=14&&i.fillRect(st,-8,1/u,24),st>=-8&&i.fillRect(-14,st,28,1/u);i.strokeStyle="#dcac58",i.lineWidth=1.4/u,i.strokeRect(-14,-8,28,24);for(let st of ki(s))qn(i,st,u,o.includes(st));let at=M();if(m=null,at){let st=We(at,0,-at.h/2);m=We(at,0,-at.h/2-26/u),i.lineWidth=2/u,i.strokeStyle="#78efff",i.beginPath(),i.moveTo(st.x,st.z),i.lineTo(m.x,m.z),i.stroke(),i.fillStyle="#62eaff",i.beginPath(),i.arc(m.x,m.z,7/u,0,2*xn),i.fill()}S&&(i.fillStyle="#ffcc4c",i.beginPath(),i.arc(S.x,S.z,5/u,0,2*xn),i.fill())}let W=C=>{let N=e.getBoundingClientRect();return{x:g+(C.clientX-N.left-N.width/2)/u,z:v+(C.clientY-N.top-N.height/2-5)/u}},ot=C=>f?Lh(C*10)/10:C,Z=C=>f?Lh(C*36/xn)*xn/36:C;function pt(C,N){if(f){for(let z of s)if(z!==N&&z.kind==="line")for(let at of[-1,1]){let st=We(z,0,at*z.h/2);if(Jr(st.x-C.x,st.z-C.z)*u<8)return st}}return{x:ot(C.x),z:ot(C.z)}}function xt(C,N,z){C.x=(N.x+z.x)/2,C.z=(N.z+z.z)/2,C.t=Math.atan2(z.x-N.x,z.z-N.z),C.h=Jr(z.x-N.x,z.z-N.z)}function Ct(C,N=o.map(z=>({...z}))){let z=N.at(-1);o.forEach((at,st)=>{let U=N[st],$=U.x-z.x,K=U.z-z.z;at.x=z.x+$*Zr(C)+K*Yr(C),at.z=z.z-$*Yr(C)+K*Zr(C),at.t=Math.atan2(Yr(U.t+C),Zr(U.t+C))})}e.onpointerdown=C=>{if(h)return;e.setPointerCapture(C.pointerId);let N=W(C),z=a,at=N;if(a==="pick")if(m&&Jr(N.x-m.x,N.z-m.z)*u<14)z="rotate";else{let st=ki(s).reverse().find(U=>{let $=mn(N,U);return pr($.x)<U.w/2+4/u&&pr($.z)<U.h/2+4/u});if(!st){o=[],X(!1);return}if(C.shiftKey){o=o.includes(st)?o.filter(U=>U!==st):[...o,st],X(!1);return}o.includes(st)||(o=[st]),z="move"}else if(a!=="pan"){if(s.length>=400){x("\u7269\u4F53\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650");return}w(),at=S||pt(N);let st=wt(a,at.x,at.z);a==="ego"&&(s=s.filter(U=>U.kind!=="ego")),a==="bay"&&!s.some(U=>U.target)&&(st.target=!0),a==="line"&&(st.h=.01),s.push(st),o=[st]}h={type:z,from:at,initial:o.map(st=>({...st})),id:C.pointerId,x:C.clientX,y:C.clientY,ox:g,oz:v},X(!1)},e.onpointermove=C=>{let N=h;if(!N||N.id!==C.pointerId)return;let z=M(),at=W(C),st=at.x-N.from.x,U=at.z-N.from.z;if(N.type==="pan"){g=N.ox-(C.clientX-N.x)/u,v=N.oz-(C.clientY-N.y)/u,et();return}!N.changed&&Jr(C.clientX-N.x,C.clientY-N.y)<3||(!N.changed&&["move","rotate"].includes(N.type)&&w(),N.changed=!0,N.type==="move"?o.forEach(($,K)=>{$.x=N.initial[K].x+ot(st),$.z=N.initial[K].z+ot(U)}):N.type==="rotate"?Ct(Z(Math.atan2(z.x-at.x,z.z-at.z))-N.initial.at(-1).t,N.initial):["line","wall","curb","stop"].includes(N.type)?xt(z,N.from,pt(at,z)):z.t=Z(Math.atan2(-st,-U)),X(!1))},e.onlostpointercapture=C=>{if(!h||h.id!==C.pointerId)return;let N=h;if(h=null,["wall","curb","stop"].includes(N.type)&&M().h<.08&&Object.assign(M(),N.initial[0]),N.type==="line"){let z=M(),at=pt(W(C),z);!N.changed&&S&&xt(z,N.from,at),z.h<.08?(s.pop(),o=[],l.pop(),S=N.from):S=We(z,0,z.h/2)}else["pan","rotate","move"].includes(N.type)||k("pick");X()},e.ondblclick=()=>{k("pick"),et()};function Vt(C){p=Math.max(.75,Math.min(5,p*C)),et()}e.onwheel=C=>{C.preventDefault(),Vt(C.deltaY>0?.9:1.1)},Pt("plus").onclick=()=>Vt(1.3),Pt("minus").onclick=()=>Vt(1/1.3),Pt("fit").onclick=()=>{p=1,g=0,v=4,et()},Pt("snap").onclick=()=>{Pt("snap").classList.toggle("active",f=!f)};function jt(C,N,z){for(let[at,st]of Object.entries(N)){let U=document.createElement("button");U.dataset.kind=at,U.textContent=st,U.onclick=()=>z(at),Pt(C).append(U)}}function j(C){for(let N of Pt("editTabs").children){let z=N.dataset.panel===C;Pt(N.dataset.panel).hidden=!z,N.setAttribute("aria-pressed",String(z))}C!=="palette"&&a!=="pick"&&k("pick")}for(let C of Pt("editTabs").children)C.onclick=()=>j(C.dataset.panel);jt("toolsFixed",{pick:"\u9009\u62E9",pan:"\u5E73\u79FB"},k);for(let[C,N]of[["\u8F66\u4F4D\u4E0E\u6807\u7EBF",{bay:"\u8F66\u4F4D",line:"\u753B\u7EBF"}],["\u8F66\u8F86\u4E0E\u8D77\u70B9",{ego:"\u6211\u7684\u8D77\u70B9",car:"\u65C1\u8F66"}],["\u5899\u67F1\u4E0E\u8DEF\u6CBF",{wall:"\u5899\u4F53",pillar:"\u65B9\u67F1",round:"\u5706\u67F1",curb:"\u8DEF\u6CBF"}],["\u5176\u4ED6\u969C\u788D",{cone:"\u9525\u6876",post:"\u9632\u649E\u6869",stop:"\u6321\u8F66\u5668",bed:"\u82B1\u575B"}]]){let z=document.createElement("h4");z.textContent=C,Pt("palette").append(z),jt("palette",N,k)}for(let C of Pt("palette").querySelectorAll("button")){let N=document.createElement("canvas");N.width=54,N.height=54;let z=N.getContext("2d"),at=wt(C.dataset.kind,0,0),st=44/Math.max(at.w,at.h);z.translate(27,27),z.scale(st,st),qn(z,at,st),C.prepend(N)}jt("samples",Dh,C=>{y(()=>V(Kr(+C),Dh[C])),j("palette")}),Pt("studioHome").onclick=()=>Pt("homeBtn").click(),Pt("edUndo").onclick=()=>D(l,c),Pt("edRedo").onclick=()=>D(c,l),Pt("ccw").onclick=()=>{M()&&y(()=>Ct(xn/12))},Pt("cw").onclick=()=>{M()&&y(()=>Ct(-xn/12))},Pt("delLot").onclick=()=>y(()=>{s=s.filter(C=>C.kind==="ego"||!o.includes(C)),o=[],k("pick")}),Pt("copyLot").onclick=()=>{let C=M();!C||s.length+o.length>400||y(()=>{let N=C.kind==="line"?3.1:C.w+(C.kind==="bay"?0:.4);o=o.map(z=>({...z,kind:z.kind==="ego"?"car":z.kind,target:!1,x:z.x+N*Zr(C.t),z:z.z-N*Yr(C.t)})),s.push(...o),k("pick")})};for(let[C,N,z,at]of[["lateral","side","w",1.8],["depth","shift","h",4.4]])Pt(C).onchange=st=>y(()=>{let U=M(),$=Math.max(0,(U[z]-at)/2);U[N]=Math.max(-$,Math.min($,st.target.valueAsNumber||0))});Pt("setGoal").onclick=()=>y(()=>{let C=M(),N=!C.target;for(let z of s)z.target=!1;C.target=N,C.shift=0,C.side=0});for(let C of"xzwht")Pt("o"+C).onchange=N=>{let z=N.target.valueAsNumber;if(!Number.isFinite(z)||!M()){X(!1);return}y(()=>{C==="t"?Ct(z*xn/180-M().t):xi(M())&&"wh".includes(C)?M().h=M().w=Math.min(40,Math.max(.05,z)):M()[C]=Math.min(40,Math.max("wh".includes(C)?.05:-40,z))})};return t.onkeydown=C=>{if(!["INPUT","SELECT"].includes(C.target.tagName)){if(C.key==="Escape"&&a!=="pick"){C.preventDefault(),k("pick"),et();return}(C.key==="Backspace"||C.key==="Delete")&&Pt("delLot").click(),(C.metaKey||C.ctrlKey)&&C.key.toLowerCase()==="z"&&(C.preventDefault(),Pt(C.shiftKey?"edRedo":"edUndo").click()),C.key.startsWith("Arrow")&&M()&&(C.preventDefault(),y(()=>o.forEach(N=>{N.x+=.1*((C.key==="ArrowRight")-(C.key==="ArrowLeft")),N.z+=.1*((C.key==="ArrowDown")-(C.key==="ArrowUp"))})))}},Pt("blank").onclick=()=>y(()=>V([wt("ego",0,-3)],"\u7A7A\u767D\u573A")),Pt("original").onclick=()=>y(()=>V(r,"\u5F53\u524D\u573A\u5730\u526F\u672C")),Pt("leave").onclick=()=>t.close(),Pt("saveLot").onclick=()=>{j("files");let C=Pt("lotName").value.trim()||"\u6211\u7684\u573A\u5730";if(d.some(N=>N.name===C)){let N=C,z=2;for(;d.some(at=>at.name===C);)C=N+" "+z++;Pt("lotName").value=C}try{d=[{name:C,items:$r(s)},...d.filter(z=>z.name!==C)],localStorage.setItem(dr,JSON.stringify(d)),A(),x("\u5DF2\u4FDD\u5B58\u300C"+C+"\u300D\u5230\u672C\u673A")}catch{x("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5E03\u5C40\u6216\u5BFC\u51FA\u6587\u4EF6")}},Pt("saved").onchange=C=>{if(C.target.value){try{let N=C.target.value==="draft"?JSON.parse(localStorage.getItem(dr+".draft")):d[+C.target.value],z=$r(N.items);y(()=>V(z,N.name))}catch{x("\u65E0\u6CD5\u8BFB\u53D6\u5E03\u5C40")}C.target.value=""}},Pt("exportLot").onclick=()=>{let C=document.createElement("a");C.href=URL.createObjectURL(new Blob([JSON.stringify({name:Pt("lotName").value,items:s})],{type:"application/json"})),C.download=(Pt("lotName").value||"\u7EC3\u4E60\u573A")+".json",C.click(),setTimeout(()=>URL.revokeObjectURL(C.href),1e3)},Pt("importLot").onclick=()=>Pt("fileLot").click(),Pt("fileLot").onchange=async C=>{try{let N=C.target.files[0];if(N.size>5e5)throw Error();let z=JSON.parse(await N.text()),at=$r(z.items);y(()=>V(at,String(z.name||"\u5BFC\u5165\u5E03\u5C40").slice(0,32)))}catch{x("\u65E0\u6CD5\u5BFC\u5165\uFF0C\u8BF7\u9009\u62E9\u7EC3\u4E60\u573A\u5BFC\u51FA\u7684 JSON \u6587\u4EF6")}C.target.value=""},Pt("tryLot").onclick=()=>{let C=s.find(st=>st.kind==="ego"),N=s.filter(Ss),z=Gr(C,N);if(z){o=[N.find(st=>yi(C,st))||C],X(),x("\u8D77\u70B9"+z+"\uFF0C\u8BF7\u79FB\u5F00\u84DD\u8F66");return}let at=s.find(st=>st.target);if(at&&Math.min(...wn(at,ya))<-.001){x("\u76EE\u6807\u8F66\u4F4D\u8D85\u51FA\u573A\u5730\uFF0C\u8BF7\u79FB\u5230\u9EC4\u7EBF\u5185");return}if(at){let st=We(at,at.side||0,at.shift||0),U=wt("ego",st.x,st.z,at.t);if(Math.min(...wn(U,at))<-.001){o=[at],X(),x("\u76EE\u6807\u4F4D\u7F6E\u653E\u4E0D\u4E0B\u8F66\uFF0C\u8BF7\u8C03\u6574\u5C3A\u5BF8\u6216\u504F\u79FB\uFF0C\u6216\u53D6\u6D88\u76EE\u6807");return}let $=N.find(K=>yi(U,K));if($){o=[$],X(),x("\u76EE\u6807\u88AB"+gn[$.kind]+"\u5360\u7528\u3002\u79FB\u5F00\u5B83\u6216\u53D6\u6D88\u505C\u8F66\u76EE\u6807\u5373\u53EF\u81EA\u7531\u5F00");return}}try{let st=$r(s);I(),n(st),t.close()}catch(st){x("\u5E03\u5C40\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u5C3A\u5BF8"),console.error(st)}},new ResizeObserver(et).observe(e),C=>{L(),A(),r=qr(C),l=[],c=[],h=null,j("palette"),t.showModal(),Pt("palette").scrollTop=0,s=qr(r),o=[s.find(N=>N.kind==="ego")],Pt("lotName").value="\u6211\u7684\u7EC3\u4E60\u573A",p=1,g=0,v=4,k("pick"),X(!1)}}var Pt,qr,Yr,Zr,pr,xn,Jr,Lh,dr,Dh,Nh=pn(()=>{Vi();Pt=n=>document.getElementById(n),qr=structuredClone,{sin:Yr,cos:Zr,abs:pr,PI:xn,hypot:Jr,round:Lh}=Math,dr="parking.lots.1",Dh=["\u76F4\u7EBF\u5012\u8F66","\u659C\u5217\u8F66\u4F4D","\u7ACB\u67F1\u7A84\u5E93","\u8F66\u8EAB\u504F\u659C","\u53CD\u5411\u5165\u5E93","\u5C3D\u5934\u8F66\u4F4D","\u5706\u67F1\u8F66\u5E93","\u9632\u649E\u6869\u8F66\u4F4D","\u9760\u5899\u505C\u8F66"]});function Ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function hn(n,t,e){return Math.max(t,Math.min(e,n))}function Nd(n,t){return(n%t+t)%t}function Ia(n,t,e){return(1-e)*n+e*t}function mr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ln(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fd(){let n=Co("canvas");return n.style.display="block",n}function yr(n){n in qh||(qh[n]=!0,console.warn(n))}function Od(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function La(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ua(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qi.fromArray(n,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Kd(n,t,e,i,s,r,o,a){let l;if(t.side===Ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;po.copy(a),po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,co),n.getVertexPosition(l,ho),n.getVertexPosition(c,uo);let h=Kd(n,t,e,i,co,ho,uo,cu);if(h){let u=new G;Qi.getBarycoord(cu,co,ho,uo,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,u,new se)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new G,materialIndex:0};Qi.getNormal(co,ho,uo,p.normal),h.face=p,h.barycoord=u}return h}function Zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=Zs(n[e]);for(let s in i)t[s]=i[s]}return t}function jd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}function tf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function zg(n,t,e,i,s,r,o){let a=new Qt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1,x=g(S);x===null?d(a,l):x&&x.isColor&&(d(x,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===Ko)?(h===void 0&&(h=new Ye(new as(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Zs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(M.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Ji)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,(u!==x||p!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new Js(2,2),new An({name:"BackgroundMaterial",uniforms:Zs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,M){S.getRGB(xo,Qu(n)),i.buffers.color.setClear(xo.r,xo.g,xo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:v,addToRenderList:m}}function kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(y,D,k,V,X){let et=!1,W=u(V,k,D);r!==W&&(r=W,c(r.object)),et=f(y,V,k,X),et&&g(y,V,k,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,x(y,D,k,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,D,k){let V=k.wireframe===!0,X=i[y.id];X===void 0&&(X={},i[y.id]=X);let et=X[D.id];et===void 0&&(et={},X[D.id]=et);let W=et[V];return W===void 0&&(W=p(l()),et[V]=W),W}function p(y){let D=[],k=[],V=[];for(let X=0;X<e;X++)D[X]=0,k[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:V,object:y,attributes:{},index:null}}function f(y,D,k,V){let X=r.attributes,et=D.attributes,W=0,ot=k.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let xt=X[Z],Ct=et[Z];if(Ct===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),xt===void 0||xt.attribute!==Ct||Ct&&xt.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(y,D,k,V){let X={},et=D.attributes,W=0,ot=k.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let xt=et[Z];xt===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor));let Ct={};Ct.attribute=xt,xt&&xt.data&&(Ct.data=xt.data),X[Z]=Ct,W++}r.attributes=X,r.attributesNum=W,r.index=V}function v(){let y=r.newAttributes;for(let D=0,k=y.length;D<k;D++)y[D]=0}function m(y){d(y,0)}function d(y,D){let k=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;k[y]=1,V[y]===0&&(n.enableVertexAttribArray(y),V[y]=1),X[y]!==D&&(n.vertexAttribDivisor(y,D),X[y]=D)}function S(){let y=r.newAttributes,D=r.enabledAttributes;for(let k=0,V=D.length;k<V;k++)D[k]!==y[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function M(y,D,k,V,X,et,W){W===!0?n.vertexAttribIPointer(y,D,k,X,et):n.vertexAttribPointer(y,D,k,V,X,et)}function x(y,D,k,V){v();let X=V.attributes,et=k.getAttributes(),W=D.defaultAttributeValues;for(let ot in et){let Z=et[ot];if(Z.location>=0){let pt=X[ot];if(pt===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),pt!==void 0){let xt=pt.normalized,Ct=pt.itemSize,Vt=t.get(pt);if(Vt===void 0)continue;let jt=Vt.buffer,j=Vt.type,C=Vt.bytesPerElement,N=j===n.INT||j===n.UNSIGNED_INT||pt.gpuType===Sc;if(pt.isInterleavedBufferAttribute){let z=pt.data,at=z.stride,st=pt.offset;if(z.isInstancedInterleavedBuffer){for(let U=0;U<Z.locationSize;U++)d(Z.location+U,z.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let U=0;U<Z.locationSize;U++)m(Z.location+U);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let U=0;U<Z.locationSize;U++)M(Z.location+U,Ct/Z.locationSize,j,xt,at*C,(st+Ct/Z.locationSize*U)*C,N)}else{if(pt.isInstancedBufferAttribute){for(let z=0;z<Z.locationSize;z++)d(Z.location+z,pt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let z=0;z<Z.locationSize;z++)m(Z.location+z);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let z=0;z<Z.locationSize;z++)M(Z.location+z,Ct/Z.locationSize,j,xt,Ct*C,Ct/Z.locationSize*z*C,N)}}else if(W!==void 0){let xt=W[ot];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Z.location,xt);break;case 3:n.vertexAttrib3fv(Z.location,xt);break;case 4:n.vertexAttrib4fv(Z.location,xt);break;default:n.vertexAttrib1fv(Z.location,xt)}}}}S()}function L(){I();for(let y in i){let D=i[y];for(let k in D){let V=D[k];for(let X in V)h(V[X].object),delete V[X];delete D[k]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let D=i[y.id];for(let k in D){let V=D[k];for(let X in V)h(V[X].object),delete V[X];delete D[k]}delete i[y.id]}function R(y){for(let D in i){let k=i[D];if(k[y.id]===void 0)continue;let V=k[y.id];for(let X in V)h(V[X].object),delete V[X];delete k[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Vg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function Gg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,M=S*4,x=d.clippingState||null;l.value=x,x=h(g,p,M,f);for(let L=0;L!==M;++L)x[L]=e[L];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=f+v*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,x=f;M!==v;++M,x+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Wg(n){let t=new WeakMap;function e(o,a){return a===dl?o.mapping=Ws:a===pl&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dl||a===pl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Xg(n){let t=[],e=[],i=[],s=n,r=n-Bs+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Bs?l=fu[o-n+Bs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,d=1,S=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,I=A>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(w,v*g*A),M.set(p,m*g*A);let y=[A,A,A,A,A,A];x.set(y,d*g*A)}let L=new un;L.setAttribute("position",new ke(S,v)),L.setAttribute("uv",new ke(M,m)),L.setAttribute("faceIndex",new ke(x,d)),t.push(L),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mu(n,t,e){let i=new hi(n,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qg(n,t,e){let i=new Float32Array(ts),s=new G(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function gu(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function xu(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function Yg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dl||l===pl,h=l===Ws||l===Xs;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Oo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Oo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Zg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jg(n,t,e,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let M=0,x=S.length;M<x;M+=3){let L=S[M+0],A=S[M+1],R=S[M+2];p.push(L,A,A,R,R,L)}}else if(g!==void 0){let S=g.array;v=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let L=M+0,A=M+1,R=M+2;p.push(L,A,A,R,R,L)}}else return;let m=new(Ku(p)?Do:Lo)(p,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $g(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*o,g),e.update(f,i,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,i,1)}function u(p,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,v,0,g);let d=0;for(let S=0;S<g;S++)d+=f[S]*v[S];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jg(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,L=1;x>t.maxTextureSize&&(L=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*L*4*u),R=new Io(A,x,L,u);R.type=oi,R.needsUpdate=!0;let I=M*4;for(let y=0;y<u;y++){let D=m[y],k=d[y],V=S[y],X=x*L*4*y;for(let et=0;et<D.count;et++){let W=et*I;f===!0&&(s.fromBufferAttribute(D,et),A[X+W+0]=s.x,A[X+W+1]=s.y,A[X+W+2]=s.z,A[X+W+3]=0),g===!0&&(s.fromBufferAttribute(k,et),A[X+W+4]=s.x,A[X+W+5]=s.y,A[X+W+6]=s.z,A[X+W+7]=0),v===!0&&(s.fromBufferAttribute(V,et),A[X+W+8]=s.x,A[X+W+9]=s.y,A[X+W+10]=s.z,A[X+W+11]=V.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new se(x,L)},i.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Qg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function Qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function t0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function e0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function i0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function s0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;bu.set(i),n.uniformMatrix2fv(this.addr,!1,bu),Oe(e,i)}}function r0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Su.set(i),n.uniformMatrix3fv(this.addr,!1,Su),Oe(e,i)}}function o0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Mu.set(i),n.uniformMatrix4fv(this.addr,!1,Mu),Oe(e,i)}}function a0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function h0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function u0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function p0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function m0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_u.compareFunction=$u,r=_u):r=ef,e.setTexture2D(t||r,s)}function g0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sf,s)}function x0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||rf,s)}function _0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nf,s)}function v0(n){switch(n){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return f0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(n,t){n.uniform1fv(this.addr,t)}function M0(n,t){let e=Qs(t,this.size,2);n.uniform2fv(this.addr,e)}function S0(n,t){let e=Qs(t,this.size,3);n.uniform3fv(this.addr,e)}function b0(n,t){let e=Qs(t,this.size,4);n.uniform4fv(this.addr,e)}function w0(n,t){let e=Qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function E0(n,t){let e=Qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T0(n,t){let e=Qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A0(n,t){n.uniform1iv(this.addr,t)}function C0(n,t){n.uniform2iv(this.addr,t)}function R0(n,t){n.uniform3iv(this.addr,t)}function I0(n,t){n.uniform4iv(this.addr,t)}function P0(n,t){n.uniform1uiv(this.addr,t)}function L0(n,t){n.uniform2uiv(this.addr,t)}function D0(n,t){n.uniform3uiv(this.addr,t)}function U0(n,t){n.uniform4uiv(this.addr,t)}function N0(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ef,r[o])}function F0(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sf,r[o])}function O0(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rf,r[o])}function B0(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nf,r[o])}function z0(n){switch(n){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return w0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return I0;case 5125:return P0;case 36294:return L0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function wu(n,t){n.seq.push(t),n.map[t.id]=t}function k0(n,t,e){let i=n.name,s=i.length;for(nl.lastIndex=0;;){let r=nl.exec(i),o=nl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new Kl(a,n,t):new jl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ql(a),wu(e,u)),e=u}}}function Eu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function G0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function W0(n){oe._getMatrix(Tu,oe.workingColorSpace,n);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case jo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Au(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+G0(n.getShaderSource(t),o)}else return s}function X0(n,t){let e=W0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q0(n,t){let e;switch(t){case xd:e="Linear";break;case _d:e="Reinhard";break;case vd:e="Cineon";break;case yd:e="ACESFilmic";break;case Sd:e="AgX";break;case bd:e="Neutral";break;case Md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Y0(){oe.getLuminanceCoefficients(vo);let n=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function J0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Mr(n){return n!==""}function Cu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function tc(n){return n.replace(K0,Q0)}function Q0(n,t){let e=Jt[t];if(e===void 0){let i=j0.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}function Iu(n){return n.replace(tx,ex)}function ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function nx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$o?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function ix(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case md:t="ENVMAP_BLENDING_MIX";break;case gd:t="ENVMAP_BLENDING_ADD";break}return t}function ox(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ax(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nx(e),c=ix(e),h=sx(e),u=rx(e),p=ox(e),f=Z0(e),g=J0(r),v=s.createProgram(),m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),d.length>0&&(d+=`
`)):(m=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),d=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,X0("linearToOutputTexel",e.outputColorSpace),Y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=tc(o),o=Cu(o,e),o=Ru(o,e),a=tc(a),a=Cu(a,e),a=Ru(a,e),o=Iu(o),a=Iu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=S+m+o,x=S+d+a,L=Eu(s,s.VERTEX_SHADER,M),A=Eu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(D){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(L).trim(),X=s.getShaderInfoLog(A).trim(),et=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,A);else{let ot=Au(s,L,"vertex"),Z=Au(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+ot+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||X==="")&&(W=!1);W&&(D.diagnostics={runnable:et,programLog:k,vertexShader:{log:V,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(L),s.deleteShader(A),I=new Hs(s,v),w=$0(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,V0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}function cx(n,t,e,i,s,r,o){let a=new Po,l=new ec,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,D,k,V){let X=k.fog,et=V.geometry,W=w.isMeshStandardMaterial?k.environment:null,ot=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),Z=ot&&ot.mapping===Ko?ot.image.height:null,pt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let xt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ct=xt!==void 0?xt.length:0,Vt=0;et.morphAttributes.position!==void 0&&(Vt=1),et.morphAttributes.normal!==void 0&&(Vt=2),et.morphAttributes.color!==void 0&&(Vt=3);let jt,j,C,N;if(pt){let ue=Zn[pt];jt=ue.vertexShader,j=ue.fragmentShader}else jt=w.vertexShader,j=w.fragmentShader,l.update(w),C=l.getVertexShaderID(w),N=l.getFragmentShaderID(w);let z=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),st=V.isInstancedMesh===!0,U=V.isBatchedMesh===!0,$=!!w.map,K=!!w.matcap,nt=!!ot,P=!!w.aoMap,St=!!w.lightMap,ft=!!w.bumpMap,Rt=!!w.normalMap,Et=!!w.displacementMap,Bt=!!w.emissiveMap,ut=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,H=w.clearcoat>0,tt=w.dispersion>0,rt=w.iridescence>0,Q=w.sheen>0,Lt=w.transmission>0,ct=_&&!!w.anisotropyMap,dt=H&&!!w.clearcoatMap,zt=H&&!!w.clearcoatNormalMap,lt=H&&!!w.clearcoatRoughnessMap,_t=rt&&!!w.iridescenceMap,It=rt&&!!w.iridescenceThicknessMap,kt=Q&&!!w.sheenColorMap,Tt=Q&&!!w.sheenRoughnessMap,ie=!!w.specularMap,Zt=!!w.specularColorMap,me=!!w.specularIntensityMap,F=Lt&&!!w.transmissionMap,vt=Lt&&!!w.thicknessMap,J=!!w.gradientMap,it=!!w.alphaMap,bt=w.alphaTest>0,yt=!!w.alphaHash,Wt=!!w.extensions,Te=Ri;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=n.toneMapping);let Ge={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:j,defines:w.defines,customVertexShaderID:C,customFragmentShaderID:N,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:U,batchingColor:U&&V._colorsTexture!==null,instancing:st,instancingColor:st&&V.instanceColor!==null,instancingMorph:st&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:js,alphaToCoverage:!!w.alphaToCoverage,map:$,matcap:K,envMap:nt,envMapMode:nt&&ot.mapping,envMapCubeUVHeight:Z,aoMap:P,lightMap:St,bumpMap:ft,normalMap:Rt,displacementMap:p&&Et,emissiveMap:Bt,normalMapObjectSpace:Rt&&w.normalMapType===Ad,normalMapTangentSpace:Rt&&w.normalMapType===Ju,metalnessMap:ut,roughnessMap:E,anisotropy:_,anisotropyMap:ct,clearcoat:H,clearcoatMap:dt,clearcoatNormalMap:zt,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:rt,iridescenceMap:_t,iridescenceThicknessMap:It,sheen:Q,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:ie,specularColorMap:Zt,specularIntensityMap:me,transmission:Lt,transmissionMap:F,thicknessMap:vt,gradientMap:J,opaque:w.transparent===!1&&w.blending===zs&&w.alphaToCoverage===!1,alphaMap:it,alphaTest:bt,alphaHash:yt,combine:w.combine,mapUv:$&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:St&&v(w.lightMap.channel),bumpMapUv:ft&&v(w.bumpMap.channel),normalMapUv:Rt&&v(w.normalMap.channel),displacementMapUv:Et&&v(w.displacementMap.channel),emissiveMapUv:Bt&&v(w.emissiveMap.channel),metalnessMapUv:ut&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:dt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(w.sheenRoughnessMap.channel),specularMapUv:ie&&v(w.specularMap.channel),specularColorMapUv:Zt&&v(w.specularColorMap.channel),specularIntensityMapUv:me&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:vt&&v(w.thicknessMap.channel),alphaMapUv:it&&v(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Rt||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!et.attributes.uv&&($||it),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:V.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:$&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||U)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function d(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(y,w),M(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let y=g[w.type],D;if(y){let k=Zn[y];D=Qd.clone(k.uniforms)}else D=w.uniforms;return D}function L(w,y){let D;for(let k=0,V=h.length;k<V;k++){let X=h[k];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new ax(n,y,w,r),h.push(D)),D}function A(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function hx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Du(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,f,g,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,p,f,g,v,m){let d=o(u,p,f,g,v,m);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,g,v,m){let d=o(u,p,f,g,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||ux),i.length>1&&i.sort(p||Lu),s.length>1&&s.sort(p||Lu)}function h(){for(let u=t,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Du,n.set(i,[o])):s>=r.length?(o=new Du,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Qt};break;case"SpotLight":e={position:new G,direction:new G,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function gx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xx(n){let t=new dx,e=px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Re,o=new Re;function a(c){let h=0,u=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,S=0,M=0,x=0,L=0,A=0,R=0;c.sort(gx);for(let w=0,y=c.length;w<y;w++){let D=c[w],k=D.color,V=D.intensity,X=D.distance,et=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*V,u+=k.g*V,p+=k.b*V;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],V);R++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ot=D.shadow,Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=et,i.directionalShadowMatrix[f]=D.shadow.matrix,S++}i.directional[f]=W,f++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(k).multiplyScalar(V),W.distance=X,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[v]=W;let ot=D.shadow;if(D.map&&(i.spotLightMap[L]=D.map,L++,ot.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[v]=ot.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=et,x++}v++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(k).multiplyScalar(V),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=W,m++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let ot=D.shadow,Z=e.get(D);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,Z.shadowCameraNear=ot.camera.near,Z.shadowCameraFar=ot.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=W,g++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(V),W.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[d]=W,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==L||I.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=L,I.numLightProbes=R,i.version=mx++)}function l(c,h){let u=0,p=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let M=c[d];if(M.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Uu(n){let t=new xx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _x(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uu(n),t.set(s,[a])):r>=o.length?(a=new Uu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function Mx(n,t,e){let i=new Er,s=new se,r=new se,o=new Ae,a=new ic({depthPacking:Td}),l=new sc,c={},h=e.maxTextureSize,u={[Ii]:Ze,[Ze]:Ii,[Bn]:Bn},p=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:vx,fragmentShader:yx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let d=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ci),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=d!==ri&&this.type===ri,X=d===ri&&this.type!==ri;for(let et=0,W=A.length;et<W;et++){let ot=A[et],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();if(s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y)),Z.map===null||V===!0||X===!0){let Ct=this.type!==ri?{minFilter:kn,magFilter:kn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new hi(s.x,s.y,Ct),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xt=Z.getViewportCount();for(let Ct=0;Ct<xt;Ct++){let Vt=Z.getViewport(Ct);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(o),Z.updateMatrices(ot,Ct),i=Z.getFrustum(),x(R,I,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===ri&&S(Z,I),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,D)};function S(A,R){let I=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hi(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,I,p,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,I,f,v,null)}function M(A,R,I,w){let y=null,D=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)y=D;else if(y=I.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=y.uuid,V=R.uuid,X=c[k];X===void 0&&(X={},c[k]=X);let et=X[V];et===void 0&&(et=y.clone(),X[V]=et,R.addEventListener("dispose",L)),y=et}if(y.visible=R.visible,y.wireframe=R.wireframe,w===ri?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=I}return y}function x(A,R,I,w,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let V=t.update(A),X=A.material;if(Array.isArray(X)){let et=V.groups;for(let W=0,ot=et.length;W<ot;W++){let Z=et[W],pt=X[Z.materialIndex];if(pt&&pt.visible){let xt=M(A,pt,w,y);A.onBeforeShadow(n,A,R,I,V,xt,Z),n.renderBufferDirect(I,null,V,xt,A,Z),A.onAfterShadow(n,A,R,I,V,xt,Z)}}}else if(X.visible){let et=M(A,X,w,y);A.onBeforeShadow(n,A,R,I,V,et,null),n.renderBufferDirect(I,null,V,et,A,null),A.onAfterShadow(n,A,R,I,V,et,null)}}let k=A.children;for(let V=0,X=k.length;V<X;V++)x(k[V],R,I,w,y)}function L(A){A.target.removeEventListener("dispose",L);for(let I in c){let w=c[I],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}function bx(n,t){function e(){let F=!1,vt=new Ae,J=null,it=new Ae(0,0,0,0);return{setMask:function(bt){J!==bt&&!F&&(n.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){F=bt},setClear:function(bt,yt,Wt,Te,Ge){Ge===!0&&(bt*=Te,yt*=Te,Wt*=Te),vt.set(bt,yt,Wt,Te),it.equals(vt)===!1&&(n.clearColor(bt,yt,Wt,Te),it.copy(vt))},reset:function(){F=!1,J=null,it.set(-1,0,0,0)}}}function i(){let F=!1,vt=!1,J=null,it=null,bt=null;return{setReversed:function(yt){if(vt!==yt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Te=bt;bt=null,this.setClear(Te)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?z(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(yt){J!==yt&&!F&&(n.depthMask(yt),J=yt)},setFunc:function(yt){if(vt&&(yt=Sx[yt]),it!==yt){switch(yt){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=yt}},setLocked:function(yt){F=yt},setClear:function(yt){bt!==yt&&(vt&&(yt=1-yt),n.clearDepth(yt),bt=yt)},reset:function(){F=!1,J=null,it=null,bt=null,vt=!1}}}function s(){let F=!1,vt=null,J=null,it=null,bt=null,yt=null,Wt=null,Te=null,Ge=null;return{setTest:function(ue){F||(ue?z(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!F&&(n.stencilMask(ue),vt=ue)},setFunc:function(ue,Pn,jn){(J!==ue||it!==Pn||bt!==jn)&&(n.stencilFunc(ue,Pn,jn),J=ue,it=Pn,bt=jn)},setOp:function(ue,Pn,jn){(yt!==ue||Wt!==Pn||Te!==jn)&&(n.stencilOp(ue,Pn,jn),yt=ue,Wt=Pn,Te=jn)},setLocked:function(ue){F=ue},setClear:function(ue){Ge!==ue&&(n.clearStencil(ue),Ge=ue)},reset:function(){F=!1,vt=null,J=null,it=null,bt=null,yt=null,Wt=null,Te=null,Ge=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,S=null,M=null,x=null,L=null,A=null,R=new Qt(0,0,0),I=0,w=!1,y=null,D=null,k=null,V=null,X=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ot=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ot>=2);let pt=null,xt={},Ct=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),jt=new Ae().fromArray(Ct),j=new Ae().fromArray(Vt);function C(F,vt,J,it){let bt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(F,yt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<J;Wt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(vt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return yt}let N={};N[n.TEXTURE_2D]=C(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=C(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=C(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=C(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(Gs),ft(!1),Rt(Fh),z(n.CULL_FACE),P(Ci);function z(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function at(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function st(F,vt){return u[F]!==vt?(n.bindFramebuffer(F,vt),u[F]=vt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function U(F,vt){let J=f,it=!1;if(F){J=p.get(vt),J===void 0&&(J=[],p.set(vt,J));let bt=F.textures;if(J.length!==bt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Wt=bt.length;yt<Wt;yt++)J[yt]=n.COLOR_ATTACHMENT0+yt;J.length=bt.length,it=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,it=!0);it&&n.drawBuffers(J)}function $(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let K={[ji]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};K[td]=n.MIN,K[ed]=n.MAX;let nt={[nd]:n.ZERO,[id]:n.ONE,[sd]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[hd]:n.SRC_ALPHA_SATURATE,[ld]:n.DST_COLOR,[od]:n.DST_ALPHA,[rd]:n.ONE_MINUS_SRC_COLOR,[rl]:n.ONE_MINUS_SRC_ALPHA,[cd]:n.ONE_MINUS_DST_COLOR,[ad]:n.ONE_MINUS_DST_ALPHA,[ud]:n.CONSTANT_COLOR,[fd]:n.ONE_MINUS_CONSTANT_COLOR,[dd]:n.CONSTANT_ALPHA,[pd]:n.ONE_MINUS_CONSTANT_ALPHA};function P(F,vt,J,it,bt,yt,Wt,Te,Ge,ue){if(F===Ci){v===!0&&(at(n.BLEND),v=!1);return}if(v===!1&&(z(n.BLEND),v=!0),F!==Kf){if(F!==m||ue!==w){if((d!==ji||x!==ji)&&(n.blendEquation(n.FUNC_ADD),d=ji,x=ji),ue)switch(F){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,L=null,A=null,R.set(0,0,0),I=0,m=F,w=ue}return}bt=bt||vt,yt=yt||J,Wt=Wt||it,(vt!==d||bt!==x)&&(n.blendEquationSeparate(K[vt],K[bt]),d=vt,x=bt),(J!==S||it!==M||yt!==L||Wt!==A)&&(n.blendFuncSeparate(nt[J],nt[it],nt[yt],nt[Wt]),S=J,M=it,L=yt,A=Wt),(Te.equals(R)===!1||Ge!==I)&&(n.blendColor(Te.r,Te.g,Te.b,Ge),R.copy(Te),I=Ge),m=F,w=!1}function St(F,vt){F.side===Bn?at(n.CULL_FACE):z(n.CULL_FACE);let J=F.side===Ze;vt&&(J=!J),ft(J),F.blending===zs&&F.transparent===!1?P(Ci):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let it=F.stencilWrite;a.setTest(it),it&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function Rt(F){F!==Zf?(z(n.CULL_FACE),F!==D&&(F===Fh?n.cullFace(n.BACK):F===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),D=F}function Et(F){F!==k&&(W&&n.lineWidth(F),k=F)}function Bt(F,vt,J){F?(z(n.POLYGON_OFFSET_FILL),(V!==vt||X!==J)&&(n.polygonOffset(vt,J),V=vt,X=J)):at(n.POLYGON_OFFSET_FILL)}function ut(F){F?z(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function E(F){F===void 0&&(F=n.TEXTURE0+et-1),pt!==F&&(n.activeTexture(F),pt=F)}function _(F,vt,J){J===void 0&&(pt===null?J=n.TEXTURE0+et-1:J=pt);let it=xt[J];it===void 0&&(it={type:void 0,texture:void 0},xt[J]=it),(it.type!==F||it.texture!==vt)&&(pt!==J&&(n.activeTexture(J),pt=J),n.bindTexture(F,vt||N[F]),it.type=F,it.texture=vt)}function H(){let F=xt[pt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){jt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function Tt(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function ie(F,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let it=J.get(F);it===void 0&&(it=n.getUniformBlockIndex(vt,F.name),J.set(F,it))}function Zt(F,vt){let it=c.get(vt).get(F);l.get(vt)!==it&&(n.uniformBlockBinding(vt,it,F.__bindingPointIndex),l.set(vt,it))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pt=null,xt={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,S=null,M=null,x=null,L=null,A=null,R=new Qt(0,0,0),I=0,w=!1,y=null,D=null,k=null,V=null,X=null,jt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:at,bindFramebuffer:st,drawBuffers:U,useProgram:$,setBlending:P,setMaterial:St,setFlipSided:ft,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:Bt,setScissorTest:ut,activeTexture:E,bindTexture:_,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:_t,texImage3D:It,updateUBOMapping:ie,uniformBlockBinding:Zt,texStorage2D:zt,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Lt,compressedTexSubImage2D:ct,compressedTexSubImage3D:dt,scissor:kt,viewport:Tt,reset:me}}function Nu(n,t,e,i){let s=wx(i);switch(e){case Hu:return n*t;case Wu:return n*t;case Xu:return n*t*2;case qu:return n*t/s.components*s.byteLength;case Ec:return n*t/s.components*s.byteLength;case Yu:return n*t*2/s.components*s.byteLength;case Tc:return n*t*2/s.components*s.byteLength;case Gu:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Ac:return n*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:case yl:return Math.max(n,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(n,8)*Math.max(t,8)/2;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Bl:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zu:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wx(n){switch(n){case ci:case zu:return{byteLength:1,components:1};case br:case ku:case Tr:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case is:case Sc:case oi:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ex(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):Co("canvas")}function v(E,_,H){let tt=1,rt=ut(E);if((rt.width>H||rt.height>H)&&(tt=H/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(tt*rt.width),Lt=Math.floor(tt*rt.height);u===void 0&&(u=g(Q,Lt));let ct=_?g(Q,Lt):u;return ct.width=Q,ct.height=Lt,ct.getContext("2d").drawImage(E,0,0,Q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Lt+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){n.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,_,H,tt,rt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=_;if(_===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),_===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),_===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),_===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),_===n.RGBA){let Lt=rt?jo:oe.getTransfer(tt);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Lt===fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(E,_){let H;return E?_===null||_===is||_===qs?H=n.DEPTH24_STENCIL8:_===oi?H=n.DEPTH32F_STENCIL8:_===br&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===is||_===qs?H=n.DEPTH_COMPONENT24:_===oi?H=n.DEPTH_COMPONENT32F:_===br&&(H=n.DEPTH_COMPONENT16),H}function L(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==kn&&E.minFilter!==Jn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function A(E){let _=E.target;_.removeEventListener("dispose",A),I(_),_.isVideoTexture&&h.delete(_)}function R(E){let _=E.target;_.removeEventListener("dispose",R),y(_)}function I(E){let _=i.get(E);if(_.__webglInit===void 0)return;let H=E.source,tt=p.get(H);if(tt){let rt=tt[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(E),Object.keys(tt).length===0&&p.delete(H)}i.remove(E)}function w(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let H=E.source,tt=p.get(H);delete tt[_.__cacheKey],o.memory.textures--}function y(E){let _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(_.__webglFramebuffer[tt]))for(let rt=0;rt<_.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(_.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(_.__webglFramebuffer[tt]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[tt])}else{if(Array.isArray(_.__webglFramebuffer))for(let tt=0;tt<_.__webglFramebuffer.length;tt++)n.deleteFramebuffer(_.__webglFramebuffer[tt]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let tt=0;tt<_.__webglColorRenderbuffer.length;tt++)_.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[tt]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let H=E.textures;for(let tt=0,rt=H.length;tt<rt;tt++){let Q=i.get(H[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(H[tt])}i.remove(E)}let D=0;function k(){D=0}function V(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function X(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function et(E,_){let H=i.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,E,_);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+_)}function W(E,_){let H=i.get(E);if(E.version>0&&H.__version!==E.version){j(H,E,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+_)}function ot(E,_){let H=i.get(E);if(E.version>0&&H.__version!==E.version){j(H,E,_);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+_)}function Z(E,_){let H=i.get(E);if(E.version>0&&H.__version!==E.version){C(H,E,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+_)}let pt={[ml]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},xt={[kn]:n.NEAREST,[wd]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},Ct={[Cd]:n.NEVER,[Ud]:n.ALWAYS,[Rd]:n.LESS,[$u]:n.LEQUAL,[Id]:n.EQUAL,[Dd]:n.GEQUAL,[Pd]:n.GREATER,[Ld]:n.NOTEQUAL};function Vt(E,_){if(_.type===oi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Jn||_.magFilter===Aa||_.magFilter===jr||_.magFilter===ns||_.minFilter===Jn||_.minFilter===Aa||_.minFilter===jr||_.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,pt[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,pt[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,pt[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,xt[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,xt[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===kn||_.minFilter!==jr&&_.minFilter!==ns||_.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function jt(E,_){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",A));let tt=_.source,rt=p.get(tt);rt===void 0&&(rt={},p.set(tt,rt));let Q=X(_);if(Q!==E.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[Q].usedTimes++;let Lt=rt[E.__cacheKey];Lt!==void 0&&(rt[E.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(_)),E.__cacheKey=Q,E.__webglTexture=rt[Q].texture}return H}function j(E,_,H){let tt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=n.TEXTURE_3D);let rt=jt(E,_),Q=_.source;e.bindTexture(tt,E.__webglTexture,n.TEXTURE0+H);let Lt=i.get(Q);if(Q.version!==Lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+H);let ct=oe.getPrimaries(oe.workingColorSpace),dt=_.colorSpace===Ai?null:oe.getPrimaries(_.colorSpace),zt=_.colorSpace===Ai||ct===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let lt=v(_.image,!1,s.maxTextureSize);lt=Bt(_,lt);let _t=r.convert(_.format,_.colorSpace),It=r.convert(_.type),kt=M(_.internalFormat,_t,It,_.colorSpace,_.isVideoTexture);Vt(tt,_);let Tt,ie=_.mipmaps,Zt=_.isVideoTexture!==!0,me=Lt.__version===void 0||rt===!0,F=Q.dataReady,vt=L(_,lt);if(_.isDepthTexture)kt=x(_.format===Ys,_.type),me&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,_t,It,null));else if(_.isDataTexture)if(ie.length>0){Zt&&me&&e.texStorage2D(n.TEXTURE_2D,vt,kt,ie[0].width,ie[0].height);for(let J=0,it=ie.length;J<it;J++)Tt=ie[J],Zt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,It,Tt.data):e.texImage2D(n.TEXTURE_2D,J,kt,Tt.width,Tt.height,0,_t,It,Tt.data);_.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(n.TEXTURE_2D,vt,kt,lt.width,lt.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,_t,It,lt.data)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,_t,It,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,kt,ie[0].width,ie[0].height,lt.depth);for(let J=0,it=ie.length;J<it;J++)if(Tt=ie[J],_.format!==zn)if(_t!==null)if(Zt){if(F)if(_.layerUpdates.size>0){let bt=Nu(Tt.width,Tt.height,_.format,_.type);for(let yt of _.layerUpdates){let Wt=Tt.data.subarray(yt*bt/Tt.data.BYTES_PER_ELEMENT,(yt+1)*bt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,yt,Tt.width,Tt.height,1,_t,Wt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,lt.depth,_t,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,kt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,lt.depth,_t,It,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,kt,Tt.width,Tt.height,lt.depth,0,_t,It,Tt.data)}else{Zt&&me&&e.texStorage2D(n.TEXTURE_2D,vt,kt,ie[0].width,ie[0].height);for(let J=0,it=ie.length;J<it;J++)Tt=ie[J],_.format!==zn?_t!==null?Zt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,_t,It,Tt.data):e.texImage2D(n.TEXTURE_2D,J,kt,Tt.width,Tt.height,0,_t,It,Tt.data)}else if(_.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,kt,lt.width,lt.height,lt.depth),F)if(_.layerUpdates.size>0){let J=Nu(lt.width,lt.height,_.format,_.type);for(let it of _.layerUpdates){let bt=lt.data.subarray(it*J/lt.data.BYTES_PER_ELEMENT,(it+1)*J/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,_t,It,bt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,It,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,_t,It,lt.data);else if(_.isData3DTexture)Zt?(me&&e.texStorage3D(n.TEXTURE_3D,vt,kt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,It,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,_t,It,lt.data);else if(_.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(n.TEXTURE_2D,vt,kt,lt.width,lt.height);else{let J=lt.width,it=lt.height;for(let bt=0;bt<vt;bt++)e.texImage2D(n.TEXTURE_2D,bt,kt,J,it,0,_t,It,null),J>>=1,it>>=1}}else if(ie.length>0){if(Zt&&me){let J=ut(ie[0]);e.texStorage2D(n.TEXTURE_2D,vt,kt,J.width,J.height)}for(let J=0,it=ie.length;J<it;J++)Tt=ie[J],Zt?F&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,_t,It,Tt):e.texImage2D(n.TEXTURE_2D,J,kt,_t,It,Tt);_.generateMipmaps=!1}else if(Zt){if(me){let J=ut(lt);e.texStorage2D(n.TEXTURE_2D,vt,kt,J.width,J.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,It,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,_t,It,lt);m(_)&&d(tt),Lt.__version=Q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function C(E,_,H){if(_.image.length!==6)return;let tt=jt(E,_),rt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let Q=i.get(rt);if(rt.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+H);let Lt=oe.getPrimaries(oe.workingColorSpace),ct=_.colorSpace===Ai?null:oe.getPrimaries(_.colorSpace),dt=_.colorSpace===Ai||Lt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let zt=_.isCompressedTexture||_.image[0].isCompressedTexture,lt=_.image[0]&&_.image[0].isDataTexture,_t=[];for(let it=0;it<6;it++)!zt&&!lt?_t[it]=v(_.image[it],!0,s.maxCubemapSize):_t[it]=lt?_.image[it].image:_.image[it],_t[it]=Bt(_,_t[it]);let It=_t[0],kt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),ie=M(_.internalFormat,kt,Tt,_.colorSpace),Zt=_.isVideoTexture!==!0,me=Q.__version===void 0||tt===!0,F=rt.dataReady,vt=L(_,It);Vt(n.TEXTURE_CUBE_MAP,_);let J;if(zt){Zt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,ie,It.width,It.height);for(let it=0;it<6;it++){J=_t[it].mipmaps;for(let bt=0;bt<J.length;bt++){let yt=J[bt];_.format!==zn?kt!==null?Zt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,ie,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,yt.width,yt.height,kt,Tt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,ie,yt.width,yt.height,0,kt,Tt,yt.data)}}}else{if(J=_.mipmaps,Zt&&me){J.length>0&&vt++;let it=ut(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,ie,it.width,it.height)}for(let it=0;it<6;it++)if(lt){Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t[it].width,_t[it].height,kt,Tt,_t[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,_t[it].width,_t[it].height,0,kt,Tt,_t[it].data);for(let bt=0;bt<J.length;bt++){let Wt=J[bt].image[it].image;Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Wt.width,Wt.height,kt,Tt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,ie,Wt.width,Wt.height,0,kt,Tt,Wt.data)}}else{Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,kt,Tt,_t[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,kt,Tt,_t[it]);for(let bt=0;bt<J.length;bt++){let yt=J[bt];Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,kt,Tt,yt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,ie,kt,Tt,yt.image[it])}}}m(_)&&d(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function N(E,_,H,tt,rt,Q){let Lt=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),dt=M(H.internalFormat,Lt,ct,H.colorSpace),zt=i.get(_),lt=i.get(H);if(lt.__renderTarget=_,!zt.__hasExternalTextures){let _t=Math.max(1,_.width>>Q),It=Math.max(1,_.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,dt,_t,It,_.depth,0,Lt,ct,null):e.texImage2D(rt,Q,dt,_t,It,0,Lt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Rt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,lt.__webglTexture,0,ft(_)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,lt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(E,_,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let tt=_.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Q=x(_.stencilBuffer,rt),Lt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=ft(_);Rt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Q,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,E)}else{let tt=_.textures;for(let rt=0;rt<tt.length;rt++){let Q=tt[rt],Lt=r.convert(Q.format,Q.colorSpace),ct=r.convert(Q.type),dt=M(Q.internalFormat,Lt,ct,Q.colorSpace),zt=ft(_);H&&Rt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,dt,_.width,_.height):Rt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,dt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,dt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(_.depthTexture);tt.__renderTarget=_,(!tt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let rt=tt.__webglTexture,Q=ft(_);if(_.depthTexture.format===ks)Rt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(_.depthTexture.format===Ys)Rt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(E){let _=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=tt}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");at(_.__webglFramebuffer,E)}else if(H){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=n.createRenderbuffer(),z(_.__webglDepthbuffer[tt],E,!1);else{let rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),z(_.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function U(E,_,H){let tt=i.get(E);_!==void 0&&N(tt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&st(E)}function $(E){let _=E.texture,H=i.get(E),tt=i.get(_);E.addEventListener("dispose",R);let rt=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Lt=rt.length>1;if(Lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=_.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let dt=0;dt<_.mipmaps.length;dt++)H.__webglFramebuffer[ct][dt]=n.createFramebuffer()}else H.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<_.mipmaps.length;ct++)H.__webglFramebuffer[ct]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ct=0,dt=rt.length;ct<dt;ct++){let zt=i.get(rt[ct]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Rt(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<rt.length;ct++){let dt=rt[ct];H.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);let zt=r.convert(dt.format,dt.colorSpace),lt=r.convert(dt.type),_t=M(dt.internalFormat,zt,lt,dt.colorSpace,E.isXRRenderTarget===!0),It=ft(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,_t,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),z(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,_);for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)N(H.__webglFramebuffer[ct][dt],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else N(H.__webglFramebuffer[ct],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(_)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ct=0,dt=rt.length;ct<dt;ct++){let zt=rt[ct],lt=i.get(zt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),Vt(n.TEXTURE_2D,zt),N(H.__webglFramebuffer,E,zt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),m(zt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,tt.__webglTexture),Vt(ct,_),_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)N(H.__webglFramebuffer[dt],E,_,n.COLOR_ATTACHMENT0,ct,dt);else N(H.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,ct,0);m(_)&&d(ct),e.unbindTexture()}E.depthBuffer&&st(E)}function K(E){let _=E.textures;for(let H=0,tt=_.length;H<tt;H++){let rt=_[H];if(m(rt)){let Q=S(E),Lt=i.get(rt).__webglTexture;e.bindTexture(Q,Lt),d(Q),e.unbindTexture()}}}let nt=[],P=[];function St(E){if(E.samples>0){if(Rt(E)===!1){let _=E.textures,H=E.width,tt=E.height,rt=n.COLOR_BUFFER_BIT,Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(E),ct=_.length>1;if(ct)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[dt]);let zt=i.get(_[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,H,tt,0,0,H,tt,rt,n.NEAREST),l===!0&&(nt.length=0,P.length=0,nt.push(n.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(nt.push(Q),P.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[dt]);let zt=i.get(_[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ft(E){return Math.min(s.maxSamples,E.samples)}function Rt(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Bt(E,_){let H=E.colorSpace,tt=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==js&&H!==Ai&&(oe.getTransfer(H)===fe?(tt!==zn||rt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=et,this.setTexture2DArray=W,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=U,this.setupRenderTarget=$,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=N,this.useMultisampledRTT=Rt}function Tx(n,t){function e(i,s=Ai){let r,o=oe.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===zn)return n.RGBA;if(i===Wu)return n.LUMINANCE;if(i===Xu)return n.LUMINANCE_ALPHA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===Ec)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Mo||i===So||i===bo||i===wo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===_l||i===vl||i===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===Bl||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zu||i===kl||i===Vl||i===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Px(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Qu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=t.get(d),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler($i)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let x=M.program;i.uniformBlockBinding(S,x)}function c(S,M){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let L=M.program;i.updateUBOMapping(S,L);let A=t.render.frame;r[S.id]!==A&&(p(S),r[S.id]=A)}function h(S){let M=u();S.__bindingPointIndex=M;let x=n.createBuffer(),L=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,L,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let M=s[S.id],x=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=x.length;A<R;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,y=I.length;w<y;w++){let D=I[w];if(f(D,A,w,L)===!0){let k=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],X=0;for(let et=0;et<V.length;et++){let W=V[et],ot=v(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+X,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,M,x,L){let A=S.value,R=M+"_"+x;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let I=L[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return L[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(S){let M=S.uniforms,x=0,L=16;for(let R=0,I=M.length;R<I;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,D=w.length;y<D;y++){let k=w[y],V=Array.isArray(k.value)?k.value:[k.value];for(let X=0,et=V.length;X<et;X++){let W=V[X],ot=v(W),Z=x%L,pt=Z%ot.boundary,xt=Z+pt;x+=pt,xt!==0&&L-xt<ot.storage&&(x+=L-xt),k.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=ot.storage}}}let A=x%L;return A>0&&(x+=L-A),S.__size=x,S.__cache={},this}function v(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}function yo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zf,Fh,Jf,$o,$f,ri,Ii,Ze,Bn,Ci,zs,Oh,Bh,zh,Kf,ji,jf,Qf,td,ed,nd,id,sd,rd,sl,rl,od,ad,ld,cd,hd,ud,fd,dd,pd,ol,al,ll,Gs,cl,hl,ul,fl,Mc,md,gd,Ri,xd,_d,vd,yd,Md,Sd,bd,Bu,Ws,Xs,dl,pl,Ko,ml,es,gl,kn,wd,jr,Jn,Aa,ns,ci,zu,ku,br,Sc,is,oi,Tr,bc,wc,qs,Vu,Hu,Gu,zn,Wu,Xu,ks,Ys,qu,Ec,Yu,Tc,Ac,Mo,So,bo,wo,xl,_l,vl,yl,Ml,Sl,bl,wl,El,Tl,Al,Cl,Rl,Il,Pl,Ll,Dl,Ul,Nl,Fl,Ol,Eo,Bl,zl,Zu,kl,Vl,Hl,To,Gl,Ca,kh,Vh,Hh,Ed,Td,Ju,Ad,Ai,cn,js,jo,fe,ws,Gh,Cd,Rd,Id,$u,Pd,Ld,Dd,Ud,Wh,Xh,ai,Ao,Pi,Xe,Ra,Wl,se,qt,Pa,qh,oe,Yh,Zh,Jh,$h,Kh,Es,Xl,kd,Ro,Vd,Mn,Ae,ql,hi,Io,Yl,Li,G,Da,jh,ss,ti,Un,Qr,Ts,As,Cs,Mi,Si,Xi,gr,to,eo,qi,Hd,xr,Na,wr,ei,Fa,no,bi,Oa,io,Ba,Zl,Re,Rs,Nn,Gd,Wd,wi,so,_n,Qh,tu,$n,Po,Xd,eu,Is,ni,ro,_r,qd,Yd,nu,iu,su,ru,Zd,Ps,za,en,Fn,ii,ka,si,Ls,Ds,ou,Va,Ha,Ga,Wa,Xa,qa,Qi,ju,Ei,oo,Qt,qe,Jd,rs,os,Pe,ao,ke,Lo,Do,Ne,$d,Tn,Za,Us,vn,vr,ze,un,au,Yi,lo,lu,co,ho,uo,Ja,fo,cu,po,Ye,as,Qd,tp,ep,An,Uo,Ti,hu,uu,tn,Ns,Fs,Jl,No,$l,$a,np,ip,On,Zi,go,Er,Js,rp,op,ap,lp,cp,hp,up,fp,dp,pp,mp,gp,xp,_p,vp,yp,Mp,Sp,bp,wp,Ep,Tp,Ap,Cp,Rp,Ip,Pp,Lp,Dp,Up,Np,Fp,Op,Bp,zp,kp,Vp,Hp,Gp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,Sm,bm,wm,Em,Tm,Am,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Om,Bm,zm,km,Vm,Hm,Gm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,wg,Eg,Tg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Og,Jt,mt,Zn,xo,Ji,Bg,Fo,Bs,fu,ts,Ka,du,ja,Qa,tl,el,Ki,Os,pu,Oo,Bo,ef,_u,nf,sf,rf,vu,yu,Mu,Su,bu,Kl,jl,Ql,nl,Hs,V0,H0,Tu,vo,K0,j0,tx,lx,ec,nc,mx,ic,sc,vx,yx,Sx,rc,yn,Ax,Sr,Cx,Rx,oc,ac,$i,Ix,zo,ko,Vo,Ho,$s,lc,Go,Wo,Xo,Ks,cc,hc,uc,Vn,ls,fc,dc,pc,qo,cs,mc,gc,Ux,xc,Yo,Zo,il,Fu,Ou,_c,vc,Jo,Rc,Nx,Ic,Fx,Ox,Bx,zx,kx,Vx,Hx,yc,ye,R_,Pc=pn(()=>{Zf=0,Fh=1,Jf=2,$o=1,$f=2,ri=3,Ii=0,Ze=1,Bn=2,Ci=0,zs=1,Oh=2,Bh=3,zh=4,Kf=5,ji=100,jf=101,Qf=102,td=103,ed=104,nd=200,id=201,sd=202,rd=203,sl=204,rl=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,fd=212,dd=213,pd=214,ol=0,al=1,ll=2,Gs=3,cl=4,hl=5,ul=6,fl=7,Mc=0,md=1,gd=2,Ri=0,xd=1,_d=2,vd=3,yd=4,Md=5,Sd=6,bd=7,Bu=300,Ws=301,Xs=302,dl=303,pl=304,Ko=306,ml=1e3,es=1001,gl=1002,kn=1003,wd=1004,jr=1005,Jn=1006,Aa=1007,ns=1008,ci=1009,zu=1010,ku=1011,br=1012,Sc=1013,is=1014,oi=1015,Tr=1016,bc=1017,wc=1018,qs=1020,Vu=35902,Hu=1021,Gu=1022,zn=1023,Wu=1024,Xu=1025,ks=1026,Ys=1027,qu=1028,Ec=1029,Yu=1030,Tc=1031,Ac=1033,Mo=33776,So=33777,bo=33778,wo=33779,xl=35840,_l=35841,vl=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37808,El=37809,Tl=37810,Al=37811,Cl=37812,Rl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Fl=37820,Ol=37821,Eo=36492,Bl=36494,zl=36495,Zu=36283,kl=36284,Vl=36285,Hl=36286,To=2300,Gl=2301,Ca=2302,kh=2400,Vh=2401,Hh=2402,Ed=3200,Td=3201,Ju=0,Ad=1,Ai="",cn="srgb",js="srgb-linear",jo="linear",fe="srgb",ws=7680,Gh=519,Cd=512,Rd=513,Id=514,$u=515,Pd=516,Ld=517,Dd=518,Ud=519,Wh=35044,Xh="300 es",ai=2e3,Ao=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,Wl=180/Math.PI;se=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(hn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],v=s[0],m=s[3],d=s[6],S=s[1],M=s[4],x=s[7],L=s[2],A=s[5],R=s[8];return r[0]=o*v+a*S+l*L,r[3]=o*m+a*M+l*A,r[6]=o*d+a*x+l*R,r[1]=c*v+h*S+u*L,r[4]=c*m+h*M+u*A,r[7]=c*d+h*x+u*R,r[2]=p*v+f*S+g*L,r[5]=p*m+f*M+g*A,r[8]=p*d+f*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new qt;qh={};oe={enabled:!0,workingColorSpace:js,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=li(n.r),n.g=li(n.g),n.b=li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ai?jo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Yh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Jh=[.3127,.329],$h=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[js]:{primaries:Yh,whitePoint:Jh,transfer:jo,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:Yh,whitePoint:Jh,transfer:fe,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Co("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Vd=0,Mn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=es,s=es,r=Jn,o=ns,a=zn,l=ci,c=n.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ar(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ml:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ml:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Bu;Mn.DEFAULT_ANISOTROPY=1;Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(f+1)/2,L=(d+1)/2,A=(h+p)/4,R=(u+v)/4,I=(g+m)/4;return M>x&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=R/i):x>L?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=I/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=R/r,s=I/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(p-h)/S,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ro(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Yl=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Li=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==f||h!==g){let m=1-a,d=l*p+c*f+h*g+u*v,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let L=Math.sqrt(M),A=Math.atan2(L,d*S);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let x=a*S;if(l=l*m+p*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(hn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new G,jh=new Li,ss=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),to.subVectors(this.max,gr),Ts.subVectors(t.a,gr),As.subVectors(t.b,gr),Cs.subVectors(t.c,gr),Mi.subVectors(As,Ts),Si.subVectors(Cs,As),Xi.subVectors(Ts,Cs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return!Ua(e,Ts,As,Cs,to)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,Ts,As,Cs,to))?!1:(eo.crossVectors(Mi,Si),e=[eo.x,eo.y,eo.z],Ua(e,Ts,As,Cs,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ti=[new G,new G,new G,new G,new G,new G,new G,new G],Un=new G,Qr=new ss,Ts=new G,As=new G,Cs=new G,Mi=new G,Si=new G,Xi=new G,gr=new G,to=new G,eo=new G,qi=new G;Hd=new ss,xr=new G,Na=new G,wr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Na)),this.expandByPoint(xr.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new G,Fa=new G,no=new G,bi=new G,Oa=new G,io=new G,Ba=new G,Zl=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=bi.dot(this.direction),l=-bi.dot(no),c=bi.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(no,p),f}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){Oa.subVectors(e,t),io.subVectors(i,t),Ba.crossVectors(Oa,io);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(io.crossVectors(bi,io));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,p,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,f,g,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,p,f,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Wd)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),wi.crossVectors(i,_n),wi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),wi.crossVectors(i,_n)),wi.normalize(),so.crossVectors(_n,wi),s[0]=wi.x,s[4]=so.x,s[8]=_n.x,s[1]=wi.y,s[5]=so.y,s[9]=_n.y,s[2]=wi.z,s[6]=so.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],S=i[3],M=i[7],x=i[11],L=i[15],A=s[0],R=s[4],I=s[8],w=s[12],y=s[1],D=s[5],k=s[9],V=s[13],X=s[2],et=s[6],W=s[10],ot=s[14],Z=s[3],pt=s[7],xt=s[11],Ct=s[15];return r[0]=o*A+a*y+l*X+c*Z,r[4]=o*R+a*D+l*et+c*pt,r[8]=o*I+a*k+l*W+c*xt,r[12]=o*w+a*V+l*ot+c*Ct,r[1]=h*A+u*y+p*X+f*Z,r[5]=h*R+u*D+p*et+f*pt,r[9]=h*I+u*k+p*W+f*xt,r[13]=h*w+u*V+p*ot+f*Ct,r[2]=g*A+v*y+m*X+d*Z,r[6]=g*R+v*D+m*et+d*pt,r[10]=g*I+v*k+m*W+d*xt,r[14]=g*w+v*V+m*ot+d*Ct,r[3]=S*A+M*y+x*X+L*Z,r[7]=S*R+M*D+x*et+L*pt,r[11]=S*I+M*k+x*W+L*xt,r[15]=S*w+M*V+x*ot+L*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*f-i*l*f)+v*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],S=u*m*c-v*p*c+v*l*f-a*m*f-u*l*d+a*p*d,M=g*p*c-h*m*c-g*l*f+o*m*f+h*l*d-o*p*d,x=h*v*c-g*u*c+g*a*f-o*v*f-h*a*d+o*u*d,L=g*u*l-h*v*l-g*a*p+o*v*p+h*a*m-o*u*m,A=e*S+i*M+s*x+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=S*R,t[1]=(v*p*r-u*m*r-v*s*f+i*m*f+u*s*d-i*p*d)*R,t[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*d+i*l*d)*R,t[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*f-i*l*f)*R,t[4]=M*R,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*d+e*p*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*R,t[8]=x*R,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*d-e*u*d)*R,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=L*R,t[13]=(h*v*s-g*u*s+g*i*p-e*v*p-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*v*s-g*i*l+e*v*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*p+e*a*p)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,v=o*h,m=o*u,d=a*u,S=l*c,M=l*h,x=l*u,L=i.x,A=i.y,R=i.z;return s[0]=(1-(v+d))*L,s[1]=(f+x)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(p+d))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-S)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);let c=1/r,h=1/o,u=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),f,g;if(a===ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ao)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),p=(e+t)*c,f=(i+s)*h,g,v;if(a===ai)g=(o+r)*u,v=-2*u;else if(a===Ao)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new G,Nn=new Re,Gd=new G(0,0,0),Wd=new G(1,1,1),wi=new G,so=new G,_n=new G,Qh=new Re,tu=new Li,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xd=0,eu=new G,Is=new Li,ni=new Re,ro=new G,_r=new G,qd=new G,Yd=new Li,nu=new G(1,0,0),iu=new G(0,1,0),su=new G(0,0,1),ru={type:"added"},Zd={type:"removed"},Ps={type:"childadded",child:null},za={type:"childremoved",child:null},en=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new $n,i=new Li,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new qt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ro.copy(t):ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(_r,ro,this.up):ni.lookAt(ro,_r,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ni),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new G(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fn=new G,ii=new G,ka=new G,si=new G,Ls=new G,Ds=new G,ou=new G,Va=new G,Ha=new G,Ga=new G,Wa=new Ae,Xa=new Ae,qa=new Ae,Qi=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),ii.subVectors(i,e),ka.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ii),l=Fn.dot(ka),c=ii.dot(ii),h=ii.dot(ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,i),qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,i),Ds.subVectors(r,i),Va.subVectors(t,i);let l=Ls.dot(Va),c=Ds.dot(Va);if(l<=0&&c<=0)return e.copy(i);Ha.subVectors(t,s);let h=Ls.dot(Ha),u=Ds.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ls,o);Ga.subVectors(t,r);let f=Ls.dot(Ga),g=Ds.dot(Ga);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ds,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,a);let d=1/(m+v+p);return o=v*d,a=p*d,e.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},oo={h:0,s:0,l:0};Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Nd(t,1),e=hn(e,0,1),i=hn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return oe.fromWorkingColorSpace(qe.copy(this),t),Math.round(hn(qe.r*255,0,255))*65536+Math.round(hn(qe.g*255,0,255))*256+Math.round(hn(qe.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=cn){oe.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(oo);let i=Ia(Ei.h,oo.h,e),s=Ia(Ei.s,oo.s,e),r=Ia(Ei.l,oo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Qt;Qt.NAMES=ju;Jd=0,rs=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ar(),this.name="",this.blending=zs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==rl&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},os=class extends rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pe=new G,ao=new se,ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ln(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wh&&(t.usage=this.usage),t}},Lo=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Do=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ne=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},$d=0,Tn=new Re,Za=new en,Us=new G,vn=new ss,vr=new ss,ze=new G,un=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?Do:Lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(vn.min,vr.min),vn.expandByPoint(ze),ze.addVectors(vn.max,vr.max),vn.expandByPoint(ze)):(vn.expandByPoint(vr.min),vn.expandByPoint(vr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),ze.add(Us)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new G,l[I]=new G;let c=new G,h=new G,u=new G,p=new se,f=new se,g=new se,v=new G,m=new G;function d(I,w,y){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(v),a[w].add(v),a[y].add(v),l[I].add(m),l[w].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,w=S.length;I<w;++I){let y=S[I],D=y.start,k=y.count;for(let V=D,X=D+k;V<X;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new G,x=new G,L=new G,A=new G;function R(I){L.fromBufferAttribute(s,I),A.copy(L);let w=a[I];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(A,w);let D=x.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,D)}for(let I=0,w=S.length;I<w;++I){let y=S[I],D=y.start,k=y.count;for(let V=D,X=D+k;V<X;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new ke(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new Re,Yi=new Zl,lo=new wr,lu=new G,co=new G,ho=new G,uo=new G,Ja=new G,fo=new G,cu=new G,po=new G,Ye=class extends en{constructor(t=new un,e=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ja.fromBufferAttribute(u,t),o?fo.addScaledVector(Ja,h):fo.addScaledVector(Ja.sub(e),h))}e.add(fo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(lo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(lo,lu)===null||Yi.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(au),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,L=M;x<L;x+=3){let A=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);s=mo(this,d,t,i,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let S=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=mo(this,o,t,i,c,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,L=M;x<L;x+=3){let A=x,R=x+1,I=x+2;s=mo(this,d,t,i,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let S=m,M=m+1,x=m+2;s=mo(this,o,t,i,c,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};as=class n extends un{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(v,m,d,S,M,x,L,A,R,I,w){let y=x/R,D=L/I,k=x/2,V=L/2,X=A/2,et=R+1,W=I+1,ot=0,Z=0,pt=new G;for(let xt=0;xt<W;xt++){let Ct=xt*D-V;for(let Vt=0;Vt<et;Vt++){let jt=Vt*y-k;pt[v]=jt*S,pt[m]=Ct*M,pt[d]=X,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[m]=0,pt[d]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(Vt/R),u.push(1-xt/I),ot+=1}}for(let xt=0;xt<I;xt++)for(let Ct=0;Ct<R;Ct++){let Vt=p+Ct+et*xt,jt=p+Ct+et*(xt+1),j=p+(Ct+1)+et*(xt+1),C=p+(Ct+1)+et*xt;l.push(Vt,jt,C),l.push(jt,j,C),Z+=6}a.addGroup(f,Z,w),f+=Z,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Qd={clone:Zs,merge:Qe},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Uo=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new G,hu=new se,uu=new se,tn=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Fs=1,Jl=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new tn(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let o=new tn(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let a=new tn(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let l=new tn(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new tn(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},No=class extends Mn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new No(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ci});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=Jn),new Jl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$a=new G,np=new G,ip=new qt,On=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$a.subVectors(i,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ip.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new wr,go=new G,Er=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],g=s[9],v=s[10],m=s[11],d=s[12],S=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,p-c,m-f,x-d).normalize(),i[1].setComponents(l+r,p+c,m+f,x+d).normalize(),i[2].setComponents(l+o,p+h,m+g,x+S).normalize(),i[3].setComponents(l-o,p-h,m-g,x-S).normalize(),i[4].setComponents(l-a,p-u,m-v,x-M).normalize(),e===ai)i[5].setComponents(l+a,p+u,m+v,x+M).normalize();else if(e===Ao)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Js=class n extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let S=d*p-o;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){let M=S+c*d,x=S+c*(d+1),L=S+1+c*(d+1),A=S+1+c*d;f.push(M,x,A),f.push(x,L,A)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:rp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Pp,displacementmap_vertex:Lp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Kp,envmap_vertex:Vp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:$p,lights_toon_fragment:jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:fg,distanceRGBA_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:bg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Cg,meshphysical_frag:Rg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:Og},mt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Zn={basic:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Qe([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Qe([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Qe([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Qe([mt.common,mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Qe([mt.lights,mt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Zn.physical={uniforms:Qe([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};xo={r:0,b:0,g:0},Ji=new $n,Bg=new Re;Fo=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,fu=[.125,.215,.35,.446,.526,.582],ts=20,Ka=new Fo,du=new Qt,ja=null,Qa=0,tl=0,el=!1,Ki=(1+Math.sqrt(5))/2,Os=1/Ki,pu=[new G(-Ki,Os,0),new G(Ki,Os,0),new G(-Os,0,Ki),new G(Os,0,Ki),new G(0,Ki,-Os),new G(0,Ki,Os),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Oo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Tr,format:zn,colorSpace:js,depthBuffer:!1},s=mu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(r)),this._blurMaterial=qg(r,t,e)}return s}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,i,s){let a=new tn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(du),h.toneMapping=Ri,h.autoClear=!1;let f=new os({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Ye(new as,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(du),v=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let M=this._cubeSize;_o(s,S*M,d>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pu[(s-r-1)%pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let d=[],S=0;for(let R=0;R<ts;++R){let I=R/v,w=Math.exp(-I*I/2);d.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/S;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-i;let x=this._sizeLods[s],L=3*x*(s>M-Bs?s-M+Bs:0),A=4*(this._cubeSize-x);_o(e,L,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Ka)}};Bo=class extends Mn{constructor(t,e,i,s,r,o,a,l,c,h=ks){if(h!==ks&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ks&&(i=is),i===void 0&&h===Ys&&(i=qs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ef=new Mn,_u=new Bo(1,1),nf=new Io,sf=new Yl,rf=new No,vu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);Kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}},jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nl=/(\w+)(\])?(\[|\.)?/g;Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};V0=37297,H0=0;Tu=new qt;vo=new G;K0=/^[ \t]*#include +<([\w\d./]+)>/gm;j0=new Map;tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;lx=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nc(t),e.set(t,i)),i}},nc=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};mx=0;ic=class extends rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;Sx={[ol]:al,[ll]:ul,[cl]:fl,[Gs]:hl,[al]:ol,[ul]:ll,[fl]:cl,[hl]:Gs};rc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},yn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:Cx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,v=new oc,m=e.getContextAttributes(),d=null,S=null,M=[],x=[],L=new se,A=null,R=new tn;R.viewport=new Ae;let I=new tn;I.viewport=new Ae;let w=[R,I],y=new rc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let C=M[j];return C===void 0&&(C=new Sr,M[j]=C),C.getTargetRaySpace()},this.getControllerGrip=function(j){let C=M[j];return C===void 0&&(C=new Sr,M[j]=C),C.getGripSpace()},this.getHand=function(j){let C=M[j];return C===void 0&&(C=new Sr,M[j]=C),C.getHandSpace()};function V(j){let C=x.indexOf(j.inputSource);if(C===-1)return;let N=M[C];N!==void 0&&(N.update(j.inputSource,j.frame,c||o),N.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",et);for(let j=0;j<M.length;j++){let C=x[j];C!==null&&(x[j]=null,M[j].disconnect(C))}D=null,k=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,S=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let C={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,C),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new hi(f.framebufferWidth,f.framebufferHeight,{format:zn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,N=null,z=null;m.depth&&(z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,C=m.stencil?Ys:ks,N=m.stencil?qs:is);let at={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new hi(p.textureWidth,p.textureHeight,{format:zn,type:ci,depthTexture:new Bo(p.textureWidth,p.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(j){for(let C=0;C<j.removed.length;C++){let N=j.removed[C],z=x.indexOf(N);z>=0&&(x[z]=null,M[z].disconnect(N))}for(let C=0;C<j.added.length;C++){let N=j.added[C],z=x.indexOf(N);if(z===-1){for(let st=0;st<M.length;st++)if(st>=x.length){x.push(N),z=st;break}else if(x[st]===null){x[st]=N,z=st;break}if(z===-1)break}let at=M[z];at&&at.connect(N)}}let W=new G,ot=new G;function Z(j,C,N){W.setFromMatrixPosition(C.matrixWorld),ot.setFromMatrixPosition(N.matrixWorld);let z=W.distanceTo(ot),at=C.projectionMatrix.elements,st=N.projectionMatrix.elements,U=at[14]/(at[10]-1),$=at[14]/(at[10]+1),K=(at[9]+1)/at[5],nt=(at[9]-1)/at[5],P=(at[8]-1)/at[0],St=(st[8]+1)/st[0],ft=U*P,Rt=U*St,Et=z/(-P+St),Bt=Et*-P;if(C.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Bt),j.translateZ(Et),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),at[10]===-1)j.projectionMatrix.copy(C.projectionMatrix),j.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let ut=U+Et,E=$+Et,_=ft-Bt,H=Rt+(z-Bt),tt=K*$/E*ut,rt=nt*$/E*ut;j.projectionMatrix.makePerspective(_,H,tt,rt,ut,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,C){C===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(C.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let C=j.near,N=j.far;v.texture!==null&&(v.depthNear>0&&(C=v.depthNear),v.depthFar>0&&(N=v.depthFar)),y.near=I.near=R.near=C,y.far=I.far=R.far=N,(D!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,k=y.far),R.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;let z=j.parent,at=y.cameras;pt(y,z);for(let st=0;st<at.length;st++)pt(at[st],z);at.length===2?Z(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),xt(j,y,z)};function xt(j,C,N){N===null?j.matrix.copy(C.matrixWorld):(j.matrix.copy(N.matrixWorld),j.matrix.invert(),j.matrix.multiply(C.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(C.projectionMatrix),j.projectionMatrixInverse.copy(C.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Ct=null;function Vt(j,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let N=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let z=!1;N.length!==y.cameras.length&&(y.cameras.length=0,z=!0);for(let st=0;st<N.length;st++){let U=N[st],$=null;if(f!==null)$=f.getViewport(U);else{let nt=u.getViewSubImage(p,U);$=nt.viewport,st===0&&(t.setRenderTargetTextures(S,nt.colorTexture,p.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(S))}let K=w[st];K===void 0&&(K=new tn,K.layers.enable(st),K.viewport=new Ae,w[st]=K),K.matrix.fromArray(U.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(U.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set($.x,$.y,$.width,$.height),st===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),z===!0&&y.cameras.push(K)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let st=u.getDepthInformation(N[0]);st&&st.isValid&&st.texture&&v.init(t,st,s.renderState)}}for(let N=0;N<M.length;N++){let z=x[N],at=M[N];z!==null&&at!==void 0&&at.update(z,C,c||o)}Ct&&Ct(j,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),g=null}let jt=new tf;jt.setAnimationLoop(Vt),this.setAnimationLoop=function(j){Ct=j},this.dispose=function(){}}},$i=new $n,Ix=new Re;zo=class{constructor(t={}){let{canvas:e=Fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=Ri,this.toneMappingExposure=1;let x=this,L=!1,A=0,R=0,I=null,w=-1,y=null,D=new Ae,k=new Ae,V=null,X=new Qt(0),et=0,W=e.width,ot=e.height,Z=1,pt=null,xt=null,Ct=new Ae(0,0,W,ot),Vt=new Ae(0,0,W,ot),jt=!1,j=new Er,C=!1,N=!1,z=new Re,at=new Re,st=new G,U=new Ae,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function nt(){return I===null?Z:1}let P=i;function St(b,O){return e.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){let O="webgl2";if(P=St(O,b),P===null)throw St(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ft,Rt,Et,Bt,ut,E,_,H,tt,rt,Q,Lt,ct,dt,zt,lt,_t,It,kt,Tt,ie,Zt,me,F;function vt(){ft=new Zg(P),ft.init(),Zt=new Tx(P,ft),Rt=new Hg(P,ft,t,Zt),Et=new bx(P,ft),Rt.reverseDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),Bt=new Kg(P),ut=new hx,E=new Ex(P,ft,Et,ut,Rt,Zt,Bt),_=new Wg(x),H=new Yg(x),tt=new sp(P),me=new kg(P,tt),rt=new Jg(P,tt,Bt,me),Q=new Qg(P,rt,tt,Bt),kt=new jg(P,Rt,E),lt=new Gg(ut),Lt=new cx(x,_,H,ft,Rt,me,lt),ct=new Px(x,ut),dt=new fx,zt=new _x(ft),It=new zg(x,_,H,Et,Q,f,l),_t=new Mx(x,Q,Rt),F=new Lx(P,Bt,Rt,Et),Tt=new Vg(P,ft,Bt),ie=new $g(P,ft,Bt),Bt.programs=Lt.programs,x.capabilities=Rt,x.extensions=ft,x.properties=ut,x.renderLists=dt,x.shadowMap=_t,x.state=Et,x.info=Bt}vt();let J=new ac(x,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(W,ot,!1))},this.getSize=function(b){return b.set(W,ot)},this.setSize=function(b,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,ot=O,e.width=Math.floor(b*Z),e.height=Math.floor(O*Z),q===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(W*Z,ot*Z).floor()},this.setDrawingBufferSize=function(b,O,q){W=b,ot=O,Z=q,e.width=Math.floor(b*q),e.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,O,q,Y){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,O,q,Y),Et.viewport(D.copy(Ct).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(Vt)},this.setScissor=function(b,O,q,Y){b.isVector4?Vt.set(b.x,b.y,b.z,b.w):Vt.set(b,O,q,Y),Et.scissor(k.copy(Vt).multiplyScalar(Z).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){Et.setScissorTest(jt=b)},this.setOpaqueSort=function(b){pt=b},this.setTransparentSort=function(b){xt=b},this.getClearColor=function(b){return b.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(b=!0,O=!0,q=!0){let Y=0;if(b){let B=!1;if(I!==null){let ht=I.texture.format;B=ht===Ac||ht===Tc||ht===Ec}if(B){let ht=I.texture.type,Mt=ht===ci||ht===is||ht===br||ht===qs||ht===bc||ht===wc,Dt=It.getClearColor(),Ut=It.getClearAlpha(),Ht=Dt.r,Xt=Dt.g,Nt=Dt.b;Mt?(g[0]=Ht,g[1]=Xt,g[2]=Nt,g[3]=Ut,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Ht,v[1]=Xt,v[2]=Nt,v[3]=Ut,P.clearBufferiv(P.COLOR,0,v))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),q&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),dt.dispose(),zt.dispose(),ut.dispose(),_.dispose(),H.dispose(),Q.dispose(),me.dispose(),F.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",rh),J.removeEventListener("sessionend",oh),Bi.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=Bt.autoReset,O=_t.enabled,q=_t.autoUpdate,Y=_t.needsUpdate,B=_t.type;vt(),Bt.autoReset=b,_t.enabled=O,_t.autoUpdate=q,_t.needsUpdate=Y,_t.type=B}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Wt(b){let O=b.target;O.removeEventListener("dispose",Wt),Te(O)}function Te(b){Ge(b),ut.remove(b)}function Ge(b){let O=ut.get(b).programs;O!==void 0&&(O.forEach(function(q){Lt.releaseProgram(q)}),b.isShaderMaterial&&Lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,Y,B,ht){O===null&&(O=$);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Dt=Vf(b,O,q,Y,B);Et.setMaterial(Y,Mt);let Ut=q.index,Ht=1;if(Y.wireframe===!0){if(Ut=rt.getWireframeAttribute(q),Ut===void 0)return;Ht=2}let Xt=q.drawRange,Nt=q.attributes.position,le=Xt.start*Ht,ge=(Xt.start+Xt.count)*Ht;ht!==null&&(le=Math.max(le,ht.start*Ht),ge=Math.min(ge,(ht.start+ht.count)*Ht)),Ut!==null?(le=Math.max(le,0),ge=Math.min(ge,Ut.count)):Nt!=null&&(le=Math.max(le,0),ge=Math.min(ge,Nt.count));let _e=ge-le;if(_e<0||_e===1/0)return;me.setup(B,Y,Dt,q,Ut);let rn,ce=Tt;if(Ut!==null&&(rn=tt.get(Ut),ce=ie,ce.setIndex(rn)),B.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*nt()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(B.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),Et.setLineWidth(Ot*nt()),B.isLineSegments?ce.setMode(P.LINES):B.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else B.isPoints?ce.setMode(P.POINTS):B.isSprite&&ce.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ot=B._multiDrawStarts,Qn=B._multiDrawCounts,he=B._multiDrawCount,Ln=Ut?tt.get(Ut).bytesPerElement:1,ys=ut.get(Y).currentProgram.getUniforms();for(let dn=0;dn<he;dn++)ys.setValue(P,"_gl_DrawID",dn),ce.render(Ot[dn]/Ln,Qn[dn])}else if(B.isInstancedMesh)ce.renderInstances(le,_e,B.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Qn=Math.min(q.instanceCount,Ot);ce.renderInstances(le,_e,Qn)}else ce.render(le,_e)};function ue(b,O,q){b.transparent===!0&&b.side===Bn&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,zr(b,O,q),b.side=Ii,b.needsUpdate=!0,zr(b,O,q),b.side=Bn):zr(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),d=zt.get(q),d.init(O),M.push(d),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),b!==q&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Y=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){let Dt=ht[Mt];ue(Dt,q,B),Y.add(Dt)}else ue(ht,q,B),Y.add(ht)}),M.pop(),d=null,Y},this.compileAsync=function(b,O,q=null){let Y=this.compile(b,O,q);return new Promise(B=>{function ht(){if(Y.forEach(function(Mt){ut.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){B(b);return}setTimeout(ht,10)}ft.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Pn=null;function jn(b){Pn&&Pn(b)}function rh(){Bi.stop()}function oh(){Bi.start()}let Bi=new tf;Bi.setAnimationLoop(jn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(b){Pn=b,J.setAnimationLoop(b),b===null?Bi.stop():Bi.start()},J.addEventListener("sessionstart",rh),J.addEventListener("sessionend",oh),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,I),d=zt.get(b,M.length),d.init(O),M.push(d),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(at),N=this.localClippingEnabled,C=lt.init(this.clippingPlanes,N),m=dt.get(b,S.length),m.init(),S.push(m),J.enabled===!0&&J.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&ma(ht,O,-1/0,x.sortObjects)}ma(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(pt,xt),K=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,K&&It.addToRenderList(m,b),this.info.render.frame++,C===!0&&lt.beginShadows();let q=d.state.shadowsArray;_t.render(q,b,O),C===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(d.setupLights(),O.isArrayCamera){let ht=O.cameras;if(B.length>0)for(let Mt=0,Dt=ht.length;Mt<Dt;Mt++){let Ut=ht[Mt];lh(Y,B,b,Ut)}K&&It.render(b);for(let Mt=0,Dt=ht.length;Mt<Dt;Mt++){let Ut=ht[Mt];ah(m,b,Ut,Ut.viewport)}}else B.length>0&&lh(Y,B,b,O),K&&It.render(b),ah(m,b,O);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,O),me.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],C===!0&&lt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ma(b,O,q,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){Y&&U.setFromMatrixPosition(b.matrixWorld).applyMatrix4(at);let Mt=Q.update(b),Dt=b.material;Dt.visible&&m.push(b,Mt,Dt,q,U.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){let Mt=Q.update(b),Dt=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),U.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),U.copy(Mt.boundingSphere.center)),U.applyMatrix4(b.matrixWorld).applyMatrix4(at)),Array.isArray(Dt)){let Ut=Mt.groups;for(let Ht=0,Xt=Ut.length;Ht<Xt;Ht++){let Nt=Ut[Ht],le=Dt[Nt.materialIndex];le&&le.visible&&m.push(b,Mt,le,q,U.z,Nt)}}else Dt.visible&&m.push(b,Mt,Dt,q,U.z,null)}}let ht=b.children;for(let Mt=0,Dt=ht.length;Mt<Dt;Mt++)ma(ht[Mt],O,q,Y)}function ah(b,O,q,Y){let B=b.opaque,ht=b.transmissive,Mt=b.transparent;d.setupLightsView(q),C===!0&&lt.setGlobalState(x.clippingPlanes,q),Y&&Et.viewport(D.copy(Y)),B.length>0&&Br(B,O,q),ht.length>0&&Br(ht,O,q),Mt.length>0&&Br(Mt,O,q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function lh(b,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new hi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Tr:ci,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ht=d.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||D;ht.setSize(Mt.z,Mt.w);let Dt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(X),et=x.getClearAlpha(),et<1&&x.setClearColor(16777215,.5),x.clear(),K&&It.render(q);let Ut=x.toneMapping;x.toneMapping=Ri;let Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),C===!0&&lt.setGlobalState(x.clippingPlanes,Y),Br(b,q,Y),E.updateMultisampleRenderTarget(ht),E.updateRenderTargetMipmap(ht),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,le=O.length;Nt<le;Nt++){let ge=O[Nt],_e=ge.object,rn=ge.geometry,ce=ge.material,Ot=ge.group;if(ce.side===Bn&&_e.layers.test(Y.layers)){let Qn=ce.side;ce.side=Ze,ce.needsUpdate=!0,ch(_e,q,Y,rn,ce,Ot),ce.side=Qn,ce.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(ht),E.updateRenderTargetMipmap(ht))}x.setRenderTarget(Dt),x.setClearColor(X,et),Ht!==void 0&&(Y.viewport=Ht),x.toneMapping=Ut}function Br(b,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ht=b.length;B<ht;B++){let Mt=b[B],Dt=Mt.object,Ut=Mt.geometry,Ht=Y===null?Mt.material:Y,Xt=Mt.group;Dt.layers.test(q.layers)&&ch(Dt,O,q,Ut,Ht,Xt)}}function ch(b,O,q,Y,B,ht){b.onBeforeRender(x,O,q,Y,B,ht),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(x,O,q,Y,b,ht),B.transparent===!0&&B.side===Bn&&B.forceSinglePass===!1?(B.side=Ze,B.needsUpdate=!0,x.renderBufferDirect(q,O,Y,B,b,ht),B.side=Ii,B.needsUpdate=!0,x.renderBufferDirect(q,O,Y,B,b,ht),B.side=Bn):x.renderBufferDirect(q,O,Y,B,b,ht),b.onAfterRender(x,O,q,Y,B,ht)}function zr(b,O,q){O.isScene!==!0&&(O=$);let Y=ut.get(b),B=d.state.lights,ht=d.state.shadowsArray,Mt=B.state.version,Dt=Lt.getParameters(b,B.state,ht,O,q),Ut=Lt.getProgramCacheKey(Dt),Ht=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?H:_).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",Wt),Ht=new Map,Y.programs=Ht);let Xt=Ht.get(Ut);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===Mt)return uh(b,Dt),Xt}else Dt.uniforms=Lt.getUniforms(b),b.onBeforeCompile(Dt,x),Xt=Lt.acquireProgram(Dt,Ut),Ht.set(Ut,Xt),Y.uniforms=Dt.uniforms;let Nt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),uh(b,Dt),Y.needsLights=Gf(b),Y.lightsStateVersion=Mt,Y.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function hh(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Hs.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function uh(b,O){let q=ut.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Vf(b,O,q,Y,B){O.isScene!==!0&&(O=$),E.resetTextureUnits();let ht=O.fog,Mt=Y.isMeshStandardMaterial?O.environment:null,Dt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:js,Ut=(Y.isMeshStandardMaterial?H:_).get(Y.envMap||Mt),Ht=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,ge=!!q.morphAttributes.color,_e=Ri;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_e=x.toneMapping);let rn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=rn!==void 0?rn.length:0,Ot=ut.get(Y),Qn=d.state.lights;if(C===!0&&(N===!0||b!==y)){let bn=b===y&&Y.id===w;lt.setState(Y,b,bn)}let he=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Qn.state.version||Ot.outputColorSpace!==Dt||B.isBatchedMesh&&Ot.batching===!1||!B.isBatchedMesh&&Ot.batching===!0||B.isBatchedMesh&&Ot.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ot.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ot.instancing===!1||!B.isInstancedMesh&&Ot.instancing===!0||B.isSkinnedMesh&&Ot.skinning===!1||!B.isSkinnedMesh&&Ot.skinning===!0||B.isInstancedMesh&&Ot.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ot.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ot.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ot.instancingMorph===!1&&B.morphTexture!==null||Ot.envMap!==Ut||Y.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Xt||Ot.morphTargets!==Nt||Ot.morphNormals!==le||Ot.morphColors!==ge||Ot.toneMapping!==_e||Ot.morphTargetsCount!==ce)&&(he=!0):(he=!0,Ot.__version=Y.version);let Ln=Ot.currentProgram;he===!0&&(Ln=zr(Y,O,B));let ys=!1,dn=!1,cr=!1,ve=Ln.getUniforms(),Wn=Ot.uniforms;if(Et.useProgram(Ln.program)&&(ys=!0,dn=!0,cr=!0),Y.id!==w&&(w=Y.id,dn=!0),ys||y!==b){Et.buffers.depth.getReversed()?(z.copy(b.projectionMatrix),Bd(z),zd(z),ve.setValue(P,"projectionMatrix",z)):ve.setValue(P,"projectionMatrix",b.projectionMatrix),ve.setValue(P,"viewMatrix",b.matrixWorldInverse);let pi=ve.map.cameraPosition;pi!==void 0&&pi.setValue(P,st.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,dn=!0,cr=!0)}if(B.isSkinnedMesh){ve.setOptional(P,B,"bindMatrix"),ve.setOptional(P,B,"bindMatrixInverse");let bn=B.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),ve.setValue(P,"boneTexture",bn.boneTexture,E))}B.isBatchedMesh&&(ve.setOptional(P,B,"batchingTexture"),ve.setValue(P,"batchingTexture",B._matricesTexture,E),ve.setOptional(P,B,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",B._indirectTexture,E),ve.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",B._colorsTexture,E));let hr=q.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&kt.update(B,q,Ln),(dn||Ot.receiveShadow!==B.receiveShadow)&&(Ot.receiveShadow=B.receiveShadow,ve.setValue(P,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Wn.envMap.value=Ut,Wn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Wn.envMapIntensity.value=O.environmentIntensity),dn&&(ve.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Hf(Wn,cr),ht&&Y.fog===!0&&ct.refreshFogUniforms(Wn,ht),ct.refreshMaterialUniforms(Wn,Y,Z,ot,d.state.transmissionRenderTarget[b.id]),Hs.upload(P,hh(Ot),Wn,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hs.upload(P,hh(Ot),Wn,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(P,"center",B.center),ve.setValue(P,"modelViewMatrix",B.modelViewMatrix),ve.setValue(P,"normalMatrix",B.normalMatrix),ve.setValue(P,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let bn=Y.uniformsGroups;for(let pi=0,mi=bn.length;pi<mi;pi++){let fh=bn[pi];F.update(fh,Ln),F.bind(fh,Ln)}}return Ln}function Hf(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Gf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,O,q){ut.get(b.texture).__webglTexture=O,ut.get(b.depthTexture).__webglTexture=q;let Y=ut.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){let q=ut.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,q=0){I=b,A=O,R=q;let Y=!0,B=null,ht=!1,Mt=!1;if(b){let Ut=ut.get(b);if(Ut.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Ut.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Ut.__hasExternalTextures)E.rebindTextures(b,ut.get(b.texture).__webglTexture,ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Nt=b.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&ut.has(Nt)&&(b.width!==Nt.image.width||b.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);let Xt=ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?B=Xt[O][q]:B=Xt[O],ht=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?B=ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Xt)?B=Xt[q]:B=Xt,D.copy(b.viewport),k.copy(b.scissor),V=b.scissorTest}else D.copy(Ct).multiplyScalar(Z).floor(),k.copy(Vt).multiplyScalar(Z).floor(),V=jt;if(Et.bindFramebuffer(P.FRAMEBUFFER,B)&&Y&&Et.drawBuffers(b,B),Et.viewport(D),Et.scissor(k),Et.setScissorTest(V),ht){let Ut=ut.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,q)}else if(Mt){let Ut=ut.get(b.texture),Ht=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,q||0,Ht)}w=-1},this.readRenderTargetPixels=function(b,O,q,Y,B,ht,Mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){Et.bindFramebuffer(P.FRAMEBUFFER,Dt);try{let Ut=b.texture,Ht=Ut.format,Xt=Ut.type;if(!Rt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B&&P.readPixels(O,q,Y,B,Zt.convert(Ht),Zt.convert(Xt),ht)}finally{let Ut=I!==null?ut.get(I).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Y,B,ht,Mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){let Ut=b.texture,Ht=Ut.format,Xt=Ut.type;if(!Rt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B){Et.bindFramebuffer(P.FRAMEBUFFER,Dt);let Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,ht.byteLength,P.STREAM_READ),P.readPixels(O,q,Y,B,Zt.convert(Ht),Zt.convert(Xt),0);let le=I!==null?ut.get(I).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,le);let ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Od(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ht),P.deleteBuffer(Nt),P.deleteSync(ge),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,q=0){b.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);let Y=Math.pow(2,-q),B=Math.floor(b.image.width*Y),ht=Math.floor(b.image.height*Y),Mt=O!==null?O.x:0,Dt=O!==null?O.y:0;E.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Mt,Dt,B,ht),Et.unbindTexture()},this.copyTextureToTexture=function(b,O,q=null,Y=null,B=0){b.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],O=arguments[2],B=arguments[3]||0,q=null);let ht,Mt,Dt,Ut,Ht,Xt,Nt,le,ge,_e=b.isCompressedTexture?b.mipmaps[B]:b.image;q!==null?(ht=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Dt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Ht=q.min.y,Xt=q.isBox3?q.min.z:0):(ht=_e.width,Mt=_e.height,Dt=_e.depth||1,Ut=0,Ht=0,Xt=0),Y!==null?(Nt=Y.x,le=Y.y,ge=Y.z):(Nt=0,le=0,ge=0);let rn=Zt.convert(O.format),ce=Zt.convert(O.type),Ot;O.isData3DTexture?(E.setTexture3D(O,0),Ot=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Ot=P.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Qn=P.getParameter(P.UNPACK_ROW_LENGTH),he=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ln=P.getParameter(P.UNPACK_SKIP_PIXELS),ys=P.getParameter(P.UNPACK_SKIP_ROWS),dn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);let cr=b.isDataArrayTexture||b.isData3DTexture,ve=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Wn=ut.get(b),hr=ut.get(O),bn=ut.get(Wn.__renderTarget),pi=ut.get(hr.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Dt;mi++)cr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(b).__webglTexture,B,Xt+mi),b.isDepthTexture?(ve&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,B,ge+mi),P.blitFramebuffer(Ut,Ht,ht,Mt,Nt,le,ht,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ve?P.copyTexSubImage3D(Ot,B,Nt,le,ge+mi,Ut,Ht,ht,Mt):P.copyTexSubImage2D(Ot,B,Nt,le,ge+mi,Ut,Ht,ht,Mt);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ve?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Ot,B,Nt,le,ge,ht,Mt,Dt,rn,ce,_e.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,B,Nt,le,ge,ht,Mt,Dt,rn,_e.data):P.texSubImage3D(Ot,B,Nt,le,ge,ht,Mt,Dt,rn,ce,_e):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,Nt,le,ht,Mt,rn,ce,_e.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,Nt,le,_e.width,_e.height,rn,_e.data):P.texSubImage2D(P.TEXTURE_2D,B,Nt,le,ht,Mt,rn,ce,_e);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ln),P.pixelStorei(P.UNPACK_SKIP_ROWS,ys),P.pixelStorei(P.UNPACK_SKIP_IMAGES,dn),B===0&&O.generateMipmaps&&P.generateMipmap(Ot),Et.unbindTexture()},this.copyTextureToTexture3D=function(b,O,q=null,Y=null,B=0){return b.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],O=arguments[3],B=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,q,Y,B)},this.initRenderTarget=function(b){ut.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Et.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}},ko=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vo=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ho=class extends Mn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class n extends un{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,v=[],m=i/2,d=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(f,2));function S(){let x=new G,L=new G,A=0,R=(e-t)/i;for(let I=0;I<=r;I++){let w=[],y=I/r,D=y*(e-t)+t;for(let k=0;k<=s;k++){let V=k/s,X=V*l+a,et=Math.sin(X),W=Math.cos(X);L.x=D*et,L.y=-y*i+m,L.z=D*W,u.push(L.x,L.y,L.z),x.set(et,R,W).normalize(),p.push(x.x,x.y,x.z),f.push(V,1-y),w.push(g++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let y=v[w][I],D=v[w+1][I],k=v[w+1][I+1],V=v[w][I+1];(t>0||w!==0)&&(h.push(y,D,V),A+=3),(e>0||w!==r-1)&&(h.push(D,k,V),A+=3)}c.addGroup(d,A,0),d+=A}function M(x){let L=g,A=new se,R=new G,I=0,w=x===!0?t:e,y=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let X=k/s*l+a,et=Math.cos(X),W=Math.sin(X);R.x=w*W,R.y=m*y,R.z=w*et,u.push(R.x,R.y,R.z),p.push(0,y,0),A.x=et*.5+.5,A.y=W*.5*y+.5,f.push(A.x,A.y),g++}for(let k=0;k<s;k++){let V=L+k,X=D+k;x===!0?h.push(X,X+1,V):h.push(X+1,X,V),I+=3}c.addGroup(d,I,x===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lc=class n extends un{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new G,x=new G,L=new G;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],x),f(e[A+2],L),l(M,x,L,S)}function l(S,M,x,L){let A=L+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let w=S.clone().lerp(x,I/A),y=M.clone().lerp(x,I/A),D=A-I;for(let k=0;k<=D;k++)k===0&&I===A?R[I][k]=w:R[I][k]=w.clone().lerp(y,k/D)}for(let I=0;I<A;I++)for(let w=0;w<2*(A-I)-1;w++){let y=Math.floor(w/2);w%2===0?(p(R[I][y+1]),p(R[I+1][y]),p(R[I][y])):(p(R[I][y+1]),p(R[I+1][y+1]),p(R[I+1][y]))}}function c(S){let M=new G;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(S),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let S=new G;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let x=m(S)/2/Math.PI+.5,L=d(S)/Math.PI+.5;o.push(x,1-L)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],x=o[S+2],L=o[S+4],A=Math.max(M,x,L),R=Math.min(M,x,L);A>.9&&R<.1&&(M<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function f(S,M){let x=S*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){let S=new G,M=new G,x=new G,L=new G,A=new se,R=new se,I=new se;for(let w=0,y=0;w<r.length;w+=9,y+=6){S.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),A.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),L.copy(S).add(M).add(x).divideScalar(3);let D=m(L);v(A,y+0,S,D),v(R,y+2,M,D),v(I,y+4,x,D)}}function v(S,M,x,L){L<0&&S.x===1&&(o[M]=S.x-1),x.x===0&&x.z===0&&(o[M]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Go=class n extends lc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Wo=class n extends un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,p=new G,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let S=[],M=d/i,x=0;d===0&&o===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(A+x,1-M),S.push(c++)}h.push(S)}for(let d=0;d<i;d++)for(let S=0;S<e;S++){let M=h[d][S+1],x=h[d][S],L=h[d+1][S],A=h[d+1][S+1];(d!==0||o>0)&&f.push(M,x,A),(d!==i-1||l<Math.PI)&&f.push(x,L,A)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xo=class extends rs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,a=2*e-i;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*i-e;break;case Hh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,S=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let L=0;L!==a;++L)r[L]=d*o[h+L]+S*o[c+L]+M*o[l+L]+x*o[u+L];return r}},hc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},uc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[p+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Gl;ls=class extends Vn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=To;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;fc=class extends Vn{};fc.prototype.ValueTypeName="color";dc=class extends Vn{};dc.prototype.ValueTypeName="number";pc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Li.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends Vn{InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;cs=class extends Vn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=To;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;mc=class extends Vn{};mc.prototype.ValueTypeName="vector";gc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ux=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";Yo=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zo=class extends Yo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},il=new Re,Fu=new G,Ou=new G,_c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=class extends _c{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Rc="\\[\\]\\.:\\/",Nx=new RegExp("["+Rc+"]","g"),Ic="[^"+Rc+"]",Fx="[^"+Rc.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Bx=/(WCOD+)?/.source.replace("WCOD",Fx),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Vx=new RegExp("^"+Ox+Bx+zx+kx+"$"),Hx=["material","materials","bones","map"],yc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let e=Vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=yc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];R_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function af(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new un,c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=of(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][p]);let g=of(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function of(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let v=h.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var lf=pn(()=>{Pc()});function cf(n){let t=new Vo,e=new tn(65,1,.07,180);t.fog=new ko(12575219,.012);let i=new zo({canvas:n,antialias:!0,alpha:!0});i.shadowMap.enabled=!0,i.shadowMap.type=$o,i.shadowMap.autoUpdate=!1;let s=new Jo(16773855,2.25);s.position.set(-18,28,-12),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:90}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,t.add(s,new Zo(15333119,11911892,1.68));let r=new yn,o=new yn,a=new yn;t.add(r,o,a);let l=r,c=[],h=new as,u=new Go(1),p=new $s(.045,.19,.61,10);function f(U,$,K,nt,P,St,ft,Rt=h,Et=0){let Bt=Rt.index?Rt.toNonIndexed():Rt.clone();Bt.scale(nt,P,St),Bt.rotateY(Et),Bt.translate(U,$,K);let ut=new Float32Array(Bt.attributes.position.count*3),E=new Qt(ft);for(let _=0;_<ut.length;_+=3)E.toArray(ut,_);Bt.setAttribute("color",new ke(ut,3)),c.push(Bt)}let g=new Xo({vertexColors:!0});function v(){let U=new Ye(af(c),g);c=[],U.castShadow=U.receiveShadow=!0,l.add(U)}function m(U,$,K,nt,P,St,ft="#126bb8",Rt="white",Et=0){let Bt=document.createElement("canvas");Bt.width=512,Bt.height=256;let ut=Bt.getContext("2d");ut.fillStyle=ft,ut.fillRect(0,0,512,256),ut.fillStyle=Rt,ut.textAlign="center",ut.textBaseline="middle",ut.font="bold 184px Arial",ut.fillText(U,256,139,465);let E=new Ho(Bt);E.colorSpace=cn;let _=new Ye(new Js(P,St),new os({map:E}));_.position.set($,K,nt),_.rotation.y=Et,l.add(_)}let d=86;function S(){return d=d*16807%2147483647,d/2147483647}let M=16250348,x=2372935,L=16757276;f(0,-.12,0,100,.22,100,8753051);for(let U=0;U<16500;U++)f(S()*48-24,-.009,S()*46-23,.02+S()*.07,.002,.02,U%2?7832464:9673894);for(let U=-5;U<=5;U++){let $=U*10,K=7+S()*11,nt=-39-S()*12;f($,K/2,nt,9,K,9,U%2?12965087:14737109),f($,K,nt,9.4,.45,9.5,8822702);for(let P=2;P<K-1;P+=2.3)for(let St=-3;St<4;St+=1.5)f($+St,P,nt+4.51,.83,1.28,.08,6919088);f($,3,-70,19,8+S()*15,15,7382700,u)}for(let U=0;U<18;U++){let $=S()*110-55,K=10+S()*11;for(let nt=0;nt<6;nt++)f($+nt*1.8,K,-53,3,1+S()*1.8,2,16777215,u)}function A(U,$){let K=2.7+S()*1.5;f(U,K/2,$,.32,K,.32,7754553);for(let nt=0;nt<6;nt++)f(U+S()*2-1,K+S()*2,$+S()*2-1,1.35,1.55,1.3,[5543750,7976516,10011984][nt%3],u)}for(let U=-9;U<=9;U++){A(U*4,-22-S()*3),A(U*4,21);for(let $ of[-1,1])A(21*$,U*4)}for(let U of[-1,1]){f(0,.54,18*U,42,1.1,.4,14474450),f(0,1.13,18*U,42,.12,.54,15724772);for(let $=-20;$<20;$++)f($,.17,17.5*U,1,.34,.42,$%2?L:x),f($,.94,18.8*U,1.4,1.3,1.5,6396482,u);for(let $=-16;$<17;$+=8)f($,2.9,16.7*U,.12,5.8,.12,x),f($,5.8,16.1*U,.16,.15,1.3,x),f($,5.72,15.5*U,.48,.16,.86,15067117)}for(let U=-5;U<=5;U++){let $=U*3.2;f($,.002,-12,.1,.012,5,M),f($+1.6,.08,-14,1.7,.16,.24,x);for(let K of[-.56,.56])f($+1.6+K,.09,-14,.29,.17,.26,L)}for(let U=-20;U<20;U+=4)f(U,.003,-9,2,.01,.14,M);for(let U of[-11,10])f(U,1.6,-13,.13,3.2,.13,x),m("P",U,3,-12.9,1.35,1.42);let R=new $s(1,1,1,20).rotateZ(Math.PI/2);for(let U of[-1,1]){for(let $=-20;$<=20;$++)f(U*17.6,.16,$,.55,.32,1,$%2?L:x),f(U*18.5,.72,$,1.5,1.44,1.32,6790467,u);for(let $=-4;$<=4;$++){let K=7+S()*8,nt=$*10;f(U*38,K/2,nt,8,K,9,13819617);for(let P=2;P<K;P+=2)for(let St=-3;St<=3;St+=1.5)f(U*33.96,P,nt+St,.1,1,.93,7377837)}f(U*16,2.05,-3,.15,4.1,.15,x),f(U*16,3.76,-3,.17,1.95,3.68,M),m("P  01",U*15.9,3.76,-3,3.5,1.78,"#1765ab","white",-U*Math.PI/2);for(let $ of[-8,6])f(U*17,3,$,.15,6,.15,x),f(U*16.4,6,$,1.4,.14,.23,x),f(U*15.8,5.9,$,.9,.14,.52,M)}function I(U,$,K){f(U,.016,$,1.94,.015,4.51,5265768),f(U,.61,$,1.8,.83,4.4,K),f(U,1.17,$+.15,1.57,.62,2.6,2704212);for(let nt=0;nt<8;nt++)f(U,1.04+.05*nt,$+.12,1.58,.06,3.32-.09*nt,3230041);f(U,1.48,$+.15,1.65,.13,2.65,K);for(let nt of[-1,1]){f(U+nt*.8,1.21,$,.07,.58,.15,K);for(let P of[-1,1])f(U+nt*.83,.34,$+P*1.36,.24,.34,.34,2106673,R),f(U+nt*.96,.34,$+P*1.36,.02,.19,.19,9674664,R),f(U+nt*.62,.78,$+P*2.2,.44,.19,.04,P===1?15348262:M),f(U+nt*.775,1.22,$+.15+P*1.26,.1,.53,.1,K)}f(U,.62,$-2.21,.75,.23,.04,x),f(U,.53,$-2.24,.46,.12,.03,M),f(U,.42,$+2.21,1.55,.18,.04,x)}I(-15,-12,4357547),I(14,-12,M),I(6,-12,14308405);function w(U,$){f(U,.045,$,.45,.09,.45,3159617),f(U,.37,$,1,1,1,16734489,p),f(U,.39,$,.245,.115,.245,M)}for(let U=-2;U<=2;U++)w(U*1.7,-10);v();let y=new yn;t.add(y),l=y,I(0,-1.3,3374538),f(0,.7,.91,.46,.14,.04,M),f(0,1.554,-1.44,1.27,.012,1.58,2112849),v(),y.children[0].castShadow=!1,l=a,f(0,.64,-1.3,1.8,.97,4.4,3374538),f(0,1.25,-1.25,1.64,.74,2.82,2112849),f(0,1.63,-1.25,1.7,.1,2.89,4427488);for(let U of[-1,1])f(.84*U,1.28,-1.4,.06,.64,.1,x),f(.91*U,1,-1.58,.04,.07,.24,L),f(.91*U,1,-.36,.04,.07,.24,M),f(.84*U,1.27,.12,.1,.74,.19,3374538);v(),a.children[0].castShadow=!1;let D=new yn;t.add(D),l=D,f(0,1.06,-3.02,1.78,.12,.96,3374538);for(let U of[-1,1])f(.84*U,1.12,-3.02,.095,.035,.94,5545445),f(.69*U,1.121,-3.02,.015,.005,.95,2120865,h,-U*.09);f(0,.6,-2.12,1.78,1.01,.71,2503750),f(0,1.09,-2.51,1.78,.09,.14,2110280),v(),D.children[0].castShadow=!1;let k=new On(new G(0,-1,0),2.7),V=new yn;t.add(V),l=V;for(let U of[-1,1])f(.84*U,1.34,-1.24,.075,.8,.12,2569283),f(.81*U,1.34,.05,.14,.8,.22,2569283),f(.84*U,.53,-1.25,.09,1.06,2.88,2108215);f(0,.52,.16,1.68,1.04,.42,2569283),f(0,.65,-.17,1.56,.77,.26,3425106),f(0,.48,-.56,1.58,.18,.68,3425106),f(0,.27,-1.25,1.72,.1,3.1,1713456);for(let U of[-.52,.52])f(U,1.09,-.17,.32,.19,.18,2569283),f(U,1.1,-.17,.19,.115,.11,3425106,u);f(0,1.72,.15,1.68,.14,.2,2569283),v(),V.children[0].castShadow=!1;let X=new $s(.5,.5,1,28),et=!1,W=0;function ot(U,$){if(et)return(4-$)*.1;if(!W)return 0;let K=$>7&&U>=0?Math.PI*1.5:Math.max(0,Math.atan2(4-$,U)+(U<0&&$>4?Math.PI*2:0));return W*.76*Math.min(1.5*Math.PI,K)}function Z(U,$){if(et=U==="hill",W=U==="ramp"?-1:U==="roof"?1:0,r.visible=U==="lot",s.intensity=U==="garage"?.42:2.25,!r.visible){if(et){f(0,-.11,4,38,.2,36,7503755),c.at(-1).translate(0,0,-4).rotateX(Math.atan(.1)).translate(0,0,4);for(let K of[-5,5])for(let nt=-5;nt<=16;nt+=5)f(K,1+ot(K,nt),nt,.3,2,.3,L);return}if(W){for(let nt=-4;nt<90;nt++){let P=(nt+.5)*Math.PI/60;for(let St of[0,3.55]){if(St&&W>0&&nt>66)continue;let ft=c.length;f(0,St-.11,0,5.12,.2,.62,St?5531255:6846086);for(let Rt of[-2,2.36])f(Rt,St+.005,0,.1,.01,.62,St?13692671:L);!St&&nt%4===0&&f(.16,.012,0,.07,.015,.3,M);for(let Rt=ft;Rt<c.length;Rt++){let Et=c[Rt],Bt=Et.attributes.position;for(let ut=0;ut<Bt.count;ut++){let E=7.6+Bt.getX(ut),_=P-Bt.getZ(ut)/7.6;Bt.setXYZ(ut,E*Math.cos(_),Bt.getY(ut)+W*.76*Math.max(_,0),4-E*Math.sin(_))}Et.computeVertexNormals()}}}let K=ot(2,11);f(7,K-.11,11.8,14,.2,5.35,6911618),W<0&&f(7,K+3.45,11.8,14,.2,5.35,4740453);for(let nt=0;nt<4;nt++)f(1+nt*3,K+.01,11.8,.85,.018,.08,M);if(m(W>0?"RF  P":"B2  P",13.74,K+1.35,11.8,2.5,1,"#12656d","white",-Math.PI/2),W>0)for(let nt=-5;nt<=5;nt++)f(25,0,nt*5,5,7+nt*nt%7,4,8492461);return}if(f(0,-.12,4,78,.22,75,U==="garage"?7438220:6384505),U==="garage"){f(0,3.5,4,34,.25,30,9016221);for(let K=-2;K<=2;K++){f(0,3.21,4+5*K,34,.36,.4,6582655);for(let nt=-2;nt<=2;nt++)f(6*nt,3,4+5*K,3.6,.09,.18,15137791)}for(let K of[-1,1]){f(15*K,1.6,4,.25,3.6,26,11715532),f(0,1.6,4+K*13,31,3.6,.25,11715532),f(0,1.3,4+K*12.85,31,.52,.04,1606791);for(let nt=-2;nt<=2;nt++)m("B1  "+(nt+3),nt*6,1.55,4+K*12.76,2.2,1.1,"#12656d","white",K===1?Math.PI:0)}}else{for(let K=-6;K<=6;K++){f(-3.5*$,.006,3*K,.1,.01,1.4,M);for(let nt of[-1,1])f(nt*19,4,K*5,7,9+K%3,4.8,K%2?11978959:14208947),A(K*4,nt*22)}f(0,.01,-10,29,.015,.14,L);for(let K=-7;K<=7;K++)f(K*1.2,.01,-12,.58,.01,2.4,M)}}}function pt(U,$="lot",K=1){l=o;for(let nt of[...l.children])nt.geometry.dispose(),nt.material.map&&(nt.material.map.dispose(),nt.material.dispose()),l.remove(nt);Z($,K);for(let nt of U){let{kind:P,w:St,h:ft,x:Rt,z:Et,t:Bt}=nt,ut=c.length;if(P==="car"&&I(0,0,nt.color??15299656),P==="cone"&&w(0,0),!nt.unmarked){if(P==="bay"){nt.target&&f(0,.002,0,St,.01,ft,4822667);for(let E of[-1,1])if(f(E*St/2,.016,0,.085,.018,ft,nt.target?L:M),f(0,.016,E*ft/2,St,.018,.085,nt.target?L:M),nt.target){for(let _=-2;_<=2;_++)f((nt.side||0)+E*.9,.03,(nt.shift||0)+_*.89,.045,.01,.45,M);f(nt.side||0,.03,(nt.shift||0)+E*2.2,1.8,.01,.045,M)}}if(P==="line"&&f(0,.026,0,St,.014,ft,M),P==="pillar"||P==="wall")if(W){let E=W>0&&Et>9&&Rt>0&&Rt<13?1:3.55;if(f(0,E/2,0,St,E,ft,10136762),f(0,.58,0,St+.03,.24,ft,1276805),ft<1&&(f(0,.61,0,St+.05,.17,.1,L),Math.round(Math.atan2(4-Et,Rt)*48/Math.PI)%6===0)){f(0,1.6,0,St+.05,.45,.43,1395804);for(let _ of[-1,1])f(0,1.6+_*.07,0,St+.075,.11,.16,L)}}else f(0,1.1,0,St,2.2,ft,11320524),f(0,.74,0,St+.02,.2,ft+.02,16758048),f(0,2.2,0,St+.03,.08,ft+.03,4609637);if(P==="round"||P==="post"){let E=P==="post",_=E?.91:2.55;f(0,_/2,0,St,_,St,E?L:12831697,X);for(let H of[.32,.72])f(0,_*H,0,St+.014,.105,St+.014,E?x:L,X);f(0,.06,0,St+.02,.12,St+.02,x,X)}if(P==="bed"){f(0,.26,0,St,.52,ft,12299153),f(0,.55,0,St*.95,.09,ft*.95,4941118);let E=Math.ceil(ft/.58);for(let _=0;_<E;_++)f(0,.72,(_+.5)*ft/E-ft/2,St*.48,.36,ft/E*.6,_%2?5213777:7514443,u)}if(P==="stop"){f(0,.08,0,St,.16,ft,x);for(let E of[-1,0,1])f(0,.09,E*ft*.34,St+.006,.16,ft*.15,L)}if(P==="curb"){let E=Math.ceil(ft);for(let _=0;_<E;_++)f(0,.12,(_+.5)*ft/E-ft/2,St,.24,ft/E,_%2?x:L)}for(let E=ut;E<c.length;E++)c[E].rotateY(Bt),et&&c[E].rotateX(Math.atan(.1)),c[E].translate(Rt,ot(Rt,Et),Et)}}if(!W)for(let nt of[-1,1])f(14*nt,.015,4,.08,.01,24,15053906),f(0,.015,4+nt*12,28,.01,.08,15053906);v(),i.shadowMap.needsUpdate=!0}let xt=new un,Ct=new ke(new Float32Array(3600),3),Vt=new ke(new Float32Array(3600),3);xt.setAttribute("position",Ct),xt.setAttribute("color",Vt);let jt=new Ye(xt,new os({vertexColors:!0,side:Bn}));jt.frustumCulled=!1,t.add(jt);let j;function C(U){if(U===j)return;j=U;let $=0;function K(P,St){let ft=Ue({x:0,z:0,t:0},P,U);return[ft.x+St*Math.cos(ft.t)+1.1*Math.sin(ft.t),.061,ft.z-St*Math.sin(ft.t)+1.1*Math.cos(ft.t)]}function nt(P,St,ft,Rt,Et){let Bt=new Qt(Et),ut=K(P,ft),E=K(P,Rt),_=K(St,ft),H=K(St,Rt);for(let tt of[ut,E,_,E,H,_])Ct.setXYZ($,...tt),Vt.setXYZ($++,Bt.r,Bt.g,Bt.b)}for(let P=0;P<80;P++){let St=P*.05,ft=P<10?16728381:P<30?16766250:1310616;for(let Rt of[-1,1])nt(St,St+.05,.9*Rt-.045,.9*Rt+.045,ft);[9,29,59].includes(P)&&nt(St,St+.065,-.9,.9,ft)}Ct.needsUpdate=Vt.needsUpdate=!0,xt.setDrawRange(0,$)}let N=document.getElementById("rear").getContext("2d");function z({x:U,z:$,t:K},nt,P,St=!0,ft=[.27,.27],Rt=[0,0],Et=0,Bt=!1){let ut=ot(U,$),E=Math.atan(ot(U-Math.sin(K),$-Math.cos(K))-ut);C(nt),jt.position.set(U,ut,$),jt.rotation.set(E,K,0,"YXZ"),jt.visible=St;let _=n.clientWidth,H=n.clientHeight,tt=Math.min(devicePixelRatio,1.6);(n.width!==Math.floor(_*tt)||n.height!==Math.floor(H*tt))&&i.setSize(_*tt,H*tt,!1),a.position.set(U,ut,$),a.rotation.set(E,K,0,"YXZ");function rt(ct,dt,zt,lt,_t,It,kt,Tt=0){e.position.set(U+ct*Math.cos(K)+dt*Math.sin(K),1.41+ut-dt*Math.tan(E),$+dt*Math.cos(K)-ct*Math.sin(K)),e.rotation.set(-lt+E*Math.cos(zt),K+zt,0,"YXZ"),e.fov=_t,e.view?.enabled||(e.aspect=It/kt),e.updateProjectionMatrix(),i.setViewport(0,Tt,It,kt),i.render(t,e)}if(y.visible=!1,D.visible=!1,V.visible=!1,a.visible=!0,st.forEach((ct,dt)=>{let zt=ct.canvas,lt=dt?1:-1,_t=Math.floor(zt.clientWidth*tt),It=Math.floor(zt.clientHeight*tt);(zt.width!==_t||zt.height!==It)&&(zt.width=_t,zt.height=It);let kt=56,Tt=Math.atan(_t/It*Math.tan(kt*Math.PI/360));rt(lt*1.12,-2.75,Math.PI+lt*(Tt-.205+Rt[dt]),ft[dt],kt,_t,It),ct.drawImage(n,0,n.height-It,_t,It,0,0,_t,It)}),a.visible=!1,P){let ct=N.canvas,dt=ct.width=Math.floor(ct.clientWidth*tt),zt=ct.height=Math.floor(ct.clientHeight*tt);rt(0,.88,Math.PI,.77,92,dt,zt),N.drawImage(n,0,n.height-zt,dt,zt,0,0,dt,zt)}jt.visible=!1,V.position.copy(a.position),V.rotation.copy(a.rotation),V.visible=!Bt&&Math.abs(Et)>.01;let Q=innerWidth<=innerHeight;if(Bt){y.position.copy(a.position),y.rotation.copy(a.rotation),y.visible=!0;let ct=K+Et,dt=U-1.3*Math.sin(K),zt=$-1.3*Math.cos(K);e.position.set(dt+4*Math.sin(ct),ut+7.5,zt+4*Math.cos(ct)),e.lookAt(dt,ut+.65,zt),e.fov=P?82:Q?72:61,e.setViewOffset(n.width,n.height*(P?1.03:Q?.84:.78),0,0,n.width,n.height),k.constant=ut+2.7,i.clippingPlanes=[k],i.setViewport(0,0,n.width,n.height),i.render(t,e),i.clippingPlanes=[],e.clearViewOffset();return}D.position.copy(a.position),D.rotation.copy(a.rotation),D.visible=!0;let Lt=Math.round(n.height*(Q?.59:.72));e.setViewOffset(n.width,Lt,0,0,n.width,n.height),rt(-.28,-1.6,Et+(W&&$<9?.19:0),Q?.11:.18,Q?78:56,n.width,n.height),e.clearViewOffset()}let at=new Ye(new Wo(130,32,24),new An({side:Ze,vertexShader:"varying float h;void main(){h=position.y/130.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.95,1.),vec3(.22,.63,.97),smoothstep(.0,.50,h)),1.);}"}));t.add(at);let st=["ml","mr"].map(U=>document.getElementById(U).getContext("2d"));return{layout:pt,render:z}}var hf=pn(()=>{bs();Pc();lf()});var r_=Wf(()=>{ph();Vr();va();wh();ba();Ch();Ph();Nh();Vi();bs();hf();var Uc,xs=!1;function Jc(){ha(),xs=!0,document.body.classList.add("flat"),Gn&&Fr(!1),sr&&ua(!1),Or(!0,!1);for(let n of["blindMode","blindHome","overview"])T(n).disabled=!0;T("homeNotice").textContent="\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u80FD\u542F\u52A8 3D\uFF0C\u4ECD\u53EF\u7528\u4FEF\u89C6\u56FE\u770B\u793A\u8303\u548C\u7EC3\u4E60\u3002",$t=!0}function mf(...n){if(!xs)try{Uc??=cf(T("world")),Uc.layout(...n)}catch(t){console.warn("3D unavailable",t),Jc()}}function Wx(...n){if(!xs)try{Uc.render(...n)}catch(t){console.warn("3D unavailable",t),Jc()}}var T=n=>document.getElementById(n),Be=Math.PI,{sin:di,cos:ds,abs:Gt}=Math,At=null,ui="lot",de=null,Ie=null,us=null,re=!1,ne=1,nn=!0,gt,Ft,Me,hs,uf,ff,ae,_s=[],$t=!0,Kt,Je,sn,ir=0,Nc,sr=!1,fi=new Map,sa=[["\u7A7A\u573A\u5012\u5E93","\u5355\u4FA7\u6709\u8F66","\u4E24\u4FA7\u5939\u8F66","\u9760\u5899\u8F66\u5E93"],["\u7A7A\u4F4D\u9760\u8FB9","\u4EC5\u6709\u524D\u8F66","\u4EC5\u6709\u540E\u8F66","\u524D\u540E\u5939\u8F66","\u82B1\u575B\u7A84\u8DEF"]],ps=!1,te=null,Di="full",rr=!0,gf=!1,xf=[.27,.27],_f=[0,0],De=[],vs=[],xe=null,Le=[],ms=0,la=[],we=0,Fc=[],tr=[];function vf(n){ui=n?"street":"lot",de=Ie=null,te=null,xe=null,re=n,we=re?3:2,T("scenario").replaceChildren(...sa[+re].map((t,e)=>new Option(t,e,e===we,e===we))),Sn()}T("scenario").onchange=n=>{de=Ie=null,xe=null,we=Number(n.target.value),Sn()};function Lr(n){let t={...Ur(),kind:n};return Le.push(t),ps=!1,t}function Dr(n,t=!1){!t&&Me===n||(Me=n,ua(n===1&&!Gn&&!xs))}function $c(n){if(Me===n)return;fn&&$e();let t=Lr("\u6362\u6321");t.to=n,Dr(n)}function He(){[...fi.values()].includes("go")&&Lr(ae?"\u5239\u505C":"\u505C\u8F66"),us=null,fi.clear(),Cn=null,be=null,document.querySelectorAll(".held").forEach(n=>n.classList.remove("held"))}function Sn(){if(ha(),Ie&&delete Ie.resume,He(),ae="",Ft=0,Dr(Ie?.path[0].dir??1,!0),_s=[],pe=0,T("learn").classList.toggle("active",!!te),T("edit").classList.toggle("active",!!xe&&!te&&!Ie),T("driveTitle").textContent=de!==null?Gi[de][1]:te?"\u70ED\u8EAB\u8BAD\u7EC3":xe?"\u81EA\u7531\u7EC3\u4E60\u573A":re?"\u4FA7\u65B9\u505C\u8F66":"\u5012\u8F66\u5165\u5E93",T("sessionTitle").hidden=!0,T("edit").hidden=de!==null||!!te,te&&(Ft=te.start),T("edit").disabled=[13,16].includes(de),T("fullL").textContent=[13,16].includes(de)?"\u5F2F\u9053\u5DE6\u6253":"\u5DE6\u6253\u6B7B",T("scenario").hidden=!!xe||de!==null,T("side").hidden=!!xe,xe){T("bay").classList.remove("active"),T("parallel").classList.remove("active"),De=structuredClone(xe),gt=Hr(De.find(e=>e.kind==="ego")),T("mapbox").querySelector("small").textContent=Ie?"\u76EE\u6807\u4F4D\u7F6E":"\u81EA\u5B9A\u4E49\u573A\u5730",yf();return}let n=40*Be/180,t=(3.25-8*(1-ds(n)))/di(n);gt={x:re?0:5.75*ne,z:re?6.6-8*di(n)-t*ds(n)-1.75:.55,t:re?0:-ne*Be/2},Fc=[],hs=[],tr=[0],re?((we&1||we===4)&&hs.push([3.25*ne,-1.05,15396078]),(we&2||we===4)&&hs.push([3.25*ne,11.6,15032897])):(hs.push([9.3*ne,5.1,2513038],[-9.3*ne,4.7,15839028]),(we===1||we===2)&&hs.push([-3.1*ne,4.7,15264234]),we===2&&hs.push([3.1*ne,4.9,13129528]),we===3&&(Fc=[[0,7.4,4,.22],[-1.86,5.25,.22,4.1],[1.86,5.25,.22,4.1]]),we<2&&tr.push(3.1*ne),we===0&&tr.push(-3.1*ne)),T("mapbox").querySelector("small").textContent=re?"\u70B9\u9009\u505C\u8F66\u4F4D\u7F6E":tr.length>1?"\u70B9\u7A7A\u4F4D\u9009\u76EE\u6807":"\u76EE\u6807\u8F66\u4F4D",Oc(re?3.25*ne:0,re?5.5:4.55),T("bay").classList.toggle("active",!re),T("parallel").classList.toggle("active",re),T("guide").classList.toggle("on",nn),T("side").innerText=(ne>0?"\u53F3":"\u5DE6")+"\u4FA7\u8F66\u4F4D \u21C4",$t=!0}function Oc(n,t){Kt={x:n,z:t,par:re},uf=re?[3.25*ne,5.5,2.8,7]:[n,4.55,3.1,5.1],ff=re||we===3?[]:[[-4.88,3.1],[-4.88,7.2],[4.88,3.1],[4.88,7.2]],De=vh(gt,re,ne,hs,ff,Fc,tr,uf,Kt),re&&we===4&&De.push(wt("bed",-ne*2.65,3,0,1.1,17)),yf()}function Ur(){return{pose:{...gt},turn:Ft,gear:Me,time:ms,stopped:ae}}function yf(){nh.reset(),De=ki(De),vs=De.filter(Ss),Kt=fr(De),ps=!1,ms=0,Le=[Ur()],la=[],_s=[],gs="",mf(De,ui,ne),$t=!0,Je=null,sn=null,ir=0,$e()}function Bc(n,t){return Ue(n,t,Ft)}function fs(n){return!xe&&re&&ne*(n.x-1.1*di(n.t))+.9*Gt(ds(n.t))+2.2*Gt(di(n.t))>4.72?"\u78B0\u5230\u573A\u5730\u8FB9\u754C":Gr(Ce(n),vs)}function Mf(){return En(gt,Kt)&&Gt(Ft)<.03}function Kc(n=Le.at(-1).pose,t){if(Ie){let o=Eh(n,Le[0].pose,Ie.resume||Ie.path,Kt,fs);if(o)return o;if([13,16].includes(de))return null}let e=40*Be/180,i=(3.25-8*(1-ds(e)))/di(e),s=re?6.6-8*di(e)-i*ds(e)-n.z:(n.x-Kt.x)*ne-4;if((re?Gt(n.x)<.06&&Gt(n.t)<.015:Gt(n.z-.55)<.06&&Gt(n.t+ne*Be/2)<.015)&&Gt(Kt.t)<.001&&(!xe||te?.kind>=4)){let o=[[0,s],...re?[[1.5*ne,4*e],[0,i],[-1.5*ne,4*e],[0,Kt.z-5.5]]:[[1.5*ne,2*Be],[0,Kt.z+1.1-4.55]]],a=n,l=!0;for(let[c,h]of o)for(let u=0;u<55;u++)a=Ue(a,h/55,c),fs(a)&&(l=!1);if(l&&En(a,Kt))return o.filter(([,c])=>Gt(c)>.03).map(([c,h])=>({wheel:c,len:Gt(h),dir:Math.sign(h)}))}return Mh(n,Kt,fs,t)}function Xx(){sn={...gt},ir=0,Je=En(gt,Kt)?[]:Kc(gt)}function qx(n){ir+=n;let t=Je?.[0];!t||!sn||(sn=Ue(sn,n*t.dir,t.wheel),t.len-=n,t.len<=.025&&(Je.shift(),Je.length||(sn=null)))}var Rn=n=>n>0?"\u53F3":"\u5DE6";function jc(n){ae||(n!==Ft&&!us&&(us=Lr("\u8F6C\u5411")),Ft=Math.min(1.5,Math.max(-1.5,n)),Gt(Ft)<1e-8&&(Ft=0),us&&(us.to=Ft),$t=!0)}var pe=0,Cn=null,be=null,zc=0,gs="";function Yx(n){let t=[...fi.values()],e=Number(t.includes("r"))-Number(t.includes("l"));if(e&&!be&&(zc+=n)>.32&&(zc-=.14,Cn=Math.max(-1.5,Math.min(1.5,(Cn??Ft)+e*.25))),Cn!==null){let s=Cn-Ft;jc(Gt(s)<=n*2.5?Cn:Ft+Math.sign(s)*n*2.5),(Ft===Cn||ae)&&(Cn=null)}if(t.includes("go")&&!ae){pe=Math.min(gf?.5:1.12,pe+n*2);let s=pe*n,r=Bc(gt,Me*s),o=fs(r);o?(ae=o,He(),pe=0):(gt=r,qx(s)),$t=!0}else pe&&(pe=0,$t=!0)}function Zx(){if(te?.task&&!ae){let a=te.target-Ft;return Gt(a)<.035?["\u65B9\u5411\u6B63\u786E",Ft?"\u7EE7\u7EED\u5012\u8F66\uFF0C\u8F66\u5C3E\u4F1A\u5411"+Rn(Ft)+"\u504F\u3002":"\u8F66\u8F6E\u5DF2\u56DE\u6B63\u3002"]:[te.task,nn?Dn(Ft,te.target)+"\u3002\u770B\u76D8\u5FC3\u786E\u8BA4\u65B9\u5411\u3002":"\u81EA\u5DF1\u5224\u65AD\u65B9\u5411\u548C\u5708\u6570\u3002"]}if(!nn&&!ae){if(Di==="risk")for(let a=1;a<=10;a++){let l=fs(Bc(gt,Me*a*.08));if(l)return["\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+l]}return[Ke(Ft),"\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\uFF0C\u5B8C\u6210\u540E\u70B9\u300C\u590D\u76D8\u300D\u3002"]}if(!Kt)return[ae||"\u81EA\u7531\u9A7E\u9A76",Ft?(Me===1?"\u5012\u8F66\uFF0C\u8F66\u5C3E\u5411":"\u524D\u8FDB\uFF0C\u8F66\u5934\u5411")+Rn(Ft)+"\u504F\u3002"+Dn(Ft,0)+"\u3002":"\u53EF\u76F4\u63A5\u5F00\u8F66\uFF0C\u6216\u5728\u573A\u5730\u7F16\u8F91\u5668\u91CC\u6307\u5B9A\u76EE\u6807\u3002"];let n=je(gt,Kt),t="\u6A2A\u5DEE "+Math.round(Gt(n.x)*100)+" cm \xB7 \u7EB5\u5DEE "+Math.round(Gt(n.z)*100)+" cm \xB7 \u5939\u89D2 "+Math.round(Gt(n.t)*180/Be)+"\xB0";if(ae)return[ae,""];if(En(gt,Kt))return pe?["\u677E\u5F00\uFF0C\u76EE\u6807\u5DF2\u5230",t]:[Mf()?"\u505C\u8F66\u6210\u529F":"\u8F66\u5DF2\u5230\u4F4D\uFF0C\u8BF7\u56DE\u6B63",t];(!sn||!Je?.length&&ir>.02&&Je!==null||ir>.25&&(!Je||Math.hypot(sn.x-gt.x,sn.z-gt.z)>.12||Gt(sn.t-gt.t)>.055))&&Xx();let e=Je?.[0];for(let a=1;a<=10;a++){let l=fs(Bc(gt,Me*a*.08));if(l&&(pe||e?.dir===Me&&Gt(Ft-e.wheel)<.05))return["\u5148\u505C\uFF0C\u63A5\u8FD1\u969C\u788D\u7269","\u6309\u5F53\u524D\u65B9\u5411\u7EA6 "+(a*.08).toFixed(2)+" \u7C73\u4F1A"+l+"\u3002\u5148\u677E\u5F00\u518D\u8C03\u6574\u3002"]}if(!e)return["\u6682\u672A\u627E\u5230\u53EF\u884C\u8DEF\u7EBF","\u6362\u6321\u8C03\u6574\u6216\u70B9\u64A4\u56DE\u3002"+t];let i=e.wheel-Ft,s=e.dir>0?"\u5012\u8F66":"\u524D\u8FDB",r=e.len.toFixed(1);if(Gt(i)>.035)return[(pe?"\u5148\u505C\uFF0C":"")+Dn(Ft,e.wheel),(Ft&&e.wheel?"\u76EE\u6807\u4E3A"+Ke(e.wheel)+"\u3002":"")+"\u7136\u540E"+s+"\u7EA6 "+r+" \u7C73\u3002"+(e.wheel&&e.dir>0?"\u770B"+Rn(e.wheel)+"\u955C\uFF0C\u7559\u610F\u8F66\u5C3E\u3002":"\u6CE8\u610F\u4E24\u4FA7\u95F4\u8DDD\u3002")];let o=Je[1];return pe&&e.dir!==Me?["\u5148\u677E\u5F00\uFF0C\u518D\u6362\u6321",s+"\u7EA6 "+r+" \u7C73\uFF0C\u6CE8\u610F\u89C2\u5BDF\u4E24\u4FA7\u3002"]:pe&&e.len<.36&&o?["\u51C6\u5907\u677E\u5F00 \xB7 "+r+" \u7C73",o.dir!==Me?"\u505C\u8F66\u540E\u6362\u6321\u8C03\u6574\u3002":"\u505C\u8F66\u540E"+Dn(e.wheel,o.wheel)+"\u3002"]:[(e.dir!==Me?"\u6362\u6321":"")+s+"\u7EA6 "+r+" \u7C73",o?"\u5230\u70B9\u677E\u5F00\uFF0C\u518D"+(e.dir!==o.dir?"\u6362\u6321\uFF0C":"")+Dn(e.wheel,o.wheel)+"\u3002":"\u63A5\u8FD1\u76EE\u6807\u65F6\u677E\u5F00\uFF0C\u81EA\u5DF1\u63A7\u5236\u505C\u8F66\u70B9\u3002"]}function Jx(){let[n,t]=At?[At.frame.title,At.frame.tip]:Zx();if((At||nn)&&[6,12].includes(de)&&!ae&&(t="\u4E0E\u8F66\u4F4D\u65B9\u5411\u76F8\u5DEE "+Math.round(Gt(je(gt,Kt).t)*180/Be)+"\xB0\u3002"+t),(At||nn)&&de===31&&(t+=" \u8DDD\u8DEF\u6CBF "+Math.round(Wi(gt,vs.filter(i=>i.kind==="curb"))[0].gap*100)+" \u5398\u7C73\u3002"),(nn||At)&&[17,18,19,32].includes(de)&&!ae){let i=Ce(gt),s=de===32?-1:1,r=o=>Math.round((1.55-s*We(i,s*.9,o).x)*100);t=Rn(s)+"\u8FB9\u7EBF \xB7 \u8F66\u5934 "+r(-2.2)+" / \u8F66\u5C3E "+r(2.2)+" \u5398\u7C73\u3002"+t}if([13,16].includes(de)&&nn&&!ae&&Je?.[0]?.wheel&&(t="\u70B9\u300C\u5F2F\u9053\u5DE6\u6253\u300D\u53EF\u8BBE\u53C2\u8003\u89D2\u5EA6\u3002"+t),re&&we===4&&!xe&&nn&&!ae){let i=2.1+ne*gt.x-1.1*ne*di(gt.t)-.9*Gt(ds(gt.t))-2.2*Gt(di(gt.t));i<.68&&(t=Rn(-ne)+"\u524D\u89D2\u9760\u8FD1\u82B1\u575B\uFF0C\u6A2A\u5411\u4F59\u91CF\u7EA6 "+Math.round(i*100)+" \u5398\u7C73\u3002"+t)}if(T("step").textContent=At?"\u6559\u7EC3\u793A\u8303":ae?"\u5DF2\u5239\u505C":te?"\u4E13\u9879\u7EC3\u4E60":nn?"\u5B9E\u65F6\u63D0\u793A":Di==="risk"?"\u98CE\u9669\u63D0\u9192":"\u72EC\u7ACB\u7EC3\u4E60",T("action").classList.toggle("crossTurn",/向[左右]打 [23](?:\.\d+)? 圈/.test(n)),T("action").textContent=n,T("hint").textContent=t,te?.task&&n==="\u65B9\u5411\u6B63\u786E"){let i=document.createElement("button");i.id="nextDrill",i.textContent="\u4E0B\u4E00\u9898",i.onclick=()=>Of(te.kind),T("hint").append(i)}if(ae){let i=document.createElement("button");i.textContent=ae==="\u505C\u8F66\u6210\u529F"?"\u518D\u7EC3\u4E00\u6B21":"\u9000\u56DE\u4E0A\u4E00\u6B65",i.onclick=ae==="\u505C\u8F66\u6210\u529F"?Sn:Sf,T("hint").replaceChildren(i)}for(let i of["l","r"])T(i).querySelector("small").textContent="0.25\u5708";fn&&!T("settings").open&&or(),At||Qx(n,t);let e=gh(Ft);T("steer").style.setProperty("--rim",e),T("turnArc").setAttribute("stroke-dasharray",mh(Ft)+" 100"),T("turnArc").setAttribute("transform","rotate(-90) scale(1 "+(Ft<0?-1:1)+")"),T("num").setAttribute("aria-label",Ke(Ft)),T("num").classList.toggle("longTurn",Xn(Ft).length>5),T("wheel").style.transform="rotate("+Ft*360+"deg)",T("num").innerHTML=Ft&&!kr(Ft)?Rn(Ft)+"\u6253<span>"+Xn(Ft)+"</span>":Ke(Ft),T("speed").innerHTML=(pe*3.6).toFixed(1)+" <span>km/h</span>",T("reverse").classList.toggle("active",Me===1),T("forward").classList.toggle("active",Me===-1),T("go").innerHTML=At?pe?"\u793A\u8303\u884C\u9A76\u4E2D":"\u5DF2\u505C\u8F66":Me===1?"\u6309\u4F4F\u5012\u8F66 <kbd>\u2193</kbd>":"\u6309\u4F4F\u524D\u8FDB <kbd>\u2191</kbd>"}function Sf(){He();let n=_s.pop();if(!n)return Sn();Le.length=n[3],ms=Le.at(-1).time,Je=null,pe=0,[gt,Ft]=n,Dr(n[2]),ae="",He(),$t=!0,sn=null,$e()}var kc="actual",Rr=!1;T("extent").onclick=()=>{Rr=!Rr,$t=!0};T("meters").oninput=()=>{$t=!0};function bf(n){kc=n;for(let t of T("trial").children)t.classList.toggle("active",t.dataset.wheel===n),t.setAttribute("aria-pressed",String(t.dataset.wheel===n));$t=!0}for(let n of T("trial").children)n.onclick=()=>bf(n.dataset.wheel);function $x(n,t){let e=kc==="actual"?Ft:Number(kc),i=Number(T("meters").value),s=bh(gt,Me,e,i,fs);T("traceLabels").hidden=!e;let r=Ce(s.pose),o=s.hit?"#ff736c":"#9fe9ff";n.save(),n.translate(r.x,r.z),n.rotate(-r.t),n.fillStyle=o+"40",n.fillRect(-.9,-2.2,1.8,4.4),n.strokeStyle=o,n.lineWidth=Math.max(.06,3/t),n.strokeRect(-.9,-2.2,1.8,4.4),n.fillStyle=o,n.fillRect(-.55,-2.15,1.1,.22),n.restore();let a=T("forecast");return a.style.color=o,a.textContent=(Me===1?"\u5012\u8F66":"\u524D\u8FDB")+" "+i.toFixed(1)+" \u7C73 \xB7 "+(s.hit?"\u7EA6 "+s.len.toFixed(2)+" \u7C73"+s.hit:"\u9884\u8BA1\u8F6C\u8FC7 "+Math.round(Gt(s.pose.t-gt.t)*180/Be)+"\xB0"),s}function Kx(){if(T("map").hidden)return;let n=Kt||gt,t=T("mapbox").classList.contains("large"),e=t&&rr&&!At&&!ae;T("pathPreview").hidden=T("extent").hidden=!e,T("extent").textContent=Rr?"\u770B\u8FD1\u5904":"\u770B\u5168\u573A";let i=T("map"),s=i.getContext("2d"),r=i.width=i.clientWidth*2,o=i.height=i.clientHeight*2,a=e&&!Rr,l=!a&&(t||[13,16].includes(de)),c=a?gt.x:l?0:(gt.x+n.x)/2,h=a?gt.z:l?4:re&&!xe?5.2:(gt.z+n.z)/2,u=a?Math.min(r,o)/20:l?Math.min(r/30,o/26):Math.min(r/Math.max(16,Gt(gt.x-n.x)+9),o/Math.max(re&&!xe?Math.max(19,2*Gt(gt.z-h)+7):13,Gt(gt.z-n.z)+8));Nc={X:c,Z:h,scale:u,w:r,h:o},s.translate(r/2,o/2),s.scale(u,u),s.translate(-c,-h),s.lineWidth=.08,s.strokeStyle="#b6974d",s.strokeRect(-14,-8,28,24);for(let g of De)g.kind!=="ego"&&!g.unmarked&&qn(s,g,u);if(At){let g=At.segments[At.frame.index];Sa(s,g.pose,g,u)}if(qn(s,Ce(gt),u),!rr||At)return;let p=We(Ce(gt),0,-1.6);for(let g of[-1,1])s.save(),s.translate(p.x+g*.87*ds(gt.t),p.z-g*.87*di(gt.t)),s.rotate(-gt.t+Ft/1.5*Math.atan(2.7/4)),s.fillStyle="#ffdb60",s.fillRect(-.12,-.36,.24,.72),s.restore();let f=e?$x(s,u):{wheel:Ft,len:6.3,dir:Me};Sa(s,gt,f,u),s.beginPath();for(let g=0;g<=60;g++){let v=Ue(gt,f.len*g/60*Me,f.wheel);s.lineTo(v.x,v.z)}s.strokeStyle="#ffdc66",s.setLineDash([.33,.2]),s.lineWidth=.13,s.stroke()}function wf(n,t,e){if(!ae){if(fn&&$e(),e&&$c(e),["fullL","center","fullR","l","r"].includes(t)){zc=0;let i=t==="l"?-1:1,s={fullL:[13,16].includes(de)?Ie.path[1].wheel:-1.5,center:0,fullR:1.5}[t];if(s===void 0&&(s=Math.max(-1.5,Math.min(1.5,(Cn??Ft)+i*.25))),be)return;us=null,Cn=s}t==="go"&&(ps=!1),t==="go"&&![...fi.values()].includes("go")&&(_s.push([{...gt},Ft,Me,Le.length]),Lr("\u8D77\u6B65")),fi.set(n,t),T(t).classList.add("held"),$t=!0}}function Ef(n){$t=!0;let t=fi.get(n);fi.delete(n),t==="go"&&![...fi.values()].includes("go")&&Lr("\u505C\u8F66"),t&&T(t).classList.remove("held")}for(let n of["l","r","center","fullL","fullR","go"]){let t=T(n);t.onpointerdown=e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),wf(e.pointerId,n)},t.onlostpointercapture=e=>Ef(e.pointerId)}var Cr=T("grip");Cr.onpointerdown=n=>{if(ae||be||n.button!==0)return;n.preventDefault(),fn&&$e(),Cr.setPointerCapture(n.pointerId);let t=Cr.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=n.clientX-e,r=n.clientY-i;us=null,Cn=null,$t=!0,be={id:n.pointerId,cx:e,cy:i,size:t.width,x:s,y:r,slide:Math.hypot(s,r)<t.width*.215}};function df(n){let t=n.clientX-be.cx,e=n.clientY-be.cy,i=0;be.slide?i=2*(t-be.x)/be.size:Math.min(Math.hypot(t,e),Math.hypot(be.x,be.y))>be.size*.11&&(i=Math.atan2(be.x*e-be.y*t,be.x*t+be.y*e)/(2*Be)),be.x=t,be.y=e,jc(Ft+i)}Cr.onpointermove=n=>{if(be?.id!==n.pointerId)return;let t=n.getCoalescedEvents?.();if(t?.length)for(let e of t)df(e);else df(n)};Cr.onlostpointercapture=n=>{be?.id===n.pointerId&&(be=null,$t=!0,jc(Gt(Ft)<.005?0:Ft))};T("map").onclick=n=>{if(At||ae||pe||!Nc)return;let{X:t,Z:e,w:i,h:s,scale:r}=Nc,o=T("map").getBoundingClientRect(),a=t+((n.clientX-o.left)/o.width-.5)*i/r,l=e+((n.clientY-o.top)/o.height-.5)*s/r;if(xe){if(Ie)return;let c=De.find(u=>{let p=mn({x:a,z:l},u);return u.kind==="bay"&&Gt(p.x)<u.w/2&&Gt(p.z)<u.h/2});if(!c)return;let h=We(c,c.side||0,c.shift||0);if(vs.some(u=>yi(u,{...h,w:1.8,h:4.4,t:c.t})))return;for(let u of De)u.kind==="bay"&&(u.target=u===c);for(let u of xe)u.kind==="bay"&&(u.target=u.x===c.x&&u.z===c.z);nh.reset(),Kt=fr(De),Je=null,sn=null,mf(De,ui,ne),$e(),gs="",$t=!0;return}if(re&&Gt(a-3.25*ne)<1.6&&l>=2&&l<=9)Oc(3.25*ne,Math.max(4.55,Math.min(6.45,l)));else if(!re&&l>=2&&l<=7.1){let c=tr.find(h=>Gt(h-a)<=1.55);c!==void 0&&Oc(c,4.55)}};T("reverse").onclick=()=>{He(),$c(1),$t=!0};T("forward").onclick=()=>{He(),$c(-1),$t=!0};T("side").onclick=()=>{ne=-ne,Sn()};function ca(n){Di=n,nn=n==="full",sn=null,Je=null,$t=!0,$e(),T("guide").firstChild.textContent=Di==="risk"?"\u98CE\u9669\u63D0\u9192 ":Di==="none"?"\u72EC\u7ACB\u7EC3\u4E60 ":"\u5B9E\u65F6\u63D0\u793A ",T("level").value=Di,T("guide").classList.toggle("on",nn)}T("guide").onclick=()=>ca(nn?"none":"full");T("reset").onclick=Sn;T("zoom").onclick=()=>{At||(He(),pe=0),T("mapbox").classList.toggle("large"),Rr=!1,bf("actual")};T("help").onclick=()=>{He(),document.querySelector("dialog").showModal()};T("ok").onclick=()=>document.querySelector("dialog").close();onkeydown=n=>{if(!T("home").hidden||At||document.querySelector("dialog[open]"))return;if(T("mapbox").classList.contains("large")){n.key==="Escape"&&T("zoom").click();return}let t=n.code,e={ArrowLeft:"l",ArrowRight:"r",KeyA:"l",KeyD:"r",Space:"center",ArrowDown:"go",ArrowUp:"go"}[t];e&&(n.preventDefault(),n.repeat||wf(t,e,t==="ArrowDown"?1:t==="ArrowUp"?-1:0))};onkeyup=n=>Ef(n.code);onblur=He;onresize=()=>$t=!0;var pf=0;function Vc(n){let t=Math.min(.08,(n-pf)/1e3);if(pf=n,!T("home").hidden||!gt){requestAnimationFrame(Vc);return}if(At)At.playing&&!T("chat").open&&lr(At.time+t*At.rate);else if(!document.querySelector("dialog[open]")){Yx(t);let e=Le.at(-1);(pe||Ft!==e.turn||Me!==e.gear||ae!==e.stopped||gt.x!==e.pose.x||gt.z!==e.pose.z)&&(ms+=t,(ms-e.time>=.08||!pe)&&Le.push(Ur()))}if($t){let e=[gt.x,gt.z,gt.t,re,ne,Ft,sr,Ui,Ir,innerWidth,innerHeight].join();e!==gs&&(Wx(gt,Ft,sr,rr,xf,_f,Ui,Ir),gs=e),Kx(),Jx(),$t=!1}requestAnimationFrame(Vc)}function Qc(n){document.body.classList.toggle("immersive",n),T("exitScreen").hidden=!n,Fi()}T("fullscreen").onclick=()=>{Qc(!0),document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().catch(()=>{})};function th(){Qc(!1),document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{})}T("exitScreen").onclick=th;document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Qc(!1)});document.addEventListener("keydown",n=>{n.key==="Escape"&&!T("exitScreen").hidden&&!document.querySelector("dialog[open]")&&th()});var Ui=0,Kn=null,Ir=!1,er=T("world"),Hc=T("lookFront");function eh(n){Ui=Math.max(-Be,Math.min(Be,n));let t=Math.round(Gt(Ui)*180/Be);document.body.classList.toggle("looking",t>0),Hc.hidden=!t,Hc.textContent=(Ui>0?"\u5DE6":"\u53F3")+t+"\xB0 \xB7 \u56DE\u6B63\u89C6\u7EBF",$t=!0}function ha(){Kn=null,eh(0)}Hc.onclick=ha;var Gc=T("viewMode");function Tf(n){Ir=n,document.body.classList.toggle("outside",n),Gc.setAttribute("aria-pressed",String(n)),Gc.textContent=n?"\u56DE\u9A7E\u9A76\u4F4D":"\u8F66\u5916\u89C6\u89D2",er.setAttribute("aria-label",n?"\u8F66\u5916\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u7ED5\u8F66\u89C2\u5BDF":"\u9A7E\u9A76\u89C6\u89D2\uFF0C\u5DE6\u53F3\u62D6\u52A8\u8F6C\u5934"),ha()}Gc.onclick=()=>Tf(!Ir);er.onpointerdown=n=>{xs||Kn||n.button!==0||(er.setPointerCapture(n.pointerId),Kn={id:n.pointerId,x:n.clientX,yaw:Ui,span:Math.min(400,er.clientWidth*.42)})};er.onpointermove=n=>{if(n.pointerId!==Kn?.id)return;let t=n.clientX-Kn.x;(Gt(t)>4||Ui!==Kn.yaw)&&eh(Kn.yaw+t*Be/Kn.span)};er.onlostpointercapture=n=>{n.pointerId===Kn?.id&&(Kn=null,Gt(Ui)<Be/36&&eh(0))};function ua(n){sr=n,T("rear").hidden=!n,T("camera").setAttribute("aria-expanded",String(n));let t=Gn?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u5F00\u5012\u8F66\u5F71\u50CF":"\u5012\u8F66\u5F71\u50CF";T("camera").setAttribute("aria-label",n?"\u5173\u95ED\u5012\u8F66\u5F71\u50CF":t),T("cameraLabel").textContent=n?"\xD7":t,Fi()}T("camera").onclick=()=>{Gn&&Fr(!1),ua(!sr)};T("undo").onclick=()=>{!At&&_s.length&&Sf()};var Nr=T("settings"),In="",fn=!1,Wc=-1/0,ra=0,Hn=null,Xc,na="",Lc=0,qc=!1;function jx(){let t={\u5F53\u524D:[T("driveTitle").textContent,At?"\u793A\u8303\u6682\u505C":"\u7EC3\u4E60\u6682\u505C",Me===1?"R \u5012\u6321":"D \u524D\u8FDB",Ke(Ft)].join(" \xB7 "),\u672C\u5730\u63D0\u793A:T("action").textContent,\u89C2\u5BDF\u8981\u70B9:T("hint").textContent,\u89C6\u89D2:xs?"\u4FEF\u89C6":Ir?"\u8F66\u5916":"\u9A7E\u9A76\u4F4D",\u5012\u8F66\u5F71\u50CF:sr};if(Gn)return{...t,\u76F2\u7EC3:!0};if(Kt){let e=je(gt,Kt);t.\u76F8\u5BF9\u76EE\u6807={\u5411\u53F3\u504F\u5398\u7C73:Math.round(e.x*100),\u5411\u540E\u504F\u5398\u7C73:Math.round(e.z*100),\u8F66\u5934\u5411\u5DE6\u504F\u5EA6:Math.round(e.t*180/Be)}}return t.\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73=Wi(gt,vs).slice(0,4).map(e=>[e.direction,gn[e.kind],Math.round(e.gap*100)]),At||(t.\u6700\u8FD1\u64CD\u4F5C=Le.filter(e=>e.kind).slice(-6).map(e=>({\u79D2:+e.time.toFixed(1),\u52A8\u4F5C:e.kind,\u6321\u4F4D:(e.kind==="\u6362\u6321"?e.to:e.gear)===1?"\u5012":"\u524D",\u65B9\u5411\u76D8:Ke(e.kind==="\u8F6C\u5411"?e.to:e.turn)}))),t}var nh=dh({getKey:()=>In,settings:()=>T("ai").click(),snapshot:jx,pause:()=>{He(),pe=0,$e(),$t=!0}});function $e(){clearTimeout(Xc),Hn?.abort(),Hn=null,na="",qc=!1,T("comment").textContent=""}function ta(){return fn&&nn&&Kt&&!At&&!ae&&!pe&&!be&&Cn===null&&!fi.size&&T("home").hidden&&!document.hidden&&!document.querySelector("dialog[open]")&&!T("mapbox").classList.contains("large")}document.addEventListener("visibilitychange",()=>{document.hidden&&$e(),$t=!0});document.addEventListener("close",()=>{$t=!0},!0);function or(){T("ai").classList.toggle("on",fn),T("ai").textContent=fn?nn&&Kt&&!At?Hn?"\u8BB2\u89E3\u4E2D":"AI \u5F00":"AI \u6682\u505C":"AI \u8BB2\u89E3",T("notice").textContent=(fn?"\u5DF2\u5F00\u542F \xB7 \u672C\u8F6E "+ra+"/20":"\u5DF2\u5173\u95ED")+" \xB7 "+(In?"\u5BC6\u94A5\u5DF2\u914D\u7F6E":"\u672A\u914D\u7F6E\u5BC6\u94A5"),T("clearKey").disabled=!In,T("disable").hidden=!fn,T("enable").hidden=fn,T("saveKey").textContent=In?"\u66F4\u6362\u5BC6\u94A5":"\u4FDD\u5B58\u5BC6\u94A5"}function fa(){nh.stop(),Ve?.abort(),fn=!1,$e(),or(),$t=!0}T("ai").onclick=()=>{He(),or(),Nr.showModal()};Nr.onclose=()=>{T("keyInput").value="",$t=!0};T("cancel").onclick=()=>Nr.close();T("disable").onclick=()=>{fa(),Nr.close()};T("clearKey").onclick=()=>{In="",T("keyInput").value="",fa()};function Af(){let n=T("keyInput").value.trim();return/^[!-~]+$/.test(n)?(In=n,T("keyInput").value="",fa(),!0):(T("notice").textContent="\u8BF7\u8F93\u5165\u6709\u6548\u7684 API \u5BC6\u94A5",!1)}T("saveKey").onclick=Af;T("enable").onclick=()=>{(!In||T("keyInput").value)&&!Af()||(!nn&&!Gn&&ca("full"),fn=!0,ra=0,Wc=-1/0,$e(),or(),Nr.close(),$t=!0)};function Qx(n,t){if(!fn)return;if(!ta()){na&&$e();return}let e=[Me,Ft,gt.x,gt.z,gt.t,n,t].join("|"),i=performance.now();if(na!==e&&($e(),na=e,Lc=Math.max(i+700,Wc+6e3)),qc||Hn)return;if(ra>=20){T("comment").textContent="\u672C\u8F6E AI \u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A",fn=!1,or();return}if(i<Lc){clearTimeout(Xc),Xc=setTimeout(()=>{$t=!0},Math.ceil(Lc-i));return}let s=Wi(gt,vs).slice(0,3).map(l=>[l.direction,gn[l.kind],Math.round(l.gap*100)]),r={scene:T("driveTitle").textContent,gear:Me>0?"\u5012":"\u524D",turn:Ft,pose:gt,goal:Kt,msg:n,tip:t,\u6700\u8FD1\u969C\u788D\u7269\u5398\u7C73:s};Wc=i,ra++,qc=!0;let o=Hn=new AbortController;or();let a=setTimeout(()=>{Hn===o&&(Hn=null,o.abort(),$t=!0,ta()&&(T("comment").textContent="\u8BB2\u89E3\u8D85\u65F6\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"))},5e3);fetch("https://api.deepseek.com/chat/completions",{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",Authorization:"Bearer "+In},signal:o.signal,body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:100,messages:[{role:"system",content:"\u4F60\u662F\u7F51\u9875\u505C\u8F66\u6A21\u62DF\u6559\u7EC3\u3002\u7528\u4E00\u53E5\u4E0D\u8D85\u8FC728\u4E2A\u6C49\u5B57\u7684\u53E3\u8BED\u89E3\u91CA\u5F53\u524D\u63D0\u793A\u7684\u539F\u56E0\u6216\u770B\u955C\u8981\u70B9\u3002\u4EE5msg\u548Ctip\u4E3A\u51C6\uFF0C\u4E0D\u7ED9\u65B0\u6307\u4EE4\uFF0C\u5F15\u7528\u5708\u6570\u65F6\u6CBF\u7528\u539F\u6709\u963F\u62C9\u4F2F\u6570\u5B57\u548C\u5DE6\u53F3\u65B9\u5411\uFF0C\u53EA\u6839\u636E\u7ED9\u5B9A\u6570\u636E\u89E3\u91CA\u89C2\u5BDF\u91CD\u70B9\uFF0C\u4E0D\u590D\u8FF0\u63D0\u793A\u3002\u53EA\u8F93\u51FA\u89E3\u91CA\u3002"},{role:"user",content:JSON.stringify(r)}]})}).then(async l=>{if(!l.ok)throw Error(String(l.status));let c=(await l.json()).choices[0].message.content.trim();if(!c)throw Error();Hn===o&&ta()&&!o.signal.aborted&&performance.now()-i<5e3&&(T("comment").textContent="AI \xB7 "+c.slice(0,45))}).catch(l=>{if(Hn!==o||!ta())return;let c={401:"\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u66F4\u6362",402:"AI \u4F59\u989D\u4E0D\u8DB3",429:"\u8BF7\u6C42\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u5F00\u542F"}[l.message];c?(fa(),T("comment").textContent=c):T("comment").textContent="\u672C\u6B21\u8BB2\u89E3\u4E0D\u53EF\u7528\uFF0C\u7EE7\u7EED\u672C\u5730\u63D0\u793A"}).finally(()=>{clearTimeout(a),Hn===o&&(Hn=null,$t=!0)})}var t_=Uh(n=>{Ie=de=null,te=null,xe=n,Sn()});T("edit").onclick=()=>{He(),pe=0,$t=!0,t_(De.map(n=>n.kind==="ego"?Ce(gt):n))};var Ni=T("report"),Ee=T("timeline"),Yt,Ve,Cf=!1,Rf="parking.replays.1",Dc=0,da=[];function If(){try{return JSON.parse(localStorage.getItem(Rf)||"[]")}catch{return[]}}function ih(){let n=If(),t=n.findIndex(e=>e.id===Yt.id);for(t===-1?n.unshift(Yt):n[t]=Yt,n.splice(8);n.length;)try{localStorage.setItem(Rf,JSON.stringify(n));return}catch{if(n.at(-1).id===Yt.id)break;n.pop()}T("detail").textContent+=" \u5B58\u50A8\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u672C\u6B21\u4EC5\u5728\u9875\u9762\u5185\u53EF\u56DE\u770B\u3002"}function e_(){let n=If();if(!n.length){T("homeNotice").textContent="\u8FD8\u6CA1\u6709\u7EC3\u4E60\u8BB0\u5F55\u3002\u9A7E\u9A76\u540E\u70B9\u300C\u7ED3\u675F\u590D\u76D8\u300D\uFF0C\u5C31\u53EF\u4EE5\u5728\u8FD9\u91CC\u56DE\u770B\u3002";return}let t=T("savedRuns");t.replaceChildren(...n.map((e,i)=>new Option(new Date(e.id).toLocaleString("zh-CN")+" \xB7 "+e.name+(e.score===null?"":" \xB7 "+e.score+" \u5206"),i))),t.onchange=()=>{Oi(),Ve?.abort(),Ve=null,Yc(n[+t.value],!0)},Yc(n[0],!0)}function Yc(n,t=!1){$e(),da=Ea(n),Yt=n,Cf=t,T("savedRuns").hidden=!t,T("grade").textContent=(Yt.score===null?"":Yt.score+" \u5206 \xB7 ")+Yt.result,T("summary").textContent=Yt.summary,T("detail").textContent=Yt.name+" \xB7 "+Yt.detail,T("counts").textContent=Yt.events.length+" \u6B21\u64CD\u4F5C \xB7 "+Yt.distance+" \u7C73\u3000"+Object.entries(Yt.counts).map(([e,i])=>e+i).join(" "),T("events").replaceChildren(),Yt.events.forEach((e,i)=>{let s=document.createElement("button");s.textContent=i+1+"\u3000"+e.actual+"\u3000"+e.time.toFixed(1)+"s",s.onclick=()=>{Oi(),Ee.value=e.index,ar()},T("events").append(s)}),T("branch").hidden=T("retry").hidden=t,T("nextLesson").hidden=t||!Yt.passed||Ms().size===ur.length,T("reviewHome").hidden=t,T("resume").textContent=t?"\u8FD4\u56DE\u9996\u9875":"\u7EE7\u7EED\u9A7E\u9A76",nr=!1,T("stepStatus").textContent="",T("judge").hidden=Yt.score===null||!Yt.events.length,Zc(Yt.ai||""),Ee.max=String(Yt.frames.length-1),Ee.value=Ee.max,Ni.open||Ni.showModal(),Ni.scrollTop=0,ar(),Pr()}function Zc(n){T("judgement").textContent=n;let t=n.match(/^(?:关键失误|优先优化)\s*[：:]?\s*第\s*(\d+)\s*步/),e=Number(t?.[1]),i=T("keyStep");i.hidden=!Yt.events[e-1],!i.hidden&&(i.textContent="\u56DE\u770B\u7B2C "+e+" \u6B65",i.onclick=()=>{T("events").children[e-1].click(),T("trace").scrollIntoView({block:"start"})})}var Pf=12,nr=!1;function Pr(){let n=Yt.notes?.length||0,t=Yt.events.length,e=T("judgeSteps");e.hidden=T("judge").hidden,e.disabled=!nr&&(!!Ve||n===t),e.textContent=nr?"\u6682\u505C\u70B9\u8BC4 "+n+"/"+t:n===t?"\u5DF2\u70B9\u8BC4\u5168\u90E8 "+t+" \u6B65":(n?"\u7EE7\u7EED\u70B9\u8BC4":"AI \u9010\u6B65\u70B9\u8BC4")+" \xB7 "+Math.ceil((t-n)/Pf)+" \u6B21\u8BF7\u6C42",T("judge").disabled=!!Ve;for(let s=0;s<n;s++)T("events").children[s].classList.add("annotated");let i=Yt.events.findLastIndex(s=>s.index<=+Ee.value);Lf(i)}function Lf(n){let t=Yt.notes?.[n];T("stepNote").hidden=!t,T("stepNote").textContent=t?"AI \u7B2C "+(n+1)+" \u6B65 \xB7 "+t:""}T("judgeSteps").onclick=async()=>{if(nr){Ve?.abort();return}if(!In){T("stepStatus").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u518D\u70B9\u9010\u6B65\u70B9\u8BC4\u3002",T("ai").click();return}let n=Yt,t=n.notes??=[];for(nr=!0;t.length<n.events.length;){let e=Ve=new AbortController,i=setTimeout(()=>e.abort("timeout"),6e4),s=t.length,r=Math.min(s+Pf,n.events.length);T("stepStatus").textContent="\u6B63\u5728\u70B9\u8BC4\u7B2C "+(s+1)+" \u81F3 "+r+" \u6B65\uFF0C\u70B9\u5DF2\u6807\u8BB0\u7684\u6B65\u9AA4\u53EF\u67E5\u770B\u3002",Pr();try{let o=await Ta(In,n,e.signal,da,{from:s,end:r});if(Ve!==e)return;t.push(...o),ih()}catch(o){if(Ve!==e)return;T("stepStatus").textContent=(e.signal.aborted?e.signal.reason==="timeout"?"\u8BF7\u6C42\u8D85\u65F6":"\u5DF2\u6682\u505C":o.message)+"\uFF0C\u5DF2\u5B8C\u6210 "+t.length+" \u6B65\u3002";break}finally{clearTimeout(i)}}Ve=null,nr=!1,t.length===n.events.length&&(T("stepStatus").textContent="\u5168\u90E8\u70B9\u8BC4\u5B8C\u6210\u3002\u70B9\u51FB\u4EFB\u4E00\u6B65\uFF0C\u67E5\u770B AI \u5EFA\u8BAE\u3002"),Pr()};T("judge").onclick=async()=>{if(!In){T("judgement").textContent="\u8BF7\u5148\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u8FD4\u56DE\u590D\u76D8\u540E\u518D\u70B9\u8BC4\u3002",T("ai").click();return}let n=Ve=new AbortController,t=Yt,e=setTimeout(()=>n.abort(),35e3);Pr(),Zc("\u6B63\u5728\u5206\u6790\u64CD\u4F5C\u4E0E\u8F6C\u5411\u65F6\u673A\u2026");try{let i=await Ta(In,t,n.signal,da);if(Ve!==n)return;t.ai=i,Zc(i),ih()}catch(i){Ve===n&&(T("judgement").textContent="\u70B9\u8BC4\u672A\u5B8C\u6210\uFF0C"+(n.signal.aborted?"\u8BF7\u6C42\u8D85\u65F6":i.message)+"\u3002\u672C\u5730\u590D\u76D8\u53EF\u7EE7\u7EED\u4F7F\u7528\u3002")}finally{clearTimeout(e),Ve===n&&(Ve=null,Pr())}};function Df(n){let t=n>0?Yt.events.findIndex(e=>e.index>+Ee.value):Yt.events.findLastIndex(e=>e.index<+Ee.value);t<0?(Oi(),Ee.value=n>0?Ee.max:0,ar()):T("events").children[t].click()}T("prevAction").onclick=()=>Df(-1);T("nextAction").onclick=()=>Df(1);function ar(){let{frames:n,items:t}=Yt,e=Cf?[]:la,i=Yt.events.findLastIndex(p=>p.index<=+Ee.value);Lf(i);let s=Yt.events[i];T("compare").textContent=s?"\u7B2C "+(i+1)+" \u6B65 \xB7 "+s.actual+"\u3002"+Ih(da[i])+"\u53C2\u8003\u64CD\u4F5C\uFF1A"+s.tip:"\u8D77\u70B9 \xB7 \u70B9\u51FB\u64CD\u4F5C\u53EF\u5B9A\u4F4D\u5230\u52A8\u4F5C\u5F00\u59CB\u524D\u3002";let r=T("events");if(r.dataset.active!==String(i)||!r.querySelector(".selected")){r.querySelector(".selected")?.classList.remove("selected");let p=r.children[i];p&&(p.classList.add("selected"),r.scrollTop=p.offsetTop-r.clientHeight/2+p.offsetHeight/2),r.dataset.active=i}let o=n[+Ee.value],a=T("trace"),l=a.getContext("2d"),c=a.width=a.clientWidth*2,h=a.height=a.clientHeight*2,u=Math.min(c/30,h/26);l.translate(c/2,h/2),l.scale(u,u),l.translate(0,-4),l.strokeStyle="#aa8c51",l.lineWidth=.08,l.strokeRect(-14,-8,28,24);for(let p of t)p.kind!=="ego"&&qn(l,p,u);for(let[p,f]of[[e,"#e68878"],[n,"#86aabc"],[n.slice(0,+Ee.value+1),"#ffd059"]]){l.beginPath();for(let g of p)l.lineTo(g.pose.x,g.pose.z);l.lineWidth=.14,l.strokeStyle=f,l.stroke()}if(s?.step){let p=s.step,f=n[s.index].pose;l.beginPath();for(let g=0;g<=50;g++){let v=Ue(f,p.len*p.dir*g/50,p.wheel);l.lineTo(v.x,v.z)}l.setLineDash([.28,.14]),l.strokeStyle="#64f6c9",l.lineWidth=.15,l.stroke(),l.setLineDash([])}qn(l,Ce(o.pose),u),Yt.ghost&&+Ee.value===n.length-1&&(l.save(),l.translate(Yt.ghost.x,Yt.ghost.z),l.rotate(-Yt.ghost.t),l.fillStyle="#c997ff55",l.fillRect(-.9,-2.2,1.8,4.4),l.strokeStyle="#dcafff",l.lineWidth=.14,l.setLineDash([.3,.14]),l.strokeRect(-.9,-2.2,1.8,4.4),l.restore()),T("moment").textContent=o.time.toFixed(1)+" \u79D2 \xB7 "+(o.gear===1?"\u5012\u6321":"\u524D\u8FDB")+" \xB7 "+Ke(o.turn)+(o.stopped?" \xB7 "+o.stopped:"")}var Gn=!1,ea,oa,pa="";function Fr(n){if(!(xs&&n)&&Gn!==n){n&&(ea={level:Di,guides:rr,map:!T("map").hidden}),n&&Tf(!1),Gn=n,document.body.classList.toggle("blind",n),T("blindMode").checked=T("blindHome").checked=n,ua(!1);for(let t of["level","guides","overview"])T(t).disabled=n;Or(n?!1:ea.map,!1),rr=T("guides").checked=n?!1:ea.guides,ca(n?"none":ea.level),Fi()}}T("blindMode").onchange=n=>Fr(n.target.checked);function Uf(){He(),pe=0,$t=!0;for(let n of["guessX","guessT","guessGap"])T(n).value="";for(let n of["guessX","guessT"])T(n).parentNode.hidden=!Kt;T("measured").textContent=pa="",T("guess").showModal()}function Nf(){let n=[];if(oa=null,Kt){let i=je(gt,Kt),s=T("guessX").value,r=T("guessT").value;if(s!==""||r!==""){let o=We(Kt,s===""?i.x:+s*.52,i.z);oa=wt("ego",o.x,o.z,r===""?gt.t:Kt.t-r*.18),n.push("\u590D\u76D8\u672B\u5E27\u7D2B\u8272\u865A\u6846\u793A\u610F\u4F60\u7684\u5224\u65AD\uFF0C\u84DD\u8F66\u4E3A\u5B9E\u9645\u4F4D\u7F6E")}for(let[o,a,l,c,h]of[["guessX","\u4E2D\u5FC3",i.x*100,10," \u5398\u7C73"],["guessT","\u8F66\u5934",-i.t*180/Be,2,"\xB0"]]){let u=T(o).value,p=Gt(l)<=c?0:Math.sign(l),f=p?"\u504F"+Rn(l)+" "+Gt(l).toFixed(1)+h:o==="guessX"?"\u5C45\u4E2D":"\u5E73\u884C";n.push(a+f+(u===""?"":Number(u)===p?" \xB7 \u5224\u65AD\u6B63\u786E":" \xB7 \u518D\u5BF9\u7167\u4E24\u4FA7\u955C\u5B50"))}}let t=Wi(gt,vs),e=T("guessGap").value;t.length?(n.push("\u6700\u8FD1\u95F4\u9699\u7EA6 "+Math.round(t[0].gap*100)+" \u5398\u7C73"+(e!==""?"\uFF0C\u4F30\u8BA1\u8BEF\u5DEE "+Math.round(Gt(Number(e)-t[0].gap*100))+" \u5398\u7C73":"")),n.push(t.slice(0,3).map(i=>i.direction+"\u4FA7"+gn[i.kind]+" "+Math.round(i.gap*100)+" \u5398\u7C73").join(" \xB7 "))):n.push("\u573A\u5185\u6CA1\u6709\u53EF\u6D4B\u969C\u788D\u7269"),pa=T("measured").textContent=n.join(`\u3002
`)}T("measure").onclick=Uf;T("finish").onclick=()=>{pa="",oa=null,Gn?Uf():Ff()};T("reveal").onclick=Nf;T("backDrive").onclick=()=>T("guess").close();T("toReport").onclick=()=>{Nf(),T("guess").close(),Ff()};function Ff(){He(),pe=0,$t=!0,Le.push(Ur());let n=Ce(gt),t=Kt?.box,e=ae||"\u81EA\u7531\u9A7E\u9A76",i="";if(t){let l=wn(n,t),c=Gt(je(gt,Kt).t)*180/Be,h=De.some(p=>p.kind==="bay"&&!p.target&&Math.min(...wn(n,p))>=0);e=ae||(h?"\u505C\u9519\u8F66\u4F4D":Math.min(...l)<0?"\u8F66\u8EAB\u672A\u5B8C\u5168\u5165\u4F4D":c>5?"\u5DF2\u5165\u4F4D\uFF0C\u8C03\u6574\u671D\u5411":"\u505C\u8F66\u6210\u529F");let u=je(gt,Kt);de===31&&!En(gt,Kt)&&!ae&&Math.min(...l)>=0&&u.x<-.26&&(e="\u5DF2\u5728\u8F66\u4F4D\u5185\uFF0C\u4ECD\u9700\u9760\u53F3"),i="\u8F66\u4F4D\u5DE6\u3001\u53F3\u3001\u524D\u3001\u540E\u4F59\u91CF\uFF08\u5398\u7C73\uFF09 "+l.map(p=>Math.round(p*100)).join(" / ")+"\u3002\u5939\u89D2 "+c.toFixed(1)+"\xB0\u3002"+(Gt(u.x)>.05?"\u8DDD\u671F\u671B\u4F4D\u7F6E\u504F"+Rn(u.x)+" "+Math.round(Gt(u.x)*100)+" \u5398\u7C73\u3002":"")+(Math.min(...l)<0?"\u8D1F\u6570\u4E3A\u8D8A\u754C\u3002":"")+(Gt(Ft)>.03?"\u6CE8\u610F\u56DE\u6B63\u3002":"")}if(te?.task&&!ae&&(e=Gt(Ft-te.target)<.035?"\u65B9\u5411\u6B63\u786E":"\u518D\u8BD5\u4E00\u6B21",i="\u76EE\u6807\u4E3A"+(te.target?Ke(te.target):"\u56DE\u6B63")+"\u3002"),!ps){Dc=Date.now();try{let l=JSON.parse(localStorage.getItem("parking.sessions")||"[]");l.unshift({result:e,time:Date.now(),level:Di,scene:te?te.kind:xe?"\u81EA\u5B9A\u4E49":sa[+re][we]}),localStorage.setItem("parking.sessions",JSON.stringify(l.slice(0,100))),ps=!0}catch{}}let s=Rh(Le,De,Kt,Kc,te?.task?te:null),r=de!==null?Gi[de][1].replace(/[左右]/g,l=>ne<0&&de<=5?l==="\u5DE6"?"\u53F3":"\u5DE6":l):te?"\u4E13\u9879\u7EC3\u4E60":xe?"\u81EA\u7531\u7EC3\u4E60":sa[+re][we];if(i+=" "+s.extra+" "+pa+(la.length?" \u7816\u7EA2\u8272\u4E3A\u4E0A\u6B21\u8F68\u8FF9\u3002":""),Kt&&!te?.task&&Math.abs(je(gt,Kt).t)<.35&&Math.abs(je(gt,Kt).z)<2.6){let l=je(gt,Kt);Math.abs(l.t)>.055?i+=" \u5148\u8C03\u76F4\u3002\u8F66\u5934\u504F"+Rn(-l.t)+"\uFF0C\u505C\u8F66\u89C2\u5BDF\u4E24\u4FA7\uFF0C\u786E\u8BA4\u6709\u7A7A\u95F4\u540E\u5C0F\u5E45\u4FEE\u6B63\u3002":Math.abs(l.x)>.26?i+=" \u8F66\u8EAB\u5DF2\u5E73\u884C\uFF0C\u6574\u4F53\u504F"+Rn(l.x)+"\u3002\u53EF\u7EC3\u5411"+Rn(-l.x)+"\u5E73\u79FB\u3002":Math.abs(Ft)>.03&&(i+=" \u8F66\u8EAB\u65B9\u5411\u5DF2\u5BF9\u9F50\uFF0C\u65B9\u5411\u76D8\u8FD8\u9700\u56DE\u6B63\u3002")}if(de===23&&Math.abs(je(gt,Kt).z)<1){let l=De.find(c=>c.kind==="car"&&c.x<0);i+=" \u9A7E\u9A76\u4FA7\u90BB\u8F66\u6700\u8FD1\u95F4\u9699 "+Math.round(Wi(gt,[l])[0].gap*100)+" \u5398\u7C73\u3002"}let o=de!==null&&Kt&&!ae&&Mf()&&Number(s.distance)>.02;o&&xh(de);let a=Yt?.id===Dc?{notes:Yt.notes,ai:Yt.ai}:{};Yc({...s,...a,frames:Le,items:De,name:r,result:e,detail:i,ghost:oa,id:Dc,passed:o}),s.events.length&&ih()}T("retry").onclick=()=>{Ni.close(),Sn()};T("resume").onclick=()=>Ni.close();T("branch").onclick=()=>{Oi();let n=+Ee.value;for(;n>0&&Le[n].stopped;)n--;let t=Le[n];ps=!1,la=Le,Le=Le.slice(0,n+1),t.kind&&(Le[n]={...t,kind:void 0,to:void 0}),ms=t.time,gt={...t.pose},Ft=t.turn,Dr(t.gear),pe=0,ae="",_s=[],sn=null,Je=null,$e(),Ni.close(),$t=!0};function Of(n){ui="lot",de=Ie=null,T("lesson").close(),s_("\u70ED\u8EAB\u8BAD\u7EC3");let t=Math.random()<.5?-1:1;if(te={kind:n,start:0},n<2){let e=[.5,1,1.5][Math.floor(Math.random()*3)];xe=Kr(0).filter(i=>i.kind==="ego"),xe[0].z=0,te.target=t*e,te.task=Ke(te.target)+"\uFF0C\u8F66\u5C3E\u5411"+Rn(t),n===1&&(te.start=-t*[.5,1,1.5][Math.floor(Math.random()*3)],Math.random()<.5?(te.target=0,te.task="\u628A\u8F66\u8F6E\u56DE\u6B63"):te.task="\u76EE\u6807\u4E3A"+Ke(te.target))}else if(n<4)xe=Kr(n===2?0:3);else{vf(!1),we=2,ne=t,Sn(),xe=structuredClone(De),te={kind:n,start:0};let e=xe.find(i=>i.kind==="ego");e.x=t*(n===4?4.15:5+Math.random()*5)}Sn()}T("learn").onclick=()=>{He();try{let n=JSON.parse(localStorage.getItem("parking.sessions")||"[]");T("stats").textContent="\u672C\u673A\u6700\u8FD1 "+n.length+" \u6B21\u63D0\u4EA4\uFF0C\u505C\u8F66\u6210\u529F "+n.filter(t=>t.result==="\u505C\u8F66\u6210\u529F").length+" \u6B21\uFF0C\u65B9\u5411\u7B54\u5BF9 "+n.filter(t=>t.result==="\u65B9\u5411\u6B63\u786E").length+" \u6B21\u3002"}catch{}T("lesson").showModal()};Array.from(T("drills").children).forEach((n,t)=>n.onclick=()=>Of(t));T("closeLesson").onclick=()=>T("lesson").close();T("assist").onclick=()=>{He(),T("aids").showModal()};T("level").onchange=n=>ca(n.target.value);T("aidsDone").onclick=()=>T("aids").close();function Fi(){gs="",$t=!0}T("guides").onchange=n=>{rr=n.target.checked,Fi()};var Bf="parking.overview";function Or(n,t=!0){let e=T("mapbox"),i=T("toggleMap");if(e.classList.remove("large"),e.classList.toggle("collapsed",!n),T("map").hidden=!n,T("overview").checked=n,i.textContent=n?"\u9690\u85CF":Gn?"\u9000\u51FA\u76F2\u7EC3\uFF0C\u663E\u793A\u4FEF\u89C6\u56FE":"\u663E\u793A\u4FEF\u89C6\u56FE",At?.frame&&zf(),i.setAttribute("aria-expanded",String(n)),t)try{localStorage.setItem(Bf,String(n))}catch{}$t=!0}T("overview").onchange=n=>Or(n.target.checked);T("toggleMap").onclick=()=>{let n=T("map").hidden;Gn&&Fr(!1),Or(n)};try{Or(localStorage.getItem(Bf)!=="false",!1)}catch{}T("slow").onchange=n=>gf=n.target.checked;for(let[n,t]of["leftYaw","rightYaw"].entries())T(t).oninput=e=>{_f[n]=Number(e.target.value)*Be/180,Fi()};for(let[n,t]of["leftPitch","rightPitch"].entries()){T(t).oninput=i=>{xf[n]=Number(i.target.value)*Be/180,Fi()};let e=document.querySelectorAll(".mirror")[n];e.onclick=()=>{e.classList.toggle("enlarged"),Fi()}}var aa=0,ia=1;function Oi(){clearInterval(aa),aa=0,T("playTrace").textContent="\u64AD\u653E"}Ni.onclose=()=>{Oi(),Ve?.abort(),Ve=null,$t=!0};new ResizeObserver(()=>{Ni.open&&Yt&&ar()}).observe(T("trace"));T("playTrace").onclick=()=>{let n=Yt.frames;if(aa)return Oi();+Ee.value===n.length-1&&(Ee.value=0),T("playTrace").textContent="\u6682\u505C";let t=n[+Ee.value].time;aa=setInterval(()=>{for(t+=.04*ia;+Ee.value<n.length-1&&n[+Ee.value+1].time<=t;)Ee.value=+Ee.value+1;ar(),+Ee.value===n.length-1&&Oi()},40)};T("slower").onclick=()=>{ia=ia===1?.5:1,T("slower").textContent=ia+"\xD7"};Ee.oninput=()=>{Oi(),ar()};function zf(){T("trackKey").textContent=At.segments[At.frame.index].wheel&&!T("map").hidden?"\u7EFF \xB7 \u5185\u540E\u8F6E\u3000\u6A59 \xB7 \u5916\u524D\u89D2":""}function lr(n){At.time=Math.max(0,Math.min(At.total,n)),At.time>=At.total&&(At.playing=!1);let t=At.sample(At.time);gt=t.pose,Dr(t.gear),Ft=t.turn,pe=At.playing?t.speed:0,At.frame=t,$t=!0,zf(),T("progress").textContent=t.index+1+" / "+At.segments.length,T("showTime").textContent=At.time.toFixed(1)+" s",T("seekShow").value=At.time,T("pauseShow").textContent=At.playing?"\u6682\u505C":At.time>=At.total?"\u518D\u770B":"\u64AD\u653E"}function n_(){let n=Kc(gt);n?.length&&(At=Sh({...gt},n,de,ne),document.body.classList.add("showing"),T("showBar").hidden=!1,T("showRate").textContent="1\xD7",T("seekShow").max=At.total,lr(0),gs="")}function sh(n){let t=At.frame.remaining;At=null,document.body.classList.remove("showing"),T("showBar").hidden=!0,pe=0,gs="",$t=!0,T("mapbox").classList.remove("large"),n?(ms=0,_s=[],Le=[Ur()],ps=!1,sn={...gt},ir=0,Je=t,Ie&&(Ie={...Ie,resume:t})):Sn()}T("pauseShow").onclick=()=>{At.playing=!At.playing,lr(At.time>=At.total?0:At.time)};T("seekShow").oninput=n=>{At.playing=!1,lr(+n.target.value)};function kf(n){At.playing=!1;let t=Math.max(0,Math.min(At.segments.length-1,At.frame.index+n));lr(At.segments[t].start)}T("prevStep").onclick=()=>kf(-1);T("nextStep").onclick=()=>kf(1);T("showRate").onclick=()=>{At.rate=At.rate===1?2:At.rate===2?.5:1,T("showRate").textContent=At.rate+"\xD7"};T("take").onclick=()=>sh(!0);T("own").onclick=()=>sh(!1);T("demoHome").onclick=()=>T("homeBtn").click();function i_(n,t,e=!1){Fr(T("blindHome").checked),ne=t,re=n<5,we=re?3:2,te=xe=Ie=null,ui=re?"street":"lot",T("scenario").replaceChildren(...sa[+re].map((i,s)=>new Option(i,s))),de=n,[14,15,20,24,30].includes(n)&&(ui="garage"),(n===13||n===16||n===21)&&(ui={13:"ramp",16:"roof",21:"hill"}[n]),[8,26,31].includes(n)&&(ui="street"),n<5&&(we=[4,3,1,0,2][n],T("scenario").value=we),n>=6&&(Ie=Hi(n,!1,t),xe=Ie.items),Sn(),e&&n_()}T("world").addEventListener("webglcontextlost",Jc);var s_=Ah(i_,()=>{T("exitScreen").hidden||th(),At&&(At.playing=!1,lr(At.time)),He(),pe=0,$e(),Fi(),T("mapbox").classList.remove("large"),document.querySelectorAll(".enlarged").forEach(n=>n.classList.remove("enlarged"))},(n,t,e)=>{if(e){vf(e==="parallel");return}ui=t,Ie=de=null,te=null,xe=[wt("ego",0,0)],Sn(),n&&T("edit").click()},e_,()=>{At&&sh(!1)});requestAnimationFrame(Vc)});r_();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
