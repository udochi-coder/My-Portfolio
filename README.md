# Peace Udochi, portfolio

A 3D portfolio built with Three.js and plain HTML and CSS. `npm run build` writes the finished site to `dist/`, with all text in the HTML so search engines can read it.

## Edit it

- `src/content.mjs`: projects, case studies, experience, education, the stack picker and section colours. Structured data for search engines reads projects from here too.
- `src/data.js`: profile, experience and education for search engines (structured data), and the Google verification code.
- `build.mjs`: the page's HTML, including the intro, About and contact text.
- `src/style.css`: styles. `src/main.js` and `src/parts.js`: the 3D scene.
- `src/hero.webp`: the portrait on the first page. Screenshots live in `public/work/`.

The contact form sends through Web3Forms. Its public key is in `src/main.js`. If sending fails, visitors get a ready-written Gmail message.

## Run it

```bash
npm install
npm run build
npm run preview
```

Vercel uses `vercel.json` and builds on every push. `/version.json` shows which commit is live.
