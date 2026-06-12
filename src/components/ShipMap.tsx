import type { GameConfig } from '../engine/types'

// 여정 지도 — 마당→점순네→산길(마을) ‖ 산기슭(산 위).
// 산기슭 진입(감자 회상) 이후에는 지나온 길로 되돌아갈 수 없다 — 픽션 보호(해 지기 전에 끝내야 한다).
const VILLAGE = ['room-madang', 'room-jeomsun', 'room-trail']
const HILL = 'room-hill'
const SHORT: Record<string, string> = {
  'room-madang': '마당', 'room-jeomsun': '점순네', 'room-trail': '산길',
  'room-hill': '산기슭',
}

export function ShipMap({
  config,
  current,
  visited,
  onMove,
}: {
  config: GameConfig
  current: string
  visited: string[]
  onMove: (roomId: string) => void
}) {
  const uphill = visited.includes(HILL) // 산기슭 이후 — 지나온 마을 길이 어둑하게 잠긴다
  const villageRooms = VILLAGE.filter((id) => config.rooms.some((r) => r.id === id))

  const cell = (id: string, lockedByDusk: boolean) => {
    const isHere = id === current
    const seen = visited.includes(id)
    const disabled = !seen || isHere || lockedByDusk
    return (
      <button
        key={id}
        className={`shipmap__cell${isHere ? ' here' : ''}${seen ? ' seen' : ''}${lockedByDusk ? ' sealocked' : ''}`}
        disabled={disabled}
        onClick={() => !disabled && onMove(id)}
        aria-label={SHORT[id] ?? id}
      >
        <span className="shipmap__dot" />
        <span className="shipmap__name">{SHORT[id] ?? id}</span>
        {!seen && <span className="shipmap__lock">🔒</span>}
      </button>
    )
  }

  return (
    <nav className="shipmap" aria-label="여정 지도">
      <svg className="shipmap__hull" viewBox="0 0 232 56" aria-hidden="true">
        {/* 마을 — 우리집·점순네·산길 (산기슭 이후 어둑해진다) */}
        <g opacity={uphill ? 0.45 : 1}>
          {/* 초가(우리집 마당) — 둥근 짚지붕 + 울타리 */}
          <path d="M10 50 v-9 h24 v9" fill="#2a2014" stroke="#c99a2e" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M6 41 q16 -11 32 0 l-4 1.1 q-12 -7.5 -24 0 z" fill="#3a2c1a" stroke="#c8a14e" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M38 50 v-6 m4 6 v-6 m4 6 v-6" fill="none" stroke="#8a6a1e" strokeWidth="1.1" />
          {/* 점순네 — 더 큰 초가 + 장독 */}
          <path d="M66 50 v-11 h30 v11" fill="#2a2014" stroke="#c99a2e" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M61 39 q20 -13 40 0 l-4.5 1.2 q-15.5 -9 -31 0 z" fill="#3a2c1a" stroke="#c8a14e" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M100 50 q-1 -7 4 -7 q5 0 4 7 z" fill="#2a2014" stroke="#8a5a3a" strokeWidth="1.1" />
          {/* 산길 — 소나무 두 그루 */}
          <path d="M124 50 l9 -19 l7 10 l6 -8 l9 17 z" fill="#2a2014" stroke="#7a9a5a" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M150 50 v-9 m-3 9 l3 -9 l3 9" fill="none" stroke="#7a9a5a" strokeWidth="1.2" />
          {/* 길 — 마을 점선 */}
          <path d="M12 52 q70 -5 148 0" fill="none" stroke="#8a6a1e" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.6" />
        </g>
        {/* 산 위 동백꽃 산기슭 — 회상을 지나야 또렷해진다 */}
        <g opacity={uphill ? 1 : 0.55}>
          <path d="M180 50 l13 -22 l9 12 l7 -9 l12 19 z" fill="#2a2014" stroke="#7a9a5a" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="196" cy="44" r="2.4" fill="#e8c44a" />
          <circle cx="204" cy="40" r="2" fill="#e8c44a" />
          <circle cx="211" cy="45" r="2.4" fill="#e8c44a" />
          <circle cx="218" cy="42" r="1.8" fill="#e8c44a" />
        </g>
      </svg>
      <div className="shipmap__cells">
        {villageRooms.map((id) => cell(id, uphill))}
        <span className="shipmap__sea" aria-hidden="true" style={{ color: '#c99a2e' }}>‖</span>
        {cell(HILL, false)}
      </div>
    </nav>
  )
}
