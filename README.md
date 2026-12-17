# Rania Ben Alaya — Interactive 3D Portfolio

Personal portfolio with a blue, futuristic look: a Three.js hero scene, scroll-driven animations, an interactive skills explorer, project case studies, an animated experience timeline and a validated contact form.

**Live:** https://benalayarania.github.io/My-portfolio/

## Highlights

- **3D hero** (Three.js r128): glowing core, wireframe shells, orbiting blocks and particles that react to the pointer. It pauses when off-screen or when the tab is hidden, caps pixel ratio, uses fewer particles on small screens, and falls back gracefully when WebGL is unavailable.
- **Motion**: staged hero entrance, scroll reveals, scroll progress bar, magnetic buttons and cursor glow (fine pointers only), animated timeline line. Everything respects `prefers-reduced-motion`.
- **Case studies**: each project opens an accessible modal (native `<dialog>`) with technologies, contribution, features, notes, live demo and GitHub links. Only projects with public code are shown; private work is listed separately and labelled.
- **Skills explorer**: keyboard-accessible tabs (arrow keys, Home/End).
- **Contact form**: client-side validation with inline errors; submitting opens the visitor's email app with the message prefilled (there is no backend, nothing is stored).
- **Responsive and accessible**: dedicated mobile navigation, skip link, visible focus, semantic landmarks, alt text, WCAG-minded contrast on the navy palette.

## Stack

HTML5, CSS3, vanilla JavaScript, Three.js (CDN), Google Fonts (Space Grotesk, Inter). No build step.

## Structure

```
.
├── index.html
├── css/style.css
├── js/
│   ├── scene.js   # Three.js hero scene
│   └── main.js    # navigation, data, skills, case studies, form, animations
├── rania.jpg
└── README.md
```

## Run locally

```bash
git clone https://github.com/benalayarania/My-portfolio.git
cd My-portfolio
python -m http.server 8080
```

Open http://localhost:8080 (an internet connection is needed for Three.js and fonts).

## Notes

- Content comes from my CV; project details come from the public repositories.
- There are no project screenshots yet; live demos are linked instead.

## Author

Rania Ben Alaya — [@benalayarania](https://github.com/benalayarania)
