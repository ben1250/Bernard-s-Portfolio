import { motion } from 'framer-motion'
import { HiShieldCheck } from 'react-icons/hi'

export default function HeroRoles({ roles }) {
  return (
    <ul className="mx-auto flex max-w-lg flex-col gap-2.5 text-left sm:items-center sm:text-center">
      {roles.map((role, index) => (
        <motion.li
          key={role}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 + index * 0.1 }}
          className="flex items-center gap-3 text-slate-600 dark:text-slate-300 sm:justify-center"
        >
          <span className="hidden h-px w-6 shrink-0 bg-gradient-to-r from-indigo-500/60 to-transparent sm:block" />
          <HiShieldCheck
            className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400"
            aria-hidden
          />
          <span
            className={`text-sm leading-snug sm:text-base ${
              index === roles.length - 1
                ? 'font-medium text-indigo-700 dark:text-indigo-300'
                : ''
            }`}
          >
            {role}
          </span>
          <span className="hidden h-px w-6 shrink-0 bg-gradient-to-l from-indigo-500/60 to-transparent sm:block" />
        </motion.li>
      ))}
    </ul>
  )
}
