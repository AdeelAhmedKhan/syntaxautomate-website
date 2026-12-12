import { Suspense, lazy, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltCard from './components/TiltCard'
import { site, whatsappLink, defaultWhatsAppMessage } from './config'

const Scene3D = lazy(() => import('./components/Scene3D'))

gsap.registerPlugin(ScrollTrigger)

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

const services = [
  {
    id: 'agents',
    icon: '◉',
    title: 'AI Agents and Copilots',
    outcome: 'Support, sales and ops questions answered by a system that knows your business.',
    body: 'We build agents with staged reply pipelines, bounded tool use and quality gates, so answers stay accurate and auditable. Voice agents included where a call beats a chat.',
    points: ['Customer support agents', 'Internal copilots for your team', 'Voice agents for calls and booking'],
    stack: ['LLMs', 'Tool calling', 'Vapi', 'Evals'],
  },
  {
    id: 'rag',
    icon: '⬡',
    title: 'RAG and Knowledge Systems',
    outcome: 'Your documents, tickets and data become answers your team can trust.',
    body: 'Search that understands meaning, not just keywords. We wire embeddings, vector storage and reranking into pipelines that cite sources and respect permissions.',
    points: ['Search across docs and tickets', 'Answers with sources attached', 'Access rules kept intact'],
    stack: ['pgvector', 'Embeddings', 'Reranking', 'Postgres'],
  },
  {
    id: 'automation',
    icon: '⟳',
    title: 'Workflow Automation',
    outcome: 'The copy, paste and chase work between your tools simply stops.',
    body: 'We map the manual process first, then automate it with clear logs and human approval where it matters. If an API changes, you hear it from monitoring, not from a customer.',
    points: ['CRM and inbox automation', 'Document and data processing', 'Alerts, reports and syncs'],
    stack: ['n8n', 'APIs', 'Webhooks', 'Queues'],
  },
  {
    id: 'software',
    icon: '▣',
    title: 'Full Stack Software',
    outcome: 'Web apps and internal tools built senior, shipped clean, easy to run.',
    body: 'Products, dashboards and customer portals with solid architecture from day one. Auth, payments, admin and deployment handled, with code your next hire can actually read.',
    points: ['SaaS products and MVPs', 'Dashboards and admin tools', 'APIs and third party integrations'],
    stack: ['React', 'TypeScript', 'NestJS', 'Laravel', 'Python'],
  },
  {
    id: 'data',
    icon: '≋',
    title: 'Data Pipelines',
    outcome: 'Data from every system lands clean, on time and ready to use.',
    body: 'Pipelines that move and shape data between your tools, warehouse and AI systems. Built with checks, so bad data gets caught before it reaches a report.',
    points: ['ETL and ELT pipelines', 'Warehouse modelling', 'Data quality checks'],
    stack: ['Airflow', 'Kafka', 'NiFi', 'Snowflake'],
  },
]

const work = [
  {
    title: 'Marie AI, a virtual support agent in production',
    tag: 'AI Agent',
    body: 'A customer support agent running as the primary virtual CSR for a media business. Replies move through a staged pipeline with tiered model generation, a bounded read only tool loop and quality gates before anything reaches a customer. Every decision leaves a trail the team can audit.',
    proof: 'Production system. Built with eval and corpus tooling so quality is measured, not guessed.',
  },
  {
    title: 'A library of published cloud templates',
    tag: 'Platform',
    body: 'Eight production ready deployment templates published on Railway, covering databases, AI tooling and full stack starters. Each one is live tested before publish, pinned where security matters and watched for upstream patches.',
    proof: 'Public proof of deployment craft. Search the templates and deploy one yourself.',
  },
  {
    title: 'PropSimple, proposals without the retyping',
    tag: 'Product',
    body: 'A proposal tool for service sellers where one entry produces the proposal, the contract and the invoice. Built to remove the copy and paste tax that eats hours on every deal.',
    proof: 'Product thinking plus build. The same discipline we bring to client work.',
  },
  {
    title: 'Client storefront moved with zero drama',
    tag: 'Delivery',
    body: 'A live trading business site moved to new hosting with its database kept external, mail records protected and redirects verified page by page. The kind of careful migration work that never makes headlines because nothing broke.',
    proof: 'Live today. DNS, SSL and mail handled as one careful operation.',
  },
]

const process = [
  {
    step: '01',
    title: 'Audit',
    body: 'We map one process worth automating and price the win in hours saved. You get a short written plan with scope, cost and timeline before any build starts.',
  },
  {
    step: '02',
    title: 'Build',
    body: 'Senior build in weekly slices you can see and test. Access stays least privilege, secrets stay in vaults, and every automation logs what it did.',
  },
  {
    step: '03',
    title: 'Handover',
    body: 'Docs, runbooks and a walkthrough for your team. You own the code, the accounts and the data. No lock in, no mystery boxes.',
  },
  {
    step: '04',
    title: 'Support',
    body: 'Monitoring, patch watches and small improvements on a monthly rhythm. When an upstream API changes, we fix it before your customers notice.',
  },
]

const models = [
  {
    name: 'Audit',
    scope: 'One process mapped, measured and priced.',
    time: 'About one week',
    points: ['Process map and savings estimate', 'Build plan with fixed quote', 'Yours to keep, whoever builds it'],
  },
  {
    name: 'Build',
    scope: 'One system designed, built and handed over.',
    time: 'Typically 3 to 6 weeks',
    points: ['Weekly demos you can test', 'Docs and team walkthrough', '30 days of fixes included'],
    featured: true,
  },
  {
    name: 'Partner',
    scope: 'Ongoing automation and product work, monthly.',
    time: 'Monthly, cancel anytime',
    points: ['Priority queue for new automations', 'Monitoring and patch watches', 'Monthly report in plain language'],
  },
]

const faqs = [
  {
    q: 'Who actually builds our project?',
    a: 'A senior AI and full stack engineer with 5 plus years of production work, including a support agent running live for a media business. You talk to the person building it. No account manager relay, no handoff to a junior team after the sale.',
  },
  {
    q: 'We are outside Pakistan. How does working together run?',
    a: 'Remote first, with overlap hours agreed up front for calls and demos. Updates land in writing, demos are recorded, and everything runs through tools you already use. Clients get senior engineering without the senior salary overhead of a local hire.',
  },
  {
    q: 'Is our data safe with an AI system?',
    a: 'Yes, by design. Access is least privilege, secrets live in vaults, agents get bounded tool access with approval gates where actions matter, and every automated decision is logged. Your data stays in your accounts and your infrastructure.',
  },
  {
    q: 'What does a first project cost?',
    a: 'It starts with the audit, which prices the build before you commit to it. Most first builds are scoped as one system with a fixed quote, so you know the number before work starts. Tell us the process you want gone and we will scope it honestly, including when the answer is do not build this yet.',
  },
  {
    q: 'Can you work with the tools we already use?',
    a: 'Almost certainly. We build on your stack where it makes sense, connect through APIs and webhooks, and replace a tool only when it is the actual bottleneck. The goal is less manual work, not a rip and replace project.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get docs, a walkthrough and 30 days of fixes with every build. After that, most clients move to the Partner model for monitoring, patches and the next automation in the queue. You can also run it yourself. The handover is built for that.',
  },
]

const stats = [
  { value: 5, suffix: '+', label: 'Years of senior engineering' },
  { value: 8, suffix: '', label: 'Published cloud templates, live tested' },
  { value: 5, suffix: '', label: 'Service lines, one senior team' },
  { value: 1, suffix: '', label: 'Business day to a first reply' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obj = { n: 0 }
    const tween = gsap.to(obj, {
      n: value,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => {
        el.textContent = `${Math.round(obj.n)}${suffix}`
      },
    })
    return () => {
      tween.kill()
    }
  }, [value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export default function App() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    type: 'AI Agent',
    budget: 'Not sure yet',
    message: '',
  })
  const [formNote, setFormNote] = useState('')
  const [stage, setStage] = useState(reducedMotion ? 2 : 0)
  const heroRef = useRef<HTMLElement>(null)
  const progressRef = useRef(reducedMotion ? 1 : 0)
  const stageRef = useRef(reducedMotion ? 2 : 0)
  const progressBarRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoWrapRef = useRef<HTMLDivElement>(null)
  const seekTargetRef = useRef(0)
  const seekIssuedAtRef = useRef(0)
  const unlockDoneRef = useRef(false)

  const applyVideoSeek = () => {
    const video = videoRef.current
    if (!video || video.readyState < 2 || !(video.duration > 0)) return
    const target = seekTargetRef.current
    if (Math.abs(video.currentTime - target) <= 0.04) return
    const now = performance.now()
    if (video.seeking && now - seekIssuedAtRef.current < 500) return
    seekIssuedAtRef.current = now
    video.currentTime = target
  }
  const cover: '3d' | 'video' =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('cover') === 'video'
      ? 'video'
      : '3d'

  // The static host does not answer Range requests, so a streaming video
  // cannot seek until fully buffered and first-load scrubbing stalls.
  // Fetch the file once and play it from a blob URL instead: fully local,
  // seeks are instant. The poster frame covers the download.
  useEffect(() => {
    if (cover !== 'video') return
    const video = videoRef.current
    if (!video) return
    let cancelled = false
    let objectUrl = ''
    const src = video.canPlayType('video/webm; codecs="vp9"') ? '/hero-video.webm' : '/hero-video.mp4'
    fetch(src)
      .then((r) => r.blob())
      .then((blob) => {
        if (cancelled) return
        objectUrl = URL.createObjectURL(blob)
        video.src = objectUrl
        video.load()
      })
      .catch(() => {
        if (cancelled) return
        video.src = src
        video.load()
      })
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [cover])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        )
      })
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        onUpdate: (self) => {
          progressRef.current = self.progress
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`
          }
          const video = videoRef.current
          if (video && video.duration > 0) {
            seekTargetRef.current = self.progress * (video.duration - 0.05)
            applyVideoSeek()
          }
          if (videoWrapRef.current) {
            videoWrapRef.current.style.transform = `scale(${1.1 - self.progress * 0.1})`
          }
          const next = self.progress < 0.34 ? 0 : self.progress < 0.67 ? 1 : 2
          if (next !== stageRef.current) {
            stageRef.current = next
            setStage(next)
          }
        },
      })
    })
    return () => ctx.revert()
  }, [reducedMotion])

  const composedMessage = useMemo(() => {
    const lines = [
      'Hi SyntaxAutomate, I want to talk about a project.',
      form.name ? `Name: ${form.name}` : '',
      form.company ? `Company: ${form.company}` : '',
      form.email ? `Email: ${form.email}` : '',
      `Project type: ${form.type}`,
      `Budget: ${form.budget}`,
      form.message ? `Details: ${form.message}` : '',
    ].filter(Boolean)
    return lines.join('\n')
  }, [form])

  function submitForm(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setFormNote('Add your name and a line about the project, then send.')
      return
    }
    setFormNote('Opening WhatsApp with your message ready to send.')
    window.open(whatsappLink(composedMessage), '_blank', 'noopener,noreferrer')
  }

  function sendByEmail() {
    if (!form.name.trim() || !form.message.trim()) {
      setFormNote('Add your name and a line about the project, then send.')
      return
    }
    const subject = encodeURIComponent(`Project enquiry: ${form.type}`)
    const body = encodeURIComponent(composedMessage)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const navLinks = [
    ['Services', '#services'],
    ['Work', '#work'],
    ['Process', '#process'],
    ['Pricing', '#pricing'],
    ['FAQ', '#faq'],
  ] as const

  return (
    <div className="page">
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="SyntaxAutomate home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30">
              <polygon points="16,3 28,25 4,25" fill="none" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="16" cy="18" r="3.2" fill="#22d3ee" />
            </svg>
          </span>
          <span>
            Syntax<strong>Automate</strong>
          </span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="btn btn-primary btn-small"
            href={whatsappLink(defaultWhatsAppMessage)}
            target="_blank"
            rel="noreferrer"
          >
            Book a discovery call
          </a>
        </nav>
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section className="hero-scroll" ref={heroRef}>
          <div className={`hero-sticky stage-${stage}`}>
            <div className="hero-canvas" aria-hidden="true">
              {cover === 'video' ? (
                <div className="hero-video-wrap" ref={videoWrapRef}>
                  <video
                    ref={videoRef}
                    className="hero-video"
                    muted
                    playsInline
                    preload="auto"
                    poster="/hero-poster.jpg"
                    onLoadedMetadata={(e) => {
                      const v = e.currentTarget
                      seekTargetRef.current = reducedMotion
                        ? v.duration * 0.85
                        : Math.max(0.01, progressRef.current * (v.duration - 0.05))
                    }}
                    onCanPlay={(e) => {
                      const v = e.currentTarget
                      if (!unlockDoneRef.current) {
                        unlockDoneRef.current = true
                        v.play()
                          .then(() => v.pause())
                          .catch(() => {})
                      }
                      applyVideoSeek()
                    }}
                    onSeeked={() => applyVideoSeek()}
                  />
                </div>
              ) : (
                <Suspense fallback={<div className="canvas-fallback" />}>
                  <Scene3D reducedMotion={reducedMotion} isMobile={isMobile} progressRef={progressRef} />
                </Suspense>
              )}
              <div className={`hero-vignette ${cover === 'video' ? 'hero-vignette-video' : ''}`} />
            </div>

            <div className={`stage-copy ${stage === 0 ? 'active' : ''}`} aria-hidden={stage !== 0}>
              <p className="eyebrow">SyntaxAutomate · AI agents, automation, software</p>
              <h1>Your team is doing work software should do.</h1>
              <p className="hero-sub">
                The same support questions all day. Data copied between tools by hand. Reports
                rebuilt every Monday. Keep scrolling and watch it get handled.
              </p>
            </div>

            <div className={`stage-copy ${stage === 1 ? 'active' : ''}`} aria-hidden={stage !== 1}>
              <p className="eyebrow">The system</p>
              <h1>
                We build the system
                <span className="gradient-text"> that takes it over.</span>
              </h1>
              <p className="hero-sub">
                An agent that knows your docs, uses your tools with clear limits, and logs every
                decision so your team can audit it.
              </p>
            </div>

            <div className={`stage-copy ${stage === 2 ? 'active' : ''}`} aria-hidden={stage !== 2}>
              <p className="eyebrow">The result</p>
              <h1>
                Answered. Synced. Reported.
                <span className="gradient-text"> Done while your team sleeps.</span>
              </h1>
              <p className="hero-sub">
                Built and shipped by a senior AI engineer. One process first, priced before we
                start, and the system is yours to keep.
              </p>
              <div className="hero-ctas">
                <a
                  className="btn btn-primary btn-large"
                  href={whatsappLink(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={stage === 2 ? 0 : -1}
                >
                  Book a discovery call
                </a>
                <a className="btn btn-ghost btn-large" href="#work" tabIndex={stage === 2 ? 0 : -1}>
                  See selected work
                </a>
              </div>
              <ul className="hero-proof">
                <li>Senior engineer led, start to finish</li>
                <li>Production AI agent live today</li>
                <li>Karachi based, working worldwide</li>
              </ul>
            </div>

            <div className="hero-progress" aria-hidden="true">
              <div className="hp-steps">
                <span className={stage === 0 ? 'active' : ''}>01 The mess</span>
                <span className={stage === 1 ? 'active' : ''}>02 The system</span>
                <span className={stage === 2 ? 'active' : ''}>03 The result</span>
              </div>
              <div className="hp-track">
                <span ref={progressBarRef} className="hp-fill" />
              </div>
            </div>

            <div className="scroll-hint" aria-hidden="true">
              <span>Scroll</span>
              <span className="scroll-line" />
            </div>

            <div className="cover-switch" aria-label="Cover style">
              <a href="?cover=3d" className={cover === '3d' ? 'active' : ''}>
                3D cover
              </a>
              <a href="?cover=video" className={cover === 'video' ? 'active' : ''}>
                Video cover
              </a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span key={dup} className="marquee-set">
                {['AI Agents', 'RAG Systems', 'Voice AI', 'Workflow Automation', 'Full Stack Software', 'Data Pipelines'].map(
                  (item) => (
                    <span key={item} className="marquee-item">
                      {item} <i>✦</i>
                    </span>
                  ),
                )}
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="problem">
          <div className="container narrow" data-reveal>
            <p className="eyebrow">The problem</p>
            <h2>Your team is doing work software should do.</h2>
            <p className="lead">
              Support tickets answered from memory. Data copied between tools by hand. Reports
              rebuilt every Monday. None of it needs a human, and all of it costs you senior time.
            </p>
          </div>
          <div className="container grid-3">
            {[
              {
                title: 'Support that never sleeps',
                body: 'Customers wait hours for answers that sit in your own docs. An agent with your knowledge and clear guardrails replies in seconds, and escalates what it should not touch.',
              },
              {
                title: 'Ops without the copy paste',
                body: 'Every manual handoff between tools is a delay and an error waiting to happen. Automations move the data, log the move and flag the exceptions for a human.',
              },
              {
                title: 'Software that fits the process',
                body: 'Off the shelf tools bend your process to fit them. We build the tool around how your team already works, then connect it to everything else.',
              },
            ].map((card) => (
              <article key={card.title} className="card" data-reveal>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="services">
          <div className="container" data-reveal>
            <p className="eyebrow">Services</p>
            <h2>Five ways we take manual work off your plate.</h2>
            <p className="lead">
              Each service is scoped as an outcome, not a pile of hours. Start with one process.
              Expand when the numbers say so.
            </p>
          </div>
          <div className="container services-grid">
            {services.map((service) => (
              <TiltCard key={service.id} className="service-card" >
                <div data-reveal>
                  <div className="service-icon" aria-hidden="true">
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p className="service-outcome">{service.outcome}</p>
                  <p>{service.body}</p>
                  <ul className="check-list">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {service.stack.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
            <TiltCard className="service-card service-cta">
              <div data-reveal>
                <h3>Not sure which one fits?</h3>
                <p>
                  Describe the process that eats your week. We will tell you what to automate
                  first, what to leave alone and what it should cost. The audit is a fixed scope,
                  and the plan is yours either way.
                </p>
                <a
                  className="btn btn-primary"
                  href={whatsappLink('Hi SyntaxAutomate, here is the process that eats our week:')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Describe your process
                </a>
              </div>
            </TiltCard>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container" data-reveal>
            <p className="eyebrow">Selected work</p>
            <h2>Proof, not promises.</h2>
            <p className="lead">
              Real systems, described plainly. No invented client logos, no borrowed metrics.
            </p>
          </div>
          <div className="container work-grid">
            {work.map((item) => (
              <article key={item.title} className="work-card" data-reveal>
                <span className="work-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className="work-proof">{item.proof}</p>
              </article>
            ))}
          </div>
          <div className="container stats" data-reveal>
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat-value">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="process">
          <div className="container" data-reveal>
            <p className="eyebrow">How we work</p>
            <h2>From first call to a system your team owns.</h2>
          </div>
          <div className="container grid-4">
            {process.map((item) => (
              <article key={item.step} className="process-card" data-reveal>
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="container" data-reveal>
            <p className="eyebrow">Engagement models</p>
            <h2>Clear scope before clear pricing.</h2>
            <p className="lead">
              Every build starts with the audit, so the quote is fixed before work begins. No
              surprise invoices, no open ended retainers you cannot exit.
            </p>
          </div>
          <div className="container grid-3">
            {models.map((model) => (
              <article
                key={model.name}
                className={`price-card ${model.featured ? 'price-featured' : ''}`}
                data-reveal
              >
                {model.featured && <span className="price-badge">Most first projects</span>}
                <h3>{model.name}</h3>
                <p className="price-scope">{model.scope}</p>
                <p className="price-time">{model.time}</p>
                <ul className="check-list">
                  {model.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a
                  className={`btn ${model.featured ? 'btn-primary' : 'btn-ghost'}`}
                  href={whatsappLink(`Hi SyntaxAutomate, I am interested in the ${model.name} model. Here is our situation:`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Start with {model.name}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="faq">
          <div className="container narrow" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2>What clients ask before the first call.</h2>
          </div>
          <div className="container narrow faq-list">
            {faqs.map((faq, i) => (
              <div key={faq.q} className={`faq-item ${openFaq === i ? 'open' : ''}`} data-reveal>
                <button
                  className="faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {faq.q}
                  <span aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="faq-a">{faq.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container contact-grid">
            <div data-reveal>
              <p className="eyebrow">Start here</p>
              <h2>Tell us the process you want gone.</h2>
              <p className="lead">
                One short message is enough. We reply within one business day with honest next
                steps, including when the right answer is a smaller build than you expected.
              </p>
              <div className="contact-links">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href={whatsappLink(defaultWhatsAppMessage)} target="_blank" rel="noreferrer">
                  WhatsApp {site.phoneDisplay}
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
              <p className="contact-location">{site.location}</p>
            </div>

            <form className="contact-form" onSubmit={submitForm} data-reveal>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Smith"
                    autoComplete="name"
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    autoComplete="email"
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Company
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company name"
                    autoComplete="organization"
                  />
                </label>
                <label>
                  Project type
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    <option>AI Agent</option>
                    <option>RAG and Knowledge System</option>
                    <option>Workflow Automation</option>
                    <option>Full Stack Software</option>
                    <option>Data Pipelines</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              <label>
                Budget range
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  <option>Not sure yet</option>
                  <option>Under $2,000</option>
                  <option>$2,000 to $5,000</option>
                  <option>$5,000 to $15,000</option>
                  <option>Over $15,000</option>
                </select>
              </label>
              <label>
                What should we automate or build?
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Our support team answers the same 40 questions all day. We want an agent that handles those and escalates the rest."
                  rows={5}
                />
              </label>
              {formNote && <p className="form-note">{formNote}</p>}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-large">
                  Send on WhatsApp
                </button>
                <button type="button" className="btn btn-ghost btn-large" onClick={sendByEmail}>
                  Send by email
                </button>
              </div>
              <p className="form-small">
                No spam, no newsletter trap. Your message goes to a human who builds software.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="26" height="26">
                  <polygon points="16,3 28,25 4,25" fill="none" stroke="#38bdf8" strokeWidth="2" />
                  <circle cx="16" cy="18" r="3.2" fill="#22d3ee" />
                </svg>
              </span>
              <span>
                Syntax<strong>Automate</strong>
              </span>
            </a>
            <p>AI agents, automation and software that ships. {site.location}</p>
          </div>
          <nav aria-label="Footer">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={whatsappLink(defaultWhatsAppMessage)} target="_blank" rel="noreferrer">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} SyntaxAutomate. All rights reserved.</span>
          <span>Built with React, Three.js and a senior engineer who answers his own messages.</span>
        </div>
      </footer>

      <a
        className="floating-cta"
        href={whatsappLink(defaultWhatsAppMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .6-.2 1.1Z" />
        </svg>
      </a>
    </div>
  )
}
