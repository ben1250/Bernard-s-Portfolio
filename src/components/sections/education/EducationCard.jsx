import { motion } from 'framer-motion'
import GlassCard from '../../ui/GlassCard'

export default function EducationCard({ item, index = 0 }) {
  const Icon = item.icon

  return (
    <GlassCard
      delay={index * 0.08}
      className="relative w-full overflow-hidden p-6 sm:p-8 group"
    >
      <div
        className={`pointer-events-none absolute top-0 right-0 h-24 w-24 rounded-bl-full bg-gradient-to-br ${item.accent} opacity-10`}
        aria-hidden
      />

      <div className="relative flex items-start gap-4">
        <motion.div
          whileHover={{ scale: 1.08, rotate: 3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg shadow-indigo-500/20`}
        >
          <Icon className="h-7 w-7" aria-hidden />
        </motion.div>

        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {item.level}
          </span>
          <h3 className="mt-1 mb-2 text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl break-words">
            {item.institution}
          </h3>
          {item.credential && (
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 break-words">
              {item.credential}
            </p>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
