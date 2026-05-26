import { motion } from 'framer-motion'
import { profile } from '../../../data/profile'

export default function HeroInitials() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 22 }}
      className="relative mx-auto shrink-0 group"
      aria-hidden
    >
      <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-indigo-500/40 via-violet-500/30 to-cyan-500/20 blur-xl opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-slate-900/80 shadow-lg shadow-indigo-500/20 backdrop-blur-sm dark:border-indigo-400/40 sm:h-[4.5rem] sm:w-[4.5rem]">
        {/* Animated scan line */}
        <motion.div
          animate={{ top: ['-20%', '120%'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', repeatDelay: 1.2 }}
          className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
          aria-hidden
        />

        <span className="bg-gradient-to-br from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text font-mono text-xl font-bold tracking-tight text-transparent sm:text-2xl">
          {profile.initials}
        </span>

        {/* Corner accents */}
        <span className="absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-indigo-400/60" />
        <span className="absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-violet-400/60" />
      </div>
    </motion.div>
  )
}
