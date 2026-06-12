import { useEffect, useState } from 'react'
import type { GameConfig } from '../engine/types'
import { formatTime } from '../engine/asset'
import { loadSave } from '../engine/useGame'
import { RotateHint } from './RotateHint'

// 동백꽃 팔레트(이 파일 내 상수 — 빨간 동백 금지, 생강나무 노랑) */
const YELLOW = '#e8c44a'
const SPRING = '#7a9a5a'
const SOIL = '#8a5a3a'
const DUSK = '#c97a4a'

/** /2img 생성 아트 배경 — 파일이 없으면 조용히 생략(폴백: 기존 그라디언트). */
function ScreenArt({ name }: { name: string }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <>
      <img className="screen__art" src={`${import.meta.env.BASE_URL}art/${name}.png`} alt=""
        draggable={false} onError={() => setOk(false)} />
      <div className="screen__scrim" />
    </>
  )
}

/** 엠블럼 — 노란 생강나무 꽃(다섯 갈래) 한 송이. 빨간 동백 절대 금지. */
function Emblem() {
  return (
    <svg className="emblem" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke={SOIL} strokeWidth="1" opacity="0.6" />
      <circle cx="60" cy="60" r="50" fill="none" stroke={SPRING} strokeWidth="0.5" opacity="0.4" />
      {/* 가는 봄가지 — 산기슭의 생강나무 */}
      <path d="M60 110 C58 92 55 80 50 70" fill="none" stroke={SOIL} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M52 84 q-8 -4 -14 -2 M55 74 q8 -5 15 -3" fill="none" stroke={SPRING} strokeWidth="1.6" strokeLinecap="round" />
      {/* 생강나무 꽃송이 — 자루 짧은 작은 노란 꽃 다발(가지 곁) */}
      <g fill={YELLOW} opacity="0.9">
        <circle cx="36" cy="80" r="3.4" /><circle cx="31" cy="76" r="3" /><circle cx="41" cy="76" r="2.8" />
        <circle cx="72" cy="69" r="3.2" /><circle cx="77" cy="65" r="2.8" /><circle cx="67" cy="64" r="2.6" />
      </g>
      {/* 으뜸 꽃 한 송이 — 다섯 꽃잎(별 아님, 둥근 갈래) */}
      <g transform="translate(60 44)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-16" rx="7" ry="13" fill={YELLOW}
            stroke="#c99a2e" strokeWidth="0.8" transform={`rotate(${a})`} opacity="0.95" />
        ))}
        <circle cx="0" cy="0" r="6" fill="#c99a2e" />
        <circle cx="0" cy="0" r="3" fill="#8a6a1e" />
      </g>
      <circle cx="60" cy="50" r="44" fill="url(#emg)" opacity="0.3" />
      <defs>
        <radialGradient id="emg" cx="50%" cy="34%" r="70%">
          <stop offset="0%" stopColor={YELLOW} stopOpacity="0.5" /><stop offset="100%" stopColor={YELLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export function TitleScreen({
  config,
  onStart,
  onResume,
}: {
  config: GameConfig
  onStart: () => void
  onResume: () => void
}) {
  const [hasSave] = useState(() => loadSave() !== null)
  return (
    <div className="screen screen--title">
      <ScreenArt name="intro" />
      <Emblem />
      <h1 className="title">{config.title}</h1>
      <p className="title__sub" style={{ color: YELLOW }}>— 김유정 「동백꽃」(1936) 오마주 방탈출 —</p>
      {config.description && <p className="title__desc">{config.description}</p>}
      <div className="title__actions">
        <button className="btn btn--primary" onClick={onStart}>닭을 찾아 나선다</button>
        {hasSave && (
          <button className="btn btn--resume" onClick={onResume}>이어하기 — 그 봄날 마당으로</button>
        )}
      </div>
      <p className="title__credit">
        김유정 「동백꽃」(1936, 퍼블릭도메인) 오마주 · 노란 동백꽃=생강나무<br />
        <span>maker 파이프라인으로 생성·검증 · 자물쇠 {config.puzzles.length}개 · 제한시간 {Math.floor(config.timeLimit / 60)}분 · 단서는 수첩에 기록된다 · 📱 기기를 가로로 눕혀 플레이</span>
      </p>
      {/* 가로 권유는 타이틀에서만 — 게임 중에는 띄우지 않는다(esc_5 환류) */}
      <RotateHint />
    </div>
  )
}

/** 흩날리는 노란 꽃잎 한 점 — CSS 키프레임 없이 인라인 transition 으로 떨어진다. */
function Petal({ i }: { i: number }) {
  const left = 6 + (i * 83) % 88            // 가로 분포(의사난수)
  const delay = (i % 6) * 0.28              // 시차
  const dur = 2.0 + (i % 5) * 0.32          // 낙하 시간
  const drift = (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 5)
  const [drop, setDrop] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDrop(true), 1500 + i * 70)
    return () => clearTimeout(t)
  }, [i])
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true"
      style={{
        position: 'absolute', left: `${left}%`, top: '-8%', width: 18, height: 18,
        opacity: drop ? 0 : 0.95,
        transform: drop ? `translate(${drift}px, 64vh) rotate(${drift * 9}deg)` : 'none',
        transition: `transform ${dur}s cubic-bezier(.4,.1,.6,1) ${delay}s, opacity ${dur}s ease ${delay}s`,
        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.35))',
      }}>
      {/* 생강나무 노란 꽃잎 한 장 */}
      <ellipse cx="10" cy="10" rx="5" ry="9" fill={YELLOW} stroke="#c99a2e" strokeWidth="0.7" />
    </svg>
  )
}

export function ClearScreen({
  config,
  remaining,
  hintsUsed,
  onRestart,
}: {
  config: GameConfig
  remaining: number
  hintsUsed: number
  onRestart: () => void
}) {
  const used = config.timeLimit - remaining
  return (
    <div className="screen screen--clear">
      <ScreenArt name="ending" />
      <span className="screen__kicker" style={{ color: YELLOW }}>해질녘 — 노란 동백꽃 속</span>
      {/* 좌표가 가리킨 두 글자가 차례로 떠오른다 — 「바」「보」 */}
      <div className="assemble" aria-hidden="true">
        <span className="assemble__token assemble__token--1" style={{ color: YELLOW }}>바</span>
        <span className="assemble__token assemble__token--2" style={{ color: YELLOW }}>보</span>
      </div>
      {/* 두 글자가 떠오른 뒤 — 부름으로 뒤집힌다 */}
      <h2 className="assemble__drop" style={{ color: YELLOW, textShadow: `0 0 26px ${YELLOW}66` }}>
        욕이 아니었다 — 거꾸로 적힌 부름이었다
      </h2>
      {/* 노란 꽃잎이 흩날린다(빨간 동백 금지) */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 9 }, (_, i) => <Petal key={i} i={i} />)}
      </div>
      <p className="screen__message">{config.clearMessage}</p>
      <div className="screen__stats">
        <span>여정 시간 <b style={{ color: YELLOW }}>{formatTime(used)}</b></span>
        <span>남은 시간 <b style={{ color: YELLOW }}>{formatTime(remaining)}</b></span>
        <span>속삭임 <b style={{ color: YELLOW }}>{hintsUsed}회</b></span>
      </div>
      <p className="screen__mirror">이름을 버린 자(esc_4)와 되찾은 자(esc_6), 부르지 못한 말(esc_7)을 지나 — 이번엔, 거꾸로 온 말이 바로 읽혔다.</p>
      <button className="btn btn--primary" onClick={onRestart}>다시 그 봄날로</button>
    </div>
  )
}

export function FailScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="screen screen--fail">
      <ScreenArt name="fail" />
      <span className="screen__kicker" style={{ color: DUSK }}>해가 진다 — 빈 마당</span>
      <p className="screen__message">
        산그늘이 마당까지 내려앉았다 — 끝내 닭을 찾지 못했다.<br />
        빈 홰만 어둠 속에 덩그러니, 호드기 소리도 멎었다.<br />
        해가 졌다 — <b style={{ color: DUSK }}>수탉은 돌아오지 못했다.</b>
      </p>
      <button className="btn btn--primary" onClick={onRestart}>다시 그 봄날로</button>
    </div>
  )
}
