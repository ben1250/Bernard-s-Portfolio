import { motion } from 'framer-motion'

export default function GlassCard({
  children,
  className = '',
  hover = true,
  delay = 0,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      className={`glass rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-black/30 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
