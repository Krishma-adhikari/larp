// Exercise the real marker buttons and App inspection handler without a browser.
const assert = require('node:assert/strict')
const React = require('react')
const {buildSync} = require('esbuild')
const {outputFiles} = buildSync({
  stdin: {resolveDir:process.cwd(), contents:`
    export {createShowcase} from './src/game/showcase.js'
    export * as saves from './src/services/progressService.js'
    export {default as App} from './src/App.jsx'
    export {default as Hotspots} from './src/components/HotspotLayer.jsx'
    export {default as Guide} from './src/components/Guide.jsx'
    export {SCENES} from './src/game/storyData.js'
    export {createInitialGameState} from './src/game/gameState.js'
    export {SupportedReplay} from './src/components/JourneyExtras.jsx'
    export {newJourney} from './src/game/journey.js'
    export {t} from './src/i18n/index.js'
  `},
  bundle:true, write:false,platform:'node',packages:'external',loader:{'.css':'empty'}
})
let slots, cursor
const hooks = {...React,
  useEffect(){},useCallback:fn=>fn,useMemo:fn=>fn(),
  useState(init){
    const i=cursor++
    if(!(i in slots))slots[i]=typeof init==='function'?init():init
    return [slots[i],value=>slots[i]=typeof value==='function'?value(slots[i]):value]
  }
}
const mod={exports:{}}
new Function('module','require',outputFiles[0].text)(mod,k=>k==='react'?hooks:require(k))
const {App,Hotspots,Guide,SCENES,createInitialGameState}=mod.exports
function nodes(x){
  if(Array.isArray(x))return x.flatMap(nodes)
  return x?.props?[x,...nodes(x.props.children)]:[]
}
let clicks=0
for(const lang of ['en','hi','ne']){
  for(const scene of Object.values(SCENES)){
    slots=[{language:lang},null,'playing',{...createInitialGameState(scene.day?'full':'demo'),sceneId:scene.id,day:scene.day,chapterCardShown:false}]
    const draw=()=>{cursor=0;return nodes(App()).map(n=>n.props)}
    const lines=scene.lines.filter(line=>!line.condition || line.condition({}))
    const destination={demo_bedroom:55,d1_bedroom:55,d2_washroom:33}[scene.id]
    for(let i=0;i<lines.length;i++){
      slots[3].lineIndex=i
      const expected=i>0 && destination ? destination : scene.yukta.x
      assert.equal(draw().find(p=>p.onInspect).targetX,expected,lines[i].textKey)
    }
    slots[3].lineIndex=0
    for(const hs of scene.hotspots){
      for(let i=0;i<2;i++){
        const viewport=draw().find(p=>p.onInspect)
        const button=nodes(Hotspots({...viewport,hotspots:scene.hotspots})).find(n=>n.key===hs.id)
        assert.ok(button.props['aria-label'])
        button.props.onClick()
        const dialogue=draw().find(p=>p.onDismissHotspot)
        assert.equal(dialogue.hotspotLine.id,hs.id)
        dialogue.onDismissHotspot()
        assert.equal(draw().find(p=>p.onDismissHotspot).hotspotLine,null)
        clicks++
      }
    }
  }
  slots=[];cursor=0
  const guide=()=>{cursor=0;return nodes(Guide({lang}))}
  guide().filter(n=>n.props['aria-pressed']!==undefined).at(-1).props.onClick()
  const copy=guide().find(n=>n.type==='p').props.children
  for(const amount of ['₹40','₹10','₹15'])assert.ok(copy.includes(amount))
}
console.log(clicks,'marker clicks and all three money guides passed')

const {SupportedReplay,newJourney,t}=mod.exports
const originalTimer=global.setTimeout
try{
  global.setTimeout=fn=>{fn();return 1}
  for(let route=0;route<16;route++)for(const index of [0,1]){
    assert.notEqual(newJourney(route).route,route)
    const lang=['ne','hi','en'][route%3]
    slots=[{language:lang},null,'playing',{...createInitialGameState(),route,journal:{},chapterCardShown:false}]
    let pauses=0,steps=0
    while(slots[2]==='playing'&&steps++<140){
      cursor=0
      const props=nodes(App()).map(n=>n.props)
      if(slots[3].chapterCardShown){props.find(p=>p.onEnter).onEnter();continue}
      const dialogue=props.find(p=>p.onDismissHotspot)
      assert.ok(t(lang,dialogue.activeLine.textKey),dialogue.activeLine.textKey)
      if(!dialogue.showChoices){dialogue.onContinue();continue}
      const opts=dialogue.choices.filter(c=>!(c.requireMoney>slots[3].resources.money))
      assert.ok(opts.length)
      if(dialogue.activeLine.activity){
        pauses++
        dialogue.onSelectChoice(opts[0])
        const pocket=props.find(p=>p.dispatch)
        pocket.dispatch({action:'finish',index:dialogue.activeLine.activity,points:10})
        pocket.open(null)
        dialogue.onSelectChoice(opts[1])
      }else{
        dialogue.onSelectChoice(opts[index]||opts[0])
      }
      slots[3]=JSON.parse(JSON.stringify(slots[3]))
    }
    assert.equal(slots[2],'ending')
    const state=slots[3],saved=JSON.stringify(state)
    assert.equal(pauses,4)
    assert.equal(state.score,40)
    assert.equal(Object.keys(state.journal).length,4)
    slots=[]
    const replay=()=>{cursor=0;return nodes(SupportedReplay({state,lang})).map(n=>n.props)}
    for(let day=0;day<4;day++){
      const prompt=replay().find(p=>p.onSelectChoice)
      assert.ok(t(lang,prompt.activeLine.textKey))
      prompt.onSelectChoice(prompt.choices[index])
      const outcome=replay().find(p=>p.onContinue)
      assert.ok(t(lang,outcome.activeLine.textKey))
      outcome.onContinue()
    }
    assert.ok(replay().some(p=>p.className==='ending-card'))
    assert.equal(JSON.stringify(state),saved)
  }
}finally{global.setTimeout=originalTimer}
console.log('32 full journeys and read-only alternate replays passed')

const account={email:'a@example.invalid'},other={email:'b@example.invalid'}
const {saves}=mod.exports
const storage=new Map()
global.window={localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}}
saves.saveAccountProgress(account,{sceneId:'d3_veranda',score:380})
const menu=()=>{cursor=0;return nodes(App()).map(n=>n.props)}
function showPicker(user){
  slots=[{language:'en'},user,'opening']
  menu().find(p=>p.onPickDay).onPickDay()
  return menu().find(p=>p.onJump)
}
assert.equal(showPicker(null),undefined)
for(let day=1;day<=4;day++){
  showPicker(account).onJump(day,false)
  assert.equal(slots[3].startDay,day)
  assert.equal(SCENES[slots[3].sceneId].day,day)
  assert.equal(slots[3].resources.money,40)
  saves.saveDayProgress(account,{...slots[3],score:day*10})
  assert.equal(saves.loadDaySave(other,day),null)
}
for(let day=1;day<=4;day++){
  showPicker(account).onJump(day,true)
  assert.equal(slots[3].score,day*10)
}
assert.equal(saves.loadAccountSave(account).score,380)
console.log('All day starts and resumes, account separation and guest exclusion passed')

function runStory(preferred,initial){
  slots=[{language:'en'},null,'playing',initial]
  const visited=new Set()
  let breaks=0
  for(let i=0;i<120&&slots[2]==='playing';i++){
    const props=menu()
    visited.add(slots[3].sceneId)
    if(slots[3].chapterCardShown){props.find(p=>p.onEnter).onEnter();continue}
    const d=props.find(p=>p.onDismissHotspot)
    for(const lang of ['en','hi','ne'])assert.ok(t(lang,d.activeLine.textKey),d.activeLine.textKey)
    if(!d.showChoices){d.onContinue();continue}
    const options=d.choices.filter(c=>!(c.requireMoney>slots[3].resources.money))
    for(const c of options)for(const lang of ['en','hi','ne'])assert.ok(t(lang,c.textKey),c.textKey)
    if(d.activeLine.activity)breaks++
    const next=options.find(c=>c.id==='skip'||preferred.includes(c.id))||options[0]
    d.onSelectChoice(next)
    slots[3]=JSON.parse(JSON.stringify(slots[3]))
  }
  assert.equal(slots[2],'ending')
  assert.equal(breaks,initial.showcase?1:4)
  return {visited,state:slots[3]}
}
try{
  global.setTimeout=fn=>{fn();return 1}
  const initial=()=>({...createInitialGameState(),storyVersion:2,route:1,journal:{},inspectedHotspots:['d1_desk']})
  const quick=runStory(['keyRequest','shareSpare','escalate','verifyRepair','requestStock'],initial())
  assert.ok(!quick.visited.has('d2_washroom'))
  assert.ok(quick.state.flags.checkedRepair && quick.state.flags.sharedWithRiya)
  assert.equal(quick.state.flags.keptExtraPad,false)
  assert.equal(quick.state.journal.pencil,2)
  assert.equal(quick.state.resources.money,20)
  const missed=['d1_lane_quiet','d2_check_washroom','d2_go_home','catchRest','d4_court_exam']
  const home=runStory(missed,initial())
  assert.ok(home.visited.has('d2_washroom'))
  assert.equal(home.state.endingId,'empty_desk')
  const recovered=runStory([...missed.filter(k=>k!=='d4_court_exam'),'reviewNotes'],initial())
  assert.ok(recovered.state.flags.caughtUp)
  assert.notEqual(recovered.state.endingId,'empty_desk')
  for(let i=0;i<16;i++)runStory([],{...initial(),route:i})
  const demo=runStory([],mod.exports.createShowcase())
  assert.equal(demo.state.showcase,true)
  assert.equal(demo.state.day,4)
  console.log('Adaptive routes, spare, pencil, missing class, repair, recovery and showcase passed')
}finally{global.setTimeout=originalTimer}
