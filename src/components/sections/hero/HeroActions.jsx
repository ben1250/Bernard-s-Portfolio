import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { profile } from '../../../data/profile'

const buttonBase =
  'inline-flex h-12 min-w-[11rem] flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-all duration-300 sm:flex-none sm:min-w-[10.5rem]'

export default function HeroActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.48 }}
      className="mt-8 w-full"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
        <motion.a
          href="/cv.pdf"
          download
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`${buttonBase} border border-indigo-400/30 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/45`}
        >
          <FaDownload className="h-4 w-4 shrink-0" />
          Download CV
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`${buttonBase} border border-indigo-500/20 bg-white/60 text-slate-800 backdrop-blur-md hover:border-indigo-500/50 hover:bg-white/80 dark:border-indigo-400/25 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:bg-slate-800/90`}
        >
          <HiMail className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          Contact Me
        </motion.a>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="rounded-xl border border-indigo-500/15 bg-white/50 p-3 text-slate-600 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <FaGithub className="h-5 w-5" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="rounded-xl border border-indigo-500/15 bg-white/50 p-3 text-slate-600 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <FaLinkedin className="h-5 w-5" />
        </a>
      </div>
    </motion.div>
  )
}
