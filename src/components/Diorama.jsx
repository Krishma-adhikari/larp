import React,{useLayoutEffect,useRef} from 'react'
import {createBatch,root} from '../three/geometry'
import {makeRenderer} from '../three/renderer'
import {figure} from '../three/cast'
import {setPiece} from '../three/sets'

const tints={morning:[1.18,.97,.79],cool:[.78,.97,1.1],day:[1.05,1,.93],dusk:[1.26,.80,.57]}
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))

// The existing stage remains the source of truth for marks, timing and scale.
// Only hide the illustrated cast once a full 3D frame is ready.
export default function Diorama({layer,scene,expression,speaker,lighting,onFailure,leaving}){
  const ref=useRef(),current=useRef()
  current.current={expression,speaker,onFailure}
  useLayoutEffect(()=>{
    const canvas=ref.current,actors=layer.current
    const stage=canvas.closest('.scene-stage')
    const reduced=()=>document.documentElement.dataset.reducedMotion==='true'
    const batch=createBatch()
    let renderer,frameId,dead=false,previous=-100,width,height,ratio
    let heading=scene.yukta.facing==="left"?-.2:.2
    let yaw=0,target=0,focus=0,step=0,lift=0
    const fail=()=>{
      if(dead)return
      dead=true
      cancelAnimationFrame(frameId)
      stage.classList.remove('rendered')
      current.current.onFailure()
    }
    const move=e=>{target=clamp(e.clientX/window.innerWidth-.5,-.5,.5)}
    const reset=()=>{target=0}
    const resize=()=>{
      width=stage.clientWidth;height=stage.clientHeight
      ratio=Math.min(window.devicePixelRatio||1.0,1.65,2200/Math.max(1,width))
      canvas.width=Math.max(1,Math.round(width*ratio))
      canvas.height=Math.max(1,Math.round(height*ratio))
    }
    function draw(ms){
      if(dead)return
      frameId=requestAnimationFrame(draw)
      const still=reduced()
      if(ms-previous<(still?100:32)||!width||!height)return
      previous=ms
      const t=still?0:ms*.001
      const {speaker,expression}=current.current
      yaw=still?0:yaw+(target-yaw)*.085
      focus+=((speaker==='yukta'?1:0)-focus)*.14
      const walk=actors.firstElementChild
      const walking=walk.classList.contains('walking')&&!still
      const pace=parseFloat(walk.style.getPropertyValue('--step-time'))||.62
      const phase=t*Math.PI/pace
      step+=((walking?Math.sin(phase):0)-step)*.43
      lift+=((walking?Math.cos(phase):0)-lift)*.43
      batch.reset()
      const feet=walk.getBoundingClientRect().bottom
      const ground=height/2-feet
      const {put}=batch
      const shadow=(x,y,size)=>put('shadow',root(x,y,-size*.42,size),0,0,0,1.25,.18,.04,'1f1124',-.64)
      if(width/height>1.05){
        const scale=Math.min(height*.115,width*.079)
        const x=width*.334+yaw*scale*.42
        shadow(x,ground-10,scale)
        setPiece(batch,root(x,ground-10,-scale*.42,scale,-.38+yaw*.41),scene.env,t)
      }
      for(let i=0;i<actors.children.length;i++){
        const rect=actors.children[i].getBoundingClientRect()
        const npc=i===1
        const id=npc?scene.companion.id:scene.yukta.outfit
        const dir=(npc?scene.companion:scene.yukta).facing==='left'?-1:1
        const size=rect.width*.50*(id==='riya'?.87:1)
        const x=rect.left+rect.width/2-width/2
        const side=npc?-1:1
        if(!npc){
          const targetAngle=(walk.classList.contains('facing-left')?-1:1)*(walking?.73:scene.companion?.29:.13)
          heading+= (targetAngle-heading)*(still?1:.22)
        }
        const angle=(npc?dir*.29:heading)+yaw*.44
        const active=npc?Number(speaker===id):focus
        const blinkTime=(t+(npc?1.71:.1))%(npc?4.32:3.85)
        const blink=still?0:Math.max(0,1-Math.abs(blinkTime-.55)/.107)
        shadow(x,ground,size)
        figure(batch,root(x,ground,0,size,angle),id,{
          time:t+i*2.7,step:npc?0:step,lift:npc?0:lift,
          look:side*(active?-.082:.09)+yaw*.16+(still?0:Math.sin(t*.79+i)*.044),blink,focus:active,
          expression:npc?scene.companion.expression:expression
        })
      }
      renderer.draw(batch.groups,width,height,tints[lighting]||tints.day)
      stage.classList.add('rendered')
      stage.style.setProperty('--pan',yaw*1.8+'%')
    }
    try{
      const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
      if(!gl)throw Error('WebGL2 unavailable')
      renderer=makeRenderer(gl)
      resize()
      draw(performance.now())
    }catch{fail()}
    canvas.addEventListener('webglcontextlost',fail)
    window.addEventListener('pointermove',move,{passive:true})
    window.addEventListener('blur',reset)
    window.addEventListener('resize',resize)
    return ()=>{
      dead=true
      cancelAnimationFrame(frameId)
      renderer?.dispose()
      // StrictMode may immediately reuse this canvas. Release only detached scenes.
      queueMicrotask(()=>{
        if(renderer && !canvas.isConnected)canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
      })
      stage.classList.remove('rendered')
      stage.style.removeProperty('--pan')
      canvas.removeEventListener('webglcontextlost',fail)
      window.removeEventListener('pointermove',move)
      window.removeEventListener('blur',reset)
      window.removeEventListener('resize',resize)
    }
  },[scene.id,lighting,layer])
  return <canvas ref={ref} aria-hidden="true" className={'diorama'+(leaving?' exiting':'')}/>
}
