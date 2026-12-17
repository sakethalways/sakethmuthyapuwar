// ─────────────────────────────────────────────────────────────
//  All site copy lives here. Edit this file to update the site.
//  Leave a URL as "" to hide that link/button automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Saketh Muthyapuwar",
  short: "Saketh",
  url: "https://saketh.vercel.app", // ← change after you deploy
  title: "Saketh Muthyapuwar | Full-Stack & AI Developer, Hyderabad",
  description:
    "Saketh Muthyapuwar is a full-stack and AI developer and content creator from Hyderabad. I build products and lead people.",
  email: "muthyapuwarsaketh@gmail.com",
  whatsapp: "919550574212", // country code + number, no "+" or spaces: used by the contact form
  location: "Hyderabad, India",
  resumeUrl: "", // e.g. "/Saketh-Muthyapuwar-Resume.pdf" (put the file in /public)
  socials: {
    instagram: "https://www.instagram.com/siddu_here",
    youtube: "https://www.youtube.com/@sidduhere",
    linkedin: "", // ← add your LinkedIn URL
    github: "", // ← add your GitHub URL
  },
};

export const nav = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Beyond code", href: "#beyond" },
  { label: "Content", href: "#content" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  headline: ["I always wanted", "to be big.", "So I started", "building."],
  hello: "hi, I'm Saketh",
  sub: "Full-stack & AI developer and content creator from Hyderabad. I build websites, AI tools and products, and I lead the teams that ship them.",
  // the hero photo crossfades between these: then and now
  slides: [
    {
      src: "/images/portraits/formal-white-shirt.webp",
      alt: "Saketh today, in a white shirt, standing by a window",
      className: "object-[60%_62%] lg:object-[60%_72%]",
    },
    {
      src: "/images/childhood/school-uniform.webp",
      alt: "Saketh in school, in his uniform with his school bag",
      // slightly smaller than full size, nudged right so the face sits clear of the headline
      className: "object-[50%_50%] scale-[0.93] translate-y-[1%] lg:translate-x-[5%]",
    },
  ],
  tags: ["Full-stack development", "AI & automation", "Content creation"],
};

export type Chapter = {
  title: string;
  body: string;
  note: string;
  images: { src: string; alt: string; w: number; h: number }[];
};

export const story: Chapter[] = [
  {
    title: "The confident kid",
    body: "I was a very confident child. Marks were never my strength, but I knew I wanted to do something great. My story feels a lot like the kid in Taare Zameen Par.",
    note: "always smiling, rarely studying",
    images: [
      { src: "/images/childhood/baby-portrait.webp", alt: "Saketh as a smiling baby in a studio portrait", w: 1350, h: 1800 },
      { src: "/images/childhood/tube-by-the-lake.webp", alt: "Saketh as a child standing in a rubber tube by a lake", w: 1407, h: 1800 },
    ],
  },
  {
    title: "The artist",
    body: "Pencil sketches and wall portraits were my first way of creating something from nothing.",
    note: "my first product: a wall",
    images: [
      { src: "/images/art/sketch-dancer.webp", alt: "Pencil sketch of a classical dancer", w: 1350, h: 1800 },
      { src: "/images/art/wall-buddha-painting.webp", alt: "Saketh painting a large Buddha portrait on a wall", w: 1280, h: 1280 },
    ],
  },
  {
    title: "The turning point",
    body: "I joined B.Tech CSE (AI & ML) at the Institute of Aeronautical Engineering. I spent my time in startups, clubs and projects far more than in classrooms.",
    note: "IARE, 2022",
    images: [
      { src: "/images/portraits/casual-campus-1.webp", alt: "Saketh on the IARE campus", w: 1350, h: 1800 },
      { src: "/images/work/startup-desk.webp", alt: "Saketh at his desk while working at a startup", w: 1350, h: 1800 },
    ],
  },
  {
    title: "Going deep",
    body: "I built Omegle and YouTube clones, played with APIs and went deep into AI. My friend Richard supported me a lot along the way.",
    note: "Richard, the one who kept pushing",
    images: [
      { src: "/images/work/desk-view.webp", alt: "Laptop and books on Saketh's work desk", w: 1350, h: 1800 },
      { src: "/images/milestones/graduation-with-richard.webp", alt: "Saketh and his best friend Richard at graduation", w: 1350, h: 1800 },
    ],
  },
  {
    title: "Proving it",
    body: "Guido was selected in the MSME Idea Hackathon. I still finished college with a CGPA of 7.98.",
    note: "for mom",
    images: [
      { src: "/images/milestones/graduation-with-mom.webp", alt: "Saketh with his mother at graduation, holding his certificate", w: 1350, h: 1800 },
      { src: "/images/work/guido-msme-poster.webp", alt: "IARE poster announcing Guido's selection in MSME Idea Hackathon 3.0", w: 1280, h: 720 },
    ],
  },
];

export const pullQuote = "No roadmap. No guidance. I just kept doing things.";

export const guido = {
  title: "Guido",
  tagline: "Your local guide, one booking away.",
  pitch: "What Rapido does for riders, Guido does for travellers: it connects a tourist with a local guide.",
  problem:
    "Travellers land in a new city and end up with generic tours, or with nobody they can trust to show them around.",
  idea: "A marketplace where verified local guides can be found nearby, booked securely and rated after every trip.",
  features: [
    { name: "Verified guides", text: "Every guide is checked before they can take a booking." },
    { name: "Secure booking", text: "Book and confirm a guide in a few taps." },
    { name: "Ratings", text: "Travellers rate guides after every trip." },
    { name: "Location-based search", text: "Find guides near where you are standing." },
  ],
  stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  milestones: [
    { value: "MSME 3.0", label: "Selected in MSME Idea Hackathon 3.0 (Idea Ref. IDEATS15557)" },
    { value: "₹15 lakh", label: "Funding received through the college" },
    { value: "4 years", label: "Of work on the idea" },
  ],
  poster: "/images/work/guido-msme-poster.webp",
  screens: [] as { src: string; alt: string }[], // ← add Guido app screenshots here
};

export type Project = {
  name: string;
  line: string;
  url?: string;
  image?: string;
  status: "Live" | "In development";
  role?: string;
};

export const projects: Project[] = [
  { name: "Bindu Vastram", line: "E-commerce store for sarees and ethnic wear, with shop-by-price and virtual shopping booking.", url: "https://www.binduvastram.in/", image: "/images/projects/bindu-vastram.webp", status: "Live" },
  { name: "Eleva Academy", line: "Communication and IELTS/TOEFL training site with demo booking and student login.", url: "https://www.elevaacademy.in/", image: "/images/projects/eleva-academy.webp", status: "Live" },
  { name: "PulseBridge Healthcare", line: "Digital healthcare and focused-ultrasound technology website.", url: "https://www.pulsebridgehealthcare.com/", image: "/images/projects/pulsebridge.webp", status: "Live" },
  { name: "AlgoXera", line: "AI-powered algorithmic trading platform.", role: "My role: strategy creation and backtesting at Quantalyst.", url: "https://algoxera.com/", image: "/images/projects/algoxera.webp", status: "Live" },
  { name: "CKR Fitness", line: "Fitness, nutrition and yoga coaching website.", url: "https://ckrfitness.com/", image: "/images/projects/ckr-fitness.webp", status: "Live" },
  { name: "Garthapuri", line: "Restaurant brand site with menu and ordering call-to-action.", url: "https://garthapuri.in/", image: "/images/projects/garthapuri.webp", status: "Live" },
  { name: "Give Laurels Foundation", line: "Scholarship exam site for classes 6 to 9, with registration and hall tickets.", url: "https://www.givelaurelsfoundation.com/", image: "/images/projects/give-laurels.webp", status: "Live" },
  { name: "YSRCP NRI Wing", line: "Web portal for the NRI wing.", url: "https://www.ysrcpnriwing.org/", image: "/images/projects/ysrcp-nri.webp", status: "Live" },
  { name: "TWPhysics", line: "NEET, JEE and EAPCET learning platform.", url: "https://twphysics.vercel.app/", image: "/images/projects/twphysics.webp", status: "In development" },
  { name: "Clinical Avenir", line: "Career programs for pharmacy and life-science graduates.", url: "https://clinicalavenir.vercel.app/", image: "/images/projects/clinical-avenir.webp", status: "In development" },
  { name: "KITS Markapur", line: "Engineering college website.", url: "https://kits-eta.vercel.app/", image: "/images/projects/kits-markapur.webp", status: "In development" },
  { name: "Awan Cloud Canvas", line: "Cloud transformation and AI services website.", url: "https://awan-beige.vercel.app/", image: "/images/projects/awan.webp", status: "In development" },
  { name: "Two mobile apps", line: "Coming soon.", status: "In development" },
];

export const builds = [
  { name: "AI Interview Bot", line: "Real-time voice mock interviews with detailed feedback and analytics. Tested at my college, with good feedback.", stack: ["Gemini API", "React", "TypeScript", "WebSocket"], url: "https://botinterview.vercel.app/", image: "/images/projects/bot-interview.webp" },
  { name: "NeuroTrack AI", line: "Productivity and habit tracker with goals, streaks and friends tracking.", stack: ["React", "TypeScript", "Supabase"], url: "https://neurotracking.vercel.app/", image: "/images/projects/neurotrack.webp" },
  { name: "YouMingle", line: "Chat with random people, matched by shared interests.", stack: ["Real-time chat"], url: "https://youmingle.vercel.app/", image: "/images/projects/youmingle.webp" },
  { name: "Gesture-X Calculator", line: "Show your hands to calculate. Blink both eyes to cycle operations, one eye to deselect. Built for kids.", stack: ["Python", "Computer vision"], url: "https://hand-eye-gesture.vercel.app/", image: "/images/projects/gesture-calc.webp" },
  { name: "RentForBros", line: "Bachelor rentals across Hyderabad. Your home, your freedom. Deployed on its own domain.", stack: ["Rental platform"], url: "https://www.rentforbros.in/", image: "" },
];

export const workshop = [
  "Skill Share Nexus: learn from content creators, with YouMingle-style matching built in",
  "YouTube MP3/MP4 downloader in every format, for editors",
  "Image background remover, for editors",
  "Text-to-audio converter with multiple voices (Gemini API)",
];

export const drawingBoard =
  "A platform for college clubs: event announcements, digital participant lists, registrations for college, state and global events, a dashboard per college, and digital records clubs can use to ask for funding.";

export const lab = [
  { name: "MCP servers", text: "Connecting AI models to real tools and data" },
  { name: "AI agents", text: "Assistants that plan and complete tasks" },
  { name: "Coding agents", text: "AI that writes and fixes code" },
  { name: "n8n automations", text: "Workflows that run on their own" },
  { name: "Offline server", text: "A local server that works without internet" },
];

export const experience = [
  { when: "Dec 2025 – Mar 2026", role: "Technology Intern, Full-Stack Developer & Team Lead", company: "Cubixso Solutions", logo: "/images/logos/cubixso.webp" },
  { when: "Feb 2026 – May 2026", role: "Full-Stack Developer", company: "Quantalyst Technologies", logo: "" },
  { when: "Apr 2026 – Jul 2026", role: "Full-Stack Developer & Content Strategist (remote)", company: "VedInc.AI", logo: "/images/logos/vedinc.webp" },
  { when: "Jul 2026 – Aug 2026", role: "Technology Developer & Outreach Specialist", company: "CKR Fitness", logo: "/images/logos/ckr-fitness.webp" },
];

export const freelance = "Freelancer: I find clients through networking and deliver end to end.";

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Bootstrap"] },
  { group: "Data and backend", items: ["PostgreSQL", "Prisma", "REST APIs"] },
  { group: "AI/ML", items: ["LLMs", "RAG", "Prompt engineering", "MCP servers", "PyTorch", "TensorFlow", "scikit-learn", "Rasa"] },
  { group: "Analysis", items: ["Statistics", "Predictive analytics", "Time-series forecasting"] },
  { group: "Tools", items: ["Git", "Docker", "Postman", "Linux", "n8n"] },
];

export const education = [
  { what: "B.Tech CSE (AI & ML)", where: "Institute of Aeronautical Engineering", when: "2022–2026", score: "CGPA 7.98" },
  { what: "Intermediate", where: "Vignan Junior College", when: "2020–2022", score: "88.7%" },
  { what: "SSC", where: "Sri Chaitanya School", when: "2020", score: "GPA 10/10" },
];

export const certifications = [
  "NSIC Data Science using Python (2023)",
  "Cisco Programming Essentials in Python (2023)",
  "Salesforce AI Associate (2025)",
];

export const beyond = {
  fitFusion: {
    title: "Fit Fusion",
    text: "The fitness club I founded at IARE.",
    url: "https://www.instagram.com/fit_fusion_iare",
    images: [
      { src: "/images/fitness/fit-fusion-opening-1.webp", alt: "Saketh addressing students at the Fit Fusion club opening" },
      { src: "/images/fitness/fit-fusion-event.webp", alt: "Fit Fusion members at an outdoor club event" },
      { src: "/images/fitness/fit-fusion-team.webp", alt: "The Fit Fusion core team" },
    ],
  },
  hard75: {
    title: "75 Hard",
    text: "Completed during college. I filmed the whole thing.",
    videos: [
      { id: "G4_6t6U6gXw", title: "75 Hard challenge, vlog part 1" },
      { id: "K-URhNdC8NQ", title: "75 Hard journey, part 2" },
    ],
  },
  calisthenics: {
    title: "Calisthenics",
    text: "Handstands on grass, on tracks, in the gym.",
    images: [
      { src: "/images/fitness/handstand-ground.webp", alt: "Saketh doing a handstand on a field" },
      { src: "/images/fitness/handstand-gym.webp", alt: "Saketh doing a handstand in a gym" },
      { src: "/images/fitness/handstand-track.webp", alt: "Saketh doing a handstand on a running track" },
    ],
  },
  stage: {
    title: "Stage",
    text: "Event host, comedy club member, and Mr. Fresher of the AI & ML branch.",
    images: [
      { src: "/images/stage/hosting-outdoor-1.webp", alt: "Saketh hosting an outdoor college event with a microphone" },
      { src: "/images/stage/stage-mic.webp", alt: "Saketh on stage with a microphone" },
      { src: "/images/stage/mr-fresher.webp", alt: "Saketh receiving the Mr. Fresher sash" },
    ],
  },
  teaching: {
    title: "Teaching",
    text: "Tuition and yoga classes, and paid guest lectures at my own college.",
  },
  travel: {
    title: "Travel",
    text: "Misty hills with friends, and the Petronas Towers.",
    video: "/video/travel-reel.mp4",
    poster: "/video/travel-reel-poster.jpg",
    images: [
      { src: "/images/travel/misty-hills.webp", alt: "Saketh in the misty hills" },
      { src: "/images/travel/petronas-towers.webp", alt: "Saketh in front of the Petronas Towers, Kuala Lumpur" },
      { src: "/images/travel/hills-with-friends.webp", alt: "Saketh with friends on a hill trip" },
    ],
  },
  art: [
    { src: "/images/art/sketch-dancer.webp", alt: "Pencil sketch of a Bharatanatyam dancer" },
    { src: "/images/art/wall-dancer-with-me.webp", alt: "Saketh beside his wall mural of a dancer" },
    { src: "/images/art/sketch-profile.webp", alt: "Pencil sketch of a woman in profile with jewellery" },
    { src: "/images/art/wall-mother-child.webp", alt: "Wall line drawing of a mother and child" },
    { src: "/images/art/wall-dancer-purple.webp", alt: "Dancer mural on a purple wall" },
    { src: "/images/art/wall-buddha-painting.webp", alt: "Saketh painting a Buddha mural" },
  ],
};

export const content = {
  heading: "I create to help people",
  copy: "I started by sharing what I was doing. People encouraged me, so I turned it into content that helps others.",
  // Paste Instagram reel/post URLs here to embed them, e.g. "https://www.instagram.com/reel/XXXX/"
  instagramPosts: [] as string[],
};

export const contact = {
  heading: "Let's build something big.",
  copy: "Have an idea, a business or an event? Let's talk.",
};
