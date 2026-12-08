import {defineDocuments, defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

// Koppelt URL's van de website aan documenten in de Studio en andersom, zodat de
// Presentation tool weet welk document bij een pagina hoort ("Gebruikt op ...").
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {route: '/', filter: `_type == "homepage" && _id == "homepage"`},
    {
      route: '/nieuws/:slug',
      filter: `_type == "news" && slug.current == $slug`,
    },
    {
      route: '/:slug(.*)',
      filter: `_type == "page" && fullSlug.current == $slug`,
    },
  ]),
  locations: {
    homepage: defineLocations({
      message: 'Dit document wordt gebruikt op de homepage',
      tone: 'positive',
      locations: [{title: 'Home', href: '/'}],
    }),
    siteSettings: defineLocations({
      message: 'Dit document wordt op alle pagina’s gebruikt',
      tone: 'positive',
      locations: [{title: 'Home', href: '/'}],
    }),
    siteStructure: defineLocations({
      message: 'Dit document bepaalt de navigatie op alle pagina’s',
      tone: 'positive',
      locations: [{title: 'Home', href: '/'}],
    }),
    page: defineLocations({
      select: {title: 'title', slug: 'fullSlug.current'},
      resolve: (doc) =>
        doc?.slug ? {locations: [{title: doc.title || 'Pagina', href: `/${doc.slug}`}]} : null,
    }),
    news: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{title: doc.title || 'Nieuwsbericht', href: `/nieuws/${doc.slug}`}] : []),
          {title: 'Nieuwsoverzicht', href: '/nieuws'},
        ],
      }),
    }),
  },
}
