const $=id=>document.getElementById(id)
const prompt='你是泊车模拟器里的中文陪练。用户消息是提问时的场景快照和问题，以最新快照为准。先直接回答，再用两三句讲原因和观察要点。只按本地提示解释当前操作，区分方向盘当前位置和还需转动的圈数，左右说清楚，圈数用数字，极限叫打死。不要虚构看到的画面、距离或未提供的动作。盲练只讲判断方法，不透露具体答案。仅讨论模拟练习，纯文本，限180字。'

async function answer(key,messages,signal,append){
 const r=await fetch('https://api.deepseek.com/chat/completions',{
  method:'POST',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',signal,
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
  body:JSON.stringify({model:'deepseek-flash',thinking:{type:'disabled'},stream:true,max_tokens:550,
   messages:[{role:'system',content:prompt},...messages]})
 })
 if(!r.ok)throw Error(({'401':'密钥无效，请在设置里更换','402':'DeepSeek 余额不足','429':'请求太频繁，请稍后重试'})[r.status]||'服务暂不可用')
 if(r.headers.get('content-type')?.includes('application/json')){
  append((await r.json()).choices?.[0]?.message?.content||'')
  return
 }
 const reader=r.body.getReader(),decoder=new TextDecoder()
 let buffer='',finished=false
 try{
  while(true){
   const {value,done}=await reader.read()
   buffer+=decoder.decode(value,{stream:!done})
   const lines=buffer.split('\n')
   buffer=done?'':lines.pop()
   for(const line of lines){
    if(!line.startsWith('data:'))continue
    const data=line.slice(5).trim()
    if(data==='[DONE]')return
    if(!data)continue
    const choice=JSON.parse(data).choices?.[0]
    if(choice?.delta?.content)append(choice.delta.content)
    if(choice?.finish_reason)finished=true
   }
   if(done)break
  }
  if(!finished)throw Error('回答中断，请重试')
 }finally{reader.cancel().catch(()=>{})}
}

export function createChat({getKey,settings,pause,snapshot}){
 const panel=$('chat'),log=$('chatLog'),input=$('question'),send=$('sendQuestion')
 let history=[],active=null
 function update(){
  const busy=!!active
  send.textContent=busy?'停止':'发送'
  input.readOnly=busy
  $('chatKey').textContent=getKey()?'密钥设置':'配置密钥'
  $('chatPrivacy').textContent=getKey()?'发送时将问题、当前车况、近期操作和最近 4 轮对话发给 DeepSeek，可能收费。':'先配置 DeepSeek 密钥即可提问，无需开启自动讲解。密钥仅在本页内存中保存。'
 }
 function bubble(text,kind){
  const el=document.createElement('p')
  el.className=kind;el.textContent=text
  log.append(el);log.scrollTop=log.scrollHeight
  return el
 }
 function stop(message='已停止回答'){
  if(!active)return
  const {controller,question,reply}=active
  active=null;controller.abort()
  reply.textContent=(reply.textContent&&reply.dataset.started?reply.textContent+'\n':'')+message
  input.value=question
  update()
 }
 function clear(){stop();history=[];log.replaceChildren();input.value=''}
 function reset(){
  clear()
  if(panel.open)panel.close()
 }
 $('askCoach').onclick=()=>{
  pause();update()
  $('chatScene').textContent=snapshot().当前
  panel.showModal()
  log.scrollTop=log.scrollHeight
 }
 $('chatBack').onclick=()=>panel.close()
 panel.addEventListener('close',()=>stop())
 $('chatKey').onclick=()=>{stop();settings()}
 $('settings').addEventListener('close',update)
 $('chatClear').onclick=clear
 for(const btn of $('quickQuestions').children)btn.onclick=()=>{
  if(active)return
  input.value=btn.textContent;input.focus()
 }
 $('askForm').onsubmit=async e=>{
  e.preventDefault()
  if(active){stop();return}
  const question=input.value.trim()
  if(!question){input.focus();return}
  if(!getKey()){settings();return}
  const scene=snapshot()
  const user={role:'user',content:JSON.stringify({...scene,问题:question})}
  bubble(question,'mine')
  input.value=''
  const reply=bubble('教练正在回答…','theirs')
  const controller=new AbortController()
  const job=active={controller,question,reply}
  update()
  let text=''
  const timer=setTimeout(()=>{if(active===job)stop('等待超时，请重试')},30000)
  try{
   await answer(getKey(),[...history,user],controller.signal,part=>{
    if(active!==job)return
    text+=part;reply.dataset.started='1';reply.textContent=text;log.scrollTop=log.scrollHeight
   })
   if(active!==job)return
   if(!text.trim())throw Error('没有收到回答，请重试')
   history=[...history,user,{role:'assistant',content:text}].slice(-8)
  }catch(error){
   if(active===job)stop(error instanceof TypeError||error instanceof SyntaxError?'连接中断，请稍后重试':error.message)
  }finally{
   clearTimeout(timer)
   if(active===job){active=null;update()}
  }
 }
 return {reset,stop}
}
