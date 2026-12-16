import {build} from 'esbuild';import fs from 'fs';import * as D from './src/content.mjs';import {jsonLd,extraHead} from './src/jsonld.js';
// The contact email is added afterwards by scripts/contact.mjs from the CONTACT_EMAIL environment variable.
// Builds the whole site into dist/: copies public/, bundles the house, writes index.html.
// Every word of content is in the HTML, so the 2D index, search engines and visitors without WebGL get all of it.
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('public','dist',{recursive:true});fs.mkdirSync('dist/assets',{recursive:true});
const cp=(a,b)=>fs.copyFileSync(a,'dist/assets/'+b);
cp('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2','archivo.woff2');
cp('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2','hanken.woff2');
fs.copyFileSync('src/hero.webp','dist/assets/hero.webp');for(const p of D.projects)if(p.cover)cp('public/work/'+p.cover+'-cover.webp',p.cover+'.webp');
fs.copyFileSync('src/style.css','dist/style.css');
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',outfile:'dist/app.js',define:{DEBUG:process.argv[2]==='test'?'true':'false'},logLevel:'warning'});

/* ---------- helpers ---------- */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const lum=h=>{const [r,g,b]=rgb(h).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const mixW=(h,t)=>'#'+rgb(h).map(c=>Math.round((c+(1-c)*t)*255).toString(16).padStart(2,'0')).join('');
const PANEL='#130b22';
// A readable accent for each room on the dark panel: the project's own colour where it passes 4.5:1, else lightened until it does.
const accent=p=>{for(const c of [p.juice,p.bg,p.ink])if(contrast(c,PANEL)>=4.5)return c;let t=0,c=p.juice;while(contrast(c,PANEL)<4.5&&t<1){t+=.05;c=mixW(p.juice,t)}return c};
const ext=(href,label,cls='btn')=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`;
const byId=Object.fromEntries(D.projects.map(p=>[p.id,p]));
const order=['foyer',...[...D.floors].reverse().flatMap(f=>f.rooms),'studio','contact'];
const floorOf=Object.fromEntries(D.floors.flatMap(f=>f.rooms.map(r=>[r,f.name])));
const title=id=>byId[id]?byId[id].t:{foyer:'Foyer',studio:'Studio',contact:'Post Room',outside:'Outside'}[id];
const CV=D.me.cv;

/* ---------- the Manharrtan request-flow diagram ---------- */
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

/* ---------- rooms ---------- */
const step=(id,d)=>{const i=order.indexOf(id);return order[(i+d+order.length)%order.length]};
const roomNav=id=>{const n=id==='contact'?'outside':step(id,1);return `<nav class="roomnav" aria-label="Next and previous rooms"><a href="#${step(id,-1)}" data-go="${step(id,-1)}">← ${esc(title(step(id,-1)))}</a><a href="#foyer" data-go="foyer">Foyer</a><a href="#${n}" data-go="${n}">${esc(title(n))} →</a></nav>`};
const thumb=p=>p.cover?`<img src="/assets/${p.cover}.webp" alt="" loading="lazy" width="320" height="176">`:`<span class="noimg" style="background:${p.bg};color:${p.ink}">${esc(p.t)}</span>`;
const project=p=>{const links=[ext(p.url,`Open the live site<span class="sr">: ${esc(p.t)}</span>`)];if(p.repo)links.push(ext(p.repo,'API code','link'));if(p.repo2)links.push(ext(p.repo2,p.repo?'Client code':'Code on GitHub','link'));
 return `<article id="${p.id}" class="room project" data-room="${p.id}" style="--accent:${accent(p)}">
<p class="kicker">${esc(floorOf[p.id])} · ${esc(p.room)}</p>
<h2>${esc(p.t)}</h2>
<p class="meta">${esc(p.k)} · ${p.y}</p>
${p.cover?`<img class="shot" src="/assets/${p.cover}.webp" alt="${esc(p.alt)}" loading="lazy" width="1400" height="773">`:''}
<p class="lede">${esc(p.s)}</p>
<div class="acts">${links.join('')}</div>
<dl class="story">
<div><dt>The brief</dt><dd>${esc(p.brief)}</dd></div>
<div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
<div><dt>Approach and key decisions</dt><dd><ul>${p.approach.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>${p.diagram?flow:''}</dd></div>
<div><dt>Outcome and evidence</dt><dd>${esc(p.outcome)}${p.note?` <span class="note">${esc(p.note)}</span>`:''}</dd></div>
<div><dt>Built with</dt><dd>${esc(p.tools)}</dd></div>
</dl>
${roomNav(p.id)}
</article>`};

const indexItem=id=>{const p=byId[id];return `<li><a href="#${id}" data-go="${id}">${thumb(p)}<span><b>${esc(p.t)}</b><small>${esc(p.room)} · ${esc(p.k.split(' · ')[0])}</small></span></a></li>`};
const foyer=`<section id="foyer" class="room" data-room="foyer" aria-labelledby="foyer-h">
<p class="kicker">Ground floor · The Foyer</p>
<h2 id="foyer-h">Welcome in.</h2>
<p class="lede">Every project has a room of its own: the brief, my role, the decisions and the outcome, with the live work one click away. Client work and my own products are on the first floor; demos and concepts sit higher up.</p>
<div class="acts"><button class="btn" type="button" data-go="manharrtan">Explore the house</button><button class="link only3d" type="button" data-go="map">See the whole house</button></div>
<div class="index">
${D.floors.map(f=>`<h3>${esc(f.name)}</h3><ul>${f.rooms.map(indexItem).join('')}</ul>`).join('\n')}
<h3>Ground floor</h3><ul class="ground"><li><a href="#studio" data-go="studio"><span class="noimg">Studio</span><span><b>The Studio</b><small>About me, how I work, experience</small></span></a></li><li><a href="#contact" data-go="contact"><span class="noimg">Post</span><span><b>The Post Room</b><small>Contact, CV and links</small></span></a></li></ul>
</div>
</section>`;

const outside=`<section id="outside" class="room" data-room="outside" aria-labelledby="name">
<p class="kicker">${esc(D.me.place)} · The House of Work</p>
<h1 id="name">${esc(D.me.name)}</h1>
<p class="role">${esc(D.me.role)}</p>
<p class="lede">${esc(D.me.intro)}</p>
<p class="avail">${esc(D.me.avail)}</p>
<div class="acts"><button class="btn only3d" id="enter" type="button" data-go="foyer" disabled>Building the house…</button><a class="btn only2d" href="#foyer">See the work</a><a class="link" href="#foyer" data-go="foyer">Work</a><a class="link" href="#studio" data-go="studio">About me</a><a class="link" href="${CV}" target="_blank" rel="noopener">CV</a><a class="link" href="#contact" data-go="contact">Contact</a></div>
<div class="loading only3d" id="loading" aria-live="polite"><span><i></i></span><small>Laying the floors</small></div>
</section>`;

const studio=`<section id="studio" class="room" data-room="studio" aria-labelledby="studio-h">
<p class="kicker">Ground floor · The Studio</p>
<h2 id="studio-h">I build for the busy Monday, not the demo.</h2>
${D.studio.bio.map(b=>`<p>${esc(b)}</p>`).join('')}
<h3>What I’m good at</h3>
<ul class="cards">${D.studio.strengths.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>
<h3>How I work</h3>
<ol class="process">${D.studio.process.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>
<h3>What I’m looking for</h3>
<p>${esc(D.studio.want)}</p>
<h3>Experience</h3>
<ul class="jobs">${D.exp.map(([r,o,y,t])=>`<li><div><b>${esc(r)}</b><span>${esc(o)}</span></div><time>${esc(y)}</time><p>${esc(t)}</p></li>`).join('')}</ul>
<h3>Education</h3>
<ul class="edu">${D.edu.map(([a,s,y])=>`<li><b>${esc(a)}</b><span>${esc(s)}</span><time>${esc(y)}</time></li>`).join('')}</ul>
<h3>Stack up what your role needs</h3>
<div id="mixer"><p>Pick the tools your role calls for and see which rooms already use them together.</p>
<div class="pre"><button type="button" data-pre="Django,Python,PostgreSQL,Docker,AWS">Backend role</button><button type="button" data-pre="React,TypeScript,Django,PostgreSQL">Full-stack role</button><button type="button" data-pre="Go,REST APIs,PostgreSQL,Docker">Go API role</button><button type="button" data-pre="">Clear</button></div>
${D.tools.map(([n,s,l])=>`<fieldset><legend>${n} <small>${s}</small></legend><div class="chips">${l.map(([t,c])=>`<label><input type="checkbox" value="${t}"${['React','TypeScript','Django','PostgreSQL'].includes(t)?' checked':''}><span><i style="--c:${c}"></i>${t}</span></label>`).join('')}</div></fieldset>`).join('')}
<div class="out" aria-live="polite"><b id="mh"></b><p id="mp"></p><button class="link" id="brief" type="button">Write to me about it</button></div></div>
<h3>Code you can read</h3>
<ul class="repos">${D.code.map(([t,u,d])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(d)}</span></li>`).join('')}</ul>
<p class="also">Also comfortable with ${esc(D.also)}.</p>
${roomNav('studio')}
</section>`;

const contact=`<section id="contact" class="room" data-room="contact" aria-labelledby="contact-h">
<p class="kicker">Ground floor · The Post Room</p>
<h2 id="contact-h">Before you go, say hello.</h2>
<p class="lede">Hiring for a backend or full-stack role, or have a product that needs a careful engineer? I’m open to roles in Lagos or remote.</p>
<p class="mail" data-contact="big" hidden></p>
<div class="acts">${ext(D.me.linkedin,'LinkedIn','link')}${ext(D.me.github,'GitHub','link')}<a class="link" href="${CV}" target="_blank" rel="noopener">CV (PDF)</a></div>
<form id="form"><div class="two"><label>Your name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label></div><label>Message<textarea name="message" rows="4" required></textarea></label><button class="btn" type="submit">Send message</button><p id="status" role="status"></p></form>
<p class="only3d"><button class="link" type="button" data-go="outside">Leave the house</button></p>
${roomNav('contact')}
</section>`;

const commit=(process.env.VERCEL_GIT_COMMIT_SHA||'local').slice(0,7),builtAt=new Date().toISOString();
fs.writeFileSync('dist/version.json',JSON.stringify({commit,builtAt},null,2)+'\n');
fs.writeFileSync('dist/sitemap.xml',fs.readFileSync('public/sitemap.xml','utf8').replace(/<lastmod>.*?<\/lastmod>/,`<lastmod>${builtAt.slice(0,10)}</lastmod>`));

fs.writeFileSync('dist/index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Peace Udochi | Backend &amp; Full-Stack Engineer</title>
<meta name="description" content="Peace Udochi is a backend and full-stack engineer in Lagos, Nigeria: Django REST, PostgreSQL, Next.js and AWS in production, plus Go APIs. Explore the House of Work: one room per project, with case studies, experience and contact details." />
<meta name="author" content="Peace Udochi" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#0e0819" />
<link rel="canonical" href="https://peace-udochi-portfolio.vercel.app/" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/me/peace-udochi-square.jpg" />
<link rel="sitemap" type="application/xml" href="/sitemap.xml" />
<meta property="og:type" content="profile" />
<meta property="og:site_name" content="Peace Udochi" />
<meta property="og:title" content="Peace Udochi | The House of Work" />
<meta property="og:description" content="Backend and full-stack engineer in Lagos. Walk through a house where every project has its own room: Manharrtan Capital, OyaWork, FoodDash and more." />
<meta property="og:url" content="https://peace-udochi-portfolio.vercel.app/" />
<meta property="og:image" content="https://peace-udochi-portfolio.vercel.app/og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Peace Udochi, Backend &amp; Full-Stack Engineer" />
<meta property="og:locale" content="en_NG" />
<meta property="profile:first_name" content="Peace" />
<meta property="profile:last_name" content="Udochi" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Peace Udochi | The House of Work" />
<meta name="twitter:description" content="Backend and full-stack engineer in Lagos: Django REST, PostgreSQL, Next.js, AWS and Go. One room per project." />
<meta name="twitter:image" content="https://peace-udochi-portfolio.vercel.app/og.jpg" />
<meta name="twitter:image:alt" content="Peace Udochi, Backend &amp; Full-Stack Engineer" />
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
${extraHead()}
<meta name="build-version" content="${commit} ${builtAt}">
<script type="application/ld+json">${jsonLd().replace(/</g,"\\u003c")}</script>
<script>try{if(localStorage.getItem('house-view')!=='flat'&&!(navigator.connection&&navigator.connection.saveData))document.documentElement.classList.add('want3d')}catch(e){document.documentElement.classList.add('want3d')}</script>
<link rel="stylesheet" href="style.css"></head><body>
<a class="skip" href="#foyer">Skip to the project index</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header class="bar"><a class="brand" href="#outside" data-go="outside">Peace Udochi</a>
<nav aria-label="Main"><a href="#foyer" data-go="foyer">Rooms</a><a class="x" href="#studio" data-go="studio">About</a><a class="x" href="${CV}" target="_blank" rel="noopener">CV</a><a class="cta" href="#contact" data-go="contact">Contact</a><button id="view" class="viewbtn" type="button" hidden>2D index</button></nav></header>
<main id="panels">
${outside}
${foyer}
${D.projects.map(project).join('\n')}
${studio}
${contact}
</main>
<nav id="dock" aria-label="Move through the house" hidden>
<button type="button" id="prev"><span aria-hidden="true">←</span><small></small></button>
<button type="button" data-go="foyer">Foyer</button>
<button type="button" data-go="map" id="mapbtn">House map</button>
<button type="button" id="next"><small></small><span aria-hidden="true">→</span></button>
</nav>
<button id="sheet" class="sheet" type="button" hidden aria-expanded="true" aria-controls="panels">Hide details</button>
<p id="hint" class="hint" hidden></p>
<div id="tag" class="tag" hidden></div>
<footer class="foot2d"><span>© 2026 ${esc(D.me.name)}, ${esc(D.me.place)}</span><span data-contact="foot" hidden></span>${ext(D.me.linkedin,'LinkedIn','')}${ext(D.me.github,'GitHub','')}<a href="${CV}" target="_blank" rel="noopener">CV</a></footer>
<script src="app.js"></script></body></html>`);
console.log('built',order.length,'rooms');
