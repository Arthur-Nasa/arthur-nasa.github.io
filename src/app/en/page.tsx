import type { Metadata } from 'next'
import { metadata as arthurEnMetadata } from './arthur/page'

export const metadata: Metadata = {
  ...arthurEnMetadata,
  alternates: {
    ...arthurEnMetadata.alternates,
    canonical: 'https://arthur-nasa.github.io/en/',
  },
}

export { default } from './arthur/page'
