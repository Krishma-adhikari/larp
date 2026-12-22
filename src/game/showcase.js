import {createInitialGameState} from './gameState.js'
export const shortcuts={
  d1_shop:'d2_washroom',d2_washroom:'d3_riya',d3_riya:'d4_courtyard',d4_courtyard:'d4_veranda_finale'
}
export function createShowcase(){
  return {...createInitialGameState(),storyVersion:2,showcase:true,sceneId:'d1_shop',tutorTipKey:'d1_shop_tip'}
}
export function highlights(scene){
  if(scene.id==='d3_riya')return [{speaker:'yukta',activity:'rangoli',textKey:'pause3'},...scene.lines]
  return scene.lines
}
export const metrics=['lowBudget','leftEarly','spokeUp']
export function impact(state){
  return {
    lowBudget:state.choiceHistory.some(c=>c.sceneId==='d1_shop'&&c.afterMoney<10&&c.choiceId!=='d1_shop_leave'),
    leftEarly:!!state.flags.wentHomeDay2,
    spokeUp:!!state.flags.spokeToShalini
  }
}
export function countRun(previous,state){
  const run=impact(state)
  const counts={total:(previous?.total||0)+1}
  for(const key of metrics)counts[key]=(previous?.[key]||0)+Number(run[key])
  return counts
}
