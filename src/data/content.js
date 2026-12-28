/* Every word on the site is in this file. Edit it, save, and the browser updates by itself. */

export const person = {
  name: 'Shabbir Ahmed',
  shortName: 'Shabbir',
  email: 'shabbirahmed.devv@gmail.com',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/shabbir28' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/muhammadshabbirahmed' },
  ],
};

export const hero = {
  left: {
    lines: ['Full-stack', 'developer'],
    text: "I'm Shabbir Ahmed, a Full-Stack Web Developer and Team Lead",
    detail: 'building scalable web applications and digital products',
  },
  right: {
    lines: ['From idea', 'to launch'],
    text: 'I turn ideas into reliable digital products through thoughtful design, hands-on development, and seamless deployment.',
  },
  cta: 'View My Work',
  imageAlt: 'Illustration of a developer with violet glasses, headphones and a black hoodie',
};

/* The tagline: one entry for each line. The last line is shown in violet. */
export const approach = {
  title: 'How I work',
  tagline: ['Thoughtful design.', 'Clean code.', 'Scalable solutions.'],
  stages: [
    { name: 'Design', text: 'I design intuitive interfaces around user needs and business goals.' },
    { name: 'Develop', text: 'I build scalable applications with clean code, robust APIs, and efficient databases.' },
    { name: 'Deploy', text: 'I test, deploy, and maintain applications for reliable performance in production.' },
  ],
};

export const projectCount = { number: 20, title: 'Projects', text: 'Five selected projects are shown below.' };

/* Projects, in the order they appear.
   picture: a screenshot in the public folder. links: one entry for each button. */
export const projects = [
  {
    name: 'Project Sync',
    text: 'A project management platform for small teams and startups. Projects, tasks, bugs and invitations are tracked in real time on a single board.',
    tools: 'React, Node.js, Express',
    links: [{ label: 'Open the site', url: 'https://project-sync-one.vercel.app/' }, { label: 'See the code', url: 'https://github.com/shabbir28/project-sync' }],
    colour: 'linear-gradient(150deg,#9a7bff,#4a1fe0)', light: '#5b21ff', picture: 'images/project-sync.webp',
  },
  {
    name: 'AssetOps',
    text: 'An IT inventory system for company equipment. Assets, assignments, branches, vendors, purchases and maintenance are managed in one workspace.',
    tools: '',
    links: [{ label: 'Open the site', url: 'https://assetops.goconnectivo.com/' }],
    colour: 'linear-gradient(150deg,#22c3cc,#07636c)', light: '#0b8f99', picture: 'images/assetops.webp',
  },
  {
    name: 'DialVora',
    text: 'A contact center platform for campaigns, inbound and outbound calls, live monitoring and reports, with an AI assistant whose changes always require human confirmation.',
    tools: 'React, TypeScript, Laravel, PostgreSQL',
    links: [{ label: 'Open the site', url: 'https://dialvora.goconnectivo.com/' }],
    colour: 'linear-gradient(150deg,#4c78ff,#1231b8)', light: '#1f49ff', picture: 'images/dialvora.webp',
  },
  {
    name: 'CRM',
    text: 'A CRM that manages leads, vendors, campaigns and data uploads in one place. Each upload is checked against existing records, and only new entries are added.',
    tools: 'React, Node.js, Express, PostgreSQL',
    links: [{ label: 'Open the site', url: 'https://crm.balitech.tech/' }, { label: 'See the code', url: 'https://github.com/shabbir28/Balitech-crm' }],
    colour: 'linear-gradient(150deg,#ff8a45,#c23c06)', light: '#d9480f', picture: 'images/crm.webp',
  },
  {
    name: 'Auraflow',
    text: 'A lead generation and automation platform that collects leads, enriches their data and submits web forms automatically. Teams follow progress in real time, with role-based access and duplicate prevention.',
    tools: 'Python, FastAPI, Streamlit, Playwright, SQLite, BeautifulSoup',
    // for a button, add { label: 'Open the site', url: 'https://...' } here
    links: [],
    colour: 'linear-gradient(150deg,#b4e052,#1d6b4c)', light: '#2c8f58', picture: 'images/auraflow.webp',
  },
];

export const services = [
  {
    name: 'Websites',
    text: 'A fast, polished site that looks right on every screen and makes a strong first impression.',
    tools: ['Business websites', 'Online stores', 'Landing pages', 'Portfolios'],
  },
  {
    name: 'Web applications',
    text: 'Accounts, payments, dashboards and live data, brought together in one dependable product.',
    tools: ['React', 'Next.js', 'Node.js', 'Laravel', 'PostgreSQL'],
  },
  {
    name: 'AI features',
    text: 'Assistants your customers can talk or type to. Nothing changes until a person approves it.',
    tools: ['AI APIs', 'Voice and chat', 'Confirmed actions'],
  },
  {
    name: 'Automation',
    text: 'Let software handle the repetitive work, from collecting data to filling in forms.',
    tools: ['Python', 'Playwright', 'Data extraction', 'Form filling'],
  },
];

/* The newest comes first. Each one has a text or a list of points; place and tools are optional. */
export const experience = [
  {
    title: 'Full stack developer and team lead',
    company: 'BaliTech Pvt. Ltd.',
    time: '2026 to present',
    text: 'As a Full-Stack Developer and Team Lead at BaliTech, I bring over a year of industry experience building scalable, high-performance web applications. I lead development projects, mentor developers, and guide technical decisions while remaining actively involved in frontend development, backend architecture, database design, and cloud deployment.',
    tools: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    title: 'Back end developer',
    company: 'Systems Limited',
    place: 'Cloud App Dev & Maintenance (CADM)',
    time: 'Apr to Aug 2026',
    points: [
      'Developed and maintained back end APIs for the CADM department.',
      'Troubleshot and debugged application issues, and documented fixes with the technical teams.',
    ],
  },
];

export const education = [
  {
    title: 'BS Software Engineering',
    company: 'Lahore Garrison University',
    time: 'Nov 2021 to Nov 2025',
    points: ['Marketing Head of the Event Society (ESSE).'],
  },
];

/* From the CV, grouped by area */
export const skills = [
  { area: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3'] },
  { area: 'Front end', items: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'] },
  { area: 'Back end', items: ['Node.js', 'Express.js', 'Laravel', 'REST APIs', 'Authentication', 'Role-based access control', 'Socket.io'] },
  { area: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'] },
  { area: 'DevOps and tools', items: ['Linux', 'Nginx', 'PM2', 'Git', 'GitHub', 'Postman', 'Jira', 'Sentry'] },
  { area: 'Automation and AI', items: ['Playwright', 'Browser automation', 'Lead data extraction', 'Form filling', 'AI API integration'] },
  { area: 'Integrations', items: ['Stripe', 'Elasticsearch', 'Third-party APIs'] },
];

export const contact = {
  question: 'Have a project in mind?',
  title: 'Get in touch',
  button: 'Send a message',
  formText: 'Tell me what you have in mind. I’ll reply by email.',
};
