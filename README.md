# Bernard Brian Malili — Portfolio

A modern, responsive developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Features

- Sticky navbar with active section highlighting and mobile hamburger menu
- Dark / light theme toggle (saved to localStorage)
- Smooth scrolling and Framer Motion animations
- Glassmorphism UI with gradients and responsive layouts
- Sections: Hero, About, Education, Certifications, Contact, Footer

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customize

- **Hero branding:** Initials and roles are configured in `src/data/profile.js` (`initials`, `heroRoles`).
- **CV download:** Add your resume as `public/cv.pdf`
- **Content:** Edit files in `src/data/`
- **Map:** Replace the map placeholder in `src/components/sections/Contact.jsx`

## Project Structure

```
src/
├── components/   # Layout, sections, and UI components
├── pages/        # Page-level components
├── assets/       # Images and static assets
├── data/         # Site content (profile, education, etc.)
├── hooks/        # Custom React hooks
├── App.jsx
└── main.jsx
```
