// esc_8 아트 일괄 생성 — manifest 5장 + 극화면·인터스티셜 5장을 2img(generate.mjs)로 순차 생성.
import { readFileSync, mkdirSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { homedir } from 'node:os'

const GEN = join(homedir(), '.claude', 'skills', '2img', 'scripts', 'generate.mjs')
const ROOT = 'C:/Users/jjh07/Documents/files/games/esc_8/public'
const MANIFEST = 'C:/Users/jjh07/Documents/files/games/escape/maker/game-forge/out/dongbaek/manifest.json'

const STYLE =
  'Korean rural spring in 1936 Gangwon mountains, warm pastoral watercolor on hanji paper, ' +
  'hand-drawn 2D, painterly texture, soft nostalgic palette. '
const NEG =
  ' Important: no text, no letters, no watermark, no signature, no UI, no frame, no modern objects; ' +
  'any blossoms are small round YELLOW spicebush flower clusters (Lindera obtusiloba), never red camellia.'

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))
const jobs = manifest.items.map((it) => ({
  out: `${ROOT}/rooms/${it.id}.png`,
  prompt: it.prompt + NEG,
}))

jobs.push(
  {
    out: `${ROOT}/art/intro.png`,
    prompt: STYLE +
      'Title key art: a mountain hillside at golden dusk blanketed with yellow spicebush blossoms between large boulders, ' +
      'seen from a distance; the small back-view silhouette of a Korean village girl in 1936 hanbok sitting on a flat rock ' +
      'playing a willow whistle; wide 16:9 landscape, cinematic warm light.' + NEG,
  },
  {
    out: `${ROOT}/art/ending.png`,
    prompt: STYLE +
      'Close-up of profuse yellow spicebush blossoms in full bloom filling the frame, golden-pink sunset light seeping ' +
      'between the flower clusters, dreamy and fragrant mood, soft focus edges; wide 16:9 landscape.' + NEG,
  },
  {
    out: `${ROOT}/art/fail.png`,
    prompt: STYLE +
      'An empty thatched-roof farmhouse yard at dusk after sunset, dim violet-brown twilight, an empty wooden chicken coop ' +
      'with a bare perch, long shadows, lonely quiet mood; wide 16:9 landscape.' + NEG,
  },
  {
    out: `${ROOT}/art/gamja-1.png`,
    prompt: STYLE +
      'Flashback memory scene by a brushwood fence in warm spring sunlight: close-up of a Korean village girl\'s hands in ' +
      'an apron offering three steaming hot potatoes, soft warm tones, shallow depth; wide 16:9 landscape.' + NEG,
  },
  {
    out: `${ROOT}/art/gamja-2.png`,
    prompt: STYLE +
      'Two roosters fighting in a flurry of feathers in the middle of a yellow-blossom hillside at golden dusk — one large ' +
      'fierce rooster and one small battered rooster, feathers flying, dynamic motion; wide 16:9 landscape.' + NEG,
  },
)

mkdirSync(`${ROOT}/rooms`, { recursive: true })
mkdirSync(`${ROOT}/art`, { recursive: true })

let fail = 0
for (const j of jobs) {
  if (existsSync(j.out)) { console.log(`SKIP (exists): ${j.out}`); continue }
  console.log(`GEN → ${j.out}`)
  const r = spawnSync('node', [GEN, '--prompt', j.prompt, '--size', '1536x1024', '--quality', 'high', '--out', j.out], {
    stdio: 'inherit', timeout: 300000,
  })
  if (r.status !== 0) { console.error(`FAILED (${r.status}): ${j.out}`); fail += 1 }
}
console.log(fail === 0 ? 'ALL DONE' : `DONE WITH ${fail} FAILURES`)
process.exit(fail === 0 ? 0 : 1)
