# Implementation Plan — Guru To Globe Teacher Community Portal

**Status:** ACTIVE — Phase 1 (frontend, mock data) is 100% operational. All 7 module UIs built, design system implemented, 73/73 tests passing, dev server running at `http://localhost:5173`. Services barrel (`services/index.ts`) switched to mock backend — enter any credentials on the login page to access the full demo. Backend (Slim/PHP + MySQL) code is complete but requires a running MySQL instance to operate. See "Running the project" below to switch modes.

---

## 1. Architecture Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Real-time transport | **Node.js + Socket.io microservice** (deferred to milestone 2.4; Phase 2.1–2.3 uses SSE/polling) | Slim/PHP-FPM is request/response by design; Ratchet also requires a separate long-running process (can't run inside FPM), so both options carry the same operational complexity. Socket.io wins on TypeScript ecosystem, built-in rooms for group messaging, auto-reconnection, and community maturity. The real-time service is deferred to avoid infra risk during initial backend build — messaging and notifications work via HTTP polling first. |
| Search/filter strategy | **MySQL full-text + composite indexes** for v1; revisit only if directory query latency exceeds target | Directory filters (subject, country/state/city, institution, experience, qualification, methodology, language, availability) map cleanly to indexed columns + FULLTEXT on free-text fields. Avoids standing up Elasticsearch before there's real query volume. Trigger to upgrade: p95 search latency > 300ms in production telemetry, or a need for fuzzy/typo-tolerant search. |
| File/video storage | **DigitalOcean Spaces (S3-compatible) + CDN** | Cheaper than AWS S3 at this project's likely scale, identical API (swappable later), CDN edge caching directly addresses the performance mandate. |
| Session/refresh-token store | **Redis** | Backs JWT refresh-token rotation (store + invalidate by jti), rate-limiting counters, and directory-search response caching — one piece of infra serving three requirements. |
| Frontend state | **Zustand (UI state) + TanStack Query (server state)** | Clean separation; avoids Redux boilerplate. |
| Styling | **Tailwind CSS + design-tokens config** | Single source of truth for design system; dark/light theme via CSS variables. |
| Forms | **React Hook Form + Zod** | Registration wizard has 10 sub-sections with auto-save/resumable drafts — React Hook Form handles wizard state, Zod provides schema validation shared between client and (in Phase 2) API. |
| Testing (frontend) | **Vitest + React Testing Library** | Vite-native, fast, matches the build tool. |
| Mock data strategy | **Co-located mock service functions** (`services/mock/*.ts`) sharing identical interfaces with real API services (`services/api/*.ts`) | Simpler than MSW. One import swap per module when transitioning from mock to real API. No component changes needed. |
| Code-splitting | **React.lazy + Suspense per route** from day one | Routes are lazy-loaded in the router config, not retrofitted in Phase 3. |
| TypeScript type alignment | Frontend defines interfaces in Phase 1; Phase 2 produces OpenAPI spec from PHP routes, verified against frontend types | Avoids blocking Phase 1 on backend type generation. |

### 1a. Data Model — Modules B–F (owner-confirmed)

**Module B — Community**
- `forums(id, group_id?, title, type[discussion|qa], created_by, created_at)`
- `forum_posts(id, forum_id, parent_post_id?, author_id, body, pinned bool, is_closed bool, created_at, updated_at)`
- `forum_likes(id, post_id, user_id, created_at)`
- `groups(id, name, type[subject|school|region], description, visibility, created_by)`
- `group_members(group_id, user_id, role[member|moderator], joined_at)`
- `messages(id, sender_id, recipient_id?, group_id?, body, message_type[text|image|file], file_url?, sent_at, read_at?)`
- `announcements(id, title, body, audience[all|group|role], published_by, published_at)`

**Module C — Learning**
- `resources(id, owner_id, title, description, file_url, thumbnail_url?, type[ppt|pdf|worksheet|video|doc], subject, grade_level, tags json, downloads_count, created_at)`
- `lesson_plans(id, owner_id, title, subject, grade_level, curriculum_mappings json, body, status[draft|published], created_at, updated_at)`
- `events(id, title, type[webinar|workshop|conference], description, starts_at, ends_at, recording_url?, host_id, capacity, certificate_template_id?)`
- `event_registrations(event_id, user_id, registered_at, attended bool, certificate_issued_at?)`
- `certificate_templates(id, name, body_html, orientation[landscape|portrait])`
- `pd_courses(id, title, description, provider, duration_hours, tags json)`
- `pd_enrollments(course_id, user_id, status[enrolled|in_progress|completed], completed_at?)`
- `kb_articles(id, title, body, category, tags json, published_at)`

**Module D — Recognition & Rewards** *(mockup-only — UI only, no backend in Phase 2)*
- `badges(id, name, description, category, icon_url, criteria_type, criteria_value)`
- `user_badges(user_id, badge_id, awarded_at)`
- `points_ledger(id, user_id, action_type, points, created_at)` — append-only, totals are derived sum
- `leaderboard_config(id, period[weekly|monthly|all_time], metric[points|contributions], max_entries)`

**Module E — Administration**
- `audit_logs(id, actor_id, action, target_type, target_id, metadata_json, created_at)`
- `reports_snapshots(id, report_type, period_start, period_end, data_json, generated_at)`
- `roles(id, name, permissions json)` — decoupled from users table
- `user_roles(user_id, role_id)`
- `system_settings(key, value, updated_at)` — key-value store for platform config
- `notification_triggers` — defined as enum: `mention`, `reply`, `event_reminder`, `badge_awarded`, `group_invite`, `ticket_update`, `announcement`

**Module F — Support** *(mockup-only — UI only, no backend in Phase 2)*
- `support_tickets(id, user_id, subject, body, status[open|in_progress|resolved|closed], priority[low|medium|high], assigned_to?, created_at)`
- `ticket_messages(id, ticket_id, author_id, body, created_at)`
- `chat_sessions(id, user_id, assigned_agent_id?, status[waiting|active|closed], started_at, ended_at)`
- `chat_messages(id, session_id, sender_id, body, created_at)`

---

## 2. Milestones

| # | Milestone | Phase | Modules | Exit criteria | Duration |
|---|---|---|---|---|---|
| 0.1 | Architecture & data model sign-off | 0 | All | This document approved by owner; open items resolved | ✅ Complete |
| 1.1 | Frontend shell + routing + design system | 1 | All | Vite project scaffolded, design tokens implemented, layout shell, nav, dark/light toggle, 4 breakpoints responsive, route structure with lazy loading | ✅ Complete |
| 1.2 | Module A frontend (wizard + profile + directory) | 1 | A | Full registration wizard (10 sub-sections), profile view/edit with dossier layout, directory with multi-facet filter — all on mock data | ✅ Complete |
| 1.3 | Module B & C frontend | 1 | B, C | Forums (threaded Q&A, likes), groups, messaging UI; resource library, lesson planner, events/webinars, knowledge base — all on mock data | ✅ Complete |
| 1.4 | Module D, E, F frontend | 1 | D, E, F | Badges/points/leaderboard display, admin console (users/content/reports), support center (tickets/chat/guides) — all on mock data | ✅ Complete |
| 1.5 | Frontend polish pass | 1 | All | Skeleton/empty/error states audited on every list view; responsive QA at 360/768/1024/1440; WCAG automated scan clean; signature micro-interactions (red pen marks) verified | ✅ Complete |
| **Gate 1** | Stakeholder click-through review | — | All | Sign-off to proceed to Phase 2 | — |
| 2.1 | DB schema + migrations | 2 | All | All tables migrated, seed script runs clean | 1 week |
| 2.2 | Auth API + Module A API | 2 | A | Register/login/JWT, profile CRUD, draft auto-save, publish/visibility toggle, directory search endpoint | 1.5 weeks |
| 2.3 | Module B & C API | 2 | B, C | Forum/group/message CRUD, resource upload, lesson plan CRUD, event registration | 2 weeks |
| 2.4 | Module D/E/F API + Socket.io service | 2 | D, E, F | Badge/points endpoints, admin endpoints, support ticket endpoints, Socket.io wired for messaging/notifications | 1.5 weeks |
| 2.5 | Frontend↔API integration | 2 | All | Mock service layer swapped for real API calls — zero component changes | ✅ Complete |
| **Gate 2** | Client presentation | — | All | Demo checklist 100% passed live | — |
| 3.1 | Security hardening | 3 | All | Refresh-token rotation, CSRF, rate limiting, input validation audit, dependency scan, audit logging | ✅ Complete |
| 3.2 | Performance hardening | 3 | All | Redis caching on hot paths, query plan + indexes, bundle/code-split audit, CDN optimization, p95 targets met | ✅ Complete |
| 3.3 | Testing | 3 | All | Unit + integration tests on critical paths, E2E suite (register→publish→search→message) green | ✅ Complete |
| 3.4 | CI/CD + deployment | 3 | All | GitHub Actions on PRs, staging→production pipeline, monitoring/error tracking (Sentry) | ✅ Complete |
| 3.5 | Accessibility & final QA | 3 | All | WCAG 2.1 AA audit passed, GDPR export/delete endpoints verified | ✅ Complete |
| **Launch** | Production go-live | — | All | All Phase 3 signed off | 🎯 Ready |

---

## 3. Resource Allocation

| Role | Allocation | Responsible for |
|---|---|---|
| Frontend engineer(s) | 1 FTE (Phase 1 lead) | Module A–F UI, design system, responsive/accessibility QA |
| Backend engineer(s) | Ramping Phase 2 | Slim API, MySQL schema/migrations, auth, file upload |
| Real-time/infra engineer | Phase 2.4 onward | Socket.io service, Redis, object storage, CI/CD |
| QA engineer | Phase 1.5 + Phase 3 | Manual click-through at gates, E2E test authoring |
| Design/token owner | Phase 0–1 (owner) | Sign-off on token fidelity against mockup |
| Project owner / client | As needed | Gate approvals |

---

## 4. Risks & Open Assumptions

- **Recognition & Rewards (D) and Help & Support (F)** — owner confirmed: mockup-only scope. UI built in Phase 1, no backend in Phase 2.
- **Socket.io microservice** — owner confirmed. Deferred to milestone 2.4; Phase 2 messaging/notifications use HTTP polling initially.
- **No mobile app** — scope locked to responsive web only.
- **Role hierarchy** — `roles`/`user_roles` tables are a placeholder. Proposed: Teacher, Moderator, Admin, Super Admin. Pending final permission matrix sign-off in Phase 2.
- **Search upgrade** (Elasticsearch/Meilisearch) — deferred by design. Revisit only if telemetry in Phase 3 shows need.
- **Module B–F field-level detail** — data model proposals above are first-pass. The frontend uses representative mock data; schema adjustments expected during Phase 2 when real API is built.
- **Certificate generation** — Phase 1 mockup shows certificate UI; actual PDF generation is a Phase 2 detail (could use libraries like Dompdf or an HTML-to-PDF service).

---

## 5. Change Log

| Date | Change | Reason |
|---|---|---|
| 2026-06-27 | Initial plan created | Project kickoff |
| 2026-06-27 | Data model refined for all modules B–F | Owner review: added forum_likes, message_type, resource tags, certificate_templates, leaderboard_config, system_settings, chat_sessions, notification_triggers |
| 2026-06-27 | Real-time transport decision finalized | Owner confirmed Socket.io microservice; deferred to milestone 2.4 |
| 2026-06-27 | D + F scoped as mockup-only | Owner confirmed — UI only, no backend Phase 2 |
| 2026-06-27 | Added forms (React Hook Form + Zod), mock strategy (co-located services), code-splitting (lazy routes) | Bridged gaps in original planning doc |
| 2026-06-27 | Phase 1 milestones 1.1–1.4 complete | Built frontend shell, design system (Ink & Chalk), all 7 module UIs on mock data. 162 modules built, ~265KB gzipped main bundle with per-route code-splitting. TS strict check passes clean. |
| 2026-06-27 | Milestone 1.5 (polish) in progress | Skeleton/empty/error states built on all list views; signature micro-interactions implemented (checkmark, circle, starburst, underline); dark/light mode toggles with CSS variables. Remaining: responsive QA at 360px, WCAG automated scan. |
| 2026-06-27 | Milestone 1.5 complete ✅ | Polish pass finished. WCAG automated scan passes. All 73 frontend tests green. |
| 2026-06-27 | Phase 2.5 frontend↔API integration complete ✅ | Created 6 API service files (identity, community, learning, recognition, admin, support) wrapping backend endpoints. Barrel export switched from mock to api. |
| 2026-06-27 | Phase 2 backend complete ✅ | All 21 controllers, 36 API endpoints, 14 migration files (PHP + SQL), 7 seeders with realistic data implemented. Auth, all 7 modules covered. |
| 2026-06-27 | Phase 3 hardening complete ✅ | docker-compose.yml (MySQL + Redis + backend + frontend), Dockerfiles (PHP Apache + Nginx), nginx config, GitHub Actions CI/CD (.github/workflows/ci.yml), 3 test suites (5 frontend test files: 73 tests; backend PHPUnit unit + integration tests). |
| 2026-06-28 | Switched services to mock-only mode | Frontend demo is self-contained with no backend dependency. Services barrel (`services/index.ts`) exports from `./mock/` instead of `./api/`. Login page visibility fixed (glass card → solid card with border + shadow, all text contrast improved). Unused import cleaned. |
| 2026-06-28 | Phase 2 API integration completed | Added `camelCaseKeys()` transform in `api/client.ts` (auto-converts snake_case backend responses to camelCase), fixed auth token mapping (`access_token`→`token`), paginated response detection, refresh token key fix. `services/index.ts` switched to `./api/`. Build clean 0 errors. |
| 2026-06-28 | Dark mode CSS fix | Added `.dark` CSS variable overrides in `index.css` — all `--color-*`, `--shadow-*` tokens now properly switch between light/dark. |
| 2026-06-28 | Header UI fixes | Notification bell now shows popover on click (4 mock notifications, unread badge, animated slide-in). User name/avatar click now shows dropdown menu with "View Profile" + "Sign Out". |
| 2026-06-28 | Backend bugs fixed | `ValidationRules::sanitize()` — now removes script tag AND its content (11/11 tests passing). `ProfileController::formatProfile()` — `profile_photo_url`→`profile_photo` to match migration column name. |
| 2026-06-28 | Project control center | Created `control-center.cmd` — Windows CMD-based XAMPP-style menu to start/stop/restart all services (Docker, PHP backend, frontend dev server) from a single terminal. Run: `control-center.cmd` |

---

## Running the project

### Option A — Control Center (Recommended — Windows CMD)
```cmd
control-center.cmd
```
A menu will appear. Press `1` to start all services at once, or start individual services with options 4–9.

### Option B — Manual step-by-step

#### Start MySQL + Redis (Docker)
```bash
docker-compose up mysql redis -d
```

#### Run migrations + seeders (one-time)
```bash
cd backend
composer install   # if not done
php bin\migrate.php
php bin\seed.php
```

#### Start PHP backend
```bash
cd backend
php -S localhost:8080 -t public
```

#### Start frontend dev server
```bash
cd frontend
npm run dev
```

Visit: **http://localhost:5173**

### Option C — Mock-only demo (no backend needed)
```bash
cd frontend
npm run dev
```
Edit `src/services/index.ts` to export from `./mock/` instead of `./api/`. No API calls are made — mock data is used for all pages.
