import { useEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import 'react-github-calendar/tooltips.css'
import SectionHeading from '@/components/SectionHeading'
import { profile } from '@/data/profile'
import { rise3D } from '@/lib/motion3d'

const githubUsername =
  profile.githubUsername ||
  profile.github.replace(/https?:\/\/(www\.)?github\.com\//, '').replace(/\/$/, '')

// Empty days are deep teal; busier days step up to the bright cyan glow.
const calendarTheme = {
  dark: ['#06222c', '#0e4e5e', '#1e7e92', '#439eae', '#d5eef0'],
}

// The calendar fetches contributions in the browser, and its server-rendered
// loading state doesn't match the client's, which causes a hydration error.
// Render it on the client only, with a same-height placeholder to avoid layout shift.
const GitHubCalendar = dynamic(
  () => import('react-github-calendar').then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => <div className="h-[157px] w-full" aria-hidden="true" />,
  },
)

const WEEKS = 53
const LABEL_GUTTER = 32
const BLOCK_MARGIN = 3

export default function GithubActivity() {
  const calendarRef = useRef(null)
  const [blockSize, setBlockSize] = useState(12)

  useEffect(() => {
    const node = calendarRef.current
    if (!node) return undefined

    const updateSize = () => {
      const width = node.clientWidth
      if (width < 200) return
      const size = Math.floor((width - LABEL_GUTTER) / WEEKS - BLOCK_MARGIN)
      setBlockSize(Math.max(8, Math.min(18, size)))
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const labels = useMemo(
    () => ({
      totalCount: '{{count}} contributions in the last year',
      legend: { less: 'Less', more: 'More' },
    }),
    [],
  )

  return (
    <section id="activity" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="07"
          label="Activity"
          title="Days I Code."
          description="A live view of my GitHub contribution rhythm across the last year."
        />

        <motion.div
          {...rise3D(0, 0.2)}
          className="panel overflow-x-auto p-5 sm:p-8"
        >
          <div ref={calendarRef} className="github-calendar w-full text-muted">
            <GitHubCalendar
              username={githubUsername}
              colorScheme="dark"
              theme={calendarTheme}
              blockSize={blockSize}
              blockMargin={BLOCK_MARGIN}
              blockRadius={2}
              fontSize={12}
              labels={labels}
              style={{ width: '100%' }}
              tooltips={{
                activity: {
                  text: (activity) =>
                    `${activity.count} contribution${activity.count === 1 ? '' : 's'} on ${activity.date}`,
                },
              }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">
              @{githubUsername}
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent transition-colors hover:text-accent-light"
            >
              View on GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
