import type {Metadata} from 'next'
import Link from 'next/link'
import {PageHeading,Cover} from '@/components/Editorial'
import {project} from '@/data/projects'
export const metadata:Metadata={title:'Projects',description:'Technical GRC portfolio and clearly labeled educational simulations by Cyber & Seth.',alternates:{canonical:'/projects'}}
export default function ProjectsPage(){return <div className="wrap content-page"><PageHeading title="Projects." description="Technical demonstrations and practical examples of security control assessment, risk and assurance."/><article className="project-preview"><Link href={`/projects/${project.slug}`} aria-label={project.title}><Cover kind="Technical GRC"/></Link><div><p className="eyebrow">Sample project · Fictional scenario</p><h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2><p>{project.summary}</p><p className="editorial-note">Demonstration only. Not completed client or employer work.</p><Link className="text-link" href={`/projects/${project.slug}`}>View sample project ↗</Link></div></article></div>}
