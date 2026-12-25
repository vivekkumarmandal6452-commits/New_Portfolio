import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { navigation, portfolio, projectsData } from '../data/portfolio'
import { openContactForm } from '../lib/contact'
import { SocialLinks } from './SocialLinks'

const linkClass = 'group inline-flex min-h-9 items-center gap-1.5 text-[14.5px] text-[#a9b8cc] transition-colors hover:text-white'
const exploreLinks = [
  ...navigation.filter((item) => item.id !== 'home' && item.id !== 'contact'),
  { id: 'services', label: 'Services', href: '#services' },
]

function FooterColumn({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="mb-3 text-[14.5px] font-semibold text-white">{title}</h2>
      {children}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#030508]">
      <div className="section-glow-divider" />
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-12 lg:py-16">
          <div className="col-span-2 lg:col-span-5">
            <a href="#home" className="text-[26px] font-extrabold tracking-[-0.04em] text-white sm:text-[30px]">Vivek Kumar Mandal</a>
            <p className="mt-3 max-w-[360px] text-[15px] leading-[1.7] text-[#a9b8cc]">
              Full-stack developer and video editor. I build websites and web apps, and edit the videos that go with them.
            </p>
            <div className="mt-6"><SocialLinks /></div>
          </div>

          <FooterColumn title="Explore" className="lg:col-span-2">
            <ul>
              {exploreLinks.map((item) => <li key={item.id}><a href={item.href} className={linkClass}>{item.label}</a></li>)}
            </ul>
          </FooterColumn>

          <FooterColumn title="Projects" className="lg:col-span-2">
            <ul>
              {projectsData.map((project) => (
                <li key={project.id}><a href={project.liveUrl} target="_blank" rel="noreferrer" className={linkClass}>{project.title}</a></li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Contact" className="col-span-2 lg:col-span-3">
            <ul>
              <li><a href={`mailto:${portfolio.email}`} className={`${linkClass} break-all`}>{portfolio.email}</a></li>
              <li><button type="button" onClick={() => openContactForm()} className={linkClass}>Send a message<ArrowUpRight size={15} /></button></li>
              <li><a href={portfolio.resumePath} download className={linkClass}>Download resume<Download size={14} /></a></li>
            </ul>
          </FooterColumn>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 pb-24 pt-6 text-[13.5px] text-[#8d99ac] md:pb-20">
          <p>© 2026 Vivek Kumar Mandal</p>
          <a href="#home" className="inline-flex min-h-10 items-center gap-2 text-[#b8c6db] transition-colors hover:text-white">Back to top<ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  )
}
