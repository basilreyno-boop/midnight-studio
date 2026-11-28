export type FeedItem = { id: string; kind: 'prompt' | 'tool'; label: string; isDone: boolean; at: number }
export type ThemeChoice =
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

declare module 'claude-code' {
  interface PluginState {
    'midnight-studio': { feed: Shaped<FeedItem[]>; prompts: number; tools: number; theme: ThemeChoice }
  }
}
