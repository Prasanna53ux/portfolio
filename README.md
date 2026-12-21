# Editorial Portfolio Template

A reusable, editorial-grade personal portfolio template built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

All personal details, projects, experience, education, skills, achievements, and links live in a single strongly typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts). The sample content is intentionally neutral and clearly marked as editable placeholders.

---

## Features

- Warm archival off-white light theme and deep obsidian dark theme with CSS custom properties and `localStorage` persistence (plus `prefers-color-scheme` fallback)
- Swiss/editorial typographic hierarchy with hairline rules, generous whitespace, and a single muted terracotta accent
- Responsive layout verified across mobile (`375px`), tablet (`768px`), and desktop (`1440px`)
- Sticky navigation with active-section tracking, smooth section scrolling, keyboard-accessible mobile drawer, resume link, and theme switch
- Featured project showcase with larger asymmetric layouts and dedicated case study detail pages (`/projects/:slug`)
- Automatic hiding of missing GitHub, live demo, social, and evidence links
- Chronological experience ledger, education section, domain-grouped skills (no arbitrary percentage bars), achievements, and working `mailto:` contact section with clipboard copy
- Accessibility basics: semantic landmarks, skip link, clear `:focus-visible` outlines, WCAG-minded contrast, and `prefers-reduced-motion` support
- SEO fundamentals: page title, meta description, Open Graph metadata, Twitter card tags, and SVG favicon

---

## Installation

Requires **Node.js 18+** and **npm**.

```bash
npm install
```

---

## Local Development

Start the Vite dev server:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

---

## Editing Personal Details

Open [`src/data/portfolio.ts`](src/data/portfolio.ts) and update the `portfolioData` object:

- **`profile`**: Update `wordmark`, `fullName`, `role`, `tagline`, `shortIntro`, `location`, `email`, `resumeUrl`, `availability`, `about`, and `socials`.
- **`experience`**: Add or remove chronological roles, responsibilities, and verified outcomes. Provide an `organizationLogo` URL or keep the clean `organizationMonogram` fallback.
- **`education`**: Update institution, degree, years, relevant coursework, and optional honors.
- **`skills`**: Add items assigned to one of the six categories (`Programming Languages`, `Frontend`, `Backend`, `AI and Machine Learning`, `Cloud and DevOps`, `Tools and Technologies`).
- **`achievements`**: Add awards, certifications, hackathons, competitions, or publications with optional `evidenceUrl` links. Leave `evidenceUrl` empty (`""`) to omit the link.
- **`socials`**: Leave `url` empty (`""`) for any social link you want hidden.

Also update the fallback `<title>` and Open Graph meta tags in [`index.html`](index.html) so link previews match your name and domain.

---

## Adding Projects

Append a new entry to `portfolioData.projects` in [`src/data/portfolio.ts`](src/data/portfolio.ts):

```ts
{
  slug: 'my-project-slug',
  title: 'My Project Title',
  year: '2026',
  category: 'Full-Stack Engineering',
  featured: true, // true renders the larger editorial feature layout
  roleLabel: 'Solo Developer',
  timeline: 'Jan 2026 — Mar 2026',
  shortDescription: 'Concise summary of the project.',
  problemSolved: 'The concrete problem this project addressed.',
  keyFeatures: [
    'First key feature',
    'Second key feature',
  ],
  architectureNotes: 'Optional technical architecture commentary.',
  techStack: ['React', 'TypeScript', 'PostgreSQL'],
  image: '/images/my-project.jpg',
  imageAlt: 'Accessible description of the project visual',
  githubUrl: 'https://github.com/your-username/my-project', // optional
  liveDemoUrl: 'https://my-project.example.com', // optional
  hasCaseStudy: true, // true enables /projects/my-project-slug
}
```

Any empty `githubUrl` or `liveDemoUrl` automatically hides its corresponding button.

---

## Updating Images

1. Place your images inside `public/images/` (JPG, PNG, or WebP).
2. Recommended aspect ratios:
   - Profile portrait (`profileImage`): `1:1` square
   - Project visuals (`image`): `16:10` or `16:9` widescreen
3. Update the paths in `src/data/portfolio.ts` (for example `/images/project-atlas.jpg`).
4. To remove the hero portrait completely, set `profileImage: undefined` in `src/data/portfolio.ts`.

---

## Adding a Resume

Replace `public/resume.pdf` with your actual PDF resume (keeping the filename `resume.pdf`), or update `profile.resumeUrl` in `src/data/portfolio.ts`. Set `resumeUrl: ""` to hide the Resume button from the header.

---

## Production Build

Run TypeScript verification and build the production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run type checking without emitting files:

```bash
npm run lint
```

---

## Netlify Deployment

This project includes [`netlify.toml`](netlify.toml) and [`public/_redirects`](public/_redirects) so direct visits and refreshes on `/projects/:slug` serve `index.html` cleanly.

1. Push your repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project → GitHub** and select the `portfolio` repository.
3. Netlify auto-reads `netlify.toml`:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Click **Deploy site**.

## Vercel Deployment

This template includes a [`vercel.json`](vercel.json) rewrite rule so direct visits to `/projects/:slug` serve `index.html` cleanly.

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel dashboard.
3. Vercel auto-detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy. No environment variables or paid APIs are required.

---

## Project Structure

```text
public/
  favicon.svg
  resume.pdf
  images/
src/
  components/     Reusable UI primitives (Navbar, Footer, Button, ProjectCard, ...)
  sections/       Page sections (Hero, About, Projects, Experience, Education, Skills, Achievements, Contact)
  pages/          HomePage and ProjectDetailPage
  data/
    portfolio.ts  Single source of truth for all editable content & TypeScript interfaces
  hooks/          useTheme, useActiveSection, useReveal
  styles/
    tokens.css    Light & dark CSS variables
    index.css     Tailwind v4 entry, base rules, reduced-motion support
  App.tsx         Client-side History API routing and layout shell
  main.tsx        Application entry point
```
