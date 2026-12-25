// Duotone screen-print editorial illustrations (ink, cobalt, vermilion, warm cream)
// Crisp vector artwork scaled cleanly for both 3D shelf covers and full-screen SVG poster reveals.

function ScreenIllustration({ id, accent, secondary }) {
  switch (id) {
    case 'cardiology':
      return (
        <g>
          <circle cx="237" cy="490" r="142" fill={secondary} fillOpacity="0.12" />
          <circle cx="237" cy="490" r="98" fill="none" stroke="#141414" strokeWidth="2.5" strokeDasharray="6 8" />
          <path
            d="M237 596C198 564 134 514 134 456c0-34 26-60 58-60 21 0 36 11 45 26 9-15 24-26 45-26 32 0 58 26 58 60 0 58-64 108-103 140Z"
            fill={accent}
          />
          <path
            d="M84 492h82l20-50 28 104 26-74 18 32h132"
            fill="none"
            stroke="#ECE8E0"
            strokeWidth="7"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M84 492h82l20-50 28 104 26-74 18 32h132"
            fill="none"
            stroke="#141414"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      );
    case 'neurology':
      return (
        <g>
          <circle cx="237" cy="485" r="136" fill={accent} fillOpacity="0.12" />
          {[
            [140, 410],
            [237, 360],
            [334, 410],
            [120, 505],
            [237, 485],
            [354, 505],
            [168, 595],
            [306, 595],
          ].map(([x, y], i) => (
            <line
              key={i}
              x1="237"
              y1="485"
              x2={x}
              y2={y}
              stroke="#141414"
              strokeWidth="2.5"
              strokeOpacity="0.7"
            />
          ))}
          <polyline
            points="140,410 237,360 334,410 354,505 306,595 168,595 120,505 140,410"
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
          />
          {[
            [140, 410, 14, secondary],
            [237, 360, 18, accent],
            [334, 410, 14, secondary],
            [120, 505, 13, accent],
            [237, 485, 28, accent],
            [354, 505, 13, accent],
            [168, 595, 16, secondary],
            [306, 595, 16, secondary],
          ].map(([x, y, r, fill], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={fill} stroke="#141414" strokeWidth="2.5" />
          ))}
        </g>
      );
    case 'appointments':
      return (
        <g>
          <rect x="86" y="346" width="302" height="292" fill={secondary} fillOpacity="0.14" rx="4" />
          <rect x="74" y="334" width="302" height="292" fill="#ECE8E0" stroke="#141414" strokeWidth="3.5" rx="4" />
          <rect x="74" y="334" width="302" height="62" fill={accent} />
          <circle cx="136" cy="365" r="8" fill="#ECE8E0" />
          <circle cx="314" cy="365" r="8" fill="#ECE8E0" />
          <rect x="132" y="316" width="12" height="36" fill="#141414" rx="2" />
          <rect x="306" y="316" width="12" height="36" fill="#141414" rx="2" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const active = r === 1 && c === 2;
              const marked = r === 2 && c === 4;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={106 + c * 49}
                  y={422 + r * 44}
                  width="36"
                  height="28"
                  fill={active ? accent : marked ? secondary : 'transparent'}
                  stroke="#141414"
                  strokeWidth={active || marked ? 2.5 : 1.5}
                />
              );
            })
          )}
          <circle cx="348" cy="596" r="56" fill={secondary} stroke="#141414" strokeWidth="3" />
          <polyline points="348,566 348,596 372,608" fill="none" stroke="#ECE8E0" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'doctors':
      return (
        <g>
          <circle cx="237" cy="492" r="144" fill={accent} fillOpacity="0.14" />
          <circle cx="237" cy="416" r="54" fill={accent} stroke="#141414" strokeWidth="3" />
          <path d="M126 604c0-66 49-112 111-112s111 46 111 112" fill="#141414" />
          <path d="M192 496v60c0 24 20 42 45 42s45-18 45-42v-60" fill="none" stroke="#ECE8E0" strokeWidth="7" strokeLinecap="round" />
          <circle cx="237" cy="602" r="14" fill={secondary} stroke="#ECE8E0" strokeWidth="4" />
          <rect x="308" y="346" width="84" height="58" fill={secondary} stroke="#141414" strokeWidth="2.5" />
          <path d="M350 361v28M336 375h28" stroke="#ECE8E0" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'orthopedics':
      return (
        <g>
          <rect x="92" y="352" width="290" height="278" fill={accent} fillOpacity="0.1" stroke="#141414" strokeWidth="2" strokeDasharray="8 6" />
          <line x1="158" y1="364" x2="318" y2="616" stroke="#141414" strokeWidth="18" strokeLinecap="round" />
          <line x1="158" y1="364" x2="318" y2="616" stroke={secondary} strokeWidth="6" strokeDasharray="16 14" strokeLinecap="round" />
          <circle cx="237" cy="490" r="64" fill="none" stroke={accent} strokeWidth="12" />
          <circle cx="237" cy="490" r="22" fill={secondary} stroke="#141414" strokeWidth="3" />
          <path d="M128 574l62-42M284 448l62-42" stroke="#141414" strokeWidth="4" />
        </g>
      );
    case 'pediatrics':
      return (
        <g>
          <circle cx="237" cy="488" r="140" fill={accent} />
          <circle cx="237" cy="488" r="98" fill="#ECE8E0" stroke="#141414" strokeWidth="3" />
          <path d="M237 424v128M173 488h128" stroke={secondary} strokeWidth="24" strokeLinecap="round" />
          <circle cx="237" cy="488" r="20" fill="#141414" />
          <circle cx="118" cy="368" r="22" fill={secondary} stroke="#141414" strokeWidth="3" />
          <circle cx="356" cy="608" r="28" fill="#246348" stroke="#141414" strokeWidth="3" />
        </g>
      );
    case 'records':
      return (
        <g>
          <rect x="116" y="340" width="256" height="316" fill={secondary} fillOpacity="0.16" />
          <rect x="102" y="326" width="256" height="316" fill="#ECE8E0" stroke="#141414" strokeWidth="3.5" />
          <rect x="176" y="308" width="108" height="34" fill="#141414" rx="2" />
          <path d="M142 406h176M142 446h136M142 486h176M142 526h112" stroke="#141414" strokeWidth="5" strokeLinecap="round" />
          <polyline points="142,586 186,586 206,552 226,612 246,574 268,586 318,586" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'prescriptions':
      return (
        <g>
          <circle cx="237" cy="488" r="144" fill={accent} fillOpacity="0.13" />
          <text x="128" y="492" fontFamily="Newsreader, Georgia, serif" fontSize="178" fontWeight="600" fill="#141414">
            Rx
          </text>
          <g transform="rotate(-32 280 546)">
            <rect x="192" y="516" width="176" height="60" rx="30" fill="#ECE8E0" stroke="#141414" strokeWidth="3.5" />
            <path d="M280 516h58a30 30 0 0 1 0 60h-58z" fill={accent} />
            <line x1="280" y1="516" x2="280" y2="576" stroke="#141414" strokeWidth="3.5" />
          </g>
          <line x1="100" y1="622" x2="374" y2="622" stroke={secondary} strokeWidth="6" />
        </g>
      );
    case 'billing':
      return (
        <g>
          <rect x="96" y="346" width="282" height="292" fill="#ECE8E0" stroke="#141414" strokeWidth="3.5" />
          <rect x="96" y="346" width="282" height="58" fill="#141414" />
          <text x="122" y="385" fontFamily="Inter Tight, sans-serif" fontSize="26" fontWeight="700" fill="#ECE8E0" letterSpacing="4">
            LEDGER
          </text>
          {[
            [132, 446, 130, accent],
            [132, 492, 198, secondary],
            [132, 538, 162, '#141414'],
            [132, 584, 210, accent],
          ].map(([x, y, w, fill], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height="22" fill={fill} />
              <circle cx="338" cy={y + 11} r="8" fill={i === 3 ? '#246348' : 'none'} stroke="#141414" strokeWidth="2" />
            </g>
          ))}
        </g>
      );
    case 'history':
      return (
        <g>
          <line x1="168" y1="326" x2="168" y2="652" stroke={accent} strokeWidth="6" />
          {[
            [360, '01', secondary],
            [448, '02', accent],
            [536, '03', '#246348'],
            [622, '04', '#141414'],
          ].map(([y, num, fill]) => (
            <g key={num}>
              <circle cx="168" cy={y} r="22" fill={fill} stroke="#141414" strokeWidth="3" />
              <rect x="214" y={y - 22} width="166" height="44" fill="#ECE8E0" stroke="#141414" strokeWidth="2.5" />
              <text x="234" y={y + 7} fontFamily="Inter Tight, sans-serif" fontSize="22" fontWeight="700" fill="#141414" letterSpacing="2">
                {num}
              </text>
              <line x1="286" y1={y} x2="360" y2={y} stroke={fill} strokeWidth="4" />
            </g>
          ))}
        </g>
      );
    case 'gateway':
      return (
        <g>
          <rect x="172" y="424" width="130" height="130" fill={secondary} stroke="#141414" strokeWidth="3.5" />
          <text x="237" y="497" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontSize="24" fontWeight="800" fill="#ECE8E0" letterSpacing="2">
            GW
          </text>
          {[
            [116, 356],
            [237, 336],
            [358, 356],
            [98, 489],
            [376, 489],
            [138, 622],
            [336, 622],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1="237" y1="489" x2={x} y2={y} stroke="#141414" strokeWidth="2.5" strokeDasharray="5 5" />
              <circle cx={x} cy={y} r="26" fill={i % 2 === 0 ? accent : '#ECE8E0'} stroke="#141414" strokeWidth="3" />
              <text
                x={x}
                y={y + 6}
                textAnchor="middle"
                fontFamily="Inter Tight, sans-serif"
                fontSize="14"
                fontWeight="700"
                fill={i % 2 === 0 ? '#ECE8E0' : '#141414'}
              >
                S{i + 1}
              </text>
            </g>
          ))}
        </g>
      );
    case 'patients':
    default:
      return (
        <g>
          <rect x="82" y="344" width="310" height="292" fill="#ECE8E0" stroke="#141414" strokeWidth="3.5" />
          <rect x="82" y="344" width="310" height="18" fill={accent} />
          <circle cx="166" cy="458" r="46" fill={secondary} stroke="#141414" strokeWidth="3" />
          <path d="M108 574c8-36 32-56 58-56s50 20 58 56" fill="#141414" />
          <path d="M248 430h112M248 470h96M248 510h112M248 550h72" stroke="#141414" strokeWidth="6" strokeLinecap="round" />
          <rect x="248" y="576" width="84" height="30" fill={accent} />
        </g>
      );
  }
}

export function FolioPosterContent({ folio }) {
  return (
    <g>
      <rect width="474" height="900" fill="#ECE8E0" />
      {/* Outer print border */}
      <rect x="18" y="18" width="438" height="864" fill="none" stroke="#141414" strokeWidth="2.5" />
      <rect x="26" y="26" width="422" height="848" fill="none" stroke={folio.accent} strokeWidth="1" />

      {/* Top micro header */}
      <text
        x="237"
        y="76"
        textAnchor="middle"
        fontFamily="Inter Tight, sans-serif"
        fontSize="15"
        fontWeight="700"
        letterSpacing="4"
        fill={folio.accent}
      >
        MEDCORE CLINICAL ARCHIVE
      </text>
      <line x1="62" y1="98" x2="412" y2="98" stroke="#141414" strokeWidth="2" />

      {/* Bold poster title */}
      <text
        x="237"
        y="174"
        textAnchor="middle"
        fontFamily="Newsreader, Georgia, serif"
        fontSize="50"
        fontWeight="600"
        fill="#141414"
        letterSpacing="-1"
      >
        {folio.title.split(' ')[0]}
      </text>
      <text
        x="237"
        y="228"
        textAnchor="middle"
        fontFamily="Newsreader, Georgia, serif"
        fontSize="48"
        fontStyle="italic"
        fill={folio.accent}
        letterSpacing="-0.5"
      >
        {folio.title.split(' ').slice(1).join(' ') || folio.tag}
      </text>

      <line x1="168" y1="262" x2="306" y2="262" stroke={folio.secondary} strokeWidth="3" />

      {/* Screen-print center illustration */}
      <ScreenIllustration
        id={folio.id}
        accent={folio.accent}
        secondary={folio.secondary}
      />

      {/* Footer block */}
      <line x1="62" y1="716" x2="412" y2="716" stroke="#141414" strokeWidth="2" />
      <text
        x="62"
        y="756"
        fontFamily="Inter Tight, sans-serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="3"
        fill="#141414"
      >
        {folio.code}
      </text>
      <text
        x="412"
        y="756"
        textAnchor="end"
        fontFamily="Inter Tight, sans-serif"
        fontSize="14"
        fontWeight="600"
        letterSpacing="2.5"
        fill="#6D6A63"
      >
        {folio.tag}
      </text>

      <rect x="62" y="790" width="90" height="44" fill="#141414" />
      <text
        x="107"
        y="820"
        textAnchor="middle"
        fontFamily="Inter Tight, sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="3"
        fill="#ECE8E0"
      >
        HMS
      </text>

      <text
        x="412"
        y="819"
        textAnchor="end"
        fontFamily="Newsreader, Georgia, serif"
        fontSize="18"
        fontStyle="italic"
        fill={folio.accent}
      >
        Vol. {String(folio.index).padStart(2, '0')} · {folio.year}
      </text>
    </g>
  );
}

export function FolioCoverFace({ folio }) {
  return (
    <svg viewBox="0 0 474 900" className="h-full w-full block" preserveAspectRatio="none">
      <FolioPosterContent folio={folio} />
    </svg>
  );
}

export function FolioSpineFace({ folio }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-between border border-ink/25 py-3 px-0.5 text-center"
      style={{ backgroundColor: folio.spineTone }}
    >
      {/* Top color band + emblem */}
      <div className="flex w-full flex-col items-center gap-1.5">
        <div className="h-1.5 w-[72%]" style={{ backgroundColor: folio.accent }} />
        <div
          className="h-3 w-3 rounded-full border border-ink/60"
          style={{ backgroundColor: folio.secondary }}
        />
      </div>

      {/* Vertical condensed serif title */}
      <span
        className="font-serif font-semibold tracking-[0.06em] text-ink"
        style={{
          writingMode: 'vertical-rl',
          fontSize: 'clamp(9px, 1.35vh, 14px)',
          lineHeight: 1,
          maxHeight: '56%',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {folio.title}
      </span>

      {/* Bottom brand + boxed code */}
      <div className="flex flex-col items-center gap-1.5">
        <span
          className="font-sans font-bold uppercase tracking-[0.14em] text-cobalt"
          style={{ fontSize: 'clamp(6px, 0.72vh, 8px)', writingMode: 'vertical-rl' }}
        >
          MEDCORE
        </span>
        <span
          className="border border-ink/80 px-1 py-0.5 font-sans font-bold uppercase tracking-wider text-ink"
          style={{ fontSize: 'clamp(6px, 0.75vh, 8.5px)', lineHeight: 1 }}
        >
          {folio.shortCode}
        </span>
      </div>
    </div>
  );
}
