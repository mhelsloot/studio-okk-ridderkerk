import {createElement} from 'react'
import {nlNLLocale} from '@sanity/locale-nl-nl'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {presentationTool} from 'sanity/presentation'
import {visionTool} from '@sanity/vision'
import {media} from 'sanity-plugin-media'
import {table} from '@sanity/table'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {resolve} from './presentation'
import {GenerateFullSlugsAction} from './components/GenerateFullSlugsAction'
import {TableInputWithRowControls} from './components/TableInputWithRowControls'
import './components/studio-overrides.css'
import {studioTheme} from './components/theme'
import {StudioLayout} from './components/StudioLayout'

export default defineConfig({
  name: 'default',
  title: 'OKK Ridderkerk',

  projectId: 'w9xl6m4j',
  dataset: 'production',

  theme: studioTheme,
  studio: {
    components: {
      layout: StudioLayout,
    },
  },

  plugins: [
    nlNLLocale(),
    structureTool({structure}),
    presentationTool({
      title: 'Visuele editor',
      resolve,
      previewUrl: {
        initial: import.meta.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000',
        previewMode: {
          enable: '/api/preview/enable',
          disable: '/api/preview/disable',
        },
      },
    }),
    media(),
    visionTool(),
    table(),
  ],

  schema: {
    types: schemaTypes,
  },

  form: {
    components: {
      input: (props) => {
        if (props.schemaType.name === 'table') {
          return createElement(TableInputWithRowControls, props as any)
        }
        return props.renderDefault(props)
      },
    },
  },

  document: {
    actions: (prev, ctx) => {
      if (ctx.schemaType === 'siteStructure') {
        return [...prev, GenerateFullSlugsAction]
      }
      return prev
    },
  },
})
