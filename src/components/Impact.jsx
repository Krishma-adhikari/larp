import {cloudEnabled,currentUser,submitImpact} from '../services/cloud'
import {impact} from '../game/showcase'
import React,{useState} from 'react'
import {t} from '../i18n'
import {metrics,countRun} from '../game/showcase'

const slot='four_days_local_totals_v1'
function load(){
  try{return JSON.parse(localStorage.getItem(slot))}catch{return null}
}
export default function Impact({state,lang,counted,setCounted}){
  const [counts,update]=useState(load)
  const [failed,error]=useState(false)
  const [upload,setUpload]=useState('')
  const shop=state.choiceHistory.find(c=>c.sceneId==='d1_shop')
  function record(){
    if(counted)return
    const next=countRun(load(),state)
    try{
      localStorage.setItem(slot,JSON.stringify(next))
      update(next)
      setCounted(true)
      error(false)
    }catch{error(true)}
  }
  return <section className="ending-reflection">
    <h3 className="ending-reflection-title">{t(lang,'impact')}</h3>
    {shop?.afterMoney!=null&&<p>{t(lang,'res.money')} · ₹{shop.beforeMoney} → ₹{shop.afterMoney} · {t(lang,'products')}</p>}
    {(!state.startDay||state.startDay<=2)&&<p>{t(lang,'reflectionHelp')}</p>}
    {state.flags.checkedRepair&&<p>{t(lang,'fixedDoor')}</p>}
    {!state.flags.checkedRepair&&state.flags.draftedSupplyNote&&<p>{t(lang,'d4.class.l2_note')}</p>}
    {!state.startDay&&!state.showcase&&cloudEnabled&&currentUser()&&
      <button disabled={upload==='pending'||upload==='synced'} className="tutor-action-chip" onClick={async()=>{
        setUpload('pending')
        try{await submitImpact(impact(state));setUpload('synced')}catch{setUpload('retryUpload')}
      }}>{t(lang,upload||'submitTotals')}</button>}
    {!state.startDay&&!state.showcase&&<details>
      <summary>{t(lang,'counts')} · {counts?.total||0}</summary>
      {metrics.map(k=><div className="impact-row" key={k}>
        <span>{t(lang,k)}</span>
        <meter max={counts?.total||1} value={counts?.[k]||0}/>
        <b>{counts?.[k]||0}/{counts?.total||0}</b>
      </div>)}
      {!counted&&<button className="tutor-action-chip" onClick={record}>{t(lang,'shareRun')}</button>}
      {failed&&<p role="alert">{t(lang,'localError')}</p>}
    </details>}
  </section>
}
