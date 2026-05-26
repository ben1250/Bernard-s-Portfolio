import { motion } from 'framer-motion'

export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-100/40 dark:from-slate-950 dark:via-indigo-950/50 dark:to-slate-950" />

      <motion.div
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #312e81 0%, #4f46e5 30%, #7c3aed 60%, #312e81 100%)',
          backgroundSize: '280% 280%',
        }}
      />

      <div className="absolute inset-0 bg-slate-50/90 dark:bg-slate-950/92 backdrop-blur-3xl" />

      {/* Cyber grid accent */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />

      <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl dark:bg-indigo-600/20" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-600/15" />
      <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
    </div>
  )
}
