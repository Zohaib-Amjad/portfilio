import { motion } from 'framer-motion'
import { ArrowUpRight, Boxes, Database, Layers, MapPin } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { profile } from '@/data/profile'
import { rise3D } from '@/lib/motion3d'
import Tilt from '@/components/Tilt'

const focus = [
  { label: 'Next.js architecture', icon: Layers },
  { label: 'Payload CMS builds', icon: Boxes },
  { label: 'Supabase products', icon: Database },
]

export default function About() {
  return (
    <section id="about" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="02"
          label="About"
          title="Design-minded. Code-driven."
          description="A software engineer building practical experience across full-stack development, modern web products, and CMS platforms."
        />

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.3fr_.7fr]">
          <motion.div {...rise3D(0, 0.3)}>
            <Tilt max={4} className="panel h-full p-6 sm:p-8 lg:p-10">
              <p className="text-xl leading-9 text-body sm:text-2xl sm:leading-10">
                I&apos;m <span className="font-semibold text-heading">{profile.name}</span>, a full-stack
                developer and software engineer who enjoys turning complex problems into{' '}
                <span className="text-gradient">clear digital experiences.</span>
              </p>
              <p className="mt-5 max-w-2xl leading-7 text-muted">{profile.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href="#contact" className="button-primary">
                  Let&apos;s connect <ArrowUpRight size={17} />
                </a>
                <span className="flex items-center gap-2 font-mono text-xs text-muted">
                  <MapPin size={14} className="text-accent" />
                  {profile.location}
                </span>
              </div>
            </Tilt>
          </motion.div>

          <motion.div {...rise3D(0.1, 0.3)}>
            <Tilt max={4} className="panel flex h-full flex-col p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[.3em] text-muted">Current focus</p>
              <ul className="mt-5 space-y-3">
                {focus.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/40 px-3 py-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                      <Icon size={16} />
                    </span>
                    <span className="font-display text-sm font-semibold text-heading">{label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center gap-3 pt-6 font-mono text-xs text-muted">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                {profile.status}
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
