// Supabase Auth and PostgREST. No external script or privileged key required.
const env=import.meta.env||{}
const url=(env.VITE_SUPABASE_URL||'').trim().replace(/\/+$/,'')
const key=(env.VITE_SUPABASE_PUBLISHABLE_KEY||env.VITE_SUPABASE_ANON_KEY||'').trim()
export const cloudEnabled=Boolean(url||key)
const valid=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&
  (key.startsWith('sb_publishable_')||key.startsWith('eyJ'))
const prefix='fd:'+url+':'
const sessionKey=prefix+'session'
const slots=[0,1,2,3,4]
const slotKey=(user,slot)=>prefix+user.id+':'+slot
function read(k){
  try{return JSON.parse(localStorage.getItem(k))}catch{return null}
}
function write(k,value){localStorage.setItem(k,JSON.stringify(value))}
export function currentUser(){
  const session=read(sessionKey)
  return session?.profile||null
}
function status(value){
  if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent('fd-sync',{detail:value}))
}
async function request(path,body,token,method=body?'POST':'GET'){
  if(!valid)throw Error('Check Supabase URL and publishable key.')
  const headers={apikey:key,'Content-Type':'application/json'}
  if(token)headers.Authorization='Bearer '+token
  if(path.startsWith('/rest/')&&body)headers.Prefer='return=representation'
  const response=await fetch(url+path,{method,headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(9000)})
  const text=await response.text()
  const data=text?JSON.parse(text):null
  if(!response.ok)throw Object.assign(Error(data?.msg||data?.message||data?.error_description||'Supabase unavailable'),{code:response.status})
  return data
}
function storeSession(data){
  const {user,access_token,refresh_token,expires_in}=data
  const profile={cloud:true,id:user.id,email:user.email,displayName:user.user_metadata?.display_name||user.email.split('@')[0]}
  write(sessionKey,{profile,access_token,refresh_token,expires:Date.now()+expires_in*1000})
  return profile
}
async function tokenFor(user){
  const s=read(sessionKey)
  if(!user?.id||s?.profile?.id!==user.id)throw Error('Sign in again')
  if(s.expires>Date.now()+60000)return s.access_token
  const renewed=await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh_token})
  if(read(sessionKey)?.refresh_token!==s.refresh_token||renewed.user.id!==user.id)throw Error('Session changed')
  storeSession(renewed)
  return renewed.access_token
}
export function loadCloudSlot(user,slot=0){return read(slotKey(user,slot))?.state||null}
let tail=Promise.resolve()
function queue(job){
  const next=tail.then(job)
  tail=next.catch(()=>{})
  return next
}
const endpoint='/rest/v1/four_days_slots'
const timers=new Map()
export function saveCloudSlot(user,state){
  if(!user?.cloud||state.mode!=='full'||state.showcase)return false
  const slot=state.startDay||0,k=slotKey(user,slot)
  try{
    const previous=read(k)
    write(k,{state,revision:previous?.revision||null,dirty:true,version:crypto.randomUUID()})
    status('pending')
    clearTimeout(timers.get(k))
    timers.set(k,setTimeout(()=>sync(user,false),420))
    return true
  }catch{status('storageError');return false}
}
export function sync(user,pull=true){
  return queue(async()=>{
    if(!user?.cloud||user.id!==currentUser()?.id)return
    try{
      const token=await tokenFor(user)
      const rows=pull?await request(endpoint+'?select=slot,state,revision&user_id=eq.'+user.id,null,token):[]
      for(const slot of slots){
        const k=slotKey(user,slot),local=read(k)
        const remote=rows.find(r=>r.slot===slot)
        if(!local?.dirty){
          if(remote&&remote.state?.sceneId)write(k,{revision:remote.revision,state:remote.state})
          continue
        }
        if(remote?.revision===local.version){
          write(k,{revision:remote.revision,state:local.state})
          continue
        }
        const query=local.revision?'?user_id=eq.'+user.id+'&slot=eq.'+slot+'&revision=eq.'+local.revision:''
        const body={revision:local.version,state:local.state}
        if(!query)Object.assign(body,{user_id:user.id,slot})
        const result=await request(endpoint+query,body,token,query?'PATCH':'POST')
        if(!result?.length)throw Object.assign(Error('Conflict'),{code:409})
        const latest=read(k)
        if(latest)write(k,{...latest,revision:local.version,dirty:latest.version!==local.version})
      }
      status(slots.some(i=>read(slotKey(user,i))?.dirty)?'pending':'synced')
    }catch(e){status(e.code===409?'conflict':e.code===401||e.code===400?'reauth':'offline')}
  })
}
export async function authenticate(tab,{name,email,password}){
  const signup=tab==='signup'
  const data=await request(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',
    {email:email.trim(),password,...(signup?{data:{display_name:name.trim()}}:{})})
  if(!data?.access_token)return {confirm:true}
  const user=storeSession(data)
  await sync(user)
  return {user}
}
export async function signOutCloud(){
  const user=currentUser()
  if(user)await sync(user,false)
  const session=read(sessionKey)
  localStorage.removeItem(sessionKey)
  if(session)request('/auth/v1/logout?scope=local',{},session.access_token).catch(()=>{})
}
export function submitImpact(run){
  return queue(async()=>{
    const token=await tokenFor(currentUser())
    const response=await fetch(url+'/rest/v1/four_days_counts',{method:'POST',
      headers:{apikey:key,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({low_budget:run.lowBudget,left_early:run.leftEarly,asked_teacher:run.spokeUp}),
      signal:AbortSignal.timeout(9000)})
    if(!response.ok)throw Error('Upload failed')
  })
}
