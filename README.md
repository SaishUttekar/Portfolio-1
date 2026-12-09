# Saish Uttekar — Personal Portfolio (`saish.io`)

Interactive personal portfolio website for **Saish Uttekar** (Maharashtra, India), showcasing web engineering, Data Science, and AI projects alongside interactive 3D graphics.

## Highlights

- **Interactive 3D Hero Scene**: Three.js / React Three Fiber scene featuring the 3D angel sculpture with blue rim/halo lighting, floating crystalline geometry, post-processing bloom/chromatic aberration, and a subtle cursor-reactive light orb.
- **Hero & Download Resume**: Progressive staggered word reveal (`TextEffect` built with `motion`), custom display typography (`GT Super` & `Neue Montreal`), and direct download of [`Saish_Uttekar_Resume.pdf`](./public/Saish_Uttekar_Resume.pdf).
- **Infinite Tech Stack Ticker**: Continuous marquee ticker (`InfiniteSlider`) highlighting languages, frameworks, data analytics tools, databases, AI tools, and dev utilities.
- **Project Showcase & Posts**: Featured video showcase cards for **AquaMitra** and **Sentinel**, plus category filtering in the **Posts** tab (`All`, `Tech`, `3D`, `Design`).
- **About & Full-Viewport 3D Lanyard**: Personal introduction, experience timeline (**KPIT Technologies Limited**, **Ioncure Tech Pvt Ltd**), and a full-viewport draggable/flippable 3D ID lanyard (`Lanyard`) with custom front artwork and monochrome back card.
- **Ambient Audio & Live IST Clock**: Top bar with ambient soundtrack toggle (`/assets/audio/ambient.mp3`) and live `Asia/Kolkata` (`GMT+5:30`) clock.

## Tech Stack

- **Framework**: React 18, Vite 5
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **Motion & Scroll**: Motion (`motion/react`), GSAP + ScrollTrigger, Lenis
- **Icons**: Lucide React, Devicon / Simple Icons SVGs

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── Saish_Uttekar_Resume.pdf
│   ├── favicon.jpg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── fonts/
│   ├── models/angel2/
│   └── assets/
│       ├── audio/ambient.mp3
│       ├── images/saish-card-front.jpg
│       └── videos/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── AboutLanyard.jsx
    │   ├── Cursor.jsx
    │   ├── InfiniteSlider.jsx
    │   ├── Lanyard.css
    │   ├── Lanyard.jsx
    │   ├── Navigation.jsx
    │   ├── ProjectCard.jsx
    │   ├── SlidingText.jsx
    │   ├── TechStackSlider.jsx
    │   ├── TextEffect.jsx
    │   └── TopBar.jsx
    ├── data/
    │   └── techStack.js
    ├── hooks/
    │   ├── useLenis.js
    │   └── useTheme.jsx
    ├── sections/
    │   ├── AboutSection.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── PostsSection.jsx
    │   └── ProjectsSection.jsx
    ├── styles/
    │   ├── fonts.css
    │   ├── global.css
    │   └── variables.css
    ├── three/
    │   ├── AngelModel.jsx
    │   ├── FloatingCrystals.jsx
    │   ├── InteractiveOrb.jsx
    │   └── ThreeScene.jsx
    └── utils/
        └── idCardTexture.js
```

## Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
