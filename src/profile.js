
const YEARS = 2; 

const PROFILE = {
  name: 'Jaya Surya',
  role: 'Software Engineer',
  experienceYears: YEARS,
  email: 'its.jayasurya.n@gmail.com',

  tagline: `I turn ideas into fast, beautiful web experiences — ${YEARS} years of bringing products to life with React.js, GraphQL and PostgreSQL, and a soft spot for pixel-perfect details.`,

  about: [
    `Hello — I'm Jaya Surya, a Software Engineer with ${YEARS} years of professional experience building web applications that people rely on every day. I work across the stack with React.js, JavaScript, GraphQL, PostgreSQL and Styled Components, and I care deeply about writing clean, maintainable code that stands the test of time.`,

    `In my current role I build and maintain production applications end to end — designing GraphQL APIs, modelling data in PostgreSQL, and crafting polished, responsive interfaces. I enjoy working closely with designers, product owners and fellow engineers, because I believe the best software comes from teams that communicate openly and support each other's work`,

    `Beyond the code, I'm a patient collaborator and a lifelong learner: I keep up with the evolving web ecosystem, share what I learn with my team, and approach every problem with curiosity and empathy. My goal is simple — to build fast, reliable and delightful products, and to be the kind of engineer colleagues enjoy working with.`,
  ],

  // Shown as the first (current) entry in the Experience timeline
  currentJob: {
    company: 'Amnet Content Source',
    website: 'https://amnet.com/', // company URL — shows an arrow link next to the name; empty hides it
    description:
      'Working as a Software Engineer building and maintaining production web applications. I develop responsive interfaces with React.js and Styled Components, design and consume GraphQL APIs, and work with PostgreSQL databases to deliver reliable end-to-end features.',
    skills: ['React.js', 'GraphQL', 'PostgreSQL', 'Styled Components'],
  },

  // Skills grid: level = the ring percentage shown,
  // icon = any class from bootstrap-icons (https://icons.getbootstrap.com)
  skills: [
    { name: 'HTML', level: 90, icon: 'bi-filetype-html' },
    { name: 'CSS', level: 80, icon: 'bi-filetype-css' },
    { name: 'Bootstrap', level: 75, icon: 'bi-bootstrap' },
    { name: 'JavaScript', level: 80, icon: 'bi-filetype-js' },
    { name: 'React js', level: 75, icon: 'bi-filetype-jsx' },
    { name: 'GitHub', level: 70, icon: 'bi-github' },
    { name: 'GraphQL', level: 70, icon: 'bi-diagram-3' },
    { name: 'PostgreSQL', level: 65, icon: 'bi-database' },
    { name: 'Styled Components', level: 75, icon: 'bi-palette' },
  ],

  // The chip cards below the skills grid: group title -> items
  skillGroups: {
    'Web Development': ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React js', 'Styled Components', 'GraphQL'],
    'Tools & Backend': ['Git', 'GitHub', 'PostgreSQL', 'Canva', 'ClickUp'],
  },
};

export default PROFILE;
