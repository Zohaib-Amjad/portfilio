import { motion } from 'framer-motion'
import { ArrowDown, CheckCircle2, ChevronRight, MapPin } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { experience } from '@/data/resume'
import doomBadge from '@/assets/doom-medallion.svg'
import { assetUrl } from '@/lib/assetUrl'
import { rise3D } from '@/lib/motion3d'
import Tilt from '@/components/Tilt'

const fallbackLogo = assetUrl(doomBadge)

// Oldest first, so the timeline reads left to right from where it started to now.
const timeline = [...experience].reverse()

function CompanyLogo({ item, size = 'md' }) {
  const onLight = item.logoOnLight
  const isTimeline = size === 'lg'
  const frameClass = isTimeline
    ? 'h-12 w-12 rounded-full border-accent/60 shadow-glow'
    : 'h-7 w-7 rounded-md border-line'

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden border ${frameClass} ${
        onLight ? 'bg-white' : 'bg-background'
      }`}
    >
      <img
        src={item.logo || fallbackLogo}
        alt={isTimeline ? `${item.company} logo` : ''}
        aria-hidden={isTimeline ? undefined : true}
        data-rain-ignore
        className="h-full w-full object-cover object-center"
      />
    </span>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="03"
          label="Experience"
          title="Learning by shipping."
          description="Hands-on software engineering experience across full-stack development, WordPress production, CMS workflows, and responsive implementation."
        />

        {/* Horizontal timeline, oldest to newest: logos strung on one line, with arrows
            and a travelling pulse pointing from Start toward Now. */}
        <ol className="relative grid gap-6 md:grid-cols-3 md:gap-5">
          <span aria-hidden="true" className="timeline-track hidden md:block">
            <span className="timeline-pulse" />
          </span>
          {[33.33, 66.67].map((left) => (
            <ChevronRight
              key={left}
              aria-hidden="true"
              size={18}
              strokeWidth={2.4}
              className="absolute top-6 hidden -translate-x-1/2 -translate-y-1/2 text-accent drop-shadow-[0_0_6px_rgb(var(--color-accent)/0.8)] md:block"
              style={{ left: `${left}%` }}
            />
          ))}
          {timeline.map((item, index) => {
            const isFirst = index === 0
            const isLast = index === timeline.length - 1
            const marker = isLast ? 'Now' : isFirst ? 'Start' : null

            return (
            <motion.li
              key={`${item.company}-${item.role}`}
              {...rise3D(index * 0.06, 0.2)}
              className="relative flex flex-col"
            >
              <div className="relative z-10 mb-4 flex items-center gap-3 md:flex-col md:gap-2.5">
                <CompanyLogo item={item} size="lg" />
                <div className="flex items-center gap-2">
                  <p className="font-mono text-xs uppercase tracking-[.16em] text-accent">{item.duration}</p>
                  {marker && (
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider ${
                        isLast
                          ? 'bg-accent text-[rgb(var(--color-on-accent))] shadow-glow'
                          : 'border border-accent/40 text-accent'
                      }`}
                    >
                      {marker}
                    </span>
                  )}
                </div>
              </div>

              <Tilt max={6} className="panel flex-1 p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold text-heading">{item.role}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <CompanyLogo item={item} size="sm" />
                  <p className="text-sm font-medium text-body">{item.company}</p>
                  {item.location && (
                    <p className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
                      <MapPin size={11} /> {item.location}
                    </p>
                  )}
                </div>
                <div className="mt-4 space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-2.5 text-[13px] leading-[1.35rem] text-muted">
                      <CheckCircle2 size={14} className="mt-[3px] shrink-0 text-accent" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </Tilt>
              {!isLast && (
                <ArrowDown aria-hidden="true" size={18} className="mx-auto mt-4 text-accent md:hidden" />
              )}
            </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
