import React from 'react';
import { Play, UserPlus, Home } from 'lucide-react';
import { t } from '../i18n';

export default function DemoCompleteOverlay({ lang, resources, onPlayFull, onCreateAccount, onGoHome }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="demo-done-title">
      <div className="modal-card wide" style={{ textAlign: 'center' }}>
        <div className="ending-kicker">{t(lang, 'demo.complete.kicker')}</div>
        <h2 id="demo-done-title" className="modal-title" style={{ paddingRight: 0 }}>
          {t(lang, 'demo.complete.title')}
        </h2>
        <p className="modal-subtitle" style={{ fontSize: '0.96rem' }}>
          {t(lang, 'demo.complete.body')}
        </p>

        <div className="ending-stats" style={{ marginBottom: 24 }}>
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

        <div className="ending-actions">
          <button type="button" className="btn-story-primary" onClick={onPlayFull}>
            <Play size={17} fill="currentColor" />
            {t(lang, 'demo.complete.play_full')}
          </button>
          <button type="button" className="btn-story-secondary" onClick={onCreateAccount}>
            <UserPlus size={16} />
            {t(lang, 'demo.complete.create_account')}
          </button>
          <button type="button" className="btn-story-ghost" style={{ color: 'var(--ink-700)', background: 'rgba(54,42,70,0.08)', borderColor: 'rgba(54,42,70,0.18)' }} onClick={onGoHome}>
            <Home size={15} />
            {t(lang, 'demo.complete.back_title')}
          </button>
        </div>
      </div>
    </div>
  );
}
