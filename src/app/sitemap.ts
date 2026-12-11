import { MetadataRoute } from 'next'

// One page, one entry: section anchors are not separate URLs to a crawler.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.craigpestell.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
