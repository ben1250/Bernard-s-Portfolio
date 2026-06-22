import { motion } from 'framer-motion'
import { FaDownload } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

const buttonBase =
  'inline-flex h-12 min-w-[10.5rem] flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-all duration-300 sm:max-w-[13rem]'

export default function HeroCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
      className="flex w-full max-w-md flex-col gap-3 sm:mx-auto sm:flex-row sm:justify-center"
    >
      <motion.a
        href="/cv.pdf"
        download
        whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(200, 30, 58, 0.45)' }}
        whileTap={{ scale: 0.98 }}
        className={`${buttonBase} border border-red-600/20 bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/25 hover:from-red-500 hover:to-red-600`}
      >
        <FaDownload className="h-4 w-4 shrink-0" aria-hidden />
        Download CV
      </motion.a>

      <motion.a
        href="#contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`${buttonBase} glass border border-red-600/20 text-white hover:border-red-600/50 hover:shadow-lg hover:shadow-red-600/10 dark:text-slate-100`}
      >
        <HiMail className="h-5 w-5 shrink-0 text-red-500 dark:text-red-400" aria-hidden />
        Contact Me
      </motion.a>
    </motion.div>
  )
}
