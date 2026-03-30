# Design Document: Ushodaya Portfolio

## Overview

A single-page portfolio application for Ushodaya Boddapati, a Full-Stack Developer specializing in AI-driven applications. The app is built with React 18 + Vite 5, styled with Tailwind CSS v3, animated with Framer Motion v11, and uses EmailJS for contact form delivery. The design follows a dark technical aesthetic with glassmorphism card patterns and a cyan/purple accent palette.

The site is a pure client-side SPA — no backend, no routing library needed. All content is static and hardcoded in component data files. The contact form is the only dynamic feature, delegated entirely to EmailJS.

Key design decisions:
- Vite for fast HMR and optimized production builds
- Tailwind CSS utility-first approach avoids custom CSS sprawl
- Framer Motion `whileInView` + `once: true` for performant scroll animations (no IntersectionObserver boilerplate)
- EmailJS client SDK keeps the contact form serverless
- react-typed for the Hero typing animation (lightweight, zero dependencies)

---

## Architecture

The application is a flat component tree rendered from a single `App.jsx` root. There is no client-side router — all sections live on one scrollable page.

```mermaid
graph TD
    A[main.jsx] --> B[App.jsx]
    B --> C[Navbar]
    B --> D[Hero]
    B --> E[About]
    B --> F[Skills]
    B --> G[Experience]
    B --> H[Projects]
    B --> I[Achievements]
    B --> J[Education]
    B --> K[Contact]
    B --> L[Footer]
    B --> M[ScrollToTop]
    K --> N[EmailJS SDK]
```

**Data flow**: Each section component imports its own static data from `src/data/`. No global state manager is needed. The Contact component holds local form state via `useState`. Scroll position is tracked in Navbar and ScrollToTop via `useEffect` + `window.addEventListener('scroll', ...)`.

**Build output**: Vite produces a `dist/` folder with a single `index.html`, hashed JS/CSS bundles, and any static assets (resume PDF, profile image).

---

## Components and Interfaces

### File Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Achievements.jsx
    Education.jsx
    Contact.jsx
    Footer.jsx
    ScrollToTop.jsx
  data/
    skills.js
    experience.js
    projects.js
    achievements.js
  assets/
    profile.jpg
    resume.pdf
  App.jsx
  main.jsx
  index.css
```

### Component Interfaces

Each component is a default-exported React function component with no required props (all data is imported from `src/data/`).

**Navbar**
- Internal state: `scrolled: boolean`, `visible: boolean`, `menuOpen: boolean`
- `scrolled` — true when `window.scrollY > 0` (triggers backdrop blur class)
- `visible` — controlled by scroll direction delta; hides on scroll-down >10px, shows on scroll-up
- `menuOpen` — toggles mobile hamburger menu
- Renders anchor links (`<a href="#section-id">`) for smooth-scroll via CSS

**Hero**
- No state
- Uses `react-typed` `<Typed>` component for cycling role strings
- Profile image wrapped in a `motion.div` with animated gradient border (CSS `@keyframes` or Framer Motion `animate`)
- Two `<a>` / `<button>` CTAs: scroll-to-projects and resume download

**About**
- Internal state: `inView: boolean` (from Framer Motion `useInView` or `whileInView`)
- Stats rendered as `<CountUp>` or a custom `useCountUp` hook triggered on viewport entry
- Two-column grid via Tailwind `md:grid-cols-2`

**Skills**
- No state
- Data: `skills.js` exports array of `{ category: string, items: { label: string, icon: ReactNode }[] }`
- Stagger animation via Framer Motion `variants` with `staggerChildren`

**Experience**
- No state
- Data: `experience.js` exports array of `{ role, org, duration, description, tech[] }`
- Vertical timeline: CSS pseudo-element left border + absolute dot markers

**Projects**
- No state
- Data: `projects.js` exports array of `{ title, description, tech[], github?, demo? }`
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

**Achievements**
- No state
- Data: `achievements.js` exports `{ achievements: [], certifications: [] }`
- Two labeled sub-sections rendered sequentially

**Education**
- No state; single hardcoded entry rendered as a glassmorphism card

**Contact**
- Internal state: `form: { name, email, subject, message }`, `errors: {}`, `status: 'idle' | 'sending' | 'success' | 'error'`
- Calls `emailjs.sendForm(serviceId, templateId, formRef, publicKey)` on valid submit
- Inline validation before submission

**Footer**
- No state; static copyright + social icon links

**ScrollToTop**
- Internal state: `visible: boolean` (true when `window.scrollY > 300`)
- Calls `window.scrollTo({ top: 0, behavior: 'smooth' })` on click

---

## Data Models

### Skill Entry
```ts
interface SkillCategory {
  category: string;           // e.g. "Languages"
  items: SkillItem[];
}

interface SkillItem {
  label: string;              // e.g. "Java"
  icon: React.ReactNode;      // Icon component from react-icons
}
```

### Experience Entry
```ts
interface ExperienceEntry {
  role: string;               // e.g. "Full Stack Java Intern"
  org: string;                // e.g. "Infosys Springboard"
  duration: string;           // e.g. "Jun 2024 – Aug 2024"
  description: string;        // Paragraph text
  tech: string[];             // e.g. ["Spring Boot", "React", "MySQL"]
}
```

### Project Entry
```ts
interface ProjectEntry {
  title: string;
  description: string;
  tech: string[];
  github?: string;            // URL, optional
  demo?: string;              // URL, optional
}
```

### Achievement Entry
```ts
interface AchievementEntry {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface CertificationEntry {
  title: string;
  issuer: string;
  icon?: React.ReactNode;
}
```

### Contact Form State
```ts
interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';
```

### Design Token Reference
```ts
const tokens = {
  bg:        '#0a0a0f',
  surface:   '#111827',
  border:    '#1f2937',
  primary:   '#06b6d4',   // cyan
  secondary: '#7c3aed',   // purple
  textPrimary: '#f1f5f9',
  textMuted:   '#94a3b8',
};
```

---


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Section Order in DOM

*For any* rendered instance of the Portfolio_App, querying all top-level section elements by their `id` attributes should return them in the order: `hero`, `about`, `skills`, `experience`, `projects`, `achievements`, `education`, `contact` — matching the specified render sequence.

**Validates: Requirements 1.3**

---

### Property 2: Navbar Visibility Round-Trip

*For any* scroll position where the user has scrolled down more than 10px from the previous position, the Navbar should be hidden (translated out of view); and for any subsequent scroll-up event, the Navbar should become visible again — restoring its original state.

**Validates: Requirements 2.5, 2.6**

---

### Property 3: Stats Counter Reaches Target Value

*For any* Stats_Counter element with a target numeric value, after the count-up animation completes, the displayed value should equal the target value (e.g., 4 for "4+ Projects", 8.88 for "8.88 CGPA").

**Validates: Requirements 4.4**

---

### Property 4: Every Skill Badge Renders Icon and Label

*For any* skill item in the skills data, the rendered badge component should contain both a non-empty label text and a rendered icon element.

**Validates: Requirements 5.2**

---

### Property 5: All Required Skills Present in Correct Categories

*For any* required skill entry specified in the requirements (e.g., "Java" in "Languages", "React" in "Frontend"), the skills data should contain that entry under the correct category, and the rendered Skills section should display it.

**Validates: Requirements 5.5**

---

### Property 6: Every Experience Entry Displays Its Duration

*For any* experience entry in the experience data, the rendered Experience section should display the `duration` field as visible text.

**Validates: Requirements 6.4**

---

### Property 7: Every Project External Link Opens in a New Tab

*For any* project entry that has a `github` or `demo` URL, the rendered anchor element for that link should have `target="_blank"` and `rel="noopener noreferrer"`.

**Validates: Requirements 7.5, 7.6**

---

### Property 8: All Card Components Have Glassmorphism Classes

*For any* card component rendered in the Projects, Education, Achievements, or Certifications sections, the root element of that card should have the Tailwind classes `bg-white/5`, `backdrop-blur`, and `border border-white/10` (or equivalent CSS values).

**Validates: Requirements 7.2, 9.2, 13.3**

---

### Property 9: Every Achievement Entry Renders Title, Description, and Icon

*For any* achievement entry in the achievements data, the rendered component should display a non-empty title, a non-empty description, and a rendered icon element.

**Validates: Requirements 8.3**

---

### Property 10: Form Validation Shows Errors for Each Empty Required Field

*For any* subset of the four required contact form fields (Name, Email, Subject, Message) that are left empty on submission, the form should display an inline validation error message for each empty field and should not call the EmailJS send function.

**Validates: Requirements 10.5**

---

### Property 11: All Footer Social Links Open in a New Tab

*For any* social link rendered in the Footer, the anchor element should have `target="_blank"` and `rel="noopener noreferrer"`.

**Validates: Requirements 11.3**

---

### Property 12: ScrollToTop Visibility Matches Scroll Position Threshold

*For any* scroll position greater than 300px, the ScrollToTop button should be visible; and for any scroll position of 300px or less, the ScrollToTop button should be hidden.

**Validates: Requirements 12.3, 12.4**

---

## Error Handling

### Contact Form Errors

- **Validation errors** (empty fields, invalid email format): Caught client-side before any network call. Each field displays an inline error message below the input. The submit button remains enabled so the user can correct and resubmit.
- **EmailJS send failure** (network error, service misconfiguration): The `emailjs.send` promise rejection is caught in a `.catch()` handler. The form sets `status = 'error'` and renders a dismissible error banner: "Message could not be sent. Please try again or email directly."
- **EmailJS success**: `status = 'success'` renders a success message and resets the form fields.

### Asset Loading Errors

- Profile image: Wrapped with an `onError` handler that falls back to a CSS-only avatar placeholder (initials "UB" on a gradient background).
- Resume PDF link: Opens in a new tab; if the file is missing, the browser handles the 404 natively.

### Scroll Event Errors

- Navbar and ScrollToTop attach `scroll` listeners in `useEffect` with cleanup (`removeEventListener`) on unmount to prevent memory leaks.
- No error boundary needed for scroll handlers — they are pure DOM reads with no async operations.

### General

- A top-level React Error Boundary wraps `<App />` in `main.jsx` to catch unexpected render errors and display a minimal fallback UI rather than a blank page.

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required. They are complementary:
- Unit tests verify specific examples, integration points, and error conditions.
- Property-based tests verify universal invariants across many generated inputs.

### Tooling

| Purpose | Library |
|---|---|
| Test runner | Vitest |
| Component rendering | @testing-library/react |
| Property-based testing | fast-check |
| DOM matchers | @testing-library/jest-dom |
| EmailJS mock | vi.mock('emailjs-com') |

### Unit Tests (specific examples and edge cases)

- App renders all 8 section IDs in the DOM
- Navbar renders logo text `<Ushodaya />`
- Navbar renders all 7 navigation links
- Hamburger menu renders all links when `menuOpen = true`
- Hero renders "Ushodaya Boddapati" heading
- Hero renders both CTA buttons with correct labels
- Hero renders 3 social icon links with correct hrefs
- About renders all 4 stat labels
- Skills renders all 6 category headings
- Experience renders Infosys Springboard entry
- Projects renders all 4 required project titles
- Achievements renders both sub-section headings
- Certifications renders all 3 entries with issuer names
- Education renders correct degree, institution, duration, CGPA
- Contact renders all 4 form fields and submit button
- Contact renders email, LinkedIn, GitHub info cards
- Contact calls emailjs.send with correct data on valid submit
- Contact shows error banner when emailjs.send rejects
- Footer renders copyright text with current year
- Footer renders 3 social links
- ScrollToTop calls window.scrollTo({ top: 0, behavior: 'smooth' }) on click
- Root element has background color `#0a0a0f`

### Property-Based Tests (fast-check, minimum 100 iterations each)

Each property test is tagged with a comment referencing the design property it validates.
Tag format: `// Feature: ushodaya-portfolio, Property {N}: {property_text}`

**Property 1 — Section Order**
Generate: N/A (deterministic render)
Assert: querying section IDs returns them in the specified order
`// Feature: ushodaya-portfolio, Property 1: Section order in DOM`

**Property 2 — Navbar Visibility Round-Trip**
Generate: random sequence of scroll-down deltas (>10px) followed by scroll-up events
Assert: after scroll-down the navbar has hidden class; after scroll-up it does not
`// Feature: ushodaya-portfolio, Property 2: Navbar visibility round-trip`

**Property 3 — Stats Counter Reaches Target**
Generate: random positive numeric target values
Assert: after animation completes, displayed value equals target
`// Feature: ushodaya-portfolio, Property 3: Stats counter reaches target value`

**Property 4 — Skill Badge Has Icon and Label**
Generate: random SkillItem objects `{ label: string, icon: ReactNode }`
Assert: rendered badge contains non-empty label text and an icon element
`// Feature: ushodaya-portfolio, Property 4: Every skill badge renders icon and label`

**Property 5 — Required Skills in Correct Categories**
Generate: N/A (deterministic data check)
Assert: for each required (category, skill) pair, the skills data contains it
`// Feature: ushodaya-portfolio, Property 5: All required skills present in correct categories`

**Property 6 — Experience Entry Shows Duration**
Generate: random ExperienceEntry objects with non-empty duration strings
Assert: rendered entry contains the duration text
`// Feature: ushodaya-portfolio, Property 6: Every experience entry displays its duration`

**Property 7 — Project External Links Open in New Tab**
Generate: random ProjectEntry objects with optional github/demo URLs
Assert: any rendered link for github/demo has target="_blank" and rel="noopener noreferrer"
`// Feature: ushodaya-portfolio, Property 7: Every project external link opens in a new tab`

**Property 8 — Card Components Have Glassmorphism Classes**
Generate: random project/achievement/certification data entries
Assert: rendered card root element has bg-white/5, backdrop-blur, border border-white/10 classes
`// Feature: ushodaya-portfolio, Property 8: All card components have glassmorphism classes`

**Property 9 — Achievement Entry Renders Title, Description, Icon**
Generate: random AchievementEntry objects
Assert: rendered entry contains non-empty title, description, and an icon element
`// Feature: ushodaya-portfolio, Property 9: Every achievement entry renders title, description, and icon`

**Property 10 — Form Validation for Empty Fields**
Generate: random subsets of the four required fields left empty
Assert: for each empty field, an error message is displayed; emailjs.send is not called
`// Feature: ushodaya-portfolio, Property 10: Form validation shows errors for each empty required field`

**Property 11 — Footer Social Links Open in New Tab**
Generate: N/A (deterministic render)
Assert: all footer anchor elements have target="_blank" and rel="noopener noreferrer"
`// Feature: ushodaya-portfolio, Property 11: All footer social links open in a new tab`

**Property 12 — ScrollToTop Visibility Threshold**
Generate: random scroll positions (integers 0–5000)
Assert: visible iff scrollY > 300
`// Feature: ushodaya-portfolio, Property 12: ScrollToTop visibility matches scroll position threshold`
