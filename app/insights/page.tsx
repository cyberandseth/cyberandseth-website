import type {Metadata} from 'next'
import Link from 'next/link'
import {articles,disciplines} from '@/data/articles'
import {ArticleCard,PageHeading} from '@/components/Editorial'
export const metadata:Metadata={title:'Insights',description:'Practical articles about technical GRC, cybersecurity risk, IT audit and AI governance.',alternates:{canonical:'/insights'}}
export default async function InsightsPage({searchParams}:{searchParams:Promise<{topic?:string|string[]}>}){
  const {topic}=await searchParams
  const selected = disciplines.find(d=>d.name===topic)?.name
  const list=selected?articles.filter(a=>a.category===selected):articles
  return <div className="wrap content-page"><PageHeading title="Insights." description="Practical perspectives on how technology, risk and governance intersect."/>
    <nav className="filters" aria-label="Filter articles"><Link href="/insights" aria-current={!selected?'page':undefined}>All articles</Link>{disciplines.map(d=><Link key={d.name} aria-current={selected===d.name?'page':undefined} href={`/insights?topic=${encodeURIComponent(d.name)}`}>{d.name}</Link>)}</nav>
    {list.length?<div className="article-grid">{list.map(a=><ArticleCard key={a.slug} article={a} featured/>)}</div>:<div className="empty-state"><h2>More articles are in development.</h2><p>No articles have been published for this discipline yet.</p><Link className="text-link" href="/insights">Browse all articles ↗</Link></div>}
  </div>
}
