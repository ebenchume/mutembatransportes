import type { ArtworkKind } from '../data/mtslData';

interface EquipmentArtworkProps {
  kind: ArtworkKind;
  title: string;
}

export function EquipmentArtwork({ kind, title }: EquipmentArtworkProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F2D59] via-[#13386B] to-[#0B7A85]/90 tech-grid-bg p-6"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 240 140"
        className="h-full max-h-[155px] w-full max-w-[260px] text-white/95"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="14" y1="118" x2="226" y2="118" strokeOpacity="0.45" strokeWidth="2" />
        {kind === 'sedan' && (
          <>
            <path d="M36 96 L48 76 L88 60 L152 60 L184 78 L206 84 L206 102 L36 102 Z" fill="rgba(255,255,255,0.08)" />
            <path d="M72 76 L94 64 L144 64 L168 78 Z" fill="rgba(11,122,133,0.4)" />
            <line x1="122" y1="64" x2="122" y2="100" strokeOpacity="0.7" />
            <circle cx="72" cy="104" r="13" fill="#0F2D59" />
            <circle cx="72" cy="104" r="5" />
            <circle cx="170" cy="104" r="13" fill="#0F2D59" />
            <circle cx="170" cy="104" r="5" />
            <line x1="196" y1="90" x2="206" y2="90" stroke="#C81E2B" strokeWidth="3.5" />
          </>
        )}
        {kind === 'crane' && (
          <>
            <rect x="44" y="88" width="110" height="22" rx="3" fill="rgba(255,255,255,0.08)" />
            <path d="M126 88 L126 66 L150 66 L154 88" fill="rgba(11,122,133,0.35)" />
            <rect x="48" y="68" width="44" height="20" rx="2" fill="rgba(255,255,255,0.12)" />
            <path d="M76 74 L182 22 L192 28 L88 80" fill="rgba(255,255,255,0.1)" />
            <line x1="186" y1="26" x2="186" y2="74" stroke="#C81E2B" strokeWidth="2.5" strokeDasharray="4 4" />
            <path d="M182 74 L190 74 L186 84 Z" fill="#C81E2B" stroke="#C81E2B" />
            <circle cx="62" cy="108" r="10" fill="#0F2D59" />
            <circle cx="88" cy="108" r="10" fill="#0F2D59" />
            <circle cx="136" cy="108" r="10" fill="#0F2D59" />
          </>
        )}
        {kind === 'excavator' && (
          <>
            <rect x="42" y="96" width="90" height="20" rx="10" fill="rgba(255,255,255,0.1)" />
            <rect x="50" y="62" width="60" height="32" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="86" y="66" width="20" height="18" rx="2" fill="rgba(11,122,133,0.4)" />
            <path d="M108 74 L144 36 L176 62 L182 92 L166 96" strokeWidth="3.2" />
            <path d="M166 96 C172 110, 186 112, 192 100 L182 92" fill="rgba(200,30,43,0.35)" />
          </>
        )}
        {kind === 'roller' && (
          <>
            <circle cx="72" cy="88" r="28" fill="rgba(255,255,255,0.1)" />
            <circle cx="72" cy="88" r="9" fill="#0F2D59" />
            <path d="M72 88 L110 74 L110 92 L152 92 L164 62 L122 62 L114 74" fill="rgba(255,255,255,0.08)" />
            <rect x="122" y="42" width="32" height="20" rx="2" fill="rgba(11,122,133,0.4)" />
            <circle cx="164" cy="98" r="19" fill="#0F2D59" />
            <circle cx="164" cy="98" r="6" />
            <line x1="56" y1="68" x2="88" y2="68" stroke="#C81E2B" strokeWidth="3" />
          </>
        )}
        {kind === 'tipper' && (
          <>
            <path d="M40 50 L132 50 L138 92 L40 92 Z" fill="rgba(255,255,255,0.1)" />
            <path d="M144 62 L176 62 L192 78 L192 98 L144 98 Z" fill="rgba(11,122,133,0.4)" />
            <rect x="40" y="92" width="152" height="8" rx="2" fill="rgba(255,255,255,0.12)" />
            <circle cx="64" cy="106" r="12" fill="#0F2D59" />
            <circle cx="96" cy="106" r="12" fill="#0F2D59" />
            <circle cx="170" cy="106" r="12" fill="#0F2D59" />
          </>
        )}
        {kind === 'articulated' && (
          <>
            <path d="M26 54 L126 54 L118 94 L34 94 Z" fill="rgba(255,255,255,0.1)" />
            <path d="M126 78 L142 78" stroke="#C81E2B" strokeWidth="4" />
            <path d="M142 64 L160 54 L182 54 L196 76 L196 96 L142 96 Z" fill="rgba(11,122,133,0.4)" />
            <circle cx="56" cy="102" r="15" fill="#0F2D59" />
            <circle cx="96" cy="102" r="15" fill="#0F2D59" />
            <circle cx="168" cy="102" r="15" fill="#0F2D59" />
          </>
        )}
        {kind === 'backhoe' && (
          <>
            <path d="M84 56 L124 56 L132 88 L84 88 Z" fill="rgba(11,122,133,0.4)" />
            <path d="M132 76 L166 76 L186 98 L166 104 L132 88" strokeWidth="2.8" />
            <path d="M84 74 L58 40 L38 78 L50 96" strokeWidth="3" />
            <path d="M186 98 C196 98, 200 84, 188 78" fill="rgba(200,30,43,0.35)" />
            <circle cx="98" cy="98" r="18" fill="#0F2D59" />
            <circle cx="152" cy="104" r="12" fill="#0F2D59" />
          </>
        )}
        {kind === 'forklift' && (
          <>
            <path d="M56 76 L112 76 L118 100 L56 100 Z" fill="rgba(255,255,255,0.1)" />
            <path d="M68 76 L76 46 L114 46 L120 76" fill="rgba(11,122,133,0.3)" />
            <line x1="138" y1="30" x2="138" y2="112" strokeWidth="3.5" />
            <line x1="138" y1="108" x2="188" y2="108" stroke="#C81E2B" strokeWidth="3.5" />
            <rect x="148" y="82" width="34" height="24" rx="2" fill="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
            <circle cx="72" cy="106" r="10" fill="#0F2D59" />
            <circle cx="114" cy="104" r="12" fill="#0F2D59" />
          </>
        )}
        {kind === 'cargo-truck' && (
          <>
            <rect x="28" y="42" width="118" height="54" rx="3" fill="rgba(255,255,255,0.1)" />
            <line x1="68" y1="42" x2="68" y2="96" strokeOpacity="0.4" />
            <line x1="108" y1="42" x2="108" y2="96" strokeOpacity="0.4" />
            <path d="M152 58 L186 58 L202 78 L202 96 L152 96 Z" fill="rgba(11,122,133,0.4)" />
            <circle cx="56" cy="105" r="11" fill="#0F2D59" />
            <circle cx="88" cy="105" r="11" fill="#0F2D59" />
            <circle cx="176" cy="105" r="11" fill="#0F2D59" />
          </>
        )}
        {kind === 'aerial-lift' && (
          <>
            <rect x="44" y="92" width="84" height="16" rx="3" fill="rgba(255,255,255,0.12)" />
            <circle cx="58" cy="109" r="9" fill="#0F2D59" />
            <circle cx="114" cy="109" r="9" fill="#0F2D59" />
            <path d="M72 92 L128 60 L158 38" strokeWidth="3.2" />
            <path d="M104 92 L122 68" strokeWidth="2.4" strokeOpacity="0.7" />
            <rect x="150" y="22" width="42" height="20" rx="2" fill="rgba(200,30,43,0.3)" stroke="#C81E2B" />
          </>
        )}
      </svg>
    </div>
  );
}
