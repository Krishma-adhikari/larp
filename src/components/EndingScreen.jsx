import Impact from './Impact'
import {Diary,SupportedReplay} from './JourneyExtras'
import {local} from '../game/play'
import React from 'react';
import { RotateCcw, Home } from 'lucide-react';
import { t } from '../i18n';

/**
 * Thoughtful ending screen connecting Yukta's four-day journey to real-world
 * menstrual health, dignity, affordability, privacy, and school infrastructure.
 */
export default function EndingScreen({ spatial,onFailure,state, score, endingId, resources, lang, onReplay, onGoHome }) {
  const [counted,setCounted]=React.useState(false)
  const [alternate,setAlternate]=React.useState(false)
  if(alternate)return <SupportedReplay spatial={spatial} onFailure={onFailure} state={state} lang={lang} close={()=>setAlternate(false)}/>
  const id = endingId || 'small_light';
  const body=state?.flags?.checkedRepair
    ? (state.flags.draftedSupplyNote?'repairedShelf':'repairedOnly')
    : `ending.${id}.body`

  return (
    <div className="ending-screen" role="main" aria-labelledby="ending-title">
      <img
        src="/assets/scenes/evening-veranda.jpg"
        alt="Twilight veranda with glowing lantern and fireflies"
        className="ending-bg"
      />
      <div className="ending-scrim" aria-hidden="true" />

      <article className="ending-card">
        <div className="ending-kicker">{t(lang, 'ending.kicker')}</div>
        <h1 id="ending-title" className="ending-title">
          {t(lang, `ending.${id}.title`)}
        </h1>
        <p className="ending-narrative">{t(lang,body)}</p>

        <h3>★ {local(lang)("score")} · {score}</h3>
        <div className="ending-stats">
          <div className="ending-stat">
            <div className="ending-stat-val">₹{resources.money}</div>
            <div className="ending-stat-label">{t(lang, 'res.money')}</div>
          </div>
          <div className="ending-stat">
            <div className="ending-stat-val">{resources.comfort}%</div>
            <div className="ending-stat-label">{t(lang, 'res.comfort')}</div>
          </div>
          <div className="ending-stat">
            <div className="ending-stat-val">{resources.privacy}%</div>
            <div className="ending-stat-label">{t(lang, 'res.privacy')}</div>
          </div>
          <div className="ending-stat">
            <div className="ending-stat-val">{resources.attendance}%</div>
            <div className="ending-stat-label">{t(lang, 'res.attendance')}</div>
          </div>
        </div>

        <div className="ending-reflection">
          <div className="ending-reflection-title">{t(lang, 'ending.reflection_heading')}</div>
          <p>{t(lang, `ending.${id}.reflection`)}</p>
        </div>

        {state && <Impact state={state} lang={lang} counted={counted} setCounted={setCounted}/>}
        {state && <Diary state={state} lang={lang} final/>}
        <div className="ending-message">{t(lang, 'ending.central_message')}</div>

        <div className="ending-actions">
          {state && <button className="btn-story-secondary" onClick={()=>setAlternate(true)}>{t(lang,"different")}</button>}
          <button type="button" className="btn-story-primary" onClick={onReplay}>
            <RotateCcw size={17} />
            {t(lang, 'ending.replay')}
          </button>
          <button type="button" className="btn-story-secondary" onClick={onGoHome}>
            <Home size={16} />
            {t(lang, 'ending.home')}
          </button>
        </div>
      </article>
    </div>
  );
}
