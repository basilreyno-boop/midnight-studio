import type { ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { ABSURD, ASTRA, MIDNIGHT, RELIC } from './scenes'
import { ABYSS, FORGE, FROST, NEON, SAKURA, TERMINAL } from './scenes2'

export type ThemeId =
  | 'midnight'
  | 'relic'
  | 'astra'
  | 'absurd'
  | 'abyss'
  | 'neon'
  | 'sakura'
  | 'forge'
  | 'frost'
  | 'terminal'

export type StudioTheme = {
  id: ThemeId
  name: string
  emoji: string
  tagline: string
  accent: string
  scene: string
  look: ThemeSetArgs
  // Status-line flavour shown while a tool runs.
  verbs: readonly string[]
  problems: string[]
  // Plain colors for previews outside the app (the web picker).
  preview: { base: string; ink: string; muted: string }
}

const build = (
  id: ThemeId,
  meta: Omit<StudioTheme, 'id' | 'look' | 'problems' | 'scene' | 'preview'>,
  colors: Parameters<typeof makeColors>[0],
  scene: string,
  style: ThemeStyle,
  sound: ThemeSound,
  glass: { blur: number; tint: string; opacity: number },
): StudioTheme => {
  const { theme, problems } = makeColors(colors)
  const anchors = colors.dark?.gray?.anchors

  return {
    id,
    ...meta,
    scene,
    problems,
    preview: {
      base: anchors?.['surface-0'] ?? '#101010',
      ink: anchors?.['text-primary'] ?? '#ffffff',
      muted: anchors?.['text-muted'] ?? '#aaaaaa',
    },
    look: {
      colors: theme,
      backdrop: { scene: id, glass },
      overrideColorScheme: 'dark',
      style,
      sound,
    },
  }
}

export const THEMES: Record<ThemeId, StudioTheme> = {
  midnight: build(
    'midnight',
    {
      name: 'Midnight Studio',
      emoji: '◆',
      tagline: 'Calm violet aurora. The sensible one.',
      accent: '#a78bfa',
      verbs: ['thinking in violet', 'humming quietly', 'aurora-ing'],
    },
    {
      label: 'Midnight Studio',
      only: 'dark',
      roles: { accent: '#8b5cf6', danger: '#e5484d', success: '#3fb97f', warning: '#e0a43a', pro: '#d16ad8' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#0f0d1a',
            'surface-1': '#161323',
            'surface-2': '#1c192c',
            'surface-3': '#221f34',
            'text-primary': '#ece9fb',
            'text-secondary': '#c3bde0',
            'text-muted': '#a39cc4',
          },
        },
      },
    },
    MIDNIGHT,
    {
      Text: { fontSize: 15, lineHeight: 24 },
      UserMessage: { backgroundColor: '#1c192c', borderColor: '#8b5cf6', borderWidth: 1, radius: 14, padding: 14 },
      ToolUse: { backgroundColor: '#161323', radius: 8, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'sine', notes: ['A2', 'E3'], drone: true, gain: 0.12, filter: { type: 'lowpass', hz: 500, to: 900 } },
          { wave: 'bell', notes: ['E5', 'G5', 'B5', 'D6'], scatter: 0.08, gain: 0.08, release: 3 },
        ],
        reverb: 0.5,
      },
      cues: {
        done: { layers: [{ wave: 'bell', notes: ['E5', 'B5'], step: 0.12, gain: 0.25 }] },
      },
    },
    { blur: 4, tint: '#0f0d1a', opacity: 0.72 },
  ),

  relic: build(
    'relic',
    {
      name: 'Relic Hunter',
      emoji: '🏺',
      tagline: 'Torchlight, dust, and code that belongs in a museum.',
      accent: '#f0a04b',
      verbs: [
        'dusting off ancient stack traces',
        'avoiding the rolling boulder',
        'deciphering hieroglyphs (they are YAML)',
        'checking the idol for weight sensors',
        'swinging across a dependency chasm',
        'reading the map upside down',
      ],
    },
    {
      label: 'Relic Hunter',
      only: 'dark',
      roles: { accent: '#e8913a', danger: '#d9534f', success: '#8fb35a', warning: '#e6b84a', pro: '#c792ea' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#17100a',
            'surface-1': '#20170f',
            'surface-2': '#281d13',
            'surface-3': '#2e2217',
            'text-primary': '#f3e6cf',
            'text-secondary': '#d6c3a2',
            'text-muted': '#b8a17d',
          },
        },
      },
    },
    RELIC,
    {
      Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 26 },
      Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 1, color: '#f0a04b' },
      UserMessage: [
        { backgroundColor: '#e9d9b6', color: '#2b1d0e', radius: 3, padding: 16, rotate: -0.8, shadow: { x: 0, y: 4, blur: 12, color: '#000a' } },
        { backgroundColor: '#e3cfa6', color: '#2b1d0e', radius: 3, padding: 16, rotate: 0.7, shadow: { x: 0, y: 4, blur: 12, color: '#000a' } },
      ],
      AssistantMessage: { backgroundColor: '#20170fee', borderColor: '#6b4a26', borderWidth: 1, radius: 6, padding: 14 },
      ToolUse: { fontFamily: ['serif'], backgroundColor: '#281d13', borderColor: '#8a6a2e', borderWidth: 1, radius: 4, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'brown', drone: true, gain: 0.22, filter: { type: 'lowpass', hz: 400, to: 800 } },
          { wave: 'crackle', drone: true, gain: 0.18 },
          { wave: 'triangle', notes: ['D3', 'F3', 'A3', 'C4'], scatter: 0.05, gain: 0.06, attack: 0.4, release: 3 },
        ],
        reverb: 0.6,
      },
      cues: {
        send: { layers: [{ wave: 'brown', gain: 0.3, attack: 0.01, release: 0.4, filter: { type: 'lowpass', hz: 900, to: 200 } }] },
        done: { layers: [{ wave: 'bell', notes: ['D4', 'A4'], step: 0.18, gain: 0.3, release: 2 }], reverb: 0.5 },
        error: { layers: [{ wave: 'saw', notes: ['D2'], glide: -7, gain: 0.25, release: 1, filter: { type: 'lowpass', hz: 600 } }] },
      },
    },
    { blur: 4, tint: '#17100a', opacity: 0.72 },
  ),

  astra: build(
    'astra',
    {
      name: 'Ad Astra',
      emoji: '🪐',
      tagline: 'Slow orbit. Long silences. Ground control is typing.',
      accent: '#f0b35a',
      verbs: [
        'adjusting orbital trajectory',
        'pinging ground control',
        'recalibrating the gyroscope',
        'drifting past Neptune',
        'running pre-flight checklist',
        'compressing the void',
      ],
    },
    {
      label: 'Ad Astra',
      only: 'dark',
      roles: { accent: '#f0b35a', danger: '#ef5b5b', success: '#4fd1a5', warning: '#f7c948', pro: '#7aa2f7' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#05070f',
            'surface-1': '#0b0f1c',
            'surface-2': '#111626',
            'surface-3': '#161c2e',
            'text-primary': '#e8edf7',
            'text-secondary': '#b6c0d6',
            'text-muted': '#8f9bb5',
          },
        },
      },
    },
    ASTRA,
    {
      Text: { fontSize: 15, lineHeight: 25, letterSpacing: 0.3 },
      Heading: { letterSpacing: 3, color: '#f0b35a', fontWeight: 'medium' },
      UserMessage: { backgroundColor: '#0b0f1cee', borderColor: '#f0b35a', borderWidth: 1, radius: 2, paddingX: 18, paddingY: 12 },
      AssistantMessage: { backgroundColor: '#05070fd9', radius: 2, padding: 12 },
      ToolUse: { fontFamily: ['code'], color: '#f0b35a', backgroundColor: '#0b0f1c', borderColor: '#f0b35a55', borderWidth: 1, radius: 0, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'sine', notes: ['C2', 'G2'], drone: true, gain: 0.18, tremolo: { hz: 0.1, depth: 0.4 } },
          { wave: 'pink', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 300, to: 700 } },
          { wave: 'sine', notes: ['C6', 'G6', 'E6'], scatter: 0.12, gain: 0.05, release: 0.2, pan: 0.6 },
        ],
        reverb: 0.7,
      },
      cues: {
        send: { layers: [{ wave: 'sine', notes: ['A5', 'E6'], step: 0.07, gain: 0.2, release: 0.15 }] },
        tool: { layers: [{ wave: 'sine', notes: ['C6'], gain: 0.07, release: 0.06 }] },
        done: { layers: [{ wave: 'sine', notes: ['E5', 'A5', 'E6'], step: 0.1, gain: 0.22, release: 0.8 }], reverb: 0.6 },
      },
    },
    { blur: 4, tint: '#05070f', opacity: 0.72 },
  ),

  absurd: build(
    'absurd',
    {
      name: 'Cosmic Nonsense',
      emoji: '🦆',
      tagline: 'Rubber ducks in orbit. Nothing here is serious.',
      accent: '#ff3ea5',
      verbs: [
        'consulting the rubber duck council',
        'buttering the toast of destiny',
        'negotiating with a banana',
        'staring into the eyeball (it stares back)',
        'reticulating splines ironically',
        'turning it off and on again, cosmically',
        'asking the pizza for a code review',
        'summoning 0.7 of a wizard',
      ],
    },
    {
      label: 'Cosmic Nonsense',
      only: 'dark',
      roles: { accent: '#ff3ea5', danger: '#ff4d4d', success: '#9ef01a', warning: '#ffd60a', pro: '#00f5d4' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#0c0218',
            'surface-1': '#140424',
            'surface-2': '#1b0730',
            'surface-3': '#200a38',
            'text-primary': '#fbefff',
            'text-secondary': '#dcc6ee',
            'text-muted': '#bba3d1',
          },
        },
      },
    },
    ABSURD,
    {
      Text: { fontSize: 16, lineHeight: 25, fontWeight: 'medium' },
      Heading: { fontFamily: ['cursive'], color: '#9ef01a', fontWeight: 'bold' },
      UserMessage: [
        { backgroundColor: '#ff3ea5', color: '#1a0026', fontWeight: 'semibold', radius: 22, padding: 14, rotate: -2, shadow: { x: 4, y: 4, blur: 0, color: '#00f5d4' } },
        { backgroundColor: '#ffd60a', color: '#1a0026', fontWeight: 'semibold', radius: 22, padding: 14, rotate: 1.8, shadow: { x: -4, y: 4, blur: 0, color: '#9b5de5' } },
        { backgroundColor: '#00f5d4', color: '#1a0026', fontWeight: 'semibold', radius: 22, padding: 14, rotate: -1, shadow: { x: 4, y: 4, blur: 0, color: '#ff3ea5' } },
      ],
      AssistantMessage: { backgroundColor: '#140424ee', borderColor: '#9b5de5', borderWidth: 2, radius: 18, padding: 14 },
      ToolUse: { fontFamily: ['code'], color: '#9ef01a', backgroundColor: '#1b0730', borderColor: '#9ef01a', borderWidth: 1, radius: 12, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'triangle', notes: ['C3', 'G3'], drone: true, gain: 0.08, tremolo: { hz: 3, depth: 0.3 } },
          { wave: 'bell', notes: ['C5', 'E5', 'G5', 'A5', 'C6'], scatter: 0.3, gain: 0.07, release: 0.6, glide: 2 },
        ],
        reverb: 0.4,
      },
      cues: {
        send: { layers: [{ wave: 'sine', notes: ['C4'], glide: 12, gain: 0.25, release: 0.3 }] },
        tool: { layers: [{ wave: 'square', notes: ['G5'], glide: 5, gain: 0.04, release: 0.05, filter: { type: 'lowpass', hz: 2000 } }] },
        done: { layers: [{ wave: 'triangle', notes: ['C5', 'E5', 'G5', 'C6'], step: 0.07, gain: 0.25, release: 0.3 }] },
        error: { layers: [{ wave: 'saw', notes: ['G3', 'F#3', 'F3', 'E3'], step: 0.28, glide: -1, gain: 0.2, release: 0.4, filter: { type: 'lowpass', hz: 1200 } }] },
      },
    },
    { blur: 4, tint: '#0c0218', opacity: 0.72 },
  ),

  abyss: build(
    'abyss',
    {
      name: 'Abyss',
      emoji: '🪼',
      tagline: 'Two thousand metres down. The jellyfish do not care about your deadline.',
      accent: '#5fe3ff',
      verbs: [
        'descending past the twilight zone',
        'asking a jellyfish for directions',
        'equalising pressure',
        'following the bioluminescence',
        'sonar pinging the codebase',
      ],
    },
    {
      label: 'Abyss',
      only: 'dark',
      roles: { accent: '#38c8e8', danger: '#ff6b81', success: '#4be3a8', warning: '#f5c451', pro: '#b28dff' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#03111c',
            'surface-1': '#071a28',
            'surface-2': '#0b2233',
            'surface-3': '#0f293c',
            'text-primary': '#e2f6ff',
            'text-secondary': '#b3d3e2',
            'text-muted': '#8db0c2',
          },
        },
      },
    },
    ABYSS,
    {
      Text: { fontSize: 15, lineHeight: 25 },
      Heading: { color: '#5fe3ff', letterSpacing: 1 },
      UserMessage: { backgroundColor: '#0b2233', borderColor: '#38c8e8', borderWidth: 1, radius: 20, padding: 14 },
      AssistantMessage: { backgroundColor: '#03111ce6', radius: 14, padding: 12 },
      ToolUse: { backgroundColor: '#071a28', color: '#7fe9ff', radius: 12, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'brown', drone: true, gain: 0.2, filter: { type: 'lowpass', hz: 180, to: 420 } },
          { wave: 'sine', notes: ['D2', 'A2'], drone: true, gain: 0.1, tremolo: { hz: 0.08, depth: 0.5 } },
          { wave: 'sine', notes: ['A5', 'D6', 'F#6'], scatter: 0.1, gain: 0.05, release: 0.5, glide: 6 },
        ],
        reverb: 0.8,
      },
      cues: {
        send: { layers: [{ wave: 'sine', notes: ['D5'], glide: 7, gain: 0.2, release: 0.4 }], reverb: 0.6 },
        done: { layers: [{ wave: 'bell', notes: ['D5', 'A5'], step: 0.2, gain: 0.22, release: 2 }], reverb: 0.8 },
      },
    },
    { blur: 4, tint: '#03111c', opacity: 0.72 },
  ),

  neon: build(
    'neon',
    {
      name: 'Neon Rain',
      emoji: '🌧',
      tagline: 'It always rains in this city. The compiler never sleeps.',
      accent: '#ff2bd6',
      verbs: [
        'jacking into the mainframe',
        'dodging corporate ICE',
        'bribing the build server',
        'rerouting through a noodle bar',
        'decrypting in the rain',
      ],
    },
    {
      label: 'Neon Rain',
      only: 'dark',
      roles: { accent: '#ff2bd6', danger: '#ff4d6d', success: '#b6ff3c', warning: '#ffd166', pro: '#19e6ff' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#0a0514',
            'surface-1': '#120a20',
            'surface-2': '#190e2b',
            'surface-3': '#1f1234',
            'text-primary': '#f4eaff',
            'text-secondary': '#cdbde6',
            'text-muted': '#a896c7',
          },
        },
      },
    },
    NEON,
    {
      Text: { fontSize: 15, lineHeight: 24 },
      Heading: { color: '#19e6ff', letterSpacing: 2, fontWeight: 'bold' },
      UserMessage: { backgroundColor: '#190e2b', borderColor: '#ff2bd6', borderWidth: 2, radius: 4, padding: 14, shadow: { x: 0, y: 0, blur: 14, color: '#ff2bd688' } },
      AssistantMessage: { backgroundColor: '#0a0514e6', borderColor: '#19e6ff55', borderWidth: 1, radius: 4, padding: 12 },
      ToolUse: { fontFamily: ['code'], color: '#19e6ff', backgroundColor: '#120a20', borderColor: '#19e6ff', borderWidth: 1, radius: 2, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'pink', drone: true, gain: 0.16, filter: { type: 'highpass', hz: 1800 } },
          { wave: 'crackle', drone: true, gain: 0.08 },
          { wave: 'saw', notes: ['A1', 'E2'], drone: true, gain: 0.06, filter: { type: 'lowpass', hz: 300, to: 700 } },
        ],
        reverb: 0.5,
      },
      cues: {
        send: { layers: [{ wave: 'square', notes: ['E5', 'B5'], step: 0.06, gain: 0.1, release: 0.1, filter: { type: 'lowpass', hz: 2400 } }] },
        done: { layers: [{ wave: 'saw', notes: ['E4', 'G4', 'B4', 'E5'], step: 0.08, gain: 0.14, release: 0.5, filter: { type: 'lowpass', hz: 2000 } }], reverb: 0.5 },
      },
    },
    { blur: 4, tint: '#0a0514', opacity: 0.72 },
  ),

  sakura: build(
    'sakura',
    {
      name: 'Sakura Dusk',
      emoji: '🌸',
      tagline: 'Petals fall. Bugs are impermanent. So is this sprint.',
      accent: '#ff9cc7',
      verbs: [
        'watching a petal land',
        'sweeping the garden path',
        'brewing tea for the linter',
        'composing a haiku about null',
        'folding the diff into a crane',
      ],
    },
    {
      label: 'Sakura Dusk',
      only: 'dark',
      roles: { accent: '#f47fb1', danger: '#e5566b', success: '#7fc98a', warning: '#f1b860', pro: '#b497f0' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#160d1c',
            'surface-1': '#1e1226',
            'surface-2': '#26172f',
            'surface-3': '#2c1b36',
            'text-primary': '#fdeef5',
            'text-secondary': '#dcc4d2',
            'text-muted': '#b99fae',
          },
        },
      },
    },
    SAKURA,
    {
      Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 27 },
      Heading: { fontFamily: ['serif'], color: '#ff9cc7', fontWeight: 'medium', letterSpacing: 1 },
      UserMessage: { backgroundColor: '#fde3ee', color: '#3a1830', radius: 18, padding: 14, shadow: { x: 0, y: 3, blur: 10, color: '#0006' } },
      AssistantMessage: { backgroundColor: '#160d1ce6', radius: 16, padding: 14 },
      ToolUse: { backgroundColor: '#26172f', color: '#ffb7d5', radius: 14, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'pink', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 900, to: 1600 } },
          { wave: 'bell', notes: ['D5', 'E5', 'G5', 'A5', 'B5'], scatter: 0.12, gain: 0.07, release: 3 },
        ],
        reverb: 0.7,
      },
      cues: {
        send: { layers: [{ wave: 'bell', notes: ['A5'], gain: 0.18, release: 1 }] },
        done: { layers: [{ wave: 'bell', notes: ['D5', 'G5', 'B5'], step: 0.16, gain: 0.2, release: 2.5 }], reverb: 0.7 },
      },
    },
    { blur: 4, tint: '#160d1c', opacity: 0.72 },
  ),

  forge: build(
    'forge',
    {
      name: 'Ember Forge',
      emoji: '🌋',
      tagline: 'Everything is on fire. This is fine. It compiles hotter.',
      accent: '#ff8a1f',
      verbs: [
        'hammering the build into shape',
        'quenching a red-hot function',
        'stoking the furnace',
        'dodging a lava flow',
        'tempering the types',
      ],
    },
    {
      label: 'Ember Forge',
      only: 'dark',
      roles: { accent: '#ff7a1a', danger: '#ff4444', success: '#9ccc4a', warning: '#ffc233', pro: '#ff9ecf' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#110604',
            'surface-1': '#1a0a06',
            'surface-2': '#220e08',
            'surface-3': '#28110a',
            'text-primary': '#ffeadb',
            'text-secondary': '#e2c2ad',
            'text-muted': '#bf9c87',
          },
        },
      },
    },
    FORGE,
    {
      Text: { fontSize: 15, lineHeight: 24, fontWeight: 'medium' },
      Heading: { color: '#ff8a1f', fontWeight: 'bold', letterSpacing: 2 },
      UserMessage: { backgroundColor: '#ff7a1a', color: '#1a0803', fontWeight: 'semibold', radius: 6, padding: 14, shadow: { x: 0, y: 0, blur: 16, color: '#ff4d0088' } },
      AssistantMessage: { backgroundColor: '#110604e6', borderColor: '#5a1f0c', borderWidth: 1, radius: 6, padding: 12 },
      ToolUse: { backgroundColor: '#220e08', color: '#ffb347', borderColor: '#8a3a12', borderWidth: 1, radius: 4, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'brown', drone: true, gain: 0.24, filter: { type: 'lowpass', hz: 220, to: 500 } },
          { wave: 'crackle', drone: true, gain: 0.2 },
          { wave: 'bell', notes: ['C3', 'G3'], scatter: 0.04, gain: 0.07, release: 2 },
        ],
        reverb: 0.4,
      },
      cues: {
        send: { layers: [{ wave: 'bell', notes: ['C4'], gain: 0.25, release: 0.8 }, { wave: 'white', gain: 0.1, release: 0.08 }] },
        done: { layers: [{ wave: 'bell', notes: ['C4', 'G4', 'C5'], step: 0.14, gain: 0.25, release: 1.5 }], reverb: 0.4 },
      },
    },
    { blur: 4, tint: '#110604', opacity: 0.72 },
  ),

  frost: build(
    'frost',
    {
      name: 'Arctic Aurora',
      emoji: '❄️',
      tagline: 'Minus forty. Sky on fire. Cold enough to freeze a race condition.',
      accent: '#5dffc0',
      verbs: [
        'following the northern lights',
        'chipping ice off the cache',
        'mushing the sled dogs',
        'thawing a frozen process',
        'reading the sky for omens',
      ],
    },
    {
      label: 'Arctic Aurora',
      only: 'dark',
      roles: { accent: '#3fd9a4', danger: '#ff6b7d', success: '#5dffc0', warning: '#f7cf5a', pro: '#b47bff' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#04101a',
            'surface-1': '#081824',
            'surface-2': '#0c202e',
            'surface-3': '#102636',
            'text-primary': '#e9f8ff',
            'text-secondary': '#bcd6e2',
            'text-muted': '#93b1bf',
          },
        },
      },
    },
    FROST,
    {
      Text: { fontSize: 15, lineHeight: 25, letterSpacing: 0.2 },
      Heading: { color: '#5dffc0', fontWeight: 'medium', letterSpacing: 2 },
      UserMessage: { backgroundColor: '#e9f8ff', color: '#06202c', radius: 16, padding: 14, shadow: { x: 0, y: 2, blur: 12, color: '#5dffc055' } },
      AssistantMessage: { backgroundColor: '#04101ae6', radius: 12, padding: 12 },
      ToolUse: { backgroundColor: '#0c202e', color: '#8fe9ff', radius: 10, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'white', drone: true, gain: 0.08, filter: { type: 'bandpass', hz: 500, to: 1100 } },
          { wave: 'sine', notes: ['E3', 'B3', 'G#4'], drone: true, gain: 0.07, tremolo: { hz: 0.07, depth: 0.6 } },
          { wave: 'bell', notes: ['B5', 'E6', 'G#6'], scatter: 0.06, gain: 0.05, release: 3 },
        ],
        reverb: 0.8,
      },
      cues: {
        send: { layers: [{ wave: 'bell', notes: ['E6'], gain: 0.15, release: 0.8 }] },
        done: { layers: [{ wave: 'bell', notes: ['E5', 'G#5', 'B5', 'E6'], step: 0.1, gain: 0.18, release: 2 }], reverb: 0.8 },
      },
    },
    { blur: 4, tint: '#04101a', opacity: 0.72 },
  ),

  terminal: build(
    'terminal',
    {
      name: 'Phosphor Terminal',
      emoji: '📟',
      tagline: '1983 called. It wants its green screen back. We said no.',
      accent: '#39ff7a',
      verbs: [
        'dialling in at 2400 baud',
        'rewinding the tape drive',
        'blowing dust off the cartridge',
        'defragmenting the floppy',
        'waiting for the modem handshake',
      ],
    },
    {
      label: 'Phosphor Terminal',
      only: 'dark',
      roles: { accent: '#39ff7a', danger: '#ff5f56', success: '#39ff7a', warning: '#ffd866', pro: '#5ff5d0' },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#020a05',
            'surface-1': '#05120a',
            'surface-2': '#081a0e',
            'surface-3': '#0a2012',
            'text-primary': '#c9ffd9',
            'text-secondary': '#93dba9',
            'text-muted': '#72b789',
          },
        },
      },
    },
    TERMINAL,
    {
      Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 23 },
      Heading: { fontFamily: ['mono'], color: '#39ff7a', fontWeight: 'bold', letterSpacing: 2 },
      UserMessage: { fontFamily: ['mono'], backgroundColor: '#081a0e', color: '#c9ffd9', borderColor: '#39ff7a', borderWidth: 1, radius: 0, padding: 12 },
      AssistantMessage: { backgroundColor: '#020a05e6', radius: 0, padding: 12 },
      ToolUse: { fontFamily: ['mono'], color: '#39ff7a', backgroundColor: '#05120a', borderColor: '#1f7a3f', borderWidth: 1, radius: 0, paddingX: 10 },
    },
    {
      ambience: {
        layers: [
          { wave: 'saw', notes: ['B1'], drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 240 } },
          { wave: 'white', drone: true, gain: 0.03, filter: { type: 'highpass', hz: 5000 } },
          { wave: 'square', notes: ['C6', 'E6', 'G6', 'C7'], scatter: 0.2, gain: 0.02, release: 0.04 },
        ],
      },
      cues: {
        send: { layers: [{ wave: 'square', notes: ['C6'], gain: 0.08, release: 0.05 }] },
        tool: { layers: [{ wave: 'square', notes: ['G5'], gain: 0.03, release: 0.03 }] },
        done: { layers: [{ wave: 'square', notes: ['C5', 'E5', 'G5', 'C6'], step: 0.07, gain: 0.08, release: 0.1 }] },
        error: { layers: [{ wave: 'square', notes: ['C3', 'C3'], step: 0.2, gain: 0.1, release: 0.15 }] },
      },
    },
    { blur: 4, tint: '#020a05', opacity: 0.72 },
  ),
}

export const ORDER: readonly ThemeId[] = [
  'midnight',
  'relic',
  'astra',
  'absurd',
  'abyss',
  'neon',
  'sakura',
  'forge',
  'frost',
  'terminal',
]

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === 'string' && (ORDER as readonly string[]).includes(value)
