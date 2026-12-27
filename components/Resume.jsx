import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { profile } from '@/data/profile'
import Tilt from '@/components/Tilt'
import { rise3D } from '@/lib/motion3d'

export default function Resume() {
  return (
    <section id="resume" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="08"
          label="Resume"
          highlight="full profile."
          title="Download the full profile."
          description="A printable summary of my role, stack, and experience — ready to share or print."
        />

        <motion.div {...rise3D(0, 0.25)} className="mx-auto max-w-2xl">
        <Tilt max={6} className="panel flex flex-col gap-6 p-7 sm:p-9">
          <div className="flex items-start gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <FileText size={22} />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-heading">
                {`${profile.name} — ${profile.currentRole}`}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                React, Next.js, TypeScript, Tailwind CSS, WordPress, Payload CMS,
                Supabase, and modern deployment workflows.
              </p>
            </div>
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="button-primary w-fit"
          >
            Open printable resume <Download size={17} />
          </a>
        </Tilt>
        </motion.div>
      </div>
    </section>
  )
}
