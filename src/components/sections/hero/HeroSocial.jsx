import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../../data/profile'

const links = [
  { href: profile.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
]

const floatingVariants = {
  animate: (i) => ({
    y: [0, -10, 0],
    transition: {
      duration: 3 + i * 0.4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  }),
}

export function HeroFloatingSocial() {
  return (
    <>
      {links.map(({ href, icon: Icon, label }, i) => (
        <motion.a
          key={label}
          custom={i}
          variants={floatingVariants}
          animate="animate"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`hidden lg:flex absolute p-4 rounded-2xl glass shadow-lg text-slate-700 dark:text-slate-200 hover:text-indigo-500 dark:hover:text-indigo-400 hover:shadow-indigo-500/20 transition-colors ${
            i === 0 ? 'left-8 xl:left-16 top-[38%]' : 'right-8 xl:right-16 top-[48%]'
          }`}
        >
          <Icon className="h-7 w-7" />
        </motion.a>
      ))}
    </>
  )
}

export function HeroInlineSocial({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {links.map(({ href, icon: Icon, label }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-xl border border-indigo-500/15 bg-white/50 p-3 text-slate-600 backdrop-blur-sm transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <Icon className="h-5 w-5" />
        </motion.a>
      ))}
    </div>
  )
}
