import HeroBackground from './hero/HeroBackground'
import HeroCard from './hero/HeroCard'
import { HeroFloatingSocial } from './hero/HeroSocial'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-5rem)] items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28 md:pt-24"
    >
      <HeroBackground />
      <HeroFloatingSocial />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl justify-center">
        <HeroCard />
      </div>
    </section>
  )
}
