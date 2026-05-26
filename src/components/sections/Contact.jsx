import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa'
import { HiMail, HiLocationMarker } from 'react-icons/hi'
import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

const contactCards = [
  {
    icon: FaPhone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone}`,
  },
  {
    icon: HiMail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'bernard-malili',
    href: profile.linkedin,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'ben1250',
    href: profile.github,
  },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required'
  if (!values.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!values.message.trim()) errors.message = 'Message is required'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setSubmitted(true)
    setForm(initialForm)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? 'border-red-500 focus:ring-red-500/30'
        : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/40 focus:border-indigo-500'
    }`

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          subtitle="Have a project in mind or want to connect? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactCards.map((card, i) => {
                const Icon = card.icon
                return (
                  <motion.a
                    key={card.label}
                    href={card.href}
                    target={card.label === 'Phone' || card.label === 'Email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="glass rounded-2xl p-5 block group hover:shadow-lg hover:shadow-indigo-500/10 transition-shadow"
                  >
                    <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      {card.label}
                    </p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                      {card.value}
                    </p>
                  </motion.a>
                )
              })}
            </div>

            <GlassCard hover={false} className="p-0 overflow-hidden h-48 sm:h-56">
              <div className="relative w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <HiLocationMarker className="w-12 h-12 text-slate-400 dark:text-slate-600" />
                <p className="absolute bottom-4 left-4 right-4 text-center text-sm text-slate-500 dark:text-slate-400 glass rounded-lg py-2 px-3">
                  Map placeholder — add your location embed here
                </p>
              </div>
            </GlassCard>
          </div>

          <GlassCard hover={false} className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass('name')}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass('email')}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass('subject')}
                  placeholder="Optional subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass('message')} resize-none`}
                  placeholder="Your message..."
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 transition-all"
              >
                Send Message
              </motion.button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium"
                >
                  Thank you! Your message has been sent successfully.
                </motion.p>
              )}
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
