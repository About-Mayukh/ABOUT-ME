const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'origin', label: 'ORIGIN' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'now', label: 'NOW' },
  { id: 'contact', label: 'CONTACT' },
];

export const HERO_DATA = {
  name: 'MAYUKH DEY',
  tagline: 'BEYOND THE ORDINARY.',
  supporting: 'A curious mind. A growing developer. An explorer of possibilities.',
  portraitSrc: asset('images/mayukh-portrait.jpg'),
  earthSrc: asset('images/earth-globe.jpg'),
  galaxySrc: asset('images/hero-galaxy.jpg'),
  moonSrc: asset('images/hero-moon.jpg'),
  earthBwSrc: asset('images/hero-earth-bw.png'),
  cometSrc: asset('images/hero-comet.png'),
  rocks: [
    {
      id: 'rock-2',
      src: asset('images/rock-2.jpg'),
      className:
        'bottom-2 right-[10%] z-[15] w-[108px] sm:bottom-6 sm:right-[11%] sm:w-[155px] lg:bottom-8 lg:right-[12%] lg:w-[195px]',
      floatClass: 'rock-float-a',
      delay: 0.92,
      scrollOut: { x: 145, y: 45, rotation: 16 },
    },
    {
      id: 'rock-5',
      src: asset('images/rock-5.jpg'),
      className:
        'bottom-14 right-[2%] z-[14] w-[84px] sm:bottom-24 sm:right-[3%] sm:w-[125px] lg:bottom-32 lg:right-[2%] lg:w-[155px]',
      floatClass: 'rock-float-b',
      delay: 0.98,
      scrollOut: { x: 175, y: -18, rotation: 24 },
    },
    {
      id: 'rock-4',
      src: asset('images/rock-4.jpg'),
      className:
        'bottom-4 right-[30%] z-[14] w-[62px] sm:bottom-8 sm:right-[25%] sm:w-[92px] lg:bottom-10 lg:right-[25%] lg:w-[116px]',
      floatClass: 'rock-float-b',
      delay: 1.04,
      scrollOut: { x: 110, y: 65, rotation: -20 },
    },
    {
      id: 'rock-3',
      src: asset('images/rock-3.jpg'),
      className:
        'bottom-24 right-[19%] z-[13] w-[54px] sm:bottom-40 sm:right-[17%] sm:w-[78px] lg:bottom-48 lg:right-[16%] lg:w-[98px]',
      floatClass: 'rock-float-a',
      delay: 1.08,
      scrollOut: { x: 135, y: -48, rotation: -18 },
    },
    {
      id: 'rock-1',
      src: asset('images/rock-1.png'),
      className:
        'bottom-32 right-[8%] z-[13] w-[68px] sm:bottom-48 sm:right-[9%] sm:w-[96px] lg:bottom-60 lg:right-[8%] lg:w-[120px]',
      floatClass: 'rock-float-a',
      delay: 1.12,
      scrollOut: { x: 165, y: -65, rotation: 22 },
    },
  ],
};

export const ORIGIN_DATA = {
  eyebrow: '01 • ORIGIN',
  heading: "WHERE I'M FROM",
  location: 'TAJPUR, BANKURA',
  destination: 'KOLKATA',
  description: 'A village in Bankura district, West Bengal. I now study in Kolkata.',
  narrative:
    'Every vast orbit begins from a quiet starting point — carrying roots from rural Bengal toward wider horizons.',
  bankuraSrc: asset('images/origin-bankura.jpg'),
  kolkataSrc: asset('images/origin-kolkata.png'),
};

export const SKILLS_DATA = {
  eyebrow: '02 • SKILLS',
  heading: 'TOOLS I WORK WITH',
  description: 'Everyday office tools, a code editor, and the habit of writing clear prompts.',
  items: [
    {
      id: 'ms-word',
      name: 'MS Word',
      shortLabel: 'Word',
      tag: 'Documentation',
      context: 'Everyday Writing',
      note: 'Structured reports, notes, and clean academic writing.',
      highlights: [
        'College lab reports & assignments',
        'Clean typography & document structure',
        'Organized study notes & summaries',
      ],
    },
    {
      id: 'excel',
      name: 'Excel',
      shortLabel: 'Excel',
      tag: 'Spreadsheets',
      context: 'Data & Tables',
      note: 'Organizing data, tables, and foundational formulas.',
      highlights: [
        'Structured tables & clean lists',
        'Foundational formulas & sorting',
        'Tracking schedules & records',
      ],
    },
    {
      id: 'powerpoint',
      name: 'PowerPoint',
      shortLabel: 'Slides',
      tag: 'Presentations',
      context: 'Visual Slides',
      note: 'Clear visual slides for ideas and coursework.',
      highlights: [
        'Coursework & seminar slide decks',
        'Minimal layouts & visual clarity',
        'Presenting concepts step by step',
      ],
    },
    {
      id: 'vscode',
      name: 'VS Code',
      shortLabel: 'VS Code',
      tag: 'Code Editor',
      context: 'Primary Workspace',
      note: 'My daily workspace for writing and exploring code.',
      highlights: [
        'Writing HTML, CSS & JavaScript',
        'Building & exploring React layouts',
        'Integrated terminal & extensions',
      ],
    },
    {
      id: 'react',
      name: 'React',
      shortLabel: 'React',
      tag: 'UI Foundations',
      context: 'Learning & Building',
      note: 'Learning component-based interfaces for the web.',
      highlights: [
        'Reusable component structures',
        'Props, state & hooks fundamentals',
        'Interactive student web experiments',
      ],
    },
    {
      id: 'redis',
      name: 'Redis',
      shortLabel: 'Redis',
      tag: 'Data Concepts',
      context: 'Exploring Foundations',
      note: 'Exploring fast key-value storage fundamentals.',
      highlights: [
        'Understanding key-value data models',
        'Learning in-memory speed concepts',
        'Exploring caching fundamentals',
      ],
    },
    {
      id: 'prompt-engineering',
      name: 'Prompt Engineering',
      shortLabel: 'Prompts',
      tag: 'AI Fluency',
      context: 'Daily Habit',
      note: 'Thinking clearly and crafting precise instructions for AI.',
      highlights: [
        'Writing clear, structured prompts',
        'Breaking complex tasks into steps',
        'Iterating & refining AI outputs',
      ],
    },
  ],
};

export const NOW_DATA = {
  eyebrow: '03 • NOW',
  heading: 'NOW',
  mainTitle: 'FIRST-YEAR B.TECH CSE',
  course: 'IoT, Cyber Security & Blockchain Technology',
  institution: 'UEM KOLKATA',
  supporting:
    'Learning the foundations of technology, exploring new ideas, and building towards something bigger.',
  codePanelSrc: asset('images/now-code-panel.png'),
  campusSrc: asset('images/now-uem-campus.jpg'),
  pillars: [
    {
      id: 'iot',
      title: 'Internet of Things',
      code: 'sensor.read() -> edge.bridge',
      detail: 'Understanding how physical devices connect and communicate.',
    },
    {
      id: 'cyber',
      title: 'Cyber Security',
      code: 'verify(identity) && protect(data)',
      detail: 'Studying core security thinking, privacy, and resilient systems.',
    },
    {
      id: 'blockchain',
      title: 'Blockchain Technology',
      code: 'block.verify(hash, consensus)',
      detail: 'Exploring distributed ledgers and cryptographic trust models.',
    },
  ],
};

export const CONTACT_DATA = {
  eyebrow: '04 • CONNECT',
  heading: "LET'S CONNECT.",
  supporting:
    'Every connection is an opportunity to learn, share, and create something meaningful.',
  links: [
    {
      id: 'github',
      platform: 'GITHUB',
      value: 'About-Mayukh',
      href: 'https://github.com/About-Mayukh',
      external: true,
      cta: 'View profile',
    },
    {
      id: 'linkedin',
      platform: 'LINKEDIN',
      value: 'Mayukh Dey',
      href: 'https://www.linkedin.com/in/mayukh-dey-b52968410/',
      external: true,
      cta: 'Connect',
    },
    {
      id: 'email',
      platform: 'EMAIL',
      value: 'mayukhdey9920.apple@gmail.com',
      href: 'mailto:mayukhdey9920.apple@gmail.com',
      external: false,
      cta: 'Send email',
    },
  ],
};

export const FINAL_DATA = {
  heading: 'THE JOURNEY NEVER ENDS.',
  supporting: 'From Tajpur to the world. Still learning. Still exploring.',
  cta: 'BACK TO THE BEGINNING',
  copyright: '© 2026 MAYUKH DEY',
  footerNote: 'DESIGNED WITH CURIOSITY.',
};
