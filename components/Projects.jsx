import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GitFork,
  Globe,
  Maximize2,
  X,
} from 'lucide-react'
import { projects } from '@/data/projects'
import SectionHeading from '@/components/SectionHeading'
import { rise3D } from '@/lib/motion3d'

const SPRING = { type: 'spring', stiffness: 110, damping: 19, mass: 0.9 }
const total = projects.length

function hostOf(url) {
  if (!url || url.startsWith('#')) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Signed distance from the active card, wrapping around so cards sit on both sides.
function offsetFrom(index, active) {
  let offset = (index - active) % total
  if (offset < 0) offset += total
  if (offset > total / 2) offset -= total
  return offset
}

// Card size and spacing for the current viewport. Starts at a desktop size so the
// server and first client render match; corrects itself on mount. Cards are sized
// so the heading, cards and dock together fit in one screen height.
function useStageLayout() {
  const [viewport, setViewport] = useState({ width: 1280, height: 900 })

  useEffect(() => {
    const sync = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  const { width, height } = viewport
  const widthBased = width >= 1024 ? 410 : width >= 768 ? 360 : Math.min(320, Math.round(width * 0.76))
  // Room left after section padding, heading, dock and dots (about 410px).
  const cardHeight = Math.max(340, Math.min(Math.round(widthBased * 1.4), height - 410))
  const cardWidth = Math.min(widthBased, Math.round(cardHeight / 1.3))
  return {
    cardWidth,
    cardHeight,
    // Cards visible on each side of the active one.
    reach: width >= 1024 ? 2 : 1,
    near: Math.round(cardWidth * 0.74),
    far: Math.round(cardWidth * 1.28),
  }
}

// Position on the arc. Side cards turn their inner edge away, so the row curves
// toward the viewer; cards beyond reach tuck away behind the active one.
function poseFor(offset, layout) {
  const distance = Math.abs(offset)
  const side = Math.sign(offset)
  if (distance > layout.reach) return { x: 0, z: -520, rotateY: 0, scale: 0.6, opacity: 0 }
  if (distance === 0) return { x: 0, z: 0, rotateY: 0, scale: 1, opacity: 1 }
  if (distance === 1) return { x: side * layout.near, z: -150, rotateY: -side * 32, scale: 0.86, opacity: 1 }
  return { x: side * layout.far, z: -300, rotateY: -side * 40, scale: 0.74, opacity: 1 }
}

const DIM = [0, 0.38, 0.6]

export default function Projects() {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(null)
  const layout = useStageLayout()
  const dragged = useRef(false)

  const go = useCallback((step) => setActive((current) => (current + step + total) % total), [])
  const current = projects[active]
  const currentHost = hostOf(current.liveUrl)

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
    <section id="projects" className="section-space overflow-x-clip">
      <div className="container-shell">
        <SectionHeading
          number="05"
          label="Selected work"
          title="Built to be used."
          description="Selected full-stack, frontend, and WordPress work drawn from real client delivery and practical engineering projects."
        />

        <motion.div {...rise3D(0, 0.15)}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects — use the left and right arrow keys to browse"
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
                // Let the click that ends a drag pass before cards accept clicks again.
                setTimeout(() => {
                  dragged.current = false
                }, 0)
              }}
            >
              {projects.map((project, index) => {
                const offset = offsetFrom(index, active)
                const distance = Math.abs(offset)
                const isActive = offset === 0
                const hidden = distance > layout.reach

                return (
                  <motion.div
                    key={project.title}
                    data-active={isActive}
                    aria-hidden={!isActive}
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${total}: ${project.title}`}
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
                    {/* Blurred copy fills the card with the screenshot's colours behind the glass. */}
                    <img
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      data-rain-ignore
                      draggable={false}
                      className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl saturate-150"
                    />
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      data-rain-ignore
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-x-0 top-0 h-[62%] w-full object-cover object-top"
                      style={{
                        maskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
                      }}
                    />

                    {isActive ? (
                      <ActiveDetails
                        project={project}
                        index={index}
                        onExpand={() => setExpanded(project)}
                      />
                    ) : (
                      // Text hugs the outer edge so it stays visible beside the active card.
                      <div className={`coverflow-glass top-[62%] px-5 py-4 ${offset > 0 ? 'text-right' : ''}`}>
                        <p className="truncate font-display text-lg font-semibold tracking-[-0.02em] text-heading">
                          {project.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted">{project.tagline}</p>
                      </div>
                    )}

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
                aria-label="Previous project"
              >
                <ChevronLeft size={18} />
              </button>
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                data-rain-ignore
                className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-1 ring-accent/40"
              />
              <div className="min-w-0 flex-1" aria-live="polite">
                <p className="truncate font-display text-base font-semibold text-heading">{current.title}</p>
                <p className="truncate text-xs text-muted">{current.tagline}</p>
              </div>
              {currentHost && (
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="coverflow-round h-11 w-11"
                  aria-label={`Visit ${current.title}`}
                >
                  <ArrowUpRight size={17} />
                </a>
              )}
              <button
                type="button"
                className="coverflow-round h-11 w-11"
                onClick={() => go(1)}
                aria-label="Next project"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-2">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${project.title}`}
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

      <AnimatePresence>
        {expanded && <ProjectLightbox project={expanded} onClose={() => setExpanded(null)} />}
      </AnimatePresence>
    </section>
  )
}

function ActiveDetails({ project, index, onExpand }) {
  const host = hostOf(project.liveUrl)

  return (
    <>
      <div className="absolute inset-x-0 top-4 z-10 flex items-center justify-between gap-2 px-4">
        <span className="flex min-w-10 justify-start">
          {project.featured && (
            <span className="rounded-full border border-accent/40 bg-background/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-accent backdrop-blur">
              Featured
            </span>
          )}
        </span>
        <button type="button" className="coverflow-pill" onClick={onExpand}>
          <Maximize2 size={13} /> Expand
        </button>
        <span className="flex min-w-10 justify-end">
          {host ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="coverflow-round"
              aria-label={`Visit ${project.title}`}
            >
              <ArrowUpRight size={16} />
            </a>
          ) : (
            project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="coverflow-round"
                aria-label={`${project.title} source code`}
              >
                <GitFork size={15} />
              </a>
            )
          )}
        </span>
      </div>

      <motion.div
        className="coverflow-glass px-5 pb-5 pt-4 sm:px-6 sm:pb-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-heading">
            {project.title}
          </h3>
          <span className="mt-2 shrink-0 font-mono text-[11px] text-muted">
            {index + 1} / {total}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-body/90 sm:line-clamp-3">
          {project.description}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <span key={technology} className="tech-tag">
              {technology}
            </span>
          ))}
        </div>
        {(host || project.githubUrl) && (
          <div className="mt-3.5 flex items-center gap-4 font-mono text-[11px] text-muted">
            {host && (
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Globe size={12} className="shrink-0 text-accent" />
                <span className="truncate">{host}</span>
              </span>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-light"
              >
                <GitFork size={12} className="text-accent" /> Source
              </a>
            )}
          </div>
        )}
      </motion.div>
    </>
  )
}

function ProjectLightbox({ project, onClose }) {
  const closeRef = useRef(null)
  const host = hostOf(project.liveUrl)

  useEffect(() => {
    const returnFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      returnFocus?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} preview`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-5xl overflow-hidden rounded-[28px] border border-accent/25 bg-panel/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_80px_-30px_rgb(96_189_206/0.5)]"
        style={{ transformPerspective: 1400 }}
        initial={{ opacity: 0, y: 30, rotateX: 10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span className="ml-2 min-w-0 flex-1 truncate font-mono text-xs text-muted">
            {host || project.title}
          </span>
          {host && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="coverflow-pill py-1.5">
              Visit site <ArrowUpRight size={13} />
            </a>
          )}
          <button
            ref={closeRef}
            type="button"
            className="coverflow-round h-9 w-9"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X size={16} />
          </button>
        </div>
        <div className="max-h-[78vh] overflow-y-auto">
          <img src={project.image} alt={`${project.title} full preview`} data-rain-ignore className="block w-full" />
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
