import React from 'react';
import { Eye, Check } from 'lucide-react';
import { t } from '../i18n';

/**
 * Diegetic floating eye-markers placed directly over painted objects
 * (money box, loose latch, soap dish, gulmohar cycle, chai cups, etc.).
 */
export default function HotspotLayer({ hotspots = [], inspectedIds = [], lang, onInspect }) {
  if (!hotspots.length) return null;

  return (
    <div className="hotspot-layer" role="region" aria-label="Interactive objects in scene">
      {hotspots.map((hs, idx) => {
        const inspected = inspectedIds.includes(hs.id);
        return (
          <button
            key={hs.id}
            type="button"
            className={`hotspot-pin ${inspected ? 'inspected' : ''}`}
            style={{
              left: `${hs.x}%`,
              top: `${hs.y}%`,
              animationDelay: `${idx * 0.12}s`,
            }}
            onClick={() => onInspect(hs)}
            title={t(lang, hs.labelKey)}
            aria-label={t(lang, hs.labelKey)}
          >
            <span className="hotspot-eye">
              {inspected ? <Check size={14} strokeWidth={2.8} /> : <Eye size={14} strokeWidth={2.5} />}
            </span>
            <span className="hotspot-label">{t(lang, hs.labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
