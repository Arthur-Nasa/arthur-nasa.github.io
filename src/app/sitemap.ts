import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://arthur-nasa.github.io'
  const routes = [
    '/',
    '/en/',
    '/trajetoria/',
    '/casos/marketplace-specialty-coffee/',
    '/casos/seo-catalogo-maquinas-cafe/',
    '/casos/retencao-ux-saas-sheetgo/',
    '/governanca/poas-dre-ecommerce/',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date('2026-04-01'),
    changeFrequency: 'monthly',
    priority: route === '/' || route === '/en/' ? 1 : 0.8,
  }))
}
