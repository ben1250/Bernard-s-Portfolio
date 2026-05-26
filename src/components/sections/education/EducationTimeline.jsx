import { motion } from 'framer-motion'
import { education } from '../../../data/education'
import EducationCard from './EducationCard'

const timelineDot =
  'absolute z-10 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-white bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-500/40 dark:border-slate-900 sm:h-4 sm:w-4'

const timelineLine =
  'pointer-events-none absolute top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/60 via-violet-500/40 to-transparent'

function TimelineRow({ item, index }) {
  const isLeft = index % 2 === 0

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative list-none"
    >
      {/* Desktop: alternating card + centered dot */}
      <div className="relative hidden min-h-[5rem] md:flex md:items-center">
        <span
          className={`${timelineDot} left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`}
          aria-hidden
        />
        <div
          className={`w-full max-w-md md:w-[calc(50%-2rem)] lg:w-[calc(50%-2.5rem)] ${
            isLeft ? 'mr-auto md:pr-4' : 'ml-auto md:pl-4'
          }`}
        >
          <EducationCard item={item} index={index} />
        </div>
      </div>

      {/* Mobile: full-width card with left rail */}
      <div className="relative pl-10 md:hidden">
        <span className={`${timelineDot} left-3 top-8 -translate-x-1/2`} aria-hidden />
        <EducationCard item={item} index={index} />
      </div>
    </motion.li>
  )
}

export default function EducationTimeline() {
  return (
    <div className="relative mx-auto w-full max-w-4xl lg:max-w-5xl">
      {/* Desktop center line */}
      <div
        className={`${timelineLine} left-1/2 hidden -translate-x-1/2 md:block`}
        aria-hidden
      />

      {/* Mobile left line */}
      <div className={`${timelineLine} left-3 md:hidden`} aria-hidden />

      <ol className="relative flex flex-col gap-8 md:gap-10">
        {education.map((item, index) => (
          <TimelineRow key={item.institution} item={item} index={index} />
        ))}
      </ol>
    </div>
  )
}
