export type ProjectCategory = "client" | "software" | "ai" | "app" | "sample" | "graphics";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  category: ProjectCategory;
  features: string[];
  /** The site is down or closed, so it is left out of the live count. */
  offline?: boolean;
  /** Keep the URL here but do not show a link button. */
  hideLink?: boolean;
  /** Short badge on the card, e.g. "No longer live". */
  note?: string;
  /** Only add real numbers here. Shown on Selected Work cards. */
  result?: string;
  mobileImage?: string;
  /** Show the image inside a phone frame (for app and game screenshots). */
  phoneScreen?: boolean;
  enlargeImage?: string;
};

export const profile = {
  name: "Ayesha Jahangir",
  location: "Pakistan",
  availability: "Available for freelance projects and collaborative builds",
  email: "ayeshajahangir280@gmail.com",
  phone: "+92 314 4217577",
  whatsapp: "923144217577",
  github: "https://github.com/Ayesha-te",
  linkedin: "https://www.linkedin.com/in/ayesha-jahangir-b26744274/",
};

/** Your live address, used for social sharing tags. Change it if you add a custom domain. */
export const SITE_URL = "https://portfolio-nine-gray-zbsddstqyf.vercel.app";

/**
 * CONTACT FORM: paste your Formspree form ID between the quotes below
 * (the part after https://formspree.io/f/). While it is empty, the form
 * opens a pre-filled email instead.
 */
export const FORMSPREE_ID: string = "";

export const about = [
  "I'm Ayesha, a developer based in Pakistan. I build websites, online stores and business software.",
  "I've been building for the web for over 4 years, using React, WordPress, Node.js, Django and FastAPI, and I add AI features where they help.",
  "I also work with databases and cloud services, including Microsoft Azure and Cloudflare.",
  "I'm an app developer too, working with Flutter and React Native. I have gaming experience, and I've built games.",
];

export const services = [
  {
    title: "Websites and E-commerce",
    description:
      "Business websites and online stores, built with React or WordPress and WooCommerce. They work well on phones.",
  },
  {
    title: "Business Software and ERP",
    description:
      "Dashboards and internal systems for stock, sales, records and reporting, plus desktop apps.",
  },
  {
    title: "AI and LLM Integration",
    description: "Chatbots, document search and automation built with OpenAI and LangChain.",
  },
  {
    title: "Ads and Social Media",
    description: "Meta Ads, Google Ads, Google setup, social media content and graphic design.",
  },
];

/** Real numbers from screenshots you shared (Zekra Sweets). Edit freely. */
export const marketing = {
  title: "Social media marketing",
  intro:
    "I run Meta Ads and manage Instagram for small businesses. The aim is simple: more customers and more paid orders, not only more visitors.",
  stats: [
    { value: "12", label: "website purchases from two Meta Ads campaigns" },
    { value: "55", label: "orders in the shop" },
    { value: "49", label: "orders completed" },
    { value: "AED 2,822", label: "shop revenue, cancelled orders excluded" },
  ],
  shots: [
    {
      image: "mkt-ads",
      alt: "Meta Ads Manager table for Zekra Sweets showing website purchases, cost per purchase, amount spent, impressions and reach",
      caption:
        "Meta Ads Manager for Zekra Sweets. One campaign got 5 website purchases at AED 116.47 each, the other 7 at AED 44.31 each.",
    },
    {
      image: "mkt-orders",
      alt: "Zekra Sweets admin dashboard showing 55 total orders, 0 open, 49 completed and AED 2,822.20 revenue",
      caption: "The Zekra Sweets shop admin: 55 orders, 49 completed, AED 2,822.20 in revenue.",
    },
    {
      image: "mkt-instagram",
      alt: "Instagram profile of Zekra Sweets with 54 posts and 95 followers",
      caption: "The Zekra Sweets Instagram page, which sends customers to the website.",
    },
  ],
  note: "Numbers come from Meta Ads Manager and the shop's admin for Zekra Sweets. The order and revenue totals cover the whole shop, not only orders from ads.",
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "Tailwind CSS",
      "Responsive Design",
      "WordPress",
      "WooCommerce",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "FastAPI",
      "PHP",
      "REST APIs",
      "C#",
      ".NET",
      "Windows Forms",
    ],
  },
  {
    title: "AI / LLM",
    skills: ["OpenAI API", "LangChain", "Prompt Engineering", "ML Integration"],
  },
  {
    title: "Cloud",
    skills: [
      "Microsoft Azure",
      "Cloudflare",
      "Firebase",
      "Vercel",
      "Streamlit Cloud",
      "GitHub Pages",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Vector Databases"],
  },
  {
    title: "Tools and Marketing",
    skills: [
      "Git and GitHub",
      "Visual Studio",
      "Site Management",
      "Meta Ads",
      "Social Campaigns",
      "Content and Hashtags",
      "Adobe",
    ],
  },
  {
    title: "Apps and Games",
    skills: [
      "Flutter",
      "React Native",
      "Expo",
      "App Development",
      "Game Development",
      "Gaming Experience",
    ],
  },
];

export const processSteps = [
  {
    title: "Discuss",
    description: "We talk about your business, what you need, your budget and your timeline.",
  },
  {
    title: "Build",
    description: "I design and build it, and share progress so you can give feedback.",
  },
  {
    title: "Launch",
    description: "I put it online, check it on phones and computers, and hand it over.",
  },
  { title: "Support", description: "I help with fixes, updates and questions after launch." },
];

/**
 * The section stays hidden while this list is empty. To show it, add real client quotes:
 * { quote: "...", name: "...", role: "..." }
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const contactMethods = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: "tel:+923144217577",
  },
  {
    label: "WhatsApp",
    value: "+92 314 4217577",
    href: `https://wa.me/${profile.whatsapp}?text=Hi%20Ayesha!%20I%20found%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.`,
  },
  {
    label: "LinkedIn",
    value: "ayesha-jahangir-b26744274",
    href: profile.linkedin,
  },
  {
    label: "GitHub",
    value: "Ayesha-te",
    href: profile.github,
  },
] as const;

export const projects: Project[] = [
  {
    id: 44,
    title: "Madina Electric Autos",
    description:
      "An electric scooter dealer needed a site it can update itself, so I built one with an admin backend where everything is editable. I also run its Meta Ads and Google Ads.",
    image: "madina",
    technologies: ["Website", "Admin Backend", "Meta Ads", "Google Ads"],
    liveUrl: "https://madinaelectricautos.com",
    category: "client",
    mobileImage: "madina-mobile",
    features: [],
  },
  {
    id: 45,
    title: "Zekra Sweets",
    description:
      "Bakery website for eggless cookies and khaari puffs, with delivery in Dubai, Sharjah and Ajman. I also run its Meta Ads.",
    image: "zekra",
    technologies: ["Bakery Website", "Meta Ads"],
    liveUrl: "https://zekrasweets.com",
    category: "client",
    mobileImage: "zekra-mobile",
    features: [],
  },
  {
    id: 43,
    title: "BakeryFlow ERP",
    description:
      "Bakery teams need purchasing, stock, production and sales in one place, so I built a single system for all of it.",
    image: "bakeryflow",
    technologies: ["ERP", "Dashboard", "Business Management"],
    liveUrl: "",
    category: "software",
    features: [
      "Business operations dashboard",
      "Internal workflow management",
      "Records and reporting tools",
      "Centralized data management",
    ],
  },
  {
    id: 41,
    title: "Crease.Live",
    description:
      "Matches need scoring and displays kept in step, so I built umpire, LED audience, broadcast overlay and result screens.",
    image: "crease",
    technologies: ["Cricket Software", "Live Scoring", "Broadcast Screen"],
    liveUrl: "https://creaselive.stride-events.net/",
    category: "software",
    hideLink: true,
    enlargeImage: "crease-full",
    features: [
      "Umpire screen for match control",
      "Audience display experience",
      "Broadcast-ready scoring screen",
      "Live cricket event workflow",
    ],
  },
  {
    id: 3,
    title: "Genius Estimate",
    description:
      "A construction estimating business needed to explain its services and collect enquiries, so I built its website.",
    image: "genius",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.geniusestimate.com/",
    category: "client",
    features: [
      "Service overview",
      "Contact and inquiry flow",
      "Responsive design",
      "Clean navigation",
    ],
  },
  {
    id: 39,
    title: "The Shard Interiors",
    description:
      "Interiors buyers want to picture a style first, so I built a showroom-style site with collections and consultation requests.",
    image: "shard",
    technologies: ["Luxury Interiors UI", "Editorial Storytelling", "Responsive Design"],
    liveUrl: "https://the-shard-interiors.vercel.app/",
    category: "sample",
    features: [
      "Lifestyle-based browsing experience",
      "Editorial collections and materials sections",
      "Warm luxury showroom presentation",
      "Consultation request journey",
    ],
  },
  {
    id: 37,
    title: "Reve Living",
    description:
      "Online store for handcrafted beds and mattresses, with cookie consent and tracking set up.",
    image: "reve",
    technologies: ["React", "Vite", "Cookiebot"],
    liveUrl: "https://www.reveliving.co.uk/",
    offline: true,
    category: "client",
    note: "No longer live",
    features: [
      "Large e-commerce storefront",
      "Luxury beds and mattresses catalog",
      "Cookie consent and privacy flow",
      "Analytics-ready shopping experience",
    ],
  },
  {
    id: 38,
    title: "Texvera",
    description:
      "Company website that introduces global brands to textile manufacturers in Pakistan.",
    image: "texvera",
    technologies: ["Business Website", "Responsive Design", "Textile Sourcing"],
    liveUrl: "https://www.texvera.com/",
    category: "client",
    features: [
      "Textile sourcing brand presence",
      "Product categories for linen, apparel, and denim",
      "Trust-focused company messaging",
      "Contact and inquiry journey",
    ],
  },
  {
    id: 1,
    title: "GOTBAE Agency Website",
    description: "Website for the GOTBAE agency, showing its services and how to get in touch.",
    image: "gotbae",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.gotbae.com/",
    category: "client",
    features: [
      "Modern responsive layout",
      "Services showcase",
      "Contact and lead capture",
      "Fast-loading pages",
    ],
  },
  {
    id: 2,
    title: "MOT Services Website",
    description: "Website for Access Auto Services, with MOT and garage service information.",
    image: "mot",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.access-auto-services.co.uk/",
    category: "client",
    features: [
      "Booking and services information",
      "Mobile-friendly UI",
      "Clear CTAs",
      "SEO-friendly content",
    ],
  },
  {
    id: 4,
    title: "Nexokart",
    description: "Networking and online shopping website for Nexokart.",
    image: "nexokart",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.nexokart.shop/",
    offline: true,
    category: "client",
    features: [
      "Product catalog",
      "Shopping cart functionality",
      "Responsive design",
      "User-friendly interface",
    ],
  },
  {
    id: 5,
    title: "Palm Homes Gujrat",
    description:
      "Real estate website for Palm Homes Gujrat, with property listings and contact forms.",
    image: "palms",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.kunjwalcity.pk/",
    category: "client",
    features: ["Property listings", "Modern layout", "Contact forms", "Mobile responsive"],
  },
  {
    id: 24,
    title: "EVERKIND Home Support Ltd",
    description:
      "Website for EVERKIND Home Support Ltd, explaining its home care and support services.",
    image: "everkind",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.everkindhc.co.uk/",
    category: "client",
    features: [
      "Modern responsive layout",
      "Care services showcase",
      "Professional branding",
      "Contact and support information",
    ],
  },
  {
    id: 34,
    title: "House of Serene",
    description: "WooCommerce store selling home decor and furniture.",
    image: "house",
    technologies: ["WordPress", "WooCommerce", "PHP"],
    liveUrl: "https://house-of-serene.raisaaz.com/",
    offline: true,
    category: "client",
    features: [
      "E-commerce functionality",
      "WordPress powered",
      "Product management",
      "Secure checkout",
    ],
  },
  {
    id: 46,
    title: "SKN Hair Care",
    description: "Online store for human hair toppers, closures, hairline halos and wigs.",
    image: "skn",
    technologies: ["E-commerce"],
    liveUrl: "",
    category: "client",
    features: [],
  },
  {
    id: 47,
    title: "Dynamics Furniture",
    description: "Online store for office furniture, including desks and ergonomic chairs.",
    image: "dynamics",
    technologies: ["E-commerce"],
    liveUrl: "",
    category: "client",
    features: [],
  },
  {
    id: 42,
    title: "Cricket Auction Project",
    description: "Software for running a cricket player auction, with bidding and team budgets.",
    image: "auction",
    technologies: ["Cricket Auction", "Team Bidding", "Dashboard"],
    liveUrl: "",
    category: "software",
    features: [
      "Player auction management",
      "Team budget tracking",
      "Live bidding workflow",
      "Cricket team selection process",
    ],
  },
  {
    id: 35,
    title: "Nexo MLM Website",
    description:
      "Member dashboard for Nexokart's multi-level marketing network, with users and earnings.",
    image: "nexo-mlm",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.nexocart.online/dashboard",
    category: "software",
    features: ["MLM dashboard", "User management", "Earnings tracking", "Network visualization"],
  },
  {
    id: 32,
    title: "Ultamine Pro Hub",
    description: "Web app for tracking and managing investments.",
    image: "ultamine",
    technologies: ["React", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://ultamine-pro-hub.vercel.app/",
    category: "software",
    features: ["Investment tracking", "User dashboard", "Secure transactions", "Responsive design"],
  },
  {
    id: 48,
    title: "Smart Canteen App",
    description:
      "Mobile app for a canteen. Customers sign in with their phone number and password.",
    image: "app-canteen",
    enlargeImage: "app-canteen",
    phoneScreen: true,
    technologies: ["Mobile App"],
    liveUrl: "",
    category: "app",
    features: [],
  },
  {
    id: 49,
    title: "Patient Health Care App",
    description:
      "Carestead keeps a patient's health details in one place: medical history, allergies, medications and documents. It also has dose tracking, a symptom checker, an emergency card and a QR health passport.",
    image: "app-care",
    enlargeImage: "app-care",
    phoneScreen: true,
    technologies: ["Mobile App", "Health"],
    liveUrl: "",
    category: "app",
    features: [],
  },
  {
    id: 50,
    title: "Shoo Game",
    description: "Puzzle game with cute animals on a grid. It has levels, lives and hints.",
    image: "game-shoo",
    enlargeImage: "game-shoo",
    phoneScreen: true,
    technologies: ["Mobile Game", "Android"],
    liveUrl: "",
    category: "app",
    features: [],
  },
  {
    id: 51,
    title: "Boltz Game",
    description:
      "Colour-sorting puzzle game. You move the nuts between bolts until each bolt holds one colour. It has levels, coins, hints, undo and restart.",
    image: "game-boltz",
    enlargeImage: "game-boltz",
    phoneScreen: true,
    technologies: ["Mobile Game", "Android"],
    liveUrl: "",
    category: "app",
    features: [],
  },
  {
    id: 52,
    title: "FASS Tailoring App",
    description:
      "App for finding a tailor. Customers browse tailors, fabrics and designs, order custom kandura or alterations, and follow their orders.",
    image: "app-fass",
    enlargeImage: "app-fass",
    phoneScreen: true,
    technologies: ["Mobile App", "React Native", "Expo"],
    liveUrl: "",
    category: "app",
    features: [],
  },
  {
    id: 12,
    title: "AI Resume Screener",
    description: "Reads resumes and ranks candidates using OpenAI.",
    image: "resume",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://ai-resume-screener-4guwkuwhezukxr3kfmfzhg.streamlit.app/",
    category: "ai",
    features: [
      "Resume parsing and ranking",
      "Keyword and skills matching",
      "Export shortlisted candidates",
    ],
  },
  {
    id: 13,
    title: "AI Code Review Bot",
    description: "Reviews your code, suggests improvements and gives it a score.",
    image: "code",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://ai-code-review-bot-y2sxssxq5epese7wa4hdz2.streamlit.app/",
    category: "ai",
    features: ["Automatic code suggestions", "Style and security checks", "Quality scoring"],
  },
  {
    id: 14,
    title: "AI Customer Support Chatbot",
    description: "Chatbot that answers common customer questions.",
    image: "chatbot",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://ai-customer-support-chatbot-zz6ph7hcgshjjhsnjwt3xn.streamlit.app/",
    category: "ai",
    features: ["FAQ automation", "Context-aware responses", "Custom knowledge base"],
  },
  {
    id: 15,
    title: "AI Trading Assistant",
    description: "Shows stock prices and gives AI-written trading insights.",
    image: "trading",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://legaldocanalyzer-jdxrepts3b62mc8wmi7zg4.streamlit.app/",
    category: "ai",
    features: ["Market insights", "Signal explanations", "Risk notes"],
  },
  {
    id: 16,
    title: "AI PDF Search Assistant",
    description: "Ask questions about your PDFs and get answers from the documents.",
    image: "pdf",
    technologies: ["Python", "Streamlit", "LangChain", "OpenAI"],
    liveUrl: "https://ai-powered-pdf-search-assistant-mijmxyekxjk3vy2gc34duh.streamlit.app/",
    category: "ai",
    features: ["Multi-PDF ingestion", "Semantic search and Q&A", "Citations from sources"],
  },
  {
    id: 17,
    title: "AI Research Assistant",
    description: "Searches Google and summarises the findings for research questions.",
    image: "research",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://ai-research-assistant-bxpghc3vjtnc7dchtn2sza.streamlit.app/",
    category: "ai",
    features: ["Web search integration", "Source summarization", "Answer synthesis"],
  },
  {
    id: 18,
    title: "AI Legal Document Analyzer",
    description: "Answers questions based on the legal documents you provide.",
    image: "legal",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://legaldocanalyzer-2eqimkptod8qbmppb3hbho.streamlit.app/",
    category: "ai",
    features: ["Document ingestion", "Clause-level Q&A", "Cited answers"],
  },
  {
    id: 19,
    title: "AI LangChain AutoGPT",
    description: "Writes YouTube video titles and scripts from your topic.",
    image: "autogpt",
    technologies: ["Python", "Streamlit", "LangChain", "OpenAI"],
    liveUrl: "https://langchainautogpt-3ogwsonmuencvwexagdr7x.streamlit.app/",
    category: "ai",
    features: ["Task decomposition", "Content generation", "Editable outputs"],
  },
  {
    id: 20,
    title: "Multi-Agent AI Assistant",
    description: "Several AI agents work together on questions that take more than one step.",
    image: "agents",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://aiq-asystem-bugtb9xdbb6znvz26v2ufq.streamlit.app/",
    category: "ai",
    features: ["Specialized agents", "Tool use and planning", "Multi-step reasoning"],
  },
  {
    id: 21,
    title: "Prompt Engineering Playground",
    description: "Try out and compare AI prompts and see the results right away.",
    image: "prompt",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://promptplayground-kycfjb4ta7zagdtnfn7nyd.streamlit.app/",
    category: "ai",
    features: ["Prompt templates", "Real-time evaluation", "History and comparisons"],
  },
  {
    id: 22,
    title: "Company Future Predictor",
    description: "Uses AI to analyse company trends and support business decisions.",
    image: "predictor",
    technologies: ["Python", "Streamlit", "OpenAI"],
    liveUrl: "https://dyanyrpkmewmpxucjujcov.streamlit.app/",
    category: "ai",
    features: ["Future trend analysis", "Business insights", "Data-driven predictions"],
  },
  {
    id: 40,
    title: "The Building Supplies",
    description: "Concept marketplace for finding building materials and suppliers.",
    image: "building",
    technologies: ["Marketplace UI", "Catalog Design", "Material Discovery"],
    liveUrl: "https://thebuildingsupplies-8l2h.vercel.app/",
    category: "sample",
    features: [
      "Material library and category discovery",
      "Project-type procurement journeys",
      "Brand and supplier directory showcase",
      "Editorial inspiration browsing",
    ],
  },
  {
    id: 6,
    title: "Food Ordering Website",
    description: "Food ordering site where visitors browse a menu and add items to a cart.",
    image: "food",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/food/",
    category: "sample",
    features: ["Menu browsing", "Add to cart UX", "Responsive design"],
  },
  {
    id: 7,
    title: "E-Shop Storefront",
    description: "Amazon-style online store with categories, product cards, a cart and user login.",
    image: "store",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/store/",
    category: "sample",
    features: ["Product listing", "Categories and filters", "Cart interactions"],
  },
  {
    id: 8,
    title: "Airline Company UI",
    description: "Dashboard design for an airline company.",
    image: "airline",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/airline/",
    category: "sample",
    features: ["Dashboard layout", "Reusable components", "Responsive design"],
  },
  {
    id: 9,
    title: "University Website",
    description: "Multi-page university website with academic and campus information.",
    image: "uni",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/University/",
    category: "sample",
    features: ["Multi-page navigation", "Content sections", "Mobile responsiveness"],
  },
  {
    id: 10,
    title: "TODO App",
    description: "To-do list for students to add, edit and delete tasks.",
    image: "todo",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/todo/",
    category: "sample",
    features: ["Add, edit, and delete tasks", "Local storage", "Responsive UI"],
  },
  {
    id: 11,
    title: "Brands Website",
    description: "Brand listing website with browsing by category.",
    image: "brands",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://ayesha-te.github.io/webpage/",
    category: "sample",
    features: ["Brand categories", "Cards grid", "Responsive layout"],
  },
  {
    id: 29,
    title: "Rocket Style Forge",
    description: "Camera showcase website with product details and specifications.",
    image: "rocket",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://rocket-style-forge.vercel.app/",
    category: "sample",
    features: ["Product gallery", "Responsive product pages", "Search and filters"],
  },
  {
    id: 30,
    title: "Real Estate (Virid)",
    description: "Sample real estate site with listings and property details.",
    image: "virid",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://real-estate-nine-virid-74.vercel.app/",
    category: "sample",
    features: ["Property listings", "Contact and lead capture", "Responsive layouts"],
  },
  {
    id: 31,
    title: "RES Dusky",
    description: "Sample real estate site with a modern design and listing pages.",
    image: "dusky",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://res-dusky.vercel.app/",
    category: "sample",
    features: ["Listings grid", "Property detail pages", "Mobile-first design"],
  },
  {
    id: 23,
    title: "Room Graphic Design",
    description: "Promotional room design concept.",
    image: "g-room",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Branding", "Poster and flyer layout", "High-res export"],
  },
  {
    id: 36,
    title: "KFC Marketing Banner",
    description: "Fast-food promotional graphic for KFC.",
    image: "g-kfc",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Food photography composition", "Bold CTAs", "Print-ready design"],
  },
  {
    id: 25,
    title: "Marketing 2Design",
    description: "Retail market promotional visual.",
    image: "g-market2",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Product highlights", "Price tags and badges", "Responsive social sizes"],
  },
  {
    id: 26,
    title: "Market Design",
    description: "Alternate retail market creative variation.",
    image: "g-market",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Variant layout", "Color theme exploration", "High clarity typography"],
  },
  {
    id: 27,
    title: "Furniture Catalog",
    description: "Elegant furniture catalog spread.",
    image: "g-furniture",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Lifestyle mockups", "Clean typography", "Print-ready assets"],
  },
  {
    id: 28,
    title: "Stationary Set",
    description: "Stationary set design concept.",
    image: "g-stationary",
    technologies: ["Photoshop", "Illustrator"],
    liveUrl: "",
    category: "graphics",
    features: ["Letterhead and cards", "Brand consistency", "High-res export"],
  },
];

export const featuredProjectIds: number[] = [44, 45, 43, 41, 3, 39];

export const featuredProjects = featuredProjectIds.map((id) =>
  projects.find((project) => project.id === id)!,
);

export const otherProjects = projects.filter(
  (project) => project.category !== "graphics" && !featuredProjectIds.includes(project.id),
);

export const graphics = projects.filter((project) => project.category === "graphics");

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "client", label: "Client Websites" },
  { id: "software", label: "Business Software" },
  { id: "ai", label: "AI Projects" },
  { id: "app", label: "Apps and Games" },
  { id: "sample", label: "Sample Builds" },
] as const;

/** Projects with a public link that is currently working. */
export const liveProjectCount = projects.filter(
  (project) => project.liveUrl && !project.hideLink && !project.offline,
).length;
