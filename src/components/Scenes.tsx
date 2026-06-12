import type { JSX } from 'react'

// 동백꽃(esc_8) 무대 — 가로(16:9) 와이드 룸. 레퍼런스 톤: 1936 강원 산골의 봄 + 한지 수채 + 생강나무 노랑.
// 배경 회화(public/rooms/*.png)가 위에 얹히므로 셸은 "비교적 빈" 구도 + 분위기 레이어만 책임진다.
// 물체는 Objects.tsx 가 그린다. viewBox 0 0 160 90. 빨간 동백 금지 — 노란 생강나무 꽃만.

const HANJI = '#f2ead8', YELLOW = '#e8c44a'
const SPRING = '#7a9a5a', SOIL = '#8a5a3a', WOOD = '#6b4a2c', WOOD_D = '#412e1a'
const STRAW = '#c8a14e', DUSK = '#c97a4a', STONE = '#7b7e72'

/** 가장자리 비네트 — 한지 톤 따뜻한 그늘로 화면 가장자리를 눌러 준다 */
function Vignette({ strength = 0.4 }: { strength?: number }) {
  return (
    <>
      <radialGradient id="dbVig" cx="48%" cy="46%" r="78%">
        <stop offset="54%" stopColor="#000" stopOpacity="0" />
        <stop offset="100%" stopColor={WOOD_D} stopOpacity={strength} />
      </radialGradient>
      <rect x="0" y="0" width="160" height="90" fill="url(#dbVig)" />
    </>
  )
}

/** 먼 봄 산 — 연두 능선 두 겹(룸마다 색·높이만 바꿔 재사용) */
function Mountains({ near = SPRING, far = '#9ab07e', y = 36 }: { near?: string; far?: string; y?: number }) {
  return (
    <>
      <path d={`M0 ${y} q22 -12 40 -5 q18 -10 36 -3 q16 -8 32 -2 q18 -8 34 2 q12 -3 18 1 V${y + 22} H0 z`} fill={far} opacity="0.55" />
      <path d={`M0 ${y + 9} q26 -10 50 -2 q22 -9 46 -2 q22 -7 44 1 q10 -2 18 2 V${y + 24} H0 z`} fill={near} opacity="0.6" />
    </>
  )
}

/** R1 우리집 마당 — 아침. 여명 하늘(HANJI→YELLOW) · 초가 처마 · 울타리 · 닭장 실루엣 */
function Madang(): JSX.Element {
  return (
    <svg className="scene" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dbMsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={HANJI} /><stop offset="70%" stopColor="#f0dca0" /><stop offset="100%" stopColor={YELLOW} />
        </linearGradient>
        <linearGradient id="dbMyard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b89868" /><stop offset="100%" stopColor={SOIL} />
        </linearGradient>
        <radialGradient id="dbMdawn" cx="78%" cy="20%" r="46%">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.45" /><stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="90" fill="url(#dbMsky)" />
      {/* 동트는 해 — 우상단 낮게 */}
      <circle cx="126" cy="20" r="7" fill="#fff0b8" opacity="0.85" />
      <circle cx="126" cy="20" r="14" fill="#fff0b8" opacity="0.2" />
      <Mountains near={SPRING} far="#9ab07e" y={34} />
      {/* 초가 처마(좌상) — 우리 집 지붕이 화면을 덮는다 */}
      <g>
        <path d="M0 26 q34 -16 78 -10 l-2 9 q-40 -6 -76 8 z" fill={STRAW} />
        <path d="M0 30 q34 -14 76 -9 l-1.4 5 q-38 -5 -74.6 8 z" fill="#b08a3e" opacity="0.7" />
        {[8, 22, 36, 50, 64].map((x, i) => (
          <path key={x} d={`M${x} ${30 - i * 0.6} q3 6 1.6 11`} stroke="#a07e36" strokeWidth="0.7" fill="none" opacity="0.6" />
        ))}
        {/* 서까래 끝 */}
        <rect x="0" y="33" width="80" height="2.4" fill={WOOD_D} opacity="0.55" transform="rotate(-4 40 34)" />
      </g>
      {/* 흙마당 */}
      <rect x="0" y="56" width="160" height="34" fill="url(#dbMyard)" />
      <path d="M0 56 h160" stroke="#7a5a36" strokeWidth="0.8" opacity="0.6" />
      {[[34, 66], [86, 74], [128, 64], [104, 82], [54, 84]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={7 + (i % 3) * 3} ry="1.4" fill="#6e5234" opacity="0.3" />
      ))}
      {/* 싸리 울타리(우) — 담 너머 점순네로 이어진다 암시 */}
      <g>
        {[112, 120, 128, 136, 144, 152].map((x) => (
          <line key={x} x1={x} y1="58" x2={x - 1} y2="42" stroke={WOOD} strokeWidth="1.6" opacity="0.85" />
        ))}
        <line x1="110" y1="47" x2="156" y2="45" stroke={WOOD_D} strokeWidth="1.2" opacity="0.7" />
        <line x1="110" y1="53" x2="156" y2="51" stroke={WOOD_D} strokeWidth="1.2" opacity="0.7" />
      </g>
      {/* 닭장 실루엣(좌) — 짚지붕 + 살창 */}
      <g>
        <path d="M14 60 l16 -7 l16 7 z" fill={STRAW} opacity="0.9" />
        <rect x="16" y="60" width="28" height="20" fill={WOOD} opacity="0.85" />
        <rect x="18" y="62" width="24" height="16" fill={WOOD_D} opacity="0.7" />
        {[22, 27, 32, 37].map((x) => <line key={x} x1={x} y1="62" x2={x} y2="78" stroke={STRAW} strokeWidth="0.8" opacity="0.6" />)}
        {/* 빈 홰 머리 암시 — 살창 위 가로대 */}
        <line x1="17" y1="66" x2="43" y2="66" stroke={WOOD_D} strokeWidth="1" opacity="0.8" />
      </g>
      <rect x="0" y="0" width="160" height="90" fill="url(#dbMdawn)" />
      <Vignette strength={0.3} />
    </svg>
  )
}

/** R2 점순네 울안 — 한낮. 좋은 초가 + 마루 · 장독대 · 낮은 담 너머 우리 집 지붕 */
function Jeomsun(): JSX.Element {
  return (
    <svg className="scene" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dbJsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfe0ea" /><stop offset="100%" stopColor="#eef0d8" />
        </linearGradient>
        <linearGradient id="dbJyard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bca878" /><stop offset="100%" stopColor="#9a8456" />
        </linearGradient>
        <radialGradient id="dbJsun" cx="50%" cy="8%" r="42%">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="0.4" /><stop offset="100%" stopColor="#fff8e0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="90" fill="url(#dbJsky)" />
      <Mountains near="#6e8a52" far="#92a874" y={30} />
      {/* 낮은 담(우) — 담 너머 우리 집 초가 지붕이 비죽 */}
      <g>
        <path d="M118 52 q14 -5 30 -3 l8 6 V60 H118 z" fill={STRAW} opacity="0.85" />
        <path d="M122 53 q12 -4 26 -2 l6 5" fill="none" stroke="#a07e36" strokeWidth="0.7" opacity="0.6" />
        {/* 담 자체 */}
        <rect x="100" y="56" width="60" height="6" fill={SOIL} opacity="0.85" />
        <rect x="100" y="55" width="60" height="1.6" fill={STRAW} opacity="0.7" />
        {[110, 124, 138, 152].map((x) => <line key={x} x1={x} y1="56" x2={x} y2="62" stroke={WOOD_D} strokeWidth="0.5" opacity="0.4" />)}
      </g>
      {/* 점순네 좋은 초가 + 마루(좌상) */}
      <g>
        <path d="M0 22 q28 -12 62 -8 l-2 8 q-30 -5 -60 8 z" fill={STRAW} />
        <path d="M0 26 q28 -10 60 -7 l-1.4 5 q-28 -4 -58.6 8 z" fill="#b89046" opacity="0.7" />
        {/* 기둥 둘 + 마루 널 */}
        <rect x="10" y="34" width="2.6" height="22" fill={WOOD} />
        <rect x="48" y="34" width="2.6" height="22" fill={WOOD} />
        <rect x="6" y="48" width="50" height="8" fill={WOOD_D} opacity="0.85" />
        {[14, 24, 34, 44].map((x) => <line key={x} x1={x} y1="48" x2={x} y2="56" stroke={STRAW} strokeWidth="0.6" opacity="0.5" />)}
        <rect x="6" y="47" width="50" height="1.4" fill={STRAW} opacity="0.6" />
      </g>
      {/* 흙마당 */}
      <rect x="0" y="56" width="160" height="34" fill="url(#dbJyard)" />
      <path d="M0 56 h100" stroke="#7a5a36" strokeWidth="0.8" opacity="0.6" />
      {[[40, 68], [78, 78], [60, 86]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={7 + (i % 2) * 3} ry="1.4" fill="#6e5234" opacity="0.28" />
      ))}
      {/* 장독대(우중) — 단 위에 독 실루엣 여럿 */}
      <g>
        <rect x="66" y="60" width="34" height="3" rx="1" fill="#9a8a6a" opacity="0.8" />
        {[{ x: 70, r: 6 }, { x: 81, r: 7.5 }, { x: 93, r: 5 }].map(({ x, r }, i) => (
          <g key={x}>
            <ellipse cx={x} cy={60 - r * 1.1} rx={r} ry={r * 1.3} fill="#5a4632" opacity={0.75 - i * 0.05} />
            <ellipse cx={x} cy={60 - r * 2.1} rx={r * 0.66} ry={r * 0.3} fill="#3a2c1c" opacity="0.6" />
          </g>
        ))}
      </g>
      <rect x="0" y="0" width="160" height="90" fill="url(#dbJsun)" />
      <Vignette strength={0.3} />
    </svg>
  )
}

/** R3 산길 어귀 — 오후. 소나무 그늘(SPRING 짙게) · 그루터기 · 사면 빛줄기 */
function Trail(): JSX.Element {
  return (
    <svg className="scene" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dbTsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4d4b0" /><stop offset="100%" stopColor="#dfe4c0" />
        </linearGradient>
        <linearGradient id="dbTfloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6e6240" /><stop offset="100%" stopColor="#4a4128" />
        </linearGradient>
        <linearGradient id="dbTshaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.3" /><stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#dbTsky)" />
      {/* 짙은 봄 산 — 소나무 능선이 화면 절반 */}
      <path d="M0 24 q26 -14 52 -6 q24 -12 50 -4 q24 -10 48 0 q8 -2 10 2 V58 H0 z" fill="#4a6a3a" opacity="0.7" />
      <path d="M0 34 q30 -12 60 -3 q26 -10 54 -2 q22 -6 46 2 V60 H0 z" fill={SPRING} opacity="0.7" />
      {/* 사면 빛줄기 — 소나무 사이로 비스듬히 */}
      <g opacity="0.5">
        {[36, 64, 92].map((x, i) => (
          <polygon key={x} points={`${x},6 ${x + 6},6 ${x + 22 - i * 4},58 ${x + 12 - i * 4},58`} fill="url(#dbTshaft)" />
        ))}
      </g>
      {/* 소나무 둘 — 좌·우 기둥 그늘 */}
      <g>
        <rect x="10" y="20" width="6" height="42" fill={WOOD_D} opacity="0.85" />
        <path d="M13 20 q-12 4 -16 12 q14 -4 18 0 q-10 8 -16 16 q16 -6 20 -2 q-8 10 -14 18 q14 -8 20 -4" fill="#3a5a2c" opacity="0.8" />
        <rect x="142" y="16" width="7" height="46" fill={WOOD_D} opacity="0.8" />
        <path d="M145 16 q14 4 18 12 q-14 -4 -18 0 q12 8 18 16 q-16 -6 -20 -2 q10 10 16 18 q-14 -8 -20 -4" fill="#3a5a2c" opacity="0.78" />
      </g>
      {/* 산길 바닥 — 흙길 */}
      <polygon points="0,84 14,60 146,60 160,84" fill="url(#dbTfloor)" />
      <rect x="0" y="84" width="160" height="6" fill="#3a3220" />
      {[44, 80, 116].map((x) => (
        <line key={x} x1={x} y1="60" x2={(x - 80) * 1.4 + 80} y2="90" stroke="#3a3220" strokeWidth="0.6" opacity="0.6" />
      ))}
      {/* 그루터기(좌중) — 나이테 동심원 단면 */}
      <g>
        <ellipse cx="34" cy="66" rx="11" ry="4" fill={WOOD} />
        <ellipse cx="34" cy="64.6" rx="11" ry="4" fill="#7e5a34" />
        {[8.4, 6, 3.6, 1.6].map((r, i) => (
          <ellipse key={r} cx="34" cy="64.6" rx={r} ry={r * 0.36} fill="none" stroke={i % 2 ? '#5a3e22' : '#8a6238'} strokeWidth="0.6" opacity="0.8" />
        ))}
        <ellipse cx="34" cy="63" rx="11" ry="4" fill="#a07a4a" opacity="0.25" />
      </g>
      {/* 그루터기 작은 것(우) */}
      <g>
        <ellipse cx="122" cy="70" rx="8" ry="3" fill="#7e5a34" />
        {[6, 3.4, 1.4].map((r) => (
          <ellipse key={r} cx="122" cy="69" rx={r} ry={r * 0.36} fill="none" stroke="#5a3e22" strokeWidth="0.5" opacity="0.75" />
        ))}
      </g>
      <rect x="0" y="0" width="160" height="90" fill="url(#dbTshaft)" />
      <Vignette strength={0.42} />
    </svg>
  )
}

/** R4 동백꽃 산기슭 — 해질녘. DUSK 하늘 · 바윗돌 · 노란 동백꽃(YELLOW) 무더기가 화면 지배 */
function Hill(): JSX.Element {
  return (
    <svg className="scene" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dbHsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a5070" /><stop offset="52%" stopColor={DUSK} /><stop offset="100%" stopColor="#f0c878" />
        </linearGradient>
        <linearGradient id="dbHslope" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a7048" /><stop offset="100%" stopColor="#5a4e30" />
        </linearGradient>
        <radialGradient id="dbHglow" cx="50%" cy="72%" r="60%">
          <stop offset="0%" stopColor={YELLOW} stopOpacity="0.28" /><stop offset="100%" stopColor={YELLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="90" fill="url(#dbHsky)" />
      {/* 해질녘 해 — 능선에 걸린다 */}
      <circle cx="40" cy="40" r="8" fill="#ffd07a" opacity="0.85" />
      <circle cx="40" cy="40" r="16" fill="#ffd07a" opacity="0.2" />
      {/* 어둑한 봄 산 능선 */}
      <path d="M0 42 q24 -10 48 -4 q22 -8 46 -2 q22 -6 44 2 q10 -2 18 2 V60 H0 z" fill="#6a5a52" opacity="0.6" />
      <path d="M0 50 q28 -8 56 -2 q24 -6 50 0 q20 -4 38 2 V64 H0 z" fill="#544840" opacity="0.7" />
      {/* 산기슭 사면 */}
      <rect x="0" y="58" width="160" height="32" fill="url(#dbHslope)" />
      <path d="M0 58 h160" stroke="#46402a" strokeWidth="0.7" opacity="0.6" />
      {/* 바윗돌 무더기 — 굵은 바위 사이로 꽃이 깔린다 */}
      <g>
        <path d="M18 78 q-4 -12 8 -15 q14 -2 14 10 q2 8 -8 9 z" fill={STONE} opacity="0.9" />
        <path d="M22 74 q3 -6 11 -5" stroke="#9a9c90" strokeWidth="0.8" fill="none" opacity="0.5" />
        <path d="M120 80 q-3 -14 12 -16 q16 0 15 12 q1 7 -10 8 z" fill="#6e7066" opacity="0.9" />
        <path d="M125 76 q4 -7 13 -5" stroke="#90928a" strokeWidth="0.8" fill="none" opacity="0.5" />
        <ellipse cx="78" cy="82" rx="14" ry="5" fill={STONE} opacity="0.75" />
      </g>
      {/* 노란 동백꽃(생강나무) 무더기 — 바윗돌 틈마다 소보록. 클라이맥스의 노랑이 화면을 덮는다 */}
      <rect x="0" y="0" width="160" height="90" fill="url(#dbHglow)" />
      <g>
        {Array.from({ length: 46 }).map((_, i) => {
          const x = (i * 53) % 160 + (i % 4) * 3
          const y = 62 + ((i * 29) % 26)
          const r = 1.4 + (i % 3) * 0.7
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={i % 5 ? YELLOW : '#f2d870'} opacity="0.92" />
              {/* 다섯 갈래 꽃잎 느낌 — 작은 점 둘 */}
              <circle cx={x - r * 0.6} cy={y - r * 0.6} r={r * 0.4} fill="#f6e08a" opacity="0.8" />
              <circle cx={x} cy={y} r={r * 0.32} fill="#c89a2a" opacity="0.7" />
            </g>
          )
        })}
        {/* 가지에 매달린 꽃송이 몇 — 위쪽으로 흩뿌림 */}
        {[[30, 56], [96, 54], [140, 60], [62, 52]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={x - 2} y2={y + 8} stroke="#5a4632" strokeWidth="0.7" opacity="0.6" />
            <circle cx={x} cy={y} r="2" fill={YELLOW} opacity="0.9" />
            <circle cx={x + 3} cy={y + 2} r="1.6" fill={YELLOW} opacity="0.85" />
          </g>
        ))}
      </g>
      <Vignette strength={0.46} />
    </svg>
  )
}

const REGISTRY: Record<string, () => JSX.Element> = {
  'room-madang': Madang,
  'room-jeomsun': Jeomsun,
  'room-trail': Trail,
  'room-hill': Hill,
}

export function Scene({ roomId }: { roomId: string }) {
  const C = REGISTRY[roomId] ?? Madang
  return (
    <>
      <C />
      {/* 떠다니는 봄 꽃가루·홀씨 */}
      <div className="bubbles" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} style={{ left: `${6 + i * 12}%`, animationDelay: `${i * 1.9}s`, animationDuration: `${10 + (i % 4) * 3}s` }} />
        ))}
      </div>
    </>
  )
}
