import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Seth Ellis, CISM — GRC & Integrated Risk Management Professional',
  description: 'Seth Ellis, CISM, is a Houston-based GRC and integrated risk management professional with 5+ years of experience in regulated financial services, technology risk and security controls.',
  alternates: { canonical: '/about' },
}

const certifications = [
  { name: 'Certified Information Security Manager (CISM)', issuer: 'ISACA' },
  { name: 'CompTIA Security+', issuer: 'CompTIA' },
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'AWS' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS' },
  { name: 'Cisco Certified Network Associate (CCNA)', issuer: 'Cisco' },
]

const expertise = [
  { title: 'GRC & integrated risk management', description: 'Implementing GRC technology, designing governance processes and translating risk information into business decisions.' },
  { title: 'Technical security & controls', description: 'A foundation in network security, cloud architecture, identity and access management, and security control assessment.' },
  { title: 'IT assurance & regulatory readiness', description: 'Risk and compliance assessments, audit evidence validation, remediation oversight and third-party risk management.' },
  { title: 'Risk communication & education', description: 'Connecting technical and non-technical audiences through clear reporting, practical guidance and an educational leadership background.' },
]

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: 'https://cyberandseth.com/about',
    mainEntity: {
      '@type': 'Person',
      name: 'Seth Ellis',
      url: 'https://cyberandseth.com/about',
      image: 'https://cyberandseth.com/images/profilePic.jpeg',
      jobTitle: 'GRC and Integrated Risk Management Professional',
      homeLocation: { '@type': 'City', name: 'Houston, Texas' },
      knowsAbout: ['Technical GRC', 'Integrated Risk Management', 'Information Security Risk', 'IT Audit and Assurance', 'GRC Technology Implementation', 'Identity and Access Management', 'Network Security'],
      hasCredential: [
        ...certifications.map(({ name, issuer }) => ({
          '@type': 'EducationalOccupationalCredential',
          name,
          credentialCategory: 'Professional certification',
          recognizedBy: { '@type': 'Organization', name: issuer },
        })),
        { '@type': 'EducationalOccupationalCredential', name: 'Master of Science in Educational Leadership', credentialCategory: 'Academic degree' },
      ],
    },
  }

  return (
    <div className="wrap content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      <div className="about-grid">
        <div className="portrait">
          <Image src="/images/profilePic.jpeg" alt="Seth Ellis" fill sizes="(max-width: 700px) 90vw, 370px" priority style={{ objectFit: 'cover' }} />
        </div>
        <div>
          <p className="eyebrow">Houston, Texas</p>
          <h1>Seth Ellis.</h1>
          <p className="article-deck">CISM-certified GRC professional &amp; founder of Cyber &amp; Seth.</p>
          <p>I'm a governance, risk and compliance professional with more than five years of experience implementing and operationalizing GRC and integrated risk management programs in regulated financial services environments.</p>
          <p>My background spans network security, enterprise cybersecurity, GRC technology implementation and information security risk. I bring a technical perspective to governance: understanding how systems operate, evaluating how controls address risk, and translating complex findings into clear, actionable business decisions.</p>
          <p>Through Cyber &amp; Seth, I share practical perspectives on technical GRC, cybersecurity risk, IT audit and AI governance. My goal is to make the connection between technology, risk and governance easier to understand and apply.</p>
          <Link className="text-link" href="/contact">Get in touch ↗</Link>
        </div>
      </div>

      <section className="about-focus" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading">Professional expertise.</h2>
        <div>
          {expertise.map(item => (
            <div key={item.title}>
              <h3>{item.title}</h3><p>{item.description}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '24px' }}>Framework experience: NIST CSF · ISO 27001 · SOC 2 · COBIT.</p>
      </section>

      <section className="about-focus" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading">Credentials &amp; education.</h2>
        <div>
          {certifications.map(cert => (
            <div key={cert.name}>
              <p className="eyebrow">{cert.issuer}</p>
              <h3>{cert.name}</h3>
            </div>
          ))}
          <div>
            <p className="eyebrow">Graduate education</p>
            <h3>M.S. in Educational Leadership</h3>
            <p>A foundation in learning design and communicating complex concepts.</p>
          </div>
        </div>
      </section>

      <section className="about-focus" aria-labelledby="work-heading">
        <h2 id="work-heading">Explore my work.</h2>
        <div>
          <div><h3>Insights</h3><p>Perspectives on technology, risk and governance.</p><Link className="text-link" href="/insights">Read insights ↗</Link></div>
          <div><h3>Projects</h3><p>Applied examples and technical demonstrations.</p><Link className="text-link" href="/projects">View projects ↗</Link></div>
        </div>
      </section>
    </div>
  )
}
