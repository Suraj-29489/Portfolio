export const PROFILE = {
  name: 'Suraj Koley',
  shortName: 'Suraj',
  role: 'AI Native Full Stack Developer',
  subRole: 'Full Stack Developer',
  email: 'surajkoley009@gmail.com',
  location: 'Kolkata / Remote',
  responseTime: 'Response within 24 hours',
  availability: 'Open for opportunities',
  avatar: '/assets/suraj-avatar.jpg',
  rotatingRoles: [
    'Full Stack Developer',
    'Software Engineer',
    'Frontend Specialist',
    'Web Application Builder',
    'Creative Problem Solver',
  ],
  heroDescription:
    "I’m a developer focused on building modern web applications, AI-powered solutions, and intuitive digital experiences. I combine clean code, thoughtful design, and practical problem-solving to turn ideas into reliable products.",
  aboutParagraphs: [
    "I'm a BCA student and developer focused on building modern web applications, practical software solutions, and AI-powered experiences. I enjoy working across both frontend and backend development, turning ideas into clean, functional, and scalable products.",
    "My approach combines strong problem-solving with clean code, responsive design, and a focus on performance. I'm continuously learning new technologies and applying them through real-world projects, from web applications and developer tools to AI and cloud-based systems.",
  ],
  socials: [
    {
      name: 'GitHub',
      href: 'https://github.com/Suraj-29489',
      label: 'GitHub Profile',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/suraj-koley/',
      label: 'LinkedIn Profile',
      icon: 'linkedin',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/suraaaaaj_053?igsi=c3ZtZ3dvdmFxaXh0',
      label: 'Instagram Profile',
      icon: 'instagram',
    },
    {
      name: 'Email',
      href: 'mailto:surajkoley009@gmail.com',
      label: 'Send an Email',
      icon: 'mail',
    },
  ],
};

export const ABOUT_BIO = {
  fileLabel: '~/bio.md',
  heading: 'I build fast web apps, AI workflows, and tools for traders.',
  body: "I'm Suraj Koley — a BCA student and developer based in Kolkata, India. By day I architect full-stack React, Next.js, and Flutter products; by night I engineer quantitative systems, Smart Money Concepts indicators, and AI-powered tools like TradeSync and Candlebook. I care about clean systems, zero fluff, and interfaces that actually feel alive.",
};

export const CURRENTLY_ITEMS = [
  { label: 'Building', value: 'TradeSync & Candlebook', color: '#a855f7' },
  { label: 'Trading / Quant', value: 'MQL5, Python & Pine Script systems', color: '#38bdf8' },
  { label: 'Studying', value: 'BCA @ MAKAUT (Kolkata)', color: '#f59e0b' },
  { label: 'Status', value: 'Open to internships & remote freelance', color: '#10b981' },
];

export const ABOUT_TRAITS = [
  {
    title: 'Full-Stack Craft',
    description: 'React, Next.js, APIs, databases & cloud deploys built to scale.',
    icon: 'layers',
    accent: '#a855f7',
  },
  {
    title: 'AI-Native Systems',
    description: 'Gemini integrations, automated pipelines, and smart dev workflows.',
    icon: 'zap',
    accent: '#ec4899',
  },
  {
    title: 'Quant & Product Sense',
    description: 'Turning real trading psychology and data into usable apps.',
    icon: 'activity',
    accent: '#38bdf8',
  },
  {
    title: 'Clean Architecture',
    description: 'Readable, modular code that stays fast and maintainable.',
    icon: 'code',
    accent: '#10b981',
  },
];

export const STATS = [
  { value: 3, suffix: '+', label: 'Live Products Shipped' },
  { value: 10, suffix: '+', label: 'Languages & Tools' },
  { value: null, display: '24/7', label: 'Shipping & Iterating' },
  { value: 100, suffix: '%', label: 'Attention to Detail' },
];

export const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Databases & Cloud' },
  { id: 'quant', label: 'Quant & AI' },
  { id: 'tools', label: 'Tools & Workflow' },
];

export const SKILL_MODULES = [
  { name: 'React.js', category: 'frontend', color: '#38bdf8', tag: 'UI Library' },
  { name: 'Next.js', category: 'frontend', color: '#94a3b8', tag: 'Full Stack' },
  { name: 'TypeScript', category: 'frontend', color: '#3b82f6', tag: 'Language' },
  { name: 'Tailwind CSS', category: 'frontend', color: '#06b6d4', tag: 'Styling' },
  { name: 'Flutter / Dart', category: 'frontend', color: '#0ea5e9', tag: 'Cross-Platform' },
  { name: 'Node.js', category: 'backend', color: '#22c55e', tag: 'Runtime' },
  { name: 'Python', category: 'backend', color: '#eab308', tag: 'Language' },
  { name: 'Java', category: 'backend', color: '#f97316', tag: 'Language' },
  { name: 'MQL5', category: 'quant', color: '#10b981', tag: 'Quant / EA' },
  { name: 'Pine Script v6', category: 'quant', color: '#14b8a6', tag: 'TradingView' },
  { name: 'Gemini API', category: 'quant', color: '#a855f7', tag: 'AI / LLM' },
  { name: 'Supabase', category: 'database', color: '#10b981', tag: 'BaaS / Sync' },
  { name: 'SQLite / Drift', category: 'database', color: '#60a5fa', tag: 'Local DB' },
  { name: 'Vercel', category: 'tools', color: '#e2e8f0', tag: 'Deployment' },
  { name: 'Git / GitHub', category: 'tools', color: '#f43f5e', tag: 'Version Control' },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'tools', label: 'AI & Trading' },
  { id: 'frontend', label: 'Web Utilities' },
];

export const PROJECTS = [
  {
    id: 'tradesync',
    category: 'tools',
    badge: 'Live App • AI & Trading',
    subtitle: 'by TradeSync Labs',
    title: 'TradeSync',
    description:
      'Trading journal & performance analytics terminal with Google Drive sync, Gemini AI strategy bot, MT4/MT5/Exness CSV import, equity curves, and heatmap calendar.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Gemini AI',
      'Chart.js',
      'Google Drive API',
    ],
    codeUrl: 'https://github.com/Suraj-29489/TradeSyncLabs',
    demoUrl: 'https://tradesynclabs.vercel.app/',
    demoLabel: 'Live Demo',
    icon: 'activity',
    video: '/videos/tradesync.mp4',
    poster: '',
  },
  {
    id: 'candlebook',
    category: 'tools',
    badge: 'Cross-Platform • Flutter & Web',
    subtitle: null,
    title: 'Candlebook',
    description:
      'Warm, paper-textured digital notebook for traders built with Flutter, Dart, Next.js, Drift (SQLite), and Supabase.',
    tech: [
      'Flutter',
      'Dart',
      'Next.js',
      'Riverpod',
      'Drift (SQLite)',
      'Supabase',
      'Flutter Quill',
    ],
    codeUrl: 'https://github.com/Suraj-29489/candlebook',
    demoUrl: 'https://candlebook-rho.vercel.app/',
    demoLabel: 'Live Demo',
    icon: 'book',
    video: '/videos/candlebook.mp4',
    poster: '',
  },
  {
    id: 'toolsfourge',
    category: 'frontend',
    badge: 'Web Utilities',
    subtitle: null,
    title: 'ToolsFourge',
    description:
      'Collection of clean, zero-friction daily web utilities designed for speed and simplicity.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    codeUrl: 'https://github.com/Suraj-29489/ToolsFourge',
    demoUrl: 'https://toolsfourge.vercel.app/',
    demoLabel: 'Live Demo',
    icon: 'wrench',
    video: '/videos/toolsfourge.mp4',
    poster: '',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Who is Suraj Koley?',
    answer:
      'A BCA student and full-stack developer based in Kolkata who turns caffeine, late-night ideas, and way too many VS Code tabs into clean web apps, AI workflows, and trading tools. Basically: I build things that look good and actually work.',
  },
  {
    question: 'Are you available for internships, freelance, or full-time roles?',
    answer:
      "Yes! Whether you need a sleek frontend, a full-stack web app, an AI integration, or someone who won't push straight to `main` without testing—I'm open to remote freelance projects, internships, and cool collaborations.",
  },
  {
    question: "What's your tech stack (and do you actually enjoy it)?",
    answer:
      'React, Next.js, TypeScript, Tailwind CSS, Flutter/Dart, Node.js, Python, SQLite/Drift, Supabase, and Gemini AI. On the quant side, MQL5 and Pine Script v6. And yes, I genuinely enjoy it—most of the time, until CSS centering tests my patience.',
  },
  {
    question: 'Wait… why is there a green-shirt panda sleeping on the chat button?',
    answer:
      "That's Yamada—my AI assistant. He sleeps when you ignore him, wakes up when you open the chat, and politely roasts you if you ask silly questions. Be nice to him; he remembers everything.",
  },
  {
    question: 'What are TradeSync and Candlebook?',
    answer:
      'Two trading products I built because I wanted better tools myself. TradeSync is an AI-powered trading journal & analytics terminal, and Candlebook is a warm, paper-textured digital notebook for traders. Both live right up in the Projects section!',
  },
  {
    question: 'How fast do you actually reply to emails?',
    answer:
      'Usually within 24 hours—often way faster if you email `surajkoley009@gmail.com` with an interesting idea, a clear project scope, or a good meme. If I take a few extra hours, blame either an exam at MAKAUT or a stubborn bug.',
  },
];

export const CHATBOT_SUGGESTIONS = [
  '💼 What projects has Suraj built?',
  '⚡ What are his core skills?',
  '🎓 Tell me about his education & background',
  '📈 Tell me about TradeSync & Candlebook',
  '📬 How can I contact Suraj?',
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'skills', label: 'Skills', icon: 'zap' },
  { id: 'projects', label: 'Projects', icon: 'monitor' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
  { id: 'faq', label: 'FAQ', icon: 'help' },
];
