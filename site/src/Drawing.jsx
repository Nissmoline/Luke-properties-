// Line drawing traced over the illustration, in its own 1536 × 1024 coordinates.
const balusters = (top, bottom, from, to, step) => {
  const at = (pts, x) => {
    const i = pts.findIndex((p) => p[0] >= x)
    if (i < 1) return pts[i < 0 ? pts.length - 1 : 0][1]
    const [[x1, y1], [x2, y2]] = [pts[i - 1], pts[i]]
    return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)
  }
  let d = ''
  for (let x = from; x <= to; x += step) d += `M${x} ${at(top, x).toFixed(1)}V${at(bottom, x).toFixed(1)}`
  return d
}
const middleTop = [[413, 665], [425, 645], [460, 620], [520, 595], [640, 562], [800, 522], [1000, 474], [1230, 412], [1536, 328]]
const middleBottom = [[413, 742], [440, 728], [500, 706], [600, 682], [720, 657], [1000, 600], [1230, 546], [1536, 470]]
const upperTop = [[552, 160], [565, 138], [600, 108], [660, 72], [720, 42], [800, 6], [815, 0]]
const upperBottom = [[552, 216], [640, 178], [720, 143], [815, 98], [900, 56], [1010, 0]]

const lines = [
  // upper balcony
  'M1010 0L720 143L560 213C480 246 437 285 437 325V425',
  'M1250 0L640 285C530 335 466 370 466 418C470 470 560 505 640 545',
  'M437 325C433 380 433 420 437 440C455 500 560 510 660 556',
  'M815 0L720 42C640 76 552 125 552 170V216',
  // middle balcony
  'M1536 470L1230 546L720 657C560 690 412 720 372 800C366 840 368 880 368 915',
  'M1536 637L1000 760L600 838C470 865 400 890 400 930C420 975 540 1000 642 1018',
  'M368 915C375 975 520 1005 640 1022',
  'M1536 328L1230 412L800 522L640 562C500 598 413 625 413 675V742',
  // walls and windows
  'M985 455V308L1198 205H1230V405',
  'M1198 205V415',
  'M1232 210L1536 72M1265 215V395M1450 130V345M1480 118V338',
  'M643 1022V980L710 960V1024M988 1024V868L1132 826V960M875 1024V915M1150 950V830L1536 720',
  // olive tree
  'M795 522C790 490 765 470 715 450M800 520C815 490 835 475 842 445M842 445C870 430 900 420 925 400M765 478C750 440 745 420 750 390',
]
// Olive foliage: short leaf strokes scattered over the crown. Seeded, so server and browser agree.
const crown = [[640, 330, 62, 50], [625, 420, 58, 48], [720, 320, 78, 62], [820, 320, 80, 62], [890, 370, 66, 62], [740, 410, 90, 50], [850, 420, 84, 44], [680, 480, 44, 36]]
let seed = 7
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const leaves = crown.map(([cx, cy, rx, ry]) => {
  let d = ''
  for (let i = 0; i < 62; i++) {
    const a = random() * Math.PI * 2, r = Math.sqrt(random())
    const x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry
    const t = -Math.PI / 2 + (random() - 0.5) * 2.4, l = 11 + random() * 9
    const ex = Math.cos(t) * l, ey = Math.sin(t) * l
    d += `M${x.toFixed(1)} ${y.toFixed(1)}q${(ex / 2 - ey * 0.18).toFixed(1)} ${(ey / 2 + ex * 0.18).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
  }
  return d
})
const fine = [...leaves, balusters(upperTop, upperBottom, 566, 990, 15), balusters(middleTop, middleBottom, 427, 1530, 17)]

export default function Drawing() {
  return (
    <svg className="drawing" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map((d) => <path key={d} d={d} pathLength="1" />)}
      {fine.map((d) => <path key={d} d={d} className="fine" />)}
    </svg>
  )
}
