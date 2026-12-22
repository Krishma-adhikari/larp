import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
test('Auth, per-user saves, day slots, reconnect and aggregate consent',async()=>{
 const source=fs.readFileSync('src/services/cloud.js','utf8')
 const env={VITE_SUPABASE_URL:'https://test.supabase.co',VITE_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_test'}
 const api=await import('data:text/javascript;base64,'+Buffer.from(source.replace('import.meta.env',JSON.stringify(env))).toString('base64'))
 const cache=new Map(),db=new Map()
 global.localStorage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)}
 let offline=false,upload=null
 global.fetch=async(path,opts)=>{
  if(offline)throw Error('offline')
  const body=opts.body&&JSON.parse(opts.body)
  const reply=data=>new Response(JSON.stringify(data))
  if(path.includes('/auth/v1/token'))return reply({user:{id:'one',email:body.email},access_token:'mock',refresh_token:'refresh',expires_in:3600})
  if(path.endsWith('signup'))return reply({id:'confirm'})
  if(path.endsWith('logout'))return new Response(null,{status:204})
  assert.equal(opts.headers.Authorization,'Bearer mock')
  if(path.endsWith('four_days_counts')){upload=body;return new Response(null,{status:201})}
  if(!body)return reply([...db.values()])
  const q=new URL(path).searchParams
  const slot=body.slot??Number(q.get('slot').slice(3))
  if(opts.method==='PATCH'&&q.get('revision')!=='eq.'+db.get(slot).revision)return reply([])
  db.set(slot,{...body,slot})
  return reply([db.get(slot)])
 }
 const creds={email:'test@example.invalid',password:'test-only',name:'Test'}
 assert.ok((await api.authenticate('signup',creds)).confirm)
 const {user}=await api.authenticate('login',creds)
 const state={mode:'full',sceneId:'d1_bedroom',score:14,inventory:{0:2}}
 assert.equal(api.saveCloudSlot(user,{...state,showcase:true}),false)
 assert.equal(api.saveCloudSlot(user,{...state,mode:'demo'}),false)
 for(let i=0;i<5;i++)api.saveCloudSlot(user,{...state,startDay:i})
 await api.sync(user)
 assert.equal(db.size,5)
 assert.equal(api.loadCloudSlot({id:'other'}),null)
 offline=true
 api.saveCloudSlot(user,{...state,score:21})
 await api.sync(user)
 assert.equal(db.get(0).state.score,14)
 offline=false
 await api.sync(user)
 assert.equal(db.get(0).state.score,21)
 cache.clear()
 await api.authenticate('login',creds)
 assert.equal(api.loadCloudSlot(user).score,21)
 assert.equal(api.loadCloudSlot(user,4).score,14)
 db.get(0).revision='other-device'
 api.saveCloudSlot(user,{...state,score:55})
 await api.sync(user)
 assert.equal(db.get(0).state.score,21)
 assert.equal(api.loadCloudSlot(user).score,55)
 assert.equal(upload,null)
 await api.submitImpact({lowBudget:true,leftEarly:false,spokeUp:true})
 assert.deepEqual(upload,{low_budget:true,left_early:false,asked_teacher:true})
 await api.signOutCloud()
 assert.equal(api.currentUser(),null)
})
