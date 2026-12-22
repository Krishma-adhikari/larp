export function destination(x,companion,width,actorWidth){
  const margin=Math.max(10,actorWidth*54/width)
  const limit=companion?companion.x-Math.max(13,actorWidth*82/width):100-margin
  return Math.max(margin,Math.min(x,limit))
}
export function nearby(scene,x){
  const targets=[...scene.hotspots]
  if(scene.companion)targets.push({x:scene.companion.x,person:true})
  return targets.sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
}
export function conversation(scene,flags){
  const speaker=scene.companion.id
  const key=speaker==='ananya'&&flags.borrowedFromAnanya?'trust':
    speaker==='shalini'&&flags.spokeToShalini?'followUp':speaker
  return {id:scene.id+'-talk',x:scene.companion.x,speaker,
    labelKey:'speaker.'+speaker,textKey:'talk.'+key}
}
