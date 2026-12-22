import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Menu,
  MousePointer2,
  Move,
  Play,
  Sparkles,
  WandSparkles,
  X,
  MessageCircle,
  Footprints,
  Smile,
  SlidersHorizontal,
} from 'lucide-react'
import KhammasPet from './KhammasPet'

const navLinks = [
  ['Features', '#features'],
  ['How it works', '#how-it-works'],
  ['About', '#about'],
]

const features = [
  {
    icon: MousePointer2,
    number: '01',
    title: 'Follows your mouse',
    description: 'Khammas notices where you move and playfully follows your cursor around the screen.',
  },
  {
    icon: Footprints,
    number: '02',
    title: 'Wanders around',
    description: 'Let your companion explore the browser window and move around on his own.',
  },
  {
    icon: WandSparkles,
    number: '03',
    title: 'Expressive animations',
    description: 'Make Khammas jump, wave, think, look sad, or give you a thumbs-up.',
  },
  {
    icon: Move,
    number: '04',
    title: 'Drag him anywhere',
    description: 'Pick Khammas up and place him wherever you want on your screen.',
  },
  {
    icon: MessageCircle,
    number: '05',
    title: 'A friendly little chat',
    description: 'Click the character to open a friendly demo chat and send him a message.',
  },
  {
    icon: SlidersHorizontal,
    number: '06',
    title: 'Make him your own',
    description: 'Choose how he behaves and change his size from the companion menu.',
  },
]

const steps = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Meet Khammas',
    description: 'Find your little companion floating on the page.',
  },
  {
    number: '02',
    icon: MousePointer2,
    title: 'Say hello',
    description: 'Click to open the chat, or drag him to a new spot.',
  },
  {
    number: '03',
    icon: Smile,
    title: 'Make it yours',
    description: 'Open his menu to explore animations and movement.',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const menuButtonRef = useRef(null)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-white text-[#211b32]">
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-violet-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-violet-100/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="group inline-flex items-center gap-3" aria-label="Khammas home">
            <span className="grid size-10 place-items-center rounded-2xl bg-violet-600 text-xl font-black text-white shadow-lg shadow-violet-600/20 transition-transform group-hover:-rotate-6">
              K
            </span>
            <span className="text-xl font-extrabold tracking-tight">Khammas<span className="text-violet-600">.</span></span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-violet-700">{label}</a>
            ))}
          </nav>

          <a href="#try-khammas" className="hidden items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700 sm:inline-flex">
            Meet Khammas <ArrowUpRight size={16} />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-controls="mobile-navigation"
            className="grid size-11 place-items-center rounded-xl border border-violet-100 text-slate-700 md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(open => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-violet-100 bg-white px-5 md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 py-3">
                {[...navLinks, ['Meet Khammas', '#try-khammas']].map(([label, href]) => (
                  <a key={href} href={href} onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-violet-50 hover:text-violet-700">
                    {label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="home" tabIndex={-1}>
        <section className="relative isolate overflow-hidden">
          <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[620px] rounded-full bg-violet-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -left-48 bottom-0 -z-10 size-[420px] rounded-full bg-fuchsia-50 blur-3xl" />

          <div className="mx-auto grid min-h-[560px] w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 sm:min-h-[690px] md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-8 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-20">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
              className="relative order-2 mx-auto flex md:order-1 min-h-[300px] w-full min-w-0 items-center justify-center sm:min-h-[490px] sm:max-w-[570px]"
            >
              <div className="absolute size-[min(82vw,490px)] rounded-full border border-violet-200/70" />
              <div className="absolute size-[min(70vw,420px)] rounded-full border border-dashed border-violet-200" />
              <div className="absolute size-[min(62vw,370px)] rounded-full bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 blur-2xl" />
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -12, 0], rotate: [0, 1.2, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-[340px] w-full items-end justify-center overflow-hidden rounded-[1.5rem] border border-white/90 bg-gradient-to-b from-white/75 to-violet-100/70 p-2 shadow-[0_35px_90px_-35px_rgba(91,54,157,.35)] sm:h-[470px] sm:rounded-[2.5rem] sm:p-5 lg:h-[530px]"
              >
                <img
                  src="/images/khammas-final.webp"
                  alt="Khammas, a cheerful Moroccan digital companion wearing a traditional red fez and teal outfit"
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_20px_rgba(54,35,81,.16)]"
                  fetchPriority="high"
                />
                <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/90 px-3 py-2 text-[11px] font-extrabold tracking-wide text-violet-700 shadow-lg shadow-violet-950/5 backdrop-blur sm:left-5 sm:top-5 sm:gap-2 sm:px-3 sm:py-2 sm:text-[10px]">
                  <span className="size-2 rounded-full bg-emerald-400" /> READY TO SAY HELLO
                </div>
              </motion.div>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [-3, -1, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-1 top-12 z-20 hidden rounded-2xl border border-violet-100 bg-white px-4 py-3 text-xs font-bold text-slate-600 shadow-xl shadow-violet-950/10 sm:block sm:top-20 sm:-left-5"
              >
                <span className="mr-2 text-violet-600">✦</span> Always by your side
              </motion.div>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, 8, 0], rotate: [2, 0, 2] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-1 right-0 z-20 hidden items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-3 text-xs font-bold text-slate-600 shadow-xl shadow-violet-950/10 sm:flex sm:-right-4"
              >
                <span className="size-2 rounded-full bg-emerald-400" /> Ready to interact
              </motion.div>
            </motion.div>

            <motion.div variants={reveal} initial="hidden" animate="visible" className="relative z-10 order-1 min-w-0 max-w-2xl md:order-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-white/80 px-3 py-2 text-[11px] font-extrabold tracking-wide text-violet-700 shadow-sm sm:gap-2 sm:px-4 sm:tracking-[.18em]">
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" /> YOUR LITTLE DIGITAL COMPANION
              </span>
              <h1 className="mt-4 text-[clamp(2.5rem,6vw,5.25rem)] font-black leading-[.99] tracking-[-.065em] text-slate-950 sm:mt-7">
                A little more
                <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">personality</span>
                for your screen.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:mt-7 sm:text-lg sm:leading-8">
                Meet Khammas — a playful digital companion who follows your cursor,
                reacts to your actions, and brings a little joy to your browser.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:mt-9 sm:flex-row sm:gap-3">
                <a href="#try-khammas" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-extrabold text-white shadow-xl shadow-violet-600/25 transition hover:-translate-y-1 hover:bg-violet-700 sm:min-h-14 sm:gap-3 sm:rounded-2xl sm:px-7 sm:text-sm">
                  Meet your companion <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#features" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 text-sm font-bold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 sm:min-h-14 sm:gap-3 sm:rounded-2xl sm:px-7 sm:text-sm">
                  <Play size={15} className="fill-current" /> Explore features
                </a>
              </div>
              <div className="mt-4 flex items-start gap-2 text-sm font-medium text-slate-600 sm:mt-8 sm:items-center sm:gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check size={14} /></span>
                No complicated setup. Just a little fun.
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-violet-100/80 bg-[#fcfaff]">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 text-center sm:grid-cols-3 sm:px-8">
            {[
              [Sparkles, 'Playful interactions'],
              [Heart, 'A friendly companion'],
              [Move, 'Your screen, your way'],
            ].map(([Icon, label]) => (
              <div key={label} className="flex items-center justify-center gap-3 text-sm font-bold text-slate-500">
                <Icon size={18} className="text-violet-600" /> {label}
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-extrabold tracking-[.2em] text-violet-700">MADE TO MAKE YOU SMILE</span>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-.055em] text-slate-950 sm:text-5xl">
              Small companion.<br /><span className="text-violet-600">Big personality.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-500">
              More than a character on your screen. Khammas is ready to move,
              react, and keep you company.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, number, title, description }, index) => (
              <motion.article
                key={number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.06 }}
                className="group relative rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_8px_35px_-25px_rgba(45,31,73,.25)] transition duration-300 hover:-translate-y-1.5 hover:border-violet-200 hover:shadow-[0_24px_55px_-30px_rgba(91,54,157,.3)]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-violet-50 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-300">{number}</span>
                </div>
                <h3 className="mt-7 text-lg font-extrabold tracking-tight text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 bg-[#faf8ff] py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="text-xs font-extrabold tracking-[.2em] text-violet-700">GET STARTED IN SECONDS</span>
              <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-.055em] text-slate-950 sm:text-5xl">
                Three steps.<br /><span className="text-violet-600">One new friend.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-slate-500">
                Getting to know Khammas is simple. He is already here on the page,
                waiting for you.
              </p>
              <a href="#try-khammas" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-violet-700 hover:text-violet-900">
                Meet your companion <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <div className="grid gap-3">
              {steps.map(({ number, icon: Icon, title, description }, index) => (
                <motion.article
                  key={number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="grid grid-cols-[52px_1fr_auto] items-center gap-4 rounded-2xl border border-violet-100/80 bg-white p-5 shadow-sm sm:p-6"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-violet-50 text-violet-700"><Icon size={21} /></span>
                  <div>
                    <h3 className="font-extrabold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
                  </div>
                  <span className="self-start text-xs font-black tracking-widest text-violet-200">{number}</span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-24 sm:px-8 md:flex-row md:items-center md:gap-14 lg:py-32">
          <div className="relative grid size-32 shrink-0 rotate-[-6deg] place-items-center rounded-[2rem] bg-gradient-to-br from-violet-500 to-purple-800 text-6xl font-black text-white shadow-2xl shadow-violet-600/25 sm:size-40">
            K
            <Sparkles className="absolute right-4 top-4 size-6 text-violet-200" />
          </div>
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold tracking-[.2em] text-violet-700">A FRIENDLY FACE IN YOUR BROWSER</span>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-.055em] text-slate-950 sm:text-5xl">
              Technology can be useful <span className="text-violet-600">and delightful.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-500">
              Khammas is a small digital companion built to add a human touch
              to everyday screen time. He is playful, easy to interact with,
              and always ready for a little adventure.
            </p>
          </div>
        </section>

        <section id="try-khammas" className="scroll-mt-24 mx-auto mb-20 max-w-7xl px-5 sm:px-8">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#211638] via-[#39215f] to-[#6540a6] px-7 py-14 text-white shadow-2xl shadow-violet-950/15 sm:px-12 lg:px-16 lg:py-16">
            <div className="absolute -right-24 -top-32 -z-10 size-96 rounded-full bg-fuchsia-400/20 blur-3xl" />
            <div className="absolute -bottom-48 left-1/3 -z-10 size-96 rounded-full bg-violet-400/20 blur-3xl" />
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
              <div className="relative mx-auto flex h-[220px] w-full min-w-0 max-w-[390px] items-end justify-center sm:h-[310px] lg:h-[370px]">
                <div className="absolute bottom-0 size-[min(72vw,290px)] rounded-full bg-white/10 blur-2xl" />
                <img src="/images/khammas-final.webp" alt="Khammas smiling and giving a thumbs-up" loading="lazy" className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_18px_24px_rgba(0,0,0,.25)]" />
                <motion.div animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-0 top-2 z-20 flex items-center gap-1 rounded-xl border border-white/20 bg-white px-3 py-2 text-xs font-extrabold text-violet-900 shadow-xl sm:top-5 sm:gap-2 sm:rounded-2xl sm:px-4 sm:py-3">
                  <span className="size-2 rounded-full bg-emerald-400" /> Hey! Let's have fun!
                </motion.div>
              </div>
              <div className="relative z-10 min-w-0 max-w-2xl">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-extrabold tracking-wide text-violet-200 sm:gap-2 sm:px-4 sm:tracking-[.18em]">
                  <Sparkles size={13} /> YOUR NEW DIGITAL COMPANION
                </span>
                <h2 className="mt-4 text-3xl font-black leading-[1.08] tracking-[-.055em] sm:mt-6 sm:text-5xl lg:text-6xl">Bring a little <span className="text-violet-300">personality</span> to your screen.</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-violet-100/80 sm:mt-5 sm:text-base sm:leading-8">Your friendly companion is already waiting. Say hello, try an animation, or move Khammas to your favourite corner.</p>
                <a href="#home" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-violet-800 shadow-xl transition hover:-translate-y-1 hover:bg-violet-50 sm:mt-8 sm:min-h-14 sm:gap-3 sm:rounded-2xl sm:px-6 sm:text-sm">Let's meet Khammas <ArrowUpRight size={17} /></a>
                <p className="mt-2 text-xs leading-5 text-violet-200 sm:mt-4">Psst... Khammas is floating right here on your screen.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-7 pt-14 sm:px-8">
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            <div className="max-w-sm">
              <a href="#home" className="inline-flex items-center gap-3 text-xl font-black tracking-tight text-slate-950">
                <span className="grid size-10 place-items-center rounded-2xl bg-violet-600 text-white">K</span>
                Khammas<span className="text-violet-600">.</span>
              </a>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                A little personality for your digital world. Your friendly companion, always by your side.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-extrabold text-slate-900">Explore</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-500">
                <a className="transition hover:text-violet-700" href="#features">Features</a>
                <a className="transition hover:text-violet-700" href="#how-it-works">How it works</a>
                <a className="transition hover:text-violet-700" href="#about">About Khammas</a>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-extrabold text-slate-900">Discover</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-500">
                <a className="transition hover:text-violet-700" href="#try-khammas">Meet Khammas</a>
                <a className="transition hover:text-violet-700" href="#features">What Khammas can do</a>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-extrabold text-slate-900">Get started</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-500">
                <a className="transition hover:text-violet-700" href="#try-khammas">Try Khammas</a>
                <a className="inline-flex items-center gap-2 transition hover:text-violet-700" href="#home">Back to top <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Khammas. All rights reserved.</span>
            <span className="inline-flex items-center gap-1">Made with <Heart size={12} className="fill-violet-500 text-violet-500" /> for a more playful digital world.</span>
          </div>
        </div>
      </footer>

      <KhammasPet />
    </div>
    </MotionConfig>
  )
}

export default App
