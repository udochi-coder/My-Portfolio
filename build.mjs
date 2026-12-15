import {build} from 'esbuild';import fs from 'fs';import path from 'path';import * as D from './src/content.mjs';import {jsonLd,extraHead} from './src/jsonld.js';
// Builds the whole site into dist/: copies public/, bundles the 3D scene, writes index.html.
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('public','dist',{recursive:true});fs.mkdirSync('dist/assets',{recursive:true});
const repo='public/';
const cp=(a,b)=>fs.copyFileSync(a,'dist/assets/'+b);
cp('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2','archivo.woff2');
cp('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2','hanken.woff2');
cp(repo+'me/peace-udochi-1000.webp','peace-udochi.webp');
fs.copyFileSync('src/hero.webp','dist/assets/hero.webp');for(const p of D.projects)if(p.cover)cp(repo+'work/'+p.cover+'-cover.webp',p.cover+'.webp');
fs.copyFileSync('src/style.css','dist/style.css');
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',outfile:'dist/app.js',loader:{'.webp':'dataurl'},alias:{covers:path.resolve('public/work')},define:{DEBUG:process.argv[2]==='test'?'true':'false'},logLevel:'warning'});
const note=(n,a)=>a.length?`<div><dt>${n}</dt><dd>${a.join(', ')}</dd></div>`:'';
const CV='/Peace-Udochi-CV.pdf';
const panels=D.projects.map((p,i)=>`<article class="panel${i?'':' on'}" id="p-${p.id}"><div class="w"><div class="card">${p.cover?`<img data-src="assets/${p.cover}.webp" alt="${p.alt}">`:''}<p class="k">${p.k}, ${p.y}</p><h3>${p.t}</h3><p>${p.s}</p><dl>${note('Interface',p.top)}${note('Logic',p.heart)}${note('Data',p.base)}</dl><a class="btn" href="${p.url}" target="_blank" rel="noopener">Visit ${p.t}</a></div></div></article>`).join('\n');
const commit=(process.env.VERCEL_GIT_COMMIT_SHA||'local').slice(0,7),builtAt=new Date().toISOString();
fs.writeFileSync('dist/version.json',JSON.stringify({commit,builtAt},null,2)+'\n');
fs.writeFileSync('dist/sitemap.xml',fs.readFileSync('public/sitemap.xml','utf8').replace(/<lastmod>.*?<\/lastmod>/,`<lastmod>${builtAt.slice(0,10)}</lastmod>`));
fs.writeFileSync('dist/index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Peace Udochi | Backend &amp; Full-Stack Engineer</title>
<meta name="description" content="Peace Udochi is a software engineer in Lagos, Nigeria, building backend services, REST APIs and full-stack web apps with Go, Python, Django, Java, React and PostgreSQL. See projects, experience and contact details." />
<meta name="author" content="Peace Udochi" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#140b24" />
<link rel="canonical" href="https://peace-udochi-portfolio.vercel.app/" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/me/peace-udochi-square.jpg" />
<link rel="sitemap" type="application/xml" href="/sitemap.xml" />
<meta property="og:type" content="profile" />
<meta property="og:site_name" content="Peace Udochi" />
<meta property="og:title" content="Peace Udochi | Backend &amp; Full-Stack Engineer" />
<meta property="og:description" content="Backend services, REST APIs and full-stack web apps with Go, Python, Django and React. Projects include FoodDash, Result Portal and Manharrtan Capital." />
<meta property="og:url" content="https://peace-udochi-portfolio.vercel.app/" />
<meta property="og:image" content="https://peace-udochi-portfolio.vercel.app/og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Peace Udochi, Backend &amp; Full-Stack Engineer" />
<meta property="og:locale" content="en_NG" />
<meta property="profile:first_name" content="Peace" />
<meta property="profile:last_name" content="Udochi" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Peace Udochi | Backend &amp; Full-Stack Engineer" />
<meta name="twitter:description" content="Backend services, REST APIs and full-stack web apps with Go, Python, Django and React." />
<meta name="twitter:image" content="https://peace-udochi-portfolio.vercel.app/og.jpg" />
<meta name="twitter:image:alt" content="Peace Udochi, Backend &amp; Full-Stack Engineer" />
<link rel="preload" as="image" type="image/webp" href="/assets/hero.webp" fetchpriority="high">
${extraHead()}
<meta name="build-version" content="${commit} ${builtAt}">
<script type="application/ld+json">${jsonLd().replace(/</g,"\\u003c")}</script>
<link rel="stylesheet" href="style.css"></head><body>
<a class="skip" href="#projects">Skip to projects</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header><div class="w"><a href="#top"><b>Peace Udochi</b></a><nav aria-label="Main"><a href="#projects">Projects</a><a class="x" href="#stack">Stack</a><a href="#experience">Experience</a><a class="x" href="#about">About</a><a href="#contact">Contact</a></nav></div></header>
<main>
<section id="top"><h1>Peace Udochi</h1><img id="me" src="assets/hero.webp" width="1000" height="1250" fetchpriority="high" alt="Peace Udochi, with long copper braids and a black T-shirt, in front of a colourful painting"><div class="w foot"><div><p class="role">Backend and full-stack engineer in Lagos</p><p>I build the parts of software people rely on without seeing: APIs, data models and the services behind them, plus the interfaces on top.</p><div class="cta"><a class="btn" href="#projects">See the projects</a><a class="btn o" href="${CV}" target="_blank" rel="noopener">Open CV</a><button id="play" type="button">Make the letters jump</button></div></div></div></section>
<section id="projects" aria-label="Projects"><div class="stage"><h2 class="sr">Projects</h2>
${panels}
<div class="shelf"><div class="w"><button class="ar" id="prev" type="button" aria-label="Previous project"><svg viewBox="0 0 20 20"><path d="M12.500 4l-6 6 6 6"/></svg></button><ol>${D.projects.map((p,i)=>`<li><button type="button" data-i="${i}"${i?'':' aria-current="true"'}>${p.t}</button></li>`).join('')}</ol><span id="count" aria-live="polite">1 of 9</span><button class="ar" id="next" type="button" aria-label="Next project"><svg viewBox="0 0 20 20"><path d="M7.500 4l6 6-6 6"/></svg></button></div></div></div></section>
<section id="stack"><div class="w"><div id="mixer"><h2>Stack up what your role needs</h2><p>Pick the tools your role calls for. They pile up as blocks, and you see which of my projects already use them together.</p>
<div class="pre"><button type="button" data-pre="Django,Python,PostgreSQL,Docker,AWS">Backend role</button><button type="button" data-pre="React,TypeScript,Django,PostgreSQL">Full-stack role</button><button type="button" data-pre="Go,REST APIs,Cloudflare Workers">Go API role</button><button type="button" data-pre="">Clear the stack</button></div>
${D.tools.map(([n,s,l])=>`<fieldset><legend class="sr">${n}</legend><div class="lg" aria-hidden="true">${n}<small>${s}</small></div><div class="chips">${l.map(([t,c])=>`<label><input type="checkbox" value="${t}"${['React','TypeScript','Django','PostgreSQL'].includes(t)?' checked':''}><span><i style="--c:${c}"></i>${t}</span></label>`).join('')}</div></fieldset>`).join('')}
<div class="out"><div aria-live="polite"><h3 id="mh"></h3><p id="mp"></p></div><button class="btn" id="brief" type="button">Write to me about it</button></div></div></div></section>
<section id="experience"><div class="w"><h2>I ran operations before I wrote software</h2><ul class="jobs">${D.exp.map(([r,o,y,t])=>`<li><div><h3>${r}</h3><p>${o}</p></div><p>${t}</p><time>${y}</time></li>`).join('')}</ul></div></section>
<section class="edu"><div class="w"><h2>Education</h2><div><ul>${D.edu.map(([a,s,y])=>`<li><b>${a}</b><span>${s}</span><time>${y}</time></li>`).join('')}</ul><p>Also comfortable with ${D.also}.</p></div></div></section>
<section id="about"><img src="assets/peace-udochi.webp" width="1000" height="1250" loading="lazy" alt="Portrait of Peace Udochi, with long copper braids and a black T-shirt, in front of a colourful painting of a waterfront"><div class="bio"><h2>I enjoy building useful things, and more when they keep working on a busy Monday</h2><p>Most of my work sits on the backend: designing REST APIs, modelling data in PostgreSQL, writing the business logic in Go or Python, and getting it deployed properly. When a project needs an interface, I build that too, usually in React.</p><p>I’ve run customer fulfilment, call centers, logistics and sales teams, which means I’ve been on the receiving end of software that didn’t quite work. I ask a lot of questions before I build, and I like simple, reliable systems more than clever ones.</p><p>These days I’m a backend engineering intern at Tavcorp, and I teach Django at EdPassare Tech School, which keeps my fundamentals honest.</p><p>Django and I have a very healthy relationship. We argue sometimes, usually about serializers. But we’re good.</p></div></section>
<section id="contact"><div class="w"><form id="form"><h2>Let’s work together</h2><p>I’m open to backend and full-stack roles, in Lagos or remote. If you’re hiring, or you have a product that needs a careful engineer, I’d like to hear about it.</p><div class="two"><label>Your name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label></div><label>Message<textarea name="message" rows="5" required></textarea></label><button class="btn" type="submit">Send message</button><p id="status" role="status"></p></form></div></section>
</main>
<footer><div class="w"><span>© 2026 Peace Udochi, Lagos, Nigeria</span><a href="mailto:ashiegbuudochi@gmail.com">ashiegbuudochi@gmail.com</a><a href="https://www.linkedin.com/in/udochi-peace" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/udochi-coder" target="_blank" rel="noopener">GitHub</a><a href="${CV}" target="_blank" rel="noopener">CV</a></div></footer>
<script src="app.js"></script></body></html>`.replace(/\.500/g,'.5'));
