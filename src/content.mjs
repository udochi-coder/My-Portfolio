export const projects=[
{id:'oyawork',t:'OyaWork',k:'Job marketplace, in progress',y:'2026',bg:'#a9d8a0',ink:'#0f2a1a',juice:'#1f9a4a',cover:'oyawork',
 s:'Connects workers in Lagos directly with employers. A Django REST API handles onboarding, profiles, job posting, hiring requests and matching, with a React and TypeScript frontend.',
 top:['React','TypeScript'],heart:['Django REST'],base:['PostgreSQL'],url:'https://oyawork-seven.vercel.app/',alt:'OyaWork welcome screen reading “Find trusted workers near you”'},
{id:'manharrtan',t:'Manharrtan Capital',k:'Client project, live in production',y:'2026',bg:'#24485a',ink:'#f3f1ea',juice:'#5fb4d6',cover:'manharrtan',wide:1,
 s:'The production website and loan application platform for a Lagos finance firm, built end to end in a one-month contract: role-based admin, encrypted fields, private S3 storage for applicant IDs, and AWS behind Nginx.',
 top:['Next.js','TypeScript'],heart:['Django REST'],base:['PostgreSQL','Docker','AWS'],url:'https://manharrtancapital.com',alt:'Manharrtan Capital homepage: “Bridge the gap in your cash flow”'},
{id:'scentified-3d',t:'Scentified 3D',k:'Perfume store concept, live',y:'2026',bg:'#0b5a3a',ink:'#f6ecdc',juice:'#d9a94f',cover:'scentified-3d',wide:1,
 s:'A 3D storefront concept for Scentified, a luxury perfume retailer. Nine fragrances come as glass bottles you can turn and spray, a finder matches scents to your taste, and the bag writes the order for WhatsApp.',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://scentified-3d.vercel.app/',alt:'Scentified 3D store: a glass perfume bottle standing inside the word “scentified” on a green background'},
{id:'dye-lab-3d',t:'Dye Lab 3D',k:'Fashion store concept, live',y:'2026',bg:'#1b2768',ink:'#f2f5ff',juice:'#f0a616',cover:'dye-lab-3d',wide:1,
 s:'A 3D concept for Dye Lab, the Lagos label known for its hand-dyed agbadas. A 3D model wears seven outfits in cloth that moves as you turn her, and visitors can draw their own wax print and see her wear it.',
 top:['Three.js','JavaScript'],heart:[],base:['Vercel'],url:'https://dyelab-3d.vercel.app/',alt:'Dye Lab 3D concept: a 3D model in a golden yellow agbada beside the headline “Walk around it before you wear it”'},
{id:'irisi',t:'Ìrísí',k:'Wig store concept, live',y:'2026',bg:'#b9b7bd',ink:'#18161d',juice:'#5d1234',cover:'irisi',wide:1,
 s:'An original Lagos wig brand where one model wears every wig and her face never changes, only the hair. Each wig drops onto her bare cap, colours recolour just the hair, and shoppers compare hairlines side by side before a demo checkout.',
 top:['Next.js','React'],heart:[],base:['Vercel'],url:'https://hair-brand-3d.vercel.app/',alt:'Ìrísí wig store: the headline “The wig changes. She doesn’t.” beside the model in a long copper wig'},
{id:'lumen-pharmacy',t:'Lumen Pharmacy',k:'Pharmacy store concept, live',y:'2026',bg:'#cdeedf',ink:'#0f2a1f',juice:'#e2483d',cover:'lumen-pharmacy',wide:1,
 s:'A 3D online pharmacy concept. Sixteen medicines are live models built in code: caps twist off and tablets spill out, blister packs slide out and pop, syrups pour into a measuring cup and creams squeeze from the tube. Search, a basket and a demo checkout complete the store.',
 top:['React','Three.js'],heart:[],base:['Vercel'],url:'https://lumen-pharmacy-seven.vercel.app',alt:'Lumen Pharmacy homepage: “See your medicine before it arrives” beside floating 3D medicine bottles, a blister box and a cream tube'},
{id:'jhayne-store',t:'Jhayne Store',k:'Hair e-commerce store, live',y:'2026',bg:'#6b2c3e',ink:'#ffece6',juice:'#f08a6c',cover:'jhayne-store',wide:1,
 s:'Wigs and hair bundles, sold through WhatsApp. Shoppers choose a length and fill a bag, then the order opens in the shop’s chat already written out and is saved for the owner to track.',
 top:['JavaScript'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhayne-store.vercel.app/',alt:'Jhayne Store homepage: “Wigs and bundles, cut to the length you want”'},
{id:'jhaypee-homes',t:'Jhaypee Homes',k:'Real estate platform, live',y:'2026',bg:'#e3b04b',ink:'#2b1a06',juice:'#b5521b',cover:'jhaypee-homes',wide:1,
 s:'A Lagos property site for buying, renting and shortlets. Filters update the listings and a synced map instantly, each home has a cost calculator, and visitors book inspections online.',
 top:['JavaScript','Leaflet'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhaypee-realestate.vercel.app/',alt:'Jhaypee Homes homepage: “Find a Lagos home that fits how you live”'},
{id:'jhay-energy',t:'Jhay Energy',k:'Oil and gas company site, live',y:'2026',bg:'#ee7a45',ink:'#2a0e04',juice:'#1d0f0a',cover:'jhay-energy',wide:1,
 s:'A corporate site for a Niger Delta producer. An interactive operations map filters fields, plant, terminal and pipeline, a chart switches between oil and gas, and job applications land in the admin by role.',
 top:['Leaflet','SVG charts'],heart:['Django'],base:['PostgreSQL','Supabase','Vercel'],url:'https://jhay-oilandgas.vercel.app/',alt:'Jhay Energy homepage beside a photo of an offshore platform'},
{id:'result-portal',t:'Result Portal',k:'Academic results platform',y:'2025',bg:'#2c3f94',ink:'#eef1ff',juice:'#8fa6ff',cover:'result-portal',
 s:'A Django portal where students sign in and view their academic results. I built the backend logic and data models for managing results, and the student-facing sign-in and results pages.',
 top:[],heart:['Python','Django'],base:['PostgreSQL','Data modelling'],url:'https://northstar-uni.vercel.app/',alt:'Result Portal sign-in screen for Northstar University'},
{id:'fooddash',t:'FoodDash',k:'Food ordering and delivery platform',y:'2025',bg:'#8e1f8c',ink:'#fff0fb',juice:'#ff5fa8',cover:'fooddash',
 s:'Customers browse the menu, build a cart and check out. A Go API handles authentication, restaurant management, orders and payments, deployed on Cloudflare Workers.',
 top:['React'],heart:['Go','REST APIs','Authentication'],base:['Cloudflare Workers'],url:'https://food-dash-app-nine.vercel.app/',alt:'FoodDash mobile home screen: “What are you craving?”'},
{id:'budget-tracker',t:'Budget Tracker',k:'Personal finance app',y:'2025',bg:'#7fcac3',ink:'#06302f',juice:'#e0a21b',cover:null,
 s:'Where did my money go? A React app for tracking income, expenses and categories, with Firebase for data storage and hosting.',
 top:['React','JavaScript'],heart:[],base:['Firebase'],url:'https://budgettracker-632f3.web.app',alt:''},
{id:'peacestore',t:'PeaceStore',k:'E-commerce storefront',y:'2025',bg:'#f4a88c',ink:'#33100c',juice:'#6a3be0',cover:'ecommerce',
 s:'A responsive React storefront with product listings, a cart where items can be added, updated and removed, and a checkout flow.',
 top:['React','JavaScript'],heart:['Redux'],base:[],url:'https://e-commerce-app-kappa-opal.vercel.app/',alt:'PeaceStore “Featured products” page'}];
export const api={t:'Student Management API',tools:['Python','Flask','FastAPI','REST APIs']};
export const hero={bg:'#140b24',ink:'#f5efff',juice:'#4b1fa6'};
export const hello={bg:'#b794f6',ink:'#1a0f2e'};
export const blend={bg:'#f6c3cf',ink:'#1a0f2e'};
export const tools=[
 ['Interface','What people see',[['React','#4cc3e8'],['TypeScript','#3f74d1'],['JavaScript','#f0c52e'],['Next.js','#5a5560'],['Redux','#8a55d6'],['Three.js','#2fae7a']]],
 ['Logic','APIs and rules',[['Django','#1f7a52'],['Python','#3d7ab8'],['Go','#27b5cf'],['REST APIs','#ef6a3a'],['FastAPI','#12a08a'],['Flask','#a7978c']]],
 ['Data','Storage and hosting',[['PostgreSQL','#36619a'],['Supabase','#3bc489'],['Firebase','#f59a1c'],['Docker','#2f8fe6'],['AWS','#e8862a'],['Cloudflare Workers','#f0642f'],['Vercel','#4a3540']]]];
export const exp=[
['Backend Engineering Intern','Tavcorp, remote','2026 to now','Build and maintain backend services and REST APIs in Python (Django, FastAPI), design data models, and ship features with the frontend team through code reviews and standups.'],
['AI Data Trainer','SuperAnnotate, contract, remote','2026 to now','Review AI-generated code and content for correctness and edge cases, and write guideline-based feedback that improves model accuracy.'],
['Full-Stack Engineer','Manharrtan Capital, contract','2026','Built and deployed the company’s production website and loan application platform end to end on AWS.'],
['Full-Stack Python Instructor','EdPassare Tech School, contract','2026','Teach Django (models, views, templates, URL routing) and review students’ code with written feedback.'],
['Software Engineer Trainee','Semicolon Africa, Lagos','2025 to 2026','Built and consumed REST APIs in cross-functional teams, took part in code reviews and Agile ceremonies, and strengthened data structures and algorithms.'],
['Operations, sales and customer roles','Six years before and alongside engineering','2020 to 2026','Head of Operations and Head of Customer Fulfilment at Healthily Vitae NG, data entry for KIRRO.AI, Sales Manager at Ejim Ltd, Call Center Manager at Intertrade Supply, Logistics Manager at Native Delight, and customer service and front-desk roles where it started.']];
export const edu=[['Diploma in Software Engineering','Semicolon Africa','2025 to 2026'],['Diploma in Cloud Engineering','AltSchool Africa','2024 to 2025'],['Certificate in Business','Henley Business School','2026'],['Certificate in Prompt Engineering','Udemy','2025'],['B.Sc. Accounting','Imo State University','2023']];
export const also='Java, Pydantic, MySQL, MongoDB, Nginx, Git and GitHub, CI/CD, and AWS across EC2, RDS, S3 and IAM';
