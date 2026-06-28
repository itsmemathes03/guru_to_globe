# Guru To Globe — Installation Guide

Complete guide to installing and running the **Guru To Globe** teacher community portal on a new machine or an existing development environment.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Option A — Docker (New System / No Dependencies)](#option-a--docker-new-system--no-dependencies)
- [Option B — Local Dev (Existing System)](#option-b--local-dev-existing-system)
- [Option C — Hybrid (Docker Infra + Local Dev)](#option-c--hybrid-docker-infra--local-dev)
- [Windows Control Center](#windows-control-center)
- [Common Commands](#common-commands)
- [Troubleshooting](#troubleshooting)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS v4 |
| Backend | PHP 8.2 + Slim 4 Framework + Eloquent ORM |
| Database | MySQL 8.0 |
| Cache | Redis 7 |
| Auth | JWT (firebase/php-jwt) |

---

## Prerequisites

### For Docker (Option A)

| Tool | Notes |
|---|---|
| **Docker Desktop** | [Download](https://www.docker.com/products/docker-desktop/) — includes `docker` and `docker compose` |
| **Git** | [Download](https://git-scm.com/downloads) |

### For Local Dev (Option B) or Hybrid (Option C)

| Tool | Minimum Version | Notes |
|---|---|---|
| **PHP** | 8.2 | [Download](https://www.php.net/downloads) — needs `pdo_mysql`, `zip` extensions |
| **Composer** | 2.x | [Download](https://getcomposer.org/download/) |
| **Node.js** | 20.x | [Download](https://nodejs.org/) (includes `npm`) |
| **MySQL** | 8.0 | [Download](https://dev.mysql.com/downloads/) or use Docker (Option C) |
| **Redis** | 7.x | [Download](https://redis.io/download/) or use Docker (Option C) |
| **Git** | — | [Download](https://git-scm.com/downloads) |

---

## Option A — Docker (New System / No Dependencies)

This is the quickest way to get everything running with zero manual dependency installation.

### Step 1: Install Docker Desktop

1. Download from [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/)
2. Run the installer and follow the prompts
3. After install, launch Docker Desktop and wait for the engine to start (whale icon in system tray)
4. Verify:
   ```bash
   docker --version
   docker compose version
   ```

### Step 2: Clone the Repository

```bash
git clone <repository-url> teacher-guru
cd teacher-guru
```

### Step 3: Configure Environment (Optional)

The project works out-of-the-box with default values. If you need to change ports or secrets, create a `.env` file in the **project root** (same folder as `docker-compose.yml`):

```bash
# Example: customize ports and secrets
BACKEND_PORT=8080
FRONTEND_PORT=80
DB_PORT=3306
DB_PASSWORD=root
JWT_SECRET=your-secret-key-here
VITE_API_URL=http://localhost:8080/api
```

Available variables:

| Variable | Default | Description |
|---|---|---|
| `APP_ENV` | `production` | Application environment |
| `APP_DEBUG` | `false` | Enable debug mode |
| `BACKEND_PORT` | `8080` | Host port for backend API |
| `FRONTEND_PORT` | `80` | Host port for frontend SPA |
| `DB_PORT` | `3306` | Host port for MySQL |
| `DB_DATABASE` | `guru_to_globe` | MySQL database name |
| `DB_USERNAME` | `root` | MySQL user |
| `DB_PASSWORD` | `root` | MySQL password |
| `REDIS_PORT` | `6379` | Host port for Redis |
| `JWT_SECRET` | `your-secret-key-change-in-production` | JWT signing key |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | CORS origin for API requests |
| `VITE_API_URL` | `http://localhost:8080/api` | API URL used by frontend |

### Step 4: Start All Services

```bash
docker compose up -d
```

This launches four containers:

| Container | Port (Host) | Purpose |
|---|---|---|
| `guru-mysql` | 3306 | MySQL database |
| `guru-redis` | 6379 | Redis cache |
| `guru-backend` | 8080 | PHP API (Apache) |
| `guru-frontend` | 80 | React SPA (Nginx) |

First-time startup takes longer because Docker needs to download images and build the PHP/Node layers.

Check progress:

```bash
docker compose ps                     # shows status of all containers
docker compose logs -f backend        # watch backend build/output
```

Wait until all containers show `Up` or `Healthy`.

### Step 5: Run Database Migrations

```bash
docker compose exec backend php bin/migrate.php
```

This creates all required tables. You should see output like:

```
Migrated: 001_create_users_table.php
Migrated: 002_create_posts_table.php
...
Migration complete.
```

### Step 6: Seed Database (Optional)

```bash
docker compose exec backend php bin/seed.php
```

This populates the database with sample data.

### Step 7: Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost |
| Backend API | http://localhost:8080/api |
| API Health | http://localhost:8080/api/health (if endpoint exists) |

### Stopping

```bash
docker compose down          # stops and removes containers (data persists)
docker compose down -v       # stops and removes containers AND deletes DB volume
```

---

## Option B — Local Dev (Existing System)

Run everything on your host machine with your existing PHP, Node, MySQL, and Redis installations.

### Step 1: Clone the Repository

```bash
git clone <repository-url> teacher-guru
cd teacher-guru
```

### Step 2: Start MySQL & Redis

Make sure both services are running. How you do this depends on your setup:

**Windows (XAMPP/WAMP):**
- Start MySQL from the XAMPP/WAMP control panel
- Install Redis via [ Memurai](https://www.memurai.com/) (Windows-compatible Redis) or WSL

**Linux/macOS:**
```bash
# macOS (Homebrew)
brew services start mysql
brew services start redis

# Ubuntu/Debian
sudo systemctl start mysql
sudo systemctl start redis-server
```

### Step 3: Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` to match your local setup:

```env
APP_ENV=local
APP_DEBUG=true

DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=guru_to_globe
DB_USERNAME=root
DB_PASSWORD=root          # change to your MySQL root password

JWT_SECRET=your-local-dev-secret-key

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Create the database (if it doesn't exist):

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS guru_to_globe;"
```

### Step 4: Install Backend Dependencies & Run Migrations

```bash
cd backend
composer install
php bin/migrate.php
php bin/seed.php          # optional
```

### Step 5: Start the Backend Server

```bash
cd backend
php -S localhost:8080 -t public
```

The API is now live at http://localhost:8080/api.

### Step 6: Configure & Start the Frontend

```bash
cd frontend
```

Check `frontend/.env` — it should point to your backend:

```env
VITE_API_URL=http://localhost:8080/api
```

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The frontend is now live at http://localhost:5173 (Vite's default port).

### Step 7: Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080/api |

### Stopping

```bash
# Frontend: Ctrl+C in the terminal where npm run dev is running
# Backend:  Ctrl+C in the terminal where php -S is running
# MySQL/Redis: stop via your system service manager
```

---

## Option C — Hybrid (Docker Infra + Local Dev)

The fastest development workflow. Use Docker for MySQL and Redis (no local install needed), but run PHP and the Vite dev server natively for instant hot-reload.

### Step 1: Start Infrastructure via Docker

```bash
docker compose up -d mysql redis
```

This starts only the database and cache containers.

### Step 2: Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` — the DB and Redis hosts should point to Docker:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

The Docker containers expose MySQL on `127.0.0.1:3306` and Redis on `127.0.0.1:6379`, so your local PHP can reach them.

### Step 3: Install & Run Backend Locally

```bash
cd backend
composer install
php bin/migrate.php
php bin/seed.php
php -S localhost:8080 -t public
```

### Step 4: Install & Run Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

### Step 5: Work

- Frontend at http://localhost:5173 — Vite HMR updates on file save instantly
- Backend at http://localhost:8080/api — PHP changes are picked up immediately (no rebuild step)

---

## Windows Control Center

The project includes a **terminal-based control panel** (`control-center.cmd`) that lets you manage all services from one place.

### Usage

```bash
# From the project root:
control-center.cmd
```

### Menu Options

```
  START / STOP            DOCKER
  [1] Start All           [4] Start MySQL + Redis
  [2] Stop All            [5] Stop MySQL + Redis
  [3] Restart All

  PHP BACKEND             FRONTEND
  [6] Start / [7] Stop    [a] Start / [b] Stop
  [8] Run Migrations
  [9] Seed Database

  [s] Refresh Status      [o] Open Browser      [x] Exit
```

Key [1] to start everything at once (Docker MySQL/Redis + local PHP + local frontend).

### How It Works

The script:
- Uses `docker compose` to start/stop MySQL and Redis containers
- Launches the PHP built-in server (`php -S localhost:8080`) as a background process
- Launches `npm run dev` for the frontend as a background process
- Tracks running processes by listening TCP ports (3306, 6379, 8080, 5173)

---

## Common Commands

| Action | Docker (Option A) | Local (Option B) |
|---|---|---|
| **Start all** | `docker compose up -d` | `control-center.cmd` [1] |
| **Stop all** | `docker compose down` | `control-center.cmd` [2] |
| **View logs** | `docker compose logs -f [service]` | N/A (terminal output) |
| **Run migrations** | `docker compose exec backend php bin/migrate.php` | `php bin/migrate.php` |
| **Seed database** | `docker compose exec backend php bin/seed.php` | `php bin/seed.php` |
| **Run backend tests** | `docker compose exec backend vendor/bin/phpunit` | `cd backend && php vendor/bin/phpunit` |
| **Run frontend tests** | `docker compose exec frontend npm test` | `cd frontend && npm test` |
| **Lint backend** | `docker compose exec backend vendor/bin/phpcs src/` | `cd backend && composer lint` |
| **Lint frontend** | `docker compose exec frontend npm run lint` | `cd frontend && npm run lint` |
| **Build frontend** | (automatic in Dockerfile) | `cd frontend && npm run build` |
| **Rebuild after code changes** | `docker compose up -d --build` | N/A (just restart the service) |
| **Open bash in container** | `docker compose exec [service] bash` | N/A |
| **Wipe DB volume** | `docker compose down -v` | Drop & recreate MySQL database |

---

## Troubleshooting

### Port already in use

If Docker complains that a port is already bound (e.g., port 80 for frontend):

1. Stop whatever is using the port, OR
2. Change the host port in your project-root `.env` file:
   ```bash
   FRONTEND_PORT=3000     # use port 3000 instead of 80
   BACKEND_PORT=8081      # use port 8081 instead of 8080
   ```
3. Then `docker compose up -d` again

To find what's using a port on Windows:
```bash
netstat -ano | findstr :80
```

### MySQL connection refused

**Docker (Option A):**
```bash
# Check if MySQL is healthy
docker compose ps mysql
# Wait for initialization (may take 30s on first run)
docker compose logs mysql
```

**Local (Option B):**
- Verify MySQL is running: `mysql -u root -p -e "SELECT 1"`
- Check host/port/password in `backend/.env`
- Make sure the database exists: `mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS guru_to_globe;"`

### PHP extension errors

If `composer install` or `php bin/migrate.php` complains about missing extensions:

```bash
# Check which extensions are loaded
php -m

# Install missing extensions (Windows — uncomment in php.ini):
#   extension=pdo_mysql
#   extension=zip
#   extension=mbstring

# macOS (Homebrew):
#   brew install php@8.2

# Ubuntu/Debian:
#   sudo apt install php8.2-mysql php8.2-zip php8.2-mbstring
```

### CORS errors in browser

If the frontend can't reach the API, check:
- `frontend/.env` has the correct `VITE_API_URL`
- `backend/.env` has the correct `CORS_ALLOWED_ORIGINS` (should include `http://localhost:5173` for local dev or `http://localhost` for Docker)
- The backend server is actually running on the expected port

### Docker build fails

```bash
# Rebuild from scratch (no cache)
docker compose build --no-cache

# Check Docker Desktop resources (Settings → Resources)
# Allocate at least 4GB RAM and 2 CPUs
```

### Windows-specific: PHP not recognized

Add PHP to your system PATH:
1. Find where PHP is installed (e.g., `C:\php`)
2. Search "Environment Variables" in Start
3. Edit `Path` under "System variables"
4. Add the PHP directory
5. Restart your terminal

---

## Project Structure

```
teacher-guru/
├── backend/
│   ├── bin/              # CLI scripts (migrate, seed)
│   ├── public/           # Web root (index.php entry point)
│   ├── src/              # Application code
│   │   ├── Database/     # Migrations, models
│   │   ├── Middleware/   # JWT, CORS, etc.
│   │   ├── Modules/      # Feature modules
│   │   ├── Shared/       # Helpers, utilities
│   │   └── routes.php    # API route definitions
│   ├── tests/            # PHPUnit tests
│   ├── vendor/           # Composer dependencies
│   ├── composer.json
│   └── Dockerfile
├── frontend/
│   ├── src/              # React application code
│   │   ├── app/          # App shell, layouts
│   │   ├── features/     # Feature modules
│   │   └── store/        # Zustand state stores
│   ├── public/           # Static assets
│   ├── dist/             # Built output (after npm run build)
│   ├── nginx.conf        # Nginx config for production
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
├── docker-compose.yml    # Multi-service orchestration
├── control-center.cmd    # Windows control panel
└── INSTALLER.md          # This file
```
