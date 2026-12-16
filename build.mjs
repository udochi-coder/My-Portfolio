import {build} from 'esbuild';import fs from 'fs';import path from 'path';import * as D from './src/content.mjs';import {jsonLd,extraHead} from './src/jsonld.js';
// Builds the whole site into dist/: copies public/, bundles the 3D scene, writes index.html.
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('public','dist',{recursive:true});fs.mkdirSync('dist/assets',{recursive:true});
const repo='public/';
const cp=(a,b)=>fs.copyFileSync(a,'dist/assets/'+b);
cp('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2','archivo.woff2');
cp('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2','hanken.woff2');
fs.copyFileSync('src/hero.webp','dist/assets/hero.webp');for(const p of D.projects)if(p.cover)cp(repo+'work/'+p.cover+'-cover.webp',p.cover+'.webp');
fs.copyFileSync('src/style.css','dist/style.css');
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',outfile:'dist/app.js',loader:{'.webp':'dataurl'},alias:{covers:path.resolve('public/work')},define:{DEBUG:process.argv[2]==='test'?'true':'false'},logLevel:'warning'});
const note=(n,a)=>a.length?`<div><dt>${n}</dt><dd>${a.join(', ')}</dd></div>`:'';
const CV='/Peace-Udochi-CV.pdf';
const panels=D.projects.map((p,i)=>`<article class="panel${i?'':' on'}" id="p-${p.id}"><div class="w"><div class="card">${p.cover?`<img data-src="assets/${p.cover}.webp" alt="${p.alt}">`:''}<p class="k">${p.k} · ${p.y}</p><h3>${p.t}</h3><p>${p.s}</p><dl>${note('Interface',p.top)}${note('Logic',p.heart)}${note('Data',p.base)}</dl><div class="acts"><a class="btn" href="${p.url}" target="_blank" rel="noopener">Open live site<span class="sr">: ${p.t}</span></a>${p.cs?`<a class="btn o" href="#case-${p.id}">Read the case study</a>`:''}${p.repo?`<a class="code" href="${p.repo}" target="_blank" rel="noopener">Code on GitHub<span class="sr">: ${p.t}</span></a>`:''}</div></div></div></article>`).join('\n');
const flow=`<figure class="flow"><svg viewBox="0 0 640 300" role="img" aria-labelledby="flow-t"><title id="flow-t">Request flow: the browser reaches Nginx on one domain over HTTPS. Nginx sends /api and /admin to Django and everything else to Next.js. Django reads and writes PostgreSQL on RDS, the public S3 bucket for site images, and the private S3 bucket for ID documents.</title>
<g class="bx"><rect x="245" y="8" width="150" height="40" rx="8"/><text x="320" y="33">Browser</text>
<rect x="225" y="78" width="190" height="44" rx="8"/><text x="320" y="99">Nginx · one domain</text><text class="s" x="320" y="114">HTTPS, Let’s Encrypt</text>
<rect x="40" y="158" width="210" height="44" rx="8"/><text x="145" y="179">Django + Gunicorn</text><text class="s" x="145" y="194">REST API, admin, workflow</text>
<rect x="390" y="158" width="210" height="44" rx="8"/><text x="495" y="179">Next.js</text><text class="s" x="495" y="194">public site, apply form</text>
<rect x="8" y="238" width="150" height="50" rx="8"/><text x="83" y="259">PostgreSQL</text><text class="s" x="83" y="275">RDS, encrypted fields</text>
<rect x="170" y="238" width="140" height="50" rx="8"/><text x="240" y="259">S3 public</text><text class="s" x="240" y="275">site images</text>
<rect x="322" y="238" width="160" height="50" rx="8"/><text x="402" y="259">S3 private</text><text class="s" x="402" y="275">ID documents, signed links</text></g>
<g class="ln"><path d="M320 48v30"/><path d="M280 122l-100 36"/><path d="M360 122l100 36"/><path d="M110 202l-27 36"/><path d="M160 202l80 36"/><path d="M210 202l192 36"/><path d="M390 180h-140" stroke-dasharray="5 5"/></g>
<g class="lb"><text x="236" y="146">/api /admin</text><text x="420" y="146">everything else</text><text x="320" y="174">content</text></g></svg>
<figcaption>Three containers on one EC2 server (plus Certbot). The data lives in RDS and S3, so the server can be rebuilt without losing anything.</figcaption></figure>`;
const cases=D.cases.map((c,i)=>`<article class="case" id="case-${c.id}"><div class="ch"><p class="n">${String(i+1).padStart(2,'0')}</p><h3>${c.t}</h3><p class="m">${c.meta}</p><p class="m">${c.tools}</p><div class="acts"><a class="btn o" href="${c.url}" target="_blank" rel="noopener">Open live site<span class="sr">: ${c.t}</span></a>${c.repo?`<a class="code" href="${c.repo}" target="_blank" rel="noopener">API code</a>`:''}${c.repo2?`<a class="code" href="${c.repo2}" target="_blank" rel="noopener">Client code</a>`:''}</div></div><dl><div><dt>Problem</dt><dd>${c.problem}</dd></div><div><dt>How it’s built</dt><dd>${c.built}${c.diagram?flow:''}</dd></div><div><dt>Decisions</dt><dd><ul>${c.decisions.map(d=>`<li>${d}</li>`).join('')}</ul></dd></div></dl></article>`).join('\n');
const commit=(process.env.VERCEL_GIT_COMMIT_SHA||'local').slice(0,7),builtAt=new Date().toISOString();
fs.writeFileSync('dist/version.json',JSON.stringify({commit,builtAt},null,2)+'\n');
fs.writeFileSync('dist/sitemap.xml',fs.readFileSync('public/sitemap.xml','utf8').replace(/<lastmod>.*?<\/lastmod>/,`<lastmod>${builtAt.slice(0,10)}</lastmod>`));
fs.writeFileSync('dist/index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Peace Udochi | Backend &amp; Full-Stack Engineer</title>
<meta name="description" content="Peace Udochi is a backend and full-stack engineer in Lagos, Nigeria: Django REST, PostgreSQL, Next.js and AWS in production, plus Go APIs. Engineering case studies, experience and contact details." />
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
<meta property="og:description" content="Backend and full-stack engineer in Lagos. Case studies include Manharrtan Capital, a live loan platform on AWS, plus OyaWork, FoodDash and Jhaypee Homes." />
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
<meta name="twitter:description" content="Backend and full-stack engineer in Lagos: Django REST, PostgreSQL, Next.js, AWS and Go. Engineering case studies inside." />
<meta name="twitter:image" content="https://peace-udochi-portfolio.vercel.app/og.jpg" />
<meta name="twitter:image:alt" content="Peace Udochi, Backend &amp; Full-Stack Engineer" />
<link rel="preload" as="image" type="image/webp" href="/assets/hero.webp" fetchpriority="high">
${extraHead()}
<meta name="build-version" content="${commit} ${builtAt}">
<script type="application/ld+json">${jsonLd().replace(/</g,"\\u003c")}</script>
<link rel="stylesheet" href="style.css"></head><body>
<a class="skip" href="#projects">Skip to projects</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header><div class="w"><a href="#top"><b>Peace Udochi</b></a><nav aria-label="Main"><a href="#projects">Projects</a><a href="#cases">Case studies</a><a class="x" href="#experience">Experience</a><a class="x" href="#about">About</a><a href="#contact">Contact</a></nav></div></header>
<main>
<section id="top"><h1>Peace Udochi</h1><img id="me" src="assets/hero.webp" width="1000" height="1250" fetchpriority="high" alt="Peace Udochi, with long copper braids and a black T-shirt, in front of a colourful painting"><div class="w foot"><div><p class="role">Backend engineer, full-stack when the product needs it</p><p>I design the APIs, data models and services that have to keep working after launch, and build the React or Next.js front end on top. My latest client platform takes loan applications and ID documents in production on AWS.</p><p class="avail">Open to backend and full-stack roles · Lagos or remote</p><div class="cta"><a class="btn" href="#cases">Read the case studies</a><a class="btn o" href="${CV}" target="_blank" rel="noopener">Open CV</a><button id="play" type="button">Make the letters jump</button></div></div></div></section>
<section id="projects" aria-label="Projects"><div class="stage"><h2 class="sr">Projects</h2>
${panels}
<div class="shelf"><div class="w"><button class="ar" id="prev" type="button" aria-label="Previous project"><svg viewBox="0 0 20 20"><path d="M12.500 4l-6 6 6 6"/></svg></button><ol>${D.projects.map((p,i)=>`<li><button type="button" data-i="${i}"${i?'':' aria-current="true"'}>${p.t}</button></li>`).join('')}</ol><span id="count" aria-live="polite">1 of ${D.projects.length}</span><button class="ar" id="next" type="button" aria-label="Next project"><svg viewBox="0 0 20 20"><path d="M7.500 4l6 6-6 6"/></svg></button></div></div></div></section>
<section id="stack"><div class="w"><div id="mixer"><h2>Stack up what your role needs</h2><p>Pick the tools your role calls for. They pile up as blocks, and you see which of my projects already use them together.</p>
<div class="pre"><button type="button" data-pre="Django,Python,PostgreSQL,Docker,AWS">Backend role</button><button type="button" data-pre="React,TypeScript,Django,PostgreSQL">Full-stack role</button><button type="button" data-pre="Go,REST APIs,PostgreSQL,Docker">Go API role</button><button type="button" data-pre="">Clear the stack</button></div>
${D.tools.map(([n,s,l])=>`<fieldset><legend class="sr">${n}</legend><div class="lg" aria-hidden="true">${n}<small>${s}</small></div><div class="chips">${l.map(([t,c])=>`<label><input type="checkbox" value="${t}"${['React','TypeScript','Django','PostgreSQL'].includes(t)?' checked':''}><span><i style="--c:${c}"></i>${t}</span></label>`).join('')}</div></fieldset>`).join('')}
<div class="out"><div aria-live="polite"><h3 id="mh"></h3><p id="mp"></p></div><button class="btn" id="brief" type="button">Write to me about it</button></div></div></div></section>
<section id="cases"><div class="w"><p class="eyebrow">Case studies</p><h2>Five builds, and the decisions behind them</h2><p class="lede">What each system had to handle, how it is put together, and what I traded off to ship it. Every detail here comes from the code.</p>
${cases}
<div class="repos"><h3>Code you can read</h3><p>Public repositories with READMEs and tests. The Manharrtan code belongs to the client and stays private; I’m happy to walk through it in an interview.</p><ul>${D.code.map(([t,u,d])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a><span>${d}</span></li>`).join('')}</ul></div>
</div></section>
<section id="experience"><div class="w"><h2>Shipping production software, with six years of operations behind it</h2><ul class="jobs">${D.exp.map(([r,o,y,t])=>`<li><div><h3>${r}</h3><p>${o}</p></div><p>${t}</p><time>${y}</time></li>`).join('')}</ul></div></section>
<section class="edu"><div class="w"><h2>Education</h2><div><ul>${D.edu.map(([a,s,y])=>`<li><b>${a}</b><span>${s}</span><time>${y}</time></li>`).join('')}</ul><p>Also comfortable with ${D.also}.</p></div></div></section>
<section id="about"><div class="w bio"><h2>I build for the busy Monday, not the demo</h2><div><p>Most of my work is backend: REST APIs, PostgreSQL data models, business logic in Python or Go, and deployments I can stand behind. When a product needs an interface, I build that too, in React or Next.js.</p><p>Before engineering I ran customer fulfilment, logistics, a call centre and sales teams in Lagos. That work is mostly edge cases: the wrong address, the double order, the payment that cleared but never showed up. So I ask a lot of questions before I build, and I choose simple systems I can debug quickly over clever ones.</p><p>Right now I’m a backend engineering intern at Tavcorp, I review AI-generated code at SuperAnnotate, and I teach Django at EdPassare Tech School, which keeps my fundamentals honest.</p><p>Django and I have a very healthy relationship. We argue sometimes, usually about serializers. But we’re good.</p></div></div></section>
<section id="contact"><div class="w"><form id="form"><h2>Hiring for a backend or full-stack role?</h2><p>I’m open to roles in Lagos or remote. Send a note here or email <a href="mailto:ashiegbuudochi@gmail.com">ashiegbuudochi@gmail.com</a>. My <a href="${CV}" target="_blank" rel="noopener">CV</a> has the full history.</p><div class="two"><label>Your name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label></div><label>Message<textarea name="message" rows="5" required></textarea></label><button class="btn" type="submit">Send message</button><p id="status" role="status"></p></form></div></section>
</main>
<footer><div class="w"><span>© 2026 Peace Udochi, Lagos, Nigeria</span><a href="mailto:ashiegbuudochi@gmail.com">ashiegbuudochi@gmail.com</a><a href="https://www.linkedin.com/in/udochi-peace" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/udochi-coder" target="_blank" rel="noopener">GitHub</a><a href="${CV}" target="_blank" rel="noopener">CV</a></div></footer>
<script src="app.js"></script></body></html>`.replace(/\.500/g,'.5'));
