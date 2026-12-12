import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { promises, projects, services, site, skills, steps } from './content'
import { FadeSlide, HoverLift, Stagger, StaggerItem } from './components/Motion'
import DustField from './components/DustField'
import HolographicShape from './components/HolographicShape'
import LiquidBlobAccent from './components/LiquidBlobAccent'
import ThemeToggle from './components/ThemeToggle'
import Tilt3D from './components/Tilt3D'
import { useTheme } from './hooks/useTheme'

const year = new Date().getFullYear()

const sections = [
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

function RichText({ text }) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, index) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={index} className="font-display not-italic text-copper">
        {part.slice(1, -1)}
      </em>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

export default function App() {
  const [active, setActive] = useState('')
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, setTheme, cycleTheme, themes, meta, isLight } = useTheme()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 })

  useEffect(() => {
    document.title = `${site.name} — Websites & CRMs`
  }, [])

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.15, 0.4, 0.7] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-paper">
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-copper"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <DustField
        density={isLight ? 10 : 16}
        mode={meta.dust}
        className={`fixed inset-0 z-0 ${isLight ? 'opacity-15' : 'opacity-25'}`}
      />

      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-copper focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to services
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/75 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
          <a href="#top" className="font-display text-base font-semibold tracking-tight md:text-lg">
            {site.name}
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                className={`relative text-sm transition-colors ${
                  active === section.id ? 'text-copper' : 'text-fog hover:text-paper'
                }`}
              >
                {section.label}
                {active === section.id ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-copper"
                  />
                ) : null}
              </a>
            ))}
            <ThemeToggle theme={theme} themes={themes} onSelect={setTheme} onCycle={cycleTheme} />
            <HoverLift
              href="#contact"
              className="rounded-full bg-copper px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ff6d3a]"
            >
              Contact me
            </HoverLift>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle theme={theme} themes={themes} onSelect={setTheme} onCycle={cycleTheme} />
            <button
              type="button"
              className="rounded-full border border-line px-3 py-1.5 text-sm"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-3 border-t border-line bg-panel px-5 py-4 md:hidden"
            aria-label="Mobile"
          >
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} onClick={() => setMenuOpen(false)}>
                {section.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="font-semibold text-copper">
              Contact me
            </a>
          </motion.nav>
        ) : null}
      </header>

      <main id="top" className="relative z-10">
        <section className="relative isolate min-h-[100svh] overflow-hidden">
          <div className="hero-glow absolute inset-0 -z-10" />

          {/* Full-height interactive liquid — not boxed in a square */}
          <div className="pointer-events-auto absolute inset-y-0 right-0 z-[1] w-full md:w-[58%]">
            <HolographicShape className="h-full w-full" theme={theme} />
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-full bg-gradient-to-r from-ink via-ink/90 to-transparent md:w-[55%]" />

          <div className="relative z-[3] mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-28 md:px-8 md:pb-20">
            <Stagger className="max-w-xl pointer-events-auto" delay={0.05}>
              <StaggerItem>
                <p className="font-display text-sm font-semibold tracking-wide text-fog md:text-base">
                  {site.name}
                </p>
              </StaggerItem>
              <StaggerItem>
                <h1 className="mt-3 font-display text-[clamp(2.4rem,6.5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance">
                  {site.headline}
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
                  <RichText text={site.intro} />
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-3 text-sm text-mint">{site.availability}</p>
              </StaggerItem>
              <StaggerItem>
                <div className="mt-8 flex flex-wrap gap-3">
                  <HoverLift
                    href="#contact"
                    className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff6d3a]"
                  >
                    Contact me
                  </HoverLift>
                  <HoverLift
                    href="#services"
                    className="rounded-full border border-line bg-panel/80 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:border-paper/25"
                  >
                    See services
                  </HoverLift>
                </div>
              </StaggerItem>
            </Stagger>

            <div className="pointer-events-auto perspective-scene mt-14 max-w-3xl border-t border-line/80 pt-8">
              <Stagger className="grid gap-5 md:grid-cols-3" delay={0.2}>
                {promises.map((item, index) => (
                  <StaggerItem key={item.title}>
                    <Tilt3D
                      className={`rounded-2xl border border-line bg-panel/85 p-5 backdrop-blur ${
                        index % 2 === 0 ? 'md:translate-y-0' : 'md:translate-y-4'
                      }`}
                    >
                      <div
                        className="mb-3 h-2 w-2 rounded-full"
                        style={{ background: index === 1 ? '#2dd4bf' : index === 2 ? '#60a5fa' : '#ff5a1f' }}
                      />
                      <h2 className="font-display text-lg font-semibold">{item.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-fog">{item.text}</p>
                    </Tilt3D>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        <section id="services" className="relative scroll-mt-24 overflow-hidden bg-panel px-5 py-20 md:px-8 md:py-24">
          <div className="section-glow absolute inset-0" aria-hidden />
          <LiquidBlobAccent className="right-0 top-6 h-56 w-56 opacity-60 md:h-72 md:w-72" />
          <div className="relative mx-auto max-w-6xl">
            <FadeSlide direction="left">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">Services</p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Marketing sites and CRMs, built for results
              </h2>
              <p className="mt-3 max-w-2xl text-base text-fog">
                Choose the outcome you need — a stronger brand page, more enquiries, or a cleaner lead pipeline.
              </p>
            </FadeSlide>

            <div className="perspective-scene mt-12 space-y-8">
              {services.map((service, index) => {
                const flip = index % 2 === 1
                return (
                  <FadeSlide
                    key={service.title}
                    direction={flip ? 'right' : 'left'}
                    delay={index * 0.08}
                    className={`flex ${flip ? 'md:justify-end' : 'md:justify-start'}`}
                  >
                    <Tilt3D
                      href="#contact"
                      className={`w-full max-w-3xl rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur md:p-8 ${
                        flip ? 'md:rotate-1' : 'md:-rotate-1'
                      }`}
                      max={8}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold text-white"
                          style={{ background: service.tone }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p
                          className="text-xs font-semibold uppercase tracking-[0.14em]"
                          style={{ color: service.tone }}
                        >
                          {service.outcome}
                        </p>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fog md:text-base">
                        {service.summary}
                      </p>
                      <span className="mt-5 inline-block text-sm font-semibold text-copper">Ask about this →</span>
                    </Tilt3D>
                  </FadeSlide>
                )
              })}
            </div>
          </div>
        </section>

        <section id="process" className="relative scroll-mt-24 overflow-hidden px-5 py-20 md:px-8 md:py-24">
          <div className="relative mx-auto max-w-6xl">
            <FadeSlide>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">Process</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                A simple path from idea to launch
              </h2>
            </FadeSlide>

            <div className="perspective-scene mt-12 space-y-6 md:space-y-0">
              <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4" delay={0.1}>
                {steps.map((step, index) => (
                  <StaggerItem key={step.title}>
                    <Tilt3D
                      className={`h-full rounded-2xl border border-line bg-panel/90 p-5 ${
                        index % 2 === 0 ? 'md:-translate-y-3 md:-rotate-1' : 'md:translate-y-5 md:rotate-1'
                      }`}
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-copper" />
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper">
                          {String(index + 1).padStart(2, '0')}
                        </p>
                      </div>
                      <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fog">{step.text}</p>
                    </Tilt3D>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <FadeSlide delay={0.15} className="mt-12">
              <HoverLift
                href="#contact"
                className="inline-flex rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff6d3a]"
              >
                Contact me about your project
              </HoverLift>
            </FadeSlide>
          </div>
        </section>

        <section id="work" className="relative scroll-mt-24 overflow-hidden bg-ink-soft px-5 py-20 md:px-8 md:py-24">
          <div className="section-glow absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <FadeSlide direction="left">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">Experience</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    Projects I’ve worked on
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm text-fog md:text-base">
                    Anonymized project types from my professional experience.
                  </p>
                </div>
                <p className="font-display text-fog/70">{String(projects.length).padStart(2, '0')}</p>
              </div>
            </FadeSlide>

            <div className="perspective-scene mt-12 space-y-6">
              {projects.map((project, index) => {
                const flip = index % 2 === 1
                return (
                  <FadeSlide
                    key={project.title}
                    direction={flip ? 'right' : 'left'}
                    delay={index * 0.05}
                    className={`flex ${flip ? 'md:justify-end' : 'md:justify-start'}`}
                  >
                    <Tilt3D
                      className={`w-full max-w-3xl rounded-2xl border border-line bg-panel/80 p-5 backdrop-blur md:p-6 ${
                        flip ? 'md:rotate-1' : 'md:-rotate-1'
                      }`}
                      max={7}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="mt-1 inline-block h-2.5 w-2.5 rotate-45"
                            style={{ background: project.tone || '#ff5a1f' }}
                          />
                          <div>
                            <h3 className="font-display text-xl font-semibold md:text-2xl">{project.title}</h3>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fog md:text-base">
                              {project.summary}
                            </p>
                            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-mint">
                              {project.tags.join(' · ')}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-sm text-fog">{project.year}</span>
                      </div>
                    </Tilt3D>
                  </FadeSlide>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="relative scroll-mt-24 overflow-hidden px-5 py-20 md:px-8 md:py-24">
          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <FadeSlide direction="left">
              <Tilt3D className="rounded-2xl border border-line bg-panel/70 p-6 backdrop-blur md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">About</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  Marketing clarity. CRM structure.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-fog">
                  {site.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Tilt3D>
            </FadeSlide>
            <FadeSlide direction="right" delay={0.1}>
              <Tilt3D className="rounded-2xl border border-line bg-panel/70 p-6 backdrop-blur md:translate-y-8 md:rotate-1">
                <h3 className="font-display text-xl font-semibold">Toolkit</h3>
                <Stagger className="mt-5 flex flex-wrap gap-2" delay={0.05}>
                  {skills.map((skill) => (
                    <StaggerItem key={skill}>
                      <span className="inline-flex rounded-full border border-line bg-ink/60 px-3 py-1.5 text-sm text-paper transition hover:border-copper/50 hover:text-copper">
                        {skill}
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </Tilt3D>
            </FadeSlide>
          </div>
        </section>

        <section id="contact" className="relative scroll-mt-24 overflow-hidden px-5 pb-20 md:px-8 md:pb-24">
          <FadeSlide>
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-panel px-6 py-12 md:px-12 md:py-16">
              <LiquidBlobAccent className="right-0 top-0 h-full w-[42%] opacity-40" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">Contact</p>
                <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight md:text-5xl">
                  {site.contactHeadline}
                </h2>
                <p className="mt-4 max-w-2xl text-base text-fog md:text-lg">
                  {site.contactText}
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="w-fit font-display text-[clamp(1.15rem,3vw,2rem)] font-semibold text-paper underline decoration-paper/30 underline-offset-8 transition hover:decoration-copper"
                  >
                    {site.email}
                  </a>
                  <a
                    href={site.phoneHref}
                    className="w-fit font-display text-[clamp(1.05rem,2.5vw,1.5rem)] font-semibold text-mint underline decoration-mint/40 underline-offset-8 transition hover:decoration-mint"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <HoverLift
                    href={site.phoneHref}
                    className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff6d3a]"
                  >
                    Call now
                  </HoverLift>
                  <motion.button
                    type="button"
                    onClick={copyEmail}
                    whileHover={reduce ? undefined : { y: -3 }}
                    className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition hover:border-paper/30 hover:bg-ink/40"
                    aria-describedby="copy-status"
                  >
                    {copied ? 'Copied' : 'Copy email'}
                  </motion.button>
                  <p id="copy-status" className="sr-only" aria-live="polite">
                    {copied ? 'Email address copied to clipboard' : ''}
                  </p>
                </div>
              </div>
            </div>
          </FadeSlide>
        </section>

        <footer className="relative border-t border-line px-5 py-8 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-fog md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {site.name}
            </p>
            <p>Personal sites · Marketing sites · CRMs</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
