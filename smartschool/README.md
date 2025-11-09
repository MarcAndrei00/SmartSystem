# SmartSchool Landing Page (Phase 1)

This is the initial marketing / overview landing page for **SmartSchool**, a school management system built with React + Vite and Tailwind CSS.

## Sections Implemented
- Navigation Bar (sticky, mobile responsive)
- Hero Section with typewriter effect
- About Section
- Core Features (cards)
- System Modules Preview
- User Roles Overview
- Testimonials & Benefits
- Contact / Demo Request form (demo only)
- Footer

## Tech Stack
- React 18 + Vite
- Tailwind CSS for styling
- Framer Motion for animations
- react-scroll for smooth anchor navigation
- react-icons for iconography
- react-simple-typewriter for hero text animation

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

## Routes

- `/` — Landing page (sections: Hero, About, Features, Modules, Roles, Testimonials, Contact)
- `/login` — Sign in page
- `/signup` — Account creation page
- `/dashboard` — Protected placeholder page (requires login)

Demo auth uses localStorage and is for demo only. On signup, the user is stored locally; password is kept in plain text for demo purposes only (do not use in production).

## Next Steps (Future Phases)
- Implement authentication (Login / Sign Up functionality)
- Replace placeholder module previews with real screenshots
- Add backend integration (API, database)
- Accessibility & SEO refinements
- Unit / integration tests

## License
Demo / Portfolio use only at this stage.
