import { motion } from 'framer-motion'
import { Bug, Languages, MessageSquare, Users } from 'lucide-react'
import { languages } from '@/data/resume'
import { skillGroups } from '@/data/skills'
import SectionHeading from '@/components/SectionHeading'
import Tilt from '@/components/Tilt'
import { rise3D } from '@/lib/motion3d'

const glyphs = {
  bug: Bug,
  chat: MessageSquare,
  users: Users,
}

function SkillIcon({ skill }) {
  if (skill.logo) {
    return (
      <img
        src={typeof skill.logo === 'string' ? skill.logo : skill.logo?.src}
        alt=""
        aria-hidden="true"
        data-rain-ignore
        className="skill-logo h-4 w-4 shrink-0 object-contain opacity-90 transition-[filter,opacity] duration-300 group-hover/skill:opacity-100"
        loading="lazy"
        decoding="async"
      />
    )
  }

  const Glyph = glyphs[skill.glyph] || Bug
  return <Glyph size={16} className="shrink-0 text-accent" strokeWidth={1.7} />
}

export default function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="container-shell">
        <SectionHeading
          number="06"
          label="Capabilities"
          highlight="build with."
          title="Tools I build with."
          description="Frontend, backend, databases, CMS, development tools, and deployment platforms used across hands-on projects."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.title}
              {...rise3D(groupIndex * 0.08, 0.2)}
            >
              <Tilt max={5} className="panel h-full p-5 sm:p-6">
              <div className="mb-4">
                <h3 className="font-display text-lg font-semibold text-heading">
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    title={skill.note || skill.name}
                    className="group/skill flex items-center gap-2 rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-[13px] text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/5 hover:text-heading hover:shadow-glow"
                  >
                    <SkillIcon skill={skill} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
              </Tilt>
            </motion.article>
          ))}
        </div>

        <motion.div {...rise3D(0, 0.3)} className="mt-4">
        <Tilt
          max={3}
          className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <Languages size={18} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-heading">
                Spoken languages
              </h3>
              <p className="mt-0.5 text-sm text-muted">Communication across projects and teams.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {languages.map((language) => (
              <div
                key={language.name}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/50 px-3.5 py-2 text-sm"
              >
                <span className="text-heading">{language.name}</span>
                <span className="font-mono text-[10px] text-accent">{language.level}</span>
              </div>
            ))}
          </div>
        </Tilt>
        </motion.div>
      </div>
    </section>
  )
}
