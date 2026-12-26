/* =====================================================================
   KKM CYBER SOLUTIONS - SITE CONFIGURATION
   Edit this file to change contact details, menu, services, products,
   projects, training courses and divisions. No build step needed.
   ===================================================================== */
document.documentElement.classList.add('js');

window.SITE = {
  /* ---- 1. COMPANY & CONTACT ---- */
  company: {
    name: 'KKM Cyber Solutions',
    logo: 'logo.webp',          // replace this file to change the logo
    email: 'kkmcybersolutions@gmail.com',
    location: 'Tamil Nadu, India',
    year: 2026,
    intro: 'A technology company in Tamil Nadu focused on AI, software development and digital services.'
  },

  /* ---- 2. SOCIAL LINKS: paste a full https:// URL. Empty = shown as "coming soon" ---- */
  social: [
    { name: 'LinkedIn',  icon: 'fa-brands fa-linkedin-in', url: '' },
    { name: 'GitHub',    icon: 'fa-brands fa-github',      url: '' },
    { name: 'YouTube',   icon: 'fa-brands fa-youtube',     url: '' },
    { name: 'Instagram', icon: 'fa-brands fa-instagram',   url: '' },
    { name: 'Facebook',  icon: 'fa-brands fa-facebook-f',  url: '' }
  ],

  /* ---- 3. HEADER MENU ---- */
  nav: [
    ['Home','index.html'], ['About','about.html'], ['Services','services.html'],
    ['Products','products.html'], ['Projects','projects.html'],
    ['Training','training.html'], ['Contact','contact.html']
  ],

  /* ---- 4. SERVICES  (id must be unique; link = where "Learn More" goes) ---- */
  services: [
    { id:'ai', icon:'fa-solid fa-brain', title:'Artificial Intelligence Development', link:'ai-solutions.html',
      text:'Intelligent features and models built around your data and business workflows.',
      points:['Use-case study and feasibility check','Model selection and integration','Testing, evaluation and handover'] },
    { id:'agents', icon:'fa-solid fa-robot', title:'AI Agent Development', link:'ai-solutions.html#agents',
      text:'Task-focused AI agents that assist with research, coding and routine operations.',
      points:['Tool and workflow integration','Human approval for sensitive actions','Activity logs and clear limits'] },
    { id:'offline-ai', icon:'fa-solid fa-microchip', title:'Offline AI Solutions', link:'ai-solutions.html#offline',
      text:'On-device AI for privacy-sensitive or low-connectivity environments.',
      points:['Local model inference','Data stays on your device','Sized to your hardware'] },
    { id:'android', icon:'fa-brands fa-android', title:'Android App Development', link:'mobile-app-development.html',
      text:'Fast, friendly Android apps, including Tamil and multilingual interfaces.',
      points:['UI/UX design','Kotlin development','Play Store release assistance'] },
    { id:'windows', icon:'fa-brands fa-windows', title:'Windows Software Development', link:'software-development.html',
      text:'Desktop applications and utilities for business and productivity.',
      points:['Business and billing tools','System utilities','Installer and user guide'] },
    { id:'web', icon:'fa-solid fa-globe', title:'Website Development', link:'web-development.html',
      text:'Responsive, SEO-friendly websites that load quickly on every screen.',
      points:['Company and portfolio sites','Web applications','Hosting and domain setup'] },
    { id:'ecommerce', icon:'fa-solid fa-cart-shopping', title:'E-commerce Development', link:'web-development.html#ecommerce',
      text:'Online stores with product management and payment gateway integration.',
      points:['Catalogue and order management','Trusted payment gateways','Mobile-first checkout'] },
    { id:'security', icon:'fa-solid fa-shield-halved', title:'Cybersecurity Solutions', link:'services.html#security',
      text:'Security reviews and hardening guidance for systems you own or are authorised to manage.',
      points:['Configuration and hardening review','Secure development practices','Staff security awareness'] },
    { id:'network', icon:'fa-solid fa-network-wired', title:'Network Analysis Tools', link:'services.html#network',
      text:'Tools to monitor, diagnose and document your own networks.',
      points:['Connectivity diagnostics','Device inventory','Readable reports'] },
    { id:'recovery', icon:'fa-solid fa-hard-drive', title:'Data Recovery Software', link:'services.html#recovery',
      text:'Authorised recovery of deleted or inaccessible files from your own storage devices.',
      points:['Proof of ownership or authorisation required','Recovery is not guaranteed','Confidential handling'] },
    { id:'automation', icon:'fa-solid fa-gears', title:'Automation Solutions', link:'services.html#automation',
      text:'Automate repetitive tasks such as data entry, reporting and notifications.',
      points:['Process mapping','Scripts and integrations','Error handling and logs'] },
    { id:'marketing', icon:'fa-solid fa-bullhorn', title:'Digital Marketing', link:'services.html#marketing',
      text:'Search, social media and content support to help customers find you.',
      points:['SEO fundamentals','Social media content','Performance reporting'] },
    { id:'consulting', icon:'fa-solid fa-lightbulb', title:'Technology Consulting', link:'services.html#consulting',
      text:'Practical advice on choosing platforms, planning projects and controlling costs.',
      points:['Requirement analysis','Technology roadmap','Vendor-neutral recommendations'] }
  ],

  /* ---- 5. PRODUCTS  status: 'Coming Soon' | 'Under Development' | 'Available' ---- */
  products: [
    { id:'ai-studio', name:'KKM AI Studio', logo:'product-ai-studio.svg', status:'Under Development',
      platforms:['Android'], text:'AI development and intelligent automation platform.',
      details:'Designed to bring offline and online AI models together in one app, with Tamil and English support.' },
    { id:'network-suite', name:'KKM Network Share & Recovery Suite', logo:'product-network.svg', status:'Coming Soon',
      platforms:['Windows (planned)'], text:'Network sharing and authorised file recovery solutions.',
      details:'Intended for sharing files across your own network and recovering files from devices you own or are authorised to access.' },
    { id:'tamil-calendar', name:'KKM Tamil Calendar', logo:'product-calendar.svg', status:'Under Development',
      platforms:['Android'], text:'Multilingual calendar application.',
      details:'A calendar with Tamil panchangam information, festivals, notes and support for multiple Indian languages.' },
    { id:'agent-studio', name:'KKM AI Agent Studio', logo:'product-agent.svg', status:'Coming Soon',
      platforms:['Windows (planned)','Web (planned)'], text:'AI-powered development and automation agents.',
      details:'A planned workspace for configuring agents that assist with coding and repetitive work under your supervision.' },
    { id:'software', name:'KKM Software Solutions', logo:'product-software.svg', status:'Under Development',
      platforms:['Windows','Android','Web'], text:'Custom software applications for Windows, Android and web platforms.',
      details:'Our line of tailor-made applications. Contact us to discuss your requirement.' }
  ],

  /* ---- 6. PROJECTS  Upload real screenshots and change "image" ---- */
  projects: [
    { category:'AI Applications', title:'On-device AI Assistant', stage:'In development', image:'project-ai', text:'Research into a private assistant that can work without an internet connection.' },
    { category:'Android Applications', title:'Tamil Calendar App', stage:'In development', image:'project-android', text:'Multilingual calendar with panchangam details and reminders.' },
    { category:'Windows Software', title:'Network Share and Recovery Utility', stage:'Planned', image:'project-windows', text:'Local network sharing with authorised file recovery.' },
    { category:'Web Applications', title:'Corporate Website', stage:'Live on this domain', image:'project-web', text:'This responsive static website, built with HTML, CSS and JavaScript.' },
    { category:'Automation', title:'Workflow Automation Toolkit', stage:'Concept', image:'project-automation', text:'Reusable scripts for routine reporting and data handling.' },
    { category:'Technology Research', title:'Lightweight Desktop Computing', stage:'Research idea', image:'project-research', text:'Exploring faster start-up and leaner software for everyday computers.' }
  ],

  /* ---- 7. TRAINING COURSES ---- */
  training: [
    ['fa-solid fa-desktop','Computer Fundamentals','Operating systems, office tools, internet use and safe computing.'],
    ['fa-solid fa-code','Programming','Programming logic and hands-on coding practice.'],
    ['fa-solid fa-brain','Artificial Intelligence','AI concepts, practical tools and responsible use.'],
    ['fa-solid fa-globe','Web Development','HTML, CSS, JavaScript and responsive design.'],
    ['fa-brands fa-android','Android Development','Android Studio, app design and publishing basics.'],
    ['fa-solid fa-screwdriver-wrench','Engineering Technology','Applied technical skills for engineering learners.'],
    ['fa-solid fa-calculator','Accounting and GST','Bookkeeping basics, GST concepts and accounting software.'],
    ['fa-solid fa-bullhorn','Digital Marketing','SEO, social media and campaign basics.'],
    ['fa-solid fa-palette','Graphic Design','Layout, colour, typography and design tools.']
  ],

  /* ---- 8. COMPANY DIVISIONS ---- */
  divisions: [
    { icon:'fa-solid fa-helmet-safety', name:'KKM Engineering Support & Services', link:'contact.html', text:'Technical support and practical engineering assistance.', items:['Technical support','Engineering consultation','Setup and troubleshooting'] },
    { icon:'fa-solid fa-shield-halved', name:'KKM Cyber Solutions', link:'services.html', text:'Software, AI and digital services for businesses and individuals.', items:['Software and AI development','Websites and apps','Cybersecurity guidance'] },
    { icon:'fa-solid fa-graduation-cap', name:'KKM Training', link:'training.html', text:'Skill-oriented training in computing and business technology.', items:['Programming and AI','Web and Android','Accounting, design and marketing'] },
    { icon:'fa-solid fa-cubes', name:'KKM Products', link:'products.html', text:'Our own software products, built and improved in-house.', items:['AI platforms','Utilities','Calendar and business apps'] }
  ]
};
