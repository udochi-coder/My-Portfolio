/*
  THE HOUSE OF WORK: all site content lives here.

  Each project is one room. To add a project:
    1. Put its screenshot in public/work/<cover>-cover.webp (and <cover>-full.webp for a tall phone shot).
    2. Copy a project block below, fill in the facts, and pick a `kit` (the room's props) from src/house/kit.js.
    3. Add its id to a floor in `floors`.
  Fields used by search engines too: t, s, y, url, repo, cover, top, heart, base.
*/

export const projects=[
{id:'manharrtan',t:'Manharrtan Capital',room:'The Vault',kit:'vault',k:'Client platform · Live in production',y:'2026',bg:'#24485a',ink:'#f3f1ea',juice:'#5fb4d6',cover:'manharrtan',wide:1,diagram:1,
 s:'A Lagos finance firm needed loan applications, ID documents included, taken online within a one-month contract. I built it end to end: Next.js and a Django REST API on PostgreSQL, encrypted NIN, BVN and account numbers, IDs in a private S3 bucket, an audited approval workflow, and Docker on AWS behind Nginx.',
 brief:'A registered Lagos finance firm (bridge finance, invoice discounting, LPO and payday loans) needed a public site and an online application flow within a one-month contract. Every application carries NIN or BVN, bank details and a government ID, data covered by the Nigeria Data Protection Act, so a leaked or lost application is a liability for the business, not just a bug.',
 role:'Contract full-stack engineer. I built it end to end in one month: the Next.js site, the Django REST API and admin workflow, and the AWS deployment.',
 approach:['Nginx serves one domain: /api and /admin go to Django and Gunicorn, everything else to Next.js. That leaves no CORS rules to get wrong and only one certificate (Let’s Encrypt, renewed by Certbot).','Applications move through an explicit status flow (new, reviewing, approved, declined). Each change is a guarded method that runs in a transaction and writes an audit log entry recording who changed it and why. Admins and owners can decide; staff can only view, with ID and account numbers masked.','NIN, BVN and account numbers are encrypted at field level with Fernet keys that can be rotated (MultiFernet). ID documents sit in a private S3 bucket with public access blocked, encryption and versioning on, and any download link is signed and expires in five minutes.','Uploads are capped at 5 MB and checked by file signature, not just the extension. Spam is held off with reCAPTCHA, a honeypot field and rate limits shared through the cache. Emails go out only after the transaction commits.','One EC2 server running Docker Compose, with RDS and S3, instead of ECS Fargate: about USD 30–45 a month against 70+, and the same Dockerfiles move to Fargate if it outgrows one box.'],
 outcome:'Live in production at manharrtancapital.com. The online application is open to the public and has handled 4 loan applications through the review workflow so far. 16 automated tests cover the application end to end, validation, rate limiting and role permissions.',
 tools:'Next.js 16, TypeScript, Django 6.1, Django REST Framework, PostgreSQL (RDS), S3, Docker Compose, Nginx, EC2',
 note:'The code belongs to the client and stays private. I’m happy to walk through it in an interview.',
 top:['Next.js','TypeScript'],heart:['Django REST'],base:['PostgreSQL','Docker','AWS'],url:'https://manharrtancapital.com',alt:'Manharrtan Capital homepage: “Bridge the gap in your cash flow”'},

{id:'oyawork',t:'OyaWork',room:'The Workshop',kit:'workshop',k:'Two-sided marketplace · In progress',y:'2026',bg:'#a9d8a0',ink:'#0f2a1a',juice:'#1f9a4a',cover:'oyawork',shot:'oyawork-full',
 s:'A marketplace for manual and trade work in Lagos, covering the whole job: location-based matching, price negotiation, a booking state machine, and escrow through Paystack, with row-locked balances and idempotent webhooks. Django REST API with 44 tests; React and TypeScript client.',
 brief:'Hiring manual and trade workers in Lagos still runs on word of mouth, with no record of who turns up and no protection if the work is not done or not paid for. A marketplace for it has to handle real money between two parties who do not trust each other yet.',
 role:'My own product. I designed and built the Django REST API and the React and TypeScript client.',
 approach:['The API is split into accounts, jobs, bookings, payments, messaging, reviews, disputes and tracking. A hiring request holds the price negotiation, and every counter offer is stored.','A booking runs through an explicit state machine (awaiting payment, scheduled, en route, arrived, in progress, completed, confirmed), with cancellation and dispute paths. The employer’s money sits in escrow until the work is confirmed or an admin releases, refunds or splits it.','Every balance change locks its row (select_for_update inside a transaction), so two requests cannot spend the same wallet or settle the same escrow twice. Paystack webhooks are checked against their HMAC-SHA512 signature and applied idempotently.','Matching filters on skill, availability, haversine distance within both sides’ radius, and a reliability score (the share of bookings completed). New workers with no history still get a first chance.','Workers verify identity with NIN plus selfie (Dojah) and phone codes (Termii). API docs are generated at /swagger/.'],
 outcome:'In progress, with a live preview online. 44 tests cover the hire-to-payout flow and run in GitHub Actions on every push. Both repositories are public.',
 tools:'Django 6.1, Django REST Framework, SimpleJWT, PostgreSQL, Paystack, Dojah, Termii, React, TypeScript, Render, Vercel',
 top:['React','TypeScript'],heart:['Django REST','REST APIs'],base:['PostgreSQL'],url:'https://oyawork-seven.vercel.app/',repo:'https://github.com/udochi-coder/Oyawork-backend',repo2:'https://github.com/udochi-coder/Oyawork-frontend',alt:'OyaWork welcome screen reading “Find trusted workers near you”'},

{id:'fooddash',t:'FoodDash',room:'The Kitchen Pass',kit:'kitchen',k:'Team project · Live',y:'2025',bg:'#8e1f8c',ink:'#fff0fb',juice:'#ff5fa8',cover:'fooddash',shot:'fooddash-full',
 s:'A team-built restaurant ordering app. I designed the front end: menu, cart, checkout, live order status and the staff dashboard, on top of the team’s Go API with JWT auth, transactional orders and live status over WebSockets.',
 brief:'Ordering is where application state goes wrong: carts, orders and kitchen status have to agree, only the right person may change each one, and a customer waiting for food wants to see progress without refreshing the page.',
 role:'Team project. I designed the front end. The Go API described below was built by the team.',
 approach:['The front end: menu browsing, a cart, checkout, a live order-status page and a staff dashboard for the kitchen, in React 19 with React Router and Tailwind CSS. An Axios interceptor attaches the login token to every request and sends the user back to sign in when it expires.','The team’s Go API is built with Gin and GORM, versioned under /api/v1. JWT middleware protects customer routes, and a staff role middleware guards the kitchen routes (today’s orders, status changes, menu, daily summary).','Order status moves through an explicit transition table (received, preparing, ready, then delivered or picked up; cancellable before ready). Any other move returns 422, so the dashboard cannot create an impossible state.','Orders are placed in one database transaction that copies each item’s price onto the order line, so a later menu change never rewrites past orders.','A WebSocket hub pushes each update to the customer’s page; the React client reconnects if the socket drops and stops listening once the order is finished.','The API ships as a multi-stage Docker image that runs as a non-root user, with a /healthz endpoint that also checks the database.'],
 outcome:'Live: the React front end on Vercel, the team’s Go API on Render, PostgreSQL on Neon. The API’s tests for status transitions, token checks and staff-only routes run in CI.',
 tools:'Go, Gin, GORM, PostgreSQL, JWT, WebSockets, Docker, Render, React 19, Vercel',
 top:['React'],heart:['Go','REST APIs','WebSockets'],base:['PostgreSQL','Docker'],url:'https://food-dash-app-nine.vercel.app/',repo2:'https://github.com/udochi-coder/FoodDash-CloudFlare',alt:'FoodDash mobile home screen: “What are you craving?”'},

{id:'jhaypee-homes',t:'Jhaypee Homes',room:'The Show Flat',kit:'showflat',k:'Property platform · Self-initiated demo, live',y:'2026',bg:'#e3b04b',ink:'#2b1a06',juice:'#b5521b',cover:'jhaypee-homes',wide:1,
 s:'Buying, renting and shortlets in one Lagos property search. Django and PostgreSQL behind filters that update the listings and a Leaflet map together, a cost calculator per listing type, and inspection bookings stored for agents, with a WhatsApp follow-up.',
 brief:'A self-initiated demo for a fictional brand. Sale, rental and shortlet listings are priced in different ways but share one search; the listings and the map must never disagree, and an inspection request has to reach an agent even if nobody opens WhatsApp.',
 role:'Self-initiated. I designed and built it end to end.',
 approach:['Filters for listing type, area, bedrooms, budget, type and sort update the list and the Leaflet pins together; hovering a home highlights its pin and the other way round.','Each home has a photo viewer and a calculator for its listing type: monthly mortgage for sale, full move-in cost (rent, agency, legal, caution) for rent, total stay price for shortlets.','Inspection bookings are written to the database first, with WhatsApp as the follow-up, so no lead exists only in a chat.','Managed PostgreSQL on Supabase with Django on Vercel: no server to run for a content-heavy site, at the cost of serverless cold starts.'],
 outcome:'Live demo with a working admin for properties, bookings and enquiries.',
 tools:'Django, PostgreSQL on Supabase, Leaflet, JavaScript, Vercel',
 top:['JavaScript','Leaflet'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhaypee-realestate.vercel.app/',alt:'Jhaypee Homes homepage: “Find a Lagos home that fits how you live”'},

{id:'jhay-energy',t:'Jhay Energy',room:'The Control Room',kit:'control',k:'Corporate site with admin · Self-initiated demo, live',y:'2026',bg:'#ee7a45',ink:'#2a0e04',juice:'#1d0f0a',cover:'jhay-energy',wide:1,
 s:'A site for a fictional Niger Delta producer, with a working back office. An operations map filters fields, gas plant, terminal and pipeline, an SVG chart switches between oil and gas output, and job applications are stored in Django under each open role.',
 brief:'A self-initiated demo for a fictional brand: what does a real operator’s site need? It has to show where the assets are (fields, a gas plant, a terminal, a pipeline), what they produce, and take job applications that staff can sort by role instead of digging through an inbox.',
 role:'Self-initiated. I designed and built it end to end.',
 approach:['Assets are stored with type, status, output and coordinates, and a pipeline as a route of points. The Leaflet map filters them by type and opens a card for each one.','Yearly production figures are edited in the admin and drawn as an SVG chart in plain JavaScript that switches between oil and gas, redraws at phone width and comes with a data table for screen readers. One chart did not justify a chart library.','Each job application is stored against its role, so the admin lists applicants under each opening.'],
 outcome:'Live demo. The production chart, home page figures, assets and job openings are all editable from the admin.',
 tools:'Django, PostgreSQL on Supabase, Leaflet, SVG, Vercel',
 top:['Leaflet','SVG charts'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhay-oilandgas.vercel.app/',alt:'Jhay Energy homepage beside a photo of an offshore platform'},

{id:'jhayne-store',t:'Jhayne Store',room:'The Salon',kit:'salon',k:'E-commerce · Self-initiated demo, live',y:'2026',bg:'#6b2c3e',ink:'#ffece6',juice:'#f08a6c',cover:'jhayne-store',wide:1,
 s:'Wigs and bundles sold the way Lagos shoppers already buy: on WhatsApp. Prices change with length, so each length is priced separately. Checkout saves the order and its lines in one transaction, with prices fixed at that moment, then opens the shop’s chat with the order written out.',
 brief:'A self-initiated demo for a fictional brand. Lagos hair shoppers already order on WhatsApp, and wig prices change with length. The store had to fit that habit while still giving the owner a proper record of every order.',
 role:'Self-initiated. I designed and built it end to end.',
 approach:['Each product has a price for its shortest length and a price for every other length, kept in whole naira.','Checkout saves the order and its lines in one database transaction, with prices fixed at that moment, then opens WhatsApp with the whole order typed out.','An admin for products, prices by length and orders; light and dark themes; Django and PostgreSQL on Supabase, deployed on Vercel.'],
 outcome:'Live demo. Every checkout is saved in the admin as well as sent to WhatsApp.',
 tools:'Django, PostgreSQL on Supabase, JavaScript, Vercel',
 top:['JavaScript'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhayne-store.vercel.app/',alt:'Jhayne Store homepage: “Wigs and bundles, cut to the length you want”'},

{id:'result-portal',t:'Result Portal',room:'The Records Office',kit:'records',k:'Academic results portal · Live',y:'2025',bg:'#2c3f94',ink:'#eef1ff',juice:'#8fa6ff',cover:'result-portal',shot:'result-portal-full',
 s:'Students sign in and see their results and semester GPA. A Django REST backend models sessions, departments, courses, registrations and results; staff upload scores, and nothing reaches a student until it is published. React front end.',
 brief:'A university needs results to reach students accurately and only when they are final: staff upload scores, students see their grades and semester GPA, and nothing half-finished should leak out.',
 role:'Personal project. I built the Django backend and the React front end.',
 approach:['A custom user model with separate student and staff profiles, plus academic sessions, departments, courses and course registrations.','Each result hangs off a course registration (one result per registration) and records the score, grade, grade point and which staff member uploaded it.','Results and semester reports both carry an is_published flag, and the semester GPA is calculated only from published results, weighted by course units.','The API runs in Docker on Render with PostgreSQL, with Swagger docs; the React 19 front end is built with Vite and hosted on Vercel.'],
 outcome:'Live at northstar-uni.vercel.app, with the front end and the backend in public repositories.',
 tools:'Python, Django, Django REST Framework, PostgreSQL, Docker, Render, React 19, Vite, Vercel',
 top:['React'],heart:['Python','Django'],base:['PostgreSQL','Docker','Data modelling'],url:'https://northstar-uni.vercel.app/',repo:'https://github.com/udochi-coder/Django-Project',repo2:'https://github.com/udochi-coder/Northstar-Uni-Frontend',alt:'Result Portal sign-in screen for Northstar University'},

{id:'lumen-pharmacy',t:'Lumen Pharmacy',room:'The Apothecary',kit:'apothecary',k:'3D front-end concept · Live demo',y:'2026',bg:'#cdeedf',ink:'#0f2a1f',juice:'#e2483d',cover:'lumen-pharmacy',wide:1,
 s:'A 3D online pharmacy concept. Sixteen medicines are generated in code, with no model files: caps twist off and tablets spill, blister packs pop, syrups pour into a measuring cup. Search, a basket and a demo checkout complete the store.',
 brief:'A concept: an online pharmacy where people can see their medicine before it arrives.',
 role:'Self-initiated concept. I designed and built it.',
 approach:['Sixteen medicines are live 3D models generated in code, with no photos or model files.','Bottle caps twist off and tablets spill out with simple physics, blister packs slide out of their boxes and pop, syrups pour into a measuring cup and creams squeeze from the tube.','Category browsing, search, a basket and a demo checkout complete the store. React, Three.js and React Three Fiber on Vite.'],
 outcome:'Live demo. The checkout is a demo and takes no real orders.',
 tools:'React, Three.js, React Three Fiber, Vite, Vercel',
 top:['React','Three.js'],heart:[],base:['Vercel'],url:'https://lumen-pharmacy-seven.vercel.app',alt:'Lumen Pharmacy homepage: “See your medicine before it arrives” beside floating 3D medicine bottles, a blister box and a cream tube'},

{id:'scentified-3d',t:'Scentified 3D',room:'The Perfumery',kit:'perfumery',k:'3D front-end concept · Live demo',y:'2026',bg:'#0b5a3a',ink:'#f6ecdc',juice:'#d9a94f',cover:'scentified-3d',wide:1,
 s:'A 3D storefront concept for a luxury perfume retailer. Nine fragrances come as glass bottles you can turn and spray, a finder matches scents to your taste, and the bag writes the order for WhatsApp.',
 brief:'A concept storefront for a luxury perfume retailer, built around handling the bottles.',
 role:'Self-initiated concept. I designed and built it.',
 approach:['Nine fragrances appear as glass bottles that visitors can turn and spray.','A scent finder matches perfumes to taste, and the shopping bag writes the order for WhatsApp.'],
 outcome:'Live demo.',
 tools:'Three.js, JavaScript, Vercel',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://scentified-3d.vercel.app/',alt:'Scentified 3D store: a glass perfume bottle standing inside the word “scentified” on a green background'},

{id:'dye-lab-3d',t:'Dye Lab 3D',room:'The Dye Room',kit:'dyeroom',k:'3D front-end concept · Live demo',y:'2026',bg:'#1b2768',ink:'#f2f5ff',juice:'#f0a616',cover:'dye-lab-3d',wide:1,
 s:'A 3D concept for a Lagos label known for hand-dyed agbadas. A model wears seven outfits in cloth that moves as you turn her, and visitors can draw their own wax print and see her wear it.',
 brief:'A concept for a Lagos label known for hand-dyed agbadas: let shoppers walk around the clothes before they buy.',
 role:'Self-initiated concept. I designed and built it.',
 approach:['A 3D model wears seven outfits in cloth that moves as you turn her.','Visitors can draw their own wax print and see her wear it.'],
 outcome:'Live demo.',
 tools:'Three.js, JavaScript, Vercel',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://dyelab-3d.vercel.app/',alt:'Dye Lab 3D concept: a 3D model in a golden yellow agbada beside the headline “Walk around it before you wear it”'},

{id:'irisi',t:'Ìrísí',room:'The Dressing Room',kit:'dressing',k:'Front-end concept · Live demo',y:'2026',bg:'#b9b7bd',ink:'#18161d',juice:'#5d1234',cover:'irisi',wide:1,
 s:'An original Lagos wig brand where one model wears every wig and only the hair changes. Wigs drop onto her bare cap, swatches recolour just the hair, and shoppers compare hairlines side by side before a demo checkout.',
 brief:'An original wig brand built around one idea: the wig changes, the model doesn’t.',
 role:'Self-initiated concept. I designed and built it.',
 approach:['Every wig is shown on one model whose face is the same photograph in every picture. Each wig drops onto her bare wig cap.','Colour swatches cut from real hair recolour only the wig, and shoppers compare hairlines side by side.','A four-question wig finder, pricing by length, lace and density, and a demo checkout. Next.js on Vercel.'],
 outcome:'Live demo. The checkout is a demo and takes no real orders.',
 tools:'Next.js, React, Vercel',
 top:['Next.js','React'],heart:[],base:['Vercel'],url:'https://hair-brand-3d.vercel.app/',alt:'Ìrísí wig store: the headline “The wig changes. She doesn’t.” beside the model in a long copper wig'},

{id:'peacestore',t:'PeaceStore',room:'The Corner Shop',kit:'shop',k:'Storefront · Early React build',y:'2025',bg:'#f4a88c',ink:'#33100c',juice:'#6a3be0',cover:'ecommerce',shot:'ecommerce-full',
 s:'A responsive React storefront with product listings, a Redux cart where items can be added, updated and removed, and a checkout flow.',
 brief:'An early React build: a storefront with a cart and a checkout flow.',
 role:'Personal project. I built it.',
 approach:['Responsive product listings.','A Redux cart where items can be added, updated and removed, and a checkout flow.'],
 outcome:'Live.',
 tools:'React, Redux, JavaScript',
 top:['React','JavaScript'],heart:['Redux'],base:[],url:'https://e-commerce-app-kappa-opal.vercel.app/',alt:'PeaceStore “Featured products” page'},

{id:'budget-tracker',t:'Budget Tracker',room:'The Ledger Nook',kit:'ledger',k:'Personal finance app · Early React build',y:'2025',bg:'#7fcac3',ink:'#06302f',juice:'#e0a21b',cover:'budget-tracker',wide:1,
 s:'Where did my money go? A React app for tracking income, expenses and categories, with Firebase for storage and hosting.',
 brief:'Where did my money go? An early React build for tracking income, expenses and categories.',
 role:'Personal project. I built it.',
 approach:['A React app for income, expenses and categories.','Firebase for data storage and hosting.'],
 outcome:'Live.',
 tools:'React, Firebase, JavaScript',
 top:['React','JavaScript'],heart:[],base:['Firebase'],url:'https://budgettracker-632f3.web.app',alt:'Budget Tracker sign-in screen with email and password fields'}];

/* The house, top to bottom. Ground floor is fixed: studio, foyer (double width), post room. */
export const floors=[
 {name:'The attic',rooms:['budget-tracker']},
 {name:'Third floor',rooms:['scentified-3d','dye-lab-3d','irisi','peacestore']},
 {name:'Second floor',rooms:['jhay-energy','jhayne-store','result-portal','lumen-pharmacy']},
 {name:'First floor',rooms:['manharrtan','oyawork','fooddash','jhaypee-homes']}];

/* Extra public code that is not a room of its own. */
export const code=[
 ['OyaWork API','https://github.com/udochi-coder/Oyawork-backend','Django REST, escrow payments, matching, 44 tests'],
 ['OyaWork client','https://github.com/udochi-coder/Oyawork-frontend','React and TypeScript'],
 ['FoodDash front end','https://github.com/udochi-coder/FoodDash-CloudFlare','Team project: the React front end I designed'],
 ['Result Portal API','https://github.com/udochi-coder/Django-Project','Django REST, publish-gated results and GPA'],
 ['Result Portal client','https://github.com/udochi-coder/Northstar-Uni-Frontend','React and Vite'],
 ['Student Management API','https://github.com/udochi-coder/Student-Management-Service','FastAPI and MongoDB, unique indexes, 12 tests']];

export const api={t:'Student Management API',tools:['Python','FastAPI','REST APIs']};

export const me={
 name:'Peace Udochi',role:'Backend engineer, full-stack when the product needs it',place:'Lagos, Nigeria',
 intro:'I design the APIs, data models and services that have to keep working after launch, and build the React or Next.js front end on top. My latest client platform takes loan applications and ID documents in production on AWS.',
 avail:'Open to backend and full-stack roles · Lagos or remote',
 linkedin:'https://www.linkedin.com/in/udochi-peace',github:'https://github.com/udochi-coder',cv:'/Peace-Udochi-CV.pdf'};

export const studio={
 bio:['Most of my work is backend: REST APIs, PostgreSQL data models, business logic in Python or Go, and deployments I can stand behind. When a product needs an interface, I build that too, in React or Next.js.','Before engineering I ran customer fulfilment, logistics, a call centre and sales teams in Lagos. That work is mostly edge cases: the wrong address, the double order, the payment that cleared but never showed up. So I ask a lot of questions before I build, and I choose simple systems I can debug quickly over clever ones.','Right now I’m a backend engineering intern at Tavcorp, I review AI-generated code at SuperAnnotate, and I teach Django at EdPassare Tech School, which keeps my fundamentals honest.'],
 strengths:[['Money and personal data, handled safely','Row-locked wallets and idempotent webhooks in OyaWork; field-level encryption and private document storage in Manharrtan.'],['States that can’t go wrong','Explicit state machines for loan applications and bookings, with the illegal moves refused and tested.'],['Shipping to production','Docker, Nginx, AWS (EC2, RDS, S3), Render and Vercel, with deploy guides someone else can follow.'],['Full-stack when needed','React, Next.js and TypeScript on top of the APIs I build.']],
 process:[['Ask first','Six years in operations taught me to find out what happens after launch before writing code.'],['Model the data and the states','Get the tables, statuses and allowed moves right, and the rest of the code gets simpler.'],['Guard the edges','Validation, permissions, row locks and tests around the parts that touch money or personal data.'],['Ship and write it down','Deploy it, then document how it runs so the next person isn’t guessing.']],
 want:'Backend and full-stack roles, in Lagos or remote, and products that need a careful engineer.'};

export const hero={bg:'#140b24',ink:'#f5efff',juice:'#4b1fa6'};
export const tools=[
 ['Interface','What people see',[['React','#4cc3e8'],['TypeScript','#3f74d1'],['JavaScript','#f0c52e'],['Next.js','#5a5560'],['Redux','#8a55d6'],['Three.js','#2fae7a']]],
 ['Logic','APIs and rules',[['Django','#1f7a52'],['Python','#3d7ab8'],['Go','#27b5cf'],['REST APIs','#ef6a3a'],['FastAPI','#12a08a'],['WebSockets','#f0642f']]],
 ['Data','Storage and hosting',[['PostgreSQL','#36619a'],['Supabase','#3bc489'],['Firebase','#f59a1c'],['Docker','#2f8fe6'],['AWS','#e8862a'],['Vercel','#4a3540']]]];
export const exp=[
['Backend Engineering Intern','Tavcorp, remote','2026 to now','Build and maintain backend services and REST APIs in Python with Django and FastAPI, design the data models behind them, and ship features with the frontend team through code review and daily standups.'],
['AI Data Trainer','SuperAnnotate, contract, remote','2026 to now','Review AI-generated code for correctness, edge cases and failure modes, and write guideline-based feedback used to improve model accuracy.'],
['Full-Stack Engineer','Manharrtan Capital, contract','2026','Built and shipped the firm’s production website and loan application platform end to end in one month: Next.js, Django REST and PostgreSQL, field-level encryption for NIN, BVN and account numbers, ID documents in a private S3 bucket, an audited approval workflow with role-based access, 16 tests, and Docker on AWS (EC2, RDS, S3) behind Nginx.'],
['Full-Stack Python Instructor','EdPassare Tech School, contract','2026','Teach Django (models, views, templates and URL routing) and review students’ code with written feedback.'],
['Software Engineer Trainee','Semicolon Africa, Lagos','2025 to 2026','Built and consumed REST APIs in cross-functional teams, worked through code reviews and Agile ceremonies, and strengthened data structures and algorithms.'],
['Operations, logistics and customer roles','Six years before and alongside engineering','2020 to 2026','Head of Operations and Head of Customer Fulfilment at Healthily Vitae NG, Logistics Manager at Native Delight, Call Centre Manager at Intertrade Supply, Sales Manager at Ejim Ltd, and data entry for KIRRO.AI. I owned what happened after an order was placed: a wrong address, a missing item or a bad record ended up with me. My habits around data integrity and edge cases started there.']];
export const edu=[['Diploma in Software Engineering','Semicolon Africa','2025 to 2026'],['Diploma in Cloud Engineering','AltSchool Africa','2024 to 2025'],['B.Sc. Accounting','Imo State University','2023'],['Certificate in Business','Henley Business School','2026'],['Certificate in Prompt Engineering','Udemy','2025']];
export const also='Java, Pydantic, MySQL, MongoDB, Nginx, Git and GitHub, CI/CD, and AWS across EC2, RDS, S3 and IAM';
