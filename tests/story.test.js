import test from 'node:test'
import assert from 'node:assert/strict'
import {SCENES} from '../src/game/storyData.js'
import {createInitialGameState,applyDelta,evaluateEnding} from '../src/game/gameState.js'
import {goods,play} from '../src/game/play.js'
import en from '../src/i18n/en.js'
import hi from '../src/i18n/hi.js'
import ne from '../src/i18n/ne.js'

test('Every reachable scene has translated lines and a way forward, even after spending all cash',()=>{
  const endings=new Set(), visited=new Set()
  function visit(state){
    const scene=SCENES[state.sceneId]
    visited.add(scene.id)
    for(const row of [...scene.lines,...scene.choices,...scene.hotspots]){
      for(const dict of [en,hi,ne])assert.ok(dict[row.textKey],row.textKey)
    }
    const choices=scene.choices.filter(c=>!(c.requireMoney>state.resources.money))
    assert.ok(choices.length)
    for(const c of choices){
      assert.ok(state.resources.money+(c.delta?.money||0)>=0)
      const next={...state,sceneId:c.nextScene,flags:{...state.flags,...c.setFlags},resources:applyDelta(state.resources,c.delta)}
      if(c.triggerEnding)endings.add(evaluateEnding(next))
      else if(!c.triggerDemoComplete)visit(next)
    }
  }
  for(const mode of ['full','demo']){
    const state=createInitialGameState(mode)
    visit(state)
    visit({...state,resources:{...state.resources,money:0}})
  }
  assert.equal(visited.size,Object.keys(SCENES).length)
  assert.deepEqual(endings,new Set(['shared_shelf','small_light','carried_quietly']))
  // Existing story branches never reach the low-attendance threshold.
  assert.equal(evaluateEnding({flags:{},resources:{attendance:60}}),'empty_desk')
})
test('Shop and activities preserve ending resources and enforce limits',()=>{
  for(const [index,[,cost,gain]] of goods.entries()){
    let s=createInitialGameState()
    const buy=state=>play(state,{action:'buy',index})
    const use=state=>play(state,{action:'use',index})
    assert.equal(use(s),s)
    s=buy(s)
    assert.equal(s.resources.money,40-cost)
    assert.equal(s.inventory[index],1)
    s=use(s)
    assert.equal(s.inventory[index],0)
    assert.equal(s.energy,68+gain)
    while(s.resources.money>=cost)s=buy(s)
    assert.equal(buy(s),s)
    const result=play(s,{action:'finish',index:'garden',points:30})
    assert.deepEqual(result.resources,s.resources)
    assert.equal(result.score,30)
    assert.equal(result.rounds.garden,1)
  }
})
test('Speech ignores events after cancellation, pause, replacement and end',async()=>{
  const spoken=[]
  global.window={speechSynthesis:{getVoices:()=>[],cancel(){},speak:u=>spoken.push(u),speaking:true}}
  global.SpeechSynthesisUtterance=class {}
  const {voiceService:v}=await import('../src/services/voiceService.js')
  let mouth=false
  async function line(){
    v.speak('Hello',{onStart:()=>mouth=true,onEnd:()=>mouth=false})
    await new Promise(r=>setTimeout(r,70))
    return spoken.at(-1)
  }
  try{
    const a=await line()
    assert.equal(mouth,false)
    a.onstart();assert.ok(mouth)
    a.onpause();assert.ok(!mouth)
    a.onresume();assert.ok(mouth)
    const b=await line()
    assert.ok(!mouth)
    b.onstart();a.onend();assert.ok(mouth)
    b.onend();b.onstart();assert.ok(!mouth)
    const c=await line()
    c.onstart();v.stop();c.onstart();assert.ok(!mouth)
    const d=await line()
    d.onstart();d.onerror();assert.ok(!mouth)
    const e=await line()
    e.onstart();window.speechSynthesis.speaking=false
    await new Promise(r=>setTimeout(r,180))
    assert.ok(!mouth)
  }finally{v.stop()}
})
