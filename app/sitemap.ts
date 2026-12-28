import type {MetadataRoute} from 'next'
import {articles} from '@/data/articles'
export default function sitemap():MetadataRoute.Sitemap {
  const base='https://cyberandseth.com'
  // Editorial drafts are intentionally excluded until review and publication.
  return ['','/about','/insights','/projects','/projects/user-access-review','/contact',...articles.filter(a=>a.publishedAt).map(a=>'/insights/'+a.slug)].map(path=>({url:base+path}))
}
