import { useState } from 'react'

// 산길 → 산기슭 — 감자 회상(나흘 전) + 닭싸움 발견 — 2비트 전체화면 인터스티셜.
// 아트(/2img)가 없으면 어두운 그라디언트 폴백. 탭(클릭)으로 진행, seenDialogs 로 1회만.

const BEATS = [
  {
    art: 'gamja-1',
    kicker: '나흘 전 — 울타리 가',
    text:
      '발소리를 죽여 등 뒤로 와서는, 행주치마 속에서 불쑥 — 더운 김이 홱 끼치는 굵은 감자 세 개.\n' +
      '"느 집엔 이거 없지?"\n' +
      '고개도 돌리지 않고 어깨 너머로 쑥 밀어 버렸다. 그랬더니 — 얼굴이 홍당무처럼 새빨개져서, 눈물까지 어리고는, 논둑으로 횡하게 달아났다.',
  },
  {
    art: 'gamja-2',
    kicker: '해질녘 — 산기슭',
    text:
      '호드기 소리가 뚝 그쳤다.\n' +
      '푸드득, 푸드득 — 바윗돌 틈 노란 동백꽃 한복판에서 닭의 횃소리가 야단이다.\n' +
      '점순네 큰 수탉이, 우리 수탉을 — 빈사가 되도록 닦아 세우고 있다.',
  },
]

function BeatArt({ name }: { name: string }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <img className="inter__art" src={`${import.meta.env.BASE_URL}art/${name}.png`} alt=""
      draggable={false} onError={() => setOk(false)} />
  )
}

export function Interstitial({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0)
  const beat = BEATS[i]!
  const last = i >= BEATS.length - 1
  const next = () => (last ? onDone() : setI((n) => n + 1))
  return (
    <div className="inter" onClick={next} role="dialog" aria-label="장면 전환">
      <BeatArt key={beat.art} name={beat.art} />
      <div className="inter__scrim" />
      <div className="inter__body">
        <span className="inter__kicker">{beat.kicker}</span>
        {beat.text.split('\n').map((line, k) => (
          <p className="inter__text" key={k}>{line}</p>
        ))}
        <span className="inter__next">{last ? '동백꽃 산기슭으로 ▸' : '▸'}</span>
      </div>
    </div>
  )
}
