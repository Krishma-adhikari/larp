import React from 'react';

/**
 * Distinct, warm side characters across Yukta's world:
 *   - Ananya (best friend, ponytail & cheerful ochre ribbon)
 *   - Shalini Ma'am (supportive science teacher in sage-green saree)
 *   - Dadi (warm grandmother in cream cotton saree & silver bun)
 *   - Riya (younger neighbor girl with two pigtails)
 *   - Shopkeeper (polite neighborhood kirana shopkeeper)
 */
export default function SideCharacterSprite({ id = 'ananya', expression = 'warm', speaking = false, className = '' }) {
  const palettes = {
    ananya: { skin: '#e0ab82', hair: '#2e2022', top: '#8fc0db', bottom: '#2f3d5e', accent: '#ebaa42', elder: false, saree: false, male: false },
    shalini: { skin: '#d89f76', hair: '#2b1f21', top: '#6d987e', bottom: '#4d735d', accent: '#e7b863', elder: false, saree: true, male: false },
    dadi: { skin: '#cf9b76', hair: '#d8d5d2', top: '#f5ebd8', bottom: '#e5d4b6', accent: '#c96b52', elder: true, saree: true, male: false },
    riya: { skin: '#e4b28d', hair: '#2b1e21', top: '#f0b892', bottom: '#7b74b0', accent: '#de6d54', elder: false, saree: false, male: false },
    shopkeeper: { skin: '#cf946d', hair: '#3b3230', top: '#d8e3e6', bottom: '#687982', accent: '#8c6244', elder: false, saree: false, male: true },
  };
  const p = palettes[id] || palettes.ananya;

  return (
    <svg viewBox="0 0 200 420" className={className} role="img" aria-label={id}>
      <g className="char-breathe">
        {/* Hair behind head */}
        {id === 'ananya' && (
          <g className="char-hair-sway">
            <path d="M 118 88 Q 148 96 146 154 Q 134 156 128 120 Z" fill={p.hair} />
            <circle cx="122" cy="84" r="6" fill={p.accent} />
          </g>
        )}
        {id === 'riya' && (
          <>
            <circle cx="66" cy="96" r="14" fill={p.hair} />
            <circle cx="134" cy="96" r="14" fill={p.hair} />
            <circle cx="72" cy="86" r="4.5" fill={p.accent} />
            <circle cx="128" cy="86" r="4.5" fill={p.accent} />
          </>
        )}
        {(id === 'shalini' || id === 'dadi') && <circle cx="100" cy="70" r="22" fill={p.hair} />}

        {/* Legs / Saree hem */}
        {p.saree ? (
          <path d="M 62 248 L 138 248 L 154 394 Q 100 404 46 394 Z" fill={p.top} stroke="#3f3330" strokeWidth="2.5" />
        ) : (
          <>
            <rect x="78" y="328" width="16" height="62" rx="7" fill={p.male ? p.bottom : p.skin} />
            <rect x="106" y="328" width="16" height="62" rx="7" fill={p.male ? p.bottom : p.skin} />
            <path d="M 72 384 Q 84 378 96 385 L 98 398 Q 84 402 70 398 Z" fill="#2b2630" />
            <path d="M 104 385 Q 116 378 128 384 L 130 398 Q 116 402 102 398 Z" fill="#2b2630" />
            <path d="M 68 258 L 132 258 L 146 340 Q 100 350 54 340 Z" fill={p.bottom} stroke="#202536" strokeWidth="2.4" />
          </>
        )}

        {/* Arms */}
        <path d="M 68 158 Q 52 204 60 244" fill="none" stroke={p.top} strokeWidth="20" strokeLinecap="round" />
        <circle cx="60" cy="248" r="9.5" fill={p.skin} />
        <path d="M 132 158 Q 148 202 136 240" fill="none" stroke={p.top} strokeWidth="20" strokeLinecap="round" />
        <circle cx="136" cy="244" r="9.5" fill={p.skin} />

        {/* Torso */}
        <path d="M 68 148 Q 100 138 132 148 L 138 264 Q 100 272 62 264 Z" fill={p.top} stroke="#36424a" strokeWidth="2.4" />
        {p.saree && (
          <path d="M 66 154 L 136 250 L 122 272 L 58 176 Z" fill={p.bottom} stroke={p.accent} strokeWidth="4" />
        )}
        {p.male && (
          <path d="M 96 150 L 104 150 L 104 232 L 96 232 Z" fill="#b8cbd1" />
        )}

        {/* Neck & Head */}
        <rect x="91" y="122" width="18" height="28" rx="6" fill={p.skin} />
        <ellipse cx="100" cy="92" rx="34" ry="37" fill={p.skin} stroke="#7d523c" strokeWidth="2" />
        <path d="M 64 88 Q 62 46 100 44 Q 138 46 136 88 Q 124 66 100 66 Q 78 66 64 88 Z" fill={p.hair} />

        {/* Specs for Dadi & Shalini */}
        {p.elder && (
          <>
            <circle cx="86" cy="94" r="10" fill="none" stroke="#85786c" strokeWidth="2.2" />
            <circle cx="114" cy="94" r="10" fill="none" stroke="#85786c" strokeWidth="2.2" />
            <line x1="96" y1="93" x2="104" y2="93" stroke="#85786c" strokeWidth="2" />
          </>
        )}

        {/* Soft mustache for shopkeeper */}
        {p.male && (
          <path d="M 88 106 Q 100 100 112 106" fill="none" stroke="#3b3230" strokeWidth="4" strokeLinecap="round" />
        )}

        {/* Eyes */}
        <g className="char-eye-lid">
          <ellipse cx="87" cy="94" rx="4.2" ry="4.8" fill="#2a1e21" />
          <circle cx="88.5" cy="92" r="1.5" fill="#fffaf2" />
          <ellipse cx="113" cy="94" rx="4.2" ry="4.8" fill="#2a1e21" />
          <circle cx="114.5" cy="92" r="1.5" fill="#fffaf2" />
        </g>

        {/* Bindi for women */}
        {!p.male && id !== 'riya' && <circle cx="100" cy="79" r="2.2" fill="#b83e32" />}

        {/* Mouth */}
        {speaking ? (
          <g key="side-speaking">
            <ellipse cx="100" cy="113" rx="4.7" ry="3.2" fill="#8c3b36" className="char-speaking-mouth" />
          </g>
        ) : expression === 'worried' ? (
          <path key="side-worried" d="M 94 115 Q 100 111 106 115" fill="none" stroke="#7d3b32" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path key="side-idle" d="M 92 111 Q 100 118 108 111" fill="none" stroke="#7d3b32" strokeWidth="2.4" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}
