export type Drafts = string[]

declare module 'claude-code' {
  interface PluginState {
    'sticky-stash': { drafts: Drafts }
  }
}
