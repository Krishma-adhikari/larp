import React from 'react';

/**
 * Hand-crafted painterly SVG backdrop for the Indian school washroom corridor.
 * Respectful, grounded, atmospheric — showing the systemic barriers quietly:
 *   - worn wooden door with a visibly tilted, loose metal latch
 *   - dry chrome basin tap and empty soap dish
 *   - faded blue bucket catching slow drips from a wall tap
 *   - bare corner with no disposal bin
 * No grotesque imagery; cool slate-teal shadows softened by a slant of daylight.
 */
export default function WashroomBackdrop() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="scene-bg-image"
      aria-label="Quiet school washroom corridor showing a loose latch, empty soap dish, and no disposal bin"
      style={{ animation: 'none' }}
    >
      <defs>
        <linearGradient id="washWallUpper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cad5d2" />
          <stop offset="100%" stopColor="#9fb3b2" />
        </linearGradient>
        <linearGradient id="washWallTile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6f9498" />
          <stop offset="100%" stopColor="#4f7076" />
        </linearGradient>
        <linearGradient id="washFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#778488" />
          <stop offset="100%" stopColor="#525d62" />
        </linearGradient>
        <linearGradient id="washVentBeam" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#e8f5f5" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#d4eaea" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#d4eaea" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="washDoorWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6e8d91" />
          <stop offset="100%" stopColor="#49656b" />
        </linearGradient>
      </defs>

      {/* Ceiling & Concrete Walls */}
      <rect x="0" y="0" width="1600" height="440" fill="url(#washWallUpper)" />
      <polygon points="0,0 1600,0 1600,72 0,90" fill="#8b9c9e" />
      <rect x="0" y="440" width="1600" height="190" fill="url(#washWallTile)" />
      {/* Tile grid lines */}
      {[488, 536, 584].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#3c585e" strokeWidth="1.5" opacity="0.45" />
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <line key={i} x1={i * 94} y1="440" x2={i * 94} y2="630" stroke="#3c585e" strokeWidth="1.5" opacity="0.32" />
      ))}
      {/* Subtle plaster weathering patches */}
      <ellipse cx="740" cy="240" rx="88" ry="34" fill="#8fa3a2" opacity="0.32" />
      <ellipse cx="1180" cy="310" rx="64" ry="28" fill="#879c9b" opacity="0.28" />

      {/* Damp grey tiled floor */}
      <rect x="0" y="630" width="1600" height="270" fill="url(#washFloor)" />
      {[676, 732, 798, 868].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#384247" strokeWidth="2" opacity="0.4" />
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={80 + i * 145} y1="630" x2={-80 + i * 175} y2="900" stroke="#384247" strokeWidth="2" opacity="0.28" />
      ))}

      {/* High Louvered Ventilation Window */}
      <g transform="translate(650, 96)">
        <rect x="-12" y="-12" width="324" height="106" rx="6" fill="#4f6063" />
        <rect x="0" y="0" width="300" height="82" fill="#d9eef0" />
        {[18, 38, 58].map((y) => (
          <line key={y} x1="0" y1={y} x2="300" y2={y + 6} stroke="#5d7276" strokeWidth="7" opacity="0.85" />
        ))}
      </g>

      {/* Slanted Cool Daylight Shaft */}
      <polygon points="650,180 950,180 1240,780 610,780" fill="url(#washVentBeam)" />

      {/* Left Cubicle Frame & Weathered Wooden Door (slightly tilted) */}
      <g transform="translate(210, 178)">
        {/* Dark gap behind ajar door */}
        <rect x="0" y="0" width="286" height="462" fill="#2c3a40" />
        {/* Outer doorframe */}
        <rect x="-16" y="-16" width="318" height="478" fill="none" stroke="#4e6266" strokeWidth="20" />
        {/* Slightly askew wooden door */}
        <g transform="rotate(1.1, 143, 462)">
          <rect x="4" y="4" width="276" height="456" rx="2" fill="url(#washDoorWood)" stroke="#33484d" strokeWidth="3" />
          <rect x="28" y="34" width="228" height="168" rx="3" fill="none" stroke="#364c52" strokeWidth="3" opacity="0.6" />
          <rect x="28" y="226" width="228" height="196" rx="3" fill="none" stroke="#364c52" strokeWidth="3" opacity="0.6" />
          {/* Tilted Loose Metal Latch */}
          <g transform="translate(216, 244) rotate(16)">
            <rect x="-14" y="-8" width="66" height="14" rx="3" fill="#9b9890" stroke="#4e4b45" strokeWidth="2" />
            <circle cx="-4" cy="-1" r="3.5" fill="#5e554d" />
            <circle cx="38" cy="14" r="3" fill="#6b4432" opacity="0.65" />
          </g>
        </g>
      </g>

      {/* Ceramic Hand-Wash Basin, Dry Tap & Empty Soap Dish */}
      <g transform="translate(918, 412)">
        {/* Drain pipe */}
        <rect x="96" y="88" width="18" height="140" rx="4" fill="#6b777a" stroke="#3e494d" strokeWidth="2" />
        {/* Mirror above basin */}
        <rect x="26" y="-194" width="158" height="132" rx="8" fill="#829a9e" stroke="#4d5d61" strokeWidth="8" />
        <path d="M 50 -168 L 116 -184 L 78 -82 Z" fill="#e5f2f2" opacity="0.28" />
        {/* Basin bowl */}
        <path d="M 0 18 L 210 18 Q 204 94 105 94 Q 6 94 0 18 Z" fill="#e6ecea" stroke="#859494" strokeWidth="3" />
        <ellipse cx="105" cy="18" rx="105" ry="12" fill="#f3f7f6" stroke="#859494" strokeWidth="2.5" />
        {/* Dry chrome tap */}
        <path d="M 105 -32 L 105 -8 Q 105 6 122 6" fill="none" stroke="#a6b2b5" strokeWidth="11" strokeLinecap="round" />
        <circle cx="105" cy="-32" r="9" fill="#8d9b9e" />
        {/* Empty soap dish */}
        <ellipse cx="176" cy="40" rx="28" ry="10" fill="#d9e0df" stroke="#7c8c8c" strokeWidth="2" />
        <ellipse cx="176" cy="40" rx="18" ry="5" fill="#b7c2c1" />
      </g>

      {/* Low wall tap & Faded Blue Plastic Bucket with live dripping drop */}
      <g transform="translate(1090, 560)">
        <path d="M 0 0 L 28 0 Q 40 0 40 12" fill="none" stroke="#9ea8ab" strokeWidth="10" strokeLinecap="round" />
        {/* Falling water drop */}
        <circle
          cx="40"
          cy="18"
          r="5"
          fill="#bce4eb"
          style={{ animation: 'dripDrop 3.4s ease-in infinite' }}
        />
        {/* Blue bucket on floor */}
        <polygon points="-2,118 102,118 88,214 12,214" fill="#5e90b3" stroke="#365c78" strokeWidth="3" />
        <ellipse cx="50" cy="118" rx="52" ry="12" fill="#4f7c9e" stroke="#365c78" strokeWidth="3" />
        <ellipse cx="50" cy="138" rx="44" ry="8" fill="#88bdd4" opacity="0.72" />
        <path d="M -2 122 Q 50 74 102 122" fill="none" stroke="#d9e2e6" strokeWidth="3.5" />
      </g>

      {/* Bare right corner emphasizing NO covered disposal bin */}
      <g transform="translate(1310, 622)">
        <ellipse cx="0" cy="70" rx="74" ry="20" fill="#485359" opacity="0.45" />
      </g>

      {/* Soft warm bounce light peeking from right exit doorway */}
      <polygon points="1540,120 1600,120 1600,720 1480,720" fill="#f7dec0" opacity="0.22" />
    </svg>
  );
}
