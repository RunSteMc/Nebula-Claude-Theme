import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Colors taken from the Nebula Purple and Teal VS Code theme.
const { theme, problems } = makeColors({
  label: 'Nebula Purple and Teal',
  only: 'dark',
  roles: {
    accent: '#b863ff', // keywords, buttons
    success: '#dbb3fc', // lilac: colours code strings
    warning: '#84fcb5', // teal: colours code variables
    danger: '#ff4676', // false, invalid
    pro: '#a99fff', // lilac
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1e1e', // editor background
        'surface-1': '#252526', // menu background
        'surface-2': '#29252a', // status bar
        'surface-3': '#2e2a30',
        'text-primary': '#efd8fc', // light purple text
        'text-secondary': '#d4d4d4', // editor foreground
        'text-muted': '#a6a6a6', // placeholder
      },
    },
    git: { added: '#84fcb5', removed: '#ff4676', modified: '#b863ff' },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
