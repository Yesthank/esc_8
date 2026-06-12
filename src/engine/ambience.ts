import { useEffect, useRef } from 'react'

// esc_8 「느 집엔 이거 없지」 — WebAudio 합성(에셋 불요). 시작 버튼(제스처) 이후에만 생성.
// R1 아침 마당: 바람·봄 산새 지저귐·암탉 구구. 수탉은 없다 — 빈 홰의 아침.
// 호드기(버들피리): R3 산길에서 멀리, R4 산기슭에서 가까이 — 점순의 신호가 다가온다.
// 해정 sting = 짧은 호드기 두 음. 실패해도 게임에 영향 없도록 전부 try/catch.

// 봄 산새 — 사인 트릴 상승 지저귐(까마귀 아님 — 밝은 봄).
function birdsong(ctx: AudioContext, at: number, gain: GainNode) {
  const base = 2800 + Math.random() * 900
  for (let i = 0; i < 4; i++) {
    const t = at + i * 0.09
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(base + i * 180, t)
    o.frequency.exponentialRampToValueAtTime(base + i * 180 + 420, t + 0.06)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08)
    o.connect(g)
    g.connect(gain)
    o.start(t)
    o.stop(t + 0.1)
  }
}

// 암탉 구구 — 낮은 삼각파 펄스 둘, 마당의 평화(수탉의 부재).
function cluck(ctx: AudioContext, at: number, gain: GainNode) {
  for (let i = 0; i < 2; i++) {
    const t = at + i * 0.16
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'
    o.frequency.setValueAtTime(420, t)
    o.frequency.exponentialRampToValueAtTime(300, t + 0.09)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.28, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
    o.connect(g)
    g.connect(gain)
    o.start(t)
    o.stop(t + 0.15)
  }
}

/** R1 아침 마당 앰비언트 — 바람 + 봄 산새 + 암탉 구구. active 동안만 산다. */
export function useSpringAmbience(active: boolean) {
  const ctxRef = useRef<AudioContext | null>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    let disposed = false
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      const ctx = ctxRef.current ?? new Ctor()
      ctxRef.current = ctx
      const master = ctx.createGain()
      master.gain.value = 0.05 // 아주 멀리서
      master.connect(ctx.destination)

      // 바람 — 저역 노이즈 루프, 마당을 낮게 쓸고 지나간다.
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const ch = buf.getChannelData(0)
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1
      const wind = ctx.createBufferSource()
      wind.buffer = buf
      wind.loop = true
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 240
      const wg = ctx.createGain()
      wg.gain.value = 0.5
      wind.connect(lp)
      lp.connect(wg)
      wg.connect(master)
      try { wind.start() } catch { /* ignore */ }

      const playOnce = () => {
        if (disposed) return
        try {
          if (ctx.state === 'suspended') void ctx.resume()
          let t = ctx.currentTime + 0.05
          birdsong(ctx, t, master)
          birdsong(ctx, t + 2.1, master)
          cluck(ctx, t + 4.0, master)
          birdsong(ctx, t + 6.3, master)
        } catch { /* ignore */ }
      }
      playOnce()
      timerRef.current = window.setInterval(playOnce, 13000)
      return () => {
        disposed = true
        if (timerRef.current !== null) window.clearInterval(timerRef.current)
        try { wind.stop() } catch { /* ignore */ }
        try { master.disconnect() } catch { /* ignore */ }
        try { void ctx.close() } catch { /* ignore */ }
        ctxRef.current = null
      }
    } catch {
      return
    }
  }, [active])
}

// ── 호드기(버들피리) — 단순 관악 합성: 삼각파 + 비브라토 + 저역 필터 ──────────
// 메나리토리풍 5음(라-솔-미-레-도 하강)의 짧은 가락. near 에 따라 멀리/가까이.

const HODEUGI = { D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, B5: 987.77, D6: 1174.66 }
// 짧은 가락들 — 끝 음을 길게 끌며 흔든다(서글픈 봄).
const PHRASES: number[][] = [
  [HODEUGI.A5, HODEUGI.G5, HODEUGI.E5],
  [HODEUGI.G5, HODEUGI.A5, HODEUGI.G5, HODEUGI.E5],
  [HODEUGI.E5, HODEUGI.G5, HODEUGI.A5],
  [HODEUGI.B5, HODEUGI.A5, HODEUGI.G5, HODEUGI.E5],
  [HODEUGI.D6, HODEUGI.B5, HODEUGI.A5],
]

function pipe(ctx: AudioContext, dest: GainNode, freq: number, at: number, dur: number, vel: number, bend: boolean) {
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  const lp = ctx.createBiquadFilter()
  o.type = 'triangle'
  o.frequency.setValueAtTime(freq, at)
  lp.type = 'lowpass'
  lp.frequency.value = 2400
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(vel, at + 0.04)
  g.gain.setTargetAtTime(0.0001, at + dur - 0.1, 0.09)
  // 비브라토 — 갈잎 떨림. bend: 끝 음은 더 깊게 운다.
  const lfo = ctx.createOscillator()
  const lg = ctx.createGain()
  lfo.type = 'sine'
  lfo.frequency.value = bend ? 5.4 : 4.6
  lg.gain.setValueAtTime(0, at)
  lg.gain.linearRampToValueAtTime(freq * (bend ? 0.012 : 0.006), at + dur * 0.4)
  lfo.connect(lg)
  lg.connect(o.frequency)
  o.connect(lp)
  lp.connect(g)
  g.connect(dest)
  o.start(at)
  o.stop(at + dur + 0.2)
  lfo.start(at)
  lfo.stop(at + dur + 0.2)
}

/**
 * 인게임 호드기 — near 0=침묵 · 1=멀리(R3 산길) · 2=가까이(R4 산기슭).
 * 해정 sting() 은 어느 방에서든 짧은 두 음(자물쇠가 풀리는 소리의 보상).
 */
export function useHodeugi(active: boolean, near: 0 | 1 | 2): { sting: () => void } {
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const timerRef = useRef<number | null>(null)
  const nearRef = useRef(near)
  nearRef.current = near

  useEffect(() => {
    if (!active) return
    let disposed = false
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      const ctx = ctxRef.current ?? new Ctor()
      ctxRef.current = ctx
      const master = ctx.createGain()
      master.gain.value = 0.1
      master.connect(ctx.destination)
      masterRef.current = master

      const playPhrase = () => {
        if (disposed) return
        try {
          const n = nearRef.current
          if (n === 0) return // 마당·점순네 — 아직 들리지 않는다
          if (ctx.state === 'suspended') void ctx.resume()
          const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)]!
          const vel = n === 2 ? 0.5 : 0.18 // 산기슭에선 가까이
          let t = ctx.currentTime + 0.05 + Math.random() * 4
          phrase.forEach((freq, i) => {
            const last = i === phrase.length - 1
            pipe(ctx, master, freq, t, last ? 1.5 : 0.55, vel, last)
            t += last ? 1.6 : 0.5
          })
        } catch { /* ignore */ }
      }
      const first = window.setTimeout(playPhrase, 4000)
      timerRef.current = window.setInterval(playPhrase, 18000)
      return () => {
        disposed = true
        window.clearTimeout(first)
        if (timerRef.current !== null) window.clearInterval(timerRef.current)
        try { master.disconnect() } catch { /* ignore */ }
        try { void ctx.close() } catch { /* ignore */ }
        ctxRef.current = null
        masterRef.current = null
      }
    } catch {
      return
    }
  }, [active])

  const sting = () => {
    try {
      const ctx = ctxRef.current
      const master = masterRef.current
      if (!ctx || !master) return
      if (ctx.state === 'suspended') void ctx.resume()
      const t = ctx.currentTime + 0.02
      pipe(ctx, master, HODEUGI.G5, t, 0.3, 0.5, false)
      pipe(ctx, master, HODEUGI.A5, t + 0.22, 0.7, 0.55, true)
    } catch { /* ignore */ }
  }
  return { sting }
}
