"use client";

import React from "react";

interface ShipVesselProps {
  vessel: "merry" | "sunny";
  className?: string;
  turbulence?: number; // 0 (calm) to 1 (Enies Lobby storm)
  glowStrength?: number; // 0 to 1
  showWake?: boolean;
}

export function ShipVessel({
  vessel,
  className = "",
  turbulence = 0,
  glowStrength = 0.4,
  showWake = true,
}: ShipVesselProps) {
  if (vessel === "merry") {
    return (
      <div className={`relative select-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 480 320"
          className="h-full w-full overflow-visible drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient id="merry-sail-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffef8" />
              <stop offset="55%" stopColor="#f2e2c4" />
              <stop offset="100%" stopColor="#c9a574" />
            </linearGradient>
            <linearGradient id="merry-sail-shadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e7d0aa" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b6239" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="merry-hull-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7efe2" />
              <stop offset="42%" stopColor="#d9c2a0" />
              <stop offset="43%" stopColor="#94592c" />
              <stop offset="72%" stopColor="#6e3e1b" />
              <stop offset="100%" stopColor="#40210c" />
            </linearGradient>
            <radialGradient id="merry-lantern-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.98" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity={0.35 + glowStrength * 0.5} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Animated Ocean Foam Wake Behind Stern */}
          {showWake && (
            <g opacity={0.55 + turbulence * 0.35}>
              <path
                d="M 10 264 Q 78 254, 156 264 T 308 262 T 432 258"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.72"
              />
              <path
                d="M -28 276 Q 48 266, 130 276 T 278 274"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="2.2"
                strokeDasharray="16 10"
                opacity="0.55"
              />
            </g>
          )}

          {/* Atmospheric Cabin Lantern Halo */}
          <circle cx="102" cy="204" r="38" fill="url(#merry-lantern-glow)" />

          {/* Rigging & Shrouds */}
          <g stroke="#d4b487" strokeWidth="1.35" opacity="0.72">
            <line x1="234" y1="30" x2="96" y2="196" />
            <line x1="234" y1="30" x2="394" y2="192" />
            <line x1="148" y1="74" x2="78" y2="202" />
            <line x1="308" y1="82" x2="416" y2="188" />
            <line x1="148" y1="74" x2="234" y2="30" />
            <line x1="234" y1="30" x2="308" y2="82" />
          </g>

          {/* Masts & Yardarms */}
          <rect x="230" y="24" width="8.5" height="184" rx="2" fill="#5c3317" />
          <rect x="144" y="70" width="7" height="136" rx="2" fill="#5c3317" />
          <rect x="304" y="78" width="6.5" height="128" rx="2" fill="#5c3317" />
          <line x1="176" y1="58" x2="294" y2="62" stroke="#6b3b1b" strokeWidth="4" strokeLinecap="round" />
          <line x1="106" y1="96" x2="184" y2="98" stroke="#6b3b1b" strokeWidth="3.5" strokeLinecap="round" />

          {/* Pennant Flag */}
          <path d="M 234 24 L 194 33 L 234 42 Z" fill="#dc2626" />

          {/* Main Billowing Sail */}
          <path
            d="M 178 60 Q 252 48, 294 64 Q 320 124, 292 178 Q 234 166, 178 178 Q 202 120, 178 60 Z"
            fill="url(#merry-sail-grad)"
            stroke="#a88051"
            strokeWidth="1.6"
          />
          <path
            d="M 184 146 Q 236 138, 292 148 L 292 178 Q 234 166, 178 178 Z"
            fill="url(#merry-sail-shadow)"
          />

          {/* Straw Hat Crest Emblem */}
          <g transform="translate(242, 114)" opacity="0.86">
            <ellipse cx="0" cy="5" rx="23" ry="7" fill="#fbbf24" stroke="#78350f" strokeWidth="1.4" />
            <path d="M -13 2 C -13 -13, 13 -13, 13 2 Z" fill="#fde68a" stroke="#78350f" strokeWidth="1.4" />
            <path d="M -13 0 Q 0 4 13 0" fill="none" stroke="#dc2626" strokeWidth="3" />
          </g>

          {/* Aft & Fore Sails */}
          <path
            d="M 106 98 Q 152 90, 178 100 Q 192 138, 174 176 Q 134 168, 106 176 Q 122 136, 106 98 Z"
            fill="url(#merry-sail-grad)"
            stroke="#a88051"
            strokeWidth="1.4"
          />
          <path
            d="M 308 94 Q 358 108, 396 170 Q 344 176, 308 178 Q 322 136, 308 94 Z"
            fill="url(#merry-sail-grad)"
            stroke="#a88051"
            strokeWidth="1.4"
          />

          {/* ==========================================================
              STRAW HAT CREW ON GOING MERRY DECK
          ========================================================== */}
          {/* Nami on Aft Cabin Roof Navigating */}
          <g transform="translate(122, 166)">
            <circle cx="0" cy="0" r="4.5" fill="#fed7aa" />
            <path d="M -4 -1 Q 0 -7 5 0" fill="#fb923c" />
            <path d="M -3 5 L 3 5 L 4 19 L -4 19 Z" fill="#38bdf8" />
            <line x1="2" y1="9" x2="12" y2="5" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Zoro Leaning By Mainmast With Three Katana Hilts */}
          <g transform="translate(210, 174)">
            <line x1="-10" y1="16" x2="8" y2="4" stroke="#cbd5e1" strokeWidth="1.6" />
            <line x1="-10" y1="20" x2="8" y2="8" stroke="#cbd5e1" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="4.5" fill="#fed7aa" />
            <path d="M -4 -2 Q 0 -7 4 -2 Z" fill="#16a34a" />
            <path d="M -4 5 L 4 5 L 5 24 L -5 24 Z" fill="#14532d" />
          </g>

          {/* Chopper Cheering Near Mid-Deck Rail */}
          <g transform="translate(254, 184)">
            <circle cx="0" cy="0" r="3.6" fill="#d97706" />
            <rect x="-4.5" y="-5" width="9" height="4.5" rx="1.5" fill="#f472b6" />
            <rect x="-3" y="4" width="6" height="10" rx="2" fill="#dc2626" />
          </g>

          {/* Sanji & Usopp on Foredeck */}
          <g transform="translate(284, 174)">
            <circle cx="0" cy="0" r="4.3" fill="#fed7aa" />
            <path d="M -4 -2 Q 0 -7 4 -1 Z" fill="#facc15" />
            <path d="M -3.5 5 L 3.5 5 L 4 24 L -4 24 Z" fill="#0f172a" />
          </g>
          <g transform="translate(316, 174)">
            <circle cx="0" cy="0" r="4.3" fill="#fed7aa" />
            <path d="M -5 -2 Q 0 -7 5 -1 Z" fill="#78350f" />
            <path d="M -3.5 5 L 3.5 5 L 4 24 L -4 24 Z" fill="#854d0e" />
          </g>

          {/* Bowsprit */}
          <line x1="342" y1="208" x2="438" y2="174" stroke="#6e3e1b" strokeWidth="6" strokeLinecap="round" />

          {/* Wooden Caravel Hull */}
          <path
            d="M 78 194 L 138 194 L 152 208 L 314 208 L 354 194 L 372 208 Q 354 256, 286 262 L 128 262 Q 86 252, 78 194 Z"
            fill="url(#merry-hull-grad)"
            stroke="#361a08"
            strokeWidth="2.2"
          />
          {/* Plank Lines */}
          <path d="M 102 224 L 348 224" stroke="#45210b" strokeWidth="1.2" opacity="0.5" />
          <path d="M 114 242 L 330 242" stroke="#45210b" strokeWidth="1.2" opacity="0.5" />

          {/* Aft Cabin & Glowing Lantern Windows */}
          <rect x="86" y="182" width="56" height="24" rx="4" fill="#6e3e1b" stroke="#361a08" strokeWidth="1.6" />
          <circle cx="105" cy="194" r="5" fill="#fef08a" />
          <circle cx="125" cy="194" r="4.2" fill="#fde047" />

          {/* Iconic Carved Ram Figurehead + LUFFY Sitting on the Bow */}
          <g transform="translate(366, 174)">
            <path d="M -10 34 Q 6 18, 14 6 L 28 12 Q 22 34, 6 42 Z" fill="#f7efe2" stroke="#6e3e1b" strokeWidth="1.8" />
            <ellipse cx="26" cy="8" rx="14" ry="10.5" fill="#fffef8" stroke="#6e3e1b" strokeWidth="1.8" />
            <path
              d="M 18 -1 C 8 -10, 2 3, 14 8"
              fill="none"
              stroke="#d6b484"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="31" cy="6" r="2" fill="#291a0d" />
            <path d="M 30 12 Q 35 15 39 12" fill="none" stroke="#6e3e1b" strokeWidth="1.4" strokeLinecap="round" />

            {/* Luffy Perched on Figurehead Pointing Forward */}
            <g transform="translate(10, -14)">
              <path d="M -4 8 L 4 8 L 5 22 L -5 22 Z" fill="#ef4444" />
              <line x1="3" y1="11" x2="18" y2="2" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="0" cy="3" r="4.5" fill="#fed7aa" />
              <ellipse cx="0" cy="0" rx="10" ry="2.8" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
              <path d="M -5 -1 C -5 -7, 5 -7, 5 -1 Z" fill="#fde68a" stroke="#78350f" strokeWidth="1" />
              <path d="M -5 -1 Q 0 1 5 -1" fill="none" stroke="#dc2626" strokeWidth="1.6" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  // THOUSAND SUNNY + FULL CREW
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 520 340"
        className="h-full w-full overflow-visible drop-shadow-[0_24px_40px_rgba(0,0,0,0.68)]"
      >
        <defs>
          <linearGradient id="sunny-sail-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fcd34d" />
          </linearGradient>
          <linearGradient id="sunny-hull-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="30%" stopColor="#b91c1c" />
            <stop offset="31%" stopColor="#0c2844" />
            <stop offset="52%" stopColor="#1e3a5f" />
            <stop offset="53%" stopColor="#b4692e" />
            <stop offset="100%" stopColor="#6b3711" />
          </linearGradient>
          <radialGradient id="sunny-dawn-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity={0.55 + glowStrength * 0.4} />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Radiant Sunrise Aura */}
        <circle cx="408" cy="196" r="64" fill="url(#sunny-dawn-aura)" />

        {/* Dynamic New World Sea Wake */}
        {showWake && (
          <g>
            <path
              d="M 8 282 Q 86 268, 178 282 T 356 278 T 484 274"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.78"
            />
            <path
              d="M -24 294 Q 68 282, 160 294 T 338 292"
              fill="none"
              stroke="#fde68a"
              strokeWidth="2.4"
              strokeDasharray="18 10"
              opacity="0.68"
            />
          </g>
        )}

        {/* Rigging */}
        <g stroke="#fde68a" strokeWidth="1.3" opacity="0.68">
          <line x1="256" y1="20" x2="94" y2="212" />
          <line x1="256" y1="20" x2="442" y2="200" />
          <line x1="164" y1="54" x2="76" y2="214" />
          <line x1="336" y1="62" x2="450" y2="200" />
        </g>

        {/* Twin Masts & Crow's Nest */}
        <rect x="251" y="14" width="10" height="206" rx="2" fill="#78350f" />
        <rect x="160" y="52" width="8" height="168" rx="2" fill="#78350f" />
        <rect x="332" y="60" width="7.5" height="160" rx="2" fill="#78350f" />
        <rect x="236" y="42" width="40" height="11" rx="4" fill="#b45309" stroke="#fde68a" strokeWidth="1.2" />

        {/* Zoro in Crow's Nest */}
        <g transform="translate(256, 33)">
          <circle cx="0" cy="0" r="4" fill="#fed7aa" />
          <path d="M -4 -1 Q 0 -6 4 -1 Z" fill="#16a34a" />
          <rect x="-3.5" y="4" width="7" height="6" fill="#14532d" />
        </g>

        {/* Flags */}
        <path d="M 256 14 L 210 23 L 256 32 Z" fill="#f59e0b" />
        <path d="M 164 52 L 130 59 L 164 66 Z" fill="#38bdf8" />

        {/* Radiant Main Brigantine Sail */}
        <path
          d="M 192 56 Q 278 44, 324 60 Q 350 128, 322 192 Q 256 178, 192 192 Q 218 124, 192 56 Z"
          fill="url(#sunny-sail-grad)"
          stroke="#d97706"
          strokeWidth="1.6"
        />
        <g transform="translate(260, 122)" opacity="0.92">
          <circle cx="0" cy="0" r="18" fill="#f59e0b" />
          <circle cx="0" cy="0" r="11.5" fill="#fef3c7" />
          {Array.from({ length: 8 }).map((_, i) => (
            <polygon
              key={i}
              points="0,-27 4,-19 -4,-19"
              fill="#dc2626"
              transform={`rotate(${i * 45})`}
            />
          ))}
        </g>

        {/* Fore & Aft Sails */}
        <path
          d="M 114 82 Q 166 72, 190 84 Q 204 134, 188 186 Q 146 176, 114 186 Q 132 134, 114 82 Z"
          fill="url(#sunny-sail-grad)"
          stroke="#d97706"
          strokeWidth="1.5"
        />
        <path
          d="M 336 78 Q 396 96, 442 174 Q 380 182, 336 188 Q 352 134, 336 78 Z"
          fill="url(#sunny-sail-grad)"
          stroke="#d97706"
          strokeWidth="1.5"
        />

        {/* ==========================================================
            STRAW HAT CREW ON THOUSAND SUNNY DECK
        ========================================================== */}
        {/* Robin & Nami on Aft Deck */}
        <g transform="translate(142, 180)">
          <circle cx="0" cy="0" r="4.5" fill="#fed7aa" />
          <path d="M -5 -2 Q 0 -7 5 -1 L 5 8 L -5 8 Z" fill="#1e1b4b" />
          <path d="M -3.5 5 L 3.5 5 L 4.5 22 L -4.5 22 Z" fill="#6d28d9" />
        </g>
        <g transform="translate(166, 182)">
          <circle cx="0" cy="0" r="4.3" fill="#fed7aa" />
          <path d="M -4 -1 Q 0 -7 5 0" fill="#fb923c" />
          <path d="M -3.5 5 L 3.5 5 L 4 20 L -4 20 Z" fill="#0ea5e9" />
        </g>

        {/* Franky Broad Shoulders By Foredeck */}
        <g transform="translate(302, 176)">
          <circle cx="0" cy="0" r="4.8" fill="#fed7aa" />
          <path d="M -5 -3 L 5 -3 L 3 -8 L -3 -8 Z" fill="#38bdf8" />
          <path d="M -8 5 L 8 5 L 6 24 L -6 24 Z" fill="#dc2626" />
        </g>

        {/* Chopper Cheering Near Fore Rail */}
        <g transform="translate(342, 192)">
          <circle cx="0" cy="0" r="3.8" fill="#d97706" />
          <rect x="-5" y="-5" width="10" height="4.5" rx="1.5" fill="#f472b6" />
          <rect x="-3" y="4" width="6" height="10" rx="2" fill="#38bdf8" />
        </g>

        {/* Bowsprit */}
        <line x1="380" y1="214" x2="478" y2="174" stroke="#b45309" strokeWidth="7" strokeLinecap="round" />

        {/* Thousand Sunny Hull */}
        <path
          d="M 68 198 L 136 198 L 150 214 L 358 214 L 388 198 L 404 218 Q 384 276, 308 282 L 126 282 Q 78 272, 68 198 Z"
          fill="url(#sunny-hull-grad)"
          stroke="#451a03"
          strokeWidth="2.4"
        />
        <path d="M 148 216 L 360 216" stroke="#fbbf24" strokeWidth="3.5" />
        {[182, 224, 266, 308].map((cx) => (
          <circle key={cx} cx={cx} cy="242" r="5.5" fill="#bae6fd" stroke="#fbbf24" strokeWidth="1.6" />
        ))}
        <rect x="76" y="182" width="66" height="28" rx="4" fill="#b91c1c" stroke="#fbbf24" strokeWidth="1.6" />
        <rect x="86" y="190" width="18" height="12" rx="2" fill="#fef3c7" />
        <rect x="112" y="190" width="18" height="12" rx="2" fill="#fef3c7" />

        {/* Golden Sun-Lion Figurehead + LUFFY Perched High on Mane */}
        <g transform="translate(408, 194)">
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="0,-31 7,-17 -7,-17"
              fill="#f59e0b"
              stroke="#92400e"
              strokeWidth="1.2"
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle cx="0" cy="0" r="18" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <circle cx="-5.5" cy="-2.5" r="2.2" fill="#451a03" />
          <circle cx="5.5" cy="-2.5" r="2.2" fill="#451a03" />
          <polygon points="0,1.5 -3.5,6.5 3.5,6.5" fill="#b45309" />
          <path d="M -6 9 Q 0 14 6 9" fill="none" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" />

          {/* Luffy on Sun-Lion Figurehead */}
          <g transform="translate(-4, -38)">
            <path d="M -4.5 9 L 4.5 9 L 5.5 23 L -5.5 23 Z" fill="#ef4444" />
            <line x1="3" y1="12" x2="20" y2="2" stroke="#fed7aa" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="0" cy="3.5" r="4.8" fill="#fed7aa" />
            <ellipse cx="0" cy="0" rx="11" ry="3" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
            <path d="M -5.5 -1 C -5.5 -8, 5.5 -8, 5.5 -1 Z" fill="#fde68a" stroke="#78350f" strokeWidth="1" />
            <path d="M -5.5 -1 Q 0 1.5 5.5 -1" fill="none" stroke="#dc2626" strokeWidth="1.7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
