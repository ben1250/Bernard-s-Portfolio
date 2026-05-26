import { motion } from 'framer-motion'

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="text-center mb-14 md:mb-16"
    >
      <span className="inline-block font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400 tracking-wider uppercase mb-3">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
