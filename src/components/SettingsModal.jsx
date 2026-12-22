import React from 'react';
import { X, Volume2, Eye } from 'lucide-react';
import { LANGUAGES, t } from '../i18n';


export default function SettingsModal({ prefs, onUpdate, onClose }) {
  const lang = prefs.language || 'en';

  const toggle = (key) => onUpdate({ [key]: !prefs[key] });

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="modal-card wide">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={17} />
        </button>

        <h2 id="settings-title" className="modal-title">{t(lang, 'settings.title')}</h2>
        <p className="modal-subtitle">{t(lang, 'settings.subtitle')}</p>

        <div className="settings-group">
          <div className="settings-group-title">{t(lang, 'settings.lang_section')}</div>
          <div className="setting-row">
            <div>
              <div className="setting-label">{t(lang, 'settings.lang_label')}</div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={`tutor-action-chip`}
                  style={
                    lang === l.code
                      ? { background: 'var(--teal-deep)', color: '#fff' }
                      : undefined
                  }
                  onClick={() => onUpdate({ language: l.code })}
                >
                  {l.native}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Audio Atmosphere */}
        <div className="settings-group">
          <div className="settings-group-title">
            <Volume2 size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
            {t(lang, 'settings.audio_section')}
          </div>

          {[
            { key: 'music', volKey: 'musicVolume', muteKey: 'musicMuted' },
            { key: 'sfx', volKey: 'sfxVolume', muteKey: 'sfxMuted' },
          ].map(({ key, volKey, muteKey }) => (
            <div key={key} className="setting-row">
              <div className="setting-label">{t(lang, `settings.${key}`)}</div>
              <div className="slider-wrap">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={prefs[muteKey] ? 0 : prefs[volKey]}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    onUpdate({ [volKey]: v, [muteKey]: v === 0 });
                  }}
                  aria-label={t(lang, `settings.${key}`)}
                />
                <span style={{ fontSize: '0.8rem', minWidth: 34, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                  {prefs[muteKey] ? '0%' : `${Math.round(prefs[volKey] * 100)}%`}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Accessibility */}
        <div className="settings-group">
          <div className="settings-group-title">
            <Eye size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
            {t(lang, 'settings.access_section')}
          </div>

          {[
            { key: 'reducedMotion', labelKey: 'settings.reduced_motion' },
            { key: 'highContrast', labelKey: 'settings.high_contrast' },
            { key: 'tutorVisible', labelKey: 'settings.tutor_visible' },
          ].map(({ key, labelKey }) => (
            <div key={key} className="setting-row">
              <div className="setting-label">{t(lang, labelKey)}</div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs[key]}
                className={`toggle-switch ${prefs[key] ? 'on' : ''}`}
                onClick={() => toggle(key)}
              />
            </div>
          ))}

          <div className="setting-row">
            <div className="setting-label">{t(lang, 'settings.font_scale')}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                { val: 0.94, label: 'A-' },
                { val: 1, label: 'A' },
                { val: 1.12, label: 'A+' },
                { val: 1.24, label: 'A++' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  className="tutor-action-chip"
                  style={
                    prefs.fontScale === opt.val
                      ? { background: 'var(--teal-deep)', color: '#fff' }
                      : undefined
                  }
                  onClick={() => onUpdate({ fontScale: opt.val })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
          <button type="button" className="btn-story-primary" onClick={onClose}>
            {t(lang, 'settings.done')}
          </button>
        </div>
      </div>
    </div>
  );
}
