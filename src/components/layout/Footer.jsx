import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { profile } from '../../data/profile'

const socialLinks = [
  { href: profile.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, icon: HiMail, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-600 dark:text-slate-400 text-center sm:text-left">
            © {year}{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Bernard Brian Malili
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-xl glass text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
