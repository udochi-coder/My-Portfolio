// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit this file to change text, projects, links and SEO settings.
//  Everything here is rendered into the page's HTML at build time,
//  so search engines and AI tools can read it without running JS.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://peace-udochi-portfolio.vercel.app',
  // Google Search Console → "HTML tag" method: paste only the content="…" value here.
  googleSiteVerification: '',
  // Contact form delivery (Web3Forms). Paste your Web3Forms access key here.
  // It is safe to be public: it only lets people send messages to you.
  // Until a key is set, the form opens a pre-filled Gmail message instead.
  web3formsKey: '4155a8d0-08b8-4f07-87b4-be255d43f3f8'
};

export const profile = {
  name: 'Peace Udochi',
  title: 'Software Engineer',
  specialty: 'Backend & Full-Stack Engineer',
  location: 'Lagos, Nigeria',
  email: 'ashiegbuudochi@gmail.com',
  github: 'https://github.com/udochi-coder',
  linkedin: 'https://www.linkedin.com/in/udochi-peace',
  cv: '/Peace-Udochi-CV.pdf',
  photo: {
    src: '/me/peace-udochi-1000.webp',
    srcSmall: '/me/peace-udochi-640.webp',
    jpg: '/me/peace-udochi.jpg',
    square: '/me/peace-udochi-square.jpg',
    alt: 'Portrait of Peace Udochi, with long copper braids and a black T-shirt, in front of a colourful painting of a waterfront'
  },
  intro:
    'Backend engineer, full-stack when the product needs it. I design the APIs, data models and services that have to keep working after launch, and build the React or Next.js front end on top.',
  introMore:
    'Before engineering I ran customer fulfilment, logistics, a call centre and sales teams in Lagos, which is where my habits around data integrity and edge cases come from.',
  available: 'Open to backend and full-stack roles'
};

// Projects live in src/content.mjs only: the page and the structured data both read them from there.

// Smaller builds without screenshots.
export const moreWork = [
  {
    title: 'Student Management API',
    text: 'The same student records API built twice, in Flask and in FastAPI: CRUD for students, courses and enrolments, request validation and structured errors.',
    stack: ['Python', 'Flask', 'FastAPI'],
    live: ''
  }
];

// From the CV. Newest first.
export const experience = [
  {
    role: 'Backend Engineering Intern',
    org: 'Tavcorp',
    meta: 'Remote',
    years: '2026 – Present',
    text: 'Build and maintain backend services and REST APIs in Python (Django, FastAPI), design data models, and ship features with the frontend team through code reviews and standups.'
  },
  {
    role: 'AI Data Trainer',
    org: 'SuperAnnotate',
    meta: 'Contract, remote',
    years: '2026 – Present',
    text: 'Review AI-generated code for correctness, edge cases and failure modes, and write guideline-based feedback used to improve model accuracy.'
  },
  {
    role: 'Full-Stack Engineer',
    org: 'Manharrtan Capital',
    meta: 'Contract',
    years: '2026',
    text: 'Built and shipped the firm’s production website and loan application platform end to end in one month: Next.js, Django REST and PostgreSQL, encrypted applicant data, private S3 storage for ID documents, a role-based staff admin, and Docker on AWS behind Nginx.'
  },
  {
    role: 'Full-Stack Python Instructor',
    org: 'EdPassare Tech School',
    meta: 'Contract',
    years: '2026',
    text: 'Teach Django (models, views, templates, URL routing) and review students’ code with written feedback.'
  },
  {
    role: 'Software Engineer Trainee',
    org: 'Semicolon Africa',
    meta: 'Lagos',
    years: '2025 – 2026',
    text: 'Built and consumed REST APIs in cross-functional teams, took part in code reviews and Agile ceremonies, and strengthened data structures and algorithms.'
  }
];

export const earlierCareer = {
  years: '2020 – 2026',
  text: 'Before and alongside engineering: Head of Operations and Head of Customer Fulfilment at Healthily Vitae NG, data entry for KIRRO.AI, Sales Manager at Ejim Ltd, Call Centre Manager at Intertrade Supply, Logistics Manager at Native Delight, and customer service and front-desk roles where it started.'
};

export const education = [
  { school: 'Semicolon Africa', award: 'Diploma in Software Engineering', years: '2025 – 2026' },
  { school: 'AltSchool Africa', award: 'Diploma in Cloud Engineering', years: '2024 – 2025' },
  { school: 'Imo State University', award: 'B.Sc. Accounting', years: '2023' },
  { school: 'Henley Business School', award: 'Certificate in Business', years: '2026' },
  { school: 'Udemy', award: 'Certificate in Prompt Engineering', years: '2025' }
];

// Tools: `mark` is a short monogram drawn in the tile (no brand logos).
export const tools = [
  { name: 'Go', mark: 'Go', use: 'Golang backend services and APIs' },
  { name: 'Python', mark: 'Py', use: 'Backend, scripting and data work' },
  { name: 'Django', mark: 'Dj', use: 'Web apps and REST APIs with DRF' },
  { name: 'Java', mark: 'Jv', use: 'Object-oriented programming' },
  { name: 'React', mark: 'Re', use: 'Interfaces and single-page apps' },
  { name: 'JavaScript', mark: 'JS', use: 'Frontend logic and tooling' },
  { name: 'REST APIs', mark: '{ }', use: 'Design, build and document' },
  { name: 'PostgreSQL', mark: 'Pg', use: 'Data modelling and queries' }
];

export const alsoUse = ['FastAPI', 'Flask', 'Pydantic', 'TypeScript', 'Next.js', 'Redux', 'MySQL', 'MongoDB', 'Firebase', 'Docker', 'AWS (EC2, RDS, S3, IAM)', 'Nginx', 'Vercel', 'Cloudflare Workers', 'Supabase', 'Git & GitHub', 'CI/CD'];
