<div align="center">

# Guru To Globe

### Connect • Collaborate • Share • Grow

**A professional teacher networking and knowledge-sharing platform — like LinkedIn, built for educators.**

<br>

![PHP](https://img.shields.io/badge/PHP-8.2+-777BB4?logo=php&logoColor=white)
![Slim](https://img.shields.io/badge/Slim-4-FF69B4)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-7-DC382D?logo=redis&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

<br>

</div>

---

## About

Guru To Globe transforms from a simple student-tutor listing site into a **comprehensive community portal for educators worldwide**. Teachers can build rich professional profiles, connect with peers, share resources, participate in professional development, earn recognition, and collaborate across borders.

---

## Features

| Module | Description |
|--------|-------------|
| **Identity & Profile** | 10-section registration wizard, LinkedIn-style profile, auto-save drafts, visibility controls, filterable teacher directory |
| **Community** | Threaded discussion forums, subject/regional groups, private & group messaging, platform announcements |
| **Learning** | Resource library (PPTs, PDFs, worksheets, videos), lesson plan builder, events & webinars, professional development courses, knowledge base |
| **Recognition & Rewards** | Badges, contribution points, leaderboards, certificates |
| **Administration** | Admin console, user/content/event management, reports & analytics, role-based access control, real-time notifications |
| **Help & Support** | Support ticketing, live chat, help guides & knowledge base |

> [!NOTE]
> For a detailed feature specification, see [`01_PROJECT_REQUIREMENTS.md`](./01_PROJECT_REQUIREMENTS.md).

---

## Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **React Router DOM** | Client-side routing (lazy-loaded) |
| **Zustand** | UI state management |
| **TanStack React Query** | Server state & caching |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **React Hook Form + Zod** | Form state & validation |
| **Lucide React** | Icons |
| **Vitest + RTL** | Testing |

### Backend

| Technology | Purpose |
|------------|---------|
| **PHP 8.2+** | Runtime |
| **Slim Framework 4** | HTTP router & middleware |
| **Eloquent ORM** | Database ORM |
| **Firebase PHP-JWT** | JWT authentication |
| **Respect Validation** | Input validation |
| **PHP-DI** | Dependency injection |
| **Predis** | Redis client |
| **League Flysystem** | File storage abstraction (S3-compatible) |
| **Ramsey UUID** | UUID generation |
| **PHPUnit + PHPCS** | Testing & linting |

### Infrastructure

| Service | Role |
|---------|------|
| **MySQL 8.0** | Primary database |
| **Redis 7** | Caching, session store, rate-limiting |
| **Docker Compose** | Multi-service orchestration |
| **DigitalOcean Spaces** | File storage (S3-compatible) |

---

## Screenshots

> _Replace the image paths below with actual screenshots of the application._

| Dashboard | Profile |
|:---------:|:-------:|
| ![Dashboard](https://via.placeholder.com/600x400?text=Dashboard+Screenshot) | ![Profile](https://via.placeholder.com/600x400?text=Profile+Screenshot) |

| Directory | Community |
|:---------:|:---------:|
| ![Directory](https://via.placeholder.com/600x400?text=Directory+Screenshot) | ![Community](https://via.placeholder.com/600x400?text=Community+Screenshot) |

| Learning Hub | Admin Console |
|:-----------:|:-------------:|
| ![Learning](https://via.placeholder.com/600x400?text=Learning+Hub+Screenshot) | ![Admin](https://via.placeholder.com/600x400?text=Admin+Screenshot) |

---

## Project Structure

```
guru-to-globe/
├── backend/                    # PHP/Slim 4 API
│   ├── bin/                    # Migration & seed scripts
│   ├── public/                 # Entry point (index.php)
│   ├── src/
│   │   ├── Database/           # Migrations & seeds (14 migrations, 6 seeders)
│   │   ├── Middleware/         # Auth middleware (JWT)
│   │   ├── Modules/            # 7 feature modules (Auth, Identity, Community, Learning, Recognition, Admin, Support)
│   │   ├── Shared/             # Response helpers, validation rules
│   │   └── routes.php          # 36+ API endpoints
│   ├── tests/
│   ├── composer.json
│   └── Dockerfile
│
├── frontend/                   # React 19 + TypeScript SPA
│   ├── src/
│   │   ├── app/                # Layout, routing, protected routes
│   │   ├── components/ui/      # 12 reusable UI components (Avatar, Badge, Button, Card, etc.)
│   │   ├── design-tokens/      # Color, font, animation constants
│   │   ├── lib/                # Utilities
│   │   ├── modules/            # 7 feature modules (15+ pages)
│   │   ├── services/           # API clients (real + mock implementations)
│   │   ├── store/              # Zustand stores (auth, theme, UI)
│   │   ├── types/              # TypeScript interfaces (400+ lines)
│   │   └── tests/              # Frontend test suite (73 tests)
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml          # MySQL + Redis + Backend + Frontend
├── control-center.cmd          # Windows control panel script
├── setup.md                    # Quick start instructions
├── implementation_plan.md      # Detailed implementation milestones
├── .github/
│   └── workflows/ci.yml        # GitHub Actions CI/CD
└── README.md
```

---

## Quick Start

### Option A — Control Center (Windows)

```cmd
control-center.cmd
```

A menu-driven interface to start/stop/restart all services from a single terminal.

### Option B — Manual (Docker)

```bash
# Terminal 1 — Infrastructure
docker compose up -d mysql redis

# Terminal 2 — Backend
cd backend
composer install
php bin/migrate.php
php bin/seed.php
php -S localhost:8080 -t public

# Terminal 3 — Frontend
cd frontend
npm install
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Option C — Mock-Only Demo (no backend needed)

```bash
cd frontend
npm install
npm run dev
```

Then edit `src/services/index.ts` to export from `./mock/` instead of `./api/`. All pages render with mock data, no API calls required.

---

## API Overview

The backend exposes **36+ RESTful endpoints** organized by module:

| Module | Endpoints |
|--------|-----------|
| **Health** | `GET /api/health` |
| **Auth** | `POST /api/auth/register`, `/login`, `/refresh`, `/logout` |
| **Identity** | `GET/PUT /api/profile/me`, `GET /api/profile/{username}`, `GET /api/directory` |
| **Community** | `CRUD /api/forums`, `/api/groups`, `/api/messages`, `/api/announcements` |
| **Learning** | `CRUD /api/resources`, `/api/lesson-plans`, `/api/events`, `/api/knowledge-base` |
| **Recognition** | `GET /api/badges`, `/api/points`, `/api/leaderboard` |
| **Admin** | `GET /api/admin/stats`, `CRUD /api/admin/users`, `/api/admin/content`, `/api/admin/settings` |
| **Support** | `CRUD /api/support/tickets`, `GET /api/support/articles` |

> **Authentication:** All protected endpoints require a Bearer JWT token. Token refresh uses rotation-based refresh tokens stored in Redis.

---

## Deployment

### Production Build

```bash
docker compose up -d
```

This starts all four services: **MySQL**, **Redis**, **Backend** (PHP-FPM + Apache), and **Frontend** (nginx).

### Environment Variables

Configure via `.env` file in the project root:

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_DATABASE` | `guru_to_globe` | MySQL database name |
| `DB_USERNAME` | `root` | MySQL user |
| `DB_PASSWORD` | `root` | MySQL password |
| `JWT_SECRET` | `your-secret-key-change-in-production` | JWT signing secret |
| `JWT_ISSUER` | `guru-to-globe` | JWT issuer claim |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Allowed CORS origins |
| `VITE_API_URL` | `http://backend/api` | API base URL (frontend) |

---

## Documentation

| Document | Description |
|----------|-------------|
| **[Project Requirements](./01_PROJECT_REQUIREMENTS.md)** | Consolidated functional & non-functional requirements |
| **[Implementation Plan](./implementation_plan.md)** | Architecture decisions, milestones, data model |
| **[Master AI Prompt](./02_MASTER_AI_PROMPT.md)** | Technical build instructions |
| **[Frontend Design Prompt](./03_FRONTEND_DESIGN_PROMPT.md)** | UI/UX design specifications |
| **[Setup Guide](./setup.md)** | Development setup instructions |
| **[Installer Guide](./INSTALLER.md)** | Production installation guide |

---

## Design System

The platform features a professional, premium design system with:

- **Three themes:** Light, Dark, and Vibrant (warm earthy palette)
- **Core palette:** Paper (`#FAFAF8`), Ink (`#1B2A4A`), Chalkboard (`#1F3D33`), Marker Red (`#D6473F`), Honor Gold (`#C99A2E`)
- **Typography:** Fraunces (display), Public Sans (body), IBM Plex Mono (monospace)
- **Responsive breakpoints:** 360px (mobile), 768px (tablet), 1024px (desktop), 1440px (wide)
- **Animations:** Framer Motion with signature micro-interactions
- **Accessibility:** WCAG 2.1 AA compliant

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Requirements

- **PHP 8.2+** with extensions: `pdo_mysql`, `mbstring`, `bcmath`, `openssl`
- **Node.js 18+**
- **Docker** (for MySQL + Redis)
- **Composer** (PHP dependency manager)

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
Made with ❤️ for educators worldwide
</div>
