import type { Metadata } from 'next'
import React from 'react'
import { ArthurPortfolioView } from './ArthurPortfolioView'
import { portfolioSchema } from './portfolioSchema'

export const metadata: Metadata = {
  metadataBase: new URL('https://arthur-nasa.github.io'),
  alternates: {
    canonical: 'https://arthur-nasa.github.io/',
    languages: {
      'pt-BR': 'https://arthur-nasa.github.io/',
      'en-US': 'https://arthur-nasa.github.io/en/arthur/',
      'x-default': 'https://arthur-nasa.github.io/',
    },
  },
  title: {
    absolute: 'Arthur Saggioratto | Consultoria em E-commerce e Lucro Real',
  },
  description:
    '15 anos ajudando lojas virtuais a destravar vendas e proteger o lucro real. Consultoria prática em plataformas, SEO de catálogo, ERP e tráfego pago (POAS). Atendimento presencial no polo de Campinas, Piracicaba e São Paulo.',
  openGraph: {
    title: 'Arthur Saggioratto | Consultoria em E-commerce e Lucro Real',
    description:
      '15 anos de experiência resolvendo gargalos de e-commerce e gerando lucro real. Consultoria em plataformas, SEO e tráfego pago.',
    url: 'https://arthur-nasa.github.io/',
    siteName: 'Arthur Saggioratto | Consultoria e Portfólio',
    images: [
      {
        url: 'https://arthur-nasa.github.io/arthur-saggioratto.jpg',
        width: 1200,
        height: 630,
        alt: 'Arthur Saggioratto: Consultor de Crescimento e Rentabilidade para E-commerce',
      },
    ],
    locale: 'pt_BR',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arthur Saggioratto | Consultoria em E-commerce e Lucro Real',
    description:
      '15 anos de experiência resolvendo gargalos de e-commerce e gerando lucro real. Consultoria em plataformas, SEO e tráfego pago.',
    images: ['https://arthur-nasa.github.io/arthur-saggioratto.jpg'],
  },
}

export default function ArthurPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <ArthurPortfolioView />
    </>
  )
}
