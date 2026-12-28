import Link from 'next/link'
import type {Article} from '@/data/articles'

export function Cover({kind='Technical GRC'}:{kind?:string}){
  const variant = kind==='AI Governance'?'ai':kind==='IT Audit & Assurance'?'audit':'control'
  return <div className={`cover cover-${variant}`} aria-hidden="true">
    <div className="diagram-grid"/><div className="diagram-ring ring-outer"/><div className="diagram-ring ring-inner"/><div className="diagram-line line-h"/><div className="diagram-line line-v"/><div className="diagram-core"/>
    <div className="diagram-corner">CYBER &amp; SETH<span>{kind}</span></div>
  </div>
}
export function ArticleCard({article,featured=false}:{article:Article;featured?:boolean}){
  return <article className={featured?'article-feature':'article-list-item'}>
    {featured&&<Link className="cover-link" href={`/insights/${article.slug}`} aria-label={article.title}><Cover kind={article.category}/></Link>}
    <div className="article-meta"><span>{article.category}</span><span>{article.readTime} min read</span></div>
    <h3><Link href={`/insights/${article.slug}`}>{article.title}</Link></h3>
    <p>{article.summary}</p>
    <Link className="text-link" href={`/insights/${article.slug}`}>Read article <span aria-hidden="true">↗</span></Link>
  </article>
}
export function PageHeading({title,description}:{title:string;description:string}){
  return <header className="page-heading"><h1>{title}</h1><p>{description}</p></header>
}
