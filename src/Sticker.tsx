// Sticker de cara "se me hace agua la boca": se lame los labios (dibujo propio, animado con CSS).
export function Sticker({ className }: { className?: string }) {
  return (
    <svg className={"sticker " + (className ?? "")} viewBox="0 0 130 130" role="img" aria-label="Cara con ganas de comer">
      <defs>
        <radialGradient id="face" cx="40%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#ffe36a" />
          <stop offset="100%" stopColor="#ffb81c" />
        </radialGradient>
      </defs>
      {/* borde blanco de sticker */}
      <circle cx="65" cy="66" r="60" fill="#fff" />
      <circle cx="65" cy="66" r="52" fill="url(#face)" stroke="#1b1512" strokeWidth="3.5" />
      {/* cejas */}
      <path d="M32 40 Q44 31 55 39" fill="none" stroke="#1b1512" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M75 36 Q88 26 100 35" fill="none" stroke="#1b1512" strokeWidth="3.5" strokeLinecap="round" />
      {/* ojos mirando para arriba a la derecha */}
      <g className="sticker-eyes">
        <ellipse cx="46" cy="55" rx="10" ry="12" fill="#fff" stroke="#1b1512" strokeWidth="3" />
        <ellipse cx="86" cy="53" rx="10" ry="12" fill="#fff" stroke="#1b1512" strokeWidth="3" />
        <circle cx="50" cy="52" r="5" fill="#1b1512" />
        <circle cx="90" cy="50" r="5" fill="#1b1512" />
        <circle cx="52" cy="50" r="1.6" fill="#fff" />
        <circle cx="92" cy="48" r="1.6" fill="#fff" />
      </g>
      {/* cachetes */}
      <circle cx="30" cy="78" r="7" fill="#ff8a5c" opacity="0.55" />
      <circle cx="104" cy="76" r="7" fill="#ff8a5c" opacity="0.55" />
      {/* boca abierta */}
      <path d="M34 80 Q66 114 98 80 Q66 88 34 80 Z" fill="#7a1f1f" stroke="#1b1512" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M40 82 Q66 91 92 82 Q66 87 40 82 Z" fill="#fff" />
      {/* lengua lamiendo el costado */}
      <g className="sticker-tongue">
        <path d="M90 86 Q112 78 115 94 Q116 108 100 104 Q88 100 90 86 Z" fill="#ff5f87" stroke="#1b1512" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M96 92 Q104 94 106 100" fill="none" stroke="#c63a62" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* brillitos de antojo */}
      <g className="sticker-spark" stroke="#ffc531" strokeWidth="3.5" strokeLinecap="round">
        <path d="M121 12 V24 M115 18 H127" />
        <path d="M8 104 V114 M3 109 H13" />
      </g>
    </svg>
  );
}
