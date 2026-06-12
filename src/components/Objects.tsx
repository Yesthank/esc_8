import type { JSX } from 'react'

// 물체 = 히트박스. 봄 산골 마당 위에 얹히는 "소품"이므로 한지 수채·옻칠 나무·흙·짚 질감으로 마감한다.
// 동백꽃(esc_8) 테마: 1936 강원 산골의 봄 + 노란 생강나무 꽃(절대 빨간 동백 금지) + 한지 수채. 김유정풍 향토 담채의 단순·가독 우선.
// (그라디언트 id 는 dbo- 프리픽스 고정 — 동일 정의의 중복은 무해)
const HANJI = '#f2ead8', HANJI_D = '#d8cbab', YELLOW = '#e8c44a'
const SPRING = '#7a9a5a', SOIL = '#8a5a3a', WOOD = '#6b4a2c', WOOD_D = '#412e1a'
const INK = '#33291c', STRAW = '#c8a14e', DUSK = '#c97a4a', STONE = '#7b7e72'
const STONE_D = '#52554a', BRASS = '#c9a14b', BRASS_D = '#82662a'

type Kind =
  // R1 우리집 마당
  | 'roost' | 'jeokbarim' | 'semsong' | 'semlock' | 'gwangjuri'
  | 'jjokji' | 'jangdok' | 'gwanglock' | 'gatedoor'
  // R2 점순네 울안
  | 'credit' | 'calendar' | 'creditlock' | 'salgang' | 'oursalgang'
  | 'henhouse' | 'salganglock' | 'sidedoor'
  // R3 산길 어귀
  | 'stump' | 'toollock' | 'willow' | 'jige' | 'passdoor'
  // R4 동백꽃 산기슭
  | 'cockfight' | 'hodeugi' | 'spicebush' | 'cipherbundle'

const KIND_BY_LABEL: Record<string, Kind> = {
  // R1 우리집 마당
  '홰의 닭들': 'roost',
  '알 적바림': 'jeokbarim',
  '담 밑 아이의 말': 'semsong',
  '닭장 빗장': 'semlock',
  '감자 광주리': 'gwangjuri',
  '장독대 쪽지': 'jjokji',
  '장독 여섯': 'jangdok',
  '광 자물쇠': 'gwanglock',
  '사립문': 'gatedoor',
  // R2 점순네 울안
  '외상 치부': 'credit',
  '기둥의 달력': 'calendar',
  '뒤주 자물쇠': 'creditlock',
  '점순네 살강': 'salgang',
  '담 너머 우리 살강': 'oursalgang',
  '봉당의 씨암탉': 'henhouse',
  '장독대 궤': 'salganglock',
  '뒤란 사잇문': 'sidedoor',
  // R3 산길 어귀
  '그루터기 단면': 'stump',
  '연장궤': 'toollock',
  '버드나무 밑': 'willow',
  '지게와 삭정이': 'jige',
  '고갯길': 'passdoor',
  // R4 동백꽃 산기슭
  '닭싸움': 'cockfight',
  '너럭바위의 호드기': 'hodeugi',
  '노란 동백꽃': 'spicebush',
  '점순의 보퉁이': 'cipherbundle',
}

export const CLUE_KEY_BY_LABEL: Record<string, string> = {
  '홰의 닭들': 'db-roost',
  '알 적바림': 'db-jeokbarim',
  '담 밑 아이의 말': 'db-semsong',
  '감자 광주리': 'db-gwangjuri',
  '장독대 쪽지': 'db-jjokji',
  '장독 여섯': 'db-jangdok',
  '외상 치부': 'db-credit',
  '기둥의 달력': 'db-calendar',
  '점순네 살강': 'db-salgang',
  '담 너머 우리 살강': 'db-oursalgang',
  '그루터기 단면': 'db-stump',
  // 보퉁이를 풀면 잡지 낱장 사이퍼가 열린다 — 광주리 좌표 복선의 회수처.
  '점순의 보퉁이': 'dongbaek-cipher',
}

type P = { open?: boolean; solved?: boolean }
const S = (vb: string, c: JSX.Element) => (
  <svg className="object-art" viewBox={vb} preserveAspectRatio="xMidYMid meet" aria-hidden="true">{c}</svg>
)

/** 공용 그라디언트 정의 */
const Defs = () => (
  <defs>
    <linearGradient id="dboWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#82603a" /><stop offset="55%" stopColor={WOOD} /><stop offset="100%" stopColor={WOOD_D} />
    </linearGradient>
    <linearGradient id="dboHanji" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={HANJI} /><stop offset="100%" stopColor={HANJI_D} />
    </linearGradient>
    <linearGradient id="dboStone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#9a9d90" /><stop offset="60%" stopColor={STONE} /><stop offset="100%" stopColor={STONE_D} />
    </linearGradient>
    <linearGradient id="dboCrock" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6a4630" /><stop offset="55%" stopColor="#4f3220" /><stop offset="100%" stopColor="#2e1d12" />
    </linearGradient>
    <linearGradient id="dboBrass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e7c878" /><stop offset="45%" stopColor={BRASS} /><stop offset="100%" stopColor={BRASS_D} />
    </linearGradient>
    <radialGradient id="dboSun" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stopColor="#fff0b8" stopOpacity="0.7" /><stop offset="100%" stopColor="#fff0b8" stopOpacity="0" />
    </radialGradient>
  </defs>
)

/** 놋 장석 못 */
const Stud = ({ x, y, r = 1.6 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={BRASS_D} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.42} fill="#efd9a0" opacity="0.85" />
  </g>
)

/** 해정 체크 표 */
const Check = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path d={`M${x - 6 * s} ${y} l${4.6 * s} ${5.4 * s} l${8 * s} -${10 * s}`} fill="none"
    stroke="#7aa05a" strokeWidth={2.6 * s} strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
)

/** 다이얼 창 줄 — solved: 봄빛 채움 */
const Windows = ({ xs, y, w = 12, h = 18, solved, glyphs }: { xs: number[]; y: number; w?: number; h?: number; solved?: boolean; glyphs?: string[] }) => (
  <g>
    {xs.map((x, i) => (
      <g key={i}>
        <rect x={x} y={y} width={w} height={h} rx="2" fill={WOOD_D} stroke={BRASS_D} strokeWidth="1" />
        <rect x={x + 1.2} y={y + 1.2} width={w - 2.4} height={h * 0.26} rx="1.2" fill="#fff0d0" opacity="0.1" />
        {solved
          ? <rect x={x + 1.2} y={y + 1.2} width={w - 2.4} height={h - 2.4} rx="1.4" fill={YELLOW} opacity="0.32" />
          : null}
        {solved && glyphs?.[i] && (
          <text x={x + w / 2} y={y + h / 2 + h * 0.18} textAnchor="middle" fontSize={h * 0.52}
            fontFamily="serif" fill="#5e4a24">{glyphs[i]}</text>
        )}
      </g>
    ))}
  </g>
)

/** 닭 한 마리 — 무늬+형태 이중 식별(색각 보조). kind: 점박이/검둥이/노랑이/흰둥이 */
const Hen = ({ x, y, kind }: { x: number; y: number; kind: 'spot' | 'dark' | 'yellow' | 'white' }) => {
  const body = { spot: '#c79a5e', dark: '#4a3a2c', yellow: YELLOW, white: '#efe6d2' }[kind]
  const comb = kind === 'spot' ? 6 : kind === 'white' ? 2.6 : 4 // 점박이=큰 볏 · 흰둥이=작은 볏
  const tail = kind === 'dark' ? 6 : kind === 'yellow' ? 16 : 11 // 검둥이=짧은 꼬리 · 노랑이=긴 꼬리
  return (
    <g>
      {/* 꼬리 — 형태 신호 */}
      <path d={`M${x + 7} ${y - 2} q${tail * 0.7} -${tail * 0.5} ${tail} ${tail * 0.4}`}
        fill="none" stroke={body} strokeWidth="4" strokeLinecap="round" />
      {/* 몸통 */}
      <ellipse cx={x} cy={y + 1} rx="9" ry="7" fill={body} stroke="#3a2c1c" strokeWidth="0.8" />
      {/* 점박이 점무늬 */}
      {kind === 'spot' && [[-3, -1], [2, 2], [4, -2], [-1, 3]].map(([dx, dy], i) =>
        <circle key={i} cx={x + dx} cy={y + 1 + dy} r="1.1" fill="#5e4632" />)}
      {/* 머리 + 볏 */}
      <circle cx={x - 8} cy={y - 5} r="3.4" fill={body} stroke="#3a2c1c" strokeWidth="0.7" />
      <path d={`M${x - 10} ${y - 8} q1.5 -${comb} 4 0 z`} fill={DUSK} stroke="#8a3c20" strokeWidth="0.5" />
      <path d={`M${x - 11} ${y - 5} l-3 1 l3 1 z`} fill={DUSK} />
      <circle cx={x - 9} cy={y - 5} r="0.7" fill={INK} />
      {/* 다리 */}
      <path d={`M${x - 2} ${y + 7} v4 M${x + 2} ${y + 7} v4`} stroke="#8a6a3a" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  )
}

/* ───────────────────────── R1 우리집 마당 ───────────────────────── */

/** 홰의 닭들 — 자리 다섯, 맨 왼쪽(빈 홰 머리) 강조 + 암탉 넷 이중 식별 */
const Roost = (_: P) => S('0 0 156 84', (
  <g>
    <Defs />
    {/* 홰 가로대 + 받침 */}
    <rect x="6" y="50" width="144" height="5" rx="2.4" fill="url(#dboWood)" />
    <rect x="12" y="55" width="4" height="24" fill={WOOD_D} /><rect x="140" y="55" width="4" height="24" fill={WOOD_D} />
    {/* 다섯 자리 — 1째(빈) 강조 */}
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 22 + i * 28
      return <line key={i} x1={x} y1="50" x2={x} y2="44" stroke={WOOD_D} strokeWidth="1.2" opacity="0.6" />
    })}
    {/* 빈 홰 머리 — 점선 자리표 + "비었음" */}
    <g>
      <ellipse cx="22" cy="46" rx="11" ry="9" fill="none" stroke={DUSK} strokeWidth="1.6" strokeDasharray="3 2.4" />
      <text x="22" y="74" textAnchor="middle" fontSize="6.4" fontFamily="serif" fill={DUSK}>빈 자리</text>
      <text x="22" y="38" textAnchor="middle" fontSize="6" fontFamily="serif" fill="#8a6a3a">1</text>
    </g>
    {/* 암탉 넷 */}
    {([['spot', '점박이'], ['dark', '검둥이'], ['yellow', '노랑이'], ['white', '흰둥이']] as const).map(([k, name], i) => {
      const x = 50 + i * 28
      return (
        <g key={i}>
          <Hen x={x} y={42} kind={k} />
          <text x={x} y="74" textAnchor="middle" fontSize="6" fontFamily="serif" fill={INK}>{name}</text>
          <text x={x} y="38" textAnchor="middle" fontSize="6" fontFamily="serif" fill="#8a6a3a">{i + 2}</text>
        </g>
      )
    })}
  </g>
))

/** 알 적바림 — 닭장 기둥 종이, 어미별 알 수 4줄 */
const Jeokbarim = (_: P) => S('0 0 84 100', (
  <g transform="rotate(-2 42 50)">
    <Defs />
    {/* 닭장 기둥 + 못박은 종이 */}
    <rect x="8" y="6" width="6" height="90" fill="url(#dboWood)" />
    <path d="M19 13 h58 v74 h-58 z" fill="#2e1d12" opacity="0.3" transform="translate(1.4 1.4)" />
    <rect x="18" y="12" width="58" height="74" rx="1.6" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="1.2" />
    <Stud x={47} y={16} r={1.4} />
    <text x="47" y="26" textAnchor="middle" fontSize="6.4" fontFamily="serif" fill="#6a5436">알 적바림</text>
    <line x1="24" y1="29" x2="70" y2="29" stroke="#b29c70" strokeWidth="0.8" opacity="0.7" />
    {[['흰둥이', '3'], ['점박이', '8'], ['노랑이', '6'], ['검둥이', '1']].map(([name, n], r) => (
      <g key={r}>
        <text x="27" y={42 + r * 13} fontSize="7" fontFamily="serif" fill={INK}>{name}</text>
        <text x="66" y={42 + r * 13} textAnchor="end" fontSize="8.4" fontFamily="serif" fontWeight="700" fill={SOIL}>{n}</text>
      </g>
    ))}
  </g>
))

/** 담 밑 아이의 말 — 담 너머 빼꼼한 아이 + 셈노래 낙서 */
const Semsong = (_: P) => S('0 0 112 84', (
  <g>
    <Defs />
    {/* 토담 + 기와 마루 */}
    <rect x="4" y="34" width="104" height="46" fill="#b29a72" stroke="#7a6444" strokeWidth="1.4" />
    <path d="M0 34 q14 -6 28 0 q14 -6 28 0 q14 -6 28 0 q14 -6 28 0 v-4 q-14 -6 -28 0 q-14 -6 -28 0 q-14 -6 -28 0 q-14 -6 -28 0 z"
      fill="#6e6258" stroke="#4a4138" strokeWidth="0.9" />
    {/* 담 너머 빼꼼한 아이 — 머리만 */}
    <g transform="translate(82 0)">
      <circle cx="0" cy="26" r="8" fill="#caa57c" stroke="#6a4a2c" strokeWidth="0.9" />
      <path d="M-8 22 q8 -10 16 0 q-2 -8 -8 -8 q-6 0 -8 8 z" fill="#3a2c1c" />
      <circle cx="-3" cy="26" r="0.9" fill={INK} /><circle cx="3" cy="26" r="0.9" fill={INK} />
      <path d="M-3 30 q3 2 6 0" stroke="#7a4a2c" strokeWidth="0.8" fill="none" />
    </g>
    {/* 담벼락 셈노래 낙서 — 분필 글씨 */}
    {['하나는 홰', '둘은 모이', '셋은 깃', '넷에 샌다'].map((t, i) => (
      <text key={i} x={12} y={48 + i * 8} fontSize="6.2" fontFamily="serif" fill="#f4ecd6" opacity="0.92">{t}</text>
    ))}
    <text x="12" y="78" fontSize="5.2" fontFamily="serif" fill="#e8dcc0" opacity="0.8">— 끝에 닿으면 처음부터</text>
  </g>
))

/** 감자 광주리 — 광주리 + 감자 셋 + 보자기 귀퉁이 숯글씨 쌍수(비강조) */
const Gwangjuri = (_: P) => S('0 0 104 84', (
  <g>
    <Defs />
    {/* 광주리 — 짚 결 */}
    <path d="M14 38 q38 -10 76 0 l-8 36 q-30 7 -60 0 z" fill={STRAW} stroke="#9a7a36" strokeWidth="1.6" />
    {[22, 36, 50, 64, 78].map((x) => <path key={x} d={`M${x} 39 l-3 33`} stroke="#9a7a36" strokeWidth="0.8" opacity="0.6" />)}
    <path d="M14 38 q38 9 76 0" fill="none" stroke="#9a7a36" strokeWidth="1.2" opacity="0.7" />
    {/* 감자 세 알 */}
    {[[36, 36], [52, 32], [66, 37]].map(([cx, cy], i) => (
      <g key={i}>
        <ellipse cx={cx} cy={cy} rx="9" ry="7" fill="#b89a6a" stroke="#7a5a36" strokeWidth="0.9" />
        <circle cx={cx! - 2} cy={cy! - 1} r="0.8" fill="#6a4a2c" /><circle cx={cx! + 3} cy={cy! + 2} r="0.8" fill="#6a4a2c" />
      </g>
    ))}
    {/* 보자기 귀퉁이 + 숯글씨 쌍수(비강조) */}
    <path d="M70 60 l24 6 l-6 16 l-22 -4 z" fill="#cdbfe0" opacity="0.5" stroke="#9a8aa6" strokeWidth="0.8" />
    <text x="74" y="70" fontSize="6" fontFamily="serif" fill="#4a3a2c" opacity="0.85">16:1</text>
    <text x="74" y="78" fontSize="6" fontFamily="serif" fill="#4a3a2c" opacity="0.85">20:2</text>
  </g>
))

/** 장독대 쪽지 — 장독 사이 꽂힌 비뚤거리는 언문 쪽지 */
const Jjokji = (_: P) => S('0 0 84 96', (
  <g transform="rotate(4 42 48)">
    <Defs />
    {/* 꽂힌 쪽지 */}
    <path d="M15 11 h54 l4 7 v54 l-6 5 H19 l-3 -6 z" fill="#2e1d12" opacity="0.3" transform="translate(1.4 1.4)" />
    <path d="M15 11 h54 l4 7 v54 l-6 5 H19 l-3 -6 z" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="1.1" />
    {['첫째 — 제일 큰 독', '둘째 — 뚜껑 연 독', '셋째 — 금줄 두른 독', '넷째 — 아가리 넓은 독'].map((t, i) => (
      <text key={i} x="22" y={26 + i * 12} fontSize="6" fontFamily="serif" fill={INK}>{t}</text>
    ))}
    <text x="64" y="78" textAnchor="end" fontSize="6.4" fontFamily="serif" fontStyle="italic" fill={DUSK}>— 미운 점순이</text>
  </g>
))

/** 장독 여섯 — 크기 제각각, 닫힌뚜껑·금줄없음·목단지 식별 가능 + 어깨 분필 됫수 */
const Jangdok = (_: P) => S('0 0 168 88', (
  <g>
    <Defs />
    <ellipse cx="84" cy="82" rx="80" ry="5" fill="#6a4a2c" opacity="0.25" />
    {/* fixture db-jangdok: 큰독5 · 목단지8 · 중두리9(뚜껑닫힘) · 바탱이1(금줄없음) · 항아리6 · 단지3 */}
    {[
      { rx: 22, ry: 27, chalk: '5', lid: false, ring: true, narrow: false, name: '큰독' },
      { rx: 12, ry: 26, chalk: '8', lid: false, ring: true, narrow: true, name: '목단지' },
      { rx: 18, ry: 22, chalk: '9', lid: true, ring: true, narrow: false, name: '중두리' },
      { rx: 17, ry: 19, chalk: '1', lid: false, ring: false, narrow: false, name: '바탱이' },
      { rx: 15, ry: 17, chalk: '6', lid: false, ring: true, narrow: false, name: '항아리' },
      { rx: 11, ry: 13, chalk: '3', lid: false, ring: true, narrow: false, name: '단지' },
    ].map(({ rx, ry, chalk, lid, ring, narrow, name }, i) => {
      const cx = 24 + i * 27, mouth = narrow ? rx * 0.42 : rx * 0.72, by = 78
      const top = by - ry * 2
      return (
        <g key={i}>
          {/* 독 몸통 */}
          <path d={`M${cx - rx} ${top + ry * 0.5}
            q0 -${ry * 0.5} ${rx} -${ry * 0.5}
            q${rx} 0 ${rx} ${ry * 0.5}
            q${rx * 0.4} ${ry} -${rx * 0.5} ${ry * 1.5}
            q-${rx * 0.5} ${ry * 0.5} -${rx} 0
            q-${rx * 0.9} -${ry * 0.5} -${rx * 0.5} -${ry * 1.5} z`}
            fill="url(#dboCrock)" stroke="#241509" strokeWidth="1.2" />
          {/* 아가리 — 좁은/넓은 */}
          <ellipse cx={cx} cy={top} rx={mouth} ry={mouth * 0.32} fill="#1c1108" stroke="#241509" strokeWidth="1" />
          {/* 뚜껑 닫힘 식별 */}
          {lid && <ellipse cx={cx} cy={top - 2} rx={mouth + 2} ry={mouth * 0.4} fill="#5a3a24" stroke="#241509" strokeWidth="1" />}
          {/* 금줄(새끼줄 + 한지) 식별 — 없는 독은 비표시 */}
          {ring && (
            <g>
              <path d={`M${cx - rx} ${top + ry * 0.9} q${rx} ${ry * 0.4} ${rx * 2} 0`} fill="none" stroke="#caa14a" strokeWidth="2" />
              <rect x={cx - 3} y={top + ry * 0.7} width="6" height="5" fill="#f2ead8" stroke="#caa14a" strokeWidth="0.6" />
            </g>
          )}
          {/* 어깨 분필 됫수 */}
          <text x={cx} y={top + ry * 0.65} textAnchor="middle" fontSize="9" fontFamily="serif" fontWeight="700" fill="#f4ecd6" opacity="0.95">{chalk}</text>
          <text x={cx} y={by + 7} textAnchor="middle" fontSize="5.2" fontFamily="serif" fill="#6a5436">{name}</text>
        </g>
      )
    })}
  </g>
))

/** 사립문 — 싸리 엮은 마당문. 열림: 점순네로 난 봄길 */
const GateDoor = ({ open }: P) => S('0 0 80 110', (
  <g>
    <Defs />
    <rect x="6" y="6" width="68" height="100" rx="3" fill="#2e1d12" opacity="0.35" />
    {/* 흙담 양쪽 + 초가 처마 */}
    <rect x="4" y="20" width="12" height="86" fill="#b29a72" stroke="#7a6444" strokeWidth="1.2" />
    <rect x="64" y="20" width="12" height="86" fill="#b29a72" stroke="#7a6444" strokeWidth="1.2" />
    <path d="M2 22 q38 -12 76 0 v-6 q-38 -12 -76 0 z" fill={STRAW} stroke="#9a7a36" strokeWidth="1" />
    {open ? (
      <g>
        {/* 열린 사립 — 봄 산길 */}
        <path d="M18 28 h44 v78 h-44 z" fill={SPRING} opacity="0.55" />
        <path d="M30 106 q8 -42 9 -70 q1 28 9 70 z" fill="#8a7a4a" opacity="0.7" />
        <ellipse cx="40" cy="40" rx="13" ry="8" fill="#fff3c4" opacity="0.4" />
        {/* 젖혀진 싸리짝 */}
        <path d="M18 28 l11 6 v72 l-11 0 z" fill={STRAW} stroke="#9a7a36" strokeWidth="1" />
        {[34, 42, 50].map((y) => <line key={y} x1="18" y1={y} x2="29" y2={y + 3} stroke="#9a7a36" strokeWidth="0.7" />)}
      </g>
    ) : (
      <g>
        {/* 닫힌 싸리짝 — 가로세로 엮음 */}
        <rect x="18" y="28" width="44" height="78" fill="#c4a356" stroke="#9a7a36" strokeWidth="1.4" />
        {[28, 38, 48].map((x) => <line key={x} x1={x} y1="28" x2={x} y2="106" stroke="#9a7a36" strokeWidth="1.4" opacity="0.85" />)}
        {[40, 52, 64, 76, 88, 100].map((y) => <line key={y} x1="18" y1={y} x2="62" y2={y} stroke="#8a6a2c" strokeWidth="1" opacity="0.7" />)}
        <rect x="16" y="62" width="48" height="6" rx="2" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1" />
        <circle cx="40" cy="80" r="5.4" fill="none" stroke={BRASS} strokeWidth="1.6" opacity="0.9" />
        <rect x="38.8" y="80" width="2.4" height="7" rx="1" fill={BRASS} opacity="0.9" />
      </g>
    )}
  </g>
))

/* ───────────────────────── R2 점순네 울안 ───────────────────────── */

/** 외상 치부 — 마루 기둥의 꾸어 먹은 기록 4줄(날짜+숫자 병기) */
const Credit = (_: P) => S('0 0 88 100', (
  <g transform="rotate(-1.5 44 50)">
    <Defs />
    <rect x="6" y="6" width="7" height="90" fill="url(#dboWood)" />
    <path d="M17 11 h62 v78 h-62 z" fill="#2e1d12" opacity="0.3" transform="translate(1.4 1.4)" />
    <rect x="16" y="10" width="62" height="78" rx="1.6" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="1.2" />
    <Stud x={47} y={14} r={1.4} />
    <text x="47" y="24" textAnchor="middle" fontSize="6.4" fontFamily="serif" fill="#6a5436">외상 치부</text>
    <line x1="22" y1="27" x2="72" y2="27" stroke="#b29c70" strokeWidth="0.8" opacity="0.7" />
    {[['초나흘 좁쌀 두 되', '4'], ['열엿새 보리 한 말', '16'], ['스무날 감자 광주리', '20'], ['초여드레 조 닷 되', '8']].map(([t, n], r) => (
      <g key={r}>
        <text x="21" y={40 + r * 13} fontSize="5.6" fontFamily="serif" fill={INK}>{t}</text>
        <text x="73" y={40 + r * 13} textAnchor="end" fontSize="8" fontFamily="serif" fontWeight="700" fill={SOIL}>{n}</text>
      </g>
    ))}
  </g>
))

/** 기둥의 달력 — 한 달 격자, 2·7 끝나는 날 동그라미(닷새장) */
const Calendar = (_: P) => S('0 0 108 96', (
  <g transform="rotate(1.5 54 48)">
    <Defs />
    <path d="M9 7 h90 v82 h-90 z" fill="#2e1d12" opacity="0.3" transform="translate(1.6 1.6)" />
    <rect x="8" y="6" width="90" height="82" rx="2" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="1.2" />
    <text x="53" y="18" textAnchor="middle" fontSize="6.4" fontFamily="serif" fill="#6a5436">한 달 — 닷새마다 장</text>
    {/* 1~30 격자 6열, 장날(2·7 끝) 동그라미 */}
    {Array.from({ length: 30 }).map((_, i) => {
      const d = i + 1, col = i % 6, row = Math.floor(i / 6)
      const x = 18 + col * 14, y = 30 + row * 12, market = d % 5 === 2
      return (
        <g key={i}>
          {market && <circle cx={x} cy={y - 2} r="6.2" fill="none" stroke={DUSK} strokeWidth="1.4" />}
          <text x={x} y={y} textAnchor="middle" fontSize="6.4" fontFamily="serif"
            fill={market ? SOIL : INK} fontWeight={market ? '700' : '400'}>{d}</text>
          {market && <text x={x} y={y + 8} textAnchor="middle" fontSize="3.6" fontFamily="serif" fill={DUSK}>장</text>}
        </g>
      )
    })}
  </g>
))

/** 점순네 살강 — 세간 여덟 점 + 값표 한 자리 */
const Salgang = (_: P) => S('0 0 152 88', (
  <g>
    <Defs />
    {/* 시렁 두 단 */}
    <rect x="6" y="40" width="140" height="4" fill="url(#dboWood)" />
    <rect x="6" y="76" width="140" height="4" fill="url(#dboWood)" />
    <rect x="8" y="4" width="3" height="78" fill={WOOD_D} /><rect x="141" y="4" width="3" height="78" fill={WOOD_D} />
    {/* fixture db-salgang: 사기병4·무쇠솥2·뚝배기8·옹배기7·채반1·함지5·됫박6·바가지9 */}
    {[
      { name: '사기병', v: '4', shape: 'bottle' }, { name: '무쇠솥', v: '2', shape: 'pot' },
      { name: '뚝배기', v: '8', shape: 'bowl' }, { name: '옹배기', v: '7', shape: 'wide' },
      { name: '채반', v: '1', shape: 'tray' }, { name: '함지', v: '5', shape: 'trough' },
      { name: '됫박', v: '6', shape: 'measure' }, { name: '바가지', v: '9', shape: 'gourd' },
    ].map(({ name, v, shape }, i) => {
      const x = 22 + (i % 4) * 35, by = i < 4 ? 40 : 76
      return (
        <g key={i}>
          <Vessel cx={x} by={by} shape={shape} />
          <text x={x} y={by - 18} textAnchor="middle" fontSize="6" fontFamily="serif" fill={INK}>{name}</text>
          {/* 값표 종이 */}
          <rect x={x - 5} y={by - 13} width="10" height="8" rx="1" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="0.6" />
          <text x={x} y={by - 7} textAnchor="middle" fontSize="6.4" fontFamily="serif" fontWeight="700" fill={SOIL}>{v}</text>
        </g>
      )
    })}
  </g>
))

/** 살강 세간 실루엣 한 점 — 꼴이 크게 다른 8형 */
const Vessel = ({ cx, by, shape }: { cx: number; by: number; shape: string }) => {
  const fill = '#6a5440', stroke = '#3a2c1c'
  switch (shape) {
    case 'bottle': return <path d={`M${cx - 2} ${by - 4} v-4 h4 v4 q4 1 4 4 v4 q0 2 -6 2 q-6 0 -6 -2 v-4 q0 -3 4 -4 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'pot': return <g><ellipse cx={cx} cy={by - 5} rx="8" ry="5" fill={fill} stroke={stroke} strokeWidth="0.8" /><path d={`M${cx - 8} ${by - 6} h-2 M${cx + 8} ${by - 6} h2`} stroke={stroke} strokeWidth="1" /></g>
    case 'bowl': return <path d={`M${cx - 6} ${by - 8} q6 3 12 0 q-1 6 -6 6 q-5 0 -6 -6 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'wide': return <path d={`M${cx - 8} ${by - 9} q8 4 16 0 q-2 7 -8 7 q-6 0 -8 -7 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'tray': return <g><ellipse cx={cx} cy={by - 4} rx="9" ry="3" fill={fill} stroke={stroke} strokeWidth="0.8" />{[-5, 0, 5].map((d) => <line key={d} x1={cx + d} y1={by - 6} x2={cx + d} y2={by - 2} stroke={stroke} strokeWidth="0.5" />)}</g>
    case 'trough': return <path d={`M${cx - 9} ${by - 9} h18 l-2 9 h-14 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'measure': return <path d={`M${cx - 6} ${by - 9} h12 l-1.5 9 h-9 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'gourd': return <path d={`M${cx - 7} ${by - 7} q7 5 14 0 q-1 6 -7 6 q-6 0 -7 -6 z`} fill="#b89a6a" stroke="#7a5a36" strokeWidth="0.8" />
    case 'jar': return <path d={`M${cx - 5} ${by - 10} q5 -2 10 0 q3 5 -1 9 q-4 2 -8 0 q-4 -4 -1 -9 z`} fill={fill} stroke={stroke} strokeWidth="0.8" />
    case 'dipper': return <g><ellipse cx={cx} cy={by - 6} rx="6" ry="4" fill={fill} stroke={stroke} strokeWidth="0.8" /><line x1={cx + 5} y1={by - 7} x2={cx + 10} y2={by - 11} stroke={stroke} strokeWidth="1.4" strokeLinecap="round" /></g>
    default: return <ellipse cx={cx} cy={by - 6} rx="7" ry="5" fill={fill} stroke={stroke} strokeWidth="0.8" />
  }
}

/** 담 너머 우리 살강 — 초라한 세간 여섯 점(값표 없음) */
const OurSalgang = (_: P) => S('0 0 120 88', (
  <g>
    <Defs />
    {/* 낮은 담 너머 */}
    <rect x="2" y="60" width="116" height="24" fill="#b29a72" stroke="#7a6444" strokeWidth="1.2" opacity="0.85" />
    <path d="M0 60 q15 -5 30 0 q15 -5 30 0 q15 -5 30 0 q15 -5 30 0 v-3 q-15 -5 -30 0 q-15 -5 -30 0 q-15 -5 -30 0 q-15 -5 -30 0 z" fill="#6e6258" />
    {/* 시렁 + 세간 여섯 — 이름표만, 값표 없음 */}
    <rect x="8" y="50" width="104" height="3.4" fill="url(#dboWood)" />
    {[
      { name: '무쇠솥', shape: 'pot' }, { name: '옹배기', shape: 'wide' }, { name: '남박', shape: 'bowl' },
      { name: '함지', shape: 'trough' }, { name: '표주박', shape: 'gourd' }, { name: '바가지', shape: 'gourd' },
    ].map(({ name, shape }, i) => {
      const x = 18 + i * 17, by = 50
      return (
        <g key={i}>
          <g transform="scale(0.82)" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Vessel cx={x / 0.82} by={by / 0.82} shape={shape} />
          </g>
          <text x={x} y={by - 14} textAnchor="middle" fontSize="4.8" fontFamily="serif" fill={INK}>{name}</text>
        </g>
      )
    })}
    <text x="60" y="78" textAnchor="middle" fontSize="6" fontFamily="serif" fontStyle="italic" fill="#6a5436">— 그게 전부다</text>
  </g>
))

/** 봉당의 씨암탉 — 묶여 풀죽은 우리 씨암탉 */
const HenHouse = (_: P) => S('0 0 96 84', (
  <g>
    <Defs />
    {/* 봉당 흙바닥 + 말뚝 */}
    <ellipse cx="48" cy="74" rx="42" ry="6" fill={SOIL} opacity="0.3" />
    <rect x="74" y="40" width="4" height="34" fill="url(#dboWood)" />
    {/* 묶은 새끼줄 */}
    <path d="M76 50 q-18 6 -28 14" stroke={STRAW} strokeWidth="1.6" fill="none" strokeDasharray="3 2" />
    {/* 풀죽은 씨암탉 — 고개 숙임 */}
    <g transform="translate(40 44)">
      <path d="M9 0 q11 -4 18 6" fill="none" stroke="#c79a5e" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="0" cy="6" rx="15" ry="11" fill="#caa066" stroke="#7a5a36" strokeWidth="1" />
      {/* 점박이 무늬 약간 */}
      {[[-5, 2], [3, -2], [6, 4]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={6 + dy} r="1.2" fill="#7a5836" />)}
      {/* 숙인 머리 */}
      <circle cx="-14" cy="12" r="5" fill="#caa066" stroke="#7a5a36" strokeWidth="0.9" />
      <path d="M-16 8 q1 -4 4 0 z" fill={DUSK} />
      <path d="M-18 12 l-4 1 l4 1 z" fill={DUSK} />
      <circle cx="-15" cy="12" r="0.9" fill={INK} />
      <path d="M-3 17 v6 M3 17 v6" stroke="#8a6a3a" strokeWidth="1.4" strokeLinecap="round" />
    </g>
    <text x="48" y="80" textAnchor="middle" fontSize="5.6" fontFamily="serif" fill="#6a5436">우리 씨암탉</text>
  </g>
))

/** 사잇문 — 뒤란 산기슭으로 난 판문. 열림: 오후빛 산길 */
const SideDoor = ({ open }: P) => S('0 0 76 110', (
  <g>
    <Defs />
    <rect x="7" y="5" width="64" height="101" rx="3" fill="#2e1d12" opacity="0.35" />
    {/* 흙담 + 짚 이엉 */}
    <rect x="6" y="16" width="64" height="90" fill="#b29a72" stroke="#7a6444" strokeWidth="1.4" />
    <path d="M2 16 q18 -8 36 0 q18 -8 36 0 v-4 q-18 -8 -36 0 q-18 -8 -36 0 z" fill={STRAW} stroke="#9a7a36" strokeWidth="1" />
    {open ? (
      <g>
        <path d="M16 30 h44 v76 h-44 z" fill={SPRING} opacity="0.5" />
        <path d="M30 106 q8 -40 9 -66 q1 26 9 66 z" fill="#8a7a4a" opacity="0.7" />
        <ellipse cx="38" cy="42" rx="13" ry="8" fill="#fff3c4" opacity="0.35" />
        <path d="M16 30 l12 6 v70 l-12 0 z" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1" />
      </g>
    ) : (
      <g>
        <rect x="16" y="30" width="44" height="76" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.4" />
        {[28, 38, 48].map((x) => <line key={x} x1={x} y1="32" x2={x} y2="104" stroke={WOOD_D} strokeWidth="1" opacity="0.7" />)}
        <rect x="14" y="60" width="48" height="6" rx="2" fill={STONE} stroke={STONE_D} strokeWidth="1" />
        <Stud x={20} y={63} /><Stud x={56} y={63} />
        <circle cx="38" cy="80" r="5.4" fill="none" stroke={BRASS} strokeWidth="1.6" opacity="0.9" />
        <rect x="36.8" y="80" width="2.4" height="7" rx="1" fill={BRASS} opacity="0.9" />
      </g>
    )}
  </g>
))

/* ───────────────────────── R3 산길 어귀 ───────────────────────── */

/** 그루터기 단면 — 동심 나이테 + 반경 다른 새김 넷(속엣것=옛날) */
const Stump = (_: P) => S('0 0 104 100', (
  <g>
    <Defs />
    {/* 옆면 흙 + 단면 */}
    <ellipse cx="52" cy="88" rx="46" ry="9" fill={SOIL} opacity="0.3" />
    <path d="M8 50 q44 14 88 0 v22 q-44 14 -88 0 z" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.4" />
    <ellipse cx="52" cy="50" rx="44" ry="20" fill="#a88456" stroke="#6a4a2c" strokeWidth="1.6" />
    {/* 동심 나이테 */}
    {[36, 29, 22, 15, 8].map((rx, i) => (
      <ellipse key={i} cx="52" cy="50" rx={rx} ry={rx * 0.45} fill="none" stroke="#7a5a36" strokeWidth={i % 2 ? 0.8 : 1.2} opacity="0.75" />
    ))}
    {/* fixture db-stump: 반경1 옹이7 · 반경2 송진4 · 반경3 도끼2 · 반경4 새김1 */}
    {[
      { r: 5, n: '7', tag: '옹이' }, { r: 18, n: '4', tag: '송진' },
      { r: 30, n: '2', tag: '도끼' }, { r: 41, n: '1', tag: '새김' },
    ].map(({ r, n, tag }, i) => {
      const ang = [-65, 30, 150, -120][i] * (Math.PI / 180)
      const x = 52 + r * Math.cos(ang), y = 50 + r * 0.45 * Math.sin(ang)
      return (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#4a3220" opacity="0.85" />
          <text x={x} y={y + 2.4} textAnchor="middle" fontSize="7.4" fontFamily="serif" fontWeight="700" fill={HANJI}>{n}</text>
          <text x={x} y={y + 11} textAnchor="middle" fontSize="4.2" fontFamily="serif" fill="#3a2c1c">{tag}</text>
        </g>
      )
    })}
    <text x="52" y="50" textAnchor="middle" fontSize="3.8" fontFamily="serif" fill="#5a3a24">속</text>
  </g>
))

/** 버드나무 밑 — 대팻밥 + 비튼 껍질(호드기 깎은 자리) */
const Willow = (_: P) => S('0 0 96 84', (
  <g>
    <Defs />
    {/* 버드나무 둥치 + 늘어진 가지 */}
    <path d="M64 8 q8 30 4 70" fill="none" stroke="url(#dboWood)" strokeWidth="9" strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${60 + i * 4} ${14 + i * 3} q-${10 + i * 4} ${24 + i * 6} -${6 + i * 3} ${44 + i * 4}`}
        fill="none" stroke={SPRING} strokeWidth="1.4" opacity="0.85" />
    ))}
    {/* 비튼 껍질 — 호드기 재료 */}
    <path d="M16 54 q14 -6 22 2 q-6 8 -14 6 q-8 -2 -8 -8 z" fill="#9a7a4a" stroke="#6a4a2c" strokeWidth="1" />
    <path d="M18 56 q12 0 18 4" stroke="#6a4a2c" strokeWidth="0.7" fill="none" opacity="0.7" />
    {/* 대팻밥 흩어짐 */}
    {[[14, 70], [24, 74], [34, 68], [44, 73], [10, 64]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} q4 -3 8 0 q-4 3 -8 0 z`} fill={STRAW} stroke="#9a7a36" strokeWidth="0.5" opacity="0.9" />
    ))}
    <text x="48" y="80" textAnchor="middle" fontSize="5.4" fontFamily="serif" fill="#6a5436">호드기 깎은 자리</text>
  </g>
))

/** 지게와 삭정이 — 지게에 얹힌 솔 삭정이 */
const Jige = (_: P) => S('0 0 88 104', (
  <g>
    <Defs />
    {/* 지게 두 다리 + 가로대 */}
    <path d="M28 18 L20 96 M60 18 L68 96" stroke="url(#dboWood)" strokeWidth="5" strokeLinecap="round" />
    {[34, 52, 70].map((y) => <line key={y} x1="26" y1={y} x2="62" y2={y} stroke={WOOD} strokeWidth="3.4" strokeLinecap="round" />)}
    {/* 지게 등태 */}
    <path d="M30 60 q14 8 28 0 v10 q-14 8 -28 0 z" fill={STRAW} opacity="0.7" stroke="#9a7a36" strokeWidth="0.8" />
    {/* 삭정이 다발 */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${18 + i * 5} 16 q${4 - i} -10 ${8 - i * 2} -2`} fill="none" stroke="#6a5230" strokeWidth="1.8" strokeLinecap="round" />
    ))}
    <path d="M16 14 q30 -6 56 2" fill="none" stroke="#5a4628" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
    {/* 지게 작대기 */}
    <line x1="74" y1="40" x2="80" y2="98" stroke={WOOD_D} strokeWidth="2.4" strokeLinecap="round" />
  </g>
))

/** 고갯길 — 산마루로 난 흙길. 열림: 해질녘 능선 */
const PassDoor = ({ open }: P) => S('0 0 80 110', (
  <g>
    <Defs />
    {/* 양쪽 산자락 */}
    <path d="M0 106 V40 q20 -28 30 -2 V106 z" fill={SPRING} opacity={open ? 0.5 : 0.7} stroke="#5a7a3a" strokeWidth="1" />
    <path d="M80 106 V40 q-20 -28 -30 -2 V106 z" fill={SPRING} opacity={open ? 0.5 : 0.7} stroke="#5a7a3a" strokeWidth="1" />
    {open ? (
      <g>
        {/* 열린 고갯길 — 해질녘 능선 너머 */}
        <path d="M28 106 q12 -50 12 -70 q0 20 12 70 z" fill="#a88a5a" opacity="0.85" />
        <path d="M16 50 q24 -16 48 0" fill="none" stroke={DUSK} strokeWidth="1.4" opacity="0.6" />
        <circle cx="40" cy="40" r="8" fill={YELLOW} opacity="0.9" />
        <circle cx="40" cy="40" r="14" fill="url(#dboSun)" />
        <path d="M14 48 q26 10 52 0" stroke={DUSK} strokeWidth="2" fill="none" opacity="0.4" />
      </g>
    ) : (
      <g>
        {/* 막힌 고개 — 통나무 빗장 */}
        <path d="M16 56 V104 q24 6 48 0 V56 q-24 -10 -48 0 z" fill="#7a6a52" opacity="0.7" />
        <rect x="14" y="62" width="52" height="7" rx="3.4" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.2" />
        <rect x="14" y="78" width="52" height="7" rx="3.4" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.2" />
        <circle cx="40" cy="73" r="5" fill="none" stroke={BRASS} strokeWidth="1.6" opacity="0.9" />
        <rect x="38.8" y="73" width="2.4" height="6" rx="1" fill={BRASS} opacity="0.9" />
        {/* 산그늘 */}
        <path d="M0 0 h80 v40 q-40 -16 -80 0 z" fill="#23281e" opacity="0.18" />
      </g>
    )}
  </g>
))

/* ───────────────────────── R4 동백꽃 산기슭 ───────────────────────── */

/** 닭싸움 — 엉킨 두 수탉(큰/작) + 흩날리는 깃털 */
const Cockfight = (_: P) => S('0 0 132 88', (
  <g>
    <Defs />
    <ellipse cx="66" cy="80" rx="58" ry="6" fill={SOIL} opacity="0.25" />
    {/* 점순네 큰 수탉 — 왼쪽, 위에서 누름 */}
    <g transform="translate(42 38)">
      <path d="M14 -6 q16 -8 26 6" fill="none" stroke="#5a3a24" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="0" cy="4" rx="18" ry="13" fill="#7a5236" stroke="#3a2415" strokeWidth="1.2" />
      <circle cx="-16" cy="-6" r="7" fill="#7a5236" stroke="#3a2415" strokeWidth="1" />
      <path d="M-22 -12 q2 -8 6 0 q3 -7 6 0 q3 -6 5 0 z" fill={DUSK} stroke="#8a3c20" strokeWidth="0.6" />
      <path d="M-24 -6 l-5 1 l5 2 z" fill={DUSK} />
      <circle cx="-17" cy="-6" r="1" fill={INK} />
      <path d="M-6 16 v8 M2 16 v8" stroke="#8a6a3a" strokeWidth="1.8" strokeLinecap="round" />
    </g>
    {/* 우리 수탉 — 오른쪽, 눌려 빈사 */}
    <g transform="translate(86 50)">
      <path d="M-12 -2 q-12 -2 -20 4" fill="none" stroke="#8a6a40" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="0" cy="2" rx="14" ry="9" fill="#a8845a" stroke="#5a4228" strokeWidth="1" opacity="0.92" />
      <circle cx="13" cy="-4" r="5.4" fill="#a8845a" stroke="#5a4228" strokeWidth="0.9" />
      <path d="M11 -9 q1.5 -5 4 0 z" fill={DUSK} />
      <path d="M17 -4 l4 1 l-4 1 z" fill={DUSK} />
      {/* 면두 선혈 */}
      <circle cx="13" cy="-9" r="1.4" fill="#b8362a" />
      <path d="M13 -4 q1 4 0 7" stroke="#b8362a" strokeWidth="0.9" fill="none" opacity="0.8" />
      <circle cx="14" cy="-4" r="0.8" fill={INK} />
    </g>
    {/* 흩날리는 깃털 */}
    {[[24, 22], [110, 18], [66, 14], [98, 60]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} q5 -4 9 1 q-4 5 -9 -1 z`} fill="#c8a878" stroke="#9a7a4a" strokeWidth="0.5" opacity="0.8" transform={`rotate(${i * 40 - 20} ${x} ${y})`} />
    ))}
  </g>
))

/** 너럭바위의 호드기 — 너럭바위 위 버들피리 */
const Hodeugi = (_: P) => S('0 0 100 72', (
  <g>
    <Defs />
    {/* 너럭바위 */}
    <path d="M6 38 q18 -10 44 -8 q34 2 44 12 q3 18 -6 26 q-30 6 -54 4 q-22 -2 -30 -8 q-5 -14 2 -18 z"
      fill="url(#dboStone)" stroke="#3a3d34" strokeWidth="1.4" />
    {/* 호드기 — 버들피리, 구멍 여섯 */}
    <g transform="rotate(-8 50 42)">
      <rect x="22" y="38" width="56" height="9" rx="4.5" fill="#8aa05a" stroke="#5a7a3a" strokeWidth="1.2" />
      <rect x="22" y="38" width="56" height="3" rx="1.5" fill="#aac07a" opacity="0.7" />
      {/* 부는 쪽 */}
      <rect x="20" y="39" width="5" height="7" rx="2" fill="#6a8a3a" />
      {[34, 42, 50, 58, 66, 73].map((x) => <circle key={x} cx={x} cy="42.6" r="1.7" fill="#3a4a22" />)}
    </g>
    {/* 아직 물기 — 반짝임 */}
    <circle cx="30" cy="36" r="1.4" fill="#cfe6ea" opacity="0.7" />
    <text x="50" y="66" textAnchor="middle" fontSize="5.4" fontFamily="serif" fill="#3e4138">물기가 마르지 않았다</text>
  </g>
))

/** 노란 동백꽃 — 바윗돌 틈 노란 생강나무 꽃무더기(YELLOW · 빨강 금지) */
const Spicebush = (_: P) => S('0 0 108 80', (
  <g>
    <Defs />
    {/* 바윗돌 무더기 */}
    {[[22, 60, 16], [54, 64, 20], [86, 60, 14]].map(([cx, cy, r], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r! * 0.7} fill="url(#dboStone)" stroke="#3a3d34" strokeWidth="1.2" opacity="0.92" />
    ))}
    {/* 노란 꽃무더기 — 다섯 갈래 잔꽃 여러 송이 */}
    {[[18, 40], [34, 34], [50, 42], [66, 32], [82, 40], [26, 50], [58, 50], [74, 48], [42, 26], [90, 50]].map(([cx, cy], i) => (
      <g key={i} transform={`translate(${cx} ${cy})`}>
        {[0, 72, 144, 216, 288].map((a) => {
          const rad = a * (Math.PI / 180)
          return <ellipse key={a} cx={3.2 * Math.cos(rad)} cy={3.2 * Math.sin(rad)} rx="2.2" ry="1.3" fill={YELLOW}
            stroke="#c9a020" strokeWidth="0.4" transform={`rotate(${a} ${3.2 * Math.cos(rad)} ${3.2 * Math.sin(rad)})`} />
        })}
        <circle cx="0" cy="0" r="1.3" fill="#c98a2a" />
      </g>
    ))}
    {/* 봄 가지 */}
    {[[14, 56], [70, 54]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} q6 -14 12 -22`} stroke="#7a5a36" strokeWidth="1.2" fill="none" opacity="0.7" />
    ))}
  </g>
))

/** 점순의 보퉁이(사이퍼) — 보자기 묶음, solved: 풀려 잡지 낱장 펼쳐짐 */
const CipherBundle = ({ solved }: P) => S('0 0 100 88', (
  <g>
    <Defs />
    {solved ? (
      <g>
        {/* 풀린 보자기 + 잡지 낱장 */}
        <path d="M10 62 q40 14 80 0 l-6 18 q-34 8 -68 0 z" fill="#cdbfe0" opacity="0.55" stroke="#9a8aa6" strokeWidth="1" />
        {[{ x: 24, rot: -10 }, { x: 42, rot: 3 }, { x: 60, rot: -4 }].map(({ x, rot }, i) => (
          <g key={i} transform={`rotate(${rot} ${x + 12} 36)`}>
            <rect x={x} y="14" width="26" height="40" rx="1.4" fill="url(#dboHanji)" stroke="#b29c70" strokeWidth="1.1" />
            {[20, 26, 32, 38, 44].map((y) => <line key={y} x1={x + 3} y1={y} x2={x + 23} y2={y} stroke="#8a7c5c" strokeWidth="0.8" opacity="0.7" />)}
          </g>
        ))}
        <ellipse cx="48" cy="38" rx="40" ry="22" fill="url(#dboSun)" />
        <Check x={50} y={74} s={0.8} />
      </g>
    ) : (
      <g>
        {/* 묶인 보퉁이 — 네 귀 매듭 */}
        <path d="M50 20 q-24 4 -30 28 q-4 24 30 30 q34 -6 30 -30 q-6 -24 -30 -28 z"
          fill="#7a8ac4" stroke="#4a5a8a" strokeWidth="1.6" />
        {/* 보자기 무늬 */}
        <path d="M28 36 h44 M28 52 h44 M50 24 v50" stroke="#5a6aa4" strokeWidth="0.8" opacity="0.5" />
        {/* 네 귀 묶음 */}
        {[[24, 22], [76, 22], [24, 74], [76, 74]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q${x! < 50 ? -8 : 8} -6 ${x! < 50 ? -4 : 4} ${y! < 50 ? -8 : 8}`}
            fill="none" stroke="#4a5a8a" strokeWidth="3" strokeLinecap="round" />
        ))}
        {/* 가운데 매듭 */}
        <circle cx="50" cy="46" r="5" fill="#5a6aa4" stroke="#3a4a7a" strokeWidth="1" />
        <path d="M46 50 l-4 6 M54 50 l4 6" stroke="#4a5a8a" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    )}
  </g>
))

const REGISTRY: Record<Kind, (p: P) => JSX.Element> = {
  roost: Roost, jeokbarim: Jeokbarim, semsong: Semsong, semlock: GwangLock, gwangjuri: Gwangjuri,
  jjokji: Jjokji, jangdok: Jangdok, gwanglock: GwangLock, gatedoor: GateDoor,
  credit: Credit, calendar: Calendar, creditlock: GwangLock, salgang: Salgang, oursalgang: OurSalgang,
  henhouse: HenHouse, salganglock: GwangLock, sidedoor: SideDoor,
  stump: Stump, toollock: ToolLock, willow: Willow, jige: Jige, passdoor: PassDoor,
  cockfight: Cockfight, hodeugi: Hodeugi, spicebush: Spicebush, cipherbundle: CipherBundle,
}

/* ───────────────────────── 자물쇠 4종 (dial 4 + solved 체크) ───────────────────────── */

/** 닭장 빗장 / 광 / 뒤주 / 장독대 궤 — 나무 자물쇠 + 4 다이얼(공용 골격) */
function GwangLock({ solved }: P) { return S('0 0 96 88', (
  <g>
    <Defs />
    <rect x="9" y="17" width="78" height="64" rx="4" fill="#2e1d12" opacity="0.35" transform="translate(1.6 1.6)" />
    <rect x="8" y="16" width="78" height="64" rx="4" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.6" />
    <rect x="8" y="44" width="78" height="2" fill={WOOD_D} opacity="0.7" />
    {/* 짚 매듭 장식 */}
    <path d="M20 26 q6 -5 12 0 q-6 5 -12 0 z" fill={STRAW} opacity="0.6" />
    <Windows xs={[20, 35, 50, 65]} y={50} w={11} h={17} solved={solved} />
    {!solved && [20, 35, 50, 65].map((x) => (
      <text key={x} x={x + 5.5} y={62.5} textAnchor="middle" fontSize="9" fontFamily="serif" fill={BRASS}>－</text>
    ))}
    {/* 앞바탕 들쇠 */}
    <rect x="38" y="22" width="16" height="16" rx="2.4" fill="url(#dboBrass)" stroke="#5c441c" strokeWidth="1" />
    {solved
      ? <path d="M46 27 q6 4 6 9" fill="none" stroke="#5c441c" strokeWidth="2.2" strokeLinecap="round" />
      : <circle cx="46" cy="30" r="3" fill="none" stroke="#5c441c" strokeWidth="2" />}
    {solved && <Check x={46} y={34} />}
    <Stud x={13} y={21} /><Stud x={81} y={21} /><Stud x={13} y={75} /><Stud x={81} y={75} />
  </g>
)) }

/** 연장궤 — 쇠 띠 두른 나무 궤 + 4 다이얼(뚜껑 곡선) */
function ToolLock({ solved }: P) { return S('0 0 104 84', (
  <g>
    <Defs />
    <rect x="9" y="23" width="88" height="56" rx="4" fill="#2e1d12" opacity="0.35" transform="translate(1.6 1.6)" />
    <path d="M8 32 q44 -18 88 0 v44 H8 z" fill="url(#dboWood)" stroke={WOOD_D} strokeWidth="1.6" />
    <path d="M8 32 q44 -18 88 0" fill="none" stroke="#2c2014" strokeWidth="2.2" />
    {[20, 52, 84].map((x) => <rect key={x} x={x} y="20" width="5" height="56" rx="2" fill="#5a5a52" />)}
    {/* 대팻밥·연장 장식 */}
    <path d="M14 70 q4 -6 9 -2 q-3 5 -9 2 z" fill={STRAW} opacity="0.7" />
    <Windows xs={[32, 44, 56, 68]} y={42} w={10} h={16} solved={solved} />
    {!solved && [32, 44, 56, 68].map((x) => (
      <text key={x} x={x + 5} y={54.4} textAnchor="middle" fontSize="8.4" fontFamily="serif" fill={BRASS}>－</text>
    ))}
    {solved ? <Check x={52} y={66} s={0.9} /> : <circle cx="52" cy="68" r="3.6" fill="none" stroke={BRASS_D} strokeWidth="1.6" />}
  </g>
)) }

export function ObjectArt({ label, active, solved }: { label?: string; active?: boolean; solved?: boolean }) {
  if (!label) return null
  const kind = KIND_BY_LABEL[label]
  if (!kind) return null
  const C = REGISTRY[kind]
  return C ? <C open={active} solved={solved} /> : null
}
