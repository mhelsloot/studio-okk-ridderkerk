import {CogIcon} from '@sanity/icons/Cog'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {DownloadIcon} from '@sanity/icons/Download'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {EditIcon} from '@sanity/icons/Edit'
import {HomeIcon} from '@sanity/icons/Home'
import {MasterDetailIcon} from '@sanity/icons/MasterDetail'
import {ComposeIcon} from '@sanity/icons/Compose'
import type {StructureResolver} from 'sanity/structure'
import {SiteMapPane} from './components/SiteMapPane'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage')
        .id('homepage')
        .icon(HomeIcon)
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage')
            .title('Homepage'),
        ),
      S.divider(),
      S.documentTypeListItem('page').title("Pagina's").icon(DocumentsIcon),
      S.divider(),
      S.listItem()
        .title('Website structuur')
        .id('siteStructure')
        .icon(EarthGlobeIcon)
        .child(
          S.list()
            .title('Website structuur')
            .items([
              S.listItem()
                .title('Sitemap')
                .id('siteMap')
                .icon(MasterDetailIcon)
                .child(S.component(SiteMapPane).id('siteMap').title('Sitemap')),
              S.listItem()
                .title('Structuur bewerken')
                .id('editSiteStructure')
                .icon(EditIcon)
                .child(
                  S.document()
                    .schemaType('siteStructure')
                    .documentId('siteStructure')
                    .title('Website structuur'),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Nieuws')
        .id('news')
        .icon(ComposeIcon)
        .child(
          S.documentTypeList('news')
            .title('Nieuws')
            .defaultOrdering([{field: 'date', direction: 'desc'}]),
        ),
      S.divider(),
      S.documentTypeListItem('fileType').title('Bestanden').icon(DownloadIcon),
      S.divider(),

      S.listItem()
        .title('Website instellingen')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Website instellingen'),
        ),
      S.divider(),
      
    ])
