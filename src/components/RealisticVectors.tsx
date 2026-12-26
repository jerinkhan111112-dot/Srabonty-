import React from 'react';

interface VectorProps {
  className?: string;
  size?: number;
  idSuffix?: string | number;
}

/** Multi-layered shaded crimson velvet rose with sepals and specular petal highlights. */
export const RealisticRose: React.FC<VectorProps> = ({ className = '', size = 56, idSuffix = '0' }) => {
  const g = `rose-${idSuffix}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${g}-outer`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="48%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#4c0519" />
        </radialGradient>
        <radialGradient id={`${g}-mid`} cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="45%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
        <radialGradient id={`${g}-core`} cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="32%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </radialGradient>
        <linearGradient id={`${g}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4d7c0f" />
          <stop offset="55%" stopColor="#166534" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
      </defs>

      {/* Deep botanical leaves behind rose head */}
      <path
        d="M24 68 C8 68, 6 88, 22 92 C32 86, 36 74, 34 65 Z"
        fill={`url(#${g}-leaf)`}
        opacity="0.95"
      />
      <path d="M22 89 Q26 76 33 67" stroke="#86efac" strokeWidth="0.9" opacity="0.45" />
      <path
        d="M76 66 C92 64, 96 84, 80 90 C69 86, 65 74, 67 64 Z"
        fill={`url(#${g}-leaf)`}
        opacity="0.95"
      />
      <path d="M79 87 Q75 76 68 66" stroke="#86efac" strokeWidth="0.9" opacity="0.45" />

      {/* Outer velvet petals */}
      <path
        d="M50 10 C72 8, 86 24, 82 46 C78 68, 60 80, 48 80 C28 80, 14 64, 16 42 C18 22, 32 12, 50 10 Z"
        fill={`url(#${g}-outer)`}
      />
      <path
        d="M16 46 C10 26, 28 12, 46 20 C58 26, 54 58, 36 68 C22 68, 16 58, 16 46 Z"
        fill={`url(#${g}-outer)`}
        opacity="0.92"
      />
      <path
        d="M84 44 C90 26, 74 12, 56 18 C42 24, 48 56, 66 68 C80 66, 84 56, 84 44 Z"
        fill={`url(#${g}-outer)`}
        opacity="0.9"
      />
      <path
        d="M24 62 C30 82, 70 84, 78 62 C68 54, 58 58, 50 64 C42 58, 32 54, 24 62 Z"
        fill={`url(#${g}-outer)`}
      />

      {/* Mid swirling petals with velvety edges */}
      <path
        d="M50 18 C68 18, 76 34, 70 50 C64 66, 40 68, 30 52 C22 38, 32 18, 50 18 Z"
        fill={`url(#${g}-mid)`}
      />
      <path
        d="M32 32 C38 18, 60 18, 68 32 C74 44, 64 58, 50 56 C36 56, 26 44, 32 32 Z"
        fill={`url(#${g}-mid)`}
        stroke="#fecdd3"
        strokeWidth="0.7"
        strokeOpacity="0.45"
      />

      {/* Inner tight spiral bud */}
      <path
        d="M50 26 C60 25, 65 34, 60 44 C56 52, 42 53, 38 44 C34 35, 40 26, 50 26 Z"
        fill={`url(#${g}-core)`}
      />
      <path
        d="M44 36 C46 28, 56 29, 57 37 C58 43, 50 47, 45 43 C42 40, 46 34, 51 35 C54 36, 54 40, 50 41"
        stroke="#ffe4e6"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Dewdrop specular highlight */}
      <ellipse cx="38" cy="28" rx="3" ry="1.6" transform="rotate(-28 38 28)" fill="#fff" opacity="0.42" />
    </svg>
  );
};

/** Delicate shaded blush-pink blossom flower with layered translucent petals & golden stamens. */
export const RealisticFlower: React.FC<VectorProps> = ({ className = '', size = 50, idSuffix = '0' }) => {
  const g = `flw-${idSuffix}`;
  const petals = [0, 72, 144, 216, 288];
  const stamens = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${g}-petal`} cx="50%" cy="78%" r="75%">
          <stop offset="0%" stopColor="#be185d" />
          <stop offset="28%" stopColor="#f472b6" />
          <stop offset="68%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#fff1f2" />
        </radialGradient>
        <radialGradient id={`${g}-center`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="65%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#9d174d" />
        </radialGradient>
      </defs>

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path
            d="M50 50 C34 40, 28 18, 42 10 C47 8, 50 16, 50 16 C50 16, 53 8, 58 10 C72 18, 66 40, 50 50 Z"
            fill={`url(#${g}-petal)`}
            stroke="#fdf2f8"
            strokeWidth="0.6"
            strokeOpacity="0.65"
          />
          <path d="M50 47 Q46 31 44 19" stroke="#be185d" strokeWidth="0.55" opacity="0.22" />
          <path d="M50 47 Q54 31 56 19" stroke="#be185d" strokeWidth="0.55" opacity="0.22" />
        </g>
      ))}

      {/* Golden stamens */}
      {stamens.map((angle) => (
        <g key={`s-${angle}`} transform={`rotate(${angle} 50 50)`}>
          <line x1="50" y1="50" x2="50" y2="35" stroke="#fde68a" strokeWidth="1" opacity="0.9" />
          <circle cx="50" cy="34" r="1.9" fill="#fef08a" />
        </g>
      ))}
      <circle cx="50" cy="50" r="8" fill={`url(#${g}-center)`} />
    </svg>
  );
};

/** 3D shaded romantic gift box with metallic satin ribbon and sculpted bow. */
export const RealisticGiftBox: React.FC<VectorProps> = ({ className = '', size = 54, idSuffix = '0' }) => {
  const g = `gift-${idSuffix}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${g}-frontL`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id={`${g}-frontR`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#4c0519" />
        </linearGradient>
        <linearGradient id={`${g}-lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="55%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id={`${g}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Main box body */}
      <polygon points="18,45 50,60 50,92 18,76" fill={`url(#${g}-frontL)`} />
      <polygon points="82,45 50,60 50,92 82,76" fill={`url(#${g}-frontR)`} />
      {/* Soft shadow directly under lid */}
      <polygon points="18,45 50,60 50,64 18,49" fill="#000" opacity="0.22" />
      <polygon points="82,45 50,60 50,64 82,49" fill="#000" opacity="0.28" />

      {/* Vertical gold satin ribbons */}
      <polygon points="31,51 39,55 39,86 31,82" fill={`url(#${g}-gold)`} />
      <polygon points="61,55 69,51 69,82 61,86" fill={`url(#${g}-gold)`} />

      {/* Lid */}
      <polygon points="50,24 86,38 50,54 14,38" fill={`url(#${g}-lid)`} />
      <polygon points="14,38 50,54 50,62 14,46" fill="#be123c" />
      <polygon points="86,38 50,54 50,62 86,46" fill="#881337" />

      {/* Lid ribbons */}
      <polygon points="31,31 69,46 61,50 23,35" fill={`url(#${g}-gold)`} />
      <polygon points="69,31 31,46 39,50 77,35" fill={`url(#${g}-gold)`} />

      {/* Glossy sculpted bow loops */}
      <path
        d="M50 36 C34 12, 16 20, 26 32 C31 38, 43 37, 50 36 Z"
        fill={`url(#${g}-gold)`}
        stroke="#fef9c3"
        strokeWidth="0.6"
        strokeOpacity="0.6"
      />
      <path
        d="M50 36 C66 12, 84 20, 74 32 C69 38, 57 37, 50 36 Z"
        fill={`url(#${g}-gold)`}
        stroke="#fef9c3"
        strokeWidth="0.6"
        strokeOpacity="0.6"
      />
      {/* Inner bow shadows */}
      <ellipse cx="34" cy="27" rx="7" ry="3.2" transform="rotate(24 34 27)" fill="#92400e" opacity="0.45" />
      <ellipse cx="66" cy="27" rx="7" ry="3.2" transform="rotate(-24 66 27)" fill="#92400e" opacity="0.45" />
      {/* Bow knot */}
      <ellipse cx="50" cy="36" rx="5.5" ry="4.5" fill="#fde047" stroke="#b45309" strokeWidth="0.7" />
    </svg>
  );
};

/** Realistic shaded mini birthday cake with cream layers, frosting drips, cherry, and glowing candle. */
export const RealisticBirthdayCake: React.FC<VectorProps> = ({ className = '', size = 56, idSuffix = '0' }) => {
  const g = `cake-${idSuffix}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${g}-plate`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`${g}-sponge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fcd5ce" />
          <stop offset="50%" stopColor="#fff1f2" />
          <stop offset="100%" stopColor="#f4acb7" />
        </linearGradient>
        <linearGradient id={`${g}-icing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff1f2" />
          <stop offset="45%" stopColor="#fda4af" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <radialGradient id={`${g}-flame`} cx="50%" cy="68%" r="55%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="35%" stopColor="#fef08a" />
          <stop offset="75%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${g}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Porcelain plate */}
      <ellipse cx="50" cy="84" rx="39" ry="9" fill={`url(#${g}-plate)`} />
      <ellipse cx="50" cy="82" rx="33" ry="6.5" fill="#fff" opacity="0.65" />

      {/* Cake body cylinder */}
      <path d="M22 48 L22 77 C22 83, 78 83, 78 77 L78 48 Z" fill={`url(#${g}-sponge)`} />
      {/* Jam filling stripe */}
      <path d="M22 63 C22 69, 78 69, 78 63 L78 67 C78 73, 22 73, 22 67 Z" fill="#e11d48" opacity="0.72" />

      {/* Top frosting ellipse and glossy drips */}
      <path
        d="M20 48 C20 40, 80 40, 80 48 L80 56 C76 62, 71 58, 70 53 C68 62, 62 66, 59 56 C56 68, 48 69, 46 57 C42 64, 35 64, 34 55 C30 62, 23 61, 20 55 Z"
        fill={`url(#${g}-icing)`}
      />
      <ellipse cx="50" cy="46.5" rx="30" ry="9.5" fill="#fff1f2" />
      <ellipse cx="50" cy="46.5" rx="26" ry="7.2" fill="#fecdd3" opacity="0.55" />

      {/* Decorative berries / cherries */}
      <circle cx="34" cy="44" r="4.2" fill="#be123c" />
      <circle cx="32.6" cy="42.5" r="1.2" fill="#fff" opacity="0.7" />
      <circle cx="66" cy="44" r="4.2" fill="#be123c" />
      <circle cx="64.6" cy="42.5" r="1.2" fill="#fff" opacity="0.7" />

      {/* Tapered birthday candle */}
      <rect x="47" y="21" width="6" height="24" rx="2" fill="#fdf2f8" stroke="#f9a8d4" strokeWidth="0.6" />
      <line x1="47" y1="27" x2="53" y2="25" stroke="#e11d48" strokeWidth="1.4" />
      <line x1="47" y1="33" x2="53" y2="31" stroke="#e11d48" strokeWidth="1.4" />
      <line x1="47" y1="39" x2="53" y2="37" stroke="#e11d48" strokeWidth="1.4" />

      {/* Glowing candle flame */}
      <circle cx="50" cy="14" r="12" fill={`url(#${g}-glow)`} />
      <path
        className="animate-candle"
        d="M50 6 C54.5 12, 54.5 19, 50 20.5 C45.5 19, 45.5 12, 50 6 Z"
        fill={`url(#${g}-flame)`}
      />
      <ellipse cx="50" cy="16.5" rx="1.6" ry="2.8" fill="#ffffff" opacity="0.95" />
    </svg>
  );
};

/** Sculpted glowing velvet heart with specular highlight and soft 3D depth. */
export const RealisticHeart: React.FC<VectorProps> = ({ className = '', size = 48, idSuffix = '0' }) => {
  const g = `hrt-${idSuffix}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${g}-fill`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fecdd3" />
          <stop offset="24%" stopColor="#fb7185" />
          <stop offset="62%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
        <linearGradient id={`${g}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#fb7185" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#4c0519" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path
        d="M50 88 C46 84, 12 61, 12 34 C12 19, 23 10, 35 10 C42 10, 47 14, 50 20 C53 14, 58 10, 65 10 C77 10, 88 19, 88 34 C88 61, 54 84, 50 88 Z"
        fill={`url(#${g}-fill)`}
        stroke={`url(#${g}-rim)`}
        strokeWidth="1.4"
      />
      {/* Glossy highlight on upper left lobe */}
      <ellipse
        cx="31"
        cy="29"
        rx="8.5"
        ry="4.5"
        transform="rotate(-32 31 29)"
        fill="#fff"
        opacity="0.48"
      />
      <ellipse
        cx="26"
        cy="38"
        rx="2.6"
        ry="1.8"
        transform="rotate(-20 26 38)"
        fill="#fff"
        opacity="0.34"
      />
    </svg>
  );
};
