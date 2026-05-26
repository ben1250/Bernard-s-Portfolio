import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="w-14 h-14 rounded-full border-2 border-indigo-500/30 border-t-indigo-400"
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 font-mono text-sm text-slate-400 tracking-widest uppercase"
          >
            Loading portfolio
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '8rem' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
