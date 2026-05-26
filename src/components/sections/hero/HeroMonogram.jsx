import { motion } from 'framer-motion'

export default function HeroMonogram() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24"
      aria-hidden
    >
      {/* Rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-2xl border border-dashed border-indigo-500/40 dark:border-indigo-400/30"
      />
      <div className="absolute inset-1 rounded-xl bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-transparent blur-sm" />
      <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-indigo-500/30 bg-slate-900/80 shadow-lg shadow-indigo-500/25 backdrop-blur-md dark:bg-slate-900/90">
        <span className="bg-gradient-to-br from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text font-mono text-2xl font-bold tracking-tighter text-transparent sm:text-3xl">
          BM
        </span>
      </div>
      {/* Corner accents */}
      <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
      <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
    </motion.div>
  )
}
