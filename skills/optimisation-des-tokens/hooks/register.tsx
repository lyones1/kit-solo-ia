import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionUsage } from 'claude-code'

import type { Limite, Mesure } from '../types'

const HEURE = 3600 * 1000
const REPERE = 400_000
const DOLLARS_PAR_EURO = 1.0677
const VERT = '#3fbf6f'
const JAUNE = '#e0b030'
const ROUGE = '#ec5f59'
const BORD = '#d97757'
const ABSENT = 'pas encore disponible'

const mesureAtom = atom({ plugin: 'fenetre-tokens', key: 'mesure' } as const, null)
const reduiteAtom = atom({ plugin: 'fenetre-tokens', key: 'reduite' } as const, false)

function lireLimite(usage: SessionUsage, kind: string, dureeMs: number, maintenant: number): Limite | undefined {
  const trouvee = usage.rateLimits.find(l => l.kind === kind)
  if (!trouvee) return undefined
  const fin = trouvee.resetsAt ? new Date(trouvee.resetsAt).getTime() : NaN
  return { pourcent: trouvee.percentUsed, resteMs: Number.isFinite(fin) ? fin - maintenant : undefined, dureeMs }
}

function mesurer(usage: SessionUsage, maintenant: number): Mesure {
  const { tokens, percent, window } = usage.context
  return {
    tokens: tokens ?? (percent !== undefined && window > 0 ? Math.round((percent / 100) * window) : undefined),
    repere: window > 0 ? Math.min(REPERE, window) : REPERE,
    cinqHeures: lireLimite(usage, 'five_hour', 5 * HEURE, maintenant),
    semaine: lireLimite(usage, 'seven_day', 7 * 24 * HEURE, maintenant),
    euros: usage.cost ? usage.cost.usd / DOLLARS_PAR_EURO : undefined,
  }
}

function duree(ms: number) {
  const minutes = Math.max(0, Math.round(ms / 60_000))
  if (minutes < 60) return `${minutes} min`
  const heures = Math.floor(minutes / 60)
  if (heures < 24) return `${heures} h ${String(minutes % 60).padStart(2, '0')}`
  return `${Math.floor(heures / 24)} j ${heures % 24} h`
}

const milliers = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`)

function rythme(limite: Limite | undefined): { texte: string; court: string; couleur?: string } | undefined {
  if (!limite || limite.resteMs === undefined || limite.resteMs <= 0) return undefined
  if (limite.pourcent >= 100) return { texte: 'Limite atteinte', court: 'limite atteinte', couleur: ROUGE }
  const ecouleMs = limite.dureeMs - limite.resteMs
  const ecoule = (ecouleMs / limite.dureeMs) * 100
  if (ecoule < 5) return { texte: 'Rythme : calcul en cours', court: '' }
  const ecart = Math.round(ecoule - limite.pourcent)
  if (ecart < 0) {
    const avantLimite = (ecouleMs * (100 - limite.pourcent)) / limite.pourcent
    return { texte: `Rythme −${-ecart} % : limite dans environ ${duree(avantLimite)}`, court: `−${-ecart} %`, couleur: ROUGE }
  }
  return { texte: `Rythme +${ecart} % : tu tiens jusqu'au bout`, court: `+${ecart} %`, couleur: VERT }
}

const couleurLimite = (p: number) => (p < 45 ? VERT : p < 80 ? JAUNE : ROUGE)
const couleurConversation = (p: number) => (p < 50 ? VERT : p < 100 ? JAUNE : ROUGE)
const plein = (p: number, largeur: number) => Math.round((Math.max(0, Math.min(100, p)) / 100) * largeur)

function barreSvg(p: number, couleur: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="4" viewBox="0 0 160 4"><rect width="160" height="4" rx="2" fill="#8b8b8b" fill-opacity="0.3"/><rect width="${plein(p, 160)}" height="4" rx="2" fill="${couleur}"/></svg>`
}

let enCours = false
async function actualiser($: EngineInterface) {
  if (enCours) return
  enCours = true
  try {
    const usage = await $.session.usage()
    const maintenant = await $.clock.now()
    await update($, mesureAtom, () => mesurer(usage, maintenant))
  } catch {
    // On garde les derniers chiffres connus.
  } finally {
    enCours = false
  }
}

async function basculer($: EngineInterface) {
  const suivante = !(await read($, reduiteAtom))
  await update($, reduiteAtom, () => suivante)
  await $.store.set('reduite', suivante)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const debut = await next(e)
    const reduite = (await $.store.get('reduite')) === true
    await update($, reduiteAtom, () => reduite)
    void actualiser($)
    $.clock.every(30_000, () => actualiser($))
    return debut
  })

  on('session.measure', async ($, e, next) => {
    const resultat = await next(e)
    void actualiser($)
    return resultat
  })

  on('turn.complete', async ($, e, next) => {
    const resultat = await next(e)
    void actualiser($)
    return resultat
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const mesure = await read($, mesureAtom)
    const reduite = await read($, reduiteAtom)
    if (e.props.hasSurvey || mesure === null) return next(e)

    const { Box, Text, Button } = $.ui.resolve(e)
    const part = mesure.tokens === undefined ? undefined : (mesure.tokens / mesure.repere) * 100
    const alerte = part === undefined || part < 50 ? undefined
      : part < 100 ? { texte: 'Change de sujet ? Dis passation', couleur: JAUNE }
      : { texte: 'Conversation trop longue : dis passation', couleur: ROUGE }

    const jauges = [
      {
        cle: 'conversation', nom: 'Conversation', part,
        couleur: couleurConversation(part ?? 0),
        valeur: mesure.tokens === undefined ? ABSENT : `${milliers(mesure.tokens)} / ${milliers(mesure.repere)}`,
        detail: undefined as string | undefined, note: alerte as { texte: string; court?: string; couleur?: string } | undefined,
      },
      ...([['cinq-heures', '5 heures', mesure.cinqHeures], ['semaine', 'Semaine', mesure.semaine]] as const).map(([cle, nom, limite]) => ({
        cle, nom, part: limite?.pourcent,
        couleur: couleurLimite(limite?.pourcent ?? 0),
        valeur: limite ? `${Math.round(limite.pourcent)} %` : ABSENT,
        detail: limite?.resteMs === undefined ? undefined : limite.resteMs > 0 ? `repart dans ${duree(limite.resteMs)}` : 'remise à zéro faite',
        note: rythme(limite) as { texte: string; court?: string; couleur?: string } | undefined,
      })),
    ]
    const bouton = <Button key="taille" label={reduite ? 'Agrandir' : 'Réduire'} onPress={() => basculer($)} />

    if (reduite) {
      return (
        <Box flexDirection="row" gap={2} flexWrap="wrap" alignItems="center">
          {jauges.map(j => (
            <Text key={j.cle}>
              <Text dimColor>{j.nom} </Text>
              <Text bold color={j.part === undefined ? undefined : j.couleur}>{j.valeur}</Text>
              {j.note?.court ? <Text color={j.note.couleur}> {j.note.court}</Text> : null}
            </Text>
          ))}
          {alerte ? <Text key="alerte" color={alerte.couleur}>{alerte.texte}</Text> : null}
          {bouton}
        </Box>
      )
    }

    const barre = (p: number, couleur: string, nom: string) => {
      if (e.surface === 'terminal') {
        return <Text color={couleur}>{'━'.repeat(plein(p, 16))}<Text dimColor>{'─'.repeat(16 - plein(p, 16))}</Text></Text>
      }
      const { Svg } = $.ui.resolve(e)
      return <Svg source={barreSvg(p, couleur)} alt={`${nom} : ${Math.round(p)} %`} width={160} height={4} />
    }

    return (
      <Box flexDirection="column">
        <Box flexDirection="row" gap={3} flexWrap="wrap" borderStyle="round" borderColor={BORD} paddingX={1}>
          {jauges.map(j => (
            <Box key={j.cle} flexDirection="column">
              <Text>
                <Text bold>{j.nom} </Text>
                <Text bold color={j.part === undefined ? undefined : j.couleur}>{j.valeur}</Text>
              </Text>
              {barre(j.part ?? 0, j.couleur, j.nom)}
              {j.detail ? <Text dimColor>{j.detail}</Text> : null}
              {j.note ? <Text color={j.note.couleur} dimColor={!j.note.couleur}>{j.note.texte}</Text> : null}
            </Box>
          ))}
        </Box>
        <Box flexDirection="row" gap={2} alignItems="center">
          <Text dimColor>{mesure.euros === undefined ? `Coût estimé : ${ABSENT}` : `Coût estimé : environ ${mesure.euros.toFixed(2).replace('.', ',')} €`}</Text>
          {bouton}
        </Box>
      </Box>
    )
  })
}
