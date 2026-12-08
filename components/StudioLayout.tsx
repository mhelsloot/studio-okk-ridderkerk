import {type LayoutProps, useColorSchemeValue} from 'sanity'
import {createGlobalStyle} from 'styled-components'
import {palette} from './theme'

/**
 * Extra styling on top of the theme: coloured panes, clearer separation between
 * panes and between form fields. It targets Sanity's stable `data-testid`
 * attributes; if a future Sanity version renames one, that rule simply stops
 * applying and the studio falls back to its default look.
 */
const lightVars = `
  --hs-accent: ${palette.blue};
  --hs-accent-2: ${palette.cyan};
  --hs-accent-3: ${palette.indigo};
  --hs-list-bg: #dfe6f1;
  --hs-doc-bg: #d5deeb;
  --hs-header-bg: linear-gradient(90deg, rgba(29, 78, 216, 0.22), rgba(14, 165, 233, 0.12) 60%, rgba(10, 15, 28, 0.04));
  --hs-card-bg: #f8fafd;
  --hs-card-border: rgba(10, 15, 28, 0.18);
  --hs-card-shadow: 0 1px 2px rgba(10, 15, 28, 0.10), 0 4px 12px rgba(10, 15, 28, 0.08);
  --hs-divider: rgba(29, 78, 216, 0.45);
`

const darkVars = `
  --hs-accent: #3b82f6;
  --hs-accent-2: #38bdf8;
  --hs-accent-3: #818cf8;
  --hs-list-bg: #0b1222;
  --hs-doc-bg: #070c18;
  --hs-header-bg: linear-gradient(90deg, rgba(59, 130, 246, 0.25), rgba(56, 189, 248, 0.10) 60%, transparent);
  --hs-card-bg: #111a2e;
  --hs-card-border: rgba(129, 140, 248, 0.22);
  --hs-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.5), 0 4px 14px rgba(0, 0, 0, 0.4);
  --hs-divider: rgba(59, 130, 246, 0.55);
`

// Top-level fields in a document form (nested fields are left alone so cards don't stack).
const topLevelField = `
  [data-testid="form-view"]
    [data-testid^="field-"]:not([data-testid^="field-group"]):not([data-testid^="field-actions"]):not(
      [data-testid^="field-"] [data-testid^="field-"]
    )
`

const StudioStyles = createGlobalStyle<{$scheme: 'light' | 'dark'}>`
  :root {
    ${({$scheme}) => ($scheme === 'dark' ? darkVars : lightVars)}
  }

  /* Top navigation bar: dark with a blue → cyan underline */
  [data-testid='studio-navbar'] {
    border-bottom: 3px solid transparent !important;
    border-image: linear-gradient(90deg, var(--hs-accent), var(--hs-accent-2), var(--hs-accent-3)) 1 !important;
  }

  /* Panes: clear separation with a coloured edge and a soft shadow */
  [data-pane-index] {
    box-shadow: -1px 0 0 var(--hs-divider), -6px 0 14px -8px rgba(0, 0, 0, 0.25);
  }

  /* Pane headers: tinted gradient and a coloured bottom line */
  [data-testid='pane-header'] {
    background: var(--hs-header-bg) !important;
    border-bottom: 2px solid var(--hs-accent) !important;
  }

  /* Collapsed panes: one solid colour, no inner white strips */
  [data-pane-index][data-pane-collapsed] {
    background: var(--hs-list-bg) !important;
    cursor: pointer;
  }
  [data-testid='pane-header'][data-collapsed] {
    background: transparent !important;
    border-bottom: none !important;
  }
  /* Hide the list search field while the pane is collapsed */
  [data-pane-index][data-pane-collapsed] [data-ui='Box']:has(> [data-ui='TextInput']) {
    display: none !important;
  }
  /* The rotated title card spans the full pane height; make it blend in */
  [data-testid='pane-header'][data-collapsed] [data-ui='Card'] {
    background-color: transparent !important;
  }

  /* List panes (content menu, document lists) get a tint */
  [data-testid='structure-tool-list-pane'],
  [data-testid='document-list-pane'] {
    background: var(--hs-list-bg) !important;
  }
  [data-testid='structure-tool-list-pane'] [data-testid='pane-content'],
  [data-testid='document-list-pane'] [data-testid='pane-content'] {
    background: transparent !important;
  }

  /* Space between the header and the first item in the main content menu */
  [data-testid='structure-tool-list-pane'] [data-testid='pane-content'] {
    padding-top: 10px;
  }

  /* Extra space above the search field in panes */
  [data-ui='Box']:has(> [data-ui='TextInput']):has(+ [data-testid='document-list-pane']) {
    padding-top: 10px !important;
  }

  /* Space between the search field and the first item in document lists */
  [data-testid='document-list-pane'] {
    padding-top: 10px;
    border-top: 1px solid var(--hs-card-border);
  }

  /* Subtitles of the selected list item stay readable on the blue highlight */
  [data-testid='document-list-pane'] [data-selected] [data-ui='Text'] {
    color: inherit !important;
    opacity: 0.85;
  }

  /* Selected item in a list: accent bar on the left */
  [data-testid='structure-tool-list-pane'] a[data-selected],
  [data-testid='document-list-pane'] a[data-selected] {
    box-shadow: inset 3px 0 0 var(--hs-accent);
  }

  /* Document editor background */
  [data-testid='document-panel-scroller'] {
    background: var(--hs-doc-bg) !important;
  }

  /* Each top-level field becomes a card */
  ${topLevelField} {
    background: var(--hs-card-bg);
    border: 1px solid var(--hs-card-border);
    border-left: 4px solid var(--hs-accent);
    border-radius: 8px;
    padding: 14px 16px;
    box-shadow: var(--hs-card-shadow);
  }
  ${topLevelField}:focus-within {
    border-left-color: var(--hs-accent-2);
  }

  /* Field group tabs */
  [data-testid='field-groups'] {
    padding-bottom: 8px;
    border-bottom: 1px dashed var(--hs-card-border);
  }

  /* Pane footer with the publish button */
  [data-testid='pane-footer'] {
    border-top: 2px solid var(--hs-divider) !important;
  }
`

export function StudioLayout(props: LayoutProps) {
  const scheme = useColorSchemeValue()
  return (
    <>
      <StudioStyles $scheme={scheme === 'dark' ? 'dark' : 'light'} />
      {props.renderDefault(props)}
    </>
  )
}
