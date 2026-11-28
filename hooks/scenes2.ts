// Six more animated backdrops. Same rules as scenes.ts: pure vector, CSS animation,
// motion applied to a few groups instead of many single shapes so it stays smooth.
import { r1, rng } from './scenes'

const SVG = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"'

// Dots scattered over the view, split into groups that move together.
const dotGroups = (seed: number, groups: number, each: number, cls: string, rMin: number, rMax: number, tall = 1000) => {
  const rand = rng(seed)
  let out = ''

  for (let g = 0; g < groups; g++) {
    let dots = ''

    for (let i = 0; i < each; i++) {
      dots += `<circle cx="${r1(rand() * 1600)}" cy="${r1(rand() * tall)}" r="${r1(rMin + rand() * (rMax - rMin))}"/>`
    }

    out += `<g class="${cls} ${cls}${g}">${dots}</g>`
  }

  return out
}

// ── Abyss: deep sea, jellyfish, light shafts ─────────────────────────────────
const jelly = (x: number, s: number, color: string, cls: string) => `
<g class="rise ${cls}"><g transform="translate(${x} 0) scale(${s})"><g class="pulse">
<path d="M-60 0 C-60 -70 60 -70 60 0 C40 12 20 4 0 12 C-20 4 -40 12 -60 0 Z" fill="${color}" opacity="0.55"/>
<path d="M-40 -8 C-36 -44 36 -44 40 -8" fill="none" stroke="#fff" stroke-width="3" opacity="0.35"/>
<path d="M-36 10 q-10 40 0 80 q10 40 0 80 M-12 12 q-10 50 0 100 q10 40 0 70 M12 12 q10 50 0 100 q-10 40 0 70 M36 10 q10 40 0 80 q-10 40 0 80" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
</g></g></g>`

export const ABYSS = `<svg ${SVG}>
<defs>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06304a"/><stop offset="0.5" stop-color="#031526"/><stop offset="1" stop-color="#010409"/></linearGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe9ff" stop-opacity="0.22"/><stop offset="1" stop-color="#7fe9ff" stop-opacity="0"/></linearGradient>
</defs>
<style>
.rays{will-change:transform;transform-origin:800px -200px;animation:sway 16s ease-in-out infinite alternate}
.rise{will-change:transform;animation:up linear infinite}
.j0{animation-duration:58s}.j1{animation-duration:74s;animation-delay:-30s}.j2{animation-duration:66s;animation-delay:-48s}.j3{animation-duration:90s;animation-delay:-12s}
.pulse{will-change:transform;transform-box:fill-box;transform-origin:50% 0;animation:pulse 4.5s ease-in-out infinite alternate}
.bub{fill:#bff3ff;opacity:0.35;will-change:transform;animation:bub linear infinite}
.bub0{animation-duration:22s}.bub1{animation-duration:30s;animation-delay:-9s}.bub2{animation-duration:38s;animation-delay:-21s}
.kelp{will-change:transform;transform-origin:800px 1000px;animation:kelp 9s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
@keyframes up{from{transform:translateY(1150px)}to{transform:translateY(-320px)}}
@keyframes pulse{from{transform:scale(1,1)}to{transform:scale(0.9,1.1)}}
@keyframes bub{from{transform:translateY(300px)}to{transform:translateY(-1000px)}}
@keyframes kelp{from{transform:skewX(-3deg)}to{transform:skewX(3deg)}}
</style>
<rect width="1600" height="1000" fill="url(#sea)"/>
<g class="rays"><path d="M300 -200 L120 1000 L340 1000 Z M700 -200 L620 1000 L900 1000 Z M1150 -200 L1180 1000 L1420 1000 Z" fill="url(#ray)"/></g>
${jelly(220, 1.2, '#ff7ad9', 'j0')}${jelly(1380, 0.9, '#7fe9ff', 'j1')}${jelly(1080, 0.6, '#b28dff', 'j2')}${jelly(520, 0.5, '#7fffd4', 'j3')}
${dotGroups(41, 3, 7, 'bub', 2, 6)}
<g class="kelp" fill="#02202c"><path d="M80 1000 q-30 -120 10 -220 q30 -90 -6 -170 q60 80 34 180 q-24 110 22 210 Z"/><path d="M1460 1000 q30 -140 -10 -250 q-26 -80 10 -150 q-60 70 -40 170 q24 120 -20 230 Z"/><path d="M1300 1000 q20 -80 -6 -150 q40 60 26 150 Z"/><path d="M240 1000 q-16 -70 8 -130 q-40 50 -30 130 Z"/></g>
<path d="M0 1000 V950 Q200 910 400 946 T800 950 T1200 940 T1600 952 V1000 Z" fill="#01070d"/>
</svg>`

// ── Neon Rain: wet city at night ─────────────────────────────────────────────
const skyline = (seed: number, base: number, minH: number, maxH: number, fill: string, windows: string) => {
  const rand = rng(seed)
  let out = ''
  let x = -20

  while (x < 1620) {
    const w = 70 + Math.floor(rand() * 110)
    const h = minH + Math.floor(rand() * (maxH - minH))
    out += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 40}" fill="${fill}"/>`

    if (windows !== '') {
      for (let wy = base - h + 18; wy < base - 20; wy += 34) {
        for (let wx = x + 12; wx < x + w - 16; wx += 26) {
          if (rand() < 0.3) {
            out += `<rect x="${wx}" y="${wy}" width="10" height="14" fill="${rand() < 0.5 ? windows : '#ffd27a'}" opacity="${r1(0.3 + rand() * 0.5)}"/>`
          }
        }
      }
    }

    x += w + 6
  }

  return out
}

const rain = (seed: number, count: number, cls: string) => {
  const rand = rng(seed)
  let out = ''

  for (let i = 0; i < count; i++) {
    const x = r1(rand() * 1700 - 50)
    const y = r1(rand() * 1000)
    const len = r1(40 + rand() * 60)
    // Drawn twice, one screen apart, so the loop has no seam.
    out += `<path d="M${x} ${y} l-10 ${len} M${x} ${y - 1000} l-10 ${len}"/>`
  }

  return `<g class="rain ${cls}">${out}</g>`
}

export const NEON = `<svg ${SVG}>
<defs>
<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07030f"/><stop offset="0.7" stop-color="#1a0a2e"/><stop offset="1" stop-color="#2a0d3a"/></linearGradient>
<linearGradient id="wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2bd6" stop-opacity="0.28"/><stop offset="1" stop-color="#19e6ff" stop-opacity="0"/></linearGradient>
<radialGradient id="haze"><stop offset="0" stop-color="#ff2bd6" stop-opacity="0.3"/><stop offset="1" stop-color="#ff2bd6" stop-opacity="0"/></radialGradient>
</defs>
<style>
.rain{stroke:#9fdcff;stroke-width:1.6;stroke-linecap:round;will-change:transform;animation:fall linear infinite}
.r0{opacity:0.45;animation-duration:1.5s}.r1{opacity:0.3;animation-duration:2.1s}.r2{opacity:0.2;animation-duration:2.9s}
.sign{will-change:opacity;animation:buzz 7s ease-in-out infinite}
.sign.b{animation-duration:9s;animation-delay:-3s}
.haze{will-change:opacity;animation:glow 6s ease-in-out infinite alternate}
.car{will-change:transform;animation:fly 26s linear infinite}
@keyframes fall{from{transform:translateY(0)}to{transform:translateY(1000px)}}
@keyframes buzz{0%,88%,100%{opacity:1}92%{opacity:0.65}}
@keyframes glow{from{opacity:0.6}to{opacity:1}}
@keyframes fly{from{transform:translateX(-200px)}to{transform:translateX(1900px)}}
</style>
<rect width="1600" height="1000" fill="url(#nsky)"/>
<ellipse class="haze" cx="800" cy="760" rx="900" ry="300" fill="url(#haze)"/>
${skyline(3, 760, 160, 420, '#150a26', '')}
<g class="car"><circle cx="0" cy="300" r="4" fill="#fff"/><rect x="-46" y="298" width="40" height="3" fill="#19e6ff" opacity="0.6"/></g>
${skyline(9, 860, 120, 360, '#0b0516', '#19e6ff')}
<g fill="none" stroke-width="5" stroke-linecap="round">
<g class="sign" stroke="#ff2bd6"><rect x="150" y="560" width="120" height="50" rx="6"/><path d="M170 598 v-26 l20 26 v-26 M206 585 h24 M240 572 v26 h16"/></g>
<g class="sign b" stroke="#19e6ff"><circle cx="1400" cy="520" r="34"/><path d="M1384 520 h32 M1400 504 v32"/></g>
<g class="sign" stroke="#b6ff3c"><path d="M900 640 l24 -34 l24 34 z"/></g>
</g>
<rect x="0" y="860" width="1600" height="140" fill="#07030f"/>
<rect x="0" y="860" width="1600" height="140" fill="url(#wet)"/>
${rain(17, 26, 'r0')}${rain(29, 22, 'r1')}${rain(53, 18, 'r2')}
</svg>`

// ── Sakura Dusk: falling petals ──────────────────────────────────────────────
const petals = (seed: number, count: number, cls: string) => {
  const rand = rng(seed)
  let out = ''

  for (let i = 0; i < count; i++) {
    const x = r1(rand() * 1800 - 200)
    const y = r1(rand() * 1000)
    const rot = Math.floor(rand() * 180)
    const s = r1(0.7 + rand() * 0.9)
    const shape = (dy: number) =>
      `<path transform="translate(${x} ${r1(y + dy)}) rotate(${rot}) scale(${s})" d="M0 -9 C7 -9 9 0 0 10 C-9 0 -7 -9 0 -9 Z"/>`
    out += shape(0) + shape(-1000)
  }

  return `<g class="petal ${cls}">${out}</g>`
}

const blossoms = (() => {
  const rand = rng(77)
  let out = ''

  for (let i = 0; i < 46; i++) {
    const t = rand()
    const x = r1(-20 + t * 520 + (rand() - 0.5) * 120)
    const y = r1(60 + t * 150 + (rand() - 0.5) * 110)
    out += `<circle cx="${x}" cy="${y}" r="${r1(9 + rand() * 12)}" fill="${rand() < 0.5 ? '#ffb7d5' : '#ff8fc0'}" opacity="${r1(0.6 + rand() * 0.35)}"/>`
  }

  return out
})()

export const SAKURA = `<svg ${SVG}>
<defs>
<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170d26"/><stop offset="0.55" stop-color="#4a2147"/><stop offset="1" stop-color="#a4526a"/></linearGradient>
<radialGradient id="moon"><stop offset="0" stop-color="#fff3e0"/><stop offset="0.7" stop-color="#ffd9c2"/><stop offset="1" stop-color="#ffd9c2" stop-opacity="0"/></radialGradient>
</defs>
<style>
.petal{fill:#ffc4dc;will-change:transform;animation:drift linear infinite}
.p0{opacity:0.9;animation-duration:18s}.p1{opacity:0.7;animation-duration:26s}.p2{opacity:0.5;animation-duration:36s}
.branch{will-change:transform;transform-origin:0 0;animation:bough 8s ease-in-out infinite alternate}
.moon{will-change:opacity;animation:glow 9s ease-in-out infinite alternate}
@keyframes drift{from{transform:translate(0,0)}to{transform:translate(160px,1000px)}}
@keyframes bough{from{transform:rotate(-0.8deg)}to{transform:rotate(1deg)}}
@keyframes glow{from{opacity:0.8}to{opacity:1}}
</style>
<rect width="1600" height="1000" fill="url(#dusk)"/>
<circle class="moon" cx="1280" cy="230" r="170" fill="url(#moon)"/>
<path d="M0 760 L220 560 L380 700 L560 500 L760 720 L900 620 L1100 780 L1320 590 L1600 800 V1000 H0 Z" fill="#3a1a3c" opacity="0.8"/>
<path d="M0 860 L260 720 L480 840 L740 700 L1000 860 L1260 740 L1600 880 V1000 H0 Z" fill="#231028"/>
<path d="M1040 1000 V820 h-40 l60 -40 l60 40 h-40 V1000 Z M1010 850 h100" fill="#140a1a" stroke="#140a1a" stroke-width="6"/>
<g class="branch"><path d="M-20 40 C140 90 260 110 420 220 M180 104 C240 60 300 50 360 60 M300 160 C330 220 380 260 440 280" fill="none" stroke="#2a1420" stroke-width="12" stroke-linecap="round"/>${blossoms}</g>
${petals(13, 9, 'p0')}${petals(31, 9, 'p1')}${petals(59, 8, 'p2')}
</svg>`

// ── Ember Forge: volcano, lava, rising sparks ────────────────────────────────
export const FORGE = `<svg ${SVG}>
<defs>
<linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0403"/><stop offset="0.7" stop-color="#2a0a04"/><stop offset="1" stop-color="#5a1605"/></linearGradient>
<radialGradient id="heat"><stop offset="0" stop-color="#ff6a00" stop-opacity="0.6"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
<radialGradient id="smoke"><stop offset="0" stop-color="#000" stop-opacity="0.6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<style>
.heat{will-change:opacity;animation:heat 5s ease-in-out infinite alternate}
.lava{will-change:opacity;animation:lava 4s ease-in-out infinite alternate}
.lava.b{animation-duration:6s}
.smoke{will-change:transform;animation:smoke 40s ease-in-out infinite alternate}
.ember{fill:#ffb347;will-change:transform,opacity;animation:ember linear infinite}
.ember0{animation-duration:12s}.ember1{animation-duration:17s;animation-delay:-6s}.ember2{animation-duration:23s;animation-delay:-14s}
@keyframes heat{from{opacity:0.6}to{opacity:1}}
@keyframes lava{from{opacity:0.55}to{opacity:1}}
@keyframes smoke{from{transform:translate(-80px,20px)}to{transform:translate(120px,-30px)}}
@keyframes ember{0%{opacity:0;transform:translate(0,200px)}15%{opacity:0.9}80%{opacity:0.6}100%{opacity:0;transform:translate(60px,-500px)}}
</style>
<rect width="1600" height="1000" fill="url(#fsky)"/>
<ellipse class="heat" cx="800" cy="420" rx="420" ry="260" fill="url(#heat)"/>
<g class="smoke"><ellipse cx="760" cy="200" rx="420" ry="180" fill="url(#smoke)"/><ellipse cx="1040" cy="120" rx="360" ry="150" fill="url(#smoke)"/></g>
<path d="M0 1000 L380 720 L640 440 L720 400 L880 400 L960 440 L1220 720 L1600 1000 Z" fill="#120604"/>
<path class="lava" d="M720 400 L880 400 L850 430 L750 430 Z" fill="#ff8a1f"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path class="lava" d="M790 430 L770 520 L800 600 L760 700 L790 800 L740 1000" stroke="#ff6a00" stroke-width="9"/>
<path class="lava b" d="M830 430 L860 540 L840 620 L900 740 L880 860 L940 1000" stroke="#ff9d2e" stroke-width="7"/>
<path class="lava b" d="M770 520 L700 610 L660 760 M860 540 L960 660 L1040 820" stroke="#ff4d00" stroke-width="5"/>
</g>
<ellipse class="heat" cx="800" cy="1000" rx="1000" ry="200" fill="url(#heat)"/>
${dotGroups(19, 3, 8, 'ember', 1.5, 4)}
</svg>`

// ── Arctic Aurora: curtains of light, snowfall ───────────────────────────────
const snow = (seed: number, count: number, cls: string, rMax: number) => {
  const rand = rng(seed)
  let out = ''

  for (let i = 0; i < count; i++) {
    const x = r1(rand() * 1700 - 100)
    const y = r1(rand() * 1000)
    const r = r1(1.2 + rand() * rMax)
    out += `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${r1(y - 1000)}" r="${r}"/>`
  }

  return `<g class="snow ${cls}">${out}</g>`
}

const pines = (() => {
  const rand = rng(88)
  let out = ''

  for (let x = -20; x < 1640; x += 46 + Math.floor(rand() * 50)) {
    const h = 90 + Math.floor(rand() * 130)
    const w = h * 0.32
    out += `<path d="M${x} ${920 - h} l${r1(w)} ${r1(h * 0.45)} h${r1(-w * 0.5)} l${r1(w * 0.8)} ${r1(h * 0.55)} h${r1(-w * 2.6)} l${r1(w * 0.8)} ${r1(-h * 0.55)} h${r1(-w * 0.5)} Z"/>`
  }

  return out
})()

const stillStars = (() => {
  const rand = rng(21)
  let out = ''

  for (let i = 0; i < 70; i++) {
    out += `<circle cx="${r1(rand() * 1600)}" cy="${r1(rand() * 620)}" r="${r1(0.5 + rand() * 1.2)}"/>`
  }

  return out
})()

export const FROST = `<svg ${SVG}>
<defs>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020814"/><stop offset="1" stop-color="#0a2233"/></linearGradient>
<linearGradient id="au1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3dffb0" stop-opacity="0"/><stop offset="0.35" stop-color="#3dffb0" stop-opacity="0.5"/><stop offset="1" stop-color="#3dffb0" stop-opacity="0"/></linearGradient>
<linearGradient id="au2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ad1ff" stop-opacity="0"/><stop offset="0.4" stop-color="#5ad1ff" stop-opacity="0.4"/><stop offset="1" stop-color="#5ad1ff" stop-opacity="0"/></linearGradient>
<linearGradient id="au3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b47bff" stop-opacity="0"/><stop offset="0.3" stop-color="#b47bff" stop-opacity="0.35"/><stop offset="1" stop-color="#b47bff" stop-opacity="0"/></linearGradient>
</defs>
<style>
.au{will-change:transform,opacity;transform-origin:800px 0}
.a1{animation:wave 17s ease-in-out infinite alternate}
.a2{animation:wave 23s ease-in-out infinite alternate-reverse}
.a3{animation:wave 31s ease-in-out infinite alternate}
.snow{fill:#fff;will-change:transform;animation:snowfall linear infinite}
.s0{opacity:0.9;animation-duration:14s}.s1{opacity:0.6;animation-duration:21s}.s2{opacity:0.4;animation-duration:30s}
@keyframes wave{from{transform:translateX(-90px) skewX(-8deg);opacity:0.65}to{transform:translateX(90px) skewX(8deg);opacity:1}}
@keyframes snowfall{from{transform:translate(0,0)}to{transform:translate(60px,1000px)}}
</style>
<rect width="1600" height="1000" fill="url(#night)"/>
<g fill="#fff" opacity="0.7">${stillStars}</g>
<path class="au a1" d="M-100 120 Q200 20 480 140 T1000 120 T1700 100 V640 Q1300 560 1000 620 T480 600 T-100 640 Z" fill="url(#au1)"/>
<path class="au a2" d="M-100 200 Q300 80 620 220 T1200 180 T1700 220 V700 Q1300 640 900 690 T300 660 T-100 700 Z" fill="url(#au2)"/>
<path class="au a3" d="M-100 60 Q400 160 800 60 T1700 80 V520 Q1200 460 800 520 T-100 500 Z" fill="url(#au3)"/>
<g fill="#04121c">${pines}</g>
<path d="M0 1000 V900 Q300 850 620 900 T1200 890 T1600 910 V1000 Z" fill="#dff3ff" opacity="0.85"/>
<path d="M0 1000 V950 Q400 900 800 950 T1600 940 V1000 Z" fill="#fff"/>
${snow(15, 14, 's0', 2.6)}${snow(45, 14, 's1', 1.8)}${snow(75, 12, 's2', 1.2)}
</svg>`

// ── Phosphor Terminal: green CRT, digital rain ───────────────────────────────
const columns = (() => {
  const rand = rng(64)
  let out = ''

  for (let c = 0; c < 16; c++) {
    const x = 40 + c * 100 + Math.floor(rand() * 30)
    const dur = r1(6 + rand() * 8)
    const delay = r1(-rand() * 14)
    let cells = ''

    for (let i = 0; i < 11; i++) {
      const w = 8 + Math.floor(rand() * 10)
      cells += `<rect x="${x}" y="${-i * 26}" width="${w}" height="14" opacity="${r1(1 - i * 0.09)}" fill="${i === 0 ? '#d6ffe4' : '#39ff7a'}"/>`
    }

    out += `<g class="col" style="animation-duration:${dur}s;animation-delay:${delay}s">${cells}</g>`
  }

  return out
})()

export const TERMINAL = `<svg ${SVG}>
<defs>
<radialGradient id="crt" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#062812"/><stop offset="0.7" stop-color="#021006"/><stop offset="1" stop-color="#000"/></radialGradient>
<pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity="0.35"/></pattern>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39ff7a" stop-opacity="0"/><stop offset="1" stop-color="#39ff7a" stop-opacity="0.12"/></linearGradient>
</defs>
<style>
.col{will-change:transform;opacity:0.5;animation:rain linear infinite}
.beam{will-change:transform;animation:sweep 8s linear infinite}
.cur{animation:blink 1.6s steps(2,start) infinite}
.grid{will-change:opacity;animation:hum 7s ease-in-out infinite alternate}
@keyframes rain{from{transform:translateY(-40px)}to{transform:translateY(1320px)}}
@keyframes sweep{from{transform:translateY(-200px)}to{transform:translateY(1000px)}}
@keyframes blink{to{visibility:hidden}}
@keyframes hum{from{opacity:0.5}to{opacity:0.9}}
</style>
<rect width="1600" height="1000" fill="url(#crt)"/>
<g class="grid" stroke="#39ff7a" stroke-width="1" opacity="0.6"><path d="M0 250 H1600 M0 500 H1600 M0 750 H1600 M400 0 V1000 M800 0 V1000 M1200 0 V1000" opacity="0.12"/></g>
${columns}
<rect class="beam" x="0" y="0" width="1600" height="200" fill="url(#beam)"/>
<rect class="cur" x="60" y="930" width="16" height="26" fill="#39ff7a" opacity="0.8"/>
<rect width="1600" height="1000" fill="url(#lines)"/>
</svg>`
