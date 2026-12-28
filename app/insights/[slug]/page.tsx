import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {articles} from '@/data/articles'
import {Cover} from '@/components/Editorial'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)return {}
  return {title:a.title,description:a.summary,alternates:{canonical:`/insights/${slug}`},robots:{index:Boolean(a.publishedAt),follow:true},openGraph:{title:a.title,description:a.summary,type:'article',publishedTime:a.publishedAt,url:`/insights/${slug}`}}
}
export default async function ArticlePage({params}:Props){
  const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound()
  return <article className="wrap article-page">
    <Link className="text-link" href="/insights">← All insights</Link>
    <header className="article-header"><div className="article-meta"><span>{a.category}</span><span>{a.readTime} min read</span></div><h1>{a.title}</h1><p className="article-deck">{a.summary}</p><div className="byline">{a.publishedAt?<><Link href="/about">Seth Ellis</Link> · <time dateTime={a.publishedAt}>{a.publishedAt}</time></>:<>Cyber &amp; Seth <span> · Editorial draft for Seth Ellis to review</span></>}</div></header>
    {a.publishedAt&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.summary,datePublished:a.publishedAt,author:{'@type':'Person',name:'Seth Ellis',url:'https://cyberandseth.com/about'},mainEntityOfPage:'https://cyberandseth.com/insights/'+a.slug}).replace(/</g,'\\u003c')}}/>}<Cover kind={a.category}/>
    <div className="reading-layout"><aside><nav aria-label="In this article"><strong>In this article</strong>{a.sections.map((s,i)=><a href={`#section-${i+1}`} key={s.heading}>{s.heading}</a>)}</nav></aside>
    <div className="prose">{a.sections.map((s,i)=><section key={s.heading} id={`section-${i+1}`}><h2>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}<section><h2>References</h2><ul>{a.references.map(r=><li key={r.url}><a href={r.url}>{r.label} ↗</a></li>)}</ul></section><p className="editorial-note">Educational analysis. Fictional examples are illustrative, not evidence from an actual assessment.</p></div></div>
    <div className="related"><h2>Continue reading</h2>{articles.filter(x=>x.slug!==a.slug).map(x=><Link href={`/insights/${x.slug}`} key={x.slug}>{x.title} ↗</Link>)}</div>
  </article>
}
