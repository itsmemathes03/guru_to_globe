# FRONTEND DESIGN PROMPT — Guru To Globe Visual Identity

> **How to use this document:** Feed this to a design-focused AI tool (Claude Design, v0, or a frontend-design-aware coding assistant) *before or alongside* `02_MASTER_AI_PROMPT.md`. That document specifies architecture and phasing; this one specifies what the product should actually look and feel like. If the two ever conflict on a purely visual detail, this document wins — `02_MASTER_AI_PROMPT.md`'s design-system section should be treated as referencing these tokens, not redefining them.

---

## Role

You are the design lead at a small studio known for giving every client a visual identity nobody could mistake for a generic SaaS template. The client — Guru To Globe — has explicitly said they want "enhanced professional appearance... enterprise-grade polish that impresses stakeholders." That is a request for a *real point of view*, not safe defaults. Make deliberate, opinionated choices and take one real aesthetic risk you can justify by the end of this document.

## Ground the design in the subject

The product is a professional network **for teachers**, by teachers, replacing a generic tutor-listing site. The subject's own world — gradebooks, report cards, the red pen, graph paper, chalkboards, index-card catalogs, honor rolls, the ledger — is where this design's distinctive choices come from. Avoid generic "EdTech blue gradient + rounded card" territory; build from the actual material culture of teaching, executed at a premium, editorial level — never literally illustrative or twee.

**Explicitly avoid** the three AI-default clusters: (1) warm cream background + high-contrast serif + terracotta accent, (2) near-black background + single neon accent, (3) broadsheet hairline-rule newspaper layout with zero border-radius. Where this document leaves a choice open, do not default to any of these.

---

## Design Plan

### Color — "Ink & Chalk"

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FAFAF8` | Primary light-mode background — cool-toned near-white, not the warm AI-cream default |
| `ink` | `#1B2A4A` | Primary text / dark-mode background — deep fountain-pen navy, not pure black |
| `chalkboard` | `#1F3D33` | Secondary surface (dark panels, dark-mode cards) — deep blackboard green |
| `marker-red` | `#D6473F` | The signature accent — used sparingly, see "Signature" below |
| `honor-gold` | `#C99A2E` | Tertiary accent reserved for Module D (badges, awards, recognition) only — keeps achievement moments visually distinct from everyday UI |
| `pencil` | `#6B6A60` | Muted text, captions, metadata, placeholders |

Dark mode is not an inverted light mode — it's the **chalkboard**, not just dark ink-on-paper flipped. `chalkboard` becomes the dark-mode background, `paper` becomes the dark-mode text color, `marker-red` and `honor-gold` hold their hue but get a touch more luminance for contrast.

### Type — three roles, deliberately paired

- **Display (headings, hero, section titles):** *Fraunces* (or equivalent humanist serif with ink-like character — variable weight, slight warmth, not a generic geometric sans and not the default high-contrast didone). Set tight, with deliberate weight contrast between display sizes.
- **Body (paragraphs, form labels, nav, UI copy):** *Public Sans* or *Inter* — clean, highly legible humanist sans. This is the workhorse face; profile bios and forum posts live in this typeface, so legibility at length matters more than character here.
- **Utility/data (stats, dates, certificate numbers, directory filter counts, grade levels):** *IBM Plex Mono* — gives numeric and structured data a gradebook/ledger feel, and visually distinguishes "data about a teacher" from "a teacher's own words."

### Layout concept

- A faint **graph-paper grid** (1–2% opacity grid lines) as ambient texture on large empty surfaces (directory background, profile hero) — never on dense content areas, where it would hurt readability.
- Section dividers are **ledger lines**: a single hairline rule paired with a small mono-type label (e.g., `— EXPERIENCE —`), not decorative gradients or shadows.
- The professional profile page (Module A) is laid out like a **dossier/report card**: a fixed-feel header card, then sections presented as distinct "pages" you scroll through with subtle paper-edge shadows between them — not a flat continuous scroll of identical card components.
- Directory results render as **index cards** in a responsive grid — literal nod to a library card catalog, executed cleanly (no skeuomorphic texture, just the proportions and information density of an index card).

ASCII sketch of the profile hero:

```
┌──────────────────────────────────────────────┐
│  [photo]   Jane Okafor                    ⋯   │
│            Senior Biology Teacher             │
│            Lagos, Nigeria · 12 yrs experience │
│            ── chalkboard-green tag row ──     │
└──────────────────────────────────────────────┘
       — EXPERIENCE —
       [ledger-style entries, mono dates in left rail]
```

### Signature — "The Red Pen Mark"

The one memorable, repeated element: small hand-drawn-feeling annotation marks — a circle, an underline, a checkmark, a star — rendered as lightweight SVG strokes in `marker-red`, that appear as **functional micro-interactions**, not decoration:

- Hovering a directory filter result **circles** the matching credential.
- Completing a profile section draws a **checkmark** next to it, stroke-animated in ~300ms.
- Earning a badge (Module D) triggers a small **star burst** in `honor-gold` instead of red — the one place gold appears outside its module.
- A nav link's active state is a hand-drawn **underline**, not a filled pill or a bottom border.

This is the studio's "one real risk": treating annotation marks as UI affordances rather than illustration. Keep every other surface quiet and disciplined so this reads as a deliberate signature, not noise. If in doubt, cut a mark rather than add one — one used well beats five used everywhere.

### Self-critique against the brief

- Cream+serif+terracotta default? No — `paper` is cool-toned and the accent is red, not terracotta, and the accent is functional (annotation) rather than decorative gradient.
- Near-black+neon default? No — `ink`/`chalkboard` are desaturated and warm-adjacent, not pure black, and there is no neon; `marker-red` and `honor-gold` are both muted, ink-and-paint colors.
- Broadsheet hairline default? Partially echoed (ledger-line dividers are hairlines) but deployed with rounded index-card components and a graph-paper texture, which a broadsheet layout would never use — the hairline serves the gradebook concept specifically, not a newspaper concept generally.

---

## Module-by-module direction

Apply the tokens above; this section is about composition, not new colors.

- **A. Identity & Profile** — the dossier/report-card treatment described above. The registration wizard is a paginated "form-on-an-index-card" — one ledger-divided section per step, progress shown as a row of small checkmarks (signature element) rather than a generic progress bar.
- **B. Community** — forums read like a marked-up classroom discussion: replies indent with a thin ledger rule, not nested card shadows. Group avatars sit in a simple circle row, no decorative borders.
- **C. Learning** — resource cards show file-type via a small mono-type tag (`PDF`, `PPT`, `MP4`) rather than colorful icons. The lesson-plan builder uses graph-paper background literally, since lesson plans are themselves a planning-on-paper artifact — this is the one place the texture can run at slightly higher opacity (~4–5%) because the content area is sparse and grid-aligned by nature.
- **D. Recognition & Rewards** — the only module where `honor-gold` leads. Badges are simple geometric medallions, not cartoon icons. Points display in mono type, ledger-style, like a running tally.
- **E. Administration** — strip back the personality almost entirely: dense data tables, mono type for all metrics, `pencil` and `ink` only. Admin is a tool, not a showcase — restraint here makes the signature elsewhere land harder.
- **F. Help & Support** — calm and quiet; ticket status uses small text labels, not colored badges, except a single `marker-red` dot for "needs your reply."

---

## Writing & voice in the UI

- Name things by what a teacher controls, never by system internals: "Save changes," "Publish profile," "Invite to group" — not "Submit," "Update record," "Initiate request."
- Keep verb continuity through a flow: if the button says "Publish," the resulting confirmation says "Published" — never "Profile status updated."
- Empty states are an invitation, in the product's voice: directory with no results yet says "No teachers match these filters yet — try widening your search," not "No data."
- Errors state what happened and what to do, without apologizing or being vague: "That email is already registered. Sign in instead, or use a different email."
- Sentence case everywhere in UI copy; no exclamation points; no filler ("Great! Let's get started!").

---

## Technical execution notes

- Implement every token above as CSS variables (or Tailwind theme extension) in one `design-tokens` file — no component should hardcode a hex value or px spacing not derived from the scale.
- Build the type scale with deliberate weight/size jumps (not a default 1.2 modular scale applied blindly) — display sizes should feel like headline-of-a-handout, not app-dashboard-h1.
- Motion: 150–250ms ease-out for standard transitions; the signature annotation marks (checkmark draw, circle, star burst) are the one place a slightly longer, choreographed animation (~400–500ms) is justified — respect `prefers-reduced-motion` by cutting these to instant-appear, never removing the mark itself.
- Graph-paper texture is implemented as a background SVG pattern or CSS `repeating-linear-gradient` at the opacities specified per module — never as a raster image asset.
- Build to the quality floor regardless of how "designed" a screen feels: responsive to 360px, visible keyboard focus rings using `marker-red` at full opacity, color contrast ≥4.5:1 for all text (`pencil` on `paper` must be checked explicitly — verify, don't assume).

## Process instruction for the executing AI

Before writing any component code: write out this token system and module direction in your own words first, confirm none of it has drifted back toward a generic default while you were translating it into code, and only then build. Take a screenshot/render at each major milestone (profile hero, directory grid, one signature micro-interaction) and self-critique it against this document before moving to the next module — catching drift early is cheaper than a late redesign pass.
