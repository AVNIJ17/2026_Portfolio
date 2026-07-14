// =========================================================
// SINGLE SOURCE OF TRUTH
// Edit this file to update every piece of content on the site.
// Replace any string containing "Placeholder" with real content/links.
// =========================================================

export const profile = {
  name: 'Avni Jain',
  headline: 'Frontend Developer transitioning into Product Designer',
  location: 'Bangalore, Karnataka, India',
  email: 'avnijain1705@gmail.com',
  phone: '+91 9131174073',
  linkedin: 'https://www.linkedin.com/in/avnijain17/',
  github: 'https://github.com/AVNIJ17',
  behance: 'https://www.behance.net/avnijain56',
  dribbble: 'https://dribbble.com/PLACEHOLDER_DRIBBBLE',
  resumeUrl: '/resume-placeholder.pdf',
  photo: '/avni-photo-placeholder.jpg',
}

// export const heroContent = {
//   // eyebrow: 'Portfolio — 2026',
//   greeting: "Hi, I'm Avni Jain.",
//   subheadline: 'Frontend Developer transitioning into Product Designer.',
//   description:
//     "I combine engineering with user-centered design to build meaningful digital experiences — writing the interfaces I design, and designing the interfaces I write.",
// }
export const heroContent = {
  // eyebrow: 'Portfolio — 2026',
  greeting: "Hi, I'm Avni Jain.",
  subheadline: 'Product Designer & Software Developer.',
  description:
    "I design intuitive digital experiences and build scalable web applications, combining user-centered design with modern software development to create products people love to use.",
}

export const aboutContent = {
  story: [
    "I'm a Product Designer and Software Developer who enjoys creating digital experiences that are simple, functional, and user-focused.",
    "From research and design to development and deployment, I love transforming ideas into products people enjoy using.",
    "I believe great products are built by combining thoughtful design, modern technology, and a deep understanding of users.",
  ],
  philosophy: [
    {
      title: 'Design is a hypothesis',
      text: 'Every screen is a guess about what will help someone. I try to make that guess as informed and as testable as possible.',
    },
    {
      title: 'Feasibility is a design constraint',
      text: 'Understanding what is expensive to build changes what is worth designing. I use that as an advantage, not a limitation.',
    },
    {
      title: 'Craft is in the 5%',
      text: "Most of an interface is standard patterns. The 5% that's bespoke — motion, copy, edge cases — is where trust is won or lost.",
    },
  ],
  funFacts: [
    'Rebuilt my own portfolio 4 times before shipping this one',
    'Keeps a swipe file of 200+ UI micro-interactions',
    'Debugs CSS by talking to it out loud',
    'Believes the best user research happens over chai, not surveys',
  ],
  education: [
    {
      degree: 'Post Graduate Diploma',
      institution: 'Centre for Development of Advanced Computing (CDAC)',
      location: 'Mumbai',
      detail: 'Score: 63.5%',
    },
    {
      degree: 'Bachelor of Technology',
      institution: 'Shri Vaishnav Vidhyapeeth Vishwavidyalaya',
      location: 'Indore',
      detail: 'CGPA: 7.94',
    },
  ],
}

export const skills = [
  { name: 'ReactJS', level: 90 },
  { name: 'JavaScript', level: 88 },
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 92 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Redux', level: 78 },
  { name: 'REST APIs', level: 85 },
  { name: 'Git', level: 88 },
  { name: 'Responsive Design', level: 92 },
  { name: 'Figma', level: 85 },
  { name: 'Wireframing', level: 88 },
  { name: 'Prototyping', level: 82 },
  { name: 'Design Systems', level: 80 },
  { name: 'Interaction Design', level: 78 },
  { name: 'Accessibility', level: 84 },
]

export const experience = [
  {
    company: 'Designoweb Technologies',
    role: 'Software Development Engineer (SDE-1)',
    duration: 'February 2025 – December 2025',
    location: 'Noida, India',
    points: [
      'Collaborated with developers and cross-functional teams to translate technical requirements into working product features.',
      'Worked in Agile development environments — planning sessions, standups, code reviews and project discussions.',
      'Built strong frontend engineering fundamentals across API integration and UI implementation.',
      'Strengthened documentation and cross-functional communication skills while learning the software development lifecycle end-to-end.',
    ],
  },
  // {
  //   company: 'Experience Placeholder',
  //   role: 'Role Placeholder',
  //   duration: 'Duration Placeholder',
  //   location: 'Location Placeholder',
  //   points: ['Replace this entry with your next role, or remove it from src/constants/data.js.'],
  // },
]

export const services = [
  { title: 'UI Design', description: 'High-fidelity interfaces grounded in a documented design system, not one-off screens.' },
  { title: 'UX Design', description: 'Research-informed flows — from empathy mapping to usability testing.' },
  { title: 'Frontend Development', description: 'Production React builds with clean, componentized, accessible code.' },
  { title: 'Responsive Websites', description: 'Pixel-considered layouts that hold up from a 5" phone to an ultrawide monitor.' },
  { title: 'Landing Pages', description: 'Conversion-focused pages with intentional motion and clear hierarchy.' },
  { title: 'Design Systems', description: 'Token-based, scalable component libraries that keep design and code in sync.' },
]

export const process = [
  { step: 'Empathize', description: 'Talk to real users, map their context, and understand the problem before proposing any solution.' },
  { step: 'Define', description: 'Turn research into a sharp problem statement and measurable goals.' },
  { step: 'Ideate', description: 'Diverge fast with low-fidelity concepts before converging on one direction.' },
  { step: 'Prototype', description: 'Build interactive fidelity high enough to test real decisions, not just visuals.' },
  { step: 'Test', description: 'Run usability sessions, capture friction, and iterate against evidence.' },
  { step: 'Deliver', description: 'Hand off production-ready UI and, where I own the build, ship the working code myself.' },
]

export const testimonials = [
  {
    name: 'Rohan Mehta',
    role: 'Engineering Lead, Designoweb Technologies',
    quote:
      'Avni was the rare frontend engineer who questioned the design, not just the implementation. Every PR came with a better idea for the user, not just cleaner code.',
  },
  {
    name: 'Priya Nair',
    role: 'Product Manager (Testimonial Placeholder)',
    quote:
      'She prototyped three versions of a flow before we even wrote a ticket. That instinct to test before building saved us weeks of rework.',
  },
  {
    name: 'Karan Shah',
    role: 'Peer Designer (Testimonial Placeholder)',
    quote:
      "Avni's Figma files are the cleanest I've worked with — components, variants and tokens named like she expected someone else to open the file. Because she did.",
  },
]

// =========================================================
// PROJECTS
// =========================================================

export const projects = [
  {
    slug: 'swiftbasket-ai',
    title: 'SwiftBasket AI',
    tagline: 'AI-powered grocery shopping app designed from UX research to high-fidelity prototype.',
    cover:  '/ChatGPT Image Jul 14, 2026, 10_40_59 AM.png',
    tech: ['Figma', 'FigJam', 'Design System', 'Prototyping'],
    overview:
      'SwiftBasket AI is a modern grocery shopping application focused on helping users shop faster through AI-powered recommendations, intuitive navigation, and a seamless mobile experience. The project was designed end-to-end in Figma following the complete product design process.',
    problem:
      'Most grocery delivery apps feel cluttered and require multiple steps to discover products, compare prices, and complete purchases. Users often struggle to quickly find relevant products and complete checkout efficiently.',
    goal:
      'Design a simple, modern grocery shopping experience that reduces friction, improves product discovery, and makes grocery shopping faster.',
    solution:
      'Conducted UX research, created user personas, user flows, information architecture, wireframes, design system, and interactive high-fidelity prototypes focused on usability and accessibility.',
    features: [
      'AI-powered product recommendations',
      'Personalized home screen',
      'Smart search experience',
      'Category browsing',
      'Product details',
      'Shopping Cart',
      'Checkout Flow',
      'Order Tracking',
      'Responsive mobile design',
      'Complete Design System',
      'Interactive Prototype'
    ],
    challenges:
      'Balancing a feature-rich shopping experience while keeping the interface clean, intuitive, and easy to navigate.',
    outcome:
      'Designed a complete mobile application covering the entire user journey from onboarding to order tracking, including reusable components and a scalable design system.',
    lessons:
      'Great product design is about simplifying decisions, reducing cognitive load, and creating delightful user experiences.',
    links: {
      demo: 'https://www.figma.com/proto/XxwOByy3KTb5FpQNi5F4m6/SwiftBasket-AI?node-id=0-1&t=OMPGCbAfjbLK2npt-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=0%3A1',
      
      figma: 'https://www.figma.com/design/XxwOByy3KTb5FpQNi5F4m6/SwiftBasket-AI?node-id=0-1&t=OMPGCbAfjbLK2npt-1',
      github: null
    },
    featured: true,
  },

  // {
  //   slug: 'hirepilot-ai',
  //   title: 'HirePilot AI',
  //   tagline: 'Designed and developed an AI-powered hiring platform.',
  //   cover: '/projects/hirepilot/cover.png',
  //   tech: [
  //     'ReactJS',
  //     'Tailwind CSS',
  //     'Supabase',
  //     'Groq AI',
  //     'Figma'
  //   ],
  //   overview:
  //     'HirePilot AI is an AI-powered recruitment platform that streamlines hiring by helping recruiters screen candidates while providing applicants with a modern and intuitive application experience. I handled both the product design and frontend development.',
  //   problem:
  //     'Recruiters spend significant time manually reviewing resumes and managing applications while candidates experience complicated and outdated hiring processes.',
  //   goal:
  //     'Create an intelligent hiring platform that improves recruiter productivity while delivering a seamless candidate experience.',
  //   solution:
  //     'Designed the complete user experience in Figma before developing responsive frontend interfaces with React and Tailwind CSS. Integrated AI-powered resume analysis and Supabase authentication.',
  //   features: [
  //     'AI Resume Screening',
  //     'Recruiter Dashboard',
  //     'Candidate Dashboard',
  //     'Job Listings',
  //     'Application Tracking',
  //     'Authentication',
  //     'Responsive Design',
  //     'Modern UI Components'
  //   ],
  //   challenges:
  //     'Balancing recruiter workflows with candidate usability while integrating AI features into the overall experience.',
  //   outcome:
  //     'Successfully designed and developed a complete end-to-end hiring platform demonstrating both product design and frontend engineering skills.',
  //   lessons:
  //     'Design-first development results in better user experiences and faster implementation.',
  //   links: {
  //     demo: 'YOUR_LIVE_LINK',
  //     github: 'YOUR_GITHUB_LINK',
  //     figma: 'YOUR_FIGMA_LINK'
  //   },
  //   featured: true,
  // },
  {
    slug: 'real-time-chat-app',
    title: 'Real-Time Messaging Application',
    tagline: 'Full-stack chat application with instant messaging and secure authentication.',
    cover: '/chat.png',
    tech: [
      'ReactJS',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.io',
      'JWT'
    ],
    overview:
      'A real-time messaging application built using the MERN stack that enables secure authentication, live messaging, online presence, and scalable conversation management.',
    problem:
      'Many chat applications fail to provide reliable real-time communication while maintaining secure authentication and synchronized conversation history.',
    goal:
      'Build a production-ready messaging application capable of delivering fast and secure real-time communication.',
    solution:
      'Implemented Socket.io for instant messaging, JWT authentication for secure access, REST APIs for conversations, and MongoDB for scalable message storage.',
    features: [
      'JWT Authentication',
      'Real-time Messaging',
      'Socket.io Integration',
      'Typing Indicators',
      'Online & Offline Presence',
      'Conversation History',
      'Responsive Design',
      'Protected Routes'
    ],
    challenges:
      'Synchronizing socket events with REST API responses during reconnects while ensuring data consistency.',
    outcome:
      'Successfully built a complete full-stack messaging application demonstrating backend architecture, frontend development, and real-time communication.',
    lessons:
      'Building scalable real-time applications requires careful state management and efficient socket communication.',
    links: {
      demo: 'https://chat-application-1-3jj9.onrender.com/login',
      github: 'https://github.com/AVNIJ17/Chat_Application',
      figma: null
    },
    featured: true,
  },
{
  slug: 'ai-chatbot',
  title: 'AI Chatbot',
  tagline: 'An intelligent AI assistant built for real-time conversations using Gemini AI.',
  cover: '/bot.png',
  tech: [
    'ReactJS',
    'Node.js',
    'Express',
    'Gemini AI',
    'Tailwind CSS'
  ],
  overview:
    'An AI-powered chatbot application that delivers fast, intelligent, and context-aware conversations through the Gemini API. Built with a clean, responsive interface for a seamless user experience.',
  problem:
    'Users need instant access to accurate information and assistance without navigating complex interfaces or waiting for manual support.',
  goal:
    'Develop an AI chatbot that provides natural conversations, quick responses, and an intuitive user experience across devices.',
  solution:
    'Built a responsive React frontend integrated with the Gemini API through a Node.js backend, enabling intelligent conversations with a modern chat interface and optimized performance.',
  features: [
    'Real-time AI Conversations',
    'Gemini AI Integration',
    'Responsive Chat Interface',
    'Conversation History',
    'Fast Response Generation',
    'Modern UI Design',
    'Markdown Response Support',
    'Mobile Friendly'
  ],
  challenges:
    'Managing API responses efficiently while maintaining a smooth conversational experience and minimizing response latency.',
  outcome:
    'Successfully developed an AI chatbot capable of providing intelligent real-time responses with a clean and user-friendly interface.',
  lessons:
    'Building AI-powered applications requires balancing prompt engineering, API optimization, and user experience to create natural conversations.',
  links: {
    demo: 'YOUR_LIVE_LINK',
    github: 'https://github.com/AVNIJ17/Bot',
    figma: null
  },
  featured: true,
},
  

  // {
  //   slug: 'portfolio',
  //   title: 'Personal Portfolio',
  //   tagline: 'Designed in Figma and developed using React to showcase design and development work.',
  //   cover: '/projects/portfolio/cover.png',
  //   tech: [
  //     'Figma',
  //     'ReactJS',
  //     'Tailwind CSS',
  //     'Framer Motion'
  //   ],
  //   overview:
  //     'A modern personal portfolio showcasing my Product Design and Frontend Development projects. The portfolio highlights my design process, case studies, development work, and technical skills through an engaging user experience.',
  //   problem:
  //     'Traditional portfolios often showcase only final screens or code without demonstrating the complete product thinking behind the work.',
  //   goal:
  //     'Build a portfolio that reflects both my product design process and frontend development expertise in a single cohesive experience.',
  //   solution:
  //     'Designed the entire portfolio in Figma before developing it using React and Tailwind CSS with responsive layouts, smooth animations, reusable components, and optimized performance.',
  //   features: [
  //     'Responsive Design',
  //     'Project Case Studies',
  //     'Interactive Animations',
  //     'Modern UI',
  //     'Resume Download',
  //     'Contact Section',
  //     'Dark Theme',
  //     'Performance Optimized'
  //   ],
  //   challenges:
  //     'Creating a portfolio that equally highlights UX thinking, visual design, and frontend engineering without overwhelming visitors.',
  //   outcome:
  //     'A professional portfolio used for Product Designer and Frontend Developer job applications, demonstrating end-to-end product creation.',
  //   lessons:
  //     'A portfolio should communicate the story behind every project, not just showcase the final interface.',
  //   links: {
  //     demo: 'YOUR_PORTFOLIO_LINK',
  //     github: 'YOUR_GITHUB_LINK',
  //     figma: 'YOUR_FIGMA_LINK'
  //   },
  //   featured: true,
  // },
];

// =========================================================
// FEATURED CASE STUDY — AI GROCERY SHOPPING APP
// =========================================================

export const caseStudy = {
  title: 'Freshr — AI-Powered Grocery Shopping App',
  subtitle: 'Reducing weekly grocery decision fatigue with an AI-assisted list & delivery experience.',
  cover: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1600&auto=format&fit=crop',
  role: 'End-to-end Product Designer (research, UX, UI, prototyping, testing)',
  timeline: '6 weeks',
  tools: ['Figma', 'FigJam', 'Maze (usability testing)'],
  overview:
    'Freshr is a concept grocery app that uses AI to predict what a household is about to run out of and turns a recurring, tedious task into a two-minute decision.',
  problemStatement:
    'Grocery shopping apps ask users to rebuild the same list from memory every week. The mental load of remembering what is low, what was bought last time, and what the household actually eats is the real friction — not the checkout flow most apps optimize for.',
  businessGoals: [
    'Increase weekly active reorder rate',
    'Reduce average time-to-checkout for repeat orders',
    'Increase basket size through relevant, non-intrusive suggestions',
  ],
  research: {
    method:
      'Conducted 8 remote interviews with people who grocery-shop for a household, plus a review of 5 competitor apps for pattern gaps.',
    insights: [
      'Every participant kept a mental or physical list built from habit, not from any app',
      '6 of 8 said they re-buy the same 15–20 items over 90% of the time',
      'Frustration centered on rebuilding lists, not on browsing or discovery',
      'AI suggestions were welcomed only if they were transparent and easy to override',
    ],
  },
  competitiveAnalysis: [
    { competitor: 'Competitor A', strength: 'Fast checkout', gap: 'No predictive list — manual entry every time' },
    { competitor: 'Competitor B', strength: 'Large catalog', gap: 'Overwhelming home screen, no personalization' },
    { competitor: 'Competitor C', strength: 'Subscription reorders', gap: 'Rigid schedule, cannot adjust per week' },
  ],
  persona: {
    name: 'Meera, 34',
    role: 'Working parent, plans meals for a household of 4',
    goals: ['Spend under 5 minutes building the weekly list', 'Avoid running out of household staples', 'Stay within a monthly grocery budget'],
    frustrations: ['Rebuilding the list from memory every week', 'Forgetting one or two items and needing a second trip', 'Generic app suggestions that feel like ads'],
  },
  empathyMap: {
    thinks: 'Did I already buy milk this week or was that last week?',
    feels: 'Mildly anxious about forgetting something, mildly bored by the task itself',
    says: '"I just want the app to know what we always buy."',
    does: 'Keeps a running note in her phone and cross-checks it against the app manually',
  },
  journeyMap: [
    { stage: 'Trigger', detail: 'Notices the fridge is getting empty on a Sunday evening', emotion: 'Neutral' },
    { stage: 'List building', detail: 'Tries to recall the full weekly list from memory', emotion: 'Frustrated' },
    { stage: 'Ordering', detail: 'Adds items one by one, second-guessing quantities', emotion: 'Tedious' },
    { stage: 'Delivery', detail: 'Realizes 2 items were missed once the order arrives', emotion: 'Disappointed' },
  ],
  informationArchitecture:
    'Restructured navigation around three top-level surfaces — Smart List, Browse, and Orders — replacing a 6-item tab bar that buried the core task behind generic categories.',
  userFlow:
    'Mapped the primary flow from app open to checkout: Smart List suggestion → quick review/edit → cart confirmation → checkout, reducing the original 7-step flow to 4 steps.',
  wireframes: {
    description:
      'Low-fidelity wireframes explored three layouts for the home screen: a pure list view, a card-grid, and a hybrid "predicted list + browse" layout. The hybrid tested best for scan speed in a 5-second first impression test.',
  },
  hiFi: {
    description:
      'High-fidelity screens applied a warm, grocery-appropriate palette on top of a clean component system, with the AI-predicted list treated as the hero surface rather than a secondary feature.',
  },
  componentLibrary: [
    'Product cards (grid & list variants)',
    'Quantity stepper with undo',
    'Smart-suggestion chip with confidence indicator',
    'Category navigation pills',
    'Order status timeline',
  ],
  designSystemNotes:
    'Built on an 8px spacing grid with a 4-step type scale, reusing the component library across the Smart List, Browse and Orders surfaces to keep the app feeling like one coherent product rather than three separate features stitched together.',
  accessibility: [
    'Minimum 4.5:1 contrast on all text over imagery',
    'All interactive chips and steppers reachable via keyboard with visible focus',
    'AI suggestions always paired with a plain-language reason ("Because you buy this weekly")',
  ],
  usabilityTesting: {
    method: '5-participant moderated usability test on the hi-fi prototype',
    findings: [
      '4 of 5 completed a full weekly reorder in under 90 seconds',
      'Participants wanted a visible "why this suggestion" explanation — added a reason chip in iteration 2',
      'Quantity stepper was initially missed — increased touch target and added a label',
    ],
  },
  iterations:
    'Iteration 1 tested a black-box AI suggestion with no explanation, which users trusted the least. Iteration 2 added a one-line reason for every suggestion, which measurably increased willingness to accept AI-suggested items without editing.',
  finalScreens: [
    'https://images.unsplash.com/photo-1543168256-418811576931?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=1200&auto=format&fit=crop',
  ],
  reflection:
    'The biggest lesson was that "AI-powered" only builds trust when it is legible — every suggestion needed a visible, honest reason. Given more time, I would test the model\'s prediction accuracy against real purchase history rather than simulated data.',
}

export const socials = [
  { label: 'GitHub', url: profile.github, icon: 'github' },
  { label: 'LinkedIn', url: profile.linkedin, icon: 'linkedin' },
  { label: 'Behance', url: profile.behance, icon: 'behance' },
  { label: 'Dribbble', url: profile.dribbble, icon: 'dribbble' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
   { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  // { label: 'Case Study', href: '#case-study' },
  { label: 'Process', href: '#process' },
 
  { label: 'Contact', href: '#contact' },
]
