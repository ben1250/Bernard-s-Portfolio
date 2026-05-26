import { motion } from 'framer-motion'
import { FaAward } from 'react-icons/fa'
import { certifications } from '../../data/certifications'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding bg-white/50 dark:bg-slate-900/30"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Certifications"
          title="Credentials & Achievements"
          subtitle="Professional certifications that reflect continuous learning and growth."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon
            return (
              <GlassCard key={`${cert.title}-${cert.issuer}`} delay={index * 0.08} className="relative p-6 pt-10 group overflow-hidden">
                {/* Ribbon badge */}
                <div className="absolute top-0 right-0">
                  <div
                    className={`bg-gradient-to-r ${cert.accent} text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl shadow-md flex items-center gap-1`}
                  >
                    <FaAward className="w-3 h-3" />
                    Certified
                  </div>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.accent} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 pr-16 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{cert.issuer}</p>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    backgroundImage: `linear-gradient(90deg, var(--tw-gradient-stops))`,
                  }}
                >
                  <div className={`h-full w-full bg-gradient-to-r ${cert.accent} rounded-b-2xl`} />
                </motion.div>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
