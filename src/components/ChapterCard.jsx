import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DAY_TITLES } from '../game/storyData';
import { t } from '../i18n';

export default function ChapterCard({ day, lang, onEnter }) {
  const info = DAY_TITLES[day] || DAY_TITLES[1];

  return (
    <div className="chapter-card-overlay" role="dialog" aria-modal="true" aria-labelledby="chapter-title">
      <div className="chapter-card-day">{t(lang, info.tagKey)}</div>
      <h1 id="chapter-title" className="chapter-card-title">{t(lang, info.titleKey)}</h1>
      <p className="chapter-card-sub">{t(lang, info.subKey)}</p>
      <button type="button" className="btn-story-primary" onClick={onEnter}>
        {t(lang, 'chapter.enter')}
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
