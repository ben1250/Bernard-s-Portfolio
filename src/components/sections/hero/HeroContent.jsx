import { motion } from 'framer-motion'
import { profile } from '../../../data/profile'

export default function HeroContent() {
  return (
    <div className="text-center">
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-5 inline-block rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300"
      >
        {profile.status}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.5 }}
        className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl"
      >
        {profile.name}
      </motion.h1>

      <motion.ul
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38 }}
        className="mx-auto mb-2 max-w-lg space-y-2"
        aria-label="Professional focus areas"
      >
        {profile.heroRoles.map((role, index) => (
          <li
            key={role}
            className={`text-sm leading-snug sm:text-base ${
              index === 0
                ? 'font-semibold text-slate-800 dark:text-slate-100'
                : 'font-medium text-slate-600 dark:text-slate-400'
            }`}
          >
            {role}
          </li>
        ))}
      </motion.ul>
    </div>
  )
}
