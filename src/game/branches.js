// Resolve from recorded decisions, never from render timing or repeated random rolls.
const say=(textKey,speaker='narrator')=>({textKey,speaker})
const option=(id,nextScene,setFlags,delta={})=>({id,textKey:id,nextScene,setFlags,delta})
export function branchScene(scene,state){
  if(state.mode==='demo'||(!state.showcase&&state.storyVersion!==2))return scene
  const f=state.flags,seen=state.inspectedHotspots,j=state.journal||{}
  const add=(choice)=>({...scene,choices:[choice,...scene.choices]})
  const reported=j.water===0||j.soap===0
  switch(scene.id){
    case 'd1_lane':
      if(f.leftShopEmpty)return {...scene,lines:[say('emptyHands'),say('offerWalk','ananya')]}
      if(f.toldMother)return {...scene,lines:[say('motherWalk','yukta'),say('offerWalk','ananya')]}
      break
    case 'd2_classroom':
      if(f.borrowedFromAnanya||seen.includes('d1_tap')){
        return add(option('keyRequest','d2_aftermath',{spokeToShalini:true,privateRoom:true},{privacy:12,comfort:5}))
      }
      break
    case 'd2_washroom':
      if(seen.includes('d2_latch')||f.spokeToShalini){
        return add(option('reportLatch','d2_aftermath',{reportedLatch:true,spokeToShalini:true,privateRoom:true},{privacy:9,comfort:4}))
      }
      break
    case 'd2_aftermath':
      if(f.privateRoom)return {...scene,lines:[
        say('keyWorked'),say(f.reportedLatch?'repairLog':'keyReminder','ananya')
      ]}
      if(f.wentHomeDay2)return {...scene,lines:[say('d2.after.l1_home'),say('missedCall')]}
      if(reported)return {...scene,lines:[say('d2.after.l1_stay'),say('slipKept','ananya')]}
      break
    case 'd3_classroom':
      if(f.wentHomeDay2)return {...scene,lines:[say('d3.class.l1_missed'),say('catchOffer','ananya')],
        choices:[
          option('catchTogether','d3_veranda',{borrowedFromAnanya:true,caughtUp:true},{comfort:6}),
          option('catchTeacher','d3_veranda',{spokeToShalini:true,caughtUp:true,talkedAboutFacilities:true},{privacy:5}),
          option('catchRest','d3_veranda',{needsRevision:true},{comfort:4})
        ]}
      if(f.privateRoom||reported)return {...scene,lines:[
        say(f.privateRoom?'roomQueue':'slipQueue'),say('signTogether','ananya')
      ],choices:[
        option('escalate','d3_veranda',{talkedAboutFacilities:true,spokeToShalini:true},{privacy:4}),
        option('studyInstead','d3_veranda',{caughtUp:true},{comfort:4})]}
      break
    case 'd3_veranda':
      if(f.caughtUp)return {...scene,lines:[say('revisionDone','yukta'),say('askCost','dadi')]}
      if(f.needsRevision)return {...scene,lines:[say('revisionWait'),say('askCost','dadi')]}
      break
    case 'd3_riya':
      if(f.keptExtraPad)return {...scene,choices:[scene.choices[0],
        option('shareSpare','d4_courtyard',{keptExtraPad:false,sharedWithRiya:true,helpedRiya:true},{comfort:4})]}
      break
    case 'd4_courtyard': {
      const followUp=f.reportedLatch||f.talkedAboutFacilities
      const lines=followUp?[say('repairReady'),say('checkDoor','ananya')]:scene.lines
      const choices=[...scene.choices]
      if(followUp)choices.unshift(option('verifyRepair','d4_classroom',{checkedRepair:true},{privacy:12}))
      if(f.needsRevision)choices.push(option('reviewNotes','d4_classroom',{caughtUp:true,borrowedFromAnanya:true},{comfort:5}))
      return {...scene,lines,choices}
    }
    case 'd4_classroom':
      if(f.checkedRepair)return {...scene,env:'washroom',locationKey:'loc.washroom',
        hotspots:[],companion:null,tutorTip:null,lines:[
          say('fixedDoor'),say('stillMissing','yukta')
        ],choices:[
          option('requestStock','d4_veranda_finale',{draftedSupplyNote:true},{comfort:6}),
          option('finishCheck','d4_veranda_finale',{},{comfort:3})]}
      if(f.needsRevision&&!f.caughtUp)return {...scene,lines:[say('testGap'),say('retry','shalini')]}
      break
    case 'd4_veranda_finale':
      if(f.checkedRepair||f.caughtUp||f.privateRoom||f.wentHomeDay2)
        return {...scene,lines:[say(f.checkedRepair?'doorMemory':f.caughtUp?'notesMemory':f.privateRoom?'roomMemory':'homeMemory','yukta'),scene.lines.at(-1)]}
      break
  }
  return scene
}
