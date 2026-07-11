import { Service, Project, Testimonial, FAQ, CareerOpportunity, CoreValue, RoadmapStage } from './types';

export const servicesData: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    category: 'Tech',
    icon: 'Globe',
    description: 'We design and engineer bespoke, ultra-fast, and search-optimized digital hubs that captivate visitors and convert them into valuable clients.',
    fullDescription: 'In today’s hyper-competitive landscape, your website is your digital flagship. We code custom web experiences using React, Next.js, and advanced animations tailored for top speeds and perfect SEO. Every site is engineered to be mobile-first, entirely secure, and scalable to support hundreds of thousands of daily visitors.',
    benefits: [
      'Tailored UI/UX & Brand-Led Design Architecture',
      'Engineered for Sub-Second Loading and Core Web Vitals',
      'Advanced On-Page SEO Mapping & Strategic Conversions',
      'Complete React/Vite/NextJS Component Architecture',
      'CMS Integration (WordPress, Sanity, or Custom Admin Panels)'
    ]
  },
  {
    id: 'soft-dev',
    title: 'Software Development',
    category: 'Tech',
    icon: 'Code2',
    description: 'We design and develop custom software solutions that streamline operations, automate workflows, and support business growth. Our solutions are built with scalability, security, and performance in mind.',
    fullDescription: 'We design and develop custom software solutions that streamline operations, automate workflows, and support business growth. Our solutions are built with scalability, security, and performance in mind.',
    benefits: [
      'Custom Business Applications',
      'Enterprise Management Systems',
      'CRM & ERP Solutions',
      'Web Portals & Dashboards',
      'API Integration & Automation',
      'Cloud-Based Software Solutions',
      'Secure Authentication Systems',
      'Ongoing Maintenance & Support'
    ]
  },
  {
    id: 'digi-marketing',
    title: 'Digital Marketing',
    category: 'Marketing',
    icon: 'TrendingUp',
    description: 'We help businesses grow their online presence through data-driven marketing strategies that increase visibility, generate leads, and improve customer engagement.',
    fullDescription: 'We help businesses grow their online presence through data-driven marketing strategies that increase visibility, generate leads, and improve customer engagement.',
    benefits: [
      'Search Engine Optimization (SEO)',
      'Google Ads Campaign Management',
      'Social Media Marketing',
      'Content Marketing Strategy',
      'Brand Awareness Campaigns',
      'Lead Generation Systems',
      'Analytics & Performance Reporting',
      'Conversion Optimization'
    ]
  },
  {
    id: 'corp-events',
    title: 'Corporate Event Management',
    category: 'Events',
    icon: 'Calendar',
    description: 'Turnkey business conferences, product launches, elite retreats, and corporate galas carried out with absolute structural perfection.',
    fullDescription: 'We translate your company’s milestones and narratives into premium physical spectacles. From initial spatial drafting, high-end audiovisual layouts, speaker coaching, and schedule curation, our team operates with microscopic attention to detail. We ensure your brand’s prestige is reflected in every guest experience.',
    benefits: [
      'End-to-End Venue Scouting, Curation & On-Site Layout Drafting',
      'Premium Audiovisual, 4K Screen Layouts, and Dynamic Stage Lighting',
      'Elite Guest Coordination, Ticketing & Professional Host Staffing',
      'Press Curation, Corporate Swag Sourcing & Executive Hospitality',
      'Emergency Hazard Contingency Plans & On-Time Operational Execution'
    ]
  },
  {
    id: 'brand-activations',
    title: 'Brand Activations & Pop-ups',
    category: 'Marketing',
    icon: 'Sparkles',
    description: 'High-impact physical marketing campaigns, custom booths, and experiential pop-up installations that demand market attention.',
    fullDescription: 'Bridge the split between digital narratives and spatial interactions. We construct immersive experiential spaces, custom-engineered exhibition booths, interactive kiosks, and direct street-level activities designed to spark heavy social buzz, cultivate viral engagement, and establish strong brand memory.',
    benefits: [
      'Immersive Structural Design & Custom Booth Fabrication',
      'Interactive Tech Integrations (AR/VR, Custom Game Kiosks)',
      'Strategic Foot-Traffic Optimization & Lead Sourcing Pipelines',
      'High-Impact Spatial Graphic Curation & Ambient Environmental Decor',
      'Complete Logistics, Assembly, Transit, and Teardown Management'
    ]
  },
  {
    id: 'promoter-staffing',
    title: 'Promoter Staffing & Exhibition',
    category: 'Events',
    icon: 'Users',
    description: 'Vetted, articulate, and exceptionally trained corporate brand presenters, hostesses, promoters, and exhibition technicians in India.',
    fullDescription: 'Your booth is only as persuasive as the humans standing inside it. We maintain the premier network of certified hostesses, fluent bilingual product presenters, sales-focused promoters, and professional booth runners. Every staff member undergoes rigorous pre-event briefs & matches your corporate tone perfectly.',
    benefits: [
      'Strictly Pre-Vetted, Confident, and Enthusiastic Staff Selections',
      'Rigorous Corporate Brand Training & Industry-Specific Briefings',
      'Diverse Bilingual Team Members (English, Hindi, and Regional Languages)',
      'Flawless On-Site Attendance Coordination & Real-time Management',
      'Polished Branded Outfitting, Uniform Matching, and Logistics'
    ]
  },
  {
    id: 'biz-consulting',
    title: 'Business Consulting & Advisory',
    category: 'Consulting',
    icon: 'Briefcase',
    description: 'Expert structural and operational guidance across technologies, scaling funnels, processes, and corporate transformations.',
    fullDescription: 'Avoid costly technology dead-ends and scaling bottlenecks. Our executive advisory team delivers data-backed strategy frameworks, custom system diagrams, financial model stress tests, and marketing-funnel diagnostics. We equip startups and mature corporates alike with step-by-step roadmaps to structural growth.',
    benefits: [
      'Full Digital Transformation Audits & Technological Roadmap Design',
      'Corporate Performance & Operational Inefficiency Diagnosis',
      'Marketing Pipeline Automation & Customer CRM Integration Strategy',
      'Scalable Hiring Frameworks & Strategic Vendor Vetting Guides',
      'Quarterly Executive Audits & Agile Process Implementation'
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 'proj-1',
    title: 'The Azure Table - Fine Dining Digital Flagship',
    description: 'Luxury multi-location restaurant web portal with instant table reservations, dynamic interactive custom menu sheets, and integrated local SEO architecture.',
    category: 'Website Development',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    tags: ['React', 'Custom Reservation Engine', 'Tailwind CSS', 'Framer Motion'],
    client: 'Azure Hospitality Group',
    year: '2025',
    challenge: 'The client needed to unite five fine-dining outlets under a premium monolithic platform, reducing dependence on high-commission food aggregators while maintaining an ultra-sleek, rapid visual brand presence.',
    solution: 'We engineered a highly modular Gatsby/React client with serverless booking pipelines. The menu relies on client-side state filtering, permitting users to locate items instantly. We optimized media with premium WebP sequences, decreasing load times to 0.7s.'
  },
  {
    id: 'proj-2',
    title: 'TechXpo 2025 - Global Enterprise Summit',
    description: 'End-to-end event execution for India’s leading developer convention, supporting 5,000+ key figures, 120 custom exhibition setups, and interactive digital branding arrays.',
    category: 'Event Management',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    tags: ['Stage Design', 'Audiovisual Production', 'Corporate Staffing', 'Digital Registration'],
    client: 'National Technology Council',
    year: '2025',
    challenge: 'A massive 3-day multi-track technology conclave requiring zero-delay stage transitions, 4K digital broadcast integration, flawless guest flow, and fully staffed interactive booths.',
    solution: 'Kranti Nexus deployed a team of 45 vetted executive hostesses and promoters. We fabricated a dynamic 60-foot curved LED stage backdrop, managed synchronized spatial lighting cues, and engineered custom mobile app checkpoints for live lead capturing.'
  },
  {
    id: 'proj-3',
    title: 'Vanguard Heights - Ultra-Modern Real Estate Hub',
    description: 'A luxurious interactive visual platform for premium architectural properties, with real-time immersive 3D spatial floor plan exploration.',
    category: 'Software Development',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600',
    tags: ['React Three Fiber', 'Interactive 3D Maps', 'Lead Generation Engine', 'Node.js'],
    client: 'Vanguard Realty & Infratech',
    year: '2026',
    challenge: 'High-net-worth buyers struggled to appreciate property layouts via standard 2D flat PDFs, hurting global pre-sales velocity.',
    solution: 'We engineered a WebGL-based property navigator allowing buyers to select towers, levels, and view raw 3D layout options. This was coupled with high-conversion landing pads that feed leads directly into Salesforce.'
  },
  {
    id: 'proj-4',
    title: 'Apex Retail Tech - Omnichannel Hyper-Growth Funnel',
    description: 'Full-scale digital marketing reboot including advanced SEO, targeted LinkedIn acquisition campaigns, and custom content strategy, resulting in 240% organic lead expansion.',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    tags: ['Search Engine Optimization', 'Google Ads (PPC)', 'Social Retargeting', 'Lead Scraping'],
    client: 'Apex Retail Solutions Inc.',
    year: '2025',
    challenge: 'The client was spending heavily on disjointed PPC platforms with zero organic SEO presence, experiencing high acquisition costs and poor lead qualities.',
    solution: 'We executed a comprehensive technical SEO upgrade targeting high-intent business search keywords. Simultaneously, we structured automated high-converting email sequences and hyper-focused LinkedIn executive campaigns.'
  },
  {
    id: 'proj-5',
    title: 'Intellecta Corp - Enterprise Restructuring Advisory',
    description: 'Digital translation roadmap and operational optimization for a legacy academic publisher transitioning into smart, subscription-based micro-learning platforms.',
    category: 'Business Consulting',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    tags: ['Transformation Audit', 'Agile Operations', 'SaaS Migration Roadmap'],
    client: 'Intellecta Publications Ltd.',
    year: '2026',
    challenge: 'Legacy workflows and declining physical print textbook orders threatened profitability, requiring a fast pivot to high-margin subscription SaaS platforms without disrupting active operations.',
    solution: 'Our senior consultants performed an intense 4-week diagnostic. We mapped out an agile technological migration flow, drafted system interaction wireframes, and introduced streamlined CRM pipelines that reduced internal operational overhead by 35%.'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Siddharth Mehta',
    role: 'Vice President of Operations',
    company: 'Vanguard Landmark Group',
    rating: 5,
    text: 'Kranti Nexus is in a league of their own. They built our luxury real estate portal ahead of schedule, then supplied 12 premium promoters to run our launch gala. Having one single world-class partner for code, marketing, and physical events is a massive force-multiplier.'
  },
  {
    id: 'test-2',
    name: 'Ananya Sen-Gupta',
    role: 'Chief Marketing Officer',
    company: 'IndoCorp Retails & Foods',
    rating: 5,
    text: 'Their technical capability on SEO is matching the finest agencies globally. Our organic retail inbound inquiries shot up by 240% in just five months. The structural code they deliver is unbelievably fast, reliable, and entirely secure.'
  },
  {
    id: 'test-3',
    name: 'Rohan Deshmukh',
    role: 'Chief Executive Officer',
    company: 'AeroByte Tech Labs',
    rating: 5,
    text: 'We engaged them for our national partner meet. The stage design, lighting choreography, and professional host staffing were absolutely first-rate. Our global directors were deeply impressed. The website they build for the event was pristine.'
  }
];

export const faqsData: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How does Kranti Nexus handle both technical digital engineering and physical event solutions?',
    answer: 'We have structured our multidisciplinary agency into specialized, highly coordinated practice verticals: Nexus Tech, Nexus Marketing, and Nexus Experiential. This allows us to unify digital excellence (custom coding, software platforms, and targeted online campaigns) with premium physical services (corporate staffing, custom exhibition fabrication, and stage operations). A dedicated executive account manager coordinates all initiatives, ensuring seamless design consistency across both physical and digital activations.'
  },
  {
    id: 'faq-2',
    question: 'What is your software development, coding, and technology architecture standard?',
    answer: 'We adhere to enterprise-grade, clean-code methodologies. Our technology stacks are heavily anchored on strict TypeScript, React, Next.js, and Node.js for ultra-fast, robust, and search-optimized applications. We do not recycle bloated templates; all components are designed and engineered from scratch. Security is prioritized with secure sanitization boundaries, strict API validation layers, and HTTPS/SSL certification schemas built directly into deployment pipelines.'
  },
  {
    id: 'faq-3',
    question: 'Can you provide custom-trained hostesses, promoters, and event managers across India?',
    answer: 'Yes. Kranti Nexus maintains an elite, heavily vetted network of polished, articulate, and bilingual corporate hostesses and brand presenters across all tier-1 and tier-2 Indian metropolitan areas. Every staff member undergoes project-specific brand immersion, styling compliance, and customer interaction briefs before stepping foot on your exhibition or conference venue.'
  },
  {
    id: 'faq-4',
    question: 'How long does a custom high-end website or enterprise software project typically take?',
    answer: 'For a bespoke, enterprise-ready marketing website, our typical timeline ranges between 3 to 6 weeks, which includes comprehensive wireframing, custom UX design, frontend engineering, SEO mapping, and performance tuning. Highly complex software projects (SaaS platforms, customized CRMs) are broken out into agile 2-week sprints, typically peaking at MVP in 8 to 12 weeks, accompanied by thorough end-user testing and technical documentation.'
  },
  {
    id: 'faq-5',
    question: 'What is your engagement structure, and how do we begin collaboration?',
    answer: 'We initiate every partnership with a complimentary, detailed 30-minute advisory consultation. During this session, we diagnose your current business bottlenecks, technological needs, or experiential event targets. Following this, our strategists present a comprehensive proposal featuring defined deliverables, explicit schedules, and modular transparent pricing structure tiers. Contact our consulting group to schedule your strategy briefing today.'
  }
];

export const coreValuesData: CoreValue[] = [
  {
    title: 'Relentless Innovation',
    description: 'We don’t copy standard formats. We design custom solutions integrating future-proof tech stack and dynamic physical activations.',
    iconName: 'Sparkles'
  },
  {
    title: 'Absolute Professionalism',
    description: 'From micro-second website load-times to the polished attire of our promoter staff, supreme quality governs every single interaction.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Measurable Business Growth',
    description: 'We align every technology build and marketing funnel with revenue-focused KPIs. If it doesn’t drive solid growth, we don’t build it.',
    iconName: 'TrendingUp'
  },
  {
    title: 'Rock-Solid Reliability',
    description: 'When we set a system deadline or load cue, we meet it. We provide reliable cloud up-times and fully backed corporate staffing guarantees.',
    iconName: 'Clock'
  },
  {
    title: 'Security-First Architecture',
    description: 'Every input field is heavily validated and sanitized. We safeguard your client data, preventing cross-site scripting (XSS) and server leaks.',
    iconName: 'Lock'
  },
  {
    title: 'Client-Centric Integrity',
    description: 'We operate with absolute transparency. No hidden support retainers, no inflated media costs. Just genuine, long-term collaboration.',
    iconName: 'Handshake'
  }
];

export const roadmapData: RoadmapStage[] = [
  {
    year: 'Phase 1: Diagnostic & Blueprinting',
    title: 'Strategic Consultation & Discovery',
    description: 'We conduct rigorous technical audits, audit market competitors, map out user personas, and output custom strategy blue-prints tailored to your brand.'
  },
  {
    year: 'Phase 2: Visual & Structural Design',
    title: 'Figma Prototyping & Layout Drafting',
    description: 'Our award-winning design team drafts detailed, high-fidelity visual UI panels in Figma, defining custom palettes, margins, and user paths.'
  },
  {
    year: 'Phase 3: Clean Codification & Engineering',
    title: 'Modular Development & Optimization',
    description: 'We translate the approved design mockups into semantic, responsive, and componentized TSX/CSS structures with flawless cross-device layout ratios.'
  },
  {
    year: 'Phase 4: Physical Production & Staffing',
    title: 'Fabrication & Elite Team Training',
    description: 'For events & activations, our expert production crews fabricate custom physical booths while event managers train and outfit the promoter teams.'
  },
  {
    year: 'Phase 5: Automated Testing & Security Auditing',
    title: 'Comprehensive Quality Assurance',
    description: 'We execute thorough cross-browser rendering tests, stress-test databases, audit input sanitization layers, and achieve 95+ performance scores.'
  },
  {
    year: 'Phase 6: Deployment & Operational Launch',
    title: 'Go-Live Execution & Public Rollout',
    description: 'Web assets are safely rolled onto premium Cloud Run edge delivery systems. Simultaneously, physical event personnel occupy their assigned zones.'
  },
  {
    year: 'Phase 7: Continuous Maintenance & Optimization',
    title: 'Strategic Audits & Feature Expansion',
    description: 'We supply dedicated ongoing SLA code maintenance, continuous technical SEO optimizations, lead generation reports, and regular software feature additions.'
  }
];

export const careersData: CareerOpportunity[] = [
  {
    id: 'car-1',
    title: 'Senior Frontend Engineer (React / TypeScript)',
    department: 'Technology',
    type: 'Full-time',
    location: 'Hybrid / Whitefield, Bengaluru',
    experience: '4 - 7 Years',
    description: 'We are seeking a senior layout architect who is obsessed with semantic and ultra-fluid frontends. You will lead the engineering of our clients’ flagship SaaS products and digital platforms.',
    requirements: [
      'Expert knowledge of modern React 18/19, TypeScript, and state machines',
      'Advanced experience with custom animation layers (Framer Motion, GSAP, WebGL)',
      'Obsessive eye for microscopic detail, pixel-perfect layouts, offsets, and type systems',
      'Proven track record optimizing Core Web Vitals to achieve near-100 performance scores'
    ],
    benefits: [
      'Industry-leading compensation packages + performance bonuses',
      'High-end workstation allowances (MacBook Pro + ultra-wide display)',
      'Comprehensive health insurance for you and your dependents',
      'Annual technical learning & global conference travel cash allotments'
    ]
  },
  {
    id: 'car-2',
    title: 'Digital Marketing Strategist & Lead Architect',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Hybrid / Whitefield, Bengaluru',
    experience: '3 - 5 Years',
    description: 'Lead premium acquisition campaigns, manage performance accounts, map out keyword frameworks, and analyze digital conversion funnels.',
    requirements: [
      'Deep expertise running complex conversion campaigns across Google Ads & Meta Ads Manager',
      'Strong grasp of technical SEO audits, semantic search indexing, and rich snippet schemas',
      'Willingness to draft high-converting copy and guide visual asset conceptualization'
    ],
    benefits: [
      'Competitive base salary + monthly ROI performance incentives',
      'Work alongside high-caliber software creators and enterprise storytellers',
      'Flexible remote policy with state-of-the-art office access',
      'Paid training certifications from top international digital academies'
    ]
  },
  {
    id: 'car-3',
    title: 'Corporate Event Curator & Coordinator',
    department: 'Events',
    type: 'Full-time',
    location: 'On-site / Bengaluru & Mumbai',
    experience: '2 - 4 Years',
    description: 'Own the operations of major corporate galas, technical summits, and exhibition spaces. Coordinate planning, vendors, layout fabrication, and brand promoters.',
    requirements: [
      'Excellent verbal and written corporate communication and staging coordination',
      'Deep understanding of corporate event lighting, AV mechanics, and physical setups',
      'Natural talent for organizing timetables, staffing divisions, and client handholding'
    ],
    benefits: [
      'Lucrative team quarterly project performance bonuses',
      'Generous travel allowances and high-end hotel stays',
      'Extensive networking opportunities with Fortune 500 decision-makers',
      'Accident & full-scale corporate medical security coverage'
    ]
  },
  {
    id: 'car-4',
    title: 'Full Stack Tech Intern',
    department: 'Technology',
    type: 'Internship',
    location: 'Remote / Bengaluru Office',
    experience: 'Fresh Graduates',
    description: 'Collaborate with senior developers to construct high-performance web components, build real-time widgets, and write unit test structures.',
    requirements: [
      'Uncompromising interest in standard JavaScript/TypeScript and React',
      'Familiarity with basic CSS grid layouts and Tailwind CSS',
      'Strong collaborative communication and eager appetite for feedback'
    ],
    benefits: [
      'Pre-placement full-time offer potential based on internship milestones',
      'Professional engineering training under top world-class mentors',
      'Generous monthly stipend representing elite startup compensation',
      'Certified corporate project exposure letters'
    ]
  }
];
