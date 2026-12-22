import React,{useState} from 'react'
import {SCENES} from '../game/storyData'
import {alternative,summary} from '../game/journey'
import {t} from '../i18n'
import {audioEngine} from '../services/audioEngine'
import DialogueStage from './DialogueStage'
import SceneViewport from './SceneViewport'

export function Diary({state,lang,final=false}){
  const stats=summary(state)
  const names={toldMother:'maa',borrowedFromAnanya:'ananya',dadiSupport:'dadi',spokeToShalini:'shalini'}
  const entries=Object.entries(state.journal||{})
  const pages=state.choiceHistory.map(({sceneId,choiceId,textKey})=>{
    const scene=SCENES[sceneId]
    const choice=scene?.choices.find(c=>c.id===choiceId)
    return (choice||textKey) && {day:scene.day,text:textKey||choice.textKey,id:choiceId}
  }).filter(Boolean)
  return <div className={final?'ending-reflection':undefined}>
    {final&&<>
      <h3 className="ending-reflection-title">{t(lang,'diary')}</h3>
      <p>{t(lang,'products')} ₹{stats.products} · {t(lang,'rounds')} {stats.activities}</p>
      {stats.allies.length>0&&<p>{t(lang,'allies')} · {stats.allies.map(k=>t(lang,'speaker.'+names[k])).join(', ')}</p>}
      {(!state.startDay||state.startDay<=2)&&<p>{t(lang,state.flags.privateRoom?'keyWorked':state.flags.wentHomeDay2?'d2.after.l1_home':'d2.after.l1_stay')}</p>}
    </>}
    <details>
      <summary style={{cursor:'pointer'}}>{t(lang,'diary')}</summary>
      {[1,2,3,4].slice((state.startDay||1)-1,state.day).map(day=>{
        const entry=entries.find(([id])=>[['paper','pencil'],['water','soap'],['rumour','friend'],['meeting','box']][day-1].includes(id))
        return <section key={day}>
          <h4>{t(lang,'day.'+day+'.tag')}</h4>
          {entry&&<p>{t(lang,entry[1]===2?'packedPencil':entry[0]+'Result'+entry[1])}</p>}
          {pages.filter(p=>p.day===day).map(p=><p key={p.id}>{t(lang,p.text)}</p>)}
          {!entry&&!pages.some(p=>p.day===day)&&<p>{t(lang,SCENES[state.sceneId].locationKey)}</p>}
        </section>
      })}
    </details>
  </div>
}

const settings=['d1_bedroom','d2_washroom','d3_classroom','d4_courtyard']

// A separate, read-only visit to the same environments. No campaign saves or score changes.
export function SupportedReplay({state,lang,close,spatial,onFailure}){
  const [answers,setAnswers]=useState([])
  const [index,setIndex]=useState(0)
  const scene=SCENES[settings[index]]
  const key=alternative[index]
  const answered=answers.length>index
  const stats=summary(state)
  const line=answered?{speaker:'yukta',textKey:key+'Result'+answers[index],yuktaExpr:'warm'}:
    {speaker:'narrator',textKey:key}
  const actions=[0,1].map(i=>({id:key+i,textKey:key+i,index:i}))
  function next(){
    audioEngine.playTransition()
    setIndex(index+1)
  }
  if(index===alternative.length)return <div className="ending-screen">
    <img className="ending-bg" alt="" src="/assets/scenes/evening-veranda.jpg"/>
    <div className="ending-scrim"/>
    <article className="ending-card">
      <h2 className="ending-title">{t(lang,'different')}</h2>
      <p className="ending-narrative">{t(lang,'contrast')}</p>
      <div className="ending-reflection">
        <p>{t(lang,'products')} · ₹{stats.products} → ₹0</p>
        {answers.map((v,i)=><p key={i}><strong>{t(lang,'day.'+(i+1)+'.tag')}</strong> · {t(lang,alternative[i]+'Result'+v)}</p>)}
      </div>
      <button className="btn-story-primary" onClick={close}>{t(lang,'returnEnding')}</button>
    </article>
  </div>
  return <main className="game-shell">
    <SceneViewport spatial={spatial} onFailure={onFailure} key={scene.id} scene={{...scene,hotspots:[]}} targetX={scene.yukta.x} activeLine={line} lang={lang} inspectedIds={[]}/>
    <header className="game-hud">
      <div className="hud-chapter-pill"><span className="hud-day-tag">{t(lang,'day.'+(index+1)+'.tag')}</span>
        <span className="hud-location-name">{t(lang,scene.locationKey)}</span>
      </div>
      <button className="hud-icon-btn" onClick={close}>{t(lang,'returnEnding')}</button>
    </header>
    <DialogueStage key={index} activeLine={line} choices={actions} showChoices={!answered}
      scene={{...scene,hotspots:[]}} resources={state.resources} lang={lang}
      onSelectChoice={choice=>{audioEngine.playChoice();setAnswers([...answers,choice.index])}}
      onContinue={next}/>
  </main>
}
