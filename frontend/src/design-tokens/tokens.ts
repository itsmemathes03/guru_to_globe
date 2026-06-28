/* Design token constants for runtime use (CSS variables handle styling; these are for component logic) */

export const TOKENS = {
  colors: {
    paper: '#FAFAF8',
    ink: '#1B2A4A',
    chalkboard: '#1F3D33',
    markerRed: '#D6473F',
    honorGold: '#C99A2E',
    pencil: '#6B6A60',
  },
  fonts: {
    display: '"Fraunces", Georgia, serif',
    body: '"Public Sans", "Inter", system-ui, sans-serif',
    mono: '"IBM Plex Mono", "JetBrains Mono", monospace',
  },
  animation: {
    fast: '150ms',
    normal: '250ms',
    signature: '400ms',
    easeOutExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  breakpoints: {
    mobile: 360,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
} as const
