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
      <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-red-600/40 via-red-700/30 to-red-900/20 blur-xl opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-red-600/30 bg-black/80 shadow-lg shadow-red-700/20 backdrop-blur-sm dark:border-red-600/40 sm:h-[4.5rem] sm:w-[4.5rem]">
        {/* Animated scan line */}
        <motion.div
          animate={{ top: ['-20%', '120%'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', repeatDelay: 1.2 }}
          className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-400/80 to-transparent"
          aria-hidden
        />

        <span className="bg-gradient-to-br from-red-300 via-red-200 to-red-400 bg-clip-text font-mono text-xl font-bold tracking-tight text-transparent sm:text-2xl">
          {profile.initials}
        </span>

        {/* Corner accents */}
        <span className="absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-red-400/60" />
        <span className="absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-red-400/60" />
      </div>
    </motion.div>
  )
}
