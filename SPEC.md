# Portafolio - Alejandro Ramirez

## 1. Project Overview

- **Project name**: Portafolio Backend Developer
- **Type**: Personal portfolio website
- **Core functionality**: Showcase skills, projects, and experience as a backend developer
- **Target users**: Recruiters, potential clients, fellow developers

## 2. UI/UX Specification

### Layout Structure

- **Single page** with scroll sections
- **Sections**: Navbar (fixed), Hero, About, Tech Stack, Projects, Contact, Footer
- **Responsive breakpoints**:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

### Visual Design

#### Color Palette
- **Background**: `#0a0a0a` (near black)
- **Surface**: `#171717` (dark gray cards)
- **Primary**: `#22c55e` (green-500 - accent)
- **Secondary**: `#3b82f6` (blue-500)
- **Text Primary**: `#fafafa` (zinc-50)
- **Text Secondary**: `#a1a1aa` (zinc-400)
- **Border**: `#27272a` (zinc-800)

#### Typography
- **Headings**: `JetBrains Mono` (monospace, tech feel)
- **Body**: `Inter` (clean, readable)
- **Hero title**: 4rem (64px) desktop, 2.5rem mobile
- **Section titles**: 2.5rem (40px)
- **Body text**: 1rem (16px)

#### Spacing
- Section padding: 6rem vertical, 1.5rem horizontal
- Card padding: 1.5rem
- Gap between elements: 1rem - 2rem

### Components

#### Navbar
- Fixed top, blur backdrop
- Logo/name on left: "AR"
- Links on right: About, Skills, Projects, Contact
- Hover: green underline animation

#### Hero Section
- Full viewport height (100vh)
- Name: "Alejandro Ramirez"
- Subtitle: "Backend Developer"
- Brief tagline about specialization
- CTA buttons: "View Projects" (primary), "Contact Me" (outline)
- Subtle code snippet decoration

#### About Section
- Profile description
- Brief CV summary (experience, education)
- Profile image or avatar placeholder

#### Tech Stack Section
- Grid of tech badges/icons
- Technologies: Node.js, Express, Python, Django, NestJS, JavaScript, TypeScript, MongoDB, PostgreSQL, SQL, Git, Docker
- Hover effect: scale + glow

#### Projects Section
- Grid of project cards (2 columns desktop, 1 mobile)
- Each card: title, description, tech stack tags, GitHub link, live demo link (if available)
- Hover: subtle lift + border glow

#### Contact Section
- Simple contact info
- Email link
- Social links: GitHub, LinkedIn
- Optional: Simple contact form (Netlify Forms)

#### Footer
- Copyright
- Social links
- "Built with Next.js"

### Animations

- Page load: fade-in stagger (sections appear one by one)
- Scroll: subtle fade-up on section entry
- Hover: 0.2s ease transitions
- Navbar: backdrop blur on scroll

## 3. Functionality Specification

### Core Features
1. Responsive single-page layout
2. Smooth scroll navigation
3. Project showcase with links
4. Tech stack visualization
5. Contact information with social links

### User Interactions
- Click nav links → smooth scroll to section
- Hover cards → visual feedback
- Click social links → open in new tab

### Data
- Static content (no CMS)
- Projects data in separate config file
- Tech stack as array

## 4. Acceptance Criteria

- [ ] Page loads without errors
- [ ] All sections visible and properly styled
- [ ] Responsive on mobile, tablet, desktop
- [ ] Navigation works with smooth scroll
- [ ] All external links work
- [ ] No console errors
- [ ] Lighthouse performance > 90

## 5. Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (JetBrains Mono, Inter)
- **Icons**: Lucide React
- **Animations**: CSS transitions + Framer Motion (optional)
- **Deployment**: Vercel (recommended) or Netlify
