import type { Metadata } from 'next'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-sans/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/source-serif-4/wght-italic.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL('https://cyberandseth.com'),
  title: { default: 'Cyber & Seth | Technology, Risk & Governance', template: '%s | Cyber & Seth' },
  description: 'Cyber & Seth by Seth Ellis, Houston-based GRC professional. Practical perspectives on technical GRC, cybersecurity risk, IT audit and AI governance.',
  openGraph: { siteName: 'Cyber & Seth', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary' }
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en">
    <body><a href="#main" className="skip-link">Skip to content</a><Navbar/><main id="main">{children}</main><Footer/></body>
  </html>
}
