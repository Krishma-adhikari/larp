import DialogueStage from '../src/components/DialogueStage'
import React from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import assert from 'node:assert/strict'
import {createInitialGameState} from '../src/game/gameState'
import {play} from '../src/game/play'
import {SCENES} from '../src/game/storyData'
import {saveGuestProgress,loadGuestSave,saveAccountProgress,loadAccountSave} from '../src/services/progressService'
import Pocket from '../src/components/Pocket'
import Yukta from '../src/components/characters/YuktaSprite'
import Side from '../src/components/characters/SideCharacterSprite'
import Tutor from '../src/components/characters/MeeraDidiSprite'
import Ending from '../src/components/EndingScreen'
import {local} from '../src/game/play'

let state=createInitialGameState()
for(const index of ['memory','rangoli','garden'])state=play(state,{action:'finish',points:50,index})
state=play(state,{action:'buy',index:1})
const store=new Map()
global.window={localStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)}}
saveGuestProgress(state)
const user={email:'test@example.invalid'}
saveAccountProgress(user,play(state,{action:'use',index:1}))
assert.equal(loadGuestSave().inventory[1],1)
assert.equal(loadAccountSave(user).inventory[1],0)
assert.equal(loadAccountSave(user).score,150)
assert.equal(loadGuestSave().resources.money,35)
for(const lang of ['en','hi','ne']){
 for(const scene of Object.values(SCENES)){
  for(const activeLine of scene.lines){
    const props={activeLine,scene,lang,resources:state.resources,choices:scene.choices}
    const html=render(<DialogueStage {...props}/>)
    const story=activeLine.speaker==='narrator'
    assert.equal(html.includes('dialogue-stage'),story)
    assert.equal(html.includes('conversation '),!story)
    assert.ok(html.includes('dialogue-continue-btn'))
    const decision=render(<DialogueStage {...props} showChoices/>)
    assert.ok(decision.includes('choice-card'))
    if(scene.hotspots.length){
      const discovery=render(<DialogueStage {...props} hotspotLine={scene.hotspots[0]}/>)
      assert.ok(discovery.includes('dialogue-stage') && !discovery.includes('conversation '))
    }
  }
  for(const panel of ['bag','shop','rest','explore']){
   if(panel==='explore'&&!scene.hotspots.length)continue
   const html=render(<Pocket {...{lang,scene,state,panel}}/>)
   assert.ok(html.includes(local(lang)(panel)))
   assert.ok(!html.includes('undefined'))
  }
  for(const speaking of [true,false]){
   for(const line of scene.lines){
    const html=render(<Yukta speaking={speaking} expression={line.yuktaExpr} outfit={scene.yukta.outfit}/>)
    assert.equal(html.includes('char-speaking-mouth'),speaking)
   }
   if(scene.companion)assert.equal(render(<Side {...scene.companion} speaking={speaking}/>).includes('char-speaking-mouth'),speaking)
   assert.equal(render(<Tutor speaking={speaking}/>).includes('char-speaking-mouth'),speaking)
  }
 }
 for(const endingId of ['shared_shelf','empty_desk','small_light','carried_quietly']){
   assert.ok(render(<Ending {...state} lang={lang} endingId={endingId}/>).includes('150'))
 }
}
console.log('Passed save separation, inventory and score reload, three languages, panels, sprites and endings')
