import {cloudEnabled} from '../services/cloud'
import React from 'react';
import { Play, Sparkles, Settings, Volume2, VolumeX, User, LogOut } from 'lucide-react';
import AtmosphericLayer from './AtmosphericLayer';
import YuktaSprite from './characters/YuktaSprite';
import { LANGUAGES, t } from '../i18n';

/**
 * Memorable illustrated storybook opening screen for FOUR DAYS.
 * Features the hand-painted dawn rooftop terrace, animated Yukta silhouette,
 * language switcher (English / नेपाली / हिन्दी), sound & settings controls,
 * guest Demo launch, full story play, and local profile login/signup.
 */
export default function OpeningScreen({
  lang,
  onChangeLang,
  user, cloudStatus,
  hasSavedGame,
  mutedAll,
  onToggleMute,
  onPickDay, onPlayDemo, onShowcase,
  onPlayFull,
  onContinueSaved,
  onOpenAuth,
  onLogout,
  onOpenSettings,
}) {
  return (
    <main className="opening-screen" aria-label="FOUR DAYS opening screen">
      <img
        src="/assets/scenes/title-dawn.jpg"
        alt="Golden dawn over an Indian rooftop terrace with marigolds, bougainvillea, and distant hillside school"
        className="opening-backdrop"
      />
      <div className="opening-scrim" aria-hidden="true" />
      <AtmosphericLayer type="morning" />

      {/* Minimal Top Bar */}
      <div className="opening-topbar">
        <div className="lang-switcher" role="group" aria-label="Language selection">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`lang-btn ${lang === l.code ? 'active' : ''}`}
              onClick={() => onChangeLang(l.code)}
              aria-pressed={lang === l.code}
            >
              {l.native}
            </button>
          ))}
        </div>

        <div className="opening-utility">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onToggleMute}
            aria-label={mutedAll ? 'Unmute audio' : 'Mute audio'}
          >
            {mutedAll ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span className="hud-btn-label">{t(lang, 'app.sound')}</span>
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onOpenSettings}
            aria-label={t(lang, 'app.settings')}
          >
            <Settings size={16} />
            <span className="hud-btn-label">{t(lang, 'app.settings')}</span>
          </button>
        </div>
      </div>

      {/* Center Storybook Composition */}
      <div className="opening-main">
        <section className="opening-title-block">
          <div className="opening-chapter-kicker">{t(lang, 'app.kicker')}</div>
          <h1 className="opening-logo">{t(lang, 'app.title')}</h1>
          <p className="opening-tagline">{t(lang, 'app.tagline')}</p>

          {user && (
            <div className="opening-player-badge">
              <User size={14} />
              <span>
                {t(lang, 'app.welcome_back')} <strong>{user.displayName}</strong> {user.cloud&&<small role="status"> · {t(lang,cloudStatus)}</small>}
              </span>
              <button type="button" onClick={onLogout}>
                <LogOut size={12} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                {t(lang, 'app.logout')}
              </button>
            </div>
          )}

          <div className="opening-actions">
            {hasSavedGame ? (
              <button type="button" className="btn-story-primary" onClick={onContinueSaved}>
                <Play size={18} fill="currentColor" />
                {t(lang, 'app.continue_game')}
              </button>
            ) : (
              <button type="button" className="btn-story-primary" onClick={onPlayFull}>
                <Play size={18} fill="currentColor" />
                {t(lang, 'app.play_full')}
              </button>
            )}

            <button type="button" className="btn-story-secondary" onClick={onPlayDemo}>
              <Sparkles size={17} />
              {t(lang, 'app.play_demo')}
            </button>
          </div>

          <div className="opening-auth-row">
            <button className="btn-story-ghost" onClick={onShowcase}>{t(lang,"showcase")}</button>
            {user&&<button type="button" className="btn-story-ghost" onClick={onPickDay}>{t(lang,"pickDay")}</button>}
            {!user && (
              <>
                <button
                  type="button"
                  className="btn-story-ghost"
                  onClick={() => onOpenAuth('login')}
                >
                  {t(lang, 'app.login')}
                </button>
                <button
                  type="button"
                  className="btn-story-ghost"
                  onClick={() => onOpenAuth('signup')}
                >
                  {t(lang, 'app.signup')}
                </button>
              </>
            )}
            {hasSavedGame && (
              <button type="button" className="btn-story-ghost" onClick={onPlayFull}>
                {t(lang, 'ending.replay')}
              </button>
            )}
          </div>
        </section>

        <div className="opening-characters" aria-hidden="true">
          <div className="opening-yukta-wrap">
            <YuktaSprite outfit="home" expression="warm" />
          </div>
        </div>
      </div>

      {/* Subtle Footer Hint */}
      <footer className="opening-footer-note">
        <span className="opening-audio-hint">
          <Volume2 size={13} />
          {t(lang, 'app.audio_hint')}
        </span>
        <span>{t(lang, cloudEnabled?'cloudNote':'app.local_note')}</span>
      </footer>
    </main>
  );
}
