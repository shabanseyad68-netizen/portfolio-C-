import { CONTACT_FALLBACK } from './resumeHighlights';

const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: 'Darak — Real Estate Listing & Inquiry Platform',
    slug: 'darak-real-estate-platform',
    shortSummary:
      'Full-stack real estate listing and inquiry web application featuring property image uploads, map integration, customer inquiries, and an admin approval workflow.',
    keyHighlights: [
      'Engineered using ASP.NET Core 8 MVC and N-Tier Architecture with Entity Framework Core and SQL Server.',
      'Built admin approval workflows for property listings, multi-image uploads, and interactive map links.',
      'Deployed live to production on MonsterASP.NET with structured inquiry routing.',
    ],
    category: 'Full-Stack',
    techStack: ['ASP.NET Core 8 MVC', 'N-Tier Architecture', 'EF Core', 'SQL Server', 'Bootstrap'],
    gitHubUrl: null,
    liveDemoUrl: 'https://darak-eg.runasp.net/',
    year: 2026,
    displayOrder: 1,
    viewCount: 0,
    createdAt: '2026-01-01T00:00:00Z',
    coverImageUrl: '/images/darak-cover.png',
    images: [
      {
        id: 1,
        imageUrl: '/images/darak-cover.png',
        isCover: true,
        displayOrder: 1,
      },
    ],
  },
  {
    id: 2,
    title: 'Personal Developer Portfolio & Mini-CMS',
    slug: 'personal-developer-portfolio-mini-cms',
    shortSummary:
      'Decoupled personal developer portfolio and admin mini-CMS powered by ASP.NET Core 8 Web API and React, featuring dynamic project/certificate management and CV download tracking.',
    keyHighlights: [
      'Architected a decoupled .NET 8 Web API backend with JWT authentication, EF Core, and SQL Server.',
      'Built a custom React + Tailwind CSS frontend with Atmospheric Dark Tech design and smooth section navigation.',
      'Integrated dynamic CMS endpoints for managing profile details, projects, skills, certificates, and contact messages.',
    ],
    category: 'Full-Stack',
    techStack: ['ASP.NET Core 8 API', 'EF Core', 'SQL Server', 'React', 'Tailwind CSS'],
    gitHubUrl: 'https://github.com/shabanseyad68-netizen/portfolio-C-',
    liveDemoUrl: null,
    year: 2026,
    displayOrder: 2,
    viewCount: 0,
    createdAt: '2026-01-02T00:00:00Z',
    coverImageUrl: '/images/portfolio-cover.png',
    images: [
      {
        id: 2,
        imageUrl: '/images/portfolio-cover.png',
        isCover: true,
        displayOrder: 1,
      },
    ],
  },
  {
    id: 3,
    title: 'Pubg Chicken — QR Table-Ordering & WhatsApp Menu',
    slug: 'pubg-chicken-qr-whatsapp-menu',
    shortSummary:
      'Arabic RTL QR-code table-ordering restaurant web menu with dynamic table detection, item customization, LocalStorage order history, and direct WhatsApp checkout.',
    keyHighlights: [
      'Implemented URL-based dynamic table detection (?table=X), category filtering, and item customization.',
      'Built an interactive cart and checkout flow that formats and routes customer orders directly to WhatsApp.',
      'Added client-side LocalStorage order history with one-tap reorder and call-waiter functionality, deployed on Vercel.',
    ],
    category: 'Frontend',
    techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'LocalStorage', 'Vercel'],
    gitHubUrl: null,
    liveDemoUrl: 'https://pubg-chicken-menu.vercel.app/',
    year: 2026,
    displayOrder: 3,
    viewCount: 0,
    createdAt: '2026-01-03T00:00:00Z',
    coverImageUrl: '/images/pubg-menu-cover.png',
    images: [
      {
        id: 3,
        imageUrl: '/images/pubg-menu-cover.png',
        isCover: true,
        displayOrder: 1,
      },
    ],
  },
];

export const FALLBACK_HOME_PORTFOLIO = {
  profile: {
    fullName: 'Shaban Sayed',
    jobTitle: 'Full-Stack .NET Developer',
    bio: 'I am a 3rd-year Computer Science student and Full-Stack .NET Developer currently completing the intensive DEPI Full-Stack .NET track. I specialize in building clean, scalable web applications with C#, ASP.NET Core (MVC & Web API), Entity Framework Core, LINQ, and SQL Server, applying SOLID principles, Repository, and Dependency Injection patterns.\n\nOn the frontend, I craft modern, responsive interfaces using React, JavaScript (ES6+), and Tailwind CSS. I enjoy owning features end to end—from normalized database schemas and well-structured APIs to polished user experiences ready for production.',
    heroImageUrl: '/images/hero-cutout.png',
    hasCv: false,
    cvUpdatedAt: null,
    email: CONTACT_FALLBACK.email,
    location: CONTACT_FALLBACK.location,
    gitHubUrl: CONTACT_FALLBACK.gitHubUrl,
    linkedInUrl: CONTACT_FALLBACK.linkedInUrl,
    isAvailable: true,
  },
  skills: [
    { id: 1, name: 'C#', category: 'Backend', displayOrder: 1 },
    { id: 2, name: 'ASP.NET Core 8', category: 'Backend', displayOrder: 2 },
    { id: 3, name: 'ASP.NET Core MVC', category: 'Backend', displayOrder: 3 },
    { id: 4, name: 'Web API & JWT', category: 'Backend', displayOrder: 4 },
    { id: 5, name: 'Entity Framework Core', category: 'Backend', displayOrder: 5 },
    { id: 6, name: 'LINQ', category: 'Backend', displayOrder: 6 },
    { id: 7, name: 'Clean & N-Tier Architecture', category: 'Backend', displayOrder: 7 },
    { id: 8, name: 'SOLID & DI', category: 'Backend', displayOrder: 8 },
    { id: 9, name: 'React', category: 'Frontend', displayOrder: 1 },
    { id: 10, name: 'JavaScript (ES6+)', category: 'Frontend', displayOrder: 2 },
    { id: 11, name: 'Tailwind CSS', category: 'Frontend', displayOrder: 3 },
    { id: 12, name: 'HTML5 & CSS3', category: 'Frontend', displayOrder: 4 },
    { id: 13, name: 'SQL Server & T-SQL', category: 'Database', displayOrder: 1 },
    { id: 14, name: 'Git & GitHub', category: 'Tools', displayOrder: 1 },
  ],
  projects: FALLBACK_PROJECTS.map((project) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,
    shortSummary: project.shortSummary,
    category: project.category,
    techStack: project.techStack,
    gitHubUrl: project.gitHubUrl,
    liveDemoUrl: project.liveDemoUrl,
    year: project.year,
    displayOrder: project.displayOrder,
    viewCount: project.viewCount,
    coverImageUrl: project.coverImageUrl,
  })),
  certificates: [
    {
      id: 1,
      title: 'ASP.NET Core: SOLID, Repository & Dependency Injection',
      issuer: 'DotNetWithElwakeel · Score: 39/40 (98%)',
      issueDate: '2026-11-15T00:00:00Z',
      credentialUrl: null,
      imageUrl: '/certificates/solid.jpg',
      displayOrder: 1,
    },
    {
      id: 2,
      title: 'LINQ & ORM (EF Core) in Practice',
      issuer: 'DotNetWithElwakeel · Score: 40/40 (100%)',
      issueDate: '2026-10-15T00:00:00Z',
      credentialUrl: null,
      imageUrl: '/certificates/linq.jpg',
      displayOrder: 2,
    },
    {
      id: 3,
      title: 'C# Advanced Design',
      issuer: 'DotNetWithElwakeel · Score: 36/40 (90%)',
      issueDate: '2026-10-15T00:00:00Z',
      credentialUrl: null,
      imageUrl: '/certificates/csharp.jpg',
      displayOrder: 3,
    },
  ],
};

export function getFallbackProjectBySlug(slug) {
  if (!slug || typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  return FALLBACK_PROJECTS.find((project) => project.slug.toLowerCase() === normalized) || null;
}
