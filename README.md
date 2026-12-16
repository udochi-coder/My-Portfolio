# Peace Udochi: The House of Work

A portfolio built as a slightly surreal 3D house. Every project has its own room, and the camera travels from room to room while a reading panel shows the case study. Built with Three.js and plain HTML and CSS; `npm run build` writes the finished site to `dist/`, with all text in the HTML.

Visitors who can't or don't want to use 3D get the **2D index**: the same content as one fast page. It loads automatically when WebGL isn't available or data saver is on, and anyone can switch with the button in the header.

## Run it

```bash
npm install
export CONTACT_EMAIL="you@example.com"   # your contact address, see below
npm run build
npm run preview                           # serves dist/ at http://localhost:3000
```

## Contact email

The email address is not stored in the code. `scripts/contact.mjs` adds it to the built page from the `CONTACT_EMAIL` environment variable.

- **On Vercel:** Project → Settings → Environment Variables → add `CONTACT_EMAIL`, then redeploy.
- **Locally:** set it before `npm run build`, as above.

Without it, the page still shows LinkedIn, GitHub, the CV and the contact form, which delivers through Web3Forms. Its public key is in `src/main.js`.

## Edit it

| File | What it holds |
|---|---|
| `src/content.mjs` | Every project (one room each): the brief, role, approach, outcome, links and colours, plus the floor plan (`floors`), the studio text, experience and education. |
| `src/house/kit.js` | Room dimensions, materials, devices, and the props for each room type (`kits`). |
| `src/house/scene.js` | Builds the house, the facades, the island and the lawn letters, and handles the camera, travel and picking. |
| `src/main.js` | The page: 2D or 3D mode, routing (`#room-id` links), the dock, keyboard and pointer controls, the stack picker and the contact form. |
| `build.mjs` | Writes `index.html` from the content. |
| `src/style.css` | Styles for both modes. |
| `src/data.js`, `src/jsonld.js` | Structured data for search engines. |

### Add a project

1. Put its screenshot in `public/work/<name>-cover.webp` (1400 × 773), plus `<name>-full.webp` if it is a tall phone screenshot.
2. Copy a project block in `src/content.mjs` and fill in the facts. Set `cover` and, for phone shots, `shot`. Choose a `kit` from `src/house/kit.js` (or write a new one) and give the room a name.
3. Add its id to a floor in `floors`. Floors hold up to four rooms; a floor with one room becomes the attic.

### Controls

- **Mouse:** drag to look around a room, click a room to go there, click the screen in a room to look closer.
- **Touch:** swipe across the house to change rooms; the details sheet can be hidden.
- **Keyboard:** ← → move between rooms, F goes to the foyer, M opens the house map, Esc steps back.
- **Reduced motion:** camera moves become cuts, and nothing animates on its own.

Vercel uses `vercel.json` and builds on every push. `/version.json` shows which commit is live.
