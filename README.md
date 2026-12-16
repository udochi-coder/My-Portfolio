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

## Contact email

The email address is not stored in the code. `scripts/contact.mjs` runs after the build (`npm run build` does both) and adds it to the page from the `CONTACT_EMAIL` environment variable.

- **On Vercel:** Project → Settings → Environment Variables → add `CONTACT_EMAIL`, then redeploy.
- **Locally:** `export CONTACT_EMAIL="you@example.com"` before `npm run build`.

Without it, the page still shows LinkedIn, GitHub, the CV and the contact form.

The 3D "House of Work" version of this site is kept on the `house-of-work` branch.

## Link in bio

`public/links.html` is a standalone link-in-bio page, served at `/links`. Edit the links there; the email row is added by `scripts/contact.mjs` from `CONTACT_EMAIL`.
