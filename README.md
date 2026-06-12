# 느 집엔 이거 없지 (esc_8)

김유정 단편 「동백꽃」(1936 『조광』, 퍼블릭도메인) 오마주 — 1936 강원 산골의 봄, 4구획 · 5자물쇠 + 북 사이퍼 방탈출.

▶ **플레이: https://yesthank.github.io/esc_8/** (세로 기기는 레터박스 — 폰을 가로로 눕히면 꼭 맞는다)

> 아침에 보니 홰가 통째로 비었다. 고놈의 계집애 짓이 분명하다.
> 닭장 빗장부터 장독대 쪽지까지, 그 애가 깔아 둔 장난 길을 풀며 노란 동백꽃 산기슭까지.
> 마지막 두 글자는, 평생 욕인 줄 알았던 그 말이다.

## 시리즈에서 새로 한 것 (esc_7 → esc_8)

| | esc_7 (홍길동전) | esc_8 (동백꽃) |
|---|---|---|
| 모티브 | 허균 「홍길동전」 (김유정 고쳐씀 판본) | 김유정 「동백꽃」 — 한국 근대 단편 최초 |
| 테마 거울 | 부르지 못한 호칭의 회복 (아버지) | **거꾸로 적힌 마음의 해독 (바보)** |
| 신규 메커니즘 | 8 op (천간·반절·윷…) | **3 op — countingOut(셈노래 술래 짚기) · antonym(반어 쪽지) · marketDay(닷새장 달력 셈)** |
| 순서 장치 | 9종 | counting-out · taunt-reversal · market-cycle · lack-compare · ring-radius (전부 시리즈 최초) |
| 구조 | 5구획 9자물쇠, 60분 | 4구획 5자물쇠 + 사이퍼, 40분 — 응축형 |
| 앰비언트 | 까마귀·거문고 (WebAudio 합성) | **봄 산새·암탉 구구 + 호드기(버들피리)** — 산길부터 들려와 산기슭에서 가까워진다 |

- **자물쇠가 곧 원작**: "느 집엔 이거 없지?"(두 살강 결락 대조) · 거꾸로 말하는 점순(반어 쪽지) ·
  닭을 꺼내 간 셈노래(빈 홰 자리가 풀이의 자가검증) · 마름네 외상 치부("외상은 장날에 갚는 법") ·
  나무꾼의 그루터기(속엣것이 옛날이다).
- **사이퍼 = 의식(ritual)**: 광주리 보자기의 숯글씨 쌍좌표 × 보퉁이 속 잡지 낱장(그 대목 verbatim) → 두 글자.
  입력하는 순간, 평생 욕인 줄 알았던 말이 거꾸로 적힌 부름이었음이 드러난다.
- 전 정답·발췌 좌표는 maker(puzzle/scenario/game-forge) 게이트가 기계 재계산으로 검증
  (`escape/maker/game-forge/build-dongbaek.ts` — 게이트 16종 전 PASS).

## 개발

```bash
npm ci
npm run dev        # 개발 서버
npm run build      # tsc -b && vite build
node scripts/verify.mjs   # 헤드리스 전체 완주(5자물쇠+사이퍼 실입력 + 세이브/힌트/인터스티셜)
```

- 게임 데이터(`src/game/config.json`·`clues.json`)는 손으로 고치지 않는다 —
  `escape/maker/game-forge/build-dongbaek.ts` 가 단일 진실 원천(fixture)에서 emit.
- 배경 회화는 `/2img`(gpt-image-2) 생성 — `scripts/gen-art.mjs`. 슬롯 정합은 layout-preview 로 검수.

## 배포

main 에 push 하면 GitHub Actions 가 GitHub Pages 로 배포한다(base `/esc_8/`).

## 크레딧

- 원작: 김유정 「동백꽃」 (1936 『조광』 5월호) — 위키문헌, PD-old-70.
  강원 방언의 "동백꽃"은 생강나무(Lindera obtusiloba)의 노란 꽃이다 — 빨간 동백이 아니다.
- 제작: maker 도구체인 (puzzle-forge · scenario-forge · game-forge) + escape-engine 런타임 (esc_7 템플릿).
