import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bug,
  ChevronLeft,
  ChevronRight,
  Languages,
  MessageSquare,
  Monitor,
  Rocket,
  Server,
  Users,
  Wrench,
} from 'lucide-react'
import { languages } from '@/data/resume'
import { skillGroups } from '@/data/skills'
import SectionHeading from '@/components/SectionHeading'
import { rise3D } from '@/lib/motion3d'

const SPRING = { type: 'spring', stiffness: 110, damping: 19, mass: 0.9 }

const glyphs = {
  bug: Bug,
  chat: MessageSquare,
  users: Users,
}

const groupStyle = {
  Frontend: { icon: Monitor, caption: 'Interfaces & UI' },
  'Backend & CMS': { icon: Server, caption: 'APIs, data & content' },
  'Editors & Tools': { icon: Wrench, caption: 'Everyday toolkit' },
  'Deployment & Workflow': { icon: Rocket, caption: 'Shipping & teamwork' },
}

// One slide per skill group, then spoken languages.
const slides = [
  ...skillGroups.map((group) => ({
    title: group.title,
    caption: groupStyle[group.title]?.caption ?? '',
    icon: groupStyle[group.title]?.icon ?? Wrench,
    count: `${group.skills.length} tools`,
    items: group.skills.map((skill) => ({ name: skill.name, note: skill.note, skill })),
  })),
  {
    title: 'Spoken languages',
    caption: 'Communication across teams',
    icon: Languages,
    count: `${languages.length} languages`,
    items: languages.map((language) => ({ name: language.name, level: language.level })),
  },
]
const total = slides.length

function SkillIcon({ skill }) {
  if (skill.logo) {
    return (
      <img
        src={typeof skill.logo === 'string' ? skill.logo : skill.logo?.src}
        alt=""
        aria-hidden="true"
        data-rain-ignore
        draggable={false}
        className="skill-logo h-3.5 w-3.5 shrink-0 object-contain opacity-90"
        loading="lazy"
        decoding="async"
      />
    )
  }

  const Glyph = glyphs[skill.glyph] || Bug
  return <Glyph size={14} className="shrink-0 text-accent" strokeWidth={1.7} />
}

// Signed distance from the active slide, wrapping around so slides sit on both sides.
function offsetFrom(index, active) {
  let offset = (index - active) % total
  if (offset < 0) offset += total
  if (offset > total / 2) offset -= total
  return offset
}

// Slide size and spacing for the current viewport. Starts at a desktop size so the
// server and first client render match; corrects itself on mount. Slides are sized
// so the heading, slides and dock together fit in one screen height.
function useStageLayout() {
  const [viewport, setViewport] = useState({ width: 1280, height: 900 })

  useEffect(() => {
    const sync = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  const { width, height } = viewport
  const widthBased = width >= 1024 ? 410 : width >= 768 ? 360 : Math.min(320, Math.round(width * 0.8))
  // Room left after section padding, heading, dock and dots (about 380px).
  const cardHeight = Math.max(340, Math.min(Math.round(widthBased * 1.3), height - 380))
  const cardWidth = Math.min(widthBased, Math.round(cardHeight / 1.12))
  return {
    cardWidth,
    cardHeight,
    // Short slides drop the caption line so the tool list still fits.
    compact: cardHeight < 370,
    // Slides visible on each side of the active one.
    reach: width >= 1024 ? 2 : 1,
    near: Math.round(cardWidth * 0.74),
    far: Math.round(cardWidth * 1.28),
  }
}

// Position on the arc. Side slides turn their inner edge away, so the row curves
// toward the viewer; slides beyond reach tuck away behind the active one.
function poseFor(offset, layout) {
  const distance = Math.abs(offset)
  const side = Math.sign(offset)
  if (distance > layout.reach) return { x: 0, z: -520, rotateY: 0, scale: 0.6, opacity: 0 }
  if (distance === 0) return { x: 0, z: 0, rotateY: 0, scale: 1, opacity: 1 }
  if (distance === 1) return { x: side * layout.near, z: -150, rotateY: -side * 32, scale: 0.86, opacity: 1 }
  return { x: side * layout.far, z: -300, rotateY: -side * 40, scale: 0.74, opacity: 1 }
}

const DIM = [0, 0.38, 0.6]

export default function Skills() {
  const [active, setActive] = useState(0)
  const layout = useStageLayout()
  const dragged = useRef(false)

  const go = useCallback((step) => setActive((current) => (current + step + total) % total), [])
  const current = slides[active]
  const CurrentIcon = current.icon

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  return (
    <section id="skills" className="section-space overflow-x-clip">
      <div className="container-shell">
        <SectionHeading
          number="06"
          label="Capabilities"
          highlight="build with."
          title="Tools I build with."
          description="Frontend, backend, databases, CMS, development tools, and deployment platforms used across hands-on projects."
        />

        <motion.div {...rise3D(0, 0.15)}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Capabilities — use the left and right arrow keys to browse"
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="rounded-[32px] outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            <motion.div
              className="relative mx-auto select-none"
              style={{ height: layout.cardHeight, perspective: 1600, touchAction: 'pan-y' }}
              onPanStart={() => {
                dragged.current = true
              }}
              onPanEnd={(_, info) => {
                if (info.offset.x < -50) go(1)
                else if (info.offset.x > 50) go(-1)
                // Let the click that ends a drag pass before slides accept clicks again.
                setTimeout(() => {
                  dragged.current = false
                }, 0)
              }}
            >
              {slides.map((slide, index) => {
                const offset = offsetFrom(index, active)
                const distance = Math.abs(offset)
                const isActive = offset === 0
                const hidden = distance > layout.reach
                // Side slides hug their outer edge so the text stays visible beside the active one.
                const alignEnd = offset > 0

                return (
                  <motion.div
                    key={slide.title}
                    data-active={isActive}
                    aria-hidden={!isActive}
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${total}: ${slide.title}`}
                    className={`coverflow-card ${isActive ? '' : 'cursor-pointer'}`}
                    style={{
                      width: layout.cardWidth,
                      height: layout.cardHeight,
                      marginLeft: -layout.cardWidth / 2,
                      zIndex: 30 - distance * 10,
                      pointerEvents: hidden ? 'none' : 'auto',
                    }}
                    initial={false}
                    animate={poseFor(offset, layout)}
                    transition={SPRING}
                    onClick={() => {
                      if (!isActive && !dragged.current) setActive(index)
                    }}
                  >
                    <SlideFace slide={slide} index={index} alignEnd={alignEnd} compact={layout.compact} />

                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-background"
                      initial={false}
                      animate={{ opacity: DIM[Math.min(distance, 2)] }}
                      transition={{ duration: 0.45 }}
                    />
                  </motion.div>
                )
              })}
            </motion.div>

            <div className="coverflow-dock mt-6">
              <button
                type="button"
                className="coverflow-round h-11 w-11"
                onClick={() => go(-1)}
                aria-label="Previous group"
              >
                <ChevronLeft size={18} />
              </button>
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/40"
              >
                <CurrentIcon size={20} strokeWidth={1.7} />
              </span>
              <div className="min-w-0 flex-1" aria-live="polite">
                <p className="truncate font-display text-base font-semibold text-heading">{current.title}</p>
                <p className="truncate text-xs text-muted">{current.count}</p>
              </div>
              <button
                type="button"
                className="coverflow-round h-11 w-11"
                onClick={() => go(1)}
                aria-label="Next group"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${slide.title}`}
                  aria-current={index === active ? 'true' : undefined}
                  className="grid h-6 place-items-center px-0.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      index === active ? 'w-6 bg-accent shadow-glow' : 'w-1.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SlideFace({ slide, index, alignEnd, compact }) {
  const Icon = slide.icon

  return (
    <>
      {/* Soft glow and a large faint icon give each glass slide some depth. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 0%, rgb(96 189 206 / 0.22), transparent 70%), linear-gradient(160deg, rgb(14 78 94 / 0.55), rgb(4 34 45 / 0.2) 60%)',
        }}
      />
      <Icon
        aria-hidden="true"
        size={210}
        strokeWidth={0.6}
        className={`pointer-events-none absolute top-[42%] -translate-y-1/2 text-accent/[.09] ${alignEnd ? '-left-12' : '-right-12'}`}
      />

      <div
        className={`relative flex h-full flex-col px-5 pt-5 sm:px-6 ${compact ? 'pb-5' : 'pb-8'} ${
          alignEnd ? 'items-end text-right' : ''
        }`}
      >
        <div className={`flex w-full items-center justify-between ${alignEnd ? 'flex-row-reverse' : ''}`}>
          <span className="font-mono text-[11px] tracking-[.3em] text-muted">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-background/50 text-accent backdrop-blur">
            <Icon size={17} strokeWidth={1.7} />
          </span>
        </div>

        {!compact && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[.3em] text-muted">{slide.caption}</p>
        )}
        <h3 className={`font-display ${compact ? 'mt-3' : 'mt-1.5'} text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] text-heading`}>
          {slide.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-accent">{slide.count}</p>

        {/* Two-column spec list: an icon tile and the name, with a hairline between rows. */}
        <ul className={`mt-auto grid w-full gap-x-4 pt-4 ${slide.items.length > 4 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {slide.items.map((item) => (
            <li
              key={item.name}
              title={item.note || item.name}
              className={`flex min-w-0 items-center gap-2.5 border-t border-white/[.08] py-1.5 text-[13px] text-body/90 ${
                alignEnd ? 'flex-row-reverse' : ''
              }`}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent/[.08]">
                {item.skill ? (
                  <SkillIcon skill={item.skill} />
                ) : (
                  <span className="font-mono text-[9px] font-semibold text-accent">{item.name.slice(0, 2).toUpperCase()}</span>
                )}
              </span>
              <span className="min-w-0 leading-tight">{item.name}</span>
              {item.level && (
                <span className={`font-mono text-[10px] text-accent ${alignEnd ? 'mr-auto' : 'ml-auto'}`}>{item.level}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
