import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Drafts } from '../types'

const drafts = atom({ plugin: 'sticky-stash', key: 'drafts' } as const, [])
const ATTACHMENT = /\[(Pasted text|Image) #\d+/

const summaryOf = (stashed: Drafts) =>
  `stash (${stashed.length}): ${stashed[stashed.length - 1]!.replace(/\s+/g, ' ').slice(0, 40)}`

export const register: Register = on => {
  let isShellMode = false

  on('ui.render', { component: 'PromptHint' }, ($, e, next) => {
    isShellMode = e.props.isShellMode === true

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const stashed = await read($, drafts)

    if (stashed.length === 0 || e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box width={e.props.bodyColumns} justifyContent="flex-end">
        <Text dimColor wrap="truncate-end">
          {summaryOf(stashed)}
        </Text>
      </Box>
    )
  })

  on('ui.key', { component: 'Prompt', action: 'chat:stash' }, async ($, e, next) => {
    const { text } = await $.prompt.read()
    const stashed = await read($, drafts)
    const isRestoring = text === ''
    const isLeftToClaudeCode =
      isShellMode || ATTACHMENT.test(text) || (isRestoring && stashed.length === 0)

    if (isLeftToClaudeCode) {
      return next(e)
    }

    const { isFilled } = await $.prompt.fill({
      text: isRestoring ? stashed[stashed.length - 1]! : '',
    })

    if (isFilled) {
      const remaining = isRestoring ? stashed.slice(0, -1) : [...stashed, text]
      await update($, drafts, () => remaining)
    }

    return {}
  })
}
