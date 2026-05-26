import {
  FaCertificate,
  FaLanguage,
  FaLaptopCode,
  FaBrain,
  FaMicrosoft,
} from 'react-icons/fa'
import { SiGoogle } from 'react-icons/si'

export const certifications = [
  {
    title: 'IELTS Certification',
    issuer: 'British Council',
    icon: FaLanguage,
    accent: 'from-rose-500 to-pink-600',
  },
  {
    title: 'ICDL Certificate',
    issuer: 'Computer Packages',
    icon: FaLaptopCode,
    accent: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Beginner Python Certificate',
    issuer: 'DevTown',
    icon: FaCertificate,
    accent: 'from-yellow-500 to-orange-600',
  },
  {
    title: 'Machine Learning Certificate',
    issuer: 'Microsoft — DevTown',
    icon: FaMicrosoft,
    accent: 'from-sky-500 to-blue-700',
  },
  {
    title: 'Machine Learning Certificate',
    issuer: 'Google — DevTown',
    icon: SiGoogle,
    accent: 'from-red-500 to-amber-500',
  },
  {
    title: 'Machine Learning Certificate',
    issuer: 'DevTown',
    icon: FaBrain,
    accent: 'from-violet-500 to-indigo-600',
  },
]
