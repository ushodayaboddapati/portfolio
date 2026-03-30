# Implementation Plan: Ushodaya Portfolio

## Overview

Build a React + Vite SPA for Ushodaya Boddapati's portfolio. All content is static, sourced from `src/data/` files. The contact form uses EmailJS. Animations use Framer Motion. Tests use Vitest + @testing-library/react + fast-check.

## Tasks

- [x] 1. Project scaffolding and configuration
  - Bootstrap Vite + React project, install all dependencies: tailwindcss, framer-motion, react-typed, emailjs-com, react-icons, vitest, @testing-library/react, @testing-library/jest-dom, fast-check
  - Configure Tailwind CSS (`tailwind.config.js`, `postcss.config.js`)
  - Set global CSS: `scroll-behavior: smooth`, background `#0a0a0f`, Inter + JetBrains Mono font imports
  - Configure Vitest in `vite.config.js` with jsdom environment and `@testing-library/jest-dom` setup file
  - Create directory structure: `src/components/`, `src/data/`, `src/assets/`
  - _Requirements: 1.1, 1.2, 1.5, 13.1, 13.2_

- [x] 2. Static data files
  - [x] 2.1 Create `src/data/skills.js` with all six categories and required skill entries
    - Export array of `{ category, items: [{ label, icon }] }` matching Requirements 5.5
    - _Requirements: 5.1, 5.5_
  - [x] 2.2 Create `src/data/experience.js` with Infosys Springboard entry
    - Export array of `{ role, org, duration, description, tech[] }`
    - _Requirements: 6.2, 6.4_
  - [x] 2.3 Create `src/data/projects.js` with all four required projects
    - Export array of `{ title, description, tech[], github?, demo? }`
    - _Requirements: 7.3_
  - [x] 2.4 Create `src/data/achievements.js` with achievements and certifications arrays
    - Export `{ achievements: [], certifications: [] }` matching Requirements 8.2, 8.4
    - _Requirements: 8.2, 8.4_

- [x] 3. App shell and root setup
  - [x] 3.1 Create `src/main.jsx` with React Error Boundary wrapping `<App />`
    - _Requirements: 1.1_
  - [x] 3.2 Create `src/App.jsx` rendering all sections in order: Navbar, Hero, About, Skills, Experience, Projects, Achievements, Education, Contact, Footer, ScrollToTop
    - Each section wrapped in a `<section id="...">` with the correct id
    - _Requirements: 1.3_
  - [ ]* 3.3 Write unit test: App renders all 8 section IDs in the DOM
    - _Requirements: 1.3_
  - [ ]* 3.4 Write property test for section order in DOM
    - **Property 1: Section Order in DOM**
    - **Validates: Requirements 1.3**
    - `// Feature: ushodaya-portfolio, Property 1: Section order in DOM`

- [x] 4. Navbar component
  - [x] 4.1 Create `src/components/Navbar.jsx`
    - Fixed top, `backdrop-blur`, semi-transparent surface; logo `<Ushodaya />` in JetBrains Mono cyan
    - 7 nav links with smooth-scroll anchors
    - Scroll direction tracking via `useEffect` + `window.addEventListener('scroll')` — hide on scroll-down >10px, show on scroll-up
    - Hamburger menu for viewports < 768px with full dropdown
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8_
  - [ ]* 4.2 Write unit tests for Navbar
    - Logo text renders, all 7 nav links render, hamburger menu shows links when open
    - _Requirements: 2.2, 2.3, 2.8_
  - [ ]* 4.3 Write property test for Navbar visibility round-trip
    - **Property 2: Navbar Visibility Round-Trip**
    - **Validates: Requirements 2.5, 2.6**
    - `// Feature: ushodaya-portfolio, Property 2: Navbar visibility round-trip`

- [x] 5. Hero section
  - [x] 5.1 Create `src/components/Hero.jsx`
    - Full `100vh`, name heading, `<Typed>` cycling roles, two CTA buttons, 3 social icon links
    - Animated profile image with glowing cyan/purple border
    - Decorative gradient/particle background
    - Framer Motion fade-in + slide-up entrance on mount
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_
  - [ ]* 5.2 Write unit tests for Hero
    - Renders name heading, both CTA buttons, 3 social icon links with correct hrefs
    - _Requirements: 3.2, 3.4, 3.5_

- [x] 6. About section
  - [x] 6.1 Create `src/components/About.jsx`
    - Two-column layout (`md:grid-cols-2`), bio paragraph, 4 Stats_Counter elements
    - Custom `useCountUp` hook or count-up animation triggered by `useInView`
    - Framer Motion `whileInView` + `once: true`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  - [ ]* 6.2 Write unit test: About renders all 4 stat labels
    - _Requirements: 4.3_
  - [ ]* 6.3 Write property test for Stats Counter reaching target value
    - **Property 3: Stats Counter Reaches Target Value**
    - **Validates: Requirements 4.4**
    - `// Feature: ushodaya-portfolio, Property 3: Stats counter reaches target value`

- [x] 7. Skills section
  - [x] 7.1 Create `src/components/Skills.jsx`
    - 6 category headings, pill badges with icon + label, hover glow effect
    - Framer Motion stagger pop-in animation via `variants` + `staggerChildren`
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  - [ ]* 7.2 Write unit test: Skills renders all 6 category headings
    - _Requirements: 5.1_
  - [ ]* 7.3 Write property test for skill badge rendering icon and label
    - **Property 4: Every Skill Badge Renders Icon and Label**
    - **Validates: Requirements 5.2**
    - `// Feature: ushodaya-portfolio, Property 4: Every skill badge renders icon and label`
  - [ ]* 7.4 Write property test for required skills in correct categories
    - **Property 5: All Required Skills Present in Correct Categories**
    - **Validates: Requirements 5.5**
    - `// Feature: ushodaya-portfolio, Property 5: All required skills present in correct categories`

- [x] 8. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Experience section
  - [x] 9.1 Create `src/components/Experience.jsx`
    - Vertical timeline with connecting line and dot markers (CSS pseudo-elements)
    - Infosys Springboard entry with role, org, duration, description, tech tags
    - Framer Motion `whileInView` slide-in from left
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [ ]* 9.2 Write unit test: Experience renders Infosys Springboard entry
    - _Requirements: 6.2_
  - [ ]* 9.3 Write property test for experience entry displaying duration
    - **Property 6: Every Experience Entry Displays Its Duration**
    - **Validates: Requirements 6.4**
    - `// Feature: ushodaya-portfolio, Property 6: Every experience entry displays its duration`

- [x] 10. Projects section
  - [x] 10.1 Create `src/components/Projects.jsx`
    - Responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
    - Glassmorphism cards (`bg-white/5 backdrop-blur border border-white/10`)
    - All 4 projects with title, description, tech tags, optional GitHub/demo links with `target="_blank" rel="noopener noreferrer"`
    - Framer Motion stagger fade-up `whileInView`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_
  - [ ]* 10.2 Write unit test: Projects renders all 4 project titles
    - _Requirements: 7.3_
  - [ ]* 10.3 Write property test for project external links opening in new tab
    - **Property 7: Every Project External Link Opens in a New Tab**
    - **Validates: Requirements 7.5, 7.6**
    - `// Feature: ushodaya-portfolio, Property 7: Every project external link opens in a new tab`
  - [ ]* 10.4 Write property test for card glassmorphism classes
    - **Property 8: All Card Components Have Glassmorphism Classes**
    - **Validates: Requirements 7.2, 9.2, 13.3**
    - `// Feature: ushodaya-portfolio, Property 8: All card components have glassmorphism classes`

- [x] 11. Achievements & Certifications section
  - [x] 11.1 Create `src/components/Achievements.jsx`
    - Two labeled sub-sections: "Achievements" and "Certifications"
    - Achievements: 4 entries with title, description, icon
    - Certifications: 3 entries with title and issuer name
    - Glassmorphism cards, Framer Motion `whileInView` + `once: true`
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  - [ ]* 11.2 Write unit tests for Achievements
    - Both sub-section headings render, all 3 certification entries with issuer names
    - _Requirements: 8.1, 8.4_
  - [ ]* 11.3 Write property test for achievement entry rendering title, description, and icon
    - **Property 9: Every Achievement Entry Renders Title, Description, and Icon**
    - **Validates: Requirements 8.3**
    - `// Feature: ushodaya-portfolio, Property 9: Every achievement entry renders title, description, and icon`

- [x] 12. Education section
  - [x] 12.1 Create `src/components/Education.jsx`
    - Single glassmorphism card: B.Tech CSE, Shri Vishnu Engineering College for Women, 2022–2026, CGPA 8.88
    - Framer Motion `whileInView` + `once: true`
    - _Requirements: 9.1, 9.2, 9.3_
  - [ ]* 12.2 Write unit test: Education renders correct degree, institution, duration, CGPA
    - _Requirements: 9.1_

- [x] 13. Contact section
  - [x] 13.1 Create `src/components/Contact.jsx`
    - Two-column layout (`md:grid-cols-2`), contact info cards (email, LinkedIn, GitHub)
    - Form with Name, Email, Subject, Message fields and Submit button
    - Local state: `form`, `errors`, `status`
    - Client-side validation before submit — inline error per empty field
    - EmailJS send on valid submit; success/error status banners
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6_
  - [ ]* 13.2 Write unit tests for Contact
    - All 4 form fields and submit button render; email/LinkedIn/GitHub info cards render
    - emailjs.send called with correct data on valid submit
    - Error banner shown when emailjs.send rejects
    - _Requirements: 10.2, 10.3, 10.4, 10.6_
  - [ ]* 13.3 Write property test for form validation showing errors for empty fields
    - **Property 10: Form Validation Shows Errors for Each Empty Required Field**
    - **Validates: Requirements 10.5**
    - `// Feature: ushodaya-portfolio, Property 10: Form validation shows errors for each empty required field`

- [x] 14. Footer component
  - [x] 14.1 Create `src/components/Footer.jsx`
    - Copyright notice with current year, 3 social icon links (GitHub, LinkedIn, Email)
    - All anchors: `target="_blank" rel="noopener noreferrer"`
    - _Requirements: 11.1, 11.2, 11.3_
  - [ ]* 14.2 Write unit tests for Footer
    - Copyright text with current year renders, 3 social links render
    - _Requirements: 11.1, 11.2_
  - [ ]* 14.3 Write property test for footer social links opening in new tab
    - **Property 11: All Footer Social Links Open in a New Tab**
    - **Validates: Requirements 11.3**
    - `// Feature: ushodaya-portfolio, Property 11: All footer social links open in a new tab`

- [x] 15. ScrollToTop component
  - [x] 15.1 Create `src/components/ScrollToTop.jsx`
    - Fixed bottom-right, cyan accent, visible only when `scrollY > 300`
    - `window.scrollTo({ top: 0, behavior: 'smooth' })` on click
    - `useEffect` scroll listener with cleanup on unmount
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_
  - [ ]* 15.2 Write unit test: ScrollToTop calls window.scrollTo on click
    - _Requirements: 12.5_
  - [ ]* 15.3 Write property test for ScrollToTop visibility threshold
    - **Property 12: ScrollToTop Visibility Matches Scroll Position Threshold**
    - **Validates: Requirements 12.3, 12.4**
    - `// Feature: ushodaya-portfolio, Property 12: ScrollToTop visibility matches scroll position threshold`

- [x] 16. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests use fast-check with minimum 100 iterations each; tag format: `// Feature: ushodaya-portfolio, Property {N}: {text}`
- Unit tests and property tests are complementary — both are required for full coverage
- EmailJS credentials (serviceId, templateId, publicKey) should be stored in `.env` as `VITE_EMAILJS_*` variables
