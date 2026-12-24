export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const PROFILE = {
  firstName: 'Ahmed',
  lastName: 'Abd-Elazeem',
  fullName: 'Ahmed Abd-Elazeem Ahmed Ali',
  role: 'Full Stack Developer',
  location: 'Cairo, Egypt',
  email: 'ascii135721531@gmail.com',
  phone: '+20 128 632 6524',
  phoneHref: '+201286326524',
  github: 'https://github.com/ascii135721531-cell',
  githubLabel: 'github.com/ascii135721531-cell',
  linkedin: 'https://linkedin.com/in/aaabdelazzem73',
  linkedinLabel: 'linkedin.com/in/aaabdelazzem73',
  cv: asset('Ahmed_Abd_El-Azim_CV.pdf'),
};

export const ROLES = [
  'Full Stack Developer',
  'React, JavaScript, Laravel',
  'Building real websites, not demos',
  'Based in Cairo, Egypt',
];

export const NAV = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'toolkit', label: 'Toolkit', index: '03' },
  { id: 'work', label: 'Work', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

export const SKILLS = {
  rowOne: [
    'JavaScript',
    'React',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Node.js',
    'PHP',
    'Laravel',
    'MySQL',
    'REST APIs',
    'Git',
    'GitHub',
    'Vite',
  ],
  rowTwo: [
    'VS Code',
    'Figma',
    'Photoshop',
    'Canva',
    'Responsive layouts',
    'RTL interfaces',
    'Scroll animation',
    'Three.js',
    'Performance',
    'Accessibility',
  ],
};

export const PROJECTS = [
  {
    id: 'nahed',
    index: '01',
    title: 'Nahed for Contracting',
    arabic: 'مؤسسة ناهد غانم الحربي',
    summary:
      'A full Arabic RTL site for a Saudi contracting and hospitality group: dark navy and gold, a hotel-led hero, a services grid and a project gallery. I built the front end end to end, from the RTL typography and the responsive layout to the scroll reveals.',
    tags: ['HTML', 'CSS', 'JavaScript', 'RTL', 'Responsive'],
    image: 'nahed.jpg',
    live: 'https://ascii135721531-cell.github.io/Nahed-for_Constracting/',
    repo: 'https://github.com/ascii135721531-cell/Nahed-for_Constracting',
    wide: true,
  },
  {
    id: 'noir',
    index: '02',
    title: 'Noir Dine',
    summary:
      'A concept restaurant site I started as an onsite coding assignment at school and then built out: full-bleed food photography, a dark three.js hero with 3D tableware drifting behind the title, and a six-dish menu laid out end to end. A designed concept, not a client build.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Responsive'],
    image: 'noir.jpg',
    live: 'https://ascii135721531-cell.github.io/2nd_Onsite-s_project/',
    repo: 'https://github.com/ascii135721531-cell/2nd_Onsite-s_project',
    wide: true,
  },
  {
    id: 'store',
    index: '03',
    title: 'Arabic E-commerce Store',
    arabic: 'متجر إلكتروني',
    summary:
      'An Arabic RTL storefront I am rebuilding from PHP into React on the front end and Laravel on the back: product catalogue, cart, checkout. No live link until it is worth clicking.',
    tags: ['React', 'Laravel', 'MySQL'],
    status: 'In progress',
    image: null,
    live: null,
    repo: null,
    wide: true,
  },
];
