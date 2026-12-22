import React,{useLayoutEffect,useRef} from 'react'
import {t} from '../i18n'
import {loadDaySave} from '../services/progressService'
import {DAY_TITLES} from '../game/storyData'
import {X} from 'lucide-react'

export default function DayPicker({lang,user,onClose,onJump}){
  const ref=useRef()
  useLayoutEffect(()=>{
    const el=ref.current
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog className="satchel day-picker" ref={ref} onCancel={onClose} aria-label={t(lang,'pickDay')}>
    <header><h2>{t(lang,'pickDay')}</h2><button onClick={onClose} aria-label={t(lang,'hud.dismiss')}><X size={18}/></button></header>
    <p>{t(lang,'separate')}</p>
    {[1,2,3,4].map(day=>{
      const saved=loadDaySave(user,day)
      return <div className="day-option" key={day}>
        <button onClick={()=>onJump(day,false)}>
          <strong>{t(lang,DAY_TITLES[day].tagKey)}</strong>
          <span>{t(lang,DAY_TITLES[day].titleKey)}</span>
        </button>
        {saved&&!saved.endingId&&<button className="honey" onClick={()=>onJump(day,true)}>
          {t(lang,'hud.continue')} · {saved.day}
        </button>}
      </div>
    })}
  </dialog>
}
