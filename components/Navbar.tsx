import Link from 'next/link'

export const navigation = [
  {href:'/insights', label:'Insights'},
  {href:'/projects', label:'Projects'},
  {href:'/about', label:'About Seth'},
  {href:'/contact', label:'Contact'}
]

export default function Navbar(){
  return <header className="masthead">
    <div className="masthead-inner wrap">
      <Link href="/" className="brand" aria-label="Cyber & Seth, home">
        <span className="brand-mark" aria-hidden="true"/>
        <span className="brand-subtitle">Technology · Risk · Governance</span>
      </Link>
      <nav aria-label="Main navigation" className="navigation">
        {navigation.map(item=><Link href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
    </div>
  </header>
}
