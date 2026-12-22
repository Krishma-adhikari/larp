import React from 'react';
import { IndianRupee, Heart, Lock, BookOpen, Settings, Home, Volume2, VolumeX, Clock3, MapPin, HelpCircle } from 'lucide-react';
import { t } from '../i18n';

/**
 * Storybook-styled floating HUD displaying current chapter/location and the
 * four dynamic resources (Money, Comfort, Privacy, Attendance) with animated deltas.
 */
export default function GameHUD({
  day,
  mode,
  locationKey,
  timeKey,
  dayProgress = 100,
  resources,
  lastDelta,
  deltaNonce,
  lang,
  mutedAll,
  onToggleMute,
  onOpenSettings,
  onOpenTutor,
  onGoHome, spatial, unavailable, onDimension,
}) {
  const dayLabel =
    mode === 'demo' ? t(lang, 'hud.demo_badge') : `${t(lang, `day.${day}.tag`)}`;

  const items = [
    { key: 'money', icon: IndianRupee, value: `₹${resources.money}`, deltaFmt: (d) => `${d > 0 ? '+' : ''}₹${d}` },
    { key: 'comfort', icon: Heart, value: `${resources.comfort}%`, deltaFmt: (d) => `${d > 0 ? '+' : ''}${d}` },
    { key: 'privacy', icon: Lock, value: `${resources.privacy}%`, deltaFmt: (d) => `${d > 0 ? '+' : ''}${d}` },
    { key: 'attendance', icon: BookOpen, value: `${resources.attendance}%`, deltaFmt: (d) => `${d > 0 ? '+' : ''}${d}%` },
  ];

  const changedItems = items.filter(({ key }) => (lastDelta?.deltas?.[key] || 0) !== 0);

  return (
    <header className="game-hud" aria-label="Story progress and resources">
      <div className="hud-left-cluster">
        <div className="hud-chapter-pill">
          <span className="hud-day-tag">{dayLabel}</span>
          <span className="hud-location-name"><MapPin size={12} /> {t(lang, locationKey)}</span>
          <span className="hud-time"><Clock3 size={12} /> {t(lang, timeKey || 'hud.morning')}</span>
        </div>
        {mode !== 'demo' && (
          <div className="hud-four-days" aria-label={`Day ${day} of 4`}>
            {[1, 2, 3, 4].map((item) => (
              <span key={item} className={item < day ? 'complete' : item === day ? 'active' : ''} />
            ))}
          </div>
        )}
        <div className="hud-day-progress" aria-label={`${Math.round(dayProgress)}% through this day`}>
          <span style={{ width: `${dayProgress}%` }} />
        </div>

        <div className="hud-resources" role="status" aria-live="polite">
          {items.map(({ key, icon: Icon, value, deltaFmt }) => {
            const deltaVal = lastDelta?.deltas?.[key] || 0;
            const hasDelta = deltaVal !== 0;
            return (
              <div
                key={`${key}-${hasDelta ? deltaNonce : 0}`}
                className={`res-badge ${hasDelta ? 'pulse' : ''}`}
                aria-label={`${t(lang, `res.${key}`)}: ${value}`}
              >
                <span className={`res-icon-dot res-icon-${key}`}>
                  <Icon size={13} strokeWidth={2.5} />
                </span>
                <span className="res-meta">
                  <span className="res-label">{t(lang, `res.${key}`)}</span>
                  <span className="res-val">{value}</span>
                </span>
                {hasDelta && (
                  <span className={`res-delta ${deltaVal > 0 ? 'pos' : 'neg'}`}>
                    {deltaFmt(deltaVal)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {changedItems.length > 0 && (
          <div className="resource-change-card" key={deltaNonce}>
            <div className="resource-change-title">{t(lang, 'hud.resource_change')}</div>
            {changedItems.map(({ key, deltaFmt }) => {
              const delta = lastDelta.deltas[key];
              const previous = lastDelta.previous?.[key];
              const next = lastDelta.next?.[key];
              const label = t(lang, `res.${key}`);
              return (
                <div className="resource-change-row" key={key}>
                  <span>{label}</span>
                  <strong>{key === 'money' ? `₹${previous}` : `${previous}%`} → {key === 'money' ? `₹${next}` : `${next}%`}</strong>
                  <b className={delta > 0 ? 'pos' : 'neg'}>{deltaFmt(delta)}</b>
                </div>
              );
            })}
            {lastDelta.explanationKey && (
              <p>{t(lang, lastDelta.explanationKey)}</p>
            )}
          </div>
        )}
      </div>

      <div className="hud-right-cluster">
        <button className="hud-icon-btn dimensions" type="button" disabled={unavailable} title={unavailable?t(lang,"unavailable"):spatial?"2D":"3D"} onClick={onDimension}>{spatial?"2D":"3D"}</button>
        <button type="button" className="hud-icon-btn" onClick={onOpenTutor} aria-label={t(lang, 'hud.help')} title={t(lang, 'hud.help')}>
          <HelpCircle size={16} />
        </button>
        <button
          type="button"
          className="hud-icon-btn"
          onClick={onToggleMute}
          aria-label={mutedAll ? 'Unmute audio' : 'Mute audio'}
          title={mutedAll ? 'Unmute audio' : 'Mute audio'}
        >
          {mutedAll ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button
          type="button"
          className="hud-icon-btn"
          onClick={onOpenSettings}
          aria-label={t(lang, 'app.settings')}
        >
          <Settings size={16} />
          <span className="hud-btn-label">{t(lang, 'app.settings')}</span>
        </button>
        <button
          type="button"
          className="hud-icon-btn"
          onClick={onGoHome}
          aria-label={t(lang, 'hud.home')}
        >
          <Home size={16} />
          <span className="hud-btn-label">{t(lang, 'hud.home')}</span>
        </button>
      </div>
    </header>
  );
}
