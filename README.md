# Ankit Kumar Gupta — Portfolio (`portfolio-v1`)

A full-stack developer portfolio featuring a code-split React 19 frontend and an Express/Gemini AI assistant backend with response caching, fallback model routing, cold-start warm-up, and scheduled maintenance jobs.

**[Live Demo](https://ankitbuilds.vercel.app/)** · **[LinkedIn](https://linkedin.com/in/iamankit-gupta)** · **[GitHub](https://github.com/ankit-gupta-git)** · **[Email](mailto:ankitkumargupta752@gmail.com)**

---

## Features

### Frontend & Experience
- **Dynamic Theme System** — Persistent dark/light mode across all sections and interactive widgets.
- **Interactive CLI Terminal** — Command-line simulation (`Terminal.jsx`) for navigating profile info, links, and projects.
- **Choreographed Motion** — Smooth animations powered by Framer Motion, GSAP ScrollTrigger, Lenis smooth scrolling, and a custom fluid cursor.
- **Showcase Sections** — Hero, About, Experience Timeline, Skills Matrix, Projects (featured + bento grid), curated Medium blog articles, GitHub contribution calendar, and a custom 404 page.
- **Live Problem-Solving Stats** — Pulls real-time stats from LeetCode and Codeforces APIs alongside profiles on GeeksforGeeks, InterviewBit, and Codolio.
- **Performance & Code Splitting** — Below-the-fold sections and heavy widgets are lazy-loaded via `React.lazy` / `Suspense`, with manual Vite vendor chunks for `react`, `framer-motion`, `gsap`, and icon packs.

### AI Assistant & Backend
- **Gemini-Powered Chat Widget** — Context-aware assistant using `@google/genai` with a primary model (`gemini-3.6-flash`, overridable via `GEMINI_MODEL`) and ordered fallback models for resilience.
- **Response Caching** — 5-minute in-memory TTL cache via `node-cache` to reduce latency and redundant API calls.
- **Cold-Start Mitigation** — Non-blocking, once-per-session `GET /api/warmup` call on initial page load wakes the backend before the user opens the chat widget.
- **Scheduled Maintenance** — Five `node-cron` jobs (`health`, `cache`, `retry`, `cleanup`, `optimize`) bootstrapped with the server.
- **Process Management** — Production PM2 config (`backend/ecosystem.config.js`) with fork mode, 500 MB memory restart threshold, exponential backoff, and merged dated logs.

---

## Architecture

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

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, React Router v7, Tailwind CSS v4, Framer Motion, GSAP, `react-markdown`, `lucide-react`, `react-icons` |
| **Backend** | Node.js, Express 4, `@google/genai`, `node-cache`, `node-cron`, `cors`, `dotenv`, PM2 |
| **Integrations** | Formspree (`@formspree/react`), `react-github-calendar`, LeetCode & Codeforces public APIs, Axios |
| **Deployment** | Vercel (SPA with rewrites) · Render / PM2 (API server) |

---

## Project Structure

```text
portfolio-v1/
├── frontend/
│   ├── public/                 # Static icons (tech SVGs, leetcode, codolio) & fonts
│   ├── src/
│   │   ├── components/         # Page sections (Hero, About, Experience, Skills, ProblemSolving, Projects, Blog, Contact, Terminal, NotFound, ...)
│   │   │   └── ui/             # Reusable primitives (ThemeContext, AIAssistantWidget, Timeline, cards, backgrounds)
│   │   ├── hooks/              # Custom hooks (useTheme, useFluidCursor, useLenisSmoothScroll)
│   │   ├── lib/                # Shared utilities
│   │   ├── App.jsx             # Routing, lazy loading & backend warm-up
│   │   └── main.jsx            # Entry point
│   ├── vercel.json             # SPA fallback rewrites
│   └── vite.config.js          # Path aliases & manual vendor chunking
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app, CORS, health & warm-up routes
│   │   ├── controllers/        # AI request validation & error handling
│   │   ├── routes/             # /ai router
│   │   ├── services/           # Gemini client, fallback chain & caching
│   │   └── cron/               # Scheduled jobs (health, cache, retry, cleanup, optimize)
│   ├── ecosystem.config.js     # PM2 production configuration
│   ├── server.js               # Server & cron bootstrap
│   └── .env.sample             # Environment variable template
├── LICENSE                     # MIT License
└── README.md
```

---

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Returns backend status, timestamp, and active environment |
| `GET` | `/health` | Health check with process uptime and ISO timestamp |
| `GET` | `/api/warmup` | Triggers background AI client warm-up to reduce cold-start latency |
| `GET` | `/ai/test` | Confirms the `/ai` router is reachable |
| `POST` | `/ai/get-response` | Accepts `{ "prompt": string, "history": array }` and returns `{ "response": string }` |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A **Google Gemini API key** (only required if running the AI assistant backend)

### 1. Clone the repository

```bash
git clone https://github.com/ankit-gupta-git/portfolio-v1.git
cd portfolio-v1
```

### 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Available scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

### 3. Run the backend (optional, for the AI assistant)

```bash
cd backend
npm install
cp .env.sample .env
```

Set `GEMINI_API_KEY` (and optionally `PORT`, defaulting to `5000`, and `GEMINI_MODEL`, defaulting to `gemini-3.6-flash`) in `backend/.env`, then start the server:

```bash
npm run dev        # Development with nodemon
# or
npm start          # Production Node.js process
# or
npm run pm2:start  # Managed via PM2 (backend/ecosystem.config.js)
```

---

## Deployment

- **Frontend:** Deployed on Vercel using `frontend/vercel.json` to rewrite SPA routes to `index.html`.
- **Backend:** Hosted on Render (or self-hosted via PM2 with `npm run pm2:start`). Configure `GEMINI_API_KEY` in the runtime environment and set `VITE_BACKEND_URL` in the frontend environment if pointing to a custom backend URL.

---

## Contact

- **Website:** [ankitbuilds.vercel.app](https://ankitbuilds.vercel.app/)
- **LinkedIn:** [linkedin.com/in/iamankit-gupta](https://linkedin.com/in/iamankit-gupta)
- **GitHub:** [github.com/ankit-gupta-git](https://github.com/ankit-gupta-git)
- **X / Twitter:** [@ankitgupta_79](https://twitter.com/ankitgupta_79)
- **Email:** [ankitkumargupta752@gmail.com](mailto:ankitkumargupta752@gmail.com)

---

Licensed under the [MIT License](LICENSE). © 2026 Ankit Kumar Gupta. All rights reserved.
