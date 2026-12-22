import {Diary} from './JourneyExtras'
import Guide,{tools,guideTitle} from './Guide'
import Snack from './Snack'
import React,{useState,useRef,useLayoutEffect} from 'react'
import {X,Star,Zap} from 'lucide-react'
import {goods,local} from '../game/play'
import {t} from '../i18n'
import {audioEngine as sound} from '../services/audioEngine'
import Activities,{Design} from './Activities'
import YuktaSprite from './characters/YuktaSprite'
import '../styles/pocket.css'

export default function Pocket({profile,lang,state,scene,panel,open,dispatch,inspect,choices,activity}){
  const l=local(lang),offset={en:0,hi:1,ne:2}[lang]
  const ref=useRef()
  const [selected,select]=useState(null),[message,say]=useState(null)
  const {energy,resources,inventory,inspectedHotspots:seen}=state
  const total=Object.values(inventory).reduce((a,b)=>a+b,0)
  const spots=scene.hotspots||[]
  const remaining=spots.filter(h=>!seen.includes(h.id))
  const shop=panel==='shop'
  const entries=goods.map((_,i)=>i).filter(i=>shop||inventory[i])
  const index=entries.includes(selected)?selected:entries[0]
  const item=goods[index]
  const notes=['latch','soap','bin','tap'].filter(id=>seen.some(key=>key.endsWith('_'+id)))
  const guideKey='four_days_guide_v2:'+profile
  useLayoutEffect(()=>{
    try{
      if(!state.showcase&&!sessionStorage.getItem(guideKey)&&!localStorage.getItem(guideKey))open('guide')
    }catch{
      if(!seen.length&&!state.choiceHistory.length)open('guide')
    }
  },[guideKey,open])
  const title=panel==='guide'?guideTitle(lang):panel?l(panel):''
  function change(id){
    if(panel==='guide'){
      try{localStorage.setItem(guideKey,'done')}catch{
        try{sessionStorage.setItem(guideKey,'done')}catch{}
      }
    }
    sound.playClick()
    select(null)
    say(null)
    open(id)
  }
  useLayoutEffect(()=>{
    if(!panel)return
    const dialog=ref.current
    dialog.showModal()
    return ()=>dialog.close()
  },[panel])
  function trade(){
    if(shop)sound.playCoin()
    else sound.playInspect()
    dispatch({action:shop?'buy':'use',index})
    say({key:performance.now(),text:shop?item[0]+' '+l('saved')+' +1 · −₹'+item[1]:
      '“'+item[6+offset]+'”  +'+Math.min(100-energy,item[2])+' ⚡'})
  }
  const rest=['d2_aftermath','d3_classroom','d3_veranda','d4_veranda_finale'].includes(scene.id)
  return <>
    <div className="pocket">
      <div className="trail"><Star size={14} fill="#f6be56"/> {state.score}
        <Zap size={14}/><meter aria-label={l('energy')} value={energy} max="100"/> {energy}%
        <span>{choices?l('next'):rest?l('rest'):remaining.length?l('explore')+' · '+t(lang,remaining[0].labelKey):l('listen')}</span>
      </div>
      <div className="tools">{tools.slice(0,spots.length?4:3).map(([id,Icon])=><button key={id} aria-label={l(id)} className={(id==='rest'&&rest)||(id==='shop'&&scene.env==='shop')?'honey':''} onClick={()=>change(id)}>
        <Icon size={16}/>{l(id)} {id==='bag'?total:id==='explore'?(spots.length-remaining.length)+'/'+spots.length:''}
      </button>)}</div>
    </div>
    {panel&&<dialog className={'satchel '+panel} ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();change(null)}}>
      <header><h2>{title}</h2><button aria-label={l('back')} onClick={()=>change(null)}><X size={18}/></button></header>
      {panel==='guide'?<Guide lang={lang} finish={()=>change(null)}/>:panel==='rest'?<Activities initial={activity} state={state} dispatch={dispatch} l={l}/>:
      panel==='explore'?spots.map(h=><button key={h.id} onClick={()=>{change(null);inspect(h)}}>{seen.includes(h.id)?'✓':'◇'} {t(lang,h.labelKey)}</button>):<>
        <div className="balance" key={resources.money+"-"+energy} role="status">₹{resources.money} · {l('bag')} ×{total} · {l('energy')} {energy}%</div>
        <div className="shelf">{entries.map(i=><button key={i} aria-pressed={index===i} onClick={()=>{sound.playClick();select(i);say(null)}}>
          <Snack index={i}/>{goods[i][3+offset]}<small>{shop?'₹'+goods[i][1]:'×'+inventory[i]}</small>
        </button>)}</div>
        {item?<div className="trade">
          <b>{item[3+offset]} · +{item[2]} ⚡</b>
          <button className="honey" disabled={shop?resources.money<item[1]:energy===100} onClick={trade}>
            {shop?(resources.money<item[1]?t(lang,'hud.need_money'):l('buy'))+' ₹'+item[1]:energy===100?l('full'):l('use')}
          </button>
        </div>:<p>{l('empty')}</p>}
        {message&&<div role="status" className="reward" key={message.key}><div className="smile"><YuktaSprite expression="smiling" outfit={scene.yukta.outfit}/></div>{message.text}</div>}
        <button onClick={()=>change(shop?'bag':'shop')}>{l(shop?'bag':'shop')} →</button>
        {!shop&&<>
          {state.mode==="full"&&<Diary state={state} lang={lang}/> }
          {seen.includes('d1_desk')&&<p>✎ {l('note')}</p>}
          {!!notes.length&&<p>{l('list')} · {notes.map(id=>t(lang,'hs.'+id+'.label')).join(' • ')}</p>}
          {state.design&&<Design marks={state.design}/>}
        </>}
      </>}
      {panel!=="guide"&&<footer><button onClick={()=>change(null)}>{l('back')} →</button></footer>}
    </dialog>}
  </>
}
