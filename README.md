# Ankit Kumar Gupta — Developer Portfolio (`portfolio-v1`)

Full-stack developer portfolio featuring a code-split React 19 frontend and a dedicated Node.js/Express AI assistant backend powered by Google Gemini with response caching, fallback model routing, cold-start warm-up, and scheduled maintenance jobs.

**[Live Portfolio](https://ankitbuilds.vercel.app/)** · **[LinkedIn](https://linkedin.com/in/iamankit-gupta)** · **[GitHub](https://github.com/ankit-gupta-git)** · **[LeetCode](https://leetcode.com/ankitguptaa17)** · **[Email](mailto:ankitkumargupta752@gmail.com)**

---

## Snapshot for Recruiters

- **Profile:** B.Tech CSE (AIML), Quantum University (2023–2027) · CGPA `8.31/10`
- **Experience:**
  - **Founding Software Engineering Intern** — *TheGradleW Technologies* (Jul 2026 – Nov 2026, Remote) · AI-driven infrastructure, cloud-native & Edge AI systems, distributed telemetry, LLM-based incident analysis.
  - **Frontend Development Intern** — *DiGrows* (May 2025 – Jul 2025, Remote) · Scaled React.js frontend for 500+ users, integrated 15+ REST APIs with TanStack Query (−35% redundant requests), built 20+ reusable components.
  - **Freelance Full-Stack Developer** — *Self-Employed* · Delivered 15+ production web apps across 10+ clients end-to-end.
- **Problem Solving:** 500+ DSA problems solved (400+ on LeetCode) · National/university hackathon finalist & team lead (5+ finals).
- **Certifications:** AWS Cloud Quest: Cloud Practitioner (Feb 2026) · freeCodeCamp Back End Development and APIs (Sep 2026).

---

## Featured Projects

| Project | Summary | Stack | Links |
| :--- | :--- | :--- | :--- |
| **Forge** | Full-stack AI app generator with multi-file code synthesis and live sandboxed previews | Next.js 15, TypeScript, Gemini, Prisma, Supabase, Clerk | [Live](https://forge-studio-neon.vercel.app/) · [Code](https://github.com/ankit-gupta-git/forge-ai-app-builder) |
| **InterviewIQ** | AI video interview simulator with role-specific questions, analytics, and scoring reports | MongoDB, Express, React, Node.js, Gemini API, Stripe, Firebase | [Live](https://interviewiq-ai.vercel.app/) · [Code](https://github.com/ankit-gupta-git/AI-Interview-Agent) |
| **Hirrd** | AI-powered job portal with resume analysis and smart applicant matching | React, Supabase (PostgreSQL), Clerk, LLM APIs | [Live](https://job-portal-dun-chi.vercel.app/) · [Code](https://github.com/ankit-gupta-git/ai-job-portal) |
| **AllySupport** | Multi-tenant embeddable AI support agent trained on custom docs | Next.js, TypeScript, MongoDB, Gemini AI, Tailwind CSS | [Live](https://ally-support.vercel.app/) · [Code](https://github.com/ankit-gupta-git/ally-support) |
| **Napster** | LLM-powered movie recommendation engine using agentic workflows | Next.js, LangChain, LangGraph, YouTube Data API | [Live](https://napster-recommendation-system.vercel.app/) · [Code](https://github.com/ankit-gupta-git/napster-recommendation-system) |
| **Hovio** | Full-stack property booking platform with listings, reservations, and reviews | React, Node.js, Express, MongoDB, Cloudinary | [Live](https://hovio-hsp7.onrender.com) · [Code](https://github.com/ankit-gupta-git/Hovio) |

---

## Architecture & Engineering Highlights

```mermaid
flowchart LR
    U[Visitor Browser] --> FE[React 19 + Vite SPA<br/>Vercel]
    FE -->|GET /api/warmup<br/>POST /ai/get-response| BE[Express 4 API<br/>Render / PM2]
    BE --> CACHE[(node-cache<br/>5m TTL)]
    BE --> GEM[Google Gemini API<br/>Primary + Fallback Chain]
    BE --> CRON[node-cron<br/>health · cache · retry · cleanup · optimize]
    FE -->|Live Stats| LC[LeetCode / Codeforces APIs]
    FE -->|Contact Form| FS[Formspree]
```

- **Performance & Bundle Splitting:** Below-the-fold sections and heavy widgets (`Blog`, `Terminal`, `AIAssistantWidget`, `TechStackCarousel`, `GithubContributions`, `NotFound`) are lazy-loaded via `React.lazy`/`Suspense`. Vite manual chunks separate `react`, `framer-motion`, `gsap`, and icon packs.
- **Resilient AI Assistant Service:** Uses `@google/genai` with a primary model (`gemini-3.6-flash`, configurable via `GEMINI_MODEL`) and ordered fallback models for high availability, paired with 5-minute in-memory caching (`node-cache`) and prompt validation.
- **Cold-Start Mitigation:** The frontend fires a once-per-session non-blocking `GET /api/warmup` call on initial load to wake the hosted backend before a visitor opens the AI chat widget.
- **Interactive Features:** Persistent dark/light theming, interactive CLI terminal (`Terminal.jsx`), GSAP ScrollTrigger & Framer Motion choreography, fluid cursor effect, live coding stats (LeetCode, Codeforces, GeeksforGeeks, InterviewBit, Codolio), GitHub contribution calendar, curated Medium articles, and a custom 404 route.
- **Operational Readiness:** PM2 ecosystem configuration (`backend/ecosystem.config.js`) with fork mode, 500 MB memory restart threshold, exponential backoff, merged dated logs, and SPA rewrite config (`frontend/vercel.json`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, React Router v7, Tailwind CSS v4, Framer Motion, GSAP, `react-markdown`, `lucide-react`, `react-icons` |
| **Backend** | Node.js, Express 4, `@google/genai`, `node-cache`, `node-cron`, `cors`, `dotenv`, PM2 |
| **Integrations** | Formspree (`@formspree/react`), `react-github-calendar`, LeetCode & Codeforces public APIs, Axios |
| **Deployment** | Vercel (Frontend SPA) · Render / PM2 (Backend API) |

---

## Project Structure

```text
portfolio-v1/
├── frontend/
│   ├── public/                 # Static icons (incl. tech SVGs, leetcode, codolio) & fonts
│   ├── src/
│   │   ├── components/         # Page sections (Hero, About, Experience, Skills, ProblemSolving, Projects, Blog, Contact, Terminal, NotFound, ...)
│   │   │   └── ui/             # Reusable UI primitives (ThemeContext, AIAssistantWidget, Timeline, cards, backgrounds)
│   │   ├── hooks/              # Custom hooks (useTheme, useFluidCursor, useLenisSmoothScroll)
│   │   ├── lib/                # Shared utilities
│   │   ├── App.jsx             # Routing, lazy loading & backend warm-up
│   │   └── main.jsx            # Entry point
│   ├── vercel.json             # SPA fallback rewrites
│   └── vite.config.js          # Aliases & manual vendor chunking
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app, CORS, health & warm-up routes
│   │   ├── controllers/        # AI request validation & error handling
│   │   ├── routes/             # /ai router
│   │   ├── services/           # Gemini client, fallback models & caching
│   │   └── cron/               # Scheduled jobs (health, cache, retry, cleanup, optimize)
│   ├── ecosystem.config.js     # PM2 production process configuration
│   ├── server.js               # HTTP server & cron bootstrap
│   └── .env.sample             # Environment variable template
├── LICENSE                     # MIT License
└── README.md
```

---

## API Reference (Backend)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Returns backend status, timestamp, and active environment |
| `GET` | `/health` | Health check with process uptime and ISO timestamp |
| `GET` | `/api/warmup` | Triggers background AI client warm-up to reduce cold-start latency |
| `GET` | `/ai/test` | Confirms the `/ai` router is reachable |
| `POST` | `/ai/get-response` | Accepts `{ "prompt": string, "history": array }` and returns `{ "response": string }` |

---

## Local Development

### Prerequisites

- **Node.js** 18+ and **npm**
- A **Google Gemini API key** (required only for the AI assistant backend)

### 1. Clone the repository

```bash
git clone https://github.com/ankit-gupta-git/portfolio-v1.git
cd portfolio-v1
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Available frontend scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

### 3. Start the backend (optional, for the AI assistant)

```bash
cd backend
npm install
cp .env.sample .env
```

Set `GEMINI_API_KEY` (and optionally `PORT`, defaulting to `5000`, and `GEMINI_MODEL`, defaulting to `gemini-3.6-flash`) in `backend/.env`, then run:

```bash
npm run dev        # Development with nodemon
# or
npm start          # Production Node.js process
# or
npm run pm2:start  # Managed via PM2 (backend/ecosystem.config.js)
```

---

## Contact

- **Portfolio:** [ankitbuilds.vercel.app](https://ankitbuilds.vercel.app/)
- **LinkedIn:** [linkedin.com/in/iamankit-gupta](https://linkedin.com/in/iamankit-gupta)
- **GitHub:** [github.com/ankit-gupta-git](https://github.com/ankit-gupta-git)
- **X / Twitter:** [@ankitgupta_79](https://twitter.com/ankitgupta_79)
- **Email:** [ankitkumargupta752@gmail.com](mailto:ankitkumargupta752@gmail.com)

---

Licensed under the [MIT License](LICENSE). © 2026 Ankit Kumar Gupta. All rights reserved.
