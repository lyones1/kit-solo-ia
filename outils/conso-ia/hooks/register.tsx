import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Conso, Jauge } from '../types'

const conso = atom({ plugin: 'conso-ia', key: 'conso' } as const, null)
const ouvert = atom({ plugin: 'conso-ia', key: 'ouvert' } as const, true)

function dans(ms: number) {
  const min = Math.max(0, Math.round(ms / 60000))
  if (min < 60) return `${min} min`
  if (min < 1440) return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`
  return `${Math.floor(min / 1440)} j ${Math.floor((min % 1440) / 60)} h`
}

async function relever($: EngineInterface) {
  const u = await $.session.usage()
  const maintenant = await $.clock.now()
  const lignes: Jauge[] = []
  const { tokens, window, percent } = u.context
  if (percent !== undefined || tokens !== undefined) {
    const pct = percent ?? ((tokens ?? 0) / window) * 100
    lignes.push({ nom: 'Conversation', pct, reste: `${Math.round((tokens ?? (pct * window) / 100) / 1000)}k sur ${Math.round(window / 1000)}k` })
  }
  for (const [kind, nom] of [['five_hour', '5 heures'], ['seven_day', 'Semaine']] as const) {
    const l = u.rateLimits.find(x => x.kind === kind)
    if (l) lignes.push({ nom, pct: l.percentUsed, reste: l.resetsAt ? `repart dans ${dans(new Date(l.resetsAt).getTime() - maintenant)}` : '' })
  }
  const valeur: Conso = { lignes, cout: u.cost?.usd ?? null }
  await update($, conso, () => valeur)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const resultat = await next(e)
    await relever($)
    $.clock.every(30000, () => void relever($))
    return resultat
  })

  on('session.measure', async ($, e, next) => {
    await relever($)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const c = await read($, conso)
    if (e.props.hasSurvey || c === null || c.lignes.length === 0) return next(e)
    const deplie = await read($, ouvert)
    const { Box, Button, Text } = $.ui.resolve(e)
    const couleur = (p: number) => (Math.round(p) < 45 ? 'success' : Math.round(p) < 80 ? 'warning' : 'error')
    const barre = (p: number) => {
      const n = Math.max(0, Math.min(10, Math.round(p / 10)))
      return '■'.repeat(n) + '□'.repeat(10 - n)
    }
    return (
      <Box flexDirection="column">
        {deplie && c.lignes.map(l => (
          <Box key={l.nom} gap={1}>
            <Box width={14}><Text dimColor>{l.nom}</Text></Box>
            <Box mono><Text color={couleur(l.pct)}>{barre(l.pct)}</Text></Box>
            <Box width={6}><Text bold>{Math.round(l.pct)} %</Text></Box>
            <Text dimColor>{l.reste}</Text>
          </Box>
        ))}
        <Box gap={1}>
          {!deplie && <Text dimColor>{c.lignes.map(l => `${l.nom} ${Math.round(l.pct)} %`).join('  ·  ')}</Text>}
          {c.cout !== null && <Text dimColor>Coût estimé : {c.cout.toFixed(2)} $</Text>}
          <Button key="pli" label={deplie ? 'Réduire' : 'Détail'} onPress={() => update($, ouvert, v => !v)} />
        </Box>
      </Box>
    )
  })
}
