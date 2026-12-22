import React from 'react';

/**
 * Hand-crafted painterly SVG backdrop for Yukta's sunlit morning bedroom.
 * Matches the warm peach, coral, cream, and pastel teal palette of the
 * painted scene illustrations, complete with subtle curtain sway & dust light.
 */
export default function BedroomBackdrop() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="scene-bg-image"
      aria-label="Yukta's sunlit morning bedroom"
      style={{ animation: 'none' }}
    >
      <defs>
        <linearGradient id="bedWallGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f9dec6" />
          <stop offset="48%" stopColor="#f1cbb2" />
          <stop offset="100%" stopColor="#d8b4a0" />
        </linearGradient>
        <linearGradient id="bedWallLower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ec2be" />
          <stop offset="100%" stopColor="#779f9c" />
        </linearGradient>
        <linearGradient id="bedFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c59777" />
          <stop offset="55%" stopColor="#b08062" />
          <stop offset="100%" stopColor="#8d6248" />
        </linearGradient>
        <linearGradient id="bedSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ec9cf" />
          <stop offset="55%" stopColor="#cbe6dc" />
          <stop offset="100%" stopColor="#ffe4b5" />
        </linearGradient>
        <linearGradient id="sunBeamBed" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#fff3c9" stopOpacity="0.46" />
          <stop offset="60%" stopColor="#ffe1a8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffe1a8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="almirahGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#83aeb0" />
          <stop offset="100%" stopColor="#588084" />
        </linearGradient>
        <linearGradient id="quiltGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e58d74" />
          <stop offset="55%" stopColor="#cf6f57" />
          <stop offset="100%" stopColor="#b45642" />
        </linearGradient>
        <filter id="paperSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#fff4e0" surfaceScale="1.2" result="light">
            <feDistantLight azimuth="45" elevation="55" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="light" mode="multiply" />
        </filter>
      </defs>

      {/* Ceiling & Back Wall */}
      <rect x="0" y="0" width="1600" height="585" fill="url(#bedWallGrad)" />
      <polygon points="0,0 1600,0 1600,56 0,92" fill="#faeedc" />
      <rect x="0" y="425" width="1600" height="160" fill="url(#bedWallLower)" opacity="0.6" />
      <line x1="0" y1="425" x2="1600" y2="425" stroke="#5d7e7c" strokeWidth="4" opacity="0.55" />

      {/* Warm floor & subtle plank perspective lines */}
      <rect x="0" y="585" width="1600" height="315" fill="url(#bedFloorGrad)" />
      {[625, 680, 745, 825].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#7c523b" strokeWidth="2" opacity="0.22" />
      ))}

      {/* Woven cotton dhurrie rug */}
      <polygon points="280,690 1240,690 1370,848 160,848" fill="#f3dfc0" stroke="#7d533c" strokeWidth="3" opacity="0.92" />
      <polygon points="315,708 1205,708 1315,826 205,826" fill="none" stroke="#c96b52" strokeWidth="8" opacity="0.78" />
      <polygon points="348,726 1172,726 1265,808 255,808" fill="none" stroke="#5e9694" strokeWidth="5" opacity="0.78" />
      {[420, 560, 700, 840, 980, 1120].map((x) => (
        <path key={x} d={`M ${x} 768 L ${x + 36} 748 L ${x + 72} 768 L ${x + 36} 788 Z`} fill="#e29a62" opacity="0.48" />
      ))}

      {/* Left Grilled Sunlit Window */}
      <g transform="translate(175, 130)">
        <rect x="-14" y="-14" width="298" height="316" rx="10" fill="#704a38" />
        <rect x="0" y="0" width="270" height="288" rx="4" fill="url(#bedSkyGrad)" />
        {/* Soft clouds & distant neem foliage */}
        <ellipse cx="95" cy="82" rx="52" ry="20" fill="#fffaf0" opacity="0.75" />
        <ellipse cx="195" cy="112" rx="40" ry="15" fill="#fffaf0" opacity="0.62" />
        <circle cx="52" cy="240" r="68" fill="#6f9c6d" />
        <circle cx="122" cy="252" r="58" fill="#81ac75" />
        <circle cx="220" cy="238" r="72" fill="#649163" />
        <circle cx="178" cy="268" r="46" fill="#90ba7e" />
        {/* Iron grill bars */}
        {[54, 108, 162, 216].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="288" stroke="#453632" strokeWidth="4.5" opacity="0.82" />
        ))}
        {[96, 192].map((y) => (
          <line key={y} x1="0" y1={y} x2="270" y2={y} stroke="#453632" strokeWidth="4" opacity="0.78" />
        ))}
        {/* Curtains gently billowing */}
        <path d="M -22 -14 L 54 -14 Q 68 110 38 308 L -32 308 Q -4 140 -22 -14 Z" fill="#fff4e3" stroke="#d5bda0" strokeWidth="2.5" opacity="0.92" />
        <path d="M 292 -14 L 220 -14 Q 202 105 246 308 L 308 308 Q 272 135 292 -14 Z" fill="#fff4e3" stroke="#d5bda0" strokeWidth="2.5" opacity="0.92" />
        {/* Curtain rod */}
        <rect x="-46" y="-22" width="362" height="10" rx="5" fill="#5e3e2f" />
        {/* Window sill & small plant */}
        <rect x="-24" y="286" width="318" height="22" rx="4" fill="#8e6049" />
        <polygon points="188,286 218,286 212,248 194,248" fill="#c96b4d" />
        <path d="M 203 248 Q 186 225 190 210 M 203 248 Q 206 216 214 205 M 203 248 Q 222 230 226 218" stroke="#4f7e58" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>

      {/* Wooden Bed on left-mid wall */}
      <g transform="translate(80, 446)">
        <rect x="0" y="0" width="28" height="186" rx="6" fill="#6b4431" />
        <rect x="26" y="24" width="368" height="118" rx="8" fill="#7d513b" />
        <rect x="22" y="96" width="398" height="68" rx="10" fill="#f7ebd8" stroke="#9e7459" strokeWidth="2.5" />
        {/* Hand-blocked coral quilt */}
        <path d="M 102 90 L 420 90 Q 438 90 438 112 L 438 176 L 102 176 Q 94 128 102 90 Z" fill="url(#quiltGrad)" stroke="#8c3f2e" strokeWidth="2.5" />
        <path d="M 130 120 Q 170 105 210 120 T 290 120 T 370 120" fill="none" stroke="#f6d19a" strokeWidth="3" opacity="0.6" />
        <path d="M 130 148 Q 170 133 210 148 T 290 148 T 370 148" fill="none" stroke="#9ec9c5" strokeWidth="3" opacity="0.6" />
        {/* Pillow */}
        <ellipse cx="78" cy="92" rx="52" ry="26" fill="#fff7ea" stroke="#c3a487" strokeWidth="2.5" />
        {/* Bed legs */}
        <rect x="24" y="160" width="22" height="58" fill="#5d3a2a" />
        <rect x="394" y="160" width="22" height="58" fill="#5d3a2a" />
      </g>

      {/* Wall Shelf + Folded cotton & framed photo */}
      <g transform="translate(595, 195)">
        <rect x="0" y="76" width="250" height="14" rx="4" fill="#7d513b" />
        <path d="M 32 90 L 32 108 M 218 90 L 218 108" stroke="#5d3a2a" strokeWidth="6" />
        {/* Folded cotton stack */}
        <rect x="26" y="48" width="76" height="28" rx="6" fill="#fff8ec" stroke="#c5ab8e" strokeWidth="2" />
        <rect x="32" y="28" width="66" height="22" rx="6" fill="#f3dfc9" stroke="#c5ab8e" strokeWidth="2" />
        {/* Small terracotta pot */}
        <polygon points="154,76 196,76 188,38 162,38" fill="#c7694b" />
        <path d="M 175 38 Q 152 14 146 2 M 175 38 Q 178 4 190 -4 M 175 38 Q 204 20 212 10" stroke="#4f825b" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>

      {/* Round Wall Mirror */}
      <g transform="translate(950, 225)">
        <circle cx="0" cy="0" r="68" fill="#8e5e44" />
        <circle cx="0" cy="0" r="56" fill="#d8e7e6" stroke="#c39864" strokeWidth="3" />
        <path d="M -32 -28 L -10 -44 L 18 -44 L -24 2 Z" fill="#fffaf2" opacity="0.52" />
        <path d="M -4 34 L 38 -20" stroke="#fffaf2" strokeWidth="8" opacity="0.28" strokeLinecap="round" />
      </g>

      {/* Study Desk & Books */}
      <g transform="translate(570, 448)">
        {/* Desk surface & legs */}
        <rect x="0" y="0" width="286" height="18" rx="4" fill="#8e5e41" />
        <rect x="14" y="18" width="16" height="162" fill="#6d4630" />
        <rect x="256" y="18" width="16" height="162" fill="#6d4630" />
        <rect x="176" y="18" width="84" height="58" fill="#7c5138" stroke="#5b3926" strokeWidth="2" />
        <circle cx="218" cy="48" r="4" fill="#e6be78" />
        {/* Books stack */}
        <rect x="28" y="-18" width="82" height="18" rx="3" fill="#4f838a" stroke="#315459" strokeWidth="1.5" />
        <rect x="34" y="-34" width="72" height="16" rx="3" fill="#df7f5f" stroke="#994d36" strokeWidth="1.5" />
        <rect x="44" y="-48" width="56" height="14" rx="3" fill="#ebba5e" stroke="#9c752b" strokeWidth="1.5" />
        {/* Open notebook */}
        <polygon points="124,-6 210,-6 226,0 116,0" fill="#fff8ea" stroke="#bda58b" strokeWidth="1.5" />
        {/* Brass pencil cup */}
        <rect x="234" y="-36" width="24" height="36" rx="3" fill="#d1a04d" />
        <line x1="242" y1="-36" x2="236" y2="-56" stroke="#c95b42" strokeWidth="4" strokeLinecap="round" />
        <line x1="250" y1="-36" x2="256" y2="-58" stroke="#3d7379" strokeWidth="4" strokeLinecap="round" />
        {/* School backpack leaning beside desk */}
        <g transform="translate(310, 48)">
          <path d="M 10 38 Q 10 8 44 8 Q 78 8 78 38 L 86 116 Q 86 126 74 126 L 14 126 Q 2 126 2 116 Z" fill="#4a7496" stroke="#2d4c66" strokeWidth="3" />
          <rect x="18" y="64" width="52" height="44" rx="10" fill="#5e8bb0" stroke="#2d4c66" strokeWidth="2" />
          <path d="M 32 8 Q 44 -14 56 8" fill="none" stroke="#2d4c66" strokeWidth="5" />
        </g>
      </g>

      {/* Vintage Steel Almirah with the ₹40 Tin Box on top! */}
      <g transform="translate(1070, 210)">
        <rect x="0" y="0" width="214" height="404" rx="6" fill="url(#almirahGrad)" stroke="#3c5e61" strokeWidth="3" />
        <line x1="107" y1="6" x2="107" y2="398" stroke="#3c5e61" strokeWidth="3" />
        <rect x="94" y="180" width="6" height="44" rx="3" fill="#e6be78" />
        <rect x="114" y="180" width="6" height="44" rx="3" fill="#e6be78" />
        <rect x="12" y="394" width="18" height="22" fill="#3c5e61" />
        <rect x="184" y="394" width="18" height="22" fill="#3c5e61" />
        {/* Small round tin money box on top */}
        <g transform="translate(106, -32)">
          <rect x="-32" y="8" width="64" height="24" rx="5" fill="#e39f42" stroke="#8f5d1a" strokeWidth="2.5" />
          <ellipse cx="0" cy="8" rx="32" ry="9" fill="#f5c66f" stroke="#8f5d1a" strokeWidth="2.5" />
          <ellipse cx="0" cy="8" rx="16" ry="4" fill="#d97252" opacity="0.65" />
        </g>
      </g>

      {/* Hanging School Uniform on Wooden Peg */}
      <g transform="translate(1365, 222)">
        <rect x="-36" y="-8" width="118" height="16" rx="4" fill="#7d513b" />
        <circle cx="22" cy="0" r="6" fill="#593625" />
        <path d="M 22 4 L -18 30 M 22 4 L 62 30" stroke="#7d513b" strokeWidth="4" />
        <path d="M -20 30 L 22 24 L 64 30 L 82 96 L 56 106 L 46 72 L 46 214 L -2 214 L -2 72 L -12 106 L -38 96 Z" fill="#9bc7df" stroke="#4f7b96" strokeWidth="2.5" />
        <path d="M 8 28 L 22 48 L 36 28" fill="none" stroke="#4f7b96" strokeWidth="2.5" />
        <line x1="22" y1="48" x2="22" y2="102" stroke="#4f7b96" strokeWidth="2" opacity="0.7" />
      </g>

      {/* Diagonal Morning Sunbeams streaming through the grilled window */}
      <polygon points="180,145 450,145 1020,760 440,760" fill="url(#sunBeamBed)" />
      <polygon points="210,165 360,165 760,720 420,720" fill="url(#sunBeamBed)" opacity="0.7" />
    </svg>
  );
}
