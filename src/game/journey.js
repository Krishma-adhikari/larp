// A route is picked once per full story. Replays always change at least one day.
export function newJourney(previous, random = Math.random) {
  const route = Number.isInteger(previous)
    ? (previous + 1 + Math.floor(random()*15)) % 16
    : Math.floor(random()*16)
  return {route, journal:{}}
}

const stops = ['d1_courtyard','d2_washroom','d3_veranda','d4_classroom']
const breaks = {d1_courtyard:'garden',d2_aftermath:'memory',d3_veranda:'rangoli',d4_veranda_finale:'garden'}
export function invitation(state){
  if(state.mode!=='full'||!Number.isInteger(state.route))return []
  const activity=breaks[state.sceneId]
  return activity?[{speaker:'yukta',textKey:'pause'+state.day,activity}]:[]
}
const variants = [['paper','pencil'],['water','soap'],['rumour','friend'],['box','meeting']]
export function eventAt(state){
  if(state.flags.checkedRepair && state.sceneId==='d4_classroom')return null
  const i=stops.indexOf(state.sceneId)
  if(state.mode!=='full'||i<0||!Number.isInteger(state.route))return null
  return variants[i][(state.route >> i)&1]
}

const costs={paper:10,pencil:5}
export function eventChoices(event,state){
  return [0,1].map(index=>{
    if(event==='pencil'&&index===0&&state?.inspectedHotspots.includes('d1_desk'))
      return {id:'usePencil',event,index,textKey:'usePencil',requireMoney:0,delta:{money:0}}
    const cost=index===0 ? costs[event]||0 : 0
    return {id:event+index,event,index,textKey:event+index,requireMoney:cost,
      delta:{money:-cost},sfx:cost?'coin':'choice'}
  })
}

export function recordEvent(state,choice){
  const event=eventAt(state)
  if(!event || state.journal?.[event]!=null || state.lineIndex!==0)return state
  const option=eventChoices(event,state).find(c=>c.id===choice.id)
  if(!option || option.requireMoney>state.resources.money)return state
  const resources={...state.resources,money:state.resources.money-option.requireMoney}
  return {...state,resources,lineIndex:1,journal:{...state.journal,[event]:option.id==='usePencil'?2:option.index},
    lastDelta:option.requireMoney?{previous:state.resources,next:resources,deltas:option.delta}:null,
    deltaNonce:state.deltaNonce+1}
}

// Keep the prefix length stable after a choice so resumed lines never shift.
export function extraLines(state){
  const event=eventAt(state)
  if(!event)return invitation(state)
  const j=state.journal||{}, f=state.flags
  const line=(textKey,speaker='narrator')=>({textKey,speaker})
  const lines=[{...line(event),event},line(event==='pencil'&&j.pencil===2?'packedPencil':event+'Result'+(j[event]??0))]
  if(state.day===1 && f.borrowedFromAnanya)lines.push(line('pouch','ananya'))
  if(state.day===2 && f.spokeToShalini)lines.push(line('teacherTrust'))
  if(state.day===3){
    if(j.paper===1||j.pencil===1)lines.push(line('borrowed'))
    if(f.toldMother)lines.push(line('mother','dadi'))
  }
  if(state.day===4){
    if(j.water===0||j.soap===0)lines.push(line('report','shalini'))
    if(j.friend===0)lines.push(line('support'))
    if(j.rumour===0)lines.push(line('promise'))
    if(f.dadiSupport)lines.push(line('dadiNote'))
    if(f.sharedWithRiya)lines.push(line('riyaNote'))
  }
  return lines.concat(invitation(state))
}

export const alternative=['free','lock','kind','stock']
export function summary(state){
  const history=state.choiceHistory.map(c=>c.choiceId)
  return {
    products:(history.includes('d1_shop_full')?35:history.includes('d1_shop_loose')?15:0)
      +(history.includes('d3_riya_pad')?5:0),
    activities:Object.values(state.rounds||{}).reduce((a,b)=>a+b,0),
    allies:['toldMother','borrowedFromAnanya','dadiSupport','spokeToShalini'].filter(k=>state.flags[k])
  }
}
