# Guru To Globe — Teacher Community Portal
## Consolidated Final Project Requirements Specification

**Document purpose:** This document reconciles four source materials provided into a single source of truth:
1. `Functional Requirements` slide — 4-category feature map (User Management, Community, Learning, Administration)
2. `Teacher Community Portal` slide — tagline + flat feature list
3. `Teacher Community Portal` visual mockup — 14-block feature grid with icons and one-line descriptions
4. `guru_to_globe_requirements.pdf` — detailed functional spec for the Registration/Profile/Directory module (PHP/MySQL/Slim/React)

The PDF is the only source with field-level detail, and it covers one module deeply (Identity & Profile). The slides/mockup describe the *rest* of the platform at a feature-name level only. This document merges both into one coherent module map and explicitly flags where detail is assumed rather than specified, so nothing is silently invented without being visible to you.

---

## 1. Strategic Context

Guru To Globe is shifting from a **student–tutor listing site** into a **professional teacher networking and knowledge-sharing platform** — explicitly described in the source PDF as "similar to LinkedIn" for educators. Tagline across all three slide assets: **Connect • Collaborate • Share • Grow.**

---

## 2. Reconciled Module Map

Cross-referencing all four sources into one taxonomy. Each module lists the *specific fields/features* where the PDF gave detail, and the *feature names only* where only the slides/mockup mentioned them (marked **[needs detailing]**).

### Module A — Identity & Professional Profile *(fully specified — source: PDF)*
The most mature part of the spec. This is the registration wizard + profile system.

| Sub-section | Fields |
|---|---|
| Basic Information | Full Name, Profile Photo, Gender, DOB, Country/State/City, Nationality, Languages Known, Mobile, Email + Password, LinkedIn URL, Personal Website, Social Links (optional) |
| Professional Information | Designation, Institution, Department, Total Teaching Experience, Industry Experience, Areas of Expertise, Subjects Taught, Grades/Levels Taught, Employment Status |
| Educational Qualifications *(repeatable)* | Degree, Specialization, Institution, University, Year of Completion, Grade/Percentage |
| Teaching Methodology | Teaching Philosophy, Methodologies Used, Digital Tools, AI Tools, LMS Platforms, Online Teaching Experience, Classroom Management Techniques, Assessment Methods |
| Research & Publications *(repeatable)* | Title, Journal, Year, DOI, Research Area, Publication URL |
| Sponsored Projects & Grants *(repeatable)* | Title, Funding Agency, Amount, Duration, Role, Description, Status |
| Certifications *(repeatable)* | Name, Issuer, Issue Date, Expiry Date, Certificate File |
| Awards & Achievements *(repeatable)* | Name, Organization, Year, Description |
| Professional Memberships *(repeatable)* | Org Name, Membership No., Type, Validity |
| Introduction Video | YouTube URL, Vimeo URL, Direct Upload |

**Profile lifecycle:** Draft → Published, with auto-save (interval checkpointing during active editing) and resumable multi-session drafts.

**Profile view:** LinkedIn-style dashboard — Header/Hero, Summary, Experience Ledger, Education Portfolio, Publications, Grants, Certifications, Awards, Memberships, Methodology Block, Video Showcase, Secure Contact Info.

**Visibility control:** Private (owner-only, de-indexed) vs Published (globally indexed, SEO canonical URL `gurutoglobe.com/profile/{username}`).

**Teacher Directory:** Filterable public search — Subject, Country, State, City, Institution, Years of Experience, Highest Qualification, Research Specialization, Teaching Methodology, Language Proficiency, Current Availability.

### Module B — Community **[needs detailing]**
*Sources: Slide 1 ("Discussions, Groups, Messaging, Announcements"), Slide 2 ("Community discussions & forums", "Groups & subject communities", "Messaging & notifications"), Mockup ("Community & Discussion" — ask questions/share ideas; "Groups & Communities" — subject-wise/school-wise/regional; "Messaging" — private or group, instant)*
- Discussion forums (threaded Q&A, likes/comments — visible in mockup screenshot mock UI)
- Subject-wise, school-wise, and regional groups/communities
- Private 1:1 and group messaging
- Platform-wide announcements (notices, circulars, education news — per mockup)

### Module C — Learning **[partially detailed]**
*Sources: Slide 1 ("Resources, Lesson Plans, Webinars, Knowledge Base"), Slide 2 ("Resource sharing (PPTs, PDFs, worksheets)", "Lesson planning", "Events & webinars", "Professional development"), Mockup ("Resource Sharing" — lesson plans/PPTs/worksheets/videos; "Lesson Planning" — plan lessons, map curriculum, teaching strategies; "Events & Webinars" — discover/register/attend/get certificates; "Professional Development" — courses/training/certifications; "Knowledge Base" — guides/best practices/FAQs/policy docs)*
- Resource library: upload/share/download PPTs, PDFs, worksheets, videos
- Lesson plan builder with curriculum mapping
- Events & webinar discovery, registration, attendance tracking, certificate issuance
- Professional development course/training catalog with certification tracking
- Searchable knowledge base (guides, FAQs, policy documents)

### Module D — Recognition & Rewards **[mockup-only, lightly specified]**
*Source: Mockup only — "Earn badges, points and certificates for your contributions"*
- Badges, points, contribution-based certificates/leaderboards

### Module E — Administration **[partially detailed]**
*Sources: Slide 1 ("Reports, Content Mgmt, Security, Notifications"), Slide 2 ("Reports & analytics", "Administration & security"), Mockup ("Reports & Analytics" — community engagement/downloads/activity insights; "Administration" — manage users/content/events/system settings; "Security & Privacy" — authentication/role-based access/data protection; "Notifications" — real-time alerts for mentions/replies/events/updates)*
- Admin console: user management, content moderation, event/system settings
- Reports & analytics dashboard (engagement, downloads, activity)
- Role-based access control (admin roles distinct from teacher roles per Module A's "Roles" field)
- Real-time notification system (mentions, replies, events, updates)

### Module F — Help & Support **[mockup-only]**
*Source: Mockup only — "Get help through support tickets, live chat and detailed guides"*
- Support ticketing, live chat, help guides

---

## 3. Cross-Cutting Non-Functional Requirements (Client Mandates)

These four standards apply across **every** module above, not as optional polish:

1. **High-speed performance** — minimal latency, efficient rendering, fast API responses, lazy loading, code splitting, query optimization.
2. **High data security** — E2E encryption in transit/at rest where applicable, OAuth 2.0 / JWT with refresh-token rotation, input validation, SQLi/XSS/CSRF protection, rate limiting, audit logging, GDPR/CCPA-aware data handling.
3. **Super smooth UI/UX** — animation/micro-interactions, skeleton loaders, seamless transitions, full responsive breakpoints, WCAG 2.1 AA accessibility.
4. **Enhanced professional appearance** — premium design system (color, type, spacing, components), dark/light mode, enterprise-grade visual polish.

## 4. Confirmed Technology Stack

Per the PDF (Module A is the authoritative, client-approved spec):
- **Backend:** PHP, Slim Framework 4.14, MySQL
- **Frontend:** React.js

This stack must be honored for Module A. The Master Prompt (companion document) extends it with the minimum supplementary services needed to satisfy Modules B–F and the four non-functional mandates (e.g., caching layer, search indexing, real-time messaging transport, object storage) — each justified rather than swapped wholesale.

## 5. Assumptions & Open Items (flagged, not silently resolved)

- Modules B–F lack field-level/data-model detail comparable to Module A. The Master Prompt instructs the build AI to draft a clarifying data model proposal for these modules during planning rather than guessing schemas outright.
- Recognition & Rewards (badges/points) and Help & Support (tickets/live chat) appear **only** in the visual mockup, not in either text slide or the PDF — treat as lower-confidence/lower-priority scope pending client confirmation.
- No explicit mention of mobile app — scope is web platform only, per the PDF's "Target Architecture: Web Platform."
- No specified user roles beyond "Roles" appearing as a field name in Module A and "role-based access" in Administration — exact role hierarchy (Teacher / Moderator / Admin / Super Admin, etc.) is left to the implementation team to propose in the implementation plan.
