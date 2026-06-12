import { type JSX, type ReactNode } from 'react'
import type { NoteClue, TokensClue } from '../../engine/types'

// 단서를 "세계 속 장면"으로 렌더한다 — 칩이 아니라 홰·적바림·낙서판·보자기·쪽지·장독·치부·달력·살강·그루터기.
// 원재료만 보여주고, 변환법은 플레이어 몫. 렌더는 clues.json emit 토큰만 신뢰한다.
// 시각 캐논(설계서 §5): 한지 #f2ead8 · 생강나무 노랑 #e8c44a(빨간 동백 금지) · 봄 산 연두 #7a9a5a · 흙 #8a5a3a.
// 1936 강원 산골 봄, 한지 수채 톤. 모바일 800×360 가독(획 굵기·최소 크기) 우선 SVG.

const HANJI = '#f2ead8'
const HANJI_D = '#d8cbab'
const YELLOW = '#e8c44a' // 생강나무 노란 꽃 — 절대 빨간 동백 금지
const SPRING = '#7a9a5a' // 봄 산 연두
const SOIL = '#8a5a3a' // 흙·초가
const WOOD = '#6b4a2c'
const WOOD_D = '#412e1a'
const INK = '#33291c'
const STRAW = '#c8a14e' // 짚
const STONE = '#7b7e72' // 돌담

/** viewBox 기반 SVG 래퍼 — height:auto 환경에서 높이 0 함정을 막는 aspect-ratio 명시. */
function Scene({ vb, children }: { vb: string; children: ReactNode }) {
  const parts = vb.split(/\s+/).map(Number)
  const w = parts[2] ?? 1, h = parts[3] ?? 1
  return (
    <svg className="dieg" viewBox={vb} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true">
      {children}
    </svg>
  )
}

/** 닭 한 마리 자형 — 색각 보조(무늬+형태 이중 식별): 점박이·검둥이·노랑이·흰둥이. */
function Hen({ kind }: { kind: string }) {
  // 깃 바탕색 · 볏 크기 · 꼬리 길이 · 점무늬 — 무늬와 형태를 함께 갈라놓는다.
  const spec: Record<string, { body: string; comb: number; tail: number; spots: boolean; dark?: boolean }> = {
    점박이: { body: '#cdb892', comb: 7, tail: 22, spots: true },
    검둥이: { body: '#4a4238', comb: 4, tail: 12, spots: false, dark: true },
    노랑이: { body: YELLOW, comb: 5, tail: 30, spots: false },
    흰둥이: { body: '#f4eee0', comb: 3, tail: 16, spots: false },
  }
  const s = spec[kind] ?? spec['노랑이']!
  const eye = s.dark ? '#d8cbab' : INK
  return (
    <g>
      {/* 꼬리 — 길이로 식별 */}
      <path d={`M16 18 q${s.tail} -${s.tail * 0.5} ${s.tail - 4} ${s.tail * 0.2}`}
        fill="none" stroke={s.body} strokeWidth="5" strokeLinecap="round" />
      <path d={`M16 22 q${s.tail - 4} -${s.tail * 0.35} ${s.tail - 8} ${s.tail * 0.3}`}
        fill="none" stroke={s.body} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* 몸통 */}
      <ellipse cx="2" cy="24" rx="17" ry="14" fill={s.body} stroke={WOOD_D} strokeWidth="1.2" />
      {/* 점무늬 깃 — 점박이만 */}
      {s.spots && [[-6, 20], [4, 28], [-2, 30], [8, 22], [-9, 27]].map(([dx, dy], k) => (
        <circle key={k} cx={2 + dx} cy={dy} r="2.2" fill={WOOD_D} opacity="0.7" />
      ))}
      {/* 머리 */}
      <circle cx="-13" cy="13" r="8" fill={s.body} stroke={WOOD_D} strokeWidth="1.2" />
      <circle cx="-16" cy="11" r="1.5" fill={eye} />
      {/* 볏 — 크기로 식별 */}
      <path d={`M-16 ${6 - s.comb} q3 -${s.comb} 6 0 q3 -${s.comb} 6 0 q3 -${s.comb} 6 0 l0 6 q-9 -2 -18 0 Z`}
        fill="#c0463a" stroke="#8a2c24" strokeWidth="0.8" transform="translate(0 1)" />
      {/* 부리 + 볼 */}
      <path d="M-21 13 l-7 2 l7 2 Z" fill={STRAW} stroke={WOOD_D} strokeWidth="0.6" />
      <path d="M-18 18 q-2 4 1 5 q3 -1 2 -5 Z" fill="#c0463a" opacity="0.8" />
      {/* 다리 */}
      <line x1="0" y1="37" x2="0" y2="46" stroke={STRAW} strokeWidth="2" />
      <line x1="7" y1="37" x2="7" y2="46" stroke={STRAW} strokeWidth="2" />
    </g>
  )
}

// ── R1 우리집 마당 ────────────────────────────────────────────────────────

/** 홰의 닭들 — 가로대 + 자리 다섯: 1자리 빔(점선 「빈 자리」), 2~5에 암탉(무늬+볏·꼬리 이중 식별·이름표). */
function Roost({ clue }: { clue: TokensClue }) {
  return (
    <Scene vb="0 0 320 158">
      <rect x="0" y="0" width="320" height="158" rx="4" fill="#2b2417" />
      {/* 닭장 안 짚 바닥 */}
      <rect x="0" y="130" width="320" height="28" fill={WOOD_D} />
      {[18, 60, 110].map((x, k) => (
        <line key={k} x1={x + 6} y1="132" x2={x + 24} y2="156" stroke={STRAW} strokeWidth="1.4" opacity="0.5" />
      ))}
      {/* 홰 가로대 */}
      <rect x="10" y="96" width="300" height="9" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="1.4" />
      <rect x="14" y="105" width="7" height="26" fill={WOOD_D} />
      <rect x="299" y="105" width="7" height="26" fill={WOOD_D} />
      {clue.tokens.map((t, i) => {
        const cx = 44 + i * 58
        const empty = t.text === '빈 자리'
        const seat = (t.tag ?? '').split(' · ')[0] ?? ''
        return (
          <g key={i}>
            {empty ? (
              // 빈 홰 머리 — 점선 윤곽으로 부재를 보여 준다(장닭의 자리)
              <g>
                <ellipse cx={cx} cy="66" rx="20" ry="26" fill="none" stroke={HANJI_D}
                  strokeWidth="1.6" strokeDasharray="4 4" opacity="0.7" />
                <text x={cx} y="70" textAnchor="middle" fontSize="11" fontFamily="serif" fill={HANJI_D}>빈</text>
              </g>
            ) : (
              <g transform={`translate(${cx} 50)`}><Hen kind={t.text} /></g>
            )}
            {/* 이름표 */}
            <rect x={cx - 24} y="108" width="48" height="17" rx="3" fill={HANJI}
              stroke={empty ? HANJI_D : WOOD_D} strokeWidth="1" opacity={empty ? 0.7 : 1} />
            <text x={cx} y="120.5" textAnchor="middle" fontSize="11.5" fontFamily="serif"
              fontWeight="700" fill={INK}>{t.text}</text>
            <text x={cx} y="148" textAnchor="middle" fontSize="8" fill={STRAW}>{seat}</text>
          </g>
        )
      })}
    </Scene>
  )
}

/** 한지 적바림 — 어미 닭별 알 수가 기재 순서대로 세로 4줄(흰둥이 3·점박이 8·노랑이 6·검둥이 1). */
function Jeokbarim({ clue }: { clue: TokensClue }) {
  return (
    <div className="dieg-paper">
      <div className="dieg-paper__mast">알 적바림</div>
      <Scene vb="0 0 220 140">
        <rect x="6" y="5" width="208" height="130" rx="3" fill="#efe4c8" stroke={WOOD} strokeWidth="1.4" />
        {/* 세로 괘선 */}
        {clue.tokens.map((_, r) => (
          <line key={r} x1={28 + r * 50} y1="14" x2={28 + r * 50} y2="126" stroke={WOOD} strokeWidth="0.7" opacity="0.3" />
        ))}
        {clue.tokens.map((t, i) => {
          const cx = 53 + i * 50
          return (
            <g key={i}>
              <text x={cx} y="42" textAnchor="middle" fontSize="14" fontFamily="serif" fontWeight="700"
                fill={INK} writingMode="tb">{t.tag}</text>
              <line x1={cx - 14} y1="92" x2={cx + 14} y2="92" stroke={WOOD} strokeWidth="0.8" opacity="0.5" />
              <text x={cx} y="115" textAnchor="middle" fontSize="22" fontFamily="serif" fontWeight="700"
                fill="#8a2c24">{t.text}<tspan fontSize="9" fill={INK}> 알</tspan></text>
            </g>
          )
        })}
      </Scene>
    </div>
  )
}

/** 담벼락 셈노래 낙서 — 가사 4마디 세로 + footnote(규칙)는 아래 작게. */
function Semsong({ clue }: { clue: TokensClue }) {
  return (
    <Scene vb="0 0 260 168">
      <rect x="0" y="0" width="260" height="168" rx="4" fill={HANJI_D} />
      {/* 흙담 결 */}
      {[26, 58, 90, 122].map((y) => (
        <line key={y} x1="0" y1={y} x2="260" y2={y} stroke={SOIL} strokeWidth="0.8" opacity="0.18" />
      ))}
      {clue.tokens.map((t, i) => {
        const y = 32 + i * 26
        return (
          <g key={i}>
            <text x="20" y={y + 5} textAnchor="start" fontSize="11" fill={SOIL} opacity="0.75">{t.tag}</text>
            <text x="56" y={y + 8} textAnchor="start" fontSize="19" fontFamily="serif" fontWeight="700"
              fill={INK} style={{ transform: 'rotate(-1deg)' }}>{t.text}</text>
          </g>
        )
      })}
      {clue.footnote && (
        <foreignObject x="14" y="138" width="232" height="26">
          <div style={{ fontSize: 8.5, lineHeight: 1.35, color: SOIL, fontStyle: 'italic' }}>{clue.footnote}</div>
        </foreignObject>
      )}
    </Scene>
  )
}

/** 감자 보자기 귀퉁이 클로즈업 — 숯글씨 쌍수 짝(16:1 · 20:2). 의미는 설명하지 않는다. */
function Gwangjuri({ clue }: { clue: TokensClue }) {
  return (
    <Scene vb="0 0 240 140">
      <rect x="0" y="0" width="240" height="140" rx="4" fill={SPRING} opacity="0.18" />
      {/* 보자기 — 무명천 격자 무늬 + 접힌 귀퉁이 */}
      <path d="M20 30 L220 24 L226 120 L26 126 Z" fill="#d8cdb0" stroke={WOOD} strokeWidth="1.6" />
      <path d="M20 30 L48 56 L36 30 Z" fill="#c2b694" stroke={WOOD} strokeWidth="1" />
      {[60, 100, 140, 180].map((x) => (
        <line key={x} x1={x} y1="26" x2={x} y2="124" stroke={WOOD} strokeWidth="0.6" opacity="0.2" />
      ))}
      {[55, 85, 115].map((y) => (
        <line key={y} x1="22" y1={y} x2="224" y2={y - 2} stroke={WOOD} strokeWidth="0.6" opacity="0.2" />
      ))}
      {/* 굵은 봄감자 세 알 — 비뚜름히 (정서 복선) */}
      {[[60, 96], [104, 104], [150, 92]].map(([cx, cy], k) => (
        <ellipse key={k} cx={cx} cy={cy} rx="15" ry="12" fill={SOIL} stroke={WOOD_D} strokeWidth="1"
          opacity="0.85" transform={`rotate(${k * 7 - 7} ${cx} ${cy})`} />
      ))}
      {/* 숯글씨 쌍수 — 짝 단서, 뜻 없이 적힌 그대로 */}
      {clue.tokens.map((t, i) => (
        <g key={i} transform={`rotate(${i ? 3 : -4} ${0} ${0})`}>
          <text x={48 + i * 96} y={56} textAnchor="middle" fontSize="22" fontFamily="serif" fontWeight="700"
            fill="#2a2017" letterSpacing="1">{t.text}</text>
        </g>
      ))}
    </Scene>
  )
}

/** 장독대 언문 쪽지 — 비뚤거리는 4줄(첫째 — 제일 큰 독 …) + 서명 「— 미운 점순이」. */
function Jjokji({ clue }: { clue: TokensClue }) {
  return (
    <div className="dieg-paper">
      <div className="dieg-paper__mast">장독대 쪽지</div>
      <div className="dieg-paper__col">
        {clue.tokens.map((t, i) => (
          <p className="dieg-paper__line" key={i}
            style={{ transform: `rotate(${(i % 2 ? 1 : -1) * 0.9}deg)`, paddingLeft: 4 }}>
            <em style={{ marginRight: 6 }}>·</em>{t.text}
          </p>
        ))}
      </div>
      {clue.footnote && (
        <p className="dieg-paper__note" style={{ transform: 'rotate(-1.4deg)' }}>{clue.footnote}</p>
      )}
    </div>
  )
}

/** 장독 여섯 나란히 — 크기 6단계·뚜껑(연/닫힌)·금줄(두름/없음)·아가리(넓/좁) 시각 식별 + 어깨 분필 됫수. */
function Jangdok({ clue }: { clue: TokensClue }) {
  const has = (tag: string | undefined, kw: string) => (tag ?? '').includes(kw)
  return (
    <Scene vb="0 0 320 168">
      <rect x="0" y="0" width="320" height="168" rx="4" fill={SPRING} opacity="0.16" />
      <rect x="0" y="142" width="320" height="26" fill={SOIL} opacity="0.35" />
      {clue.tokens.map((t, i) => {
        const cx = 30 + i * 52
        const tag = t.tag ?? ''
        // 크기 N째(1~6) → 작을수록 작은 독
        const sizeRank = Number((tag.match(/크기\s*(\d)/) ?? [])[1] ?? '3')
        const sc = 0.58 + sizeRank * 0.072
        const bw = 42 * sc, bh = 56 * sc
        const open = has(tag, '뚜껑 연')
        const band = has(tag, '금줄 두름')
        const wide = has(tag, '아가리 넓은')
        const mouthW = (wide ? 24 : 14) * sc
        const baseY = 138
        return (
          <g key={i}>
            {/* 독 몸체 */}
            <path d={`M${cx - bw / 2} ${baseY - bh * 0.5}
              Q${cx - bw / 2 - 4} ${baseY - bh} ${cx - mouthW / 2} ${baseY - bh}
              L${cx + mouthW / 2} ${baseY - bh}
              Q${cx + bw / 2 + 4} ${baseY - bh} ${cx + bw / 2} ${baseY - bh * 0.5}
              Q${cx + bw / 2} ${baseY} ${cx} ${baseY}
              Q${cx - bw / 2} ${baseY} ${cx - bw / 2} ${baseY - bh * 0.5} Z`}
              fill="#5a4632" stroke={WOOD_D} strokeWidth="1.4" />
            <ellipse cx={cx} cy={baseY - bh} rx={mouthW / 2} ry={3.4 * sc} fill="#3a2c1e" />
            {/* 금줄(두름) — 어깨 띠 */}
            {band && (
              <path d={`M${cx - bw / 2} ${baseY - bh * 0.62} Q${cx} ${baseY - bh * 0.5} ${cx + bw / 2} ${baseY - bh * 0.62}`}
                fill="none" stroke={STRAW} strokeWidth="2.4" />
            )}
            {/* 뚜껑(닫힌) — 짚 뚜껑 덮인 독만 */}
            {!open && (
              <path d={`M${cx - mouthW / 2 - 5} ${baseY - bh} q${mouthW / 2 + 5} -9 ${mouthW + 10} 0 Z`}
                fill={STRAW} stroke={WOOD_D} strokeWidth="1" />
            )}
            {/* 어깨 분필 됫수 */}
            <text x={cx} y={baseY - bh * 0.32} textAnchor="middle" fontSize={13 * sc + 5} fontFamily="serif"
              fontWeight="700" fill={HANJI}>{t.text}</text>
            <text x={cx} y={158} textAnchor="middle" fontSize="7.5" fill={SOIL}>{(tag.split(' · ')[0] ?? '')}</text>
          </g>
        )
      })}
    </Scene>
  )
}

/** 외상 치부 — 꾼 날·꾼 것 4줄(초나흘(4) 좁쌀 두 되 …). */
function Credit({ clue }: { clue: TokensClue }) {
  return (
    <div className="dieg-paper">
      <div className="dieg-paper__mast">외상 치부</div>
      <div className="dieg-paper__col">
        {clue.tokens.map((t, i) => (
          <p className="dieg-paper__line" key={i}
            style={{ justifyContent: 'space-between', borderBottom: '1px dotted rgba(90,76,52,.45)', paddingBottom: 3 }}>
            <span><em>{t.text}</em></span>
            <span style={{ color: '#5a4c34' }}>{t.tag}</span>
          </p>
        ))}
      </div>
      {clue.footnote && <p className="dieg-paper__note">{clue.footnote}</p>}
    </div>
  )
}

/** 기둥의 달력 — 한 달 격자(1~30): 장날(2·7·12·17·22·27)에 동그라미 + 「장」. */
function Calendar({ clue }: { clue: TokensClue }) {
  const market = new Set(clue.tokens.map((t) => Number(t.text)))
  const cols = 6
  const cw = 42, ch = 26
  const rows = Math.ceil(30 / cols)
  return (
    <div className="dieg-chart">
      <div className="dieg-chart__title">기둥의 달력 — 닷새마다 장</div>
      <Scene vb={`0 0 ${cols * cw + 8} ${rows * ch + 10}`}>
        {Array.from({ length: 30 }).map((_, k) => {
          const day = k + 1
          const c = k % cols, r = Math.floor(k / cols)
          const x = 4 + c * cw, y = 6 + r * ch
          const isMarket = market.has(day)
          return (
            <g key={k}>
              <rect x={x} y={y} width={cw - 4} height={ch - 4} rx="2" fill="#efe6cc" stroke="#8a7c5c" strokeWidth="0.8" />
              {isMarket && <circle cx={x + (cw - 4) / 2} cy={y + (ch - 4) / 2 - 1} r="9.5" fill="none" stroke="#8a2c24" strokeWidth="1.8" />}
              <text x={x + (cw - 4) / 2} y={y + (ch - 4) / 2 + 1.5} textAnchor="middle" fontSize="11"
                fontFamily="serif" fontWeight={isMarket ? 700 : 500} fill={INK}>{day}</text>
              {isMarket && <text x={x + cw - 9} y={y + 9} textAnchor="middle" fontSize="7" fontWeight="700" fill="#8a2c24">장</text>}
            </g>
          )
        })}
      </Scene>
    </div>
  )
}

/** 점순네 살강 — 시렁 위 세간 8점(이름표 + 값표). 반질반질한 풍성함. */
function Salgang({ clue }: { clue: TokensClue }) {
  // 세간별 단순 실루엣 — 종류로 형태를 갈라 둔다(식별 보조).
  function Ware({ kind, cx, cy }: { kind: string; cx: number; cy: number }) {
    const c = '#6a5238', st = WOOD_D
    switch (kind) {
      case '사기병': return <path d={`M${cx - 4} ${cy - 18} h8 v5 q5 3 5 10 v13 q0 4 -9 4 q-9 0 -9 -4 v-13 q0 -7 5 -10 Z`} fill="#a8b0a4" stroke={st} strokeWidth="1" />
      case '무쇠솥': return <g><ellipse cx={cx} cy={cy - 4} rx="15" ry="6" fill={st} /><path d={`M${cx - 15} ${cy - 4} q15 22 30 0 Z`} fill="#3c3a36" stroke={st} strokeWidth="1" /></g>
      case '뚝배기': return <path d={`M${cx - 12} ${cy - 6} q12 18 24 0 q-2 -5 -12 -5 q-10 0 -12 5 Z`} fill={SOIL} stroke={st} strokeWidth="1" />
      case '옹배기': return <path d={`M${cx - 13} ${cy - 7} q13 16 26 0 Z`} fill="#7a5a3c" stroke={st} strokeWidth="1" />
      case '채반': return <g><ellipse cx={cx} cy={cy} rx="15" ry="5" fill="#d8c08a" stroke={st} strokeWidth="1" />{[-8, 0, 8].map((d, k) => <line key={k} x1={cx + d} y1={cy - 3} x2={cx + d} y2={cy + 3} stroke={st} strokeWidth="0.6" />)}</g>
      case '함지': return <path d={`M${cx - 15} ${cy - 8} q15 14 30 0 Z`} fill="#8a6a44" stroke={st} strokeWidth="1" />
      case '됫박': return <path d={`M${cx - 9} ${cy - 9} h18 l-3 14 h-12 Z`} fill={WOOD} stroke={st} strokeWidth="1" />
      case '바가지': return <path d={`M${cx - 12} ${cy - 5} a12 9 0 0 0 24 0 Z`} fill="#c8b078" stroke={st} strokeWidth="1" />
      default: return <circle cx={cx} cy={cy} r="9" fill={c} stroke={st} strokeWidth="1" />
    }
  }
  const n = clue.tokens.length
  const per = Math.ceil(n / 2)
  return (
    <Scene vb="0 0 320 176">
      <rect x="0" y="0" width="320" height="176" rx="4" fill={WOOD_D} />
      {/* 시렁 두 칸 */}
      {[44, 116].map((sy, row) => (
        <rect key={row} x="8" y={sy} width="304" height="7" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="1" />
      ))}
      {clue.tokens.map((t, i) => {
        const row = Math.floor(i / per)
        const col = i % per
        const cx = 38 + col * (300 / per)
        const cy = row === 0 ? 36 : 108
        return (
          <g key={i}>
            <Ware kind={t.tag ?? ''} cx={cx} cy={cy} />
            <text x={cx} y={cy + 22} textAnchor="middle" fontSize="8.5" fill={HANJI_D}>{t.tag}</text>
            {/* 장 본 값표 */}
            <rect x={cx - 9} y={cy + 26} width="18" height="14" rx="2" fill={HANJI} stroke={WOOD} strokeWidth="0.8" />
            <text x={cx} y={cy + 36} textAnchor="middle" fontSize="11" fontFamily="serif" fontWeight="700" fill={INK}>{t.text}</text>
          </g>
        )
      })}
    </Scene>
  )
}

/** 담 너머 우리 살강 — 세간 6점 이름만, 값 없이 빈약한 느낌. */
function OurSalgang({ clue }: { clue: TokensClue }) {
  return (
    <Scene vb="0 0 280 150">
      {/* 낮은 담 너머 — 흐릿한 톤 */}
      <rect x="0" y="0" width="280" height="150" rx="4" fill={WOOD_D} opacity="0.85" />
      <rect x="0" y="118" width="280" height="32" fill={SOIL} opacity="0.4" />
      {/* 담 윗선 */}
      <path d="M0 14 q70 -8 140 0 q70 8 140 0" fill="none" stroke={STONE} strokeWidth="3" opacity="0.5" />
      {/* 시렁 한 칸 — 휑하다 */}
      <rect x="14" y="78" width="252" height="6" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="1" />
      {clue.tokens.map((t, i) => {
        const cx = 36 + i * 42
        return (
          <g key={i}>
            {/* 단순 옹기 윤곽 — 값표 없이 이름만 */}
            <path d={`M${cx - 11} 56 q11 18 22 0 q-2 -5 -11 -5 q-9 0 -11 5 Z`}
              fill="#6a5238" stroke={WOOD_D} strokeWidth="1" opacity="0.9" />
            <text x={cx} y="98" textAnchor="middle" fontSize="9" fontFamily="serif" fill={HANJI_D}>{t.text}</text>
          </g>
        )
      })}
      {clue.footnote && (
        <text x="140" y="138" textAnchor="middle" fontSize="10" fontStyle="italic" fill={HANJI_D}>{clue.footnote}</text>
      )}
    </Scene>
  )
}

/** 그루터기 단면 — 동심 나이테 + 반경 다른 새김 4(반경 1=중심곁 … 반경 4=껍질곁). 속엣것이 옛날. */
function Stump({ clue }: { clue: TokensClue }) {
  const cx = 120, cy = 92
  const maxR = 78
  // 토큰 tag 의 "반경 N" 으로 동심원 위 새김 위치를 정한다(인접 반경 뚜렷).
  const marks = clue.tokens
    .map((t) => {
      const radius = Number((t.tag ?? '').match(/반경\s*(\d)/)?.[1] ?? '0')
      const desc = (t.tag ?? '').split(' · ')[1] ?? ''
      return { ch: t.text, radius, desc }
    })
    .filter((m) => m.radius >= 1 && m.radius <= 4)
  // 반경 단계(1=안쪽 → 4=바깥) → 픽셀 반경. 인접 단계가 뚜렷이 갈라지게.
  const rpx = (k: number) => 14 + k * 16
  const angle = (i: number) => (-90 + i * 84) * (Math.PI / 180)
  return (
    <Scene vb="0 0 240 184">
      <rect x="0" y="0" width="240" height="184" rx="4" fill={WOOD_D} />
      {/* 그루터기 옆면 그림자 */}
      <ellipse cx={cx} cy={cy + 6} rx={maxR + 8} ry={maxR + 8} fill="#2e2014" />
      {/* 동심 나이테 — 여러 겹(강조) */}
      {Array.from({ length: 9 }).map((_, k) => (
        <circle key={k} cx={cx} cy={cy} r={maxR - k * 8} fill="none"
          stroke={k % 2 ? '#7a5a38' : '#a87c4c'} strokeWidth={k % 2 ? 1.4 : 2.2} opacity="0.92" />
      ))}
      <circle cx={cx} cy={cy} r="4" fill="#5a4028" />
      {/* 반경별 새김 — 4단계 위치가 뚜렷이 다르다 */}
      {marks.map((m, i) => {
        const r = rpx(m.radius)
        const a = angle(i)
        const x = cx + r * Math.cos(a)
        const y = cy + r * Math.sin(a)
        return (
          <g key={i}>
            {/* 중심에서 새김까지 반경 보조선 */}
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={HANJI} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.45" />
            <circle cx={x} cy={y} r="11" fill="#2e2014" stroke={STRAW} strokeWidth="1.4" />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontFamily="serif" fontWeight="700" fill={YELLOW}>{m.ch}</text>
            {/* 새김 종류 라벨 — 가장자리 */}
            <text x={x} y={y - 14} textAnchor="middle" fontSize="6.5" fill={HANJI_D}>{m.desc}</text>
          </g>
        )
      })}
      {clue.footnote && (
        <text x={cx} y="178" textAnchor="middle" fontSize="8.5" fontStyle="italic" fill={HANJI_D}>{clue.footnote}</text>
      )}
    </Scene>
  )
}

// ── 레지스트리 — clues.json variant 11종과 1:1 (빌드 게이트 검증 대상) ──

const BY_VARIANT: Record<string, (p: { clue: TokensClue; discovered: string[] }) => JSX.Element> = {
  roost: Roost,
  jeokbarim: Jeokbarim,
  semsong: Semsong,
  gwangjuri: Gwangjuri,
  jjokji: Jjokji,
  jangdok: Jangdok,
  credit: Credit,
  calendar: Calendar,
  salgang: Salgang,
  oursalgang: OurSalgang,
  stump: Stump,
}

export function Note({ clue }: { clue: NoteClue }) {
  return (
    <div className="dieg-paper">
      <p className="dieg-note__body">{clue.body}</p>
    </div>
  )
}

export function Diegetic({ clue, discovered = [] }: { clue: TokensClue; discovered?: string[] }) {
  const C = clue.variant ? BY_VARIANT[clue.variant] : undefined
  if (C) return <C clue={clue} discovered={discovered} />
  // 폴백: 일반 토큰 칩
  return (
    <div className="tokens">
      {clue.tokens.map((t, i) => (
        <span className="token" key={i} style={t.hex ? { color: t.hex, borderColor: t.hex } : undefined}>{t.text}</span>
      ))}
    </div>
  )
}
