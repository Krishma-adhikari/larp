import React,{useState,useEffect,useRef} from 'react'
import {audioEngine as sound} from '../services/audioEngine'

const symbols=['🌻','🪷','🦋','🥭','🌿','🪔']
function Memory({l,finish,size}){
  const [cards]=useState(()=>{
    const half=symbols.slice(0,size), deck=half.concat(half)
    for(let i=deck.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[deck[i],deck[j]]=[deck[j],deck[i]]
    }
    return deck
  })
  const [start]=useState(()=>performance.now())
  const [seconds,time]=useState(0)
  const [turns,turn]=useState(0)
  const [open,flip]=useState([])
  const [matched,keep]=useState([])
  useEffect(()=>{
    const timer=setInterval(()=>time(Math.floor((performance.now()-start)/1000)),250)
    return ()=>clearInterval(timer)
  },[start])
  useEffect(()=>{
    if(open.length!==2)return
    const hit=cards[open[0]]===cards[open[1]]
    const timer=setTimeout(()=>{
      if(hit){
        sound.playInspect()
        if(matched.length+2===cards.length){
          const elapsed=Math.ceil((performance.now()-start)/1000)
          finish(size*15+Math.max(0,40-(turns-size)*3),elapsed+'s · '+l('turns')+' '+turns)
          return
        }
        keep([...matched,...open])
      }
      flip([])
    },hit?400:850)
    return ()=>clearTimeout(timer)
  },[open])
  return <>
    <p>{matched.length/2}/{size} {l('pairs')} · {seconds}s · {l('turns')} {turns}</p>
    <div className="deck">{cards.map((face,i)=>{
      const hit=matched.includes(i), up=hit||open.includes(i)
      return <button key={i} aria-label={up?face:l('card')+' '+(i+1)} disabled={up}
        className={hit?'paired':''} onClick={()=>{
          if(open.length>=2)return
          sound.playClick()
          flip([...open,i])
          if(open.length)turn(turns+1)
        }}>
        <span className={up?'turned':''}><b>❁</b><b aria-hidden>{face}</b></span>
      </button>
    })}</div>
  </>
}

const colours=['#ffb937','#fc7967','#41cbbb','#d69afd','#fff1b9','#9ad25e']
const motifs=['❀','◆','●','✦']
const dots=Array.from({length:12},(_,i)=>{
  const a=(i%3-1)*Math.PI/12, r=14+Math.floor(i/3)*10
  return {left:50+r*Math.sin(a)+'%',top:50-r*Math.cos(a)+'%'}
})
export function Design({marks,place}){
  return <div className="mandala">
    {Array.from({length:8},(_,n)=><div key={n} style={{transform:'rotate('+45*n+'deg)'}}>
      {dots.map((pos,i)=>{
        const m=marks.findLast(d=>d.i===i)
        const Tag=place?'button':'span'
        return <Tag key={i} style={{...pos,color:m?.colour}} tabIndex={n?-1:0}
          aria-label={String(i+1)} onClick={place?()=>place(i):undefined}>{m?.shape||'·'}</Tag>
      })}
    </div>)}
    <strong>✺</strong>
  </div>
}
function Rangoli({l,finish}){
  const [colour,tint]=useState(colours[0]),[shape,choose]=useState(motifs[0])
  const [marks,set]=useState([])
  const count=new Set(marks.map(m=>m.i)).size
  return <>
    <div className="palette">{colours.map((c,i)=><button key={c} aria-label={l('colour')+' '+(i+1)}
      style={{background:c}} aria-pressed={colour===c} onClick={()=>tint(c)}/>)}</div>
    <Design marks={marks} place={i=>{sound.playClick();set([...marks,{i,colour,shape}])}}/>
    <div className="palette">{motifs.map(s=><button key={s} aria-pressed={s===shape} onClick={()=>choose(s)}>{s}</button>)}</div>
    <button disabled={!marks.length} onClick={()=>set(marks.slice(0,-1))}>{l('undo')}</button>
    <button className="honey" disabled={count<6} onClick={()=>finish(40+count*5,count+' / 12',marks.filter((m,i)=>marks.findLastIndex(x=>x.i===m.i)===i))}>{l('done')} · {count}/12</button>
  </>
}

function Garden({l,finish}){
  const field=useRef(),target=useRef(50)
  const [view,set]=useState({left:20,score:0,x:50,flowers:[]})
  useEffect(()=>{
    let frame,last=performance.now(),elapsed=0,next=0,x=50,score=0,flowers=[]
    field.current.focus()
    const keys=new Set()
    const down=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();keys.add(e.key)}}
    const up=e=>keys.delete(e.key)
    const blur=()=>keys.clear()
    function tick(now){
      const dt=Math.min(.08,(now-last)/1000)
      last=now
      elapsed+=dt
      if(elapsed>=20){finish(score,score/5+' 🌸 · 20s');return}
      if(keys.size)target.current=Math.min(90,Math.max(10,target.current+(keys.has('ArrowLeft')?-1:1)*dt*85))
      x+=(target.current-x)*(1-Math.exp(-16*dt))
      if(elapsed>=next && elapsed<18){
        flowers.push({id:next,x:7+Math.random()*86,y:0,v:32+elapsed*.72})
        next+=.78
      }
      flowers=flowers.map(f=>({...f,y:f.y+dt*f.v})).filter(f=>{
        if(f.y>=80&&f.y<=90&&Math.abs(x-f.x)<12){
          score+=5
          sound.playInspect()
          return false
        }
        return f.y<104
      })
      set({x,flowers,score,left:Math.ceil(20-elapsed)})
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    window.addEventListener('keydown',down)
    window.addEventListener('keyup',up)
    window.addEventListener('blur',blur)
    return ()=>{
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown',down)
      window.removeEventListener('keyup',up)
      window.removeEventListener('blur',blur)
    }
  },[])
  function move(e){
    const rect=field.current.getBoundingClientRect()
    target.current=Math.min(90,Math.max(10,(e.clientX-rect.left)*100/rect.width))
  }
  return <>
    <p>{view.left}s · ★ {view.score}</p>
    <div className="garden" ref={field} tabIndex={0} onPointerDown={move} onPointerMove={move}>
      {view.flowers.map(f=><span key={f.id} style={{top:f.y+'%',left:f.x+'%'}}>{Math.round(f.id)%2?'🌼':'🌸'}</span>)}
      <strong style={{left:view.x+'%'}}>🧺</strong>
    </div>
  </>
}

export const activities=['memory','rangoli','garden']
export default function Activities({l,state,dispatch,initial=null}){
  const [game,pick]=useState(initial),[phase,set]=useState('intro'),[size,level]=useState(4)
  const [result,show]=useState(null)
  const Board={memory:Memory,rangoli:Rangoli,garden:Garden}[game]
  function finish(points,detail,design){
    sound.playBell()
    dispatch({action:'finish',index:game,points,design})
    show({points,detail})
    set('result')
  }
  return <>
    {phase!=='play'&&<div className="playRow">{activities.map((id,i)=>
      <button key={id} aria-pressed={game===id} onClick={()=>{pick(id);set('intro');sound.playClick()}}>
        <big>{['🦋','❁','🌸'][i]}</big>{l(id)} {state.rounds[id]?'✓ '+state.rounds[id]:''}
      </button>)}</div>}
    {!game?<p>{l('pause')}</p>:phase==='intro'?<>
      <p>{l(game+'Tip')}</p>
      {game==='memory'&&[4,6].map(n=><button key={n} aria-pressed={size===n} onClick={()=>level(n)}>{n} {l('pairs')}</button>)}
      <button className="honey" onClick={()=>set('play')}>{l('start')}</button>
    </>:phase==='play'?<Board size={size} l={l} finish={finish}/>:<>
      <h3 className="reward">{l('match')} · +{result.points} ★</h3>
      {game==='rangoli'&&<Design marks={state.design}/>}
      <p>{result.detail} · {l('score')} {state.score}</p>
      <button className="honey" onClick={()=>set('play')}>{l('again')}</button>
    </>}
  </>
}
