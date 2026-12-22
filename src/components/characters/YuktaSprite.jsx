import React from 'react';

/**
 * Yukta — Main Protagonist (Class 9 Indian schoolgirl)
 * Expressive articulated SVG illustration with two outfits (`home` and `school`),
 * 7 emotional expressions, smooth breathing, blinking, hair sway, and lip-sync.
 */
export default function YuktaSprite({
  outfit = 'school',
  expression = 'neutral',
  speaking = false,
  className = '',
}) {
  const uid = React.useId();
  const isSchool = outfit === 'school';

  // Outfit palette harmonized with the painted watercolor environments
  const topMain = isSchool ? '#8fc0db' : '#e89378';
  const topShade = isSchool ? '#689ab8' : '#c96f55';
  const bottomMain = isSchool ? '#2f3d5e' : '#f2dfc4';
  const dupattaMain = isSchool ? '#3b4d75' : '#65a2a3';
  const ribbonColor = '#de6d54';

  const getMouth = () => {
    if (speaking) {
      return (
        <g key="yukta-speaking">
          <ellipse
            cx="100"
            cy="113"
            rx="4.8"
            ry="3.3"
            fill="#8c3b36"
            className="char-speaking-mouth"
          />
        </g>
      );
    }
    switch (expression) {
      case 'smiling':
      case 'relieved':
        return <path key={`mouth-${expression}`} d="M 92 111 Q 100 119 108 111" fill="none" stroke="#7d3b32" strokeWidth="2.6" strokeLinecap="round" />;
      case 'warm':
        return <path key={`mouth-${expression}`} d="M 94 112 Q 100 117 106 112" fill="none" stroke="#7d3b32" strokeWidth="2.4" strokeLinecap="round" />;
      case 'worried':
        return <path key={`mouth-${expression}`} d="M 94 115 Q 100 110 106 115" fill="none" stroke="#7d3b32" strokeWidth="2.4" strokeLinecap="round" />;
      case 'surprised':
        return <ellipse key={`mouth-${expression}`} cx="100" cy="113" rx="3.8" ry="4.5" fill="#8c3b36" />;
      case 'determined':
        return <path key={`mouth-${expression}`} d="M 93 113 L 107 112" fill="none" stroke="#7d3b32" strokeWidth="2.5" strokeLinecap="round" />;
      default:
        return <path key="mouth-default" d="M 95 113 Q 100 115.5 105 113" fill="none" stroke="#7d3b32" strokeWidth="2.2" strokeLinecap="round" />;
    }
  };

  const getBrows = () => {
    if (expression === 'worried') {
      return (
        <>
          <path d="M 80 86 Q 87 82 93 85" fill="none" stroke="#2d2020" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M 107 85 Q 113 82 120 86" fill="none" stroke="#2d2020" strokeWidth="2.3" strokeLinecap="round" />
        </>
      );
    }
    if (expression === 'determined') {
      return (
        <>
          <path d="M 80 84 Q 87 85 93 88" fill="none" stroke="#2d2020" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 107 88 Q 113 85 120 84" fill="none" stroke="#2d2020" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    }
    if (expression === 'surprised') {
      return (
        <>
          <path d="M 80 80 Q 87 76 93 80" fill="none" stroke="#2d2020" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 107 80 Q 113 76 120 80" fill="none" stroke="#2d2020" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d="M 81 85 Q 87 82 93 84" fill="none" stroke="#2d2020" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M 107 84 Q 113 82 119 85" fill="none" stroke="#2d2020" strokeWidth="2.1" strokeLinecap="round" />
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 200 420"
      className={className}
      role="img"
      aria-label={`Yukta looking ${expression}`}
    >
      <defs>
        <linearGradient id={uid+"yuktaSkin"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5b38c" />
          <stop offset="100%" stopColor="#d49a71" />
        </linearGradient>
        <linearGradient id={uid+"yuktaHair"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#352527" />
          <stop offset="100%" stopColor="#201518" />
        </linearGradient>
      </defs>

      <g className="char-breathe">
        {/* Back swaying braid & coral ribbon */}
        <g className="char-hair-sway">
          <path
            d="M 82 108 Q 66 154 70 202 Q 66 232 76 254 Q 84 260 88 248 Q 84 218 88 184 Q 90 144 96 112 Z"
            fill={"url(#"+uid+"yuktaHair)"}
          />
          <path d="M 70 226 Q 78 234 86 226" fill="none" stroke={ribbonColor} strokeWidth="5" strokeLinecap="round" />
          <path d="M 76 230 L 66 246 M 80 230 L 89 246" stroke={ribbonColor} strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Legs & shoes */}
        <rect className="strideA" x="78" y="328" width="16" height="62" rx="7" fill={"url(#"+uid+"yuktaSkin)"} />
        <rect className="strideB" x="106" y="328" width="16" height="62" rx="7" fill={"url(#"+uid+"yuktaSkin)"} />
        <path className="strideA" d="M 72 384 Q 84 378 96 385 L 98 398 Q 84 402 70 398 Z" fill="#2b2630" />
        <path className="strideB" d="M 104 385 Q 116 378 128 384 L 130 398 Q 116 402 102 398 Z" fill="#2b2630" />

        {/* School satchel strap & peeking bag */}
        {isSchool && (
          <g>
            <rect x="52" y="182" width="28" height="74" rx="8" fill="#466e8f" stroke="#2c475f" strokeWidth="2.5" />
          </g>
        )}

        {/* Skirt / Salwar */}
        <path
          d="M 68 258 L 132 258 L 146 340 Q 100 350 54 340 Z"
          fill={bottomMain}
          stroke="#1f273c"
          strokeWidth="2.5"
        />
        <line x1="86" y1="264" x2="78" y2="342" stroke="#1f273c" strokeWidth="2" opacity="0.32" />
        <line x1="114" y1="264" x2="122" y2="342" stroke="#1f273c" strokeWidth="2" opacity="0.32" />

        {/* Back Arm */}
        <path d="M 68 158 Q 52 204 58 244" fill="none" stroke={topShade} strokeWidth="20" strokeLinecap="round" />
        <circle cx="59" cy="248" r="9.5" fill={"url(#"+uid+"yuktaSkin)"} />

        {/* Kurta / Uniform Shirt */}
        <path
          d="M 68 148 Q 100 138 132 148 L 138 264 Q 100 272 62 264 Z"
          fill={topMain}
          stroke="#3b5669"
          strokeWidth="2.5"
        />
        {/* Collar / Neckline detail */}
        <path d="M 85 144 L 100 164 L 115 144" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.72" />
        {isSchool ? (
          <path d="M 96 164 L 100 202 L 104 164 Z" fill={dupattaMain} opacity="0.88" />
        ) : (
          <path d="M 64 162 Q 100 198 136 166" fill="none" stroke={dupattaMain} strokeWidth="14" strokeLinecap="round" opacity="0.85" />
        )}

        {/* Front Arm (slight warm gesture) */}
        <path d="M 132 158 Q 146 202 136 238" fill="none" stroke={topMain} strokeWidth="20" strokeLinecap="round" />
        <path d="M 132 158 Q 146 202 136 238" fill="none" stroke="#3b5669" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
        <circle cx="135" cy="244" r="9.5" fill={"url(#"+uid+"yuktaSkin)"} />

        {/* Neck */}
        <rect x="91" y="122" width="18" height="28" rx="6" fill={"url(#"+uid+"yuktaSkin)"} />

        {/* Head */}
        <ellipse cx="100" cy="92" rx="34" ry="38" fill={"url(#"+uid+"yuktaSkin)"} stroke="#8c5a40" strokeWidth="2" />

        {/* Hair crown & gentle side bangs */}
        <path
          d="M 64 88 Q 62 46 100 44 Q 138 46 136 88 Q 128 66 104 68 Q 80 66 64 88 Z"
          fill={"url(#"+uid+"yuktaHair)"}
        />
        <path d="M 66 86 Q 70 112 76 116" fill="none" stroke={"url(#"+uid+"yuktaHair)"} strokeWidth="8" strokeLinecap="round" />
        <path d="M 134 86 Q 130 112 124 116" fill="none" stroke={"url(#"+uid+"yuktaHair)"} strokeWidth="8" strokeLinecap="round" />
        {/* Tiny coral hair clip */}
        <rect x="116" y="60" width="14" height="5" rx="2.5" fill={ribbonColor} transform="rotate(18 123 62)" />

        {/* Soft cheeks & tiny bindi */}
        <ellipse cx="81" cy="103" rx="6.5" ry="3.5" fill="#d97566" opacity="0.32" />
        <ellipse cx="119" cy="103" rx="6.5" ry="3.5" fill="#d97566" opacity="0.32" />
        <circle cx="100" cy="80" r="1.9" fill="#b83e32" />

        {/* Eyes with subtle blink */}
        <g className="char-eye-lid">
          <ellipse cx="87" cy="94" rx="4.6" ry="5.4" fill="#2a1e21" />
          <circle cx="88.5" cy="92" r="1.7" fill="#fffaf2" />
          <ellipse cx="113" cy="94" rx="4.6" ry="5.4" fill="#2a1e21" />
          <circle cx="114.5" cy="92" r="1.7" fill="#fffaf2" />
        </g>

        {getBrows()}
        <path d="M 100 98 L 98 104 L 102 104" fill="none" stroke="#b07654" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {getMouth()}

        {/* School satchel cross strap */}
        {isSchool && (
          <path d="M 74 148 L 122 252" fill="none" stroke="#355570" strokeWidth="7" strokeLinecap="round" opacity="0.92" />
        )}
      </g>
    </svg>
  );
}
