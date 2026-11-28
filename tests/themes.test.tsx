import { expect, test } from 'claude-code/testing'

import { ORDER, THEMES } from '../hooks/themes'

test('no theme has colors Desktop refuses to paint', async () => {
  for (const id of ORDER) {
    const blocking = THEMES[id].problems.filter(line => line.startsWith("Desktop won't paint"))
    expect(blocking).toEqual([])
  }
})

test('every scene is small enough and avoids refused words', async () => {
  for (const id of ORDER) {
    const svg = THEMES[id].scene
    expect(svg.length < 131072).toBe(true)
    expect(/href|<image|CDATA|<!--/.test(svg)).toBe(false)
  }
})

test('/vibe cycles themes and the backdrop draws each scene', async ($, on) => {
  const looks: unknown[] = []
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('theme.set', (_, e) => { looks.push(e); return { value: { isDrawn: true, requestId: 't' } } })
  on('store.get', () => ({ value: 'relic' }))
  on('store.set', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const id of ORDER) {
    const ui = await $.ui.mount({
      plugin: 'midnight-studio', component: 'Backdrop', surface: 'desktop', props: { scene: id },
    } as never)
    expect(await ui.find({ type: 'Svg' })).toBeTruthy()
    await ui.unmount()
  }
  expect(looks.length >= 1).toBe(true)
})
