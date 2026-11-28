// Animated SVG backdrops. Pure vector, CSS animation only, no comments inside the markup.

// Deterministic random so scenes are identical across reloads.
export const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296

  return seed / 4294967296
}

export const r1 = (n: number) => Math.round(n * 10) / 10

// ── Midnight: slow aurora ribbons ───────────────────────────────────────────
export const MIDNIGHT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="a1" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7c3aed" stop-opacity="0.55"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
<radialGradient id="a2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#22d3ee" stop-opacity="0.35"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
<radialGradient id="a3" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#db2777" stop-opacity="0.3"/><stop offset="1" stop-color="#db2777" stop-opacity="0"/></radialGradient>
</defs>
<style>
.b,.c,.d{will-change:transform}
.b{animation:drift 38s ease-in-out infinite alternate}
.c{animation:drift2 52s ease-in-out infinite alternate}
.d{animation:drift 64s ease-in-out infinite alternate-reverse}
@keyframes drift{from{transform:translate(-120px,-40px)}to{transform:translate(160px,60px)}}
@keyframes drift2{from{transform:translate(140px,80px)}to{transform:translate(-180px,-60px)}}
</style>
<rect width="1600" height="1000" fill="#0d0b17"/>
<ellipse class="b" cx="300" cy="180" rx="620" ry="260" fill="url(#a1)"/>
<ellipse class="c" cx="1300" cy="820" rx="560" ry="300" fill="url(#a2)"/>
<ellipse class="d" cx="1350" cy="140" rx="420" ry="200" fill="url(#a3)"/>
</svg>`

// ── Relic: torchlit temple, rising dust ──────────────────────────────────────
const relicDust = (() => {
  const rand = rng(7)
  let out = ''

  for (let g = 0; g < 3; g++) {
    let dots = ''

    for (let i = 0; i < 7; i++) {
      dots += `<circle cx="${r1(rand() * 1600)}" cy="${r1(200 + rand() * 800)}" r="${r1(1.2 + rand() * 2)}"/>`
    }

    out += `<g class="m m${g}">${dots}</g>`
  }

  return out
})()

const relicBlocks = (() => {
  let out = ''

  for (let row = 0; row < 12; row++) {
    const y = row * 90
    const shift = row % 2 === 0 ? 0 : 110

    for (let x = -shift; x < 1600; x += 220) {
      out += `<rect x="${x + 3}" y="${y + 3}" width="214" height="84" rx="4"/>`
    }
  }

  return out
})()

const relicGlyphs = (() => {
  let out = ''

  for (let i = 0; i < 16; i++) {
    const x = 50 + i * 100
    const kind = i % 4

    if (kind === 0) out += `<path d="M${x} 70 l20 -34 l20 34 z M${x + 12} 62 l8 -14 l8 14 z"/>`
    if (kind === 1) out += `<path d="M${x + 20} 52 m-18 0 a18 18 0 1 0 36 0 a12 12 0 1 0 -24 0 a6 6 0 1 0 12 0"/>`
    if (kind === 2) out += `<path d="M${x} 36 h40 v34 h-40 z M${x + 10} 46 h20 v14 h-20 z"/>`
    if (kind === 3) out += `<path d="M${x + 20} 34 v38 M${x + 4} 46 h32 M${x + 8} 62 h24"/>`
  }

  return out
})()

const torch = (x: number, cls: string) => `
<g transform="translate(${x} 420)">
<circle class="glow ${cls}" r="300" fill="url(#tg)"/>
<path d="M-10 0 L10 0 L5 150 L-5 150 Z" fill="#3b2614"/>
<path d="M-16 -4 h32 v10 h-32 z" fill="#5a3a1e"/>
<g class="flame ${cls}">
<path d="M0 -92 C 26 -60 24 -24 0 -4 C -24 -24 -26 -60 0 -92 Z" fill="#ff7a1a"/>
<path d="M0 -64 C 14 -44 13 -22 0 -8 C -13 -22 -14 -44 0 -64 Z" fill="#ffd166"/>
</g>
</g>`

export const RELIC = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140d07"/><stop offset="1" stop-color="#2a1a0e"/></linearGradient>
<radialGradient id="tg"><stop offset="0" stop-color="#ff9a3c" stop-opacity="0.5"/><stop offset="0.5" stop-color="#ff7a1a" stop-opacity="0.12"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></radialGradient>
</defs>
<style>
.blocks rect{fill:none;stroke:#4a3320;stroke-width:2;opacity:0.45}
.glyphs path{fill:none;stroke:#b8863b;stroke-width:3;opacity:0.35}
.glow{will-change:opacity;animation:glow 3.2s ease-in-out infinite alternate}
.glow.r{animation-duration:3.8s}
.flame{will-change:transform;transform-box:fill-box;transform-origin:50% 100%;animation:flick 2.2s ease-in-out infinite alternate}
.flame.r{animation-duration:2.6s}
.m{fill:#ffcf8a;will-change:transform,opacity;animation:rise linear infinite}
.m0{animation-duration:26s}
.m1{animation-duration:34s;animation-delay:-11s}
.m2{animation-duration:42s;animation-delay:-23s}
.sway{will-change:transform;animation:sway 9s ease-in-out infinite alternate;transform-origin:800px 0}
@keyframes glow{from{opacity:0.72}to{opacity:1}}
@keyframes flick{0%{transform:scale(1,1)}50%{transform:scale(0.96,1.04)}100%{transform:scale(1.03,0.97)}}
@keyframes rise{0%{opacity:0;transform:translate(0,80px)}20%{opacity:0.5}80%{opacity:0.4}100%{opacity:0;transform:translate(30px,-220px)}}
@keyframes sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
</style>
<rect width="1600" height="1000" fill="url(#bg)"/>
<g class="blocks">${relicBlocks}</g>
<g class="glyphs">${relicGlyphs}</g>
<g class="sway"><path d="M800 0 V120" stroke="#6b4a26" stroke-width="4"/><path d="M770 120 h60 l-10 24 h-40 z" fill="#8a6a2e" opacity="0.7"/></g>
${torch(110, 'l')}
${torch(1490, 'r')}
<g>${relicDust}</g>
<rect width="1600" height="1000" fill="url(#vig)"/>
</svg>`

// ── Astra: deep space, ringed planet, rotating stars ─────────────────────────
const stars = (seed: number, count: number, maxR: number, cls: string) => {
  const rand = rng(seed)
  let out = ''

  for (let i = 0; i < count; i++) {
    out += `<circle cx="${r1(-400 + rand() * 2400)}" cy="${r1(-700 + rand() * 2400)}" r="${r1(0.5 + rand() * maxR)}"/>`
  }

  return `<g class="${cls}" fill="#fff">${out}</g>`
}

export const ASTRA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="sky" cx="40%" cy="40%" r="80%"><stop offset="0" stop-color="#0b1430"/><stop offset="1" stop-color="#010208"/></radialGradient>
<radialGradient id="neb1"><stop offset="0" stop-color="#e2557a" stop-opacity="0.28"/><stop offset="1" stop-color="#e2557a" stop-opacity="0"/></radialGradient>
<radialGradient id="neb2"><stop offset="0" stop-color="#2dd4bf" stop-opacity="0.2"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
<radialGradient id="pl" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#f4c27a"/><stop offset="0.45" stop-color="#c46b2f"/><stop offset="1" stop-color="#2a0f06"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.85"/></linearGradient>
<linearGradient id="streak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0.9"/></linearGradient>
</defs>
<style>
.far,.mid,.near{will-change:transform;transform-origin:800px 500px}
.far{opacity:0.5;animation:spin 900s linear infinite}
.mid{opacity:0.75;animation:spin 600s linear infinite}
.near{opacity:0.95;animation:spin 420s linear infinite,tw 6s ease-in-out infinite alternate}
.neb{will-change:transform;animation:neb 90s ease-in-out infinite alternate}
.ring{animation:sheen 14s ease-in-out infinite alternate}
.orbit{will-change:transform;transform-origin:1330px 820px;animation:spin 48s linear infinite}
.shoot{opacity:0;animation:shoot 11s ease-in infinite}
.scan{will-change:transform;animation:scan 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes tw{from{opacity:0.55}to{opacity:1}}
@keyframes neb{from{transform:translate(-60px,20px)}to{transform:translate(80px,-40px)}}
@keyframes sheen{from{opacity:0.55}to{opacity:0.9}}
@keyframes shoot{0%,86%{opacity:0;transform:translate(0,0)}88%{opacity:1}96%{opacity:0;transform:translate(520px,240px)}100%{opacity:0;transform:translate(520px,240px)}}
@keyframes scan{from{transform:translateY(0)}to{transform:translateY(1000px)}}
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<ellipse class="neb" cx="380" cy="260" rx="560" ry="300" fill="url(#neb1)"/>
<ellipse class="neb" cx="1150" cy="300" rx="480" ry="260" fill="url(#neb2)" style="animation-direction:alternate-reverse"/>
${stars(11, 110, 0.9, 'far')}
${stars(23, 50, 1.4, 'mid')}
${stars(37, 22, 2.1, 'near tw')}
<g class="shoot"><path d="M140 120 L330 208" stroke="url(#streak)" stroke-width="2.4" stroke-linecap="round"/></g>
<g>
<ellipse class="ring" cx="1330" cy="820" rx="420" ry="80" fill="none" stroke="#e8c18a" stroke-width="10" opacity="0.7" transform="rotate(-14 1330 820)"/>
<circle cx="1330" cy="820" r="230" fill="url(#pl)"/>
<path d="M1110 800 q220 -40 440 0 M1120 860 q210 -30 420 0 M1140 740 q190 -40 380 -10" stroke="#7a3a16" stroke-width="10" fill="none" opacity="0.35"/>
<circle cx="1330" cy="820" r="230" fill="url(#shade)"/>
<path class="ring" d="M910 820 A420 80 0 0 0 1750 820" transform="rotate(-14 1330 820)" fill="none" stroke="#f3d3a0" stroke-width="10" opacity="0.8"/>
</g>
<g class="orbit"><circle cx="1330" cy="480" r="14" fill="#cfd6e6"/><circle cx="1326" cy="476" r="14" fill="#000" opacity="0.35"/></g>
<g stroke="#f0b35a" stroke-width="2" fill="none" opacity="0.55">
<path d="M40 90 V40 H90"/><path d="M1560 90 V40 H1510"/><path d="M40 910 V960 H90"/><path d="M1560 910 V960 H1510"/>
</g>
<rect class="scan" x="0" y="-4" width="1600" height="2" fill="#f0b35a" opacity="0.06"/>
</svg>`

// ── Absurd: synthwave void full of floating nonsense ─────────────────────────
const grid = (() => {
  let v = ''

  for (let i = -20; i <= 20; i++) {
    v += `<path d="M800 640 L${800 + i * 140} 1000"/>`
  }

  let h = ''

  for (let i = 0; i < 9; i++) {
    h += `<path class="hl" d="M-200 ${640 + i * 45} H1800" style="animation-delay:${-i * 0.5}s"/>`
  }

  return `<g class="grid">${v}${h}</g>`
})()

const duck = `<g><ellipse cx="0" cy="18" rx="46" ry="30" fill="#ffd60a"/><circle cx="20" cy="-14" r="24" fill="#ffd60a"/><path d="M40 -16 l26 4 l-26 10 z" fill="#ff7b00"/><circle cx="26" cy="-20" r="4" fill="#111"/><path d="M-30 10 q16 -18 34 0" stroke="#e0b800" stroke-width="5" fill="none"/></g>`
const toast = `<g><path d="M-44 -30 q0 -30 44 -30 q44 0 44 30 v66 h-88 z" fill="#d4a056"/><path d="M-34 -24 q0 -22 34 -22 q34 0 34 22 v52 h-68 z" fill="#f2d39a"/><circle cx="-12" cy="-4" r="4" fill="#111"/><circle cx="12" cy="-4" r="4" fill="#111"/><path d="M-12 12 q12 10 24 0" stroke="#111" stroke-width="3" fill="none"/></g>`
const eye = `<g><circle r="46" fill="#fff"/><g class="look"><circle r="20" fill="#2ec4b6"/><circle r="9" fill="#111"/><circle cx="6" cy="-6" r="4" fill="#fff"/></g><path d="M-46 0 q46 -60 92 0" stroke="#ff3ea5" stroke-width="5" fill="none"/></g>`
const pizza = `<g><path d="M0 -60 L48 40 Q0 58 -48 40 Z" fill="#f4a261"/><path d="M0 -46 L40 34 Q0 48 -40 34 Z" fill="#ffd166"/><circle cx="-8" cy="0" r="7" fill="#e63946"/><circle cx="12" cy="18" r="7" fill="#e63946"/><circle cx="-14" cy="26" r="6" fill="#e63946"/></g>`
const banana = `<g><path d="M-50 -10 Q0 60 54 -24 Q8 34 -40 -20 Z" fill="#ffe14d"/><path d="M-50 -10 l-8 -8" stroke="#6b4f1d" stroke-width="5"/></g>`
const cube = `<g><path d="M0 -40 L36 -20 L36 20 L0 40 L-36 20 L-36 -20 Z" fill="#9b5de5"/><path d="M0 -40 L36 -20 L0 0 L-36 -20 Z" fill="#c77dff"/><path d="M0 0 L36 -20 L36 20 L0 40 Z" fill="#7b2cbf"/></g>`

const floater = (x: number, y: number, s: number, art: string, dur: number, spin: number, delay: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g class="bob" style="animation-duration:${dur}s;animation-delay:${delay}s"><g class="spin" style="animation-duration:${spin}s">${art}</g></g></g>`

export const ABSURD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12002b"/><stop offset="0.62" stop-color="#3a0b4d"/><stop offset="0.64" stop-color="#0a0016"/><stop offset="1" stop-color="#05000d"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe66d"/><stop offset="1" stop-color="#ff3ea5"/></linearGradient>
<clipPath id="sunclip"><circle cx="1330" cy="300" r="150"/></clipPath>
</defs>
<style>
.grid path{stroke:#ff3ea5;stroke-width:2;opacity:0.55}
.hl{will-change:transform;animation:fwd 4.5s linear infinite}
.bob{will-change:transform;animation:bob ease-in-out infinite alternate}
.spin{will-change:transform;transform-box:fill-box;transform-origin:50% 50%;animation:spin linear infinite}
.look{animation:look 7s ease-in-out infinite}
.sunb{animation:sunb 6s ease-in-out infinite alternate}
.tw{will-change:opacity;animation:tw 4s ease-in-out infinite alternate}
@keyframes fwd{from{transform:translateY(0)}to{transform:translateY(45px)}}
@keyframes bob{from{transform:translate(0,-26px)}to{transform:translate(18px,26px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes look{0%,20%{transform:translate(0,0)}30%,45%{transform:translate(14px,-8px)}55%,70%{transform:translate(-14px,6px)}80%,100%{transform:translate(0,12px)}}
@keyframes sunb{from{transform:translateY(0)}to{transform:translateY(-14px)}}
@keyframes tw{from{opacity:0.2}to{opacity:0.9}}
</style>
<rect width="1600" height="1000" fill="url(#sk)"/>
${stars(5, 60, 1.3, 'tw')}
<g class="sunb"><g clip-path="url(#sunclip)"><rect x="1170" y="140" width="320" height="320" fill="url(#sun)"/><g fill="#3a0b4d"><rect x="1170" y="330" width="320" height="8"/><rect x="1170" y="360" width="320" height="12"/><rect x="1170" y="392" width="320" height="16"/><rect x="1170" y="426" width="320" height="22"/></g></g></g>
<path d="M0 640 L200 520 L330 600 L470 470 L620 640 Z M980 640 L1120 540 L1260 610 L1400 500 L1600 640 Z" fill="#1d0533" stroke="#9b5de5" stroke-width="2"/>
${grid}
${floater(150, 210, 1.1, duck, 6, 40, 0)}
${floater(1460, 640, 0.9, toast, 7, 26, -2)}
${floater(230, 760, 1.0, eye, 8, 90, -3)}
${floater(1130, 120, 0.8, pizza, 5.5, 18, -1)}
${floater(560, 110, 0.7, banana, 6.5, 14, -4)}
${floater(1500, 380, 0.75, cube, 9, 22, -5)}
${floater(80, 480, 0.6, cube, 7.5, 30, -2.5)}
${floater(1000, 860, 0.7, duck, 8.5, 34, -6)}
</svg>`
