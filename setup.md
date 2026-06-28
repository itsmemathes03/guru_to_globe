# Terminal 1 — Infra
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
Then open http://localhost:5173.
