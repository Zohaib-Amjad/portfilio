import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import SectionHeading from '@/components/SectionHeading'

// A project made of several client sites becomes one card per site.
const cards = projects.flatMap((project) =>
  project.sites
    ? project.sites.map((site) => ({
        title: site.name,
        description: site.description,
        technologies: site.technologies,
        liveUrl: site.url,
        image: site.image,
      }))
    : [project],
)

function hostOf(url) {
  if (!url || url.startsWith('#')) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// The section is as tall as one screen plus the row's extra width, and its content
// stays pinned while you scroll through it, so each pixel scrolled down moves the
// row one pixel to the left. Visitors who ask for less motion get a plain
// horizontally scrollable row instead.
export default function Projects() {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const trackRef = useRef(null)
  const travelRef = useRef(0)
  const [travel, setTravel] = useState(0)
  const [pinned, setPinned] = useState(true)
  const x = useMotionValue(0)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (progress) => x.set(-progress * travelRef.current))

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPinned(!query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  // How far the row has to move: its full width minus the width it is shown in.
  useEffect(() => {
    const frame = frameRef.current
    const track = trackRef.current
    if (!frame || !track) return undefined

    const measure = () => {
      const next = Math.max(0, Math.ceil(track.scrollWidth - frame.clientWidth))
      travelRef.current = next
      setTravel(next)
      x.set(-scrollYProgress.get() * next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    observer.observe(track)
    return () => observer.disconnect()
  }, [scrollYProgress, x])

  // Tabbing to a link in a card scrolls the page so that card slides into view.
  const onFocus = (event) => {
    if (!pinned) return
    const card = event.target.closest('[data-card]')
    const section = sectionRef.current
    if (!card || !section) return
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + Math.min(card.offsetLeft, travelRef.current) })
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative"
      style={pinned ? { height: `calc(100svh + ${travel}px)` } : undefined}
    >
      <div
        className={
          pinned ? 'sticky top-0 flex h-svh flex-col overflow-clip pb-6 pt-24' : 'section-space'
        }
      >
        <div className={`container-shell ${pinned ? 'flex min-h-0 flex-1 flex-col justify-center' : ''}`}>
          <SectionHeading
            number="05"
            label="Selected work"
            title="Built to be used."
            aside={
              <p className="flex items-center gap-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-[.3em] text-muted">
                {pinned ? 'Scroll — the list moves sideways' : 'Swipe to see more'}
                <ArrowRight size={14} className="text-accent" aria-hidden="true" />
              </p>
            }
          />

          {/* The row fills the height left on screen (up to a cap), so each card's screenshot
              grows or shrinks to fit any screen. */}
          <div ref={frameRef} className={pinned ? 'min-h-0 max-h-[600px] flex-1' : 'h-[34rem] overflow-x-auto pb-4'}>
            <motion.ol
              ref={trackRef}
              style={pinned ? { x } : undefined}
              onFocus={onFocus}
              className="relative flex h-full w-max"
            >
              {cards.map((project) => (
                <li key={project.title} data-card className="work-card group">
                  <CardMain project={project} />
                </li>
              ))}

              <li data-card className="work-card work-card-end">
                <p className="font-display text-2xl leading-snug text-heading/90 lg:text-[1.9rem]">
                  Got an idea worth <span className="text-gradient">building next?</span>
                </p>
                <a href="#contact" className="work-link mt-6">
                  Start a conversation <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            </motion.ol>
          </div>

          {pinned && (
            <div aria-hidden="true" className="relative mt-8 h-px overflow-hidden bg-white/10">
              <motion.span
                className="absolute inset-0 origin-left bg-gradient-to-r from-accent to-accent-light"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Title, description, screenshot and tech list, shared by every project card.
function CardMain({ project }) {
  const host = hostOf(project.liveUrl)

  return (
    <>
      <h3 className="font-display text-[1.85rem] font-semibold leading-tight tracking-[-0.03em] text-heading transition-colors duration-300 group-hover:text-accent-light lg:text-[2.1rem]">
        {project.title}
      </h3>
      <p className="mt-3 line-clamp-4 max-w-md text-[15px] leading-[1.7] text-muted [@media(max-height:780px)]:line-clamp-3">
        {project.description}
      </p>

      <a
        href={host ? project.liveUrl : undefined}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="work-shot mt-5"
      >
        {project.image ? (
          <img
            src={project.image}
            alt=""
            data-rain-ignore
            draggable={false}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          // No screenshot for this site: a branded tile with its name instead.
          <span className="grid h-full w-full place-items-center bg-[radial-gradient(ellipse_at_top,rgb(96_189_206/0.28),transparent_70%)]">
            <span className="px-4 text-center">
              <span className="block font-display text-3xl font-semibold tracking-[-0.03em] text-heading">
                {project.title}
              </span>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-[.3em] text-accent">{host}</span>
            </span>
          </span>
        )}
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full border border-accent/40 bg-background/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-accent backdrop-blur">
            Featured
          </span>
        )}
      </a>

      <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5">
        {project.technologies.map((technology) => (
          <li key={technology} className="flex items-center gap-2.5 text-sm text-body/80">
            <span aria-hidden="true" className="h-px w-5 bg-accent/50" />
            {technology}
          </li>
        ))}
      </ul>

      {host && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="work-link mt-4">
          {host} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </>
  )
}
