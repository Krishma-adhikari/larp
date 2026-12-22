import React, { useState, useEffect } from 'react';
import { X, HelpCircle, RotateCcw } from 'lucide-react';
import MeeraDidiSprite from './characters/MeeraDidiSprite';
import { t } from '../i18n';

/**
 * Meera Didi — Distinct Older-Sister Tutor Companion
 * Appears warmly beside the scene with contextual hints, never interrupts
 * emotional beats, can be dismissed anytime, and lets players request help
 * or replay the tutorial.
 */
export default function TutorCompanion({
  tipKey,
  lang,
  visible = true,
  onGuide,
}) {
  const [open, setOpen] = useState(false);
  const [currentKey, setCurrentKey] = useState(tipKey || 'hint_generic');

  useEffect(() => {
    if (tipKey) {
      setCurrentKey(tipKey);
      setOpen(tipKey === "demo_welcome");
    } else {
      setOpen(false);
    }
  }, [tipKey]);

  if (!visible) return null;

  const messageText = t(lang, `tutor.${currentKey}`, t(lang, 'tutor.hint_generic'));

  const handleToggle = () => {
    if (!open && !tipKey) {
      setCurrentKey('hint_generic');
    }
    setOpen((prev) => !prev);
  };

  return (
    <aside className="tutor-anchor" aria-label={t(lang, 'tutor.name')}>
      {open && (
        <div className="tutor-bubble" role="status" aria-live="polite">
          <div className="tutor-bubble-header">
            <span className="tutor-name">
              <HelpCircle size={14} />
              {t(lang, 'tutor.name')}
            </span>
            <button
              type="button"
              className="tutor-close-btn"
              onClick={() => setOpen(false)}
              aria-label={t(lang, 'hud.dismiss')}
            >
              <X size={13} />
            </button>
          </div>
          <p className="tutor-bubble-text">{messageText}</p>
          <div className="tutor-bubble-actions">
            <button
              type="button"
              className="tutor-action-chip"
              onClick={onGuide}
            >
              <RotateCcw size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />
              {t(lang, 'tutor.btn_tutorial')}
            </button>
            <button
              type="button"
              className="tutor-action-chip"
              onClick={() => setOpen(false)}
            >
              {t(lang, 'tutor.btn_hide')}
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="tutor-portrait-btn"
        onClick={handleToggle}
        aria-label={`${t(lang, 'tutor.name')} — ${t(lang, 'tutor.btn_hint')}`}
        title={t(lang, 'tutor.name')}
      >
        <div className="tutor-portrait-inner">
          <MeeraDidiSprite portraitOnly />
        </div>
        {!open && <span className="tutor-status-dot" aria-hidden="true" />}
      </button>
    </aside>
  );
}
