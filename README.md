<div align="center">
  <h1>The Pandas Society</h1>
  <p>Landing page for a 10,000-piece panda NFT collection, with an animated hero, a utilities roadmap, the team and a whitelist call to action.</p>
  <p>
    <a href="https://pandas-nft.vercel.app"><b>Live demo</b></a>
  </p>
  <p>
    <img alt="React" src="https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black" />
    <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-12-black?logo=framer" />
    <img alt="CSS" src="https://img.shields.io/badge/CSS-hand_written-264de4?logo=css3" />
    <img alt="Vercel" src="https://img.shields.io/badge/deployed_on-Vercel-black?logo=vercel" />
  </p>
</div>

![Hero section](docs/hero.jpg)

## Features

- **Animated hero**: the waving panda floats, the headline and stats animate in, and a marquee runs under the fold.
- **Utilities roadmap**: six cards with *Live*, *In progress* and *Planned* status badges and hover zoom.
- **Scroll animations** with Framer Motion. They switch off when the visitor has “reduce motion” turned on.
- **Responsive**: a slide-down menu on phones, single-column cards on small screens.
- **Fast**: every image is optimised WebP, about 0.5 MB in total, down from 25 MB of PNGs in the first version.
- No UI framework. The layout is hand-written CSS with custom properties.

## Screenshots

| Utilities | Team |
|---|---|
| ![Utilities section](docs/utilities.jpg) | ![Team section](docs/team.jpg) |

<p align="center"><img src="docs/mobile.jpg" width="300" alt="Mobile view" /></p>

## Run locally

```bash
git clone https://github.com/zaryabkhan864/Pandas_NFT.git
cd Pandas_NFT
npm install
npm start          # http://localhost:3000
npm run build      # production build in /build
```

## Project structure

```
src/
├── App.js         # all sections: Navbar, Hero, About, Utilities, Team, Join, Footer
├── index.css      # design tokens, layout and responsive rules
├── assets/        # WebP artwork and social icons
└── fonts/         # Integral CF (headings) and Gotham (body)
```

---

Design and build by [Muhammad Zaryab Khan](https://github.com/zaryabkhan864). The collection is a concept; no tokens are sold.
