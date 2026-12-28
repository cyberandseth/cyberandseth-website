import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {disciplines} from '@/data/articles'
export const metadata:Metadata={title:'Seth Ellis — GRC Professional in Houston',description:'Meet Seth Ellis, Houston-based GRC professional and founder of Cyber & Seth.',alternates:{canonical:'/about'}}
export default function AboutPage(){
  const schema={'@context':'https://schema.org','@type':'ProfilePage',url:'https://cyberandseth.com/about',mainEntity:{'@type':'Person',name:'Seth Ellis',url:'https://cyberandseth.com/about',image:'https://cyberandseth.com/images/profilePic.jpeg',jobTitle:'GRC Professional',homeLocation:{'@type':'City',name:'Houston, Texas'},knowsAbout:disciplines.map(x=>x.name)}}
  return <div className="wrap content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <div className="about-grid"><div className="portrait"><Image src="/images/profilePic.jpeg" alt="Seth Ellis" fill sizes="(max-width: 700px) 90vw, 370px" priority style={{objectFit:'cover'}}/></div><div><p className="eyebrow">Houston, Texas</p><h1>Seth Ellis.</h1><p className="article-deck">GRC professional and founder of Cyber &amp; Seth.</p><p>Cyber &amp; Seth explores how organizations understand technology, assess risk, evaluate security controls and make informed governance decisions.</p><p>My professional work and development focus on information security governance, technical risk and assurance. This platform is a place to share practical analysis, document learning and connect technical concepts to business outcomes.</p><p>My approach starts with the system, the risk and the evidence — and ends with a clearer decision.</p><Link className="text-link" href="/contact">Get in touch ↗</Link></div></div>
    <section className="about-focus"><h2>Areas of focus</h2><div>{disciplines.map(d=><div key={d.name}><h3>{d.name}</h3><p>{d.description}</p></div>)}</div></section>
  </div>
}
