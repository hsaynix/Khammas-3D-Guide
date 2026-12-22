
import { useEffect, useId, useRef, useState } from 'react'

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion'

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import KhammasPet from './KhammasPet'

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  Compass,
  GraduationCap,
  Heart,
  HelpCircle,
  Mail,
  Menu,
  MessageCircle,
  MousePointer2,
  PanelTop,
  ShoppingBag,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react'

// ============================================================
// ASSETS
// ============================================================

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

// ============================================================
// NAVIGATION
// ============================================================

const navLinks = [
  ['Features', '#features'],
  ['How it works', '#how-it-works'],
  ['Use cases', '#use-cases'],
  ['About', '#about'],
]

// ============================================================
// CAPABILITIES
// ============================================================

const capabilities = [
  {
    icon: MousePointer2,
    number: '01',
    tag: 'INTERACTION',
    title: 'Follows your mouse',
    description:
      'Khammas can follow your cursor and react to movement, bringing a little personality to your website.',
    status: 'Core experience',
    statusType: 'available',
  },
  {
    icon: Sparkles,
    number: '02',
    tag: 'ENGAGEMENT',
    title: 'Interactive character',
    description:
      'Visitors can interact with Khammas and enjoy a more engaging experience than a traditional static widget.',
    status: 'Core experience',
    statusType: 'available',
  },
  {
    icon: Compass,
    number: '03',
    tag: 'WEBSITE GUIDANCE',
    title: 'Guides your visitors',
    description:
      'Help people discover important pages, understand website sections, and find where they need to go.',
    status: 'In development',
    statusType: 'planned',
  },
  {
    icon: BrainCircuit,
    number: '04',
    tag: 'WEBSITE KNOWLEDGE',
    title: 'Understands your website',
    description:
      'Khammas is being designed to understand your website content and provide relevant help.',
    status: 'AI coming soon',
    statusType: 'soon',
  },
  {
    icon: MessageCircle,
    number: '05',
    tag: 'AI ASSISTANT',
    title: 'Answers questions',
    description:
      'Visitors will be able to ask questions about your website through an AI integration.',
    status: 'AI coming soon',
    statusType: 'soon',
  },
  {
    icon: WandSparkles,
    number: '06',
    tag: 'PERSONALITY',
    title: 'Expresses personality',
    description:
      'Expressions, reactions, gestures, and customizable behavior help Khammas feel like part of your website.',
    status: 'Expandable',
    statusType: 'planned',
  },
]

// ============================================================
// HOW IT WORKS
// ============================================================

const steps = [
  {
    number: '01',
    icon: PanelTop,
    title: 'Add Khammas',
    description:
      'Bring the Khammas companion to your website and introduce visitors to a more interactive experience.',
  },
  {
    number: '02',
    icon: MousePointer2,
    title: 'Let visitors interact',
    description:
      'Visitors can discover the character, interact with it, and explore the experience.',
  },
  {
    number: '03',
    icon: BrainCircuit,
    title: 'Make your website understandable',
    description:
      'The planned AI integration will use your website information to help visitors find relevant answers.',
  },
]

// ============================================================
// USE CASES
// ============================================================

const useCases = [
  {
    icon: PanelTop,
    title: 'Business websites',
    description:
      'Introduce your services, explain what your business offers, and guide visitors to important pages.',
  },
  {
    icon: ShoppingBag,
    title: 'Online stores',
    description:
      'Help shoppers discover products, understand categories, and find useful product information.',
  },
  {
    icon: GraduationCap,
    title: 'Education platforms',
    description:
      'Welcome learners, explain learning resources, and help students explore courses and lessons.',
  },
  {
    icon: HelpCircle,
    title: 'Help and support',
    description:
      'Give visitors a friendly starting point for finding information and getting support.',
  },
]

// ============================================================
// WEBSITE KNOWLEDGE
// ============================================================

const knowledgeItems = [
  ['About', 'Who you are and what your website does'],
  ['Services', 'Your services and what you offer'],
  ['Products', 'Products, categories, and details'],
  ['Help', 'Useful answers and support information'],
]

const websiteBenefits = [
  'Explain what a page or section is about',
  'Help visitors discover services and products',
  'Point people towards relevant pages',
  'Answer website-related questions with AI',
]

const highlights = [
  [MousePointer2, 'Interactive experience'],
  [Compass, 'Website guidance in development'],
  [BrainCircuit, 'AI assistance coming soon'],
]

// ============================================================
// FAQ
// ============================================================

const faqs = [
  {
    question: 'What is Khammas?',
    answer:
      'Khammas is an interactive digital companion designed to make websites more engaging and easier to explore. It combines an interactive character with planned website guidance and AI assistance.',
  },
  {
    question: 'Can Khammas follow the mouse?',
    answer:
      'Yes. Following the cursor and reacting to movement are part of the existing Khammas experience.',
  },
  {
    question: 'Can visitors interact with Khammas?',
    answer:
      'Yes. Interactive character behavior is part of the current experience.',
  },
  {
    question: 'Can Khammas talk right now?',
    answer:
      'Not yet. Voice and AI-powered conversations are not available at the moment. The AI/API integration is coming soon.',
  },
  {
    question: 'Will Khammas understand my website?',
    answer:
      'That is one of the main goals. Khammas is being developed to use website content and information to help visitors understand pages, discover services, and find answers.',
  },
  {
    question: 'Will Khammas guide my visitors?',
    answer:
      'Website guidance is in development. The goal is to help visitors discover important sections, navigate pages, and understand what your website offers.',
  },
  {
    question: 'Will Khammas be free?',
    answer:
      'The project aims to make Khammas available without subscription or per-visitor fees. Availability and any third-party service limitations will be explained when the AI integration launches.',
  },
]

// ============================================================
// ANIMATIONS
// ============================================================

gsap.registerPlugin(ScrollTrigger)

const statusStyles = {
  available: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  planned: 'border-amber-200 bg-amber-50 text-amber-700',
  soon: 'border-coral/20 bg-coral/10 text-coral-dark',
}

const reveal = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
}

const cardHover = {
  y: -5,
  transition: {
    duration: 0.2,
    ease: 'easeOut',
  },
}

// ============================================================
// TYPEWRITER
// ============================================================

function TypewriterText({ text, reduceMotion }) {
  return (
    <span className="typewriter-text" aria-hidden="true">
      <span
        className={
          reduceMotion
            ? 'typewriter-content typewriter-static'
            : 'typewriter-content'
        }
        style={{
          '--typewriter-duration': `${text.length * 0.065}s`,
          '--typewriter-characters': text.length,
        }}
      >
        {text}
      </span>
    </span>
  )
}

// ============================================================
// REUSABLE COMPONENTS
// ============================================================

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  centered = false,
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`max-w-2xl ${
        centered ? 'mx-auto text-center' : ''
      }`}
    >
      <p className="mb-4 text-xs font-bold tracking-[0.2em] text-coral-dark">
        {eyebrow}
      </p>

      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
        {title}{' '}
        {accent && <span className="text-coral">{accent}</span>}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}

function StatusLabel({ status, type }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[type] || statusStyles.planned
      }`}
    >
      <span
        className="mr-2 h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

function IconBox({ children, large = false }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl bg-coral/10 text-coral-dark ${
        large ? 'h-14 w-14' : 'h-12 w-12'
      }`}
    >
      {children}
    </span>
  )
}

// ============================================================
// APPLICATION
// ============================================================

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const reduceMotion = useReducedMotion()

  const menuButtonRef = useRef(null)
  const mainRef = useRef(null)

  const faqId = useId()

  // ----------------------------------------------------------
  // LENIS SMOOTH SCROLL
  // ----------------------------------------------------------

  useEffect(() => {
    if (reduceMotion) return undefined

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      anchors: true,
    })

    return () => {
      lenis.destroy()
    }
  }, [reduceMotion])

  // ----------------------------------------------------------
  // GSAP SCROLL REVEALS
  // ----------------------------------------------------------

  useEffect(() => {
    if (reduceMotion || !mainRef.current) return undefined

    const context = gsap.context(() => {
      const elements = gsap.utils.toArray('.gsap-reveal')

      elements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 22,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, mainRef.current)

    return () => {
      context.revert()
    }
  }, [reduceMotion])

  // ----------------------------------------------------------
  // MOBILE MENU KEYBOARD SUPPORT
  // ----------------------------------------------------------

  useEffect(() => {
    if (!mobileMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return

      setMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => {
    setMobileMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-navy">
        {/* SKIP NAVIGATION */}

        <a
          href="#main-content"
          className="sr-only z-[100] rounded-lg bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        {/* HEADER */}

        <header className="relative z-30 bg-cream-soft">
          <div className="mx-auto flex min-h-[84px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
            <a
              href="#home"
              className="font-display text-3xl font-extrabold tracking-[-0.07em] text-navy transition-colors hover:text-coral-dark"
              aria-label="Khammas home"
            >
              khammas<span className="text-coral">.</span>
            </a>

            <nav
              className="hidden items-center gap-8 lg:flex"
              aria-label="Main navigation"
            >
              {navLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm font-semibold text-navy/70 transition-colors hover:text-coral-dark"
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              href="#about"
              className="hidden items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold !text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-card lg:inline-flex"
            >
              Meet Our Founder
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 bg-white/70 text-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 lg:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((value) => !value)}
            >
              {mobileMenuOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Menu size={21} aria-hidden="true" />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.nav
                id="mobile-navigation"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="overflow-hidden border-t border-navy/5 bg-cream-soft lg:hidden"
                aria-label="Mobile navigation"
              >
                <div className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
                  {[...navLinks, ['Meet the founder', '#about']].map(
                    ([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        onClick={closeMenu}
                        className="border-b border-navy/5 py-4 text-sm font-semibold text-navy/80 transition-colors last:border-0 hover:text-coral-dark"
                      >
                        {label}
                      </a>
                    ),
                  )}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* MAIN */}

        <main id="main-content" ref={mainRef} tabIndex={-1}>
          {/* HERO */}

          <section
            id="home"
            className="relative isolate scroll-mt-24 overflow-hidden bg-cream-soft"
          >
            <div
              className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-coral/10 blur-3xl"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute -bottom-48 -left-40 h-[28rem] w-[28rem] rounded-full bg-peach/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:pb-28 lg:pt-12">
              {/* HERO IMAGE */}

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : 0.1,
                }}
                className="relative order-2 mx-auto flex w-full max-w-[520px] items-center justify-center lg:order-1 lg:max-w-none"
              >
                <div
                  className="pointer-events-none absolute inset-8 rounded-full bg-coral/10 blur-3xl"
                  aria-hidden="true"
                />

                <img
                  src={asset('images/khammas-final.webp')}
                  alt="Khammas, your interactive digital companion"
                  width={700}
                  height={700}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="relative z-10 h-auto w-full max-w-[520px] select-none object-contain"
                />
              </motion.div>

              {/* HERO CONTENT */}

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.65 }}
                className="relative z-10 order-1 max-w-3xl lg:order-2"
              >
                <h1
                  className="font-display text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-navy sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
                  aria-label="Meet Khammas. Your website, with a companion."
                >
                  <span className="block">Meet Khammas.</span>

                  <span className="mt-3 block min-h-[1.15em] text-coral">
                    <TypewriterText
                      text="Your website, with a companion."
                      reduceMotion={reduceMotion}
                    />
                  </span>
                </h1>

                <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">
                  Make your website more interactive with a friendly digital
                  character. Khammas is designed to engage visitors, guide
                  them through your website, and help them find the
                  information they need.
                </p>

                <div className="mt-8 flex max-w-2xl items-start gap-4 rounded-2xl border border-coral/20 bg-white/75 p-5 shadow-soft sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral-dark">
                    <BrainCircuit size={22} aria-hidden="true" />
                  </span>

                  <div>
                    <h2 className="font-display text-base font-bold text-navy sm:text-lg">
                      AI assistance is coming soon
                    </h2>

                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      Khammas does not talk or answer AI questions yet.
                      Website understanding and AI-powered assistance are
                      planned for the upcoming API integration.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#features"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-coral px-7 py-4 text-sm font-bold !text-white shadow-coral transition-all hover:-translate-y-0.5 hover:bg-coral-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
                  >
                    Explore capabilities
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>

                  <a
                    href="#about"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-navy/15 bg-white/70 px-7 py-4 text-sm font-bold text-navy transition-all hover:border-coral/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
                  >
                    Meet the founder
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {[
                    'Interactive character',
                    'Website guidance in development',
                    'AI coming soon',
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs font-medium text-navy/65"
                    >
                      <Check
                        size={15}
                        className="shrink-0 text-coral-dark"
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* HIGHLIGHTS */}

          <section
            className="border-y border-border bg-white"
            aria-label="Project highlights"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
              {highlights.map(([Icon, label]) => (
                <div
                  key={label}
                  className="flex items-center justify-center gap-3 text-center text-sm font-semibold text-navy/75 sm:justify-start"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral-dark">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURES */}

          <section
            id="features"
            className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
          >
            <SectionHeading
              eyebrow="WHAT KHAMMAS CAN DO"
              title="More than a character."
              accent="A helpful companion."
              description="Khammas brings personality and practical assistance to websites. Explore the existing features and upcoming capabilities."
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(
                ({
                  icon: Icon,
                  number,
                  title,
                  description,
                  tag,
                  status,
                  statusType,
                }) => (
                  <motion.article
                    key={number}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft transition-shadow hover:shadow-card sm:p-7"
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    whileHover={reduceMotion ? undefined : cardHover}
                    viewport={{ once: true, amount: 0.15 }}
                  >
                    <div className="flex items-center justify-between">
                      <IconBox>
                        <Icon size={22} aria-hidden="true" />
                      </IconBox>

                      <span className="font-display text-sm font-bold tracking-widest text-navy/25">
                        {number}
                      </span>
                    </div>

                    <p className="mt-7 text-[10px] font-bold tracking-[0.18em] text-coral-dark">
                      {tag}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-navy">
                      {title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                      {description}
                    </p>

                    <div className="mt-6 border-t border-border pt-5">
                      <StatusLabel status={status} type={statusType} />
                    </div>
                  </motion.article>
                ),
              )}
            </div>
          </section>

          {/* WEBSITE KNOWLEDGE */}

          <section className="overflow-hidden bg-cream-soft py-24 lg:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
              <div className="gsap-reveal">
                <p className="mb-4 text-xs font-bold tracking-[0.2em] text-coral-dark">
                  KNOW YOUR WEBSITE
                </p>

                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                  Help visitors understand what your website offers.
                </h2>

                <p className="mt-6 text-base leading-8 text-muted">
                  The goal is to make Khammas familiar with your website's
                  pages and content. Instead of leaving visitors to search
                  alone, Khammas will help them discover relevant information
                  and understand where to go.
                </p>

                <ul className="mt-8 list-none space-y-4 p-0">
                  {websiteBenefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium leading-6 text-navy/80"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral/10 text-coral-dark">
                        <Check size={15} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-coral/20 bg-white/70 px-4 py-2 text-xs font-semibold text-coral-dark">
                  <BrainCircuit size={15} aria-hidden="true" />
                  AI integration coming soon
                </p>
              </div>

              <div className="gsap-reveal rounded-[2rem] border border-white bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-4 border-b border-border pb-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/10 text-coral-dark">
                    <BrainCircuit size={23} aria-hidden="true" />
                  </span>

                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      Website knowledge
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Planned Khammas capability
                    </p>
                  </div>
                </div>

                <div className="space-y-6 py-7">
                  {knowledgeItems.map(([title, description]) => (
                    <div key={title} className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                        <Check size={17} aria-hidden="true" />
                      </span>

                      <div>
                        <h4 className="font-semibold text-navy">
                          {title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="rounded-xl bg-cream-soft px-4 py-3 text-xs leading-6 text-muted">
                  This is a concept of the planned website knowledge feature.
                  AI answers are not active yet.
                </p>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}

          <section
            id="how-it-works"
            className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
          >
            <SectionHeading
              centered
              eyebrow="SIMPLE BY DESIGN"
              title="A better website"
              accent="experience."
              description="Khammas aims to make the journey from discovering a website to finding useful information feel more natural."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {steps.map(({ number, icon: Icon, title, description }) => (
                <motion.article
                  key={number}
                  className="rounded-3xl border border-border bg-white p-7 shadow-soft transition-shadow hover:shadow-card sm:p-8"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={reduceMotion ? undefined : cardHover}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center justify-between">
                    <IconBox large>
                      <Icon size={24} aria-hidden="true" />
                    </IconBox>

                    <span className="font-display text-3xl font-bold text-navy/15">
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-xl font-bold text-navy">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>
          </section>

          {/* USE CASES */}

          <section
            id="use-cases"
            className="scroll-mt-24 bg-cream-soft py-24 lg:py-32"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <SectionHeading
                eyebrow="MADE FOR DIFFERENT WEBSITES"
                title="One companion."
                accent="Many possibilities."
                description="A friendly website companion can help different types of websites create a more welcoming experience."
              />

              <div className="mt-14 grid gap-5 sm:grid-cols-2">
                {useCases.map(({ icon: Icon, title, description }) => (
                  <motion.article
                    key={title}
                    className="flex gap-5 rounded-3xl border border-white bg-white p-6 shadow-soft transition-shadow hover:shadow-card sm:p-8"
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    whileHover={reduceMotion ? undefined : cardHover}
                    viewport={{ once: true }}
                  >
                    <IconBox>
                      <Icon size={22} aria-hidden="true" />
                    </IconBox>

                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {description}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ABOUT */}

          <section
            id="about"
            className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-32"
          >
            <div className="flex items-center justify-center">
              <img
                src={asset('images/khammas-final.webp')}
                alt="Khammas digital companion"
                width={500}
                height={500}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-auto w-full max-w-[420px] object-contain"
              />
            </div>

            <div className="gsap-reveal">
              <p className="mb-4 text-xs font-bold tracking-[0.2em] text-coral-dark">
                THE STORY BEHIND KHAMMAS
              </p>

              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Making the web feel more human.
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Khammas was founded by Hsayni Abdelaziz with a simple idea:
                websites should feel more welcoming, interactive, and helpful.
                A website should not only display information. It should help
                people understand it.
              </p>

              <p className="mt-4 text-base leading-8 text-muted">
                The vision is to build a friendly digital companion that can
                understand website content, guide visitors, and make useful
                information easier to find.
              </p>

              <div className="mt-9 rounded-3xl border border-border bg-cream-soft p-6 sm:p-7">
                <p className="text-[10px] font-bold tracking-[0.2em] text-coral-dark">
                  FOUNDER
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold text-navy">
                  Hsayni Abdelaziz
                </h3>

                <p className="mt-1 text-sm text-muted">
                  Founder and creator of Khammas.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://hsaynix.github.io/portfolio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-coral hover:text-coral-dark"
                  >
                    Portfolio
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/hsayni-abdelaziz-533448232/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-coral hover:text-coral-dark"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  <a
                    href="mailto:hsayniabdelaziz@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-coral hover:text-coral-dark"
                  >
                    <Mail size={14} aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* PRICING VISION */}

          <section className="bg-navy px-5 py-20 text-white sm:px-8 lg:py-24">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-peach">
                <Heart size={25} aria-hidden="true" />
              </span>

              <h2 className="mt-7 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                A helpful companion should be accessible.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                Khammas is being built with the goal of offering its core
                experience without subscription fees or per-visitor charges.
                The upcoming AI integration and any third-party service
                limitations will be communicated clearly.
              </p>
            </div>
          </section>

          {/* FAQ */}

          <section className="bg-white py-24 lg:py-32">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
              <SectionHeading
                eyebrow="GOOD TO KNOW"
                title="Questions about"
                accent="Khammas?"
                description="Learn more about the project, its current status, and what is coming next."
              />

              <div className="divide-y divide-border border-y border-border">
                {faqs.map(({ question, answer }, index) => {
                  const isOpen = openFaq === index
                  const answerId = `${faqId}-answer-${index}`

                  return (
                    <article key={question} className="py-1">
                      <h3>
                        <button
                          type="button"
                          className="flex w-full items-center justify-between gap-5 py-5 text-left font-display text-base font-bold text-navy transition-colors hover:text-coral-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 sm:text-lg"
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() => setOpenFaq(isOpen ? -1 : index)}
                        >
                          <span>{question}</span>

                          <ChevronDown
                            size={19}
                            aria-hidden="true"
                            className={`shrink-0 text-coral-dark transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </h3>

                      <div
                        id={answerId}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                      >
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={
                                reduceMotion
                                  ? false
                                  : { height: 0, opacity: 0 }
                              }
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: reduceMotion ? 0 : 0.2,
                              }}
                              className="overflow-hidden"
                            >
                              <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-muted">
                                {answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>

          {/* FINAL CTA */}

          <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10 lg:pb-32">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-7 py-16 text-center text-white sm:px-12 sm:py-20 lg:px-20">
              <div
                className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-coral/20 blur-3xl"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-peach/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto max-w-3xl">
                <p className="text-xs font-bold tracking-[0.2em] text-peach">
                  THE FUTURE OF YOUR WEBSITE
                </p>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Give your website a companion.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                  Khammas is on a mission to make the web more interactive,
                  understandable, and helpful. AI-powered assistance is coming
                  soon.
                </p>

                <a
                  href="mailto:hsayniabdelaziz@gmail.com?subject=About%20Khammas"
                  className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-coral px-7 py-4 text-sm font-bold !text-white shadow-coral transition-all hover:-translate-y-0.5 hover:bg-coral-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  Contact the founder
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}

        <footer className="bg-cream-soft">
          <div className="mx-auto max-w-7xl px-5 pb-7 pt-16 sm:px-8 lg:px-10">
            <div className="grid gap-12 border-b border-navy/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.2fr] lg:gap-10">
              <div>
                <a
                  href="#home"
                  className="font-display text-3xl font-extrabold tracking-[-0.07em] text-navy transition-colors hover:text-coral-dark"
                  aria-label="Khammas home"
                >
                  khammas<span className="text-coral">.</span>
                </a>

                <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
                  A friendly digital companion designed to make websites more
                  interactive, understandable, and helpful.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-navy">
                  Explore
                </h3>

                <div className="mt-5 flex flex-col gap-3">
                  {navLinks.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className="w-fit text-sm text-muted transition-colors hover:text-coral-dark"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-navy">
                  Project
                </h3>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    className="w-fit text-sm text-muted transition-colors hover:text-coral-dark"
                    href="#features"
                  >
                    Capabilities
                  </a>

                  <a
                    className="w-fit text-sm text-muted transition-colors hover:text-coral-dark"
                    href="#use-cases"
                  >
                    Use cases
                  </a>

                  <a
                    className="w-fit text-sm text-muted transition-colors hover:text-coral-dark"
                    href="#about"
                  >
                    Founder
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-navy">
                  Get in touch
                </h3>

                <a
                  href="mailto:hsayniabdelaziz@gmail.com"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-coral-dark"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span className="break-all">
                    hsayniabdelaziz@gmail.com
                  </span>
                </a>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href="https://hsaynix.github.io/portfolio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-coral-dark"
                  >
                    Personal portfolio
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/hsayni-abdelaziz-533448232/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-coral-dark"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>
                © {new Date().getFullYear()} Khammas. All rights reserved.
              </span>

              <span className="inline-flex items-center gap-2">
                Founded by Hsayni Abdelaziz
                <Heart
                  size={12}
                  className="text-coral"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </footer>

        {/* FLOATING KHAMMAS CHARACTER */}

        <KhammasPet />
      </div>
    </MotionConfig>
  )
}

export default App
