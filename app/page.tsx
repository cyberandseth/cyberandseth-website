import type {Metadata} from 'next'
import Link from 'next/link'
import {articles,disciplines} from '@/data/articles'
import {ArticleCard} from '@/components/Editorial'

export const metadata:Metadata={alternates:{canonical:'/'},openGraph:{url:'/'}}
export default function HomePage(){
  const [featured,...latest] = articles
  return <>
    <section className="home-hero">
      <div className="hero-copy">
        <h1>Understanding complexity.<br/><em>Governing technology.</em></h1>
        <p>Practical perspectives on technical GRC, cybersecurity risk, IT audit and the governance of emerging technologies.</p>
        <Link className="text-link" href="/insights">Explore the insights <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="system-grid"/><div className="system-ring system-outer"/><div className="system-ring system-middle"/><div className="system-ring system-inner"/>
        <div className="system-axis axis-x"/><div className="system-axis axis-y"/>
        <div className="system-triangle"><i/><i/><i/></div>
        <div className="system-node node-top">TECHNOLOGY</div><div className="system-node node-left">RISK</div><div className="system-node node-right">GOVERNANCE</div><div className="system-core"/>
        <div className="system-caption">A systems-level perspective</div>
      </div>
    </section>
    <section className="discipline-strip" aria-label="Areas of focus">
      <div className="wrap discipline-grid">{disciplines.map(d=><Link key={d.name} href={`/insights?topic=${encodeURIComponent(d.name)}`}><h2>{d.name}</h2><p>{d.description}</p></Link>)}</div>
    </section>
    <section className="wrap editorial-section" aria-labelledby="latest-heading">
      <div className="section-heading"><h2 id="latest-heading">Latest insights.</h2><Link href="/insights" className="text-link">All articles ↗</Link></div>
      <div className="editorial-grid"><ArticleCard article={featured} featured/><div className="editorial-sidebar">{latest.map(a=><ArticleCard key={a.slug} article={a}/>)}</div></div>
    </section>
  </>
}
