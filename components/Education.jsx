import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { education } from '@/data/resume'
import { rise3D } from '@/lib/motion3d'
import Tilt from '@/components/Tilt'

export default function Education() {
  return (
    <section id="education" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="04"
          label="Education"
          title="Learning foundations."
          description="Formal software engineering studies that support the projects and tools I ship day to day."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {education.map((item, index) => (
            <motion.article
              key={item.qualification}
              {...rise3D(index * 0.08, 0.25)}
            >
              <Tilt max={8} className="panel h-full p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </span>
                <span className="font-mono text-[10px] text-accent">{item.period}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-heading">
                {item.qualification}
              </h3>
              <p className="mt-2 text-sm text-body">{item.institution}</p>
              <p className="mt-3 font-mono text-[10px] text-muted">{item.subjects}</p>
              </Tilt>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
