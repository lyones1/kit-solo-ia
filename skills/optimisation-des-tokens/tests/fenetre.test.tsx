import { expect, mock, test } from 'claude-code/testing'

const T = Date.parse('2026-10-05T01:00:00Z')
const dans = (h: number) => new Date(T + h * 3600_000).toISOString()
const usage = (tokens: number | undefined, window: number, limites: [string, number, number][], usd?: number) => ({
  startedAt: T, context: { tokens, window },
  rateLimits: limites.map(([kind, percentUsed, h]) => ({ kind, percentUsed, resetsAt: dans(h) })),
  ...(usd === undefined ? {} : { cost: { usd } }),
})

async function monter($: any, on: any, u: unknown, surface = 'desktop') {
  const clock = mock.clock(on, { now: T })
  const coffre: Record<string, unknown> = {}
  on('store.set', (_: any, e: any) => { coffre[e.key] = e.value; return { value: undefined } })
  on('store.get', (_: any, e: any) => ({ value: coffre[e.key] }))
  on('session.usage', () => ({ value: u }))
  on('session.measure', () => ({ changed: [] }))
  await $.session.measure({ context: {}, rateLimits: [] })
  await clock.advance(100)
  return $.ui.mount({ plugin: 'fenetre-tokens', surface, component: 'AbovePrompt', props: { hasSurvey: false, isWorking: false, isCollapsed: false, maxRows: 20, bodyColumns: 120 } })
}
const voit = async (ui: any, text: RegExp) => expect(await ui.find({ type: 'Text', text })).toBeDefined()

for (const surface of ['desktop', 'terminal']) {
  test(`complet, rythme négatif et positif (${surface})`, async ($, on) => {
    const ui = await monter($, on, usage(140_000, 1_000_000, [['five_hour', 62, 3.8], ['seven_day', 18, 117]], 1.377), surface)
    await voit(ui, /140k \/ 400k/)
    await voit(ui, /62 %/)
    await voit(ui, /repart dans 3 h 48/)
    await voit(ui, /repart dans 4 j 21 h/)
    await voit(ui, /Rythme −38 % : limite dans environ 44 min/)
    await voit(ui, /Rythme \+12 % : tu tiens jusqu'au bout/)
    await voit(ui, /environ 1,29 €/)
    await ui.press({ key: 'taille' })
    await voit(ui, /−38 %/)
    expect(await ui.find({ type: 'Text', text: /repart dans/ })).toBeUndefined()
    await ui.unmount()
  })
}

test('chiffres absents', async ($, on) => {
  const ui = await monter($, on, usage(undefined, 200_000, []))
  await voit(ui, /pas encore disponible/)
  await voit(ui, /Coût estimé : pas encore/)
  await ui.unmount()
})

test('trop tôt et limite atteinte', async ($, on) => {
  const ui = await monter($, on, usage(10_000, 1_000_000, [['five_hour', 1, 4.9], ['seven_day', 100, 60]]))
  await voit(ui, /calcul en cours/)
  await voit(ui, /Limite atteinte/)
  await ui.unmount()
})

test('alerte jaune, puis rouge sur un modèle plus petit', async ($, on) => {
  const ui = await monter($, on, usage(200_000, 1_000_000, []))
  await voit(ui, /Change de sujet/)
  await ui.unmount()
})

test('rouge au repère du modèle', async ($, on) => {
  const ui = await monter($, on, usage(200_000, 200_000, []))
  await voit(ui, /200k \/ 200k/)
  await voit(ui, /Conversation trop longue/)
  await ui.unmount()
})
