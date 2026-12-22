import React from 'react';

/**
 * Meera Didi — Distinct Older-Sister Tutor Companion
 * Teal handloom kurti, saffron dupatta, brass round glasses, messy low bun
 * with a wooden pin & tiny jasmine blossom. Warm, intelligent, confident.
 */
export default function MeeraDidiSprite({ portraitOnly = false, speaking = false, className = '' }) {
  return (
    <svg
      viewBox={portraitOnly ? '38 26 124 128' : '0 0 200 280'}
      className={className}
      role="img"
      aria-label="Meera Didi, your warm older-sister companion"
    >
      <defs>
        <linearGradient id="meeraSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfaa82" />
          <stop offset="100%" stopColor="#cc9168" />
        </linearGradient>
        <linearGradient id="meeraHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e2022" />
          <stop offset="100%" stopColor="#1b1214" />
        </linearGradient>
      </defs>

      <g className={portraitOnly ? '' : 'char-breathe'}>
        {/* Low bun + wooden hairpin + tiny jasmine flower */}
        <circle cx="134" cy="96" r="19" fill="url(#meeraHair)" />
        <line x1="118" y1="78" x2="152" y2="112" stroke="#c88d4b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="128" cy="84" r="5" fill="#fffaf2" />
        <circle cx="136" cy="86" r="4" fill="#fff4d6" />

        {/* Shoulders, Teal Handloom Kurti & Warm Saffron Dupatta */}
        <path
          d="M 48 268 Q 52 160 100 146 Q 148 160 152 268 Z"
          fill="#2f7075"
          stroke="#1f4c50"
          strokeWidth="2.5"
        />
        <path
          d="M 60 162 Q 96 206 144 166 L 154 228 Q 92 248 54 198 Z"
          fill="#eba947"
          stroke="#b87d28"
          strokeWidth="2"
          opacity="0.94"
        />
        {/* Neck */}
        <rect x="90" y="122" width="20" height="30" rx="7" fill="url(#meeraSkin)" />

        {/* Head */}
        <ellipse cx="100" cy="90" rx="34" ry="38" fill="url(#meeraSkin)" stroke="#85563e" strokeWidth="2" />

        {/* Soft wavy hair frame */}
        <path
          d="M 64 88 Q 62 42 102 42 Q 140 44 136 90 Q 124 62 100 64 Q 76 64 64 88 Z"
          fill="url(#meeraHair)"
        />
        {/* Small gold hoop earrings */}
        <circle cx="67" cy="100" r="6" fill="none" stroke="#e8b85a" strokeWidth="2.2" />
        <circle cx="133" cy="100" r="6" fill="none" stroke="#e8b85a" strokeWidth="2.2" />

        {/* Warm bindi */}
        <circle cx="100" cy="77" r="2.2" fill="#c94f3e" />

        {/* Eyes & round brass-rimmed glasses */}
        <g className="char-eye-lid">
          <ellipse cx="86" cy="91" rx="4.2" ry="4.6" fill="#261b1e" />
          <circle cx="87.5" cy="89.5" r="1.5" fill="#fffaf2" />
          <ellipse cx="114" cy="91" rx="4.2" ry="4.6" fill="#261b1e" />
          <circle cx="115.5" cy="89.5" r="1.5" fill="#fffaf2" />
        </g>
        <circle cx="86" cy="91" r="11" fill="rgba(255,250,240,0.12)" stroke="#c79547" strokeWidth="2.3" />
        <circle cx="114" cy="91" r="11" fill="rgba(255,250,240,0.12)" stroke="#c79547" strokeWidth="2.3" />
        <line x1="97" y1="90" x2="103" y2="90" stroke="#c79547" strokeWidth="2.3" />

        {/* Soft confident brows */}
        <path d="M 78 79 Q 86 76 94 79" fill="none" stroke="#2c1d1e" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M 106 79 Q 114 76 122 79" fill="none" stroke="#2c1d1e" strokeWidth="2.1" strokeLinecap="round" />

        {/* Warm smile / speaking mouth */}
        {speaking ? (
          <g key="meera-speaking">
            <ellipse cx="100" cy="112" rx="5.1" ry="3.4" fill="#8c3b36" className="char-speaking-mouth" />
          </g>
        ) : (
          <path key="meera-idle" d="M 90 110 Q 100 118 110 110" fill="none" stroke="#7d3b32" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}
