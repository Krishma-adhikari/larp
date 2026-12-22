import React from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import MeeraDidiSprite from './characters/MeeraDidiSprite';
import '../styles/conversation.css';
import { t } from '../i18n';

/**
 * The speaker's bubble and the player's decisions occupy separate layers.
 */
export default function DialogueStage({
  activeLine,
  hotspotLine,
  choices,
  showChoices,
  scene,
  resources,
  lang,
  onContinue,
  onSelectChoice,
  onDismissHotspot,
}) {
  const displaySpeaker = hotspotLine ? hotspotLine.speaker || 'narrator' : activeLine?.speaker || 'narrator';
  const rawText = hotspotLine
    ? t(lang, hotspotLine.textKey)
    : activeLine
    ? t(lang, activeLine.textKey)
    : '';
  const displayText = !hotspotLine && activeLine?.textKey==='d3.class.l3_broke'
    ? rawText.replace(/₹[5५]/,'₹'+resources.money.toLocaleString(lang))
    : rawText;
  const displayHeading = hotspotLine
    ? t(lang, hotspotLine.labelKey)
    : t(lang, `speaker.${displaySpeaker}`);

  const actor = displaySpeaker === 'yukta' || displaySpeaker === scene.companion?.id;
  const mentor = displaySpeaker === 'meera';
  const anchor = displaySpeaker === 'yukta'
    ? `var(--yukta-x, ${activeLine.yuktaX ?? scene.yukta.x}vw)`
    : actor ? `${scene.companion.x}vw` : mentor ? '72vw' : '50vw';

  const story = displaySpeaker === "narrator";
  const deciding = !hotspotLine && showChoices && choices.length > 0;
  return <>
    {!story && displayText && (
      <aside
        className={`conversation ${actor ? 'by-actor' : 'by-mentor'}`}
        style={{'--anchor':anchor,'--sprite':displaySpeaker==='yukta' ? 'var(--yukta-size)' : 'var(--companion-size)'}}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="dialogue-box">
          <div className="dialogue-header">
            <span className="dialogue-speaker">
              {mentor ? <MeeraDidiSprite portraitOnly className="mentor-face"/> :
                <span className={`speaker-dot ${displaySpeaker}`} aria-hidden="true" />}
              {displayHeading}
            </span>
            {(hotspotLine || !showChoices) && (
              <button type="button" className="dialogue-continue-btn"
                onClick={hotspotLine?onDismissHotspot:onContinue}>
                {t(lang, 'hud.continue')} <ArrowRight size={15} />
              </button>
            )}
          </div>
          <p key={hotspotLine?.textKey || activeLine?.textKey}
            className="dialogue-text">
            {displayText}
          </p>
        </div>
      </aside>
    )}
    {(story || deciding) && (
    <section className="dialogue-stage" aria-label="Story dialogue and choices">
        {deciding && <div className="choice-list" role="group" aria-label="Choices">
          {choices.map((ch, idx) => {
            const cantAfford =
              typeof ch.requireMoney === 'number' && resources.money < ch.requireMoney;
            return (
              <button
                key={ch.id}
                type="button"
                className="choice-card"
                disabled={cantAfford}
                onClick={() => onSelectChoice(ch)}
              >
                <div className="choice-card-top">
                  <span className="choice-bullet">{idx + 1}</span>
                  <span className="choice-text">{t(lang, ch.textKey)}</span>
                </div>
                {ch.subKey && <span className="choice-sub">{t(lang, ch.subKey)}</span>}
                {(ch.tags?.length > 0 || cantAfford) && (
                  <div className="choice-hints">
                    {cantAfford && (
                      <span className="choice-tag lock">
                        {t(lang, 'hud.need_money')} ₹{ch.requireMoney}
                      </span>
                    )}
                    {!cantAfford &&
                      ch.tags?.map((tag, ti) => (
                        <span
                          key={ti}
                          className={`choice-tag ${tag.type || ''}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>}
        {story && displayText && (
          <div className="dialogue-box" aria-live="polite">
            <div className="dialogue-header">
              <span className="dialogue-speaker">
                <span className="speaker-dot narrator" aria-hidden="true" />
                {displayHeading}
              </span>
            </div>
            <p key={hotspotLine?.textKey || activeLine?.textKey} className="dialogue-text narrator">{displayText}</p>
            {!deciding && <div className="dialogue-footer">
              {!!scene.hotspots?.length && !hotspotLine && (
                <span className="dialogue-explore-hint"><Eye size={13}/>{t(lang,'hud.explore_hint')}</span>
              )}
              <button type="button" className={hotspotLine ? 'dialogue-continue-btn accent' : 'dialogue-continue-btn'}
                onClick={hotspotLine ? onDismissHotspot : onContinue}>
                {t(lang,'hud.continue')} <ArrowRight size={15}/>
              </button>
            </div>}
          </div>
        )}
    </section>
    )}
  </>
}
