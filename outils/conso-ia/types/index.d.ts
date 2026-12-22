export type Jauge = { nom: string; pct: number; reste: string }
export type Conso = { lignes: Jauge[]; cout: number | null }

declare module 'claude-code' {
  interface PluginState {
    'conso-ia': { conso: Conso | null; ouvert: boolean }
  }
}
