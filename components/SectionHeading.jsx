import { motion } from 'framer-motion'
import { rise3D } from '@/lib/motion3d'

// Splits the title so one part can glow in the accent gradient, like "Full-Stack"
// in the hero. Uses `highlight` when it appears in the title, else the last word.
function splitTitle(title, highlight) {
  const accent = highlight && title.includes(highlight) ? highlight : title.split(' ').slice(-1)[0]
  const at = title.lastIndexOf(accent)
  return [title.slice(0, at), accent, title.slice(at + accent.length)]
}

export default function SectionHeading({ number, label, title, highlight, description, aside }) {
  const [lead, accent, tail] = splitTitle(title, highlight)

  return (
    <motion.div
      {...rise3D(0, 0.4)}
      className="mb-8 grid gap-4 lg:mb-10 lg:grid-cols-[1.35fr_.65fr] lg:items-end"
    >
      <div>
        <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.45em] text-muted">
          {number && (
            <>
              <span className="text-accent">{number}</span>
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/70 to-transparent" />
            </>
          )}
          {label}
        </p>
        <h2 className="section-title">
          {lead}
          <span className="text-gradient">{accent}</span>
          {tail}
        </h2>
      </div>
      {description && <p className="max-w-xl text-[15px] leading-7 text-muted lg:justify-self-end">{description}</p>}
      {aside && <div className="lg:justify-self-end">{aside}</div>}
    </motion.div>
  )
}
