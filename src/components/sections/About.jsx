import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { featuredSkills, skills } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

function SkillCard({ skill, index, featured = false }) {
  const Icon = skill.icon
  return (
    <GlassCard
      delay={index * 0.06}
      className={`p-5 group ${featured ? 'ring-2 ring-indigo-500/25 dark:ring-indigo-400/30' : ''}`}
    >
      <div
        className={`w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${skill.color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm sm:text-base">
        {skill.name}
      </p>
    </GlassCard>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-white/50 dark:bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="About Me"
          title="Who I Am"
          subtitle="Driven by curiosity and a passion for building meaningful technology."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <GlassCard hover={false} className="p-8">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                {profile.about}
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                I am deeply passionate about technology, software development, and machine
                learning. I thrive on learning new tools, collaborating on projects, and
                applying creative problem-solving to real-world challenges.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-4">
                Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="px-4 py-2 rounded-full text-sm font-medium glass text-slate-700 dark:text-slate-200"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
              Core Technical Skills
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {featuredSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} featured />
              ))}
            </div>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-4">
              Additional Skills
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
