import SectionHeading from '../ui/SectionHeading'
import EducationTimeline from './education/EducationTimeline'

export default function Education() {
  return (
    <section id="education" className="section-padding overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Education"
          title="Academic Journey"
          subtitle="A foundation built through diverse learning experiences across institutions."
        />

        <EducationTimeline />
      </div>
    </section>
  )
}
