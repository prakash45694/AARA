import { useState } from 'react';

/**
 * Official AARA CLOTHINGS logo from /assets/aara-logo.png
 * with an exact vector SVG fallback matching Cognac (#7A4326) & Champagne (#D8B27A).
 */
export default function AaraLogo({ className = 'h-12', showTagline = false }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {!imgError ? (
        <img
          src="/assets/aara-logo.png"
          alt="AARA CLOTHINGS Logo"
          onError={() => setImgError(true)}
          className={`${className} w-auto object-contain rounded-sm`}
        />
      ) : (
        <svg
          viewBox="0 0 220 150"
          className={`${className} w-auto`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="AARA Logo"
        >
          <path
            d="M110 8L46 100C58 95 68 85 78 68L108 26L134 65C143 66 151 69 158 75L110 8Z"
            fill="#7A4326"
          />
          <path
            d="M118 68C146 61 162 72 172 92C179 105 186 110 198 112C174 116 154 112 140 94C131 82 125 74 118 68Z"
            fill="#7A4326"
          />
          <path
            d="M36 106C76 102 104 64 134 50C156 40 174 52 178 72C162 56 142 56 122 70C94 90 70 112 36 106Z"
            fill="#D8B27A"
          />
          <path
            d="M110 78C112 88 117 93 126 95C117 97 112 102 110 112C108 102 103 97 94 95C103 93 108 88 110 78Z"
            fill="#7A4326"
          />
          <text
            x="110"
            y="142"
            textAnchor="middle"
            fill="#7A4326"
            fontFamily="Cinzel, Georgia, serif"
            fontSize="36"
            fontWeight="600"
            letterSpacing="12"
          >
            AARA
          </text>
        </svg>
      )}
      {showTagline && (
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="font-display text-sm tracking-[0.26em] text-champagne font-semibold">
            AARA CLOTHINGS
          </span>
          <span className="text-[10px] tracking-[0.22em] text-ash uppercase">
            Men&apos;s Luxury Tees
          </span>
        </div>
      )}
    </div>
  );
}
