import {
  SiReact,
  SiTailwindcss,
  SiPython,
  SiJavascript,
  SiGithub,
} from 'react-icons/si'
import { FaBrain, FaPuzzlePiece, FaFileExcel, FaHtml5, FaCss3Alt } from 'react-icons/fa'

/** Core skills displayed prominently at the top of the skills section */
export const featuredSkills = [
  { name: 'HTML', icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS', icon: FaCss3Alt, color: 'text-blue-500' },
  { name: 'Python', icon: SiPython, color: 'text-yellow-500' },
  { name: 'Excel', icon: FaFileExcel, color: 'text-emerald-600' },
]

/** Additional technical skills */
export const skills = [
  { name: 'React.js', icon: SiReact, color: 'text-cyan-500' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-sky-400' },
  { name: 'Machine Learning', icon: FaBrain, color: 'text-violet-500' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-amber-400' },
  { name: 'Git & GitHub', icon: SiGithub, color: 'text-slate-300' },
  { name: 'Problem Solving', icon: FaPuzzlePiece, color: 'text-emerald-500' },
]
