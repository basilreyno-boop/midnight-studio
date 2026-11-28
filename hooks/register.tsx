import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { FeedItem, ThemeChoice } from '../types'
import { isThemeId, ORDER, THEMES } from './themes'

const PANE = 'studio-feed'
const STORE_KEY = 'theme'

const feed = atom({ plugin: 'midnight-studio', key: 'feed' } as const, [], { shape: 'feed-1' })
const prompts = atom({ plugin: 'midnight-studio', key: 'prompts' } as const, 0)
const tools = atom({ plugin: 'midnight-studio', key: 'tools' } as const, 0)
const current = atom({ plugin: 'midnight-studio', key: 'theme' } as const, 'midnight' as ThemeChoice)

const short = (text: string, n: number) => {
  const one = text.replace(/\s+/g, ' ').trim()

  return one.length > n ? `${one.slice(0, n - 1)}…` : one
}

const pick = <T,>(list: readonly T[], seed: number): T => list[Math.abs(Math.floor(seed)) % list.length] as T

const applyTheme = async ($: EngineInterface, id: ThemeChoice, announce: boolean) => {
  const theme = THEMES[id]
  const unpainted = theme.problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.log(`${theme.name}: ${unpainted}`)
  }

  try {
    const set = await $.theme.set(theme.look)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
  } catch (error) {
    // A build that refuses the sound or the style still gets the rest of the look.
    $.ui.log(`${theme.name}: ${String(error)}`)
    const { sound: _sound, ...silent } = theme.look

    try {
      await $.theme.set(silent)
    } catch (again) {
      $.ui.log(`${theme.name}: ${String(again)}`)
      const { style: _style, ...plain } = silent
      await $.theme.set(plain)
    }
  }

  await update($, current, () => id)
  await $.store.set(STORE_KEY, id)

  if (announce) {
    $.ui.toast(`${theme.emoji} ${theme.name}: ${theme.tagline}`)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const saved = await $.store.get(STORE_KEY)
    await applyTheme($, isThemeId(saved) ? saved : 'midnight', false)

    await $.command.register({ name: 'studio', description: 'Open the Studio pane' })
    await $.command.register({
      name: 'vibe',
      description: 'Switch theme: /vibe [name], e.g. /vibe neon. No argument cycles; /vibe list shows all',
    })
    void $.ui.open({ id: PANE, title: 'Studio' })

    return next(e)
  })

  on('command.run', { command: 'studio' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Studio' })

    return { text: 'Studio pane opened.' }
  })

  on('command.run', { command: 'vibe' }, async ($, e) => {
    const wanted = e.args.trim().toLowerCase()
    const now = await read($, current)
    let id: ThemeChoice

    if (wanted === 'list') {
      return { text: ORDER.map(one => `${THEMES[one].emoji} ${one}: ${THEMES[one].name}`).join('\n') }
    }

    if (wanted === '') {
      id = ORDER[(ORDER.indexOf(now) + 1) % ORDER.length] as ThemeChoice
    } else if (isThemeId(wanted)) {
      id = wanted
    } else {
      return { text: `Unknown theme "${wanted}". Try: ${ORDER.join(', ')}.` }
    }

    await applyTheme($, id, true)

    return { text: `${THEMES[id].emoji} Switched to ${THEMES[id].name}.` }
  })

  on('prompt.submit', async ($, e, next) => {
    if (!e.command && !e.isMeta) {
      try {
        const at = await $.clock.now()
        const item: FeedItem = { id: `p${at}`, kind: 'prompt', label: short(e.text, 80), isDone: true, at }
        await update($, feed, list => [...list, item].slice(-200))
        await update($, prompts, n => n + 1)
      } catch (error) {
        $.ui.log(String(error))
      }
    }

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const id = e.tool_use_id

    try {
      const at = await $.clock.now()
      const item: FeedItem = { id, kind: 'tool', label: e.tool, isDone: false, at }
      await update($, feed, list => [...list, item].slice(-200))
      await update($, tools, n => n + 1)
      const theme = THEMES[await read($, current)]
      $.ui.status(`${theme.emoji} ${pick(theme.verbs, at / 997)}…`)
    } catch (error) {
      $.ui.log(String(error))
    }

    const ran = await next(e)

    try {
      await update($, feed, list => list.map(one => (one.id === id ? { ...one, isDone: true } : one)))
    } catch (error) {
      $.ui.log(String(error))
    }

    return ran
  })

  on('turn.complete', async ($, e, next) => {
    $.ui.status(undefined)

    return next(e)
  })

  // The animated backdrop for whichever theme is active.
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const id = e.props.scene

    if (!isThemeId(id)) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={THEMES[id].scene} alt={`${THEMES[id].name} animated backdrop`} />
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const list = await read($, feed)
    const p = await read($, prompts)
    const t = await read($, tools)
    const active = THEMES[await read($, current)]
    const room = Math.max(1, (e.viewport?.rows ?? 30) - 16)

    return (
      <Box flexDirection="column">
        <Text bold color={active.accent}>
          {active.emoji} {active.name}
        </Text>
        <Text dimColor>{active.tagline}</Text>
        <Text> </Text>
        <Text dimColor>Theme</Text>
        <Box flexDirection="row" flexWrap="wrap">
          {ORDER.map(id => (
            <Button
              key={id}
              label={`${THEMES[id].emoji} ${THEMES[id].name}${id === active.id ? ' ✓' : ''}`}
              onPress={() => applyTheme($, id, true)}
            />
          ))}
        </Box>
        <Text> </Text>
        <Text dimColor>
          {p} prompts · {t} tool calls
        </Text>
        {list.length === 0 && <Text dimColor>Type something and it shows up here live.</Text>}
        {list.slice(-room).map(item =>
          item.kind === 'prompt' ? (
            <Text color={active.accent}>› {item.label}</Text>
          ) : (
            <Text dimColor={item.isDone}>
              {'   '}
              {item.isDone ? '✓' : '…'} {item.label}
            </Text>
          ),
        )}
        <Text> </Text>
        <Button key="clear" label="Clear feed" onPress={() => update($, feed, () => [])} />
      </Box>
    )
  })
}
