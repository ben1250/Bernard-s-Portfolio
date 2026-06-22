import { motion } from 'framer-motion'
import { profile } from '../../../data/profile'
import HeroInitials from './HeroInitials'
import HeroRoles from './HeroRoles'
import HeroCTA from './HeroCTA'
import { HeroInlineSocial } from './HeroSocial'

export default function HeroCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="relative w-full max-w-3xl"
    >
      {/* Neon border glow - crimson theme */}
      <div
        className="absolute -inset-px rounded-3xl bg-gradient-to-br from-red-600/50 via-red-700/30 to-red-900/20 opacity-60 blur-sm dark:opacity-80"
        aria-hidden
      />

      <div className="relative overflow-hidden rounded-3xl border border-red-600/20 bg-black/40 p-6 shadow-2xl shadow-red-900/20 backdrop-blur-2xl dark:border-red-600/25 dark:bg-black/60 dark:shadow-black/50 sm:p-8 md:p-10">
        {/* Inner ambient glow - crimson */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-red-600/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-red-700/10 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col items-center gap-6 text-center md:gap-7">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-red-600 to-red-900 opacity-60 blur-lg" aria-hidden />
            <img
              src={profile.profileImage}
              alt={profile.name}
              className="relative h-32 w-32 rounded-full border-2 border-red-600/30 bg-black/40 object-cover shadow-lg sm:h-40 sm:w-40"
            />
          </motion.div>

          {/* Accent row: initials + status */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <HeroInitials />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="inline-flex items-center rounded-full border border-red-600/25 bg-red-600/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400"
            >
              {profile.status}
            </motion.span>
          </div>

          {/* Name — primary focus */}
          <div className="space-y-1">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-red-500/80 dark:text-red-400/80"
            >
              Portfolio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="text-3xl font-bold leading-[1.15] tracking-tight text-white dark:text-white sm:text-4xl md:text-5xl md:leading-tight"
            >
              {profile.name}
            </motion.h1>
          </div>

          {/* Roles — structured, not pipe-separated */}
          <HeroRoles roles={profile.heroRoles} />

          <HeroCTA />

          <HeroInlineSocial className="lg:hidden pt-1" />
        </div>
      </div>
    </motion.article>
  )
}
