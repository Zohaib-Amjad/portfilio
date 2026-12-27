import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cpu,
  FolderKanban,
  Languages,
  Layers,
} from 'lucide-react'
import portrait from '@/assets/hero-portrait.webp'
import linkedinLogo from '@/assets/logos/linkedin.svg'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { experience, languages } from '@/data/resume'
import { skillGroups } from '@/data/skills'
import { assetUrl } from '@/lib/assetUrl'

// Stats come straight from the portfolio data, so they stay true as it changes.
const toolCount = skillGroups.reduce((total, group) => total + group.skills.length, 0)
const stats = [
  { icon: BriefcaseBusiness, value: experience.length, label: 'Companies' },
  { icon: FolderKanban, value: projects.length, label: 'Featured projects' },
  { icon: Layers, value: toolCount, label: 'Tools & tech' },
  { icon: Languages, value: languages.length, label: 'Languages spoken' },
]

const heroSocials = ['linkedin', 'github', 'twitter', 'whatsapp']
  .map((id) => profile.socials.find((social) => social.id === id))
  .filter(Boolean)

// "Full-Stack Developer" → highlighted "Full-Stack", plain "Developer".
const [roleLead, ...roleRest] = profile.currentRole.split(' ')

function socialIcon(social) {
  const src =
    social.id === 'linkedin'
      ? assetUrl(linkedinLogo)
      : `https://cdn.simpleicons.org/${social.slug}/D5EEF0`
  return <img src={src} alt="" aria-hidden="true" data-rain-ignore className="h-3.5 w-3.5 object-contain" />
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen flex-col overflow-hidden">
      {/* Portrait layer, lined up with the content column on large screens. */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1180px]">
        <div
          aria-hidden="true"
          className="hero-ring absolute left-1/2 top-[8vh] hidden h-[34rem] w-[34rem] -translate-x-1/2 lg:left-[64%] lg:block"
        />
        <motion.div
          className="hero-portrait absolute inset-x-0 top-0 h-[64vh] lg:inset-x-auto lg:right-[6%] lg:top-[4vh] lg:h-screen lg:w-[60%]"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={assetUrl(portrait)}
            alt={profile.name}
            fetchPriority="high"
            data-rain-portrait
            data-rain-ignore
            className="h-full w-full object-cover object-top"
          />
          <span aria-hidden="true" className="hero-portrait-tint" />
          <span aria-hidden="true" className="hero-portrait-rim" />
        </motion.div>
        <div
          aria-hidden="true"
          className="hero-orbit absolute left-1/2 top-[30vh] hidden h-[13rem] w-[44rem] -translate-x-1/2 lg:left-[64%] lg:block"
        />
      </div>

      <div className="container-shell relative z-10 flex flex-1 flex-col justify-center pb-24 pt-[50vh] lg:pb-20 lg:pt-24">
        <div className="max-w-[38rem]">
          <motion.p
            {...rise(0.1)}
            className="font-mono text-[11px] uppercase tracking-[.45em] text-muted"
          >
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            {...rise(0.2)}
            className="mt-4 font-display font-bold leading-[.95] tracking-[-0.045em] text-heading"
          >
            <span className="block text-6xl uppercase sm:text-7xl lg:text-[5.5rem]">Zohaib</span>
            <span className="mt-2 block text-[2.5rem] sm:text-6xl lg:text-[3.6rem]">
              <span className="text-gradient">{roleLead}</span> {roleRest.join(' ')}
            </span>
          </motion.h1>
          <motion.p
            {...rise(0.3)}
            className="mt-6 max-w-md text-[15px] leading-7 text-body/80 sm:text-base"
          >
            I&apos;m Zohaib — a full-stack developer and software engineer turning complex ideas
            into reliable, thoughtful digital products.
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-8 flex flex-wrap items-center gap-6">
            <a href="#projects" className="button-primary">
              View my work <ArrowRight size={17} />
            </a>
            <a href="#contact" className="group flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-background/40 text-heading backdrop-blur transition duration-300 group-hover:border-accent group-hover:text-accent-light group-hover:shadow-glow">
                <ArrowUpRight size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-medium text-heading">Let&apos;s talk</span>
                <span className="text-xs text-muted">Start a conversation</span>
              </span>
            </a>
          </motion.div>

          <motion.div
            {...rise(0.5)}
            className="panel mt-10 grid grid-cols-2 overflow-hidden sm:grid-cols-4"
          >
            {stats.map(({ icon: Icon, value, label }, index) => (
              <div
                key={label}
                className={`flex flex-col px-4 py-4 sm:px-5 ${
                  index > 0 ? 'sm:border-l sm:border-white/10' : ''
                } ${index % 2 === 1 ? 'border-l border-white/10 sm:border-l' : ''} ${
                  index > 1 ? 'border-t border-white/10 sm:border-t-0' : ''
                }`}
              >
                <Icon size={18} strokeWidth={1.6} className="text-heading/75" aria-hidden="true" />
                <p className="mt-3 font-display text-2xl font-bold text-accent">{value}</p>
                <p className="mt-0.5 text-xs text-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right-hand details, large screens only, like floating glass in front of the portrait. */}
        <div className="pointer-events-none absolute inset-y-0 right-5 hidden w-64 sm:right-8 lg:block">
          <motion.div
            className="panel pointer-events-auto absolute right-0 top-[22%] flex w-64 gap-3 p-4"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.8, delay: 0.6 },
              x: { duration: 0.8, delay: 0.6 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
            }}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent shadow-glow">
              <Cpu size={18} />
            </span>
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[.18em] text-accent">
                AI Engineer
              </span>
              <span className="mt-1 block text-xs leading-5 text-muted">
                Website developer turning ideas into reliable digital products.
              </span>
            </span>
          </motion.div>

          <motion.ul
            className="pointer-events-auto absolute right-0 top-[42%] flex flex-col gap-1 border-l border-white/10 py-1 pl-4"
            {...rise(0.7)}
          >
            {heroSocials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 py-1.5 text-xs text-muted transition-colors hover:text-accent-light"
                >
                  {socialIcon(social)}
                  {social.label}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.a
            href="#projects"
            className="panel pointer-events-auto absolute right-0 top-[66%] flex items-center gap-4 rounded-full py-2.5 pl-5 pr-2.5 transition-colors"
            {...rise(0.8)}
          >
            <span className="leading-tight">
              <span className="block font-mono text-[9px] uppercase tracking-[.3em] text-muted">Portfolio</span>
              <span className="text-sm font-medium text-heading">Selected works</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-heading">
              <ArrowRight size={15} />
            </span>
          </motion.a>
        </div>
      </div>

      <div className="container-shell absolute inset-x-0 bottom-6 z-10 hidden items-center justify-between md:flex">
        <a
          href="#about"
          className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.3em] text-muted transition-colors hover:text-accent-light"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow" />
          Scroll to explore
          <span className="h-px w-24 bg-gradient-to-r from-accent/60 to-transparent" />
        </a>
        <p className="font-mono text-[10px] uppercase tracking-[.3em] text-muted">
          Design <span className="mx-2 text-faint">/</span> Code <span className="mx-2 text-faint">/</span> Ship
        </p>
      </div>
    </section>
  )
}
