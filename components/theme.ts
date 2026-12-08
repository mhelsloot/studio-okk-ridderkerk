import {buildLegacyTheme} from 'sanity'

/**
 * Studio colour palette. Change these values to restyle the whole studio.
 */
export const palette = {
  black: '#0a0f1c',
  white: '#f4f7fb',
  blue: '#1d4ed8',
  cyan: '#0ea5e9',
  indigo: '#4f46e5',
  gray: '#5f6b80',
  green: '#2f8f5b',
  amber: '#d99a1e',
}

export const studioTheme = buildLegacyTheme({
  '--black': palette.black,
  '--white': palette.white,
  '--gray': palette.gray,
  '--gray-base': palette.gray,

  '--brand-primary': palette.blue,
  '--focus-color': palette.cyan,

  '--component-bg': palette.white,
  '--component-text-color': palette.black,

  '--default-button-color': palette.gray,
  '--default-button-primary-color': palette.blue,
  '--default-button-success-color': palette.green,
  '--default-button-warning-color': palette.amber,
  '--default-button-danger-color': '#d12b2b',

  '--main-navigation-color': palette.black,
  '--main-navigation-color--inverted': palette.white,

  '--state-info-color': palette.indigo,
  '--state-success-color': palette.green,
  '--state-warning-color': palette.amber,
  '--state-danger-color': '#d12b2b',
})
