import Diorama from './Diorama'
import React,{useLayoutEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import { SCENES_META } from '../game/scenesMeta';
import AtmosphericLayer from './AtmosphericLayer';
import HotspotLayer from './HotspotLayer';
import {placeMarker} from '../game/markerLayout';
import {destination,nearby,conversation} from '../game/exploration'
import {t} from '../i18n'
import YuktaSprite from './characters/YuktaSprite';
import SideCharacterSprite from './characters/SideCharacterSprite';
import BedroomBackdrop from './scenes/BedroomBackdrop';
import WashroomBackdrop from './scenes/WashroomBackdrop';

/**
 * Renders the living, layered narrative stage:
 *   1. Hand-painted illustration (or layered SVG backdrop for bedroom/washroom)
 *   2. Scene-adaptive ambient lighting tint
 *   3. Animated atmospheric motes / petals / sunbeams / fireflies
 *   4. Articulated Yukta & companion sprites that smoothly walk & react
 *   5. Diegetic floating eye-markers for interactive object inspection
 */
export default function SceneViewport({
  scene, reaction, leaving, targetX:storyX, spatial, onFailure, playable=false, flags={}, inspection,
  activeLine,
  inspectedIds,
  lang,

  onInspect,
}) {
  const meta = SCENES_META[scene.env] || SCENES_META.bedroom;
  const initialX = useRef(storyX);
  const [manual,setManual]=useState(null)
  const [facing,turn]=useState(scene.yukta.facing)
  const targetX=manual?.origin===storyX?manual.x:storyX
  const targetExpr = reaction ?? activeLine?.yuktaExpr ?? scene.yukta.expression;

  const layer=useRef(null);
  function go(x){
    if(!playable)return
    const el=layer.current
    const end=destination(x,scene.companion,el.clientWidth,el.firstElementChild.offsetWidth)
    setManual({x:end,origin:storyX})
  }
  function talk(){
    if(playable&&scene.companion)onInspect(conversation(scene,flags))
  }
  useLayoutEffect(()=>{
    if(inspection)go(inspection.x)
  },[inspection,playable])
  useLayoutEffect(()=>{
    if(!playable)return
    function key(e){
      if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('textarea,input,select,dialog,[contenteditable]'))return
      const k=e.key.toLowerCase()
      if(!['arrowright','arrowleft','a','d','e'].includes(k))return
      e.preventDefault()
      if(e.repeat)return
      if(k==='e'){
        const spot=nearby(scene,parseFloat(layer.current.firstElementChild.style.left))
        if(spot?.person)talk()
        else if(spot)onInspect(spot)
      }else go(targetX+(['arrowleft','a'].includes(k)?-9:9))
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  })
  useLayoutEffect(()=>{
    if(!scene.hotspots?.length)return
    const shell=layer.current.closest('.game-shell')
    const pins=[...shell.querySelectorAll('.hotspot-pin')]
    const actors=[...layer.current.children]
    const controls='.game-hud, .tools, .trail, .dialogue-stage, .conversation, .tutor-anchor'
    // Reserve the complete walking path so a label never jumps under a pointer.
    const marks=[targetX,parseFloat(actors[0].style.left)]
    function arrange(){
      const {width,height}=shell.getBoundingClientRect()
      if(!width||!height)return
      const faces=actors.map((actor,i)=>{
        const rect=actor.getBoundingClientRect()
        const path=i?[scene.companion.x]:marks
        const pad=rect.width*.49+8
        return {left:width*Math.min(...path)/100-pad,right:width*Math.max(...path)/100+pad,
          top:rect.top-12,bottom:rect.top+rect.height*.43+12}
      })
      const obstacles=[...shell.querySelectorAll(controls)].map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height)
      const positions=pins.map((pin,i)=>{
        const hs=scene.hotspots[i],w=pin.offsetWidth,h=pin.offsetHeight
        const {x,y}=placeMarker(width,height,width*hs.x/100,height*hs.y/100,w,h,faces,obstacles)
        obstacles.push({left:x-w/2,right:x+w/2,top:y-h/2,bottom:y+h/2})
        return {x,y}
      })
      pins.forEach((pin,i)=>{
        pin.style.left=positions[i].x+'px'
        pin.style.top=positions[i].y+'px'
      })
    }
    const observer=new ResizeObserver(arrange)
    function watch(){
      observer.disconnect()
      for(const el of [shell,...pins,...actors,...shell.querySelectorAll(controls)])observer.observe(el)
      arrange()
    }
    watch()
    const changes=new MutationObserver(watch)
    changes.observe(shell,{childList:true,subtree:true})
    return ()=>{observer.disconnect();changes.disconnect()}
  },[scene.id,lang,activeLine,inspectedIds,targetX])
  const [walking,setWalking]=useState(false);
  useLayoutEffect(()=>{
    const actors=layer.current.children;
    const reduced=document.documentElement.dataset.reducedMotion==='true';
    const tween=gsap.to(Array.from(actors),{opacity:leaving?0:1,xPercent:leaving?-56:-50,
      duration:reduced?0:leaving ? .24 : .8,stagger:reduced?0:.035,overwrite:'auto'});
    return ()=>tween.kill();
  },[leaving]);
  useLayoutEffect(()=>{
    const actor=layer.current.firstElementChild;
    const shell=actor.closest('.game-shell');
    const follow=()=>shell.style.setProperty('--yukta-x',actor.style.left.replace('%','vw'));
    follow();
    const distance=Math.abs(parseFloat(actor.style.left)-targetX);
    if(distance>1)turn(parseFloat(actor.style.left)>targetX?'left':'right')
    const walk=distance>1.5 && document.documentElement.dataset.reducedMotion!=='true';
    setWalking(walk);
    // Use the rendered figure as the stride reference, independent of screen size.
    const travel = distance * shell.clientWidth / 100;
    const steps = Math.max(2, Math.ceil(travel / Math.max(1,actor.offsetWidth * .41)));
    const duration = walk ? Math.min(4.4,steps * .62) : 0;
    actor.style.setProperty('--step-time', (duration / steps || .62)+'s');
    const tween=gsap.to(actor,{
      left:targetX+'%',duration,ease:'sine.inOut',
      onUpdate:follow,onComplete:()=>{
        setWalking(false)
        if(scene.companion)turn('right')
      }
    });
    return ()=>tween.kill();
  },[targetX]);

  const renderBackdrop = () => {
    if (meta.artType === 'svg-bedroom') return <BedroomBackdrop />;
    if (meta.artType === 'svg-washroom') return <WashroomBackdrop />;
    return (
      <img
        src={meta.image}
        alt={scene.env}
        className="scene-bg-image"
      />
    );
  };

  return (
    <div className="scene-stage" aria-live="polite" onClick={e=>{
      if(!playable||e.target.closest('button'))return
      const rect=e.currentTarget.getBoundingClientRect()
      go((e.clientX-rect.left)*100/rect.width)
    }}>
      {/* Painted Background */}
      <div className="scene-bg-wrap">{renderBackdrop()}</div>

      {/* Atmospheric Lighting & Living Particles */}
      <div className={`scene-lighting-overlay scene-lighting-${meta.lighting}`} aria-hidden="true" />
      <AtmosphericLayer type={meta.particles} />

      {/* Characters Layer */}
      <div ref={layer} className="character-layer">
        {/* Yukta */}
        <div
          className={`character-actor ${walking ? 'walking' : ''} ${facing === 'left' ? 'facing-left' : ''}`}
          data-lighting={meta.lighting}
          style={{
            left: `${initialX.current}%`,
            width: "var(--yukta-size)",
            opacity: 0,
          }}
        >
          <div className="char-flip">
            <YuktaSprite
              outfit={scene.yukta.outfit}
              expression={targetExpr} className={activeLine?.speaker===scene.companion?.id?'listening':''}
            />
          </div>
          <div className="char-shadow" aria-hidden="true" />
        </div>

        {/* Companion / NPC */}
        {scene.companion && (
          <div
            className={`character-actor ${scene.companion.facing === 'left' ? 'facing-left' : ''}`}
            data-lighting={meta.lighting}
            style={{
              left: `${scene.companion.x}%`,
              width: "var(--companion-size)",
              opacity: 0,
            }}
          >
            <div className="char-flip">
              <SideCharacterSprite
                id={scene.companion.id} className={activeLine?.speaker==='yukta'?'listening':''}
                expression={scene.companion.expression}
              />
            </div>
            <div className="char-shadow" aria-hidden="true" />
          </div>
        )}
      </div>

      {spatial&&<Diorama layer={layer} scene={scene} expression={targetExpr}
        speaker={activeLine?.speaker} lighting={meta.lighting} leaving={leaving} onFailure={onFailure}/>}

      {/* Soft Bottom Scrim for effortless subtitle contrast */}
      <div className="scene-bottom-scrim" aria-hidden="true" />

      {/* Interactive Diegetic Hotspots */}
      {playable&&scene.companion&&<button className="meet-character" onClick={talk}
        style={{left:scene.companion.x+'%'}} aria-label={t(lang,'talk')+' · '+t(lang,'speaker.'+scene.companion.id)}>
        <span>•••</span>
      </button>}
      <HotspotLayer
        hotspots={scene.hotspots}
        inspectedIds={inspectedIds}
        lang={lang}
        onInspect={onInspect}
      />
    </div>
  );
}
