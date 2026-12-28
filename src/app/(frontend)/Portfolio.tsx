'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { budgetRanges, contactEmail as email, contactLimits, projectTypes } from '@/lib/contact-form'

const pages = ['Home', 'Work', 'About', 'Services', 'Experience', 'Contact'] as const
type Page = typeof pages[number]
const to = (page: Page) => `#${page.toLowerCase()}`
const getPage = () => pages.find((page) => to(page) === window.location.hash) ?? 'Home'
const assetPathPrefix = '/assets'
const linkedin = 'linkedin.com/in/hammaduxuidesigner'
const behance = 'behance.net/uiuxhammad'
const behanceProfile = `https://www.${behance}`
const socials = [['Email', email, `mailto:${email}`], ['LinkedIn', linkedin, `https://${linkedin}`], ['Behance', behance, behanceProfile]]
const frame = 'mx-auto w-[min(89%,1280px)]'
const section = 'py-16 sm:py-24 xl:py-32'
const split = 'grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20'
const copy = 'text-base leading-relaxed text-muted'
const title = 'font-extra text-[clamp(2.5rem,6vw,5rem)] leading-[.98] tracking-[-.035em]'
const display = 'font-extra text-[clamp(3rem,7.5vw,6rem)] leading-[.93] tracking-[-.04em]'
const card = 'rounded-3xl border border-line bg-paper'
const action = 'group/cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-inter-medium text-sm font-medium transition-[background-color,color,translate,scale] duration-300 hover:-translate-y-0.5 active:scale-[.96]'
const portrait = '9d6ce8e5f7b6a1dc.png'
const imageSizes: Record<string, [number, number]> = {
  '0140872ee0c1a065.png': [1072, 755],
  '846f10c2f7e7dad8.png': [1152, 705],
  '8b6fbde65117aea8.png': [734, 480],
  '901e49a7311a28c6.png': [2000, 1500],
  '9c028628c31f208e.png': [847, 592],
  '9d6ce8e5f7b6a1dc.png': [1024, 1024],
  'a67c46ca099e06cf.png': [915, 620],
  'd3dd9e5c12a2d731.png': [624, 480],
  'e9ce5361e22ff37e.png': [907, 631],
}

function Icon({ file, className = '' }: { file: string; className?: string }) {
  return <img src={`${assetPathPrefix}/${file}.svg`} alt="" className={`inline-block shrink-0 ${className}`} />
}

function Picture({ file, alt, className = '', priority = false }: { file: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  const [width, height] = imageSizes[file]
  return failed ? <div className={`grid min-h-28 place-items-center bg-soft p-4 text-center text-sm text-ink ${className}`}>{alt} · Image unavailable</div> :
    <Image src={`${assetPathPrefix}/${file}`} alt={alt} width={width} height={height} sizes="(max-width: 767px) 89vw, 650px" className={`${className} ${className.includes('h-[') || className.includes('h-full') ? '' : 'h-auto'} ${file === portrait && !className.includes('w-[') ? 'w-auto' : ''}`} loading={priority ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-4 font-jakarta-semibold text-xs font-semibold tracking-[.2em] text-blue uppercase">{children}</p>
}
function Blue({ children }: { children: ReactNode }) { return <span className="text-blue">{children}</span> }
function Heading({ label, children, aside, wide = false }: { label: string; children: ReactNode; aside?: ReactNode; wide?: boolean }) {
  return <header className={`reveal mb-8 items-end lg:mb-12 ${aside ? 'grid gap-5 md:grid-cols-2 md:gap-8' : ''} ${wide ? 'lg:grid-cols-[1.65fr_1fr]' : ''}`}><div><Label>{label}</Label><h2 className={title}>{children}</h2></div>{aside && <p className={`${copy} max-w-xl`}>{aside}</p>}</header>
}
function LinkButton({ href, children, kind = 'black', arrow = false, compact = false }: { href: string; children: ReactNode; kind?: 'black' | 'blue' | 'white'; arrow?: boolean | string; compact?: boolean }) {
  return <a href={href} className={`${action} whitespace-nowrap ${compact ? 'max-sm:px-3' : ''} ${kind === 'white' ? 'border border-line bg-paper text-ink hover:bg-soft' : kind === 'blue' ? 'bg-brand text-white hover:bg-[#003ba0]' : 'bg-night text-white hover:bg-brand'}`}>{children}{arrow && <Icon file={typeof arrow === 'string' ? arrow : '0d462581cabe456a'} className="transition-transform group-hover/cta:translate-x-1" />}</a>
}
function TextLink({ href, children, icon = '7f39f5712663c019', newTab = false }: { href: string; children: ReactNode; icon?: string; newTab?: boolean }) {
  return <a href={href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined} className={`group/link inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-current/25 underline-offset-4 transition-colors ${newTab ? 'hover:decoration-current' : 'hover:text-blue'}`}>{children}{newTab && <span className="sr-only"> (opens in a new tab)</span>}<Icon file={icon} className="transition-transform group-hover/link:translate-x-1" /></a>
}
function Brand() { return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center font-extra text-xl font-extrabold">Hammad<span className="ml-0.5 mt-2 size-2 rounded-full bg-brand" /></a> }
function Nav({ page, dark, onTheme }: { page: Page; dark: boolean; onTheme: () => void }) {
  const [menu, setMenu] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const links = (mobile = false) => pages.map((name) => <a key={name} href={to(name)} aria-current={page === name ? 'page' : undefined} onClick={() => setMenu(false)} className={`relative inline-flex min-h-11 items-center text-sm transition-colors hover:text-blue ${page === name ? 'text-blue' : 'text-ink'} ${mobile ? 'rounded-xl px-4 hover:bg-soft' : 'after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-blue after:transition-transform hover:after:scale-x-100'}`}>{name}</a>)
  return <header className="sticky top-3 z-30 mx-auto -mb-[70px] flex w-fit max-w-[94%] justify-center pt-3 sm:top-4 sm:pt-2">
    <nav aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape' && menu) { setMenu(false); menuToggle.current?.focus() } }} className="relative flex items-center gap-2 rounded-full border border-line bg-paper px-2 py-2 pl-3 font-inter-medium shadow-[0_8px_18px_#17191d14] sm:gap-3 sm:pl-7 lg:gap-9 xl:gap-12">
      <Brand />
      <div className="hidden items-center gap-5 lg:flex xl:gap-8">{links()}</div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} onClick={onTheme} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line transition hover:bg-soft active:scale-90">{dark ? <span aria-hidden="true">☀</span> : <Icon file="f72c0441371c9ba5" />}</button>
        <LinkButton href="#contact" compact>Let's Talk</LinkButton>
        <button ref={menuToggle} type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-xl transition hover:bg-soft lg:hidden">{menu ? '×' : '≡'}</button>
      </div>
      <div id="mobile-menu" hidden={!menu} className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-line bg-paper p-2 shadow-xl lg:hidden">{menu && <div className="grid motion-safe:animate-enter">{links(true)}</div>}</div>
    </nav>
  </header>
}

function Footer({ page }: { page: Page }) {
  const uppercase = page === 'Home' || page === 'Contact'
  return <footer className="bg-night text-white">
    <div className={`${frame} pt-20 sm:pt-28 xl:pt-32`}>
      <Label><span className="text-[#7eafff]">▪ &nbsp; Have a project in mind?</span></Label>
      <h2 className={`reveal font-extra text-[clamp(2.6rem,9.4vw,8.5rem)] leading-[.91] tracking-[-.045em] ${uppercase ? 'uppercase' : ''}`}>Let's make<br /><span className="text-[#3474df]">something</span><br />meaningful.</h2>
      <div className={`mt-10 grid gap-8 pb-16 sm:pb-24 ${page === 'Contact' ? 'sm:flex sm:items-center' : 'md:grid-cols-2'}`}>
        <div className={`flex max-w-lg items-start gap-5 ${page === 'Contact' ? 'flex-wrap sm:flex-nowrap sm:max-w-none sm:items-center' : 'flex-col'}`}>
          <p className={`max-w-md text-base leading-relaxed text-[#c4c5c8] ${page === 'Contact' ? 'sm:order-2' : ''}`}>Have a product idea, a complex workflow, or a digital experience that needs thoughtful design? Let's talk.</p>
          <LinkButton href={page === 'Contact' ? '#project-brief' : '#contact'} kind="blue" arrow={uppercase ? (page === 'Home' ? 'b43ce67ac17c2849' : 'ce68e3847a92a89d') : '6362ea6a19cabea1'}>Start a Conversation</LinkButton>
        </div>
        {page !== 'Contact' && <div>{socials.map(([name, value, href]) => <a key={name} href={href} className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-white/15 py-3 text-sm hover:text-[#a7c7ff]"><span className="text-xs font-semibold tracking-widest text-[#7eafff] uppercase">{name}</span><span className="break-all">{value}</span></a>)}</div>}
      </div>
      <div className="flex flex-wrap justify-between gap-6 border-t border-white/15 pt-8 sm:pt-12">
        <div><Brand /><p className="max-w-64 text-sm leading-relaxed text-[#c4c5c8]">Designing digital products that make complex things feel simple.</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">{['Home', 'Work', 'About', 'Contact'].map((item) => <a key={item} href={to(item as Page)} className="inline-flex min-h-11 items-center text-sm hover:text-[#a7c7ff]">{item}</a>)}{[socials[1], socials[2], socials[0]].map(([name, , href]) => <a key={name} href={href} className="inline-flex min-h-11 items-center text-sm hover:text-[#a7c7ff]">{name}</a>)}</nav>
      </div>
      <p className="py-10 text-sm text-[#c4c5c8]">© {new Date().getFullYear()} Hammad. All rights reserved.</p>
    </div>
  </footer>
}

function Marquee({ services = false, uppercase = false }: { services?: boolean; uppercase?: boolean }) {
  const [paused, setPaused] = useState(false)
  const items = services ? ['UX/UI Design', 'SaaS & CRM', 'Mobile Apps', 'Design Systems'] : ['Product Design', 'UX Research', 'SaaS Design', 'Mobile App Design', 'Prototyping']
  return <div className="group relative overflow-hidden bg-night py-4 text-white sm:py-7">
    <p className="sr-only">{items.join(', ')}</p>
    <div aria-hidden="true" className={`flex w-max motion-safe:animate-marquee ${paused ? '[animation-play-state:paused]' : ''} ${uppercase ? 'uppercase' : ''}`}>
      {[0, 1].map((copy) => <div key={copy} className="flex shrink-0 items-center font-extra text-[clamp(1.65rem,4.25vw,3.75rem)] leading-none whitespace-nowrap">{items.map((item) => <span key={item} className="inline-flex items-center gap-5 pr-5 sm:gap-8 sm:pr-8">{item}<span className="text-[.72em] text-[#72a6ff]">✳︎</span></span>)}</div>)}
    </div>
    <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play scrolling text' : 'Pause scrolling text'} className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-night text-sm text-white motion-reduce:hidden">{paused ? '▶' : 'Ⅱ'}</button>
  </div>
}

const projects = [
  { title: 'Sales & Leads Management CRM', tag: 'SaaS / CRM', filter: 'SaaS', file: 'a67c46ca099e06cf.png', description: 'A CRM experience designed to organize leads, sales pipelines, accounts, deals, and business workflows.' },
  { title: 'Project Management CRM', tag: 'SaaS / Product', filter: 'SaaS', file: 'e9ce5361e22ff37e.png', description: 'A structured project management experience that helps teams organize projects, tasks, collaboration, and progress.' },
  { title: 'Custom Streetwear E-commerce', tag: 'E-commerce', filter: 'E-commerce', file: '901e49a7311a28c6.png', description: 'An e-commerce experience focused on product presentation, shopping journeys, and a distinctive streetwear identity.' },
  { title: 'Medical App Case Study', tag: 'Mobile App / UX/UI', filter: 'Mobile', file: '9c028628c31f208e.png', description: 'A mobile product design case study focused on healthcare-related user journeys and accessible interface design.' },
  { title: 'Fintech Dashboard', tag: 'Dashboards', filter: 'Dashboards', file: '0140872ee0c1a065.png', description: 'A data-rich financial dashboard that turns transactions, balances, and analytics into clear, actionable insight.' },
  { title: 'Landing Page Redesign', tag: 'Website / Landing', filter: 'Other', file: '846f10c2f7e7dad8.png', description: 'A conversion-focused landing page redesign with sharper messaging, stronger hierarchy, and a cleaner visual rhythm.' },
]
const num = (index: number) => `0${index + 1}`
const caseButton = 'group/case inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-sm font-semibold transition-colors hover:text-blue'
function CaseButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button type="button" onClick={onClick} className={caseButton}>{children}<Icon file="7f39f5712663c019" className="transition-transform group-hover/case:translate-x-1" /></button>
}
function CaseDialog({ index, setIndex }: { index: number | null; setIndex: (index: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null
  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open && dialog?.open) dialog.close()
  }, [open])
  const project = index === null ? null : projects[index]
  return <dialog ref={ref} onClose={() => setIndex(null)} onClick={(event) => { if (event.target === event.currentTarget) setIndex(null) }} aria-labelledby="case-title" className="m-auto max-h-[90dvh] w-[min(92vw,850px)] overflow-auto rounded-3xl border border-line bg-paper text-ink shadow-2xl backdrop:bg-black/65 motion-safe:open:animate-enter">
    {project && index !== null && <div className="p-5 sm:p-9">
      <div className="flex items-start justify-between gap-4"><div><Label>{num(index)} / {project.tag}</Label><h2 id="case-title" className="font-extra text-3xl leading-tight sm:text-5xl">{project.title}</h2></div><button autoFocus type="button" onClick={() => setIndex(null)} aria-label="Close case study" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-2xl transition hover:bg-soft">×</button></div>
      <Picture key={project.file} file={project.file} alt={project.title} className="mt-5 max-h-[45dvh] w-full rounded-2xl object-cover" />
      <p className={`${copy} mt-5`}>{project.description}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><TextLink href={behanceProfile} newTab>View Behance Profile</TextLink><CaseButton onClick={() => setIndex((index + 1) % projects.length)}>Next project</CaseButton></div>
    </div>}
  </dialog>
}

function Stats({ experience = false }: { experience?: boolean }) {
  const values = [['3+', experience ? 'Years of Design Experience' : 'Years of Experience'], ['40+', 'Projects Delivered'], [experience ? '5' : '100%', experience ? 'Companies Worked With' : 'Client Satisfaction']]
  return <div className="reveal-stagger grid gap-5 sm:grid-cols-3 sm:gap-8">{values.map(([value, label], index) => <div key={label} className={`${experience ? `rounded-3xl p-7 sm:p-9 ${index === 1 ? 'bg-night text-white' : 'bg-soft'}` : 'border-t border-current/55 pt-5'} reveal`}>
    <p className={`font-extra text-[clamp(3rem,9vw,7.5rem)] leading-none ${index !== 1 && !(experience && index === 2) ? 'text-blue' : ''}`}>{value}</p><p className={`mt-3 font-jakarta-semibold text-xs font-semibold tracking-widest uppercase ${experience && index === 1 ? 'text-[#c4c5c8]' : 'text-muted'}`}>{label}</p>
  </div>)}</div>
}

function Work({ openCase }: { openCase: (index: number) => void }) {
  const [filter, setFilter] = useState('All')
  const result = projects.map((project, index) => ({ ...project, index })).filter((project) => filter === 'All' || filter === project.filter)
  return <>
    <section className={`${frame} pt-36 pb-12 sm:pt-44 sm:pb-16`}>
      <div className={`${split} !items-end`}>
        <div className="relative motion-safe:animate-enter"><div className="flex items-start gap-2"><Label>Selected Work</Label><Icon file="80232950a5318c87" className="motion-safe:animate-float" /></div><h1 className={display}>Work That<br />Makes a<br /><Blue>Difference.</Blue></h1></div>
        <div className="pb-1"><p className={`${copy} mb-4 max-w-lg`}>A curated collection of digital products I've designed across SaaS, CRM, e-commerce, mobile applications, and data-rich dashboards — each shaped by research, structure, and purposeful visual design.</p>
          <div aria-label="Filter projects" className="flex flex-wrap gap-2">{['All', 'SaaS', 'E-commerce', 'Mobile', 'Dashboards'].map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold transition active:scale-95 ${filter === item ? 'bg-night text-white' : 'bg-paper hover:bg-soft'}`}>{item}</button>)}</div><p className="sr-only" role="status">{result.length} projects</p>
        </div>
      </div>
    </section>
    <section aria-label="Projects" className={`${frame} reveal-stagger grid gap-6 pb-20 sm:grid-cols-2 sm:gap-8 sm:pb-28`}>
      {result.map((project) => {
        const { index } = project
        const wide = filter === 'All' && (index === 0 || index === 3)
        const dark = index === 0 && wide
        return <article key={`${filter}-${index}`} className={`reveal group overflow-hidden rounded-3xl p-5 transition-shadow hover:shadow-lg sm:p-8 ${wide ? `grid items-center gap-6 sm:col-span-2 md:gap-10 ${index === 0 ? 'md:grid-cols-[1.45fr_1fr]' : 'md:grid-cols-[1fr_1.45fr]'}` : 'flex flex-col gap-4'} ${dark ? 'bg-night text-white' : wide ? 'bg-soft' : 'border border-line bg-paper'}`}>
          <button type="button" aria-label={`View ${project.title}`} onClick={() => openCase(index)} className={`block w-full cursor-pointer overflow-hidden rounded-2xl ${index === 3 && wide ? 'md:order-2' : ''}`}><Picture file={project.file} alt={project.title} priority={index === 0} className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${wide ? 'aspect-[1.48]' : 'aspect-[1.55]'}`} /></button>
          <div className={wide ? 'max-w-lg' : 'flex flex-1 flex-col'}>
            <div className={`flex gap-2 ${wide ? 'flex-col items-start' : 'flex-wrap items-center justify-between'}`}><p className={`font-extra ${wide ? 'text-[clamp(4.5rem,11vw,9rem)]' : 'text-[clamp(3rem,6vw,4.5rem)]'} leading-none ${index % 2 === 0 ? (dark ? 'text-[#3474df]' : 'text-blue') : ''}`}>{num(index)}</p>
              <span className={`font-jakarta-semibold text-xs font-semibold tracking-widest uppercase ${wide ? (dark ? 'text-[#a7c7ff]' : 'text-blue') : 'rounded-full bg-soft px-3 py-1 text-muted'}`}>{project.tag}</span></div>
            <h2 className={`mt-2 font-extra leading-tight ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{project.title}</h2><p className={`mt-2 text-base leading-relaxed ${dark ? 'text-[#c4c5c8]' : 'text-muted'}`}>{project.description}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-2">
              <CaseButton onClick={() => openCase(index)}>View Case Study</CaseButton>
              <TextLink href={behanceProfile} icon="96dff467c0ec67f1" newTab>View Behance Profile</TextLink>
            </div>
          </div>
        </article>
      })}
    </section>
    <section aria-label="Career highlights" className="bg-paper py-16 sm:py-24"><div className={frame}><Stats /></div></section>
  </>
}

const serviceList = [
  { name: 'UX/UI Design', desc: 'Crafting intuitive, user-centered interfaces grounded in research and clear visual hierarchy, from first wireframe to polished handoff.', serviceDesc: 'End-to-end product design for web and mobile — from research and user flows to polished, high-fidelity interfaces that feel intuitive from the first click.', tags: ['User Research', 'Wireframing', 'Visual Design', 'Usability Testing', 'Interaction Design'], serviceTags: ['User Research', 'User Flows', 'Wireframes', 'High-fidelity UI'], time: '4 – 8 weeks', file: '846f10c2f7e7dad8.png' },
  { name: 'SaaS & CRM Product Design', desc: 'Designing structured, scalable SaaS experiences that simplify complex business workflows, improve information hierarchy, and make everyday tasks easier to manage.', tags: ['Dashboard Design', 'Workflow Design', 'Data Visualization', 'CRM Interfaces', 'Responsive Design'], time: '8 – 16 weeks', file: 'a67c46ca099e06cf.png' },
  { name: 'Website & Landing Page Design', desc: 'Designing high-converting websites and landing pages that communicate value clearly and guide visitors toward action.', serviceDesc: 'Conversion-minded websites and landing pages with a distinctive visual identity, clear storytelling, and layouts that guide visitors toward action.', tags: ['Landing Pages', 'Responsive Layouts', 'Conversion Design', 'Brand Storytelling', 'Web Handoff'], serviceTags: ['Site Architecture', 'Landing Pages', 'Visual Design', 'Dev Handoff'], time: '2 – 6 weeks', file: '8b6fbde65117aea8.png' },
  { name: 'Mobile Application Design', desc: 'Designing mobile apps that feel native, fast and effortless, with thoughtful flows and touch-friendly interactions.', serviceDesc: 'Thoughtful iOS and Android experiences built around real user journeys, accessibility, and native patterns — designed to feel effortless in the hand.', tags: ['User Flows', 'Micro-interactions', 'App Prototyping', 'Touch Patterns'], serviceTags: ['App Flows', 'Native Patterns', 'Prototypes', 'Usability Review'], time: '6 – 12 weeks', file: 'd3dd9e5c12a2d731.png' },
  { name: 'Design Systems & Prototyping', desc: 'Reusable component libraries, tokens, and interactive prototypes that keep products consistent as they scale and make developer handoff seamless.', tags: ['Component Library', 'Design Tokens', 'Interactive Prototypes', 'Documentation'], time: '3 – 8 weeks' },
]

function ServiceCards({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState<number[]>(home ? [0] : [1])
  return <div className="grid gap-4">{serviceList.map((service, index) => {
    const expanded = active.includes(index)
    const panelId = `${home ? 'home' : 'services'}-panel-${index}`
    const tags = home ? service.tags : service.serviceTags ?? service.tags
    return <article key={service.name} className={`reveal rounded-3xl p-5 transition-colors duration-300 sm:p-8 lg:p-10 ${expanded ? 'bg-night text-white' : 'bg-soft'}`}>
      <button type="button" onClick={() => setActive(home ? (expanded ? active.filter((item) => item !== index) : [...active, index]) : (expanded ? [] : [index]))} aria-expanded={expanded} aria-controls={panelId} className="grid min-h-11 w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 text-left sm:gap-8">
        <span className={`font-extra text-xl sm:text-3xl ${expanded ? 'text-[#3474df]' : 'text-muted'}`}>{num(index)}</span><span className="font-extra text-xl leading-tight sm:text-[clamp(1.4rem,2.6vw,2.1rem)]">{service.name}</span>
        <span className={`grid size-11 place-items-center rounded-full border text-lg transition-[rotate,background-color] duration-300 ${expanded ? 'rotate-0 border-brand bg-brand' : `border-current/30 ${home ? 'rotate-90' : ''}`}`} aria-hidden="true">{home && expanded ? <Icon file="9a6183de42d05575" /> : !home && expanded ? <Icon file="0279b50bb508309b" /> : <Icon file={home ? '5c13f14302f3b379' : 'bfd5d337da2b0c81'} className="dark:invert" />}</span>
      </button>
      <div id={panelId} inert={home && !expanded} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${expanded || !home ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className={`grid items-center gap-5 pt-4 sm:pl-[4.25rem] ${expanded && service.file && (home || index === 1) ? 'md:grid-cols-[.85fr_1.15fr] lg:gap-12' : !home ? 'md:grid-cols-[1fr_auto]' : ''}`}>
            <div><p className={`max-w-3xl text-base leading-relaxed ${expanded ? 'text-[#c4c5c8]' : 'text-muted'}`}>{home ? service.desc : service.serviceDesc ?? service.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{tags.map((tag) => <li key={tag} className={`rounded-full border px-3 py-1.5 text-sm ${expanded ? 'border-white/15 bg-white/8' : 'border-line bg-paper'}`}>{tag}</li>)}</ul>
              {!home && expanded && index === 1 && <p className="mt-5 text-sm text-[#c4c5c8]"><span className="text-[#a7c7ff]">Typical timeline</span><br />{service.time}</p>}
            </div>
            {expanded && service.file && (home || index === 1) ? <div className="group overflow-hidden rounded-2xl"><Picture file={service.file} alt={`${service.name} project preview`} className="aspect-[1.8] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" /></div> : !home && <p className={`self-start text-sm md:min-w-36 ${expanded ? 'text-[#c4c5c8]' : 'text-muted'}`}><span className={expanded ? 'text-[#a7c7ff]' : 'text-blue'}>Typical timeline</span><br />{service.time}</p>}
          </div>
        </div>
      </div>
    </article>
  })}</div>
}

const steps = [
  ['Discover', 'Understand users, business goals, and the problem.'],
  ['Define', 'Organize insights, structure information, and establish direction.'],
  ['Design', 'Create user flows, wireframes, and refined interfaces.'],
  ['Validate', 'Review usability, test interactions, and improve the experience.'],
  ['Deliver', 'Prepare prototypes, design systems, and developer handoff.'],
]
function Process() {
  const [active, setActive] = useState(2)
  return <section className={`${section} bg-canvas`}><div className={frame}>
    <Heading label="Design Process">From Problem to <Blue>Product.</Blue></Heading>
    <div aria-label="Design process steps" className="reveal-stagger grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-5 md:gap-x-0">
      {steps.map(([name, description], index) => <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)} className="reveal group/step relative flex min-h-11 cursor-pointer flex-col items-start border-t border-line pt-5 pr-4 text-left">
        <span className={`absolute -top-1.5 left-0 size-3 rounded-full bg-brand transition-transform group-hover/step:scale-125 ${active === index ? 'scale-125 ring-4 ring-blue/20' : ''}`} />
        <span className={`font-extra text-4xl transition-colors sm:text-6xl ${active === index ? 'text-blue' : ''}`}>{num(index)}</span><b className="mt-1 font-jakarta-bold text-lg">{name}</b><span className="mt-2 max-w-48 text-sm leading-relaxed text-muted">{description}</span>
      </button>)}
    </div>
  </div></section>
}

function Portrait({ type }: { type: 'home' | 'about' | 'summary' }) {
  const home = type === 'home'
  return <div className={`relative isolate mx-auto aspect-[.96] w-full ${home ? 'max-w-[480px]' : 'max-w-[530px]'}`}>
    <div className="absolute inset-x-[1%] top-[11%] bottom-[1%] overflow-hidden"><div className="aspect-square w-full rounded-full bg-brand" /></div>
    <Picture file={portrait} alt="Hammad wearing an orange jacket" priority={type !== 'summary'} className={`absolute top-0 left-[3%] h-full max-w-none object-contain ${type === 'summary' ? 'w-[90%]' : 'w-[94%]'}`} />
    {type !== 'summary' && <div className={`absolute right-0 z-10 grid size-[clamp(4.5rem,8.5vw,7.5rem)] place-content-center justify-items-center gap-1.5 rounded-full border border-line bg-paper text-center font-inter-medium text-[12px] leading-tight tracking-wide uppercase shadow-[0_8px_18px_#17191d14] ${home ? 'top-0' : 'right-[-2%] bottom-[18%]'}`}><span className="size-2.5 rounded-full bg-brand motion-safe:animate-beacon" />Available<br />for work</div>}
    {type === 'about' && <Icon file="a194266f09f41184" className="absolute top-0 right-0 dark:invert" />}
  </div>
}

const dates = ['Sep 2025 – Present', 'Aug 2025 – Sep 2025', 'Jun 2025 – Jul 2025', 'Dec 2024 – Apr 2025', 'Jul 2024 – Jan 2025']
const roles = ['Senior UX/UI Designer', 'UX/UI Designer Intern', 'UX/UI Designer', 'Graphic Design Instructor', 'UX/UI Designer Intern']
const companies = ['Creation Next Inc.', 'Netsol Technologies', 'Wix Patriots', 'Peak Solution Colleges', 'AppsGenii Technologies']
function Home() {
  return <>
    <section className="relative overflow-hidden pt-28 pb-10 sm:pt-[126px] sm:pb-[65px]">
      <Icon file="dd20d4c2c0e7c887" className="absolute top-[16.3%] left-[9.7%] hidden sm:block motion-safe:animate-float" />
      <Icon file="72ec047fc4fbaec3" className="absolute top-[31%] right-[11%] hidden sm:block motion-safe:animate-float [animation-delay:-2s]" />
      <Icon file="227ece98caf10e18" className="absolute top-[53%] left-[7.6%] hidden lg:block motion-safe:animate-float [animation-delay:-3s]" />
      <div className={`${frame} relative text-center`}>
        <div className="motion-safe:animate-enter"><p className="font-inter-semibold text-xs font-semibold tracking-[.2em] uppercase">Hello there! I'm</p>
          <h1 className="mt-4 font-extra text-[clamp(2.65rem,11vw,10rem)] leading-none tracking-[-.035em]">I'M <Blue>HAMMAD</Blue></h1>
          <p className="mx-auto mt-5 max-w-[640px] font-jakarta-bold text-lg leading-snug sm:text-2xl">UX/UI Designer crafting digital experiences that make complex things feel simple.</p>
          <p className="mx-auto mt-4 max-w-[552px] font-inter-regular text-base leading-relaxed text-muted">I design intuitive web and mobile experiences, SaaS products, and CRM platforms through thoughtful research, structured problem-solving, and purposeful visual design.</p>
        </div>
        <div className="mt-6 grid items-center gap-6 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)_minmax(0,1fr)] lg:gap-[clamp(1.5rem,5.3vw,5.6rem)]">
          <aside className="hidden text-left lg:block motion-safe:animate-enter [animation-delay:140ms]">
            <Icon file="de42b881e2040a7e" className="mb-4" />
            <p className="max-w-56 font-jakarta-bold text-2xl leading-[1.38]">Turning complex workflows into clear, intuitive digital experiences.</p>
            <div className="mt-10 border-t border-line pt-5"><p className="font-extra text-[clamp(4rem,6.7vw,6rem)] leading-none">3<Blue>+</Blue></p><p className="mt-2 font-inter-semibold text-xs font-semibold tracking-[.15em] text-muted uppercase">Years of Design Experience</p></div>
          </aside>
          <div className="relative mx-auto w-full max-w-[480px] motion-safe:animate-enter [animation-delay:100ms]"><Portrait type="home" /><div className="relative z-10 mx-auto -mt-4 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-[2rem] border border-line bg-paper p-2 sm:-mt-7"><LinkButton href="#work" arrow="cb250605cc83788a">Explore My Work</LinkButton><LinkButton href="#contact" kind="white">Let's Connect</LinkButton></div></div>
          <aside className="hidden justify-items-end gap-8 lg:grid motion-safe:animate-enter [animation-delay:180ms]">
            <div className="flex flex-wrap justify-end gap-2">{['Product Design', 'UX Research', 'SaaS & CRM', 'Mobile App Design', 'Design Systems', 'Prototyping'].map((label, index) => <span key={label} className={`rounded-full px-3.5 py-2.5 font-inter-medium text-sm whitespace-nowrap text-white transition-transform hover:-translate-y-1 ${[1, 2, 5].includes(index) ? 'bg-brand' : 'bg-night'}`}>{label}</span>)}</div>
            <div className="flex gap-3">{[[socials[1], '0b44eeaadb1c055e'], [socials[2], '4c524d2dc9a38018'], [socials[0], '7097167b501af332']].map(([social, icon]) => { const [name, , href] = social as string[]; return <a key={name} href={href} aria-label={name} className="grid size-12 place-items-center rounded-full border border-current transition hover:-translate-y-1 hover:bg-soft"><Icon file={icon as string} className="dark:invert" /></a> })}</div>
          </aside>
        </div>
      </div>
    </section>
    <Marquee uppercase />
    <section className={section}><div className={frame}><Heading label="What I Do" wide aside="From early product thinking to polished interfaces, I help turn complex ideas and workflows into clear digital experiences.">Designing<br /><Blue>Experiences</Blue> That<br />Work.</Heading><ServiceCards home /><div className="mt-5"><TextLink href="#work" icon="36df61e26b9de4ab">Explore All Projects</TextLink></div></div></section>
    <section className={`${section} bg-paper`}><div className={`${frame} ${split}`}><div className="relative reveal"><Portrait type="summary" /><Icon file="a170c949a210d6b1" className="absolute top-2 right-10" /></div><div className="reveal"><Label>About Me</Label><h2 className={title}>Who Is<br /><Blue>Hammad?</Blue></h2>
      <p className={`${copy} mt-5`}>I'm a UX/UI designer with 3+ years of experience designing web applications, mobile products, and SaaS platforms. I enjoy understanding complex problems, organizing information, and translating user needs into simple, meaningful digital experiences.</p>
      <p className={`${copy} mt-4`}>My approach combines research, structured thinking, visual clarity, and attention to detail. I believe good design should not only look refined but also make products easier to understand and use.</p>
      <ul className="my-5 grid gap-3 border-y border-line py-4 text-sm">{[['b15d581419cedf9a', 'Based in Lahore, Pakistan'], ['d7b4e930f62459ed', '3+ Years of Experience'], ['e0d1186cd0fef92f', 'Available for new projects']].map(([icon, text]) => <li key={text} className="flex items-center gap-2"><Icon file={icon} />{text}</li>)}</ul><TextLink href="#about" icon="36df61e26b9de4ab">More About Me</TextLink></div></div></section>
    <section className={`${section} bg-paper pt-0!`}><div className={frame}><Heading label="Selected Projects" wide aside="A selection of digital products and experiences I’ve worked on across SaaS, CRM, mobile applications, and e-commerce.">Work That Makes a<br /><Blue>Difference.</Blue></Heading>
      <div className="grid gap-10 sm:gap-16">
        {projects.slice(0, 4).map((project, index) => <article key={project.title} className={`${split} group reveal`}>
          <a href={behanceProfile} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — View Behance profile (opens in a new tab)`} className={`overflow-hidden rounded-2xl ${index % 2 ? 'md:order-2' : ''}`}>
            <Picture file={project.file} alt={project.title} className="aspect-[1.45] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
          </a>
          <div>
            <p className={`font-extra text-[clamp(4.5rem,10vw,9.5rem)] leading-none ${index % 2 === 0 ? 'text-blue' : ''}`}>{num(index)}</p>
            <p className="mt-3 font-jakarta-semibold text-xs font-semibold tracking-widest text-blue uppercase">{project.tag}</p>
            <h3 className="mt-2 font-extra text-2xl leading-tight sm:text-4xl">{project.title}</h3>
            <p className={`${copy} mt-3`}>{project.description}</p>
            <TextLink href={behanceProfile} icon="96dff467c0ec67f1" newTab>View Behance Profile</TextLink>
          </div>
        </article>)}
      </div>
    </div></section>
    <section className={`${section} bg-paper pt-0!`}><div className={`${frame} ${split} !items-start`}><div className="reveal"><Label>My Journey</Label><h2 className={title}>Experience<br /><Blue>&amp; Growth.</Blue></h2></div><div>{companies.map((company, index) => <div key={company} className="reveal grid gap-2 border-b border-line py-4 sm:grid-cols-[.85fr_1fr]"><p className={`text-sm ${index === 0 ? 'text-blue' : 'text-muted'}`}>{dates[index]}</p><div><p className="font-jakarta-bold">{company}</p><p className="text-sm text-muted">{roles[index]}</p></div></div>)}</div></div></section>
    <Process />
  </>
}

function About() {
  const principles = [
    ['Clarity first', "If a user has to think about how it works, the design isn’t finished. I simplify structure, language, and hierarchy until the next step feels obvious.", 'Simple by design', '056713b6c9826c2b'],
    ['Design with data', 'Taste matters, but evidence matters more. I ground decisions in research, usability testing, and real behavior — not just opinion.', 'Insight over guesswork', 'ff37662b9c0a3b96'],
    ['Build with developers', 'Great products are shipped, not just shared. I work alongside engineers early, so designs stay realistic, scalable, and faithful in production.', 'Better together', '5452bf5b47ac1899'],
  ]
  return <>
    <section className={`${frame} ${split} pt-36 pb-16 sm:pt-48 sm:pb-28`}>
      <div className="motion-safe:animate-enter"><div className="flex items-start gap-2"><Label>About Me</Label><Icon file="80232950a5318c87" /></div><h1 className={display}>Designer.<br />Problem<br />Solver.<br /><Blue>Hammad.</Blue></h1><p className={`${copy} mt-6 max-w-lg`}>I'm a UX/UI designer with 3+ years of experience creating web applications, mobile products, and SaaS platforms. I turn complex workflows into clear, intuitive digital experiences through research, structure, and purposeful visual design.</p><div className="mt-6 flex flex-wrap gap-3"><LinkButton href="#work" arrow>Explore My Work</LinkButton><LinkButton href="#contact" kind="white">Let's Connect</LinkButton></div></div>
      <div className="motion-safe:animate-enter [animation-delay:100ms]"><Portrait type="about" /></div>
    </section>
    <section className={`${section} bg-paper`}><div className={`${frame} ${split} !items-start`}><div><Label>My Story</Label><h2 className={title}>How I got <Blue>here.</Blue></h2><p className="mt-6 flex items-center gap-2 text-sm font-semibold"><Icon file="056713b6c9826c2b" />Based in Lahore, Pakistan</p></div>
      <div className="grid gap-4"><p className="font-jakarta-semibold text-lg font-semibold">I started in design a little over three years ago, drawn to one simple question: why do so many digital products feel harder than they should?</p><p className={copy}>That curiosity led me into UX research, information architecture, and interface design. I learned to sit with messy workflows, ask the uncomfortable questions, and organize complexity until things felt simple. Since then, I've worked across SaaS, CRM platforms, e-commerce, and mobile apps — each project sharpening how I think about structure and clarity.</p><p className={copy}>Today, my work sits at the intersection of research and craft. I turn complex workflows into clean, intuitive digital experiences — and I care just as much about how a product behaves as how it looks. Good design should not only look refined; it should make products easier to understand and use.</p></div></div></section>
    <section className={`${section} ${frame}`} aria-label="Career highlights"><Stats /></section>
    <section className={`${section} ${frame} pt-0!`}><Heading label="Principles" aside="Three ideas guide every decision I make — from the first research question to the final developer handoff.">What I <Blue>believe.</Blue></Heading><div className="grid gap-5 md:grid-cols-3">{principles.map(([name, body, note, icon], index) => <article key={name} className={`reveal rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8 ${index === 1 ? 'bg-night text-white' : 'border border-line bg-paper'}`}><p className={`font-extra text-5xl sm:text-7xl ${index === 1 ? 'text-[#3474df]' : 'text-blue'}`}>{num(index)}</p><h3 className="mt-2 font-extra text-2xl">{name}</h3><p className={`mt-3 text-base leading-relaxed ${index === 1 ? 'text-[#c4c5c8]' : 'text-muted'}`}>{body}</p><p className="mt-5 flex items-center gap-2 border-t border-current/20 pt-4 text-sm"><Icon file={icon} />{note}</p></article>)}</div></section>
    <section className={`${section} bg-paper`}><div className={`${frame} ${split} !items-start`}><div><Label>Toolbox</Label><h2 className={title}>Tools I <Blue>work<br />with.</Blue></h2><p className={`${copy} mt-5`}>A focused set of tools for research, design, prototyping, and handoff.</p></div><ul className="flex flex-wrap gap-3">{['Figma', 'FigJam', 'Notion', 'Webflow', 'Framer', 'Maze', 'Miro', 'Adobe Suite'].map((tool, index) => <li key={tool} className={`rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-1 ${[0, 3, 6].includes(index) ? 'bg-night text-white' : [1, 5].includes(index) ? 'bg-brand text-white' : 'bg-soft'}`}>{tool}</li>)}</ul></div></section>
    <section className={section}><div className={`${frame} ${split} !items-start`}><div><Label>Quick Facts</Label><h2 className={title}>A little <Blue>more.</Blue></h2></div><dl className={`${card} p-5 sm:p-8`}>{[['Location', 'Based in Pakistan', '056713b6c9826c2b'], ['Work Style', 'Open to remote', 'ff37662b9c0a3b96'], ['Languages', 'English, Urdu', '5452bf5b47ac1899'], ['Availability', 'Available for new projects', '6362ea6a19cabea1']].map(([key, value, icon]) => <div key={key} className="grid grid-cols-[.75fr_1fr] gap-2 border-b border-line py-4 last:border-0"><dt className="flex items-center gap-2 text-xs tracking-widest text-muted uppercase"><Icon file={icon} />{key}</dt><dd className="text-sm font-semibold">{value}</dd></div>)}</dl></div></section>
  </>
}

function Intro({ label, children, description, contactLabel, primaryHref = '#contact' }: { label: string; children: ReactNode; description: string; contactLabel: string; primaryHref?: string }) {
  return <section className={`${frame} ${split} !items-end pt-36 pb-16 sm:pt-48 sm:pb-28`}>
    <div className="relative motion-safe:animate-enter"><div className="flex items-start gap-2"><Label>{label}</Label><Icon file="80232950a5318c87" className="motion-safe:animate-float" /></div><h1 className={display}>{children}</h1></div>
    <div className="relative motion-safe:animate-enter [animation-delay:90ms]"><p className={`${copy} max-w-lg`}>{description}</p><div className="mt-5 flex flex-wrap gap-3"><LinkButton href={primaryHref} arrow>{contactLabel}</LinkButton><LinkButton href="#work" kind="white">View My Work</LinkButton></div><Icon file="508fc98f75161610" className="absolute right-0 bottom-3 hidden xl:block motion-safe:animate-float [animation-delay:-2s]" /></div>
  </section>
}

const serviceFaq = [
  ['How do we get started?', 'We begin with a short intro call to understand your goals, users, and constraints. From there, I share a clear scope, timeline, and set of deliverables.'],
  ['Do you work with developers?', 'Yes. I work alongside developers during design and provide clear specs, reusable components, and a structured handoff.'],
  ['Can you join an existing product?', 'Yes. I can start with your current flows and design system, then help improve the areas that matter most to your users.'],
]
function Faq() {
  const [current, setCurrent] = useState<number | null>(0)
  return <section className={`${section} bg-paper`}><div className={`${frame} ${split} !items-start`}><div><Label>FAQ</Label><h2 className={title}>Good<br /><Blue>questions.</Blue></h2><p className={`${copy} mt-4`}>A few things clients usually ask before we start working together.</p></div><div>{serviceFaq.map(([question, answer], index) => <div key={question} className="border-b border-line">
    <h3><button type="button" aria-expanded={current === index} aria-controls={`faq-${index}`} onClick={() => setCurrent(current === index ? null : index)} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left font-jakarta-bold text-lg transition-colors hover:text-blue">{question}<span className={`grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors ${current === index ? 'bg-brand text-white' : ''}`} aria-hidden="true">{current === index ? '−' : '+'}</span></button></h3>
    <div id={`faq-${index}`} inert={current !== index} className={`grid transition-[grid-template-rows] duration-300 ${current === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="min-h-0 overflow-hidden"><p className={`${copy} pb-5 pr-8`}>{answer}</p></div></div>
  </div>)}</div></div></section>
}
function Services() {
  const engagement = [
    ['Project-based', 'A defined scope with clear milestones — ideal for launching a new product, feature, or website.', ['Fixed scope and timeline', 'Milestone-based reviews', 'Full deliverable handoff']],
    ['Monthly retainer', 'Ongoing design support embedded with your team — perfect for evolving products and steady releases.', ['Dedicated monthly capacity', 'Priority turnaround', 'Weekly syncs with your team']],
    ['Design sprint', 'A focused, time-boxed burst to validate an idea, solve a tough problem, or get a prototype in front of users fast.', ['1 – 2 week intensive', 'Clickable prototype', 'Findings and next steps']],
  ] as const
  return <><Intro label="Services" description="From early product thinking to polished, developer-ready interfaces, I help teams turn complex ideas and workflows into clear digital experiences — across SaaS, CRM, web, and mobile." contactLabel="Start a Project">Designing<br /><Blue>Experiences</Blue><br />That Work.</Intro><Marquee services />
    <section className={section}><div className={frame}><Heading label="What I Offer" aside="Each service is shaped around your product, your users, and your team — with clear deliverables and honest timelines.">Five ways I can<br /><Blue>help.</Blue></Heading><ServiceCards /><div className="mt-5"><TextLink href="#work" icon="dc38a663db977f69">See Related Projects</TextLink></div></div></section>
    <section className={`${section} bg-paper`}><div className={frame}><Heading label="Engagement Options" aside="Flexible ways to collaborate, depending on your scope, speed, and team. Every engagement is shaped around your goals.">Work <Blue>together.</Blue></Heading>
      <div className="grid gap-5 md:grid-cols-3">{engagement.map(([name, description, points], index) => <article key={name} className={`reveal flex flex-col rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8 ${index === 1 ? 'bg-night text-white' : 'bg-soft'}`}><div className="flex flex-wrap items-center justify-between gap-1"><span className={`text-xs tracking-widest uppercase ${index === 1 ? 'text-[#a7c7ff]' : 'text-blue'}`}>Option {num(index)}</span>{index === 1 && <span className="rounded-full bg-brand px-2 py-1 text-xs">Most flexible</span>}</div><h3 className="mt-2 font-extra text-2xl sm:text-3xl">{name}</h3><p className={`mt-3 leading-relaxed ${index === 1 ? 'text-[#c4c5c8]' : 'text-muted'}`}>{description}</p><ul className="mt-5 grid gap-3 border-t border-current/20 py-5 text-sm">{points.map((point) => <li key={point} className="flex items-center gap-2"><Icon file={['ff37662b9c0a3b96', '5452bf5b47ac1899', '056713b6c9826c2b'][index]} />{point}</li>)}</ul><a href="#contact" className="group/discuss mt-auto flex min-h-12 items-center justify-between gap-3 font-jakarta-bold text-lg">Let's discuss<span className={`grid size-12 place-items-center rounded-full border transition-transform group-hover/discuss:translate-x-1 ${index === 1 ? 'border-brand bg-brand' : 'border-current/35'}`}><Icon file={index === 1 ? '0279b50bb508309b' : 'd1bb420931fce875'} className={index !== 1 ? 'dark:invert' : ''} /></span></a></article>)}</div>
    </div></section><Process /><Faq /></>
}

const experienceDetails = [
  ['2024 – 2025', 'Product Designer', 'Leading end-to-end product design for SaaS and CRM platforms, from discovery and information architecture to polished, developer-ready interfaces.', 'Built a scalable design system across products', 'Reduced design-to-dev handoff time significantly'],
  ['2023 – 2024', 'UI/UX Designer', 'Designed enterprise dashboards and workflow tools, translating dense business requirements into clear, usable interfaces for large teams.', 'Redesigned core dashboards with improved data hierarchy', 'Ran usability reviews with internal stakeholders'],
  ['2022 – 2023', 'UI Designer', 'Created responsive websites and landing pages with a strong visual identity, focused on clarity, storytelling, and conversion.', 'Delivered 10+ client websites on tight timelines', 'Established reusable layout patterns for faster delivery'],
  ['2021 – 2022', 'Designer', 'Designed learning materials and digital assets while mentoring students in UX/UI fundamentals, tools, and portfolio building.', 'Mentored 50+ students in design fundamentals', 'Developed a structured UX curriculum'],
  ['2021', 'UI/UX Designer', 'Where it started — designing mobile app interfaces and early product concepts while learning the craft of user research and prototyping.', 'Shipped first mobile app designs to production', 'Built foundations in prototyping and user flows'],
]
function SkillBar({ name, score, dark = false }: { name: string; score: number; dark?: boolean }) {
  return <div><div className="mb-2 flex items-end justify-between gap-2"><span className="font-jakarta-bold text-sm sm:text-lg">{name}</span><span className={`font-extra text-2xl sm:text-3xl ${dark ? 'text-[#7eafff]' : 'text-blue'}`}>{score}%</span></div><div role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} className={`h-2.5 overflow-hidden rounded-full ${dark ? 'bg-white/20' : 'bg-line'}`}><div className="skill-grow h-full origin-left rounded-full bg-brand" style={{ width: `${score}%` }} /></div></div>
}
function Experience() {
  const education = [
    ['Education', 'B.S. in Computer Science', 'University program focused on human-computer interaction and software foundations.', '2017 – 2021'],
    ['Certification', 'Google UX Design Certificate', 'Professional program covering research, wireframing, prototyping, and testing.', '2022'],
    ['Certification', 'Interaction Design Foundation', 'Advanced coursework in usability, accessibility, and design systems thinking.', '2023'],
  ]
  return <><Intro label="Experience" description="A journey of designing across startups, product teams, and educational institutions — learning something new at every step and turning it into clearer, more thoughtful digital experiences." contactLabel="Explore My Journey" primaryHref="#journey">Experience <Blue>&amp;<br />Growth.</Blue></Intro><Marquee />
    <section id="journey" className={`${section} scroll-mt-24 bg-paper`}><div className={`${frame} grid gap-10 lg:grid-cols-[.5fr_1fr] lg:gap-14`}><div className="self-start lg:sticky lg:top-28"><Label>My Journey</Label><h2 className={title}>Where<br />I've<br /><Blue>worked.</Blue></h2><p className={`${copy} mt-4 max-w-xs`}>Five roles. Five chapters. Each one shaped how I research, design, and ship.</p></div>
      <ol>{experienceDetails.map(([date, role, description, first, second], index) => <li key={companies[index]} className="reveal grid gap-3 sm:grid-cols-[.32fr_1fr] sm:gap-5"><div className={`flex gap-2 border-t border-line pt-4 text-sm sm:block ${index === 0 ? 'text-blue' : 'text-muted'}`}>{date}{index === 0 && <p className="text-xs uppercase">Current</p>}</div><div className="relative border-l border-line pb-10 pl-7 pt-2 sm:pl-14"><span className={`absolute top-3 -left-1.5 size-3 rounded-full border-2 border-brand ${index === 0 ? 'bg-brand' : 'bg-paper'}`} /><h3 className="font-extra text-[clamp(1.5rem,3vw,2rem)] leading-tight">{index === 4 ? 'AppsGenii Technologies' : companies[index]}</h3><p className="mt-1 text-sm text-muted">{role}</p><p className={`${copy} mt-4`}>{description}</p><ul className="mt-4 grid gap-2 text-sm">{[first, second].map((point) => <li key={point} className="flex items-start gap-2"><Icon file="ff37662b9c0a3b96" className="mt-0.5" />{point}</li>)}</ul></div></li>)}</ol>
    </div></section>
    <section className={section}><div className={frame}><Heading label="Skills Growth" aside="Skills sharpened through real products, real users, and real constraints — and still growing every project.">Always<br /><Blue>learning.</Blue></Heading><div className="grid gap-5 md:grid-cols-2">
      <div className="grid gap-5 rounded-3xl bg-soft p-6 sm:p-9"><SkillBar name="UI Design" score={95} /><SkillBar name="UX Research" score={85} /><SkillBar name="Prototyping" score={90} /></div>
      <div className="grid gap-5 rounded-3xl bg-night p-6 text-white sm:p-9"><SkillBar name="Design Systems" score={88} dark /><SkillBar name="Visual Design" score={92} dark /><p className="border-t border-white/20 pt-3 text-sm text-[#c4c5c8]"><span className="text-xs tracking-widest text-[#7eafff] uppercase">Currently exploring</span><br />Advanced data visualization, AI-assisted workflows, and accessibility-first design practices.</p></div>
    </div></div></section>
    <section className={`${section} bg-paper`}><div className={frame}><Heading label="Education & Certifications" aside="Formal training and certifications that back up the hands-on experience.">Built on<br /><Blue>learning.</Blue></Heading><div className="grid gap-5 md:grid-cols-3">{education.map(([type, name, description, date]) => <article key={name} className="reveal rounded-3xl border border-line bg-canvas p-6 transition-transform hover:-translate-y-1 sm:p-8"><span className="mb-4 grid size-12 place-items-center rounded-full border border-line bg-paper"><Icon file="056713b6c9826c2b" /></span><Label>{type}</Label><h3 className="font-extra text-2xl leading-tight">{name}</h3><p className={`${copy} mt-3`}>{description}</p><p className="mt-4 text-sm font-semibold text-blue">{date}</p></article>)}</div></div></section>
    <section className={section}><div className={frame}><Heading label="Highlights">The journey in <Blue>numbers.</Blue></Heading><Stats experience /></div></section>
  </>
}

const contactFaq = [
  ["What's your design process?", 'I move through discover, define, design, validate and deliver — with clear checkpoints and feedback at every stage.'],
  ['How long does a project take?', 'Landing pages take 1–2 weeks, while SaaS and CRM products typically run 4–8 weeks depending on scope.'],
  ['Are you available right now?', "Yes — I'm currently open to new freelance and full-time opportunities. Send a message to lock in a start date."],
]
function Choices({ label, name, options, value, setValue, tone }: { label: string; name: string; options: string[]; value: string; setValue: (value: string) => void; tone: 'blue' | 'black' }) {
  return <fieldset><legend className="mb-2 font-jakarta-semibold text-xs font-semibold tracking-widest text-muted uppercase">{label}</legend><div className="flex flex-wrap gap-2">{options.map((item) => <label key={item} className="cursor-pointer">
    <input type="radio" name={name} value={item} checked={value === item} onChange={() => setValue(item)} className="peer sr-only" /><span className={`inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold transition active:scale-95 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue ${value === item ? `${tone === 'blue' ? 'bg-brand' : 'bg-night'} text-white` : 'bg-paper hover:bg-soft'}`}>{item}</span>
  </label>)}</div></fieldset>
}
function Contact() {
  const [type, setType] = useState(projectTypes[0])
  const [budget, setBudget] = useState(budgetRanges[1])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const sending = useRef(false)
  const inputStyle = 'block min-h-12 w-full rounded-2xl border border-line bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted'
  const fieldLabel = 'mb-2 block font-jakarta-semibold text-xs font-semibold tracking-widest text-muted uppercase'
  const contacts = [
    ['Email', email, `mailto:${email}`, '23f322eeb4b9dc8c'],
    ['LinkedIn', '/in/hammaduxuidesigner', `https://${linkedin}`, 'adc715d2a6430591'],
    ['Behance / Dribbble', behance, `https://${behance}`, 'e01bdbeb55466c38'],
    ['Location', 'Lahore, Pakistan', '', '056713b6c9826c2b'],
  ]
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const element = event.currentTarget
    const form = new FormData(element)
    sending.current = true
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form)),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true) {
        setError(result.error || 'Please try again or email Hammad directly.')
        setStatus('error')
        return
      }
      element.reset()
      setType(projectTypes[0])
      setBudget(budgetRanges[1])
      setStatus('sent')
    } catch {
      setError('Could not confirm that your message was sent. Please try again or email Hammad directly.')
      setStatus('error')
    } finally {
      sending.current = false
    }
  }
  return <>
    <section className="relative border-b-8 border-line/55 px-4 pt-32 pb-14 text-center sm:pt-[150px] sm:pb-20">
      <Icon file="80232950a5318c87" className="absolute top-[26%] left-[9.7%] hidden sm:block motion-safe:animate-float" /><Icon file="27fce1a6d6994508" className="absolute top-[43%] right-[11%] hidden sm:block motion-safe:animate-float [animation-delay:-2s]" />
      <div className="motion-safe:animate-enter"><Label>Get in touch</Label><h1 className="font-extra text-[clamp(2.7rem,10vw,9rem)] leading-[.97] tracking-[-.035em]">LET'S WORK<br /><Blue>TOGETHER.</Blue></h1><p className={`${copy} mx-auto mt-6 max-w-[640px] sm:text-lg`}>Have a SaaS platform, CRM, website or mobile app that needs thoughtful design? Tell me about your project and let's shape something clear, useful and beautiful.</p><a href="#project-brief" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-line bg-paper px-5 text-sm font-semibold shadow-sm transition hover:-translate-y-1"><span className="size-2.5 rounded-full bg-green-500 motion-safe:animate-beacon" />Available for new projects</a></div>
    </section>
    <section id="project-brief" className={`${frame} grid scroll-mt-24 gap-6 pt-2 lg:grid-cols-[1.67fr_1fr] lg:gap-8`}>
      <form onSubmit={submit} aria-busy={status === 'sending'} className={`${card} grid gap-6 p-5 sm:p-9 xl:p-12`}>
        <div className="reveal"><Label>Project Brief</Label><h2 className="font-extra text-[clamp(1.85rem,4vw,2.6rem)] leading-tight tracking-tight">Tell me about your <Blue>project.</Blue></h2></div>
        <fieldset disabled={status === 'sending'} className="grid min-w-0 gap-6">
          <div className="grid gap-4 sm:grid-cols-2"><label><span className={fieldLabel}>Full Name</span><input className={inputStyle} name="name" autoComplete="name" placeholder="John Carter" maxLength={contactLimits.name} required /></label><label><span className={fieldLabel}>Email</span><input className={inputStyle} name="email" type="email" autoComplete="email" placeholder="john@company.com" maxLength={contactLimits.email} required /></label></div>
          <Choices label="Project Type" name="project-type" options={projectTypes} value={type} setValue={setType} tone="blue" />
          <Choices label="Budget Range" name="budget" options={budgetRanges} value={budget} setValue={setBudget} tone="black" />
          <label><span className={fieldLabel}>Message</span><textarea className={`${inputStyle} min-h-36 resize-y`} name="message" placeholder="Tell me a bit about your product, goals, timeline and anything else that would help me understand the project…" maxLength={contactLimits.message} required /></label>
          <div hidden aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-4"><p className="max-w-xs text-sm text-muted">Your project brief goes directly to my inbox.</p><button type="submit" disabled={status === 'sending'} className={`${action} cursor-pointer bg-brand text-white hover:bg-[#003ba0] disabled:cursor-wait`}>{status === 'sending' ? 'Sending…' : 'Send Message'} <Icon file="6362ea6a19cabea1" className="transition-transform group-hover/cta:translate-x-1" /></button></div>
        {status === 'sent' && <p role="status" className="rounded-xl bg-soft p-3 text-sm">Thanks! Your message was sent. I’ll reply to the email address you provided.</p>}
        {status === 'error' && <p role="alert" className="rounded-xl bg-soft p-3 text-sm">{error} <a href={`mailto:${email}`} className="font-semibold text-blue underline">Email Hammad</a></p>}
      </form>
      <aside className="grid content-start gap-4" aria-label="Contact details">
        {contacts.map(([key, value, href, icon]) => {
          const content = <><span className="grid size-12 shrink-0 place-items-center rounded-full bg-soft dark:[&_img]:brightness-150"><Icon file={icon} /></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold tracking-widest text-blue uppercase">{key}</span><span className="block break-words font-jakarta-bold text-sm sm:text-base">{value}</span>{!href && <span className="block text-sm text-muted">PKT · UTC +5 · Mon – Fri</span>}</span>{href && <Icon file="7f39f5712663c019" className="transition-transform group-hover:translate-x-1" />}</>
          const classes = `${card} reveal group flex min-h-20 items-center gap-4 px-5 py-4 sm:px-6`
          return href ? <a key={key} className={`${classes} transition-transform hover:-translate-y-0.5`} href={href}>{content}</a> : <div key={key} className={classes}>{content}</div>
        })}
        <div className="relative isolate grid min-h-[240px] grid-cols-2 items-center overflow-hidden rounded-3xl bg-brand p-4 text-white sm:min-h-[310px]"><div className="absolute -bottom-[20%] -left-[8%] aspect-square w-[74%] rounded-full bg-[#10377e]" /><Picture file={portrait} alt="Hammad" className="absolute bottom-[-10%] left-[-7%] h-[112%] max-w-none object-contain" /><div className="relative col-start-2 py-4"><Icon file="f5e39b7e606d638b" /><p className="my-3 font-extra text-[clamp(1.35rem,2.35vw,2rem)] leading-tight">Typical reply<br />within 24<br />hours.</p><span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#17191d]"><span className="size-2 rounded-full bg-green-500" />Online now</span></div></div>
      </aside>
    </section>
    <section className={section}><div className={frame}><Heading label="Quick answers">Before you <Blue>ask.</Blue></Heading><div className="grid gap-5 md:grid-cols-3">{contactFaq.map(([question, answer], index) => <article key={question} className={`${card} reveal p-6 transition-transform hover:-translate-y-1 sm:p-8`}><p className="font-extra text-5xl text-blue">{num(index)}</p><h3 className="mt-2 font-jakarta-bold text-xl">{question}</h3><p className={`${copy} mt-3`}>{answer}</p></article>)}</div></div></section>
  </>
}

export default function App() {
  const [page, setPage] = useState<Page>('Home')
  const [dark, setDark] = useState(false)
  const [caseIndex, setCaseIndex] = useState<number | null>(null)
  const main = useRef<HTMLElement>(null)
  const currentPage = useRef(page)
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#journey' || window.location.hash === '#project-brief' || window.location.hash === '#main-content') return
      const next = getPage()
      if (next === currentPage.current) return
      currentPage.current = next
      const update = () => {
        setPage(next)
        setCaseIndex(null)
        main.current?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.startViewTransition(() => { flushSync(update) })
      } else update()
    }
    const initial = getPage()
    if (initial !== currentPage.current) {
      currentPage.current = initial
      setPage(initial)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => { document.title = page === 'Home' ? 'Hammad — UX/UI Designer' : `${page} — Hammad` }, [page])
  function scrollToAnchor(event: MouseEvent<HTMLDivElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const anchor = (event.target as Element).closest('a')
    const id = anchor?.getAttribute('href')
    if (id === '#journey' || id === '#project-brief' || id === '#main-content') {
      const target = document.getElementById(id.slice(1))
      if (!target) return
      event.preventDefault()
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    } else if (id === to(page)) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }
  return <div data-theme={dark ? 'dark' : 'light'} onClick={scrollToAnchor} className="min-h-dvh bg-canvas font-jakarta-regular text-ink transition-colors duration-300">
    <a href="#main-content" className="sr-only z-50 rounded-xl bg-paper p-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4">Skip to content</a>
    <Nav page={page} dark={dark} onTheme={() => setDark(!dark)} />
    <main id="main-content" tabIndex={-1} ref={main} className="outline-none">
      <div key={page}>
        {page === 'Home' && <Home />}{page === 'Work' && <Work openCase={setCaseIndex} />}{page === 'About' && <About />}{page === 'Services' && <Services />}{page === 'Experience' && <Experience />}{page === 'Contact' && <Contact />}
      </div>
    </main>
    <Footer page={page} />
    <CaseDialog index={caseIndex} setIndex={setCaseIndex} />
  </div>
}
