# sticky-stash

A Claude Code mod that keeps prompts stashed with `Ctrl+S` until you press `Ctrl+S` again, however many messages you send in between.

- `Ctrl+S` with text in the prompt stashes it. Drafts stack up, and a line above the prompt shows how many there are and the newest one.
- `Ctrl+S` on an empty prompt brings back the newest draft.
- Claude Code's own stash handles `!` commands and drafts with pasted text or images.

## Install

In a terminal session:

```
/plugin install sticky-stash --marketplace svobom57/claude-sticky-stash
```

Answer `y` to add the marketplace, then choose the user scope.

From a shell:

```
claude plugin install sticky-stash --marketplace svobom57/claude-sticky-stash
```
