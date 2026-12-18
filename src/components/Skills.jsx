import { Code2, Layers, Palette, Plug, Wrench } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const icons = { Code2, Layers, Palette, Plug, Wrench }

const Skills = () => (
  <section id="skills" className="border-b border-border py-24 md:py-28">
    <div className="mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="02"
          label="Skills"
          title="Skills & tools"
          description="The stack I use to design, build and ship frontend work."
        />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {profile.skills.map((group, index) => {
          const Icon = icons[group.icon] ?? Code2
          const span = group.size === 'wide' ? 'lg:col-span-6' : 'lg:col-span-4'
          return (
            <Reveal key={group.group} delay={index * 0.05} className={`h-full ${span}`}>
              <SpotlightCard className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-lg border border-border bg-surface-2 p-2 text-accent">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-text">{group.group}</h3>
                  <span
                    aria-hidden="true"
                    className="ml-auto font-mono text-[11px] tracking-[0.2em] text-white/20"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] leading-relaxed text-muted transition-colors hover:border-accent/40 hover:text-text"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>
    </div>
  </section>
)

export default Skills
