# Portfolio Website Brief: Saketh Muthyapuwar

## 1. Your task (instructions for the AI builder)

Build a premium, story-driven, single-page portfolio for **Saketh Muthyapuwar**, a full-stack and AI developer, founder and content creator from Hyderabad. A visitor should think: *"This person builds things and leads people. I want to work with him."*

**Rules**
- Use only the facts in this file. Do not invent numbers, testimonials, awards, client quotes, follower counts or skill percentages.
- Use my image assets (section 5). If one is missing, leave a clean labelled placeholder. Do not generate fake photos of me.
- Do not publish my phone number or college roll number, even if they appear in an image. Crop or blur them.
- Keep the copy in first person, simple and confident.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion. Store all content in one `content.ts` file. Deploy-ready for Vercel.

## 2. Creative concept: "From Sketch to Startup"

I grew up doing pencil sketches and wall portraits. Now I build products. The site should show that journey:

- It opens as a **pencil sketch on paper**.
- As the visitor scrolls, sketch lines turn into clean, colourful digital UI.
- A single hand-drawn line runs down the page and connects every chapter of my life.

**Visual system**
| Element | Direction |
|---|---|
| Background | Warm paper `#F7F3EA` for the story, deep ink `#0E1117` for the work sections |
| Accent | Marigold `#FFB400`, used sparingly |
| Text | Charcoal `#1C1C1C` on paper, off-white `#F2F2F2` on ink |
| Headings | A bold display font (e.g. Clash Display or Space Grotesk) |
| Body | Inter |
| Handwritten notes | Caveat, for small margin notes only |

**Motion:** sketch-to-photo reveal on the hero portrait, line drawing on scroll, gentle card tilt, horizontal timeline on desktop. Respect `prefers-reduced-motion`.

## 3. Page structure and copy

Navigation: Story · Guido · Work · Journey · Beyond Code · Content · Contact

### 3.1 Hero
**Headline:** I always wanted to be big. So I started building.
**Sub-line:** Saketh Muthyapuwar. Full-stack & AI developer, founder of Guido, content creator. Hyderabad.
**Buttons:** See my work · Let's talk · Download resume

### 3.2 My story (scroll chapters)

1. **The confident kid**
   "I was a very confident child. Marks were never my strength, but I knew I wanted to do something great. My story feels a lot like the kid in *Taare Zameen Par*."
2. **The artist**
   "Pencil sketches and wall portraits were my first way of creating something from nothing."
3. **The turning point**
   "I joined B.Tech CSE (AI & ML) at the Institute of Aeronautical Engineering. I spent my time in startups, clubs and projects far more than in classrooms."
4. **Going deep**
   "I built Omegle and YouTube clones, played with APIs and went deep into AI. My friend Richard supported me a lot along the way."
5. **Proving it**
   "Guido was selected in the MSME Idea Hackathon. I still finished college with a CGPA of 7.98."

Use the line "No roadmap. No guidance. I just kept doing things." as a large pull quote.

Do not use posters, stills or characters from any film.

### 3.3 Flagship: GUIDO (give this the most space)
**Title:** Guido: your local guide, one booking away
**Pitch:** What Rapido does for riders, Guido does for travellers: it connects a tourist with a local guide.
**Milestones:**
- Selected in MSME Idea Hackathon 3.0 (Idea Ref. IDEATS15557)
- Received ₹15 lakh funding through the college
- 4 years of work on the idea

**Features:** verified guides, secure booking, ratings, location-based search
**Stack:** Next.js, TypeScript, Prisma, PostgreSQL
**Layout:** Problem → Idea → Product screens → Recognition

### 3.4 Selected work
Filterable card grid: All · Live · In development. Each card has a screenshot, one line, a status badge and a "Visit" link.

**Live**
| Project | Description | Link |
|---|---|---|
| Bindu Vastram | E-commerce store for sarees and ethnic wear, with shop-by-price and virtual shopping booking | https://www.binduvastram.in/ |
| Eleva Academy | Communication and IELTS/TOEFL training site with demo booking and student login | https://www.elevaacademy.in/ |
| PulseBridge Healthcare | Digital healthcare and focused-ultrasound technology website | https://www.pulsebridgehealthcare.com/ |
| YSRCP NRI Wing | Web portal for the NRI wing | https://www.ysrcpnriwing.org/ |
| Garthapuri | Restaurant brand site with menu and ordering call-to-action | https://garthapuri.in/ |
| Give Laurels Foundation | Scholarship exam site for classes 6 to 9, with registration and hall tickets | https://www.givelaurelsfoundation.com/ |
| CKR Fitness | Fitness, nutrition and yoga coaching website | https://ckrfitness.com/ |
| AlgoXera | AI-powered algorithmic trading platform. My role: strategy creation and backtesting at Quantalyst | https://algoxera.com/ |

**In development**
| Project | Description | Link |
|---|---|---|
| KITS Markapur | Engineering college website | https://kits-eta.vercel.app/ |
| TWPhysics | NEET, JEE and EAPCET learning platform | https://twphysics.vercel.app/ |
| Clinical Avenir | Career programs for pharmacy and life-science graduates | https://clinicalavenir.vercel.app/ |
| Awan Cloud Canvas | Cloud transformation and AI services website | https://awan-beige.vercel.app/ |
| Two mobile apps | Coming soon | none |

**Personal builds**
- **AI Interview Bot:** real-time voice mock interviews with feedback (Gemini API, React, TypeScript, WebSocket)
- **NeuroTrack AI:** productivity and wellness tracker with goals and streaks (React, TypeScript, Supabase)

**AI and systems lab** (small icon tiles): MCP servers · AI agents · coding agents · n8n automations · offline (no-internet) server

### 3.5 Experience timeline
| When | Role | Company |
|---|---|---|
| Dec 2025 – Mar 2026 | Technology Intern, Full-Stack Developer & Team Lead | Cubixso Solutions |
| Feb 2026 – May 2026 | Full-Stack Developer | Quantalyst Technologies |
| Apr 2026 – Jul 2026 | Full-Stack Developer & Content Strategist (remote) | VedInc.AI |
| Jul 2026 – Aug 2026 | Technology Developer & Outreach Specialist | CKR Fitness |

Add one line: "Freelancer: I find clients through networking and deliver end to end."

### 3.6 Beyond code (photo-led bento grid)
- **Fit Fusion:** fitness club I founded at IARE. Instagram: https://www.instagram.com/fit_fusion_iare
- **75 Hard:** completed during college. Embed both videos: https://youtu.be/G4_6t6U6gXw and https://youtu.be/K-URhNdC8NQ
- **Stage:** event host, comedy club member, Mr. Fresher of the AI & ML branch
- **Teaching:** tuition and yoga classes, and paid guest lectures at my own college
- **Art:** gallery of my sketches and wall portraits

### 3.7 Content
**Heading:** I create to help people
**Copy:** "I started by sharing what I was doing. People encouraged me, so I turned it into content that helps others."
Cards for Instagram (https://www.instagram.com/siddu_here), YouTube and LinkedIn.

### 3.8 Skills
- **Languages:** Python, TypeScript, JavaScript
- **Web:** React, Next.js, Node.js, Express, Tailwind CSS, Bootstrap
- **Data and backend:** PostgreSQL, Prisma, REST APIs
- **AI/ML:** LLMs, RAG, prompt engineering, MCP servers, PyTorch, TensorFlow, scikit-learn, Rasa
- **Analysis:** statistics, predictive analytics, time-series forecasting
- **Tools:** Git, Docker, Postman, Linux, n8n

### 3.9 Education and certifications
- B.Tech CSE (AI & ML), Institute of Aeronautical Engineering, 2022–2026, CGPA 7.98
- Intermediate, Vignan Junior College, 2020–2022, 88.7%
- SSC, Sri Chaitanya School, 2020, GPA 10/10
- NSIC Data Science using Python (2023), Cisco Programming Essentials in Python (2023), Salesforce AI Associate (2025)

### 3.10 Contact
**Heading:** Let's build something big.
**Copy:** "Have an idea, a business or an event? Let's talk."
Contact form plus email (muthyapuwarsaketh@gmail.com), Instagram, `[LINKEDIN_URL]`, `[GITHUB_URL]`, `[YOUTUBE_CHANNEL_URL]`.

## 4. Quality bar
- Mobile-first; check at 360px, 768px and 1440px
- Lighthouse 90+ for performance, accessibility and SEO
- Optimised, lazy-loaded images; YouTube loads only on click
- SEO title: "Saketh Muthyapuwar | Full-Stack & AI Developer, Hyderabad"
- Open Graph image, favicon (hand-drawn "S"), `Person` structured data
- Contact form with validation, spam protection and success/error states


If filenames differ, show me the mapping you chose before finalising.

i also do calesthenics , travelling i also used to teach ypga and tution classes 

things built when i was learning and beginer :

Neurotrack app - NeuroTrack AI is an intelligent productivity and habit-tracking app ,
tracking friends (perfelty working app)
https://neurotracking.vercel.app/
Bot interview app - voice interview bot and detailed analytics of our
interview(flexible , tested by college and has a good feedback)
https://botinterview.vercel.app/
Youmingle app - chatting with random people , Matched based on shared interests
https://youmingle.vercel.app/
Rentforbors app - Breaking barriers in bachelor rentals across Hyderabad. Your
home, your freedom.(rental platform) → deployed with domain , has potential
https://www.rentforbros.in/
Gesture calculator - show hands to start calculation , Blink both eyes: Cycle through
operations (+, -, ×, ÷) Blink one eye: Deselect current operation (using python , useful for kids)
https://hand-eye-gesture.vercel.app/
Implemented but not deployed :
Skill Share Nexus → platform to learn from content creator with Youmingle app
feature in it
Download Mp3 and Mp4 of any video on youtube using python libraries (different
formats of mp4,mp3 are available) → helpful for editors
Image background removal using python libraries → helpful for editors
Text to audio converter with different voices using gemini api key → helpful for
editors
Ideas not yet implemented :
College clubs handling : club events announcement , management , digital
participants list , ( global level , state level , college level events are visible and
students can register , clubs will has digital testimonies of their events and can ask
for fundings . each college has individual dashboard of their clubs .