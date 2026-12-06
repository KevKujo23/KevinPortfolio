window.PORTFOLIO_CONTENT = {
  name: "Kevin Lawrenze Lapuz",
  title: "Full Stack Developer",
  tagline:
    "Full stack developer building WordPress, WooCommerce, and Next.js systems for clients in the UK, US, and Philippines, from custom PHP plugins and licensing platforms to Postgres and Supabase rebuilds.",
  typedRoles: [
    "Astro and WordPress Development",
    "SEO and Performance",
    "Cloudflare and ServerAvatar Deployment",
    "Client and Team Web Development",
    "Workflow and Billing Systems",
    "API Integrations"
  ],
  location: "Philippines",
  focus: "Building for CM Integrations in the UK (WooCommerce licensing, the Core Marine rebuild) and architecting the Your City Insurance move from WordPress to Next.js on Postgres and Supabase.",
  availabilityPill: "Internship / Freelance",
  availabilityNote: "Open to a January to May 2027 internship, and to freelance and contract web work.",
  email: "kevuchiha23@gmail.com",
  profileImage: "assets/img/profile-placeholder.png",
  links: {
    github: "https://github.com/KevKujo23",
    linkedin: "https://www.linkedin.com/in/kevinlapuz/",
    resume: "assets/docs/Lapuz_Kevin_Resume_2026.pdf",
    cv: "assets/docs/Lapuz_Kevin_CV_2026.pdf"
  },
  about: [
    "I am a web developer who has been building client websites, API-connected workflows, and business-focused web tools since 2021. I work across frontend and backend tasks, with a focus on shipping practical solutions that are usable and reliable.",
    "Most of my work is in WordPress/PHP and Java-based systems. I enjoy building workflow features such as logging, billing, reporting, and lead-generation flows, and I pay close attention to UI quality so the product is both functional and easy to use.",
    "Right now I am building for CM Integrations in the UK, from a WooCommerce licensing platform to the Core Marine rebuild, and working on a WordPress-to-Next.js migration for Your City Insurance in the US."
  ],
  skills: [
    "Astro",
    "Java",
    "Spring Boot",
    "PHP",
    "Python",
    "TypeScript",
    "Next.js",
    "Supabase",
    "AWS",
    "Vercel",
    "GA4",
    "Meta Pixel",
    "WordPress",
    "WooCommerce",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "REST APIs",
    "API Integrations",
    "SQL",
    "PostgreSQL",
    "MySQL",
    "RBAC",
    "Reporting",
    "Aryeo API",
    "Square",
    "SEO",
    "Metadata",
    "Cloudflare",
    "ServerAvatar",
    "Git",
    "GitHub",
    "Figma"
  ],
  skillGroups: [
    {
      label: "Languages & Core",
      items: ["Java", "JavaScript", "TypeScript", "PHP", "Python", "HTML", "CSS", "SQL", "Bootstrap", "React", "Node", "Next"]
    },
    {
      label: "Frameworks & Backend",
      items: ["Astro", "Spring Boot", "WordPress", "WooCommerce", "REST APIs", "PostgreSQL", "MySQL", "Supabase"]
    },
    {
      label: "Workflow, Integrations & Delivery",
      items: ["SEO", "GA4", "Meta Pixel", "Cloudflare", "ServerAvatar", "Vercel", "RBAC", "Reporting", "API Integrations", "Aryeo API", "Square", "Git", "GitHub", "AWS (Lambda, EC2, Lightsail)", "Figma"]
    }
  ],
  projects: [
    {
      featured: true,
      name: "CM Integrations Licensing Platform",
      summary:
        "Custom WooCommerce software-licensing platform for CM Integrations, a UK software reseller: a licence fulfilment engine with serial numbers, per-reseller pricing, and transactional email.",
      tech: ["WordPress", "WooCommerce", "PHP", "MySQL", "Custom Plugins"],
      repoUrl: "",
      liveUrl: "https://cmintegrations.co.uk/",
      image: "assets/img/cmintegrations.png",
      status: "Live / Ongoing",
      highlights: [
        "Designed and shipped a licence fulfilment engine and serial-number system as custom WooCommerce plugins.",
        "Built a reseller role with per-reseller pricing, an admin dashboard, and transactional email.",
        "Deployed to production via git/SSH across 7 tagged releases."
      ]
    },
    {
      featured: true,
      name: "Law Office Logging and Billing System",
      summary:
        "Internal web platform for admins, lawyers, and staff at Delloro Saulog Law Offices to log activities, track work and contracts, and manage billing records, built to improve transparency and revenue visibility for the firm.",
      tech: ["React", "Java", "Spring Boot", "Maven", "Supabase", "JavaScript", "HTML", "CSS"],
      repoUrl: "",
      liveUrl: "",
      image: "assets/img/law-office-billing.png",
      status: "Finished / Deployed",
      highlights: [
        "Built the system solo end-to-end: billing, reporting, activity logging, contract tracking, and role-based access control (RBAC).",
        "Designed a React frontend with a Java Spring Boot backend (built with Maven) on top of Supabase, with workflows around accountability for admin, lawyer, and staff operations.",
        "Activity and billing tracking reduced missed billing entries and gave admins clearer visibility into costs and revenue."
      ]
    },
    {
      featured: true,
      name: "Core Marine Rebuild (CM Integrations)",
      summary:
        "Full rebuild of coremarine.co.uk, a marine services site delivered through CM Integrations: clearing legacy issues and shipping a two-store marketplace, an owner/engineer service portal, and online booking.",
      tech: ["WordPress", "WooCommerce", "PHP", "ClickUp", "Elementor Migration"],
      repoUrl: "",
      liveUrl: "",
      image: "assets/img/core-marine.png",
      status: "In Progress / Staging",
      highlights: [
        "Cleared legacy issues: dead links, duplicate nav, placeholder copy",
        "Shipped a two-store marketplace: a resale marketplace (\"Davy Jones Locker\") and a live-stock store (\"Harbour Supply\")",
        "Built an owner/engineer service portal, online booking, a service-coverage map, and maintenance-plan pages, with a redesigned header/hero",
        "Migrating the site off Elementor onto a custom PHP WordPress theme for a lighter, more maintainable build",
        "Currently on staging at devsite.coremarine.co.uk, pending client go-live"
      ]
    },
    {
      name: "Philippine Gammaknife Appointment Record System",
      summary:
        "Defended capstone web application for a Philippine medical clinic to manage patient appointment records and communications. A React and Java Spring Boot system on AWS, giving clinic staff a system of record and patients a portal for scheduling and follow-up.",
      tech: ["React", "Java", "Spring Boot", "PostgreSQL", "AWS", "Facebook API", "POP3", "REST APIs"],
      repoUrl: "",
      liveUrl: "",
      image: "assets/img/capstone.png",
      status: "Finished / Defended",
      highlights: [
        "A full-stack appointment record system for tracking scheduling, patient history, and follow-up workflows.",
        "Architected a React frontend with a Java Spring Boot backend on PostgreSQL, deployed on AWS.",
        "Integrated the Facebook API for patient messaging and POP3 for inbound email handling, so appointment communications flow into one system."
      ]
    },
    {
      name: "Satisfaction Meter",
      summary:
        "Cloud-deployed satisfaction meter that reads a user's facial emotion in real time and triggers a personalized response. It captures the face, classifies the emotion via AWS Rekognition, then emails the user a tailored product package through SES.",
      tech: ["React", "AWS Rekognition", "AWS Lambda", "AWS SES", "AWS Management Console"],
      repoUrl: "",
      liveUrl: "https://satisfactionmeter.live/",
      image: "assets/img/aws.png",
      status: "Finished / Deployed",
      highlights: [
        "Built and deployed a serverless AWS pipeline using Rekognition for emotion detection, Lambda for orchestration, and SES for automated personalized email delivery.",
        "Designed a React frontend that captures the user's face, sends it through the recognition pipeline, and surfaces results back in real time.",
        "Shipped end-to-end and deployed live at satisfactionmeter.live as a working demo of the full vision → email flow."
      ]
    },
    {
      name: "Delloro Saulog Law Offices WordPress Website",
      summary:
        "Lead-generation and marketing WordPress website for Delloro Saulog Law Offices, built to present firm information clearly and support appointment inquiries.",
      tech: ["WordPress", "PHP", "JavaScript", "HTML", "CSS", "WooCommerce", "Bootstrap", "SEO"],
      repoUrl: "",
      liveUrl: "https://dellorosaulog.com/",
      image: "assets/img/DelloroWordpress.png",
      status: "Finished",
      highlights: [
        "Built and customized the WordPress theme through code (no Elementor) for a more tailored and maintainable site experience.",
        "Implemented a booking flow through WooCommerce, plus lead-generation pages designed for inquiries and appointments.",
        "Added mobile-friendly layouts with Bootstrap and applied metadata/SEO improvements for discoverability and presentation."
      ]
    },
    {
      name: "Real Estate Media Ordering and Documentation Platform",
      summary:
        "Platform for real estate photography and documentation orders, helping agents, admins, and clients manage requests, order details, and sales-support workflows.",
      tech: ["WordPress", "PHP", "JavaScript", "HTML", "CSS", "SQL", "Aryeo API", "Square"],
      repoUrl: "",
      liveUrl: "https://showcaselistingsmedia.com/",
      image: "assets/img/RealEstate.png",
      status: "Finished",
      highlights: [
        "Built ordering workflows for real estate photography and documentation requests with details capture for processing and follow-up.",
        "Integrated Aryeo to connect real estate media workflow requirements into the ordering process.",
        "Added assignments, billing/payment flow, and Square subscription support for recurring services and operations."
      ]
    },
    {
      name: "Your City Insurance",
      summary:
        "Architecting a Postgres/Supabase schema and Storyblok CMS migration for a US insurance brokerage's WordPress-to-Next.js rebuild: bilingual (EN/ES) routing, lead-capture pipeline, and GrowthBook A/B test scaffolding.",
      tech: ["Next.js", "Supabase/Postgres", "Storyblok", "GrowthBook"],
      repoUrl: "",
      liveUrl: "",
      image: "assets/img/your-city-insurance.png",
      status: "In Progress / Private",
      highlights: [
        "Working as Full-Stack Developer (Contract) since 2026 on the brokerage's move off WordPress, designing the Postgres/Supabase schema and the Storyblok CMS migration behind the Next.js rebuild.",
        "Building bilingual (EN/ES) routing and a lead-capture pipeline so inquiries from both audiences land in one system.",
        "Scaffolding GrowthBook A/B testing so the team can measure page and lead-flow changes after launch."
      ]
    },
    {
      name: "Crewtrips (CM Integrations)",
      summary:
        "Custom classic-PHP WordPress theme and booking-info site for a UK boat-charter startup (Solent 40 motor yacht, Cowes), with custom post types, a 100+ field page-meta framework, and a REST-based forms backend.",
      tech: ["WordPress", "PHP", "Web3Forms", "Cloudflare Turnstile"],
      repoUrl: "",
      liveUrl: "https://crewtrips.com",
      image: "assets/img/crewtrips.png",
      status: "In Progress / Pre-Launch",
      highlights: [
        "Built through CM Integrations in 2026, hand-building a classic-PHP WordPress theme (no page builder) for a Cowes-based Solent 40 motor yacht charter.",
        "Built custom post types and a 100+ field page-meta framework so the client can edit charter and booking content without touching templates.",
        "Wired a REST-based forms backend through Web3Forms with Cloudflare Turnstile for spam protection. The site is still behind a pre-launch auth wall, so the link is not publicly browsable yet."
      ]
    },
    {
      name: "Ecovia Systems (CM Integrations)",
      summary:
        "Full Next.js 16 rebuild and rebrand of a UK marine pollution-response equipment manufacturer, with a cookie-based, SSR-safe dual-audience (Land/Marine) mode system with a 'fail-open' splash, and a token-based multi-brand theming system.",
      tech: ["Next.js 16", "TypeScript", "Vercel"],
      repoUrl: "",
      liveUrl: "https://esystems-site.vercel.app",
      image: "assets/img/ecovia.png",
      status: "Feature-Complete MVP / In Progress",
      highlights: [
        "Delivered through CM Integrations, serving as Product Owner and Technical Director on the 2026 rebuild and rebrand, owning both the product direction and the technical architecture.",
        "Built a cookie-based, SSR-safe dual-audience (Land/Marine) mode system with a 'fail-open' splash so visitors are never blocked if mode selection fails.",
        "Designed a token-based multi-brand theming system. The live link is a working preview build. Production is planned to port into the client's existing WordPress hosting."
      ]
    },
    {
      name: "Freshstart Booth",
      summary:
        "Browser-based maze game built as a live technical showcase for incoming IT freshmen at a university orientation event.",
      tech: ["JavaScript", "Vercel"],
      repoUrl: "",
      liveUrl: "https://freshstart-booth.vercel.app/",
      image: "assets/img/freshstart-booth.png",
      status: "Finished",
      highlights: [
        "Built in 2026 as a browser-based maze game, played on the spot by incoming IT freshmen at a university orientation event.",
        "Written in plain JavaScript and deployed on Vercel so it ran from any device at the booth with no install step."
      ]
    },
    {
      name: "SDGs in ASEAN: Virtual Cultural Exchange Exhibit",
      summary:
        "A comparative field-research exhibit examining SDG 12 (Responsible Consumption & Production) across five traditional Filipino public markets, framed around the Philippines' 2026 ASEAN Chairship. Sole developer on a 2-person APS111 group project at UA&P.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS v4", "shadcn/ui", "Framer Motion", "Recharts", "Vercel"],
      repoUrl: "https://github.com/KevKujo23/seas-finals",
      liveUrl: "https://seas-finals.vercel.app",
      image: "assets/img/sdg-asean.png",
      status: "Completed / Academic Project",
      highlights: [
        "Five market profile pages covering Bangkerohan (Davao), Magra Commercial Center (Cavite), Subic Public Market (Zambales), Tagaytay City Market, and Farmers Market Cubao (QC). Each has a field-documentation writeup, photo gallery, and SDG 12 breakdown rated HIGH/MEDIUM/LOW",
        "Analysis page comparing all five markets on packaging, waste management, local sourcing, reusable practices, governance, and SDG 12 score, with four synthesized cross-market findings",
        "Collaborators page profiling the four field researchers who documented Davao, Cavite, Subic, and Tagaytay, with bios and embedded voice intros for three of them",
        "Personally documented the fifth market (Cubao, QC) as the home-market baseline, in addition to building the entire site solo",
        "Originally scaffolded via Figma Make, iterated on with Claude Code; 2-person group project with Roz Moscardon, who led the presentation's intro/framing section"
      ]
    }
  ],
  experience: [
    {
      company: "CM Integrations",
      role: "Full-Stack Developer - Remote (UK)",
      period: "May 2026 - Present",
      highlights: [
        "Designed and shipped a custom WooCommerce software-licensing platform with a licence fulfilment engine, serial numbers, per-reseller pricing, and transactional email, deployed via git/SSH across 7 tagged releases.",
        "Leading the Core Marine WordPress/WooCommerce rebuild: a two-store marketplace, an owner/engineer service portal, online booking, and a move off Elementor onto a custom PHP theme.",
        "Built the Crewtrips charter site as a custom PHP theme, and the Ecovia Systems Next.js rebuild and rebrand."
      ]
    },
    {
      company: "Your City Insurance",
      role: "Full-Stack Developer (Contract) - Remote (US)",
      period: "2026 - Present",
      highlights: [
        "Architecting a Postgres/Supabase schema and Storyblok CMS migration for a WordPress-to-Next.js rebuild.",
        "Building bilingual (EN/ES) routing, a lead-capture pipeline, and A/B test scaffolding."
      ]
    },
    {
      company: "Delloro Saulog Law Offices",
      role: "IT Consultant - Pasig, Philippines",
      period: "June 2025 - Present",
      highlights: [
        "Engineered a web-based billing and activity monitoring system, automating financial tracking and administrative workflows for the firm.",
        "Rebuilt and maintain the firm's website (~2,000 views/day), supporting steady retainer-client conversions."
      ]
    },
    {
      company: "Showcase Listings Media",
      role: "Web Developer - Remote",
      period: "February - July 2026",
      highlights: [
        "Built a real estate media showcase platform end to end, covering photo/video delivery with subscription workflows.",
        "Scaled the site to 3,000-4,000 daily views generating 10-12 client inquiries per day."
      ]
    },
    {
      company: "Ellington Marketing",
      role: "Web Developer - Remote",
      period: "May - June 2026",
      highlights: [
        "Maintained, fixed, and deployed client websites inside an agency ticketing workflow.",
        "Handled deploys via ServerAvatar and GitHub, with DNS management on Cloudflare."
      ]
    },
    {
      company: "Freelance Web Developer",
      role: "Independent Client Projects - Remote",
      period: "2021 - Present",
      highlights: [
        "Developed and deployed 10+ WordPress and custom websites for business and professional clients.",
        "Manage the full project lifecycle from Figma prototyping through to deployment.",
        "Handled both UI implementation and backend/business logic for real project delivery."
      ]
    }
  ],
  certifications: []
};
