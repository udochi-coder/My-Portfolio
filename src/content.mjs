// Order matters: backend and full-stack work first, front-end concepts after, early builds last.
// `cs:1` adds a "Read the case study" link to the matching entry in `cases` below.
export const projects=[
{id:'manharrtan',t:'Manharrtan Capital',k:'Client platform · Live in production',y:'2026',bg:'#24485a',ink:'#f3f1ea',juice:'#5fb4d6',cover:'manharrtan',wide:1,cs:1,
 s:'A Lagos finance firm needed loan applications, ID documents included, taken online within a one-month contract. I built it end to end: Next.js, a Django REST API and PostgreSQL, encrypted applicant fields, IDs in a private S3 bucket, a role-based staff admin, and Docker on AWS behind Nginx.',
 top:['Next.js','TypeScript'],heart:['Django REST'],base:['PostgreSQL','Docker','AWS'],url:'https://manharrtancapital.com',alt:'Manharrtan Capital homepage: “Bridge the gap in your cash flow”'},
{id:'oyawork',t:'OyaWork',k:'Two-sided marketplace · In progress',y:'2026',bg:'#a9d8a0',ink:'#0f2a1a',juice:'#1f9a4a',cover:'oyawork',cs:1,
 s:'Hiring manual and trade workers in Lagos still runs on word of mouth. OyaWork puts both sides on one platform: a Django REST API on PostgreSQL handles onboarding, worker and employer profiles, job posts, hiring requests and matching, with a React and TypeScript client.',
 top:['React','TypeScript'],heart:['Django REST'],base:['PostgreSQL'],url:'https://oyawork-seven.vercel.app/',alt:'OyaWork welcome screen reading “Find trusted workers near you”'},
{id:'fooddash',t:'FoodDash',k:'Ordering platform · Live',y:'2025',bg:'#8e1f8c',ink:'#fff0fb',juice:'#ff5fa8',cover:'fooddash',cs:1,
 s:'Food ordering from menu to checkout, with the backend in Go. The REST API owns authentication, restaurant management, orders and payments and is deployed on Cloudflare Workers, with a React client on top.',
 top:['React'],heart:['Go','REST APIs','Authentication'],base:['Cloudflare Workers'],url:'https://food-dash-app-nine.vercel.app/',alt:'FoodDash mobile home screen: “What are you craving?”'},
{id:'jhaypee-homes',t:'Jhaypee Homes',k:'Property platform · Live',y:'2026',bg:'#e3b04b',ink:'#2b1a06',juice:'#b5521b',cover:'jhaypee-homes',wide:1,cs:1,
 s:'Buying, renting and shortlets in one Lagos property search. Django and PostgreSQL behind filters that update the listings and a Leaflet map together, a cost calculator per listing type, and inspection bookings stored for agents, with a WhatsApp follow-up.',
 top:['JavaScript','Leaflet'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhaypee-realestate.vercel.app/',alt:'Jhaypee Homes homepage: “Find a Lagos home that fits how you live”'},
{id:'jhay-energy',t:'Jhay Energy',k:'Corporate site with admin · Live',y:'2026',bg:'#ee7a45',ink:'#2a0e04',juice:'#1d0f0a',cover:'jhay-energy',wide:1,cs:1,
 s:'A Niger Delta producer’s site with a working back office. An operations map filters fields, gas plant, terminal and pipeline, an SVG chart switches between oil and gas output, and job applications are stored in Django under each open role.',
 top:['Leaflet','SVG charts'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhay-oilandgas.vercel.app/',alt:'Jhay Energy homepage beside a photo of an offshore platform'},
{id:'jhayne-store',t:'Jhayne Store',k:'E-commerce · Live',y:'2026',bg:'#6b2c3e',ink:'#ffece6',juice:'#f08a6c',cover:'jhayne-store',wide:1,
 s:'Wigs and bundles sold the way Lagos shoppers already buy: on WhatsApp. Prices change with length, so the Django and PostgreSQL backend prices each length separately, and checkout writes the order into the shop’s chat and saves it for the owner to track.',
 top:['JavaScript'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhayne-store.vercel.app/',alt:'Jhayne Store homepage: “Wigs and bundles, cut to the length you want”'},
{id:'result-portal',t:'Result Portal',k:'Academic results portal · Live',y:'2025',bg:'#2c3f94',ink:'#eef1ff',juice:'#8fa6ff',cover:'result-portal',
 s:'Students sign in and see their academic results. My part was the backend: the Django data models and logic for managing results, plus the student sign-in and results pages.',
 top:[],heart:['Python','Django'],base:['PostgreSQL','Data modelling'],url:'https://northstar-uni.vercel.app/',alt:'Result Portal sign-in screen for Northstar University'},
{id:'lumen-pharmacy',t:'Lumen Pharmacy',k:'3D front-end concept · Live demo',y:'2026',bg:'#cdeedf',ink:'#0f2a1f',juice:'#e2483d',cover:'lumen-pharmacy',wide:1,
 s:'A 3D online pharmacy concept. Sixteen medicines are generated in code, with no model files: caps twist off and tablets spill, blister packs pop, syrups pour into a measuring cup. Search, a basket and a demo checkout complete the store.',
 top:['React','Three.js'],heart:[],base:['Vercel'],url:'https://lumen-pharmacy-seven.vercel.app',alt:'Lumen Pharmacy homepage: “See your medicine before it arrives” beside floating 3D medicine bottles, a blister box and a cream tube'},
{id:'scentified-3d',t:'Scentified 3D',k:'3D front-end concept · Live demo',y:'2026',bg:'#0b5a3a',ink:'#f6ecdc',juice:'#d9a94f',cover:'scentified-3d',wide:1,
 s:'A 3D storefront concept for a luxury perfume retailer. Nine fragrances come as glass bottles you can turn and spray, a finder matches scents to your taste, and the bag writes the order for WhatsApp.',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://scentified-3d.vercel.app/',alt:'Scentified 3D store: a glass perfume bottle standing inside the word “scentified” on a green background'},
{id:'dye-lab-3d',t:'Dye Lab 3D',k:'3D front-end concept · Live demo',y:'2026',bg:'#1b2768',ink:'#f2f5ff',juice:'#f0a616',cover:'dye-lab-3d',wide:1,
 s:'A 3D concept for a Lagos label known for hand-dyed agbadas. A model wears seven outfits in cloth that moves as you turn her, and visitors can draw their own wax print and see her wear it.',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://dyelab-3d.vercel.app/',alt:'Dye Lab 3D concept: a 3D model in a golden yellow agbada beside the headline “Walk around it before you wear it”'},
{id:'irisi',t:'Ìrísí',k:'Front-end concept · Live demo',y:'2026',bg:'#b9b7bd',ink:'#18161d',juice:'#5d1234',cover:'irisi',wide:1,
 s:'An original Lagos wig brand where one model wears every wig and only the hair changes. Wigs drop onto her bare cap, swatches recolour just the hair, and shoppers compare hairlines side by side before a demo checkout.',
 top:['Next.js','React'],heart:[],base:['Vercel'],url:'https://hair-brand-3d.vercel.app/',alt:'Ìrísí wig store: the headline “The wig changes. She doesn’t.” beside the model in a long copper wig'},
{id:'peacestore',t:'PeaceStore',k:'Storefront · Early React build',y:'2025',bg:'#f4a88c',ink:'#33100c',juice:'#6a3be0',cover:'ecommerce',
 s:'A responsive React storefront with product listings, a Redux cart where items can be added, updated and removed, and a checkout flow.',
 top:['React','JavaScript'],heart:['Redux'],base:[],url:'https://e-commerce-app-kappa-opal.vercel.app/',alt:'PeaceStore “Featured products” page'},
{id:'budget-tracker',t:'Budget Tracker',k:'Personal finance app · Early React build',y:'2025',bg:'#7fcac3',ink:'#06302f',juice:'#e0a21b',cover:null,
 s:'Where did my money go? A React app for tracking income, expenses and categories, with Firebase for storage and hosting.',
 top:['React','JavaScript'],heart:[],base:['Firebase'],url:'https://budgettracker-632f3.web.app',alt:''}];

// Engineering case studies, shown in their own section after the stack picker.
export const cases=[
{id:'manharrtan',t:'Manharrtan Capital',meta:'Client contract, built end to end · Live in production · 2026',url:'https://manharrtancapital.com',
 tools:'Next.js, TypeScript, Django REST, PostgreSQL, Docker, AWS (EC2, S3), Nginx',
 problem:'A registered Lagos finance firm (bridge finance, invoice discounting, LPO and payday loans) needed a public site and an online application flow within a one-month contract. Every application carries personal and financial details and a government ID, so a leaked or lost application is a liability for the business, not just a bug.',
 built:'A Next.js and TypeScript front end serves the public pages and the application form. A Django REST API on PostgreSQL stores applications and runs the staff workflow. Sensitive applicant fields are encrypted at rest, and ID uploads go to a private S3 bucket instead of public storage. Staff review applications in a role-based admin, applicants get a reference number and a confirmation email, and decisions go out by email. The whole stack runs in Docker on AWS behind Nginx.',
 decisions:['Django REST over a lighter framework: authentication, permissions, admin and migrations come built in, which is what a one-month deadline with a staff review step needed.','AWS over an all-in-one host: private S3 storage and control of the server mattered more than one-click deploys, at the cost of running Nginx and Docker myself.','Encrypting fields as well as the disk: a database dump or an over-broad admin view does not show identity data in plain text.']},
{id:'oyawork',t:'OyaWork',meta:'Own product · In progress · 2026',url:'https://oyawork-seven.vercel.app/',
 tools:'Django REST, PostgreSQL, React, TypeScript',
 problem:'Hiring manual and trade workers in Lagos still runs on word of mouth. A marketplace for it has two kinds of user with different data, different permissions and different reasons to come back, sharing one system.',
 built:'A Django REST API on PostgreSQL covers onboarding, worker and employer profiles, job posting, hiring requests and matching. A React and TypeScript client consumes it.',
 decisions:['Worker and employer profiles are modelled separately, so each side’s fields and permissions stay separate as the product grows.','Hiring requests are stored records with a status rather than messages, so a hire can be followed from job post to request to match.','TypeScript on the client, so changes to API response shapes fail at compile time instead of in a user’s browser.']},
{id:'fooddash',t:'FoodDash',meta:'Own project · Live · 2025',url:'https://food-dash-app-nine.vercel.app/',
 tools:'Go, REST APIs, authentication, Cloudflare Workers, React',
 problem:'Ordering is where application state goes wrong: menus, carts, orders and payments have to agree with each other, and only the right user may change each of them.',
 built:'A Go REST API handles authentication, restaurant management, orders and payments, and is deployed on Cloudflare Workers. A React client lets customers browse menus, build a cart and check out.',
 decisions:['Go for the API: a small, typed service with quick start-up suits an edge runtime.','Cloudflare Workers instead of a long-running server: no machines to manage and requests served close to users, in exchange for working inside the Workers runtime’s limits.']},
{id:'jhaypee-homes',t:'Jhaypee Homes',meta:'Live · 2026',url:'https://jhaypee-realestate.vercel.app/',
 tools:'Django, PostgreSQL on Supabase, Leaflet, JavaScript, Vercel',
 problem:'Sale, rental and shortlet listings are priced in different ways but share one search. The listings and the map must never disagree, and an inspection request has to reach an agent even if nobody opens WhatsApp.',
 built:'Django and PostgreSQL (hosted on Supabase) behind a JavaScript front end. Filters update the listings and a Leaflet map together. Each home has a photo viewer and a calculator that matches its listing type: mortgage for sale, move-in costs for rent, stay price for shortlets. Inspection bookings are saved for agents, with a WhatsApp follow-up. Deployed on Vercel.',
 decisions:['Managed PostgreSQL on Supabase with Django on Vercel: no server to run for a content-heavy site, at the cost of serverless cold starts.','Bookings are written to the database first and WhatsApp is the follow-up, so no lead exists only in a chat.']},
{id:'jhay-energy',t:'Jhay Energy',meta:'Live · 2026',url:'https://jhay-oilandgas.vercel.app/',
 tools:'Django, PostgreSQL on Supabase, Leaflet, SVG, Vercel',
 problem:'An operator’s site has to show where its assets are (fields, a gas plant, a terminal, a pipeline), what they produce, and take job applications that staff can sort by role instead of digging through an inbox.',
 built:'A Leaflet operations map with filters by asset type and a details panel for each. A production chart in SVG switches between oil and gas. A careers section stores each application against its role, so the Django admin lists applicants per opening. Django and PostgreSQL on Supabase, deployed on Vercel.',
 decisions:['SVG for the production chart instead of a chart library: one chart did not justify the extra JavaScript.','Applications linked to a role record rather than sent by email, so nothing is lost and each opening has its own list.']}];

export const api={t:'Student Management API',tools:['Python','Flask','FastAPI','REST APIs']};
export const hero={bg:'#140b24',ink:'#f5efff',juice:'#4b1fa6'};
export const hello={bg:'#b794f6',ink:'#1a0f2e'};
export const blend={bg:'#f6c3cf',ink:'#1a0f2e'};
export const tools=[
 ['Interface','What people see',[['React','#4cc3e8'],['TypeScript','#3f74d1'],['JavaScript','#f0c52e'],['Next.js','#5a5560'],['Redux','#8a55d6'],['Three.js','#2fae7a']]],
 ['Logic','APIs and rules',[['Django','#1f7a52'],['Python','#3d7ab8'],['Go','#27b5cf'],['REST APIs','#ef6a3a'],['FastAPI','#12a08a'],['Flask','#a7978c']]],
 ['Data','Storage and hosting',[['PostgreSQL','#36619a'],['Supabase','#3bc489'],['Firebase','#f59a1c'],['Docker','#2f8fe6'],['AWS','#e8862a'],['Cloudflare Workers','#f0642f'],['Vercel','#4a3540']]]];
export const exp=[
['Backend Engineering Intern','Tavcorp, remote','2026 to now','Build and maintain backend services and REST APIs in Python with Django and FastAPI, design the data models behind them, and ship features with the frontend team through code review and daily standups.'],
['AI Data Trainer','SuperAnnotate, contract, remote','2026 to now','Review AI-generated code for correctness, edge cases and failure modes, and write guideline-based feedback used to improve model accuracy.'],
['Full-Stack Engineer','Manharrtan Capital, contract','2026','Built and shipped the firm’s production website and loan application platform end to end in one month: Next.js, Django REST and PostgreSQL, encrypted applicant data, private S3 storage for ID documents, a role-based staff admin, and Docker on AWS behind Nginx.'],
['Full-Stack Python Instructor','EdPassare Tech School, contract','2026','Teach Django (models, views, templates and URL routing) and review students’ code with written feedback.'],
['Software Engineer Trainee','Semicolon Africa, Lagos','2025 to 2026','Built and consumed REST APIs in cross-functional teams, worked through code reviews and Agile ceremonies, and strengthened data structures and algorithms.'],
['Operations, logistics and customer roles','Six years before and alongside engineering','2020 to 2026','Head of Operations and Head of Customer Fulfilment at Healthily Vitae NG, Logistics Manager at Native Delight, Call Centre Manager at Intertrade Supply, Sales Manager at Ejim Ltd, and data entry for KIRRO.AI. I owned what happened after an order was placed: a wrong address, a missing item or a bad record ended up with me. My habits around data integrity and edge cases started there.']];
export const edu=[['Diploma in Software Engineering','Semicolon Africa','2025 to 2026'],['Diploma in Cloud Engineering','AltSchool Africa','2024 to 2025'],['B.Sc. Accounting','Imo State University','2023'],['Certificate in Business','Henley Business School','2026'],['Certificate in Prompt Engineering','Udemy','2025']];
export const also='Java, Pydantic, MySQL, MongoDB, Nginx, Git and GitHub, CI/CD, and AWS across EC2, RDS, S3 and IAM';
