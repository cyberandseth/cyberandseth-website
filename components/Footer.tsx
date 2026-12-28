import Link from 'next/link'
import {navigation} from './Navbar'

export default function Footer(){
  return <footer className="footer"><div className="wrap">
    <div className="footer-main">
      <div><Link href="/" className="footer-brand">CYBER <span>&amp;</span> SETH</Link><p>Technology · Risk · Governance</p></div>
      <nav aria-label="Footer navigation">{navigation.map(n=><Link href={n.href} key={n.href}>{n.label}</Link>)}</nav>
      <div className="footer-social"><a href="https://youtube.com/@CyberandSeth">YouTube ↗</a><a href="https://www.instagram.com/cyberandseth">Instagram ↗</a><a href="https://www.tiktok.com/@cyber.and.seth">TikTok ↗</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Cyber &amp; Seth</span><span>Houston, Texas</span></div>
  </div></footer>
}
