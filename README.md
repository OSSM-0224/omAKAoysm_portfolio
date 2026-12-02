<div align="center">

# ⚡ OM (OYSM) — Developer Portfolio

### Builder of things that ship.

*A terminal-meets-3D-studio portfolio for a full-stack & mobile developer.*

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black)

**[🌐 Live Demo](#)** · **[📂 Case Studies](#-selected-work)** · **[📬 Contact](#-process-contact--footer)**

<br/>

| 🗂️ **12** | 📱 **3** | 🧩 **5** |
|:---:|:---:|:---:|
| Case studies | Mobile apps | Service capabilities |

</div>

---

## 📑 Table of Contents

- [About](#-about)
- [Design System](#-design-system)
- [Experience](#-experience)
- [Tech Stack](#-tech-stack)
- [Run Locally](#-run-locally)
- [Project Structure](#-project-structure)
- [Editing Content](#-editing-content)
- [Motion & Accessibility](#-motion--accessibility)
- [Build & Deploy](#-build--deploy)
- [Pre-Deploy Checklist](#-pre-deploy-checklist)

---

## 👋 About

An interactive portfolio for **Om ("OYSM")**, a full-stack web developer and mobile app engineer. It pairs production case studies with a unique interface: a live portrait scanner, a draggable 3D smartphone showcase, an inspectable services stack, and a skills matrix tied to shipped work.

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| ⚫ **Void Black** | `#030303` | Background |
| 🟠 **Neon Orange** | `#ff7900` | Accent, glow, CTAs |
| ⚪ **Warm White** | `#f4f1ea` | Text |

| Font | Role |
|---|---|
| **Syne** | Display type |
| **Space Grotesk** | UI copy |
| **JetBrains Mono** | Terminal language |

---

## ✨ Experience

### 🚀 Hero — *"Builder of things that ship"*

- Cycling terminal role line across full-stack, mobile, real-time, and shipping
- Magnetic, pointer-lit CTAs with a scanner sweep and a quiet tertiary action
- **`PortraitScanner`** — pointer-tracked light and tilt, scan sweep, corner brackets, and click-to-decode **ASCII rendering** of the portrait
- `DataRain` canvas background, status rail, and boot sequence

### 🧑‍💻 About — Architect profile

- Scroll-driven word reveal across a short biography
- Production markers and capability stats beside the narrative

### 📱 Mobile Apps — 3D phone showcase

- Procedural titanium phone rendered with **Three.js**
- App screenshots mapped directly onto the phone display
- Drag to rotate 360°, floating idle motion, tabbed app switcher
- Apps: **CCMS** · **Amrutam Pharma ERP & Tele-Consult** · **EmergencyApp**

### 🗂️ Selected Work

- 12 case studies, filterable by `All` · `MERN` · `Mobile` · `UI/UX` · `Real-Time`
- CSS 3D tilt cards with full-screen project inspection modals
- Modal navigation: previous / next, `Esc` to close, arrow-key browsing

### 🧠 Skills — *"The stack, with receipts."*

- A **skills-by-project matrix** instead of a flat list
- Hover or focus a skill to see where it shipped; hover a project to see what it runs on
- Tap to pin on touch devices

### 🧱 Services — *"Five layers. One builder."*

- **React Three Fiber** capability stack with one machined plate per service
- Click/tap a plate or manifest row to inspect; drag to rotate with damped inertia
- Active layer lifts, lights up, and aligns with a custom shader energy beam
- Single-open accordion with description, deliverables, and commission CTA
- Includes a **WebGL fallback** and a **reduced-motion mode**

### 🔄 Process, Contact & Footer

- Four-phase delivery: **Architecture → Interactive Design → Build → Ship**
- Contact brief panel with copy-email, social links, and a social-preview dock
- Halftone wordmark footer with a live **IST clock** and section navigation

---

## 🛠️ Tech Stack

| Layer | Tools |
|---|---|
| **Framework** | React 19, TypeScript, Vite 8 |
| **Styling** | Tailwind CSS 4, custom CSS |
| **3D / WebGL** | Three.js, React Three Fiber, Drei |
| **Motion** | GSAP, Framer Motion, Lenis smooth scroll |
| **Icons** | Lucide |
| **Deployment** | Vercel or Cloudflare Pages |

---

## 🚀 Run Locally

> **Requires** Node.js `20.19+` or `22.12+` (Vite 8)

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:3000** 🎉

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Strict type check with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` and `server.js` |

---

## 📂 Project Structure

```text
src/
├─ components/
│  ├─ common/      Navbar, PortraitScanner, ProjectModal, AsciiNumber, cursor
│  ├─ three/       CapabilityCore, Phone3DCanvas
│  └─ ui/          Data rain, halftone footer, social preview dock
├─ data/           projects.ts, screens.ts, services.ts, stackMatrix.ts
├─ hooks/          useReducedMotion.ts
├─ sections/       Hero, About, MobileApps, Work, Skills, Services, Process, Contact, Footer
├─ App.tsx
└─ index.css
public/
├─ Neon Orange Rim-Lit Portrait Cutout.png
├─ screens/        Mobile app screenshots
└─ web_screens/    Web case study images
```

---

## ✏️ Editing Content

Sab content data files me hai, isliye sections ka code chhedne ki zarurat nahi.

| What to change | File | Notes |
|---|---|---|
| **Hero copy & CTAs** | `src/sections/HeroSection.tsx` | `ROLES` array drives the cycling line, `STATIC_ROLE` is the joined fallback. Button destinations are wired in `src/App.tsx` |
| **Portrait** | `public/Neon Orange Rim-Lit Portrait Cutout.png` | Use a transparent cutout, subject bottom-aligned. Keep the filename or update `src` in `PortraitScanner.tsx` |
| **Mobile apps** | `src/data/screens.ts` + `public/screens/` | `Phone3DCanvas` maps the first screenshot onto the phone display |
| **Projects** | `src/data/projects.ts` + `public/web_screens/` | Filters come from `filterCategories`, modal navigation follows array order |
| **Skills matrix** | `src/data/stackMatrix.ts` | Single source of truth: skills = rows, projects = columns, each project declares `core` and `used` skills |
| **Services** | `src/data/services.ts` | Order maps to the 5 plates in `CapabilityCore.tsx`. Adding a 6th needs `LAYER_SIZE` and `LAYER_Y` extended too |
| **Palette & fonts** | `@theme` block in `src/index.css` | Fonts load from Google Fonts in `index.html` |

> 💡 The ASCII portrait is generated at runtime from image pixels, so no pre-generated portrait data is needed.

---

## ♿ Motion & Accessibility

- ✅ `prefers-reduced-motion` respected across smooth scroll, hero, portrait scanner, services stack, and reveal animations
- ✅ Services core detects WebGL and falls back to a CSS stack; phone showcase has a static fallback for low-end devices
- ✅ Keyboard focus rings, ARIA labels, and accordion state via `aria-expanded` / `aria-controls`
- ✅ Project modal supports `Esc`, arrow keys, and prev/next controls
- ✅ Services viewport uses `touch-action: pan-y`, so horizontal drags rotate the stack while vertical swipes still scroll the page

---

## 🌍 Build & Deploy

```bash
npm run build
npm run preview
```

The static production bundle is written to `dist/`. No server runtime or environment variables needed.

<details>
<summary><b>▲ Deploy on Vercel</b></summary>

1. Import the repository at [vercel.com](https://vercel.com)
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy

</details>

<details>
<summary><b>☁️ Deploy on Cloudflare Pages</b></summary>

1. Open **Workers & Pages** → **Create application** → **Pages**
2. Connect the repository
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Save and deploy

</details>

---

## ✅ Pre-Deploy Checklist

- [ ] Replace the footer email and LinkedIn placeholders in `src/sections/Footer.tsx`
- [ ] Wire the contact form's `handleSubmit` in `src/sections/ContactSection.tsx` to an email or API endpoint (currently simulates transmission client-side)
- [ ] Confirm project, GitHub, and Play Store URLs in `src/data/projects.ts` and `src/data/screens.ts`
- [ ] Add the live demo link at the top of this README

---

<div align="center">

**Built with ⚡ by Om (OYSM)**

*React · Three.js · Caffeine*

</div>
