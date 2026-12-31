export type Limite = { pourcent: number; resteMs?: number; dureeMs: number }

export type Mesure = {
  tokens?: number
  repere: number
  cinqHeures?: Limite
  semaine?: Limite
  euros?: number
}

declare module 'claude-code' {
  interface PluginState {
    'fenetre-tokens': { mesure: Mesure | null; reduite: boolean }
  }
}
