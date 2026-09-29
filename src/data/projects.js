export const projects = [
  {
    "id": "mnp",
    "name": "M&P",
    "category": "Web platforms",
    "type": "Logistics · Website & CMS",
    "tagline": "Connecting a nationwide operation.",
    "description": "A courier website and management platform covering services, shipment tracking, locations and customer enquiries.",
    "stack": [
      "Laravel 11",
      "PHP",
      "Express",
      "EJS",
      "MySQL"
    ],
    "scope": [
      "Public service pages and tracking interfaces",
      "Branch, region and location management",
      "Content, customer enquiries and sales lead workflows"
    ],
    "detail": "The work spans the Laravel CMS, a refreshed Express/EJS website and related CRM modules. Public service pages connect to the operational tools used to maintain content, manage enquiries and support the courier network.",
    "image": "/projects/mnp.jpg",
    "imageAlt": "M&P Express courier brand artwork",
    "featured": true
  },
  {
    "id": "reflekt",
    "name": "REFLEKT",
    "category": "Commerce",
    "type": "Commerce · Shopify storefront",
    "tagline": "A considered shopping experience.",
    "description": "A custom Shopify product experience with visual storytelling, a product gallery and configurable content sections.",
    "stack": [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS"
    ],
    "scope": [
      "Custom Liquid product section",
      "Product gallery and bundle selection",
      "Theme editor settings and responsive layouts"
    ],
    "detail": "A focused product page that brings photography, product education and purchasing into one flow. Configurable Shopify blocks allow the storefront content to be maintained through the theme editor.",
    "image": "/projects/reflekt.jpg",
    "imageAlt": "REFLEKT nasal strip product photography",
    "featured": true
  },
  {
    "id": "nexus",
    "name": "StrateAxis ERP",
    "category": "Products",
    "type": "Product · Business operations",
    "tagline": "The business, in view.",
    "description": "A modular ERP frontend spanning finance, inventory, manufacturing, CRM and people operations.",
    "stack": [
      "React",
      "TypeScript",
      "Zustand",
      "Recharts"
    ],
    "scope": [
      "Department-specific dashboards",
      "Shared navigation and interface components",
      "Charts, tables and client-side state"
    ],
    "detail": "Developed in the Nexus ERP codebase, with StrateAxis branding represented in the supplied product screenshot. The frontend organizes business departments into a consistent workspace; the screenshots illustrate the product interface rather than measured business results.",
    "image": "/projects/strateaxis.png",
    "imageKind": "screenshot",
    "imageAlt": "StrateAxis ERP executive overview interface",
    "gallery": [
      {
        "src": "/projects/nexus.png",
        "caption": "Nexus ERP — earlier product identity and executive dashboard."
      }
    ],
    "featured": true,
    "alias": "Nexus ERP"
  },
  {
    "id": "myshare",
    "name": "MyShare",
    "category": "Backend systems",
    "type": "Social impact · APIs & administration",
    "tagline": "Infrastructure for giving.",
    "description": "A fundraising platform backend with donation transactions, messaging and administration workflows.",
    "stack": [
      "Node.js",
      "Express",
      "MySQL",
      "Socket.io"
    ],
    "scope": [
      "Authentication and fundraising APIs",
      "Transaction and reporting endpoints",
      "Real-time messaging and administration"
    ],
    "detail": "An Express API supporting fundraising, users, transactions and chat. The codebase includes payment integrations and a separate administration application.",
    "featured": false
  },
  {
    "id": "velocity",
    "name": "Velocity CRM",
    "category": "Products",
    "type": "Product · Sales workspace",
    "tagline": "A clearer sales pipeline.",
    "description": "A sales workspace for leads, deals, contacts, communication and team performance.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Recharts"
    ],
    "scope": [
      "Lead and deal management interfaces",
      "Contacts, communication and team views",
      "Sales dashboard and analytics"
    ],
    "detail": "A Next.js application with a shared dashboard shell and dedicated screens for the sales workflow. The supplied screenshot shows the product dashboard with illustrative data.",
    "image": "/projects/velocity.png",
    "imageKind": "screenshot",
    "imageAlt": "Velocity CRM performance overview screenshot",
    "featured": true
  },
  {
    "id": "sentinel",
    "name": "Sentinel AI",
    "category": "Products",
    "type": "Product prototype · Knowledge workspace",
    "tagline": "From documents to decisions.",
    "description": "An enterprise knowledge-workspace prototype with document ingestion, comparison and writing interfaces.",
    "stack": [
      "React",
      "Vite",
      "PDF.js",
      "Mammoth",
      "Papa Parse"
    ],
    "scope": [
      "PDF, DOCX and CSV parsing",
      "Vault, Radar and Scribe interface modules",
      "Document comparison and citation views"
    ],
    "detail": "The local implementation includes file parsing and a React interface organized into knowledge, analysis and writing modules. Presented as a product prototype; production AI and security claims are not implied.",
    "tone": "sage",
    "mark": "S / AI"
  },
  {
    "id": "vibestrut",
    "name": "VibeStrut",
    "category": "Products",
    "type": "Product concept · AI architecture",
    "tagline": "Give an idea a structure.",
    "description": "A product blueprint for turning natural-language software ideas into structured technical specifications.",
    "stack": [
      "Gemini SDK",
      "Prisma",
      "React Flow",
      "Mermaid"
    ],
    "scope": [
      "Planned intent intake and clarifying questions",
      "Database and permissions modelling",
      "Architecture diagrams and prompt-package exports"
    ],
    "detail": "The available project contains requirements, a development plan and dependency configuration. This entry presents the product concept and intended workflow, not a completed application.",
    "tone": "lavender",
    "mark": "v / s",
    "stage": "Product concept"
  },
  {
    "id": "qg-pos",
    "name": "Qadri Group POS",
    "category": "Web platforms",
    "type": "Business software · Sales & operations",
    "tagline": "Orders through to operations.",
    "description": "A Laravel sales and operations platform with orders, receipts, invoices and Oracle-connected workflows.",
    "stack": [
      "Laravel",
      "PHP",
      "Filament",
      "Oracle",
      "MySQL"
    ],
    "scope": [
      "Orders, customers and product management",
      "Invoices, receipts and price lists",
      "Oracle integration and reporting workflows"
    ],
    "detail": "The QG-POS, pos-live and pos-test folders represent versions of the same business platform. They are presented together here, with a supplied dashboard screenshot showing the operational interface.",
    "image": "/projects/qg-pos.png",
    "imageKind": "screenshot",
    "imageAlt": "Qadri Group POS dashboard with orders and product summaries",
    "featured": true
  },
  {
    "id": "bepro",
    "name": "BePro",
    "category": "Backend systems",
    "type": "Services · Booking APIs",
    "tagline": "Connecting people and services.",
    "description": "A Node.js backend for service booking, supporting customer workflows and real-time communication.",
    "stack": [
      "Node.js",
      "Express",
      "MySQL",
      "Socket.io"
    ],
    "scope": [
      "Service and booking API workflows",
      "Authentication and validation middleware",
      "Real-time communication and payment integration services"
    ],
    "detail": "The backend is structured around controllers, services and models, with API collections and socket testing utilities. It provides the service layer for booking experiences.",
    "tone": "blue",
    "mark": "bepro."
  },
  {
    "id": "abm",
    "name": "ABM Compliance",
    "category": "Web platforms",
    "type": "Business software · Compliance",
    "tagline": "A workspace for compliance.",
    "description": "A compliance application combining a React interface with an Express and MySQL backend.",
    "stack": [
      "React",
      "Vite",
      "Express",
      "MySQL"
    ],
    "scope": [
      "Compliance and task workflow interfaces",
      "Backend API and database migrations",
      "Reporting requirements and supporting documentation"
    ],
    "detail": "The repository brings compliance workflows, report requirements and application implementation together. A React frontend connects with a Node.js service layer and SQL-backed data model.",
    "tone": "sage",
    "mark": "abm /"
  },
  {
    "id": "gsc",
    "name": "Staff Evaluation Portal",
    "category": "Web platforms",
    "type": "Internal tools · Staff evaluation",
    "tagline": "A consistent review process.",
    "description": "A staff evaluation portal with structured forms and an evaluation dashboard.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "MySQL",
      "React Hook Form"
    ],
    "scope": [
      "Project-based staff evaluation forms",
      "Supplementary project evaluation",
      "Evaluation dashboard and validation"
    ],
    "detail": "The GSC Forms application turns evaluation criteria into structured input workflows. Separate form routes and a dashboard support submission and review.",
    "tone": "sand",
    "mark": "gsc."
  },
  {
    "id": "stratenext",
    "name": "StrateNext",
    "category": "Websites",
    "type": "Brand website · Software products",
    "tagline": "A home for the product suite.",
    "description": "A software company website presenting its products, services and integration approach.",
    "stack": [
      "React",
      "Vite",
      "Framer Motion",
      "React Router"
    ],
    "scope": [
      "Company and service presentation",
      "Product pages for ERP, CRM and AI tools",
      "Animated and responsive page layouts"
    ],
    "detail": "The site introduces the StrateNext product ecosystem and provides dedicated product narratives. Reusable React components and route-based pages organize the content.",
    "tone": "blue",
    "mark": "StrateNext"
  },
  {
    "id": "tadigitalhub",
    "name": "TA Digital Hub",
    "category": "Websites",
    "type": "Agency website · Digital services",
    "tagline": "A digital-services storefront.",
    "description": "A React website for a digital services business, with service, company and editorial content.",
    "stack": [
      "React",
      "Vite",
      "Framer Motion",
      "React Router"
    ],
    "scope": [
      "Service presentation and navigation",
      "Company and supporting content pages",
      "Responsive layouts and page metadata"
    ],
    "detail": "The project uses React routing and reusable sections to present the agency’s services. Local visual assets support its company, content and service pages.",
    "tone": "lavender",
    "mark": "TA /"
  },
  {
    "id": "bigwater",
    "name": "BigWater",
    "category": "Websites",
    "type": "Brand website · Clean technology",
    "tagline": "Explaining a new proposition.",
    "description": "A landing page presenting clean-air devices and a clean-to-earn network concept.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "scope": [
      "Device and product explanations",
      "Network and token information sections",
      "Responsive layouts and alternate visual theme"
    ],
    "detail": "The page combines a product narrative, device comparisons and network information. Its marketing content describes the brand’s proposition; no financial performance is represented by this portfolio entry.",
    "tone": "blue",
    "mark": "bigwater"
  },
  {
    "id": "thriveharbour",
    "name": "Thrive Harbour",
    "category": "Websites",
    "type": "Coaching · Headless website",
    "tagline": "Content with room to grow.",
    "description": "A coaching website pairing a Next.js frontend with WordPress content management.",
    "stack": [
      "Next.js",
      "React",
      "WordPress",
      "Tailwind CSS"
    ],
    "scope": [
      "Coaching and service content",
      "Headless WordPress integration",
      "Responsive pages and CMS-driven imagery"
    ],
    "detail": "A Next.js website built around a headless WordPress publishing workflow. Content and imagery can be managed in the CMS while the frontend handles presentation.",
    "tone": "sage",
    "mark": "thrive /"
  },
  {
    "id": "xpresslink",
    "name": "Xpresslink Logistics",
    "category": "Websites",
    "type": "Logistics · Brand website",
    "tagline": "A clearer route to enquiry.",
    "description": "Logistics website designs presenting freight, warehousing, fleet services and enquiry journeys.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "scope": [
      "Freight and warehousing service pages",
      "Fleet and telemetry presentation",
      "Contact and shipment-tracking interface sections"
    ],
    "detail": "The xpresslink and xpresslink-logistics folders contain complementary website designs for the same brand. The work focuses on service communication and customer-facing interfaces.",
    "tone": "sand",
    "mark": "XPRESSLINK"
  },
  {
    "id": "toffeeshoffee",
    "name": "Toffee Shoffee",
    "category": "Websites",
    "type": "Brand launch · Food & beverage",
    "tagline": "A playful first impression.",
    "description": "A brand launch and coming-soon experience built around product flavours and character-led imagery.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "scope": [
      "Coming-soon landing page",
      "Flavour and character imagery",
      "Responsive launch-page presentation"
    ],
    "detail": "The project includes a launch page and an expanded brand page. Bold type, product illustrations and flavour-led content establish the brand’s visual identity.",
    "tone": "rose",
    "mark": "toffee\nshoffee"
  },
  {
    "id": "webtrixpro",
    "name": "WebtrixPro",
    "category": "Websites",
    "type": "Agency website · Landing page",
    "tagline": "A focused introduction.",
    "description": "A services landing page with React and standalone HTML implementations.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "HTML",
      "CSS"
    ],
    "scope": [
      "Responsive service-page layouts",
      "React application implementation",
      "Standalone and GHL-oriented HTML versions"
    ],
    "detail": "Multiple delivery formats support the same landing-page work: a React application and standalone HTML versions, including a GHL-oriented variant.",
    "tone": "blue",
    "mark": "webtrixpro"
  },
  {
    "id": "jaaria",
    "name": "JAARIA",
    "category": "Commerce",
    "type": "Commerce · Sunnah products",
    "tagline": "Products with a purpose.",
    "description": "A product-focused website for a non-profit Sunnah-products venture.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "scope": [
      "Brand and mission presentation",
      "Product collection pages",
      "Responsive navigation and product layouts"
    ],
    "detail": "The site presents miswak, prayer essentials, ehram kits and attars alongside the venture’s mission. The implementation includes home, about and products pages.",
    "tone": "sand",
    "mark": "JAARIA"
  },
  {
    "id": "represent",
    "name": "Represent Storefront",
    "category": "Commerce",
    "type": "Commerce · Shopify theme",
    "tagline": "A fashion storefront study.",
    "description": "A Shopify theme project with a custom Represent-style homepage implementation.",
    "stack": [
      "Shopify",
      "Liquid",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "scope": [
      "Shopify templates and theme sections",
      "Custom homepage presentation",
      "Product and collection layout structure"
    ],
    "detail": "The project contains a full Shopify theme structure and a separate homepage implementation. Presented as storefront development work, without implying a commissioned relationship with the referenced fashion brand.",
    "tone": "stone",
    "mark": "REPRESENT",
    "stage": "Storefront study"
  },
  {
    "id": "qapi",
    "name": "QAPI",
    "category": "Web platforms",
    "type": "Corporate website · Enquiry management",
    "tagline": "Services and enquiries, connected.",
    "description": "A Laravel corporate website with service pages, contact submissions and newsletter management.",
    "stack": [
      "Laravel",
      "PHP",
      "Blade",
      "MySQL"
    ],
    "scope": [
      "Asset, consultancy and project-management service pages",
      "Contact-form collection",
      "Newsletter and administrative routes"
    ],
    "detail": "The application combines public service content with form-handling and administrative routes. Laravel controllers manage submitted enquiries and newsletter records.",
    "tone": "sage",
    "mark": "qapi /"
  },
  {
    "id": "mnp-chat",
    "name": "M&P Chat Interface",
    "category": "Web platforms",
    "type": "Customer support · Chat UI",
    "tagline": "A direct line to support.",
    "description": "A React and TypeScript messaging interface built for the M&P customer-support experience.",
    "stack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "scope": [
      "Message rendering components",
      "Composer and conversation interface",
      "Responsive chat controls"
    ],
    "detail": "A focused chat frontend with reusable message and input components. It is presented as interface work; an AI service or production support integration is not assumed.",
    "tone": "sand",
    "mark": "m&p / chat"
  },
  {
    "id": "spinner",
    "name": "Lucky Draw",
    "category": "Web platforms",
    "type": "Interactive application · Prize draw",
    "tagline": "A moment of anticipation.",
    "description": "A spinning-wheel application with an Express backend and SQLite persistence.",
    "stack": [
      "JavaScript",
      "Express",
      "SQLite",
      "CSS"
    ],
    "scope": [
      "Animated spinning-wheel experience",
      "Draw management interface",
      "Database-backed application state"
    ],
    "detail": "The project includes the draw interface, a management screen and database-backed server code, alongside an earlier local-storage implementation.",
    "tone": "rose",
    "mark": "spin / win"
  },
  {
    "id": "abundance",
    "name": "God of Abundance",
    "category": "Websites",
    "type": "Launch page · Waitlist",
    "tagline": "A first step before launch.",
    "description": "A PHP waitlist page with validated signup and database persistence.",
    "stack": [
      "PHP",
      "PDO",
      "SQL",
      "HTML",
      "CSS"
    ],
    "scope": [
      "Name, email and country capture",
      "Server-side input validation",
      "Database-backed waitlist submissions"
    ],
    "detail": "A compact launch workflow that validates incoming signup data, stores entries through prepared database statements and returns form feedback.",
    "tone": "sand",
    "mark": "ABUNDANCE"
  },
  {
    "id": "zeal",
    "name": "Zeal Health Partners",
    "category": "Documentation",
    "type": "Healthcare · Workflow documentation",
    "tagline": "Clarifying the workflow first.",
    "description": "A screen-by-screen functional workflow document for a billing portal.",
    "stack": [
      "Requirements analysis",
      "Workflow mapping",
      "Documentation"
    ],
    "scope": [
      "Patient search and registration workflows",
      "Insurance and ledger requirements",
      "Screen-level fields, actions and validation"
    ],
    "detail": "The supplied document screenshot outlines patient and claims modules for a billing portal. This entry represents requirements and workflow documentation, not ownership of third-party healthcare software.",
    "image": "/projects/zeal-workflow.png",
    "imageKind": "screenshot",
    "imageAlt": "Zeal Health Partners screenwise billing workflow document"
  }
]
